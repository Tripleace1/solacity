import type { BatteryChemistry, PanelOrientation } from './types';

export const DEFAULT_PERFORMANCE_RATIO = 0.78;

export const BATTERY_ROUND_TRIP_EFFICIENCY: Record<BatteryChemistry, number> = {
  'lithium-ion': 0.92,
  'lead-acid': 0.8,
};

export const ABEOKUTA_LAT_DEG = 7.15;

export function orientationFactor(orientation: PanelOrientation): number {
  switch (orientation) {
    case 'south':
      return 1.0;
    case 'east-west-split':
      return 0.92;
    case 'east':
    case 'west':
      return 0.85;
    case 'north':
      return 0.55;
  }
}

export function tiltFactor(tiltAngleDeg: number, latitudeDeg = ABEOKUTA_LAT_DEG): number {
  const deviation = Math.abs(tiltAngleDeg - latitudeDeg);
  return Math.max(0.6, 1 - 0.008 * deviation);
}

export const COSTS_NGN = {
  perWattPeak: 150,
  liIonPerKWh: 220_000,
  leadAcidPerKWh: 90_000,
  balanceOfSystemFlat: 800_000,
  balanceOfSystemPctOfHardware: 0.18,
} as const;
