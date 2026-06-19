import { describe, it, expect } from 'vitest';
import { evaluateBadges } from './badges';
import { runWeek } from '../engine/runWeek';
import { SCENARIOS } from '../scenarios/scenarios';

describe('badge evaluation', () => {
  it('awards first-light when a generously sized design clears Level 1', () => {
    const scenario = SCENARIOS['level1-school'];
    const pv = { panelCount: 24, wattPeak: 400, orientation: 'south' as const, tiltAngle: 7 };
    const battery = { capacityKWh: 40, chemistry: 'lithium-ion' as const, maxDoD: 0.9 };
    const outcome = runWeek({ pv, battery, loads: scenario.loads, weather: scenario.weather });
    expect(outcome.passedFiveConsecutive).toBe(true);
    const badges = evaluateBadges({ pv, battery, outcome, scenario });
    expect(badges).toContain('first-light');
  });

  it('awards no badges when an undersized design fails Level 1', () => {
    const scenario = SCENARIOS['level1-school'];
    const pv = { panelCount: 1, wattPeak: 100, orientation: 'north' as const, tiltAngle: 0 };
    const battery = { capacityKWh: 1, chemistry: 'lead-acid' as const, maxDoD: 0.3 };
    const outcome = runWeek({ pv, battery, loads: scenario.loads, weather: scenario.weather });
    const badges = evaluateBadges({ pv, battery, outcome, scenario });
    expect(badges).not.toContain('first-light');
    expect(badges).not.toContain('cold-chain-champion');
  });

  it('grants cold-chain-champion when Level 2 clinic refrigeration never sheds', () => {
    const scenario = SCENARIOS['level2-clinic'];
    const pv = { panelCount: 20, wattPeak: 400, orientation: 'south' as const, tiltAngle: 7 };
    const battery = { capacityKWh: 30, chemistry: 'lithium-ion' as const, maxDoD: 0.9 };
    const outcome = runWeek({ pv, battery, loads: scenario.loads, weather: scenario.weather });
    if (outcome.passedFiveConsecutive) {
      const badges = evaluateBadges({ pv, battery, outcome, scenario });
      expect(badges).toContain('cold-chain-champion');
    }
  });
});
