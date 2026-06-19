export type PanelOrientation = 'south' | 'east-west-split' | 'east' | 'west' | 'north';

export type BatteryChemistry = 'lithium-ion' | 'lead-acid';

export type LoadPriority = 'critical' | 'essential' | 'non-critical';

export interface PvConfig {
  panelCount: number;
  wattPeak: number;
  orientation: PanelOrientation;
  tiltAngle: number;
}

export interface BatteryConfig {
  capacityKWh: number;
  chemistry: BatteryChemistry;
  maxDoD: number;
}

export interface PrioritizedLoad {
  id: string;
  label: string;
  priority: LoadPriority;
  hourlyKWh: number[];
}

export interface SimulationInput {
  pvConfig: PvConfig;
  batteryConfig: BatteryConfig;
  loads: PrioritizedLoad[];
  irradianceProfile: number[];
  performanceRatio?: number;
  initialSoc?: number;
}

export interface LoadShedEvent {
  hour: number;
  loadsAffected: string[];
  kWhShortfall: number;
}

export interface CostBreakdown {
  panelsNGN: number;
  batteryNGN: number;
  balanceOfSystemNGN: number;
  totalNGN: number;
}

export interface SimulationResult {
  hourlyGeneration: number[];
  hourlyLoad: number[];
  hourlyEnergyBalance: number[];
  hourlyStateOfCharge: number[];
  loadShedEvents: LoadShedEvent[];
  reliabilityPct: number;
  totalCost: CostBreakdown;
}
