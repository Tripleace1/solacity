import { simulate } from './SimulationEngine';
import type { BatteryConfig, PvConfig, PrioritizedLoad, SimulationResult } from './types';
import { ABEOKUTA_DAILY_IRRADIANCE_W_PER_M2, type WeatherKind } from '../data/abeokutaIrradiance';

export const DEFAULT_WEEK_WEATHER: WeatherKind[] = [
  'sunny',
  'sunny',
  'partlyCloudy',
  'overcast',
  'overcast',
  'partlyCloudy',
  'sunny',
];

export interface DayOutcome {
  day: number;
  weather: WeatherKind;
  result: SimulationResult;
  passed: boolean;
}

export interface WeekOutcome {
  days: DayOutcome[];
  passedDays: number;
  totalShedEvents: number;
  avgReliabilityPct: number;
  passedFiveConsecutive: boolean;
}

export function runWeek(params: {
  pv: PvConfig;
  battery: BatteryConfig;
  loads: PrioritizedLoad[];
  weather?: WeatherKind[];
}): WeekOutcome {
  const weather = params.weather ?? DEFAULT_WEEK_WEATHER;
  let socCarryover = 1.0;
  const days: DayOutcome[] = weather.map((w, idx) => {
    const irr = ABEOKUTA_DAILY_IRRADIANCE_W_PER_M2[w];
    const result = simulate({
      pvConfig: params.pv,
      batteryConfig: params.battery,
      loads: params.loads,
      irradianceProfile: irr,
      initialSoc: socCarryover,
    });
    socCarryover = result.hourlyStateOfCharge[23];
    const criticalShed = result.loadShedEvents.some((e) =>
      e.loadsAffected.some((id) => {
        const load = params.loads.find((l) => l.id === id);
        return load?.priority === 'critical';
      }),
    );
    return { day: idx + 1, weather: w, result, passed: !criticalShed };
  });

  let bestStreak = 0;
  let streak = 0;
  for (const d of days) {
    if (d.passed) {
      streak += 1;
      if (streak > bestStreak) bestStreak = streak;
    } else {
      streak = 0;
    }
  }

  const passedDays = days.filter((d) => d.passed).length;
  const totalShedEvents = days.reduce((sum, d) => sum + d.result.loadShedEvents.length, 0);
  const avgReliabilityPct =
    days.reduce((sum, d) => sum + d.result.reliabilityPct, 0) / days.length;

  return {
    days,
    passedDays,
    totalShedEvents,
    avgReliabilityPct,
    passedFiveConsecutive: bestStreak >= 5,
  };
}
