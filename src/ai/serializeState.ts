import type { TutorContext, TriggerReason } from './types';

const TRIGGER_FRAMING: Record<TriggerReason, string> = {
  level_complete:
    'The learner just cleared a level. Help them reflect on WHY their design worked, and what tradeoff they may have missed.',
  fault_event:
    'The learner just failed — their critical loads (water pump, refrigeration, or security lights) lost power during the simulation. Guide them to discover the root cause without naming it.',
  hint_requested:
    'The learner asked for a hint. Probe what they already understand before pointing toward the next idea.',
  quiz_wrong_answer:
    'The learner picked the wrong answer on a knowledge check. Help them notice the misconception in their own reasoning.',
};

export function serializeContext(ctx: TutorContext): string {
  const { pv, battery, outcome, trigger } = ctx;
  const designLines = [
    `Panels: ${pv.panelCount} × ${pv.wattPeak}Wp (total ${(pv.panelCount * pv.wattPeak) / 1000}kWp)`,
    `Orientation: ${pv.orientation}, tilt ${pv.tiltAngle}°`,
    `Battery: ${battery.capacityKWh}kWh ${battery.chemistry}, max DoD ${Math.round(battery.maxDoD * 100)}%`,
  ];

  let resultLines: string[] = [];
  if (outcome) {
    resultLines = [
      `Days passed: ${outcome.passedDays}/7 (5-day streak: ${outcome.passedFiveConsecutive ? 'YES' : 'NO'})`,
      `Avg reliability: ${outcome.avgReliabilityPct.toFixed(1)}%`,
      `Total load-shed events: ${outcome.totalShedEvents}`,
    ];
    const firstFail = outcome.days.find((d) => !d.passed);
    if (firstFail) {
      const shedHours = firstFail.result.loadShedEvents.map((e) => e.hour).join(', ');
      const totalShortfall = firstFail.result.loadShedEvents
        .reduce((s, e) => s + e.kWhShortfall, 0)
        .toFixed(2);
      resultLines.push(
        `First failed day: Day ${firstFail.day} (${firstFail.weather}). Shed hours: [${shedHours}]. Total shortfall: ${totalShortfall}kWh.`,
      );
      const minSoc = Math.min(...firstFail.result.hourlyStateOfCharge).toFixed(2);
      resultLines.push(`Lowest battery SoC on that day: ${minSoc} (fraction of capacity)`);
    } else {
      const day = outcome.days[0];
      const peakGen = Math.max(...day.result.hourlyGeneration).toFixed(2);
      const peakLoad = Math.max(...day.result.hourlyLoad).toFixed(2);
      resultLines.push(`Day 1 peak generation: ${peakGen}kWh/h, peak load: ${peakLoad}kWh/h`);
    }
  }

  return [
    ctx.scenarioTitle ? `SCENARIO: ${ctx.scenarioTitle}` : 'SCENARIO: (unspecified)',
    `TRIGGER: ${trigger}`,
    `GUIDANCE: ${TRIGGER_FRAMING[trigger]}`,
    '',
    'LEARNER DESIGN:',
    ...designLines.map((l) => `  - ${l}`),
    '',
    'SIMULATION RESULT:',
    ...(resultLines.length ? resultLines.map((l) => `  - ${l}`) : ['  - No simulation run yet.']),
  ].join('\n');
}
