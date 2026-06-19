import type { BatteryConfig, PrioritizedLoad, PvConfig } from '../engine/types';
import { schoolLoads, clinicLoads, residentialLoads } from '../data/loadProfiles';
import type { WeatherKind } from '../data/abeokutaIrradiance';
import type { BuildingKind } from '../renderer/buildings';

export type ScenarioId = 'level1-school' | 'level2-clinic' | 'level3-neighborhood';

export interface Scenario {
  id: ScenarioId;
  levelNumber: number;
  titleKey: string;
  blurbKey: string;
  successBlurbKey: string;
  loads: PrioritizedLoad[];
  weather: WeatherKind[];
  starterPv: PvConfig;
  starterBattery: BatteryConfig;
  /** building kinds whose canvas indicator reflects the outcome */
  focusBuildingKinds: BuildingKind[];
  /** Required to consider the level cleared. Streak of consecutive passed days. */
  requiredStreak: number;
}

export const SCENARIOS: Record<ScenarioId, Scenario> = {
  'level1-school': {
    id: 'level1-school',
    levelNumber: 1,
    titleKey: 'scenarios.level1.title',
    blurbKey: 'scenarios.level1.blurb',
    successBlurbKey: 'scenarios.level1.success',
    loads: schoolLoads,
    weather: ['sunny', 'sunny', 'partlyCloudy', 'overcast', 'overcast', 'partlyCloudy', 'sunny'],
    starterPv: { panelCount: 8, wattPeak: 400, orientation: 'south', tiltAngle: 7 },
    starterBattery: { capacityKWh: 10, chemistry: 'lithium-ion', maxDoD: 0.8 },
    focusBuildingKinds: ['school'],
    requiredStreak: 5,
  },
  'level2-clinic': {
    id: 'level2-clinic',
    levelNumber: 2,
    titleKey: 'scenarios.level2.title',
    blurbKey: 'scenarios.level2.blurb',
    successBlurbKey: 'scenarios.level2.success',
    loads: clinicLoads,
    weather: ['sunny', 'partlyCloudy', 'overcast', 'overcast', 'partlyCloudy', 'sunny', 'sunny'],
    starterPv: { panelCount: 12, wattPeak: 400, orientation: 'south', tiltAngle: 7 },
    starterBattery: { capacityKWh: 18, chemistry: 'lithium-ion', maxDoD: 0.85 },
    focusBuildingKinds: ['clinic'],
    requiredStreak: 7,
  },
  'level3-neighborhood': {
    id: 'level3-neighborhood',
    levelNumber: 3,
    titleKey: 'scenarios.level3.title',
    blurbKey: 'scenarios.level3.blurb',
    successBlurbKey: 'scenarios.level3.success',
    loads: [...schoolLoads, ...clinicLoads, residentialLoads(40)],
    weather: ['partlyCloudy', 'overcast', 'overcast', 'overcast', 'partlyCloudy', 'sunny', 'sunny'],
    starterPv: { panelCount: 28, wattPeak: 400, orientation: 'south', tiltAngle: 7 },
    starterBattery: { capacityKWh: 45, chemistry: 'lithium-ion', maxDoD: 0.9 },
    focusBuildingKinds: ['school', 'clinic', 'residential'],
    requiredStreak: 7,
  },
};

export const SCENARIO_ORDER: ScenarioId[] = [
  'level1-school',
  'level2-clinic',
  'level3-neighborhood',
];
