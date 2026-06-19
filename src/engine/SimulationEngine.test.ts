import { describe, expect, it } from 'vitest';
import {
  computeCost,
  hourlyGenerationKWh,
  simulate,
} from './SimulationEngine';
import type { PrioritizedLoad, SimulationInput } from './types';

const flatIrradiance = (peak: number): number[] => {
  return Array.from({ length: 24 }, (_, h) => {
    if (h < 6 || h > 18) return 0;
    const t = (h - 12) / 6;
    return peak * Math.max(0, 1 - t * t);
  });
};

const constantLoad = (kWh: number, id = 'baseline'): PrioritizedLoad => ({
  id,
  label: id,
  priority: 'essential',
  hourlyKWh: new Array(24).fill(kWh),
});

const baseInput = (overrides: Partial<SimulationInput> = {}): SimulationInput => ({
  pvConfig: { panelCount: 10, wattPeak: 400, orientation: 'south', tiltAngle: 7 },
  batteryConfig: { capacityKWh: 20, chemistry: 'lithium-ion', maxDoD: 0.8 },
  loads: [constantLoad(0.5)],
  irradianceProfile: flatIrradiance(900),
  ...overrides,
});

describe('hourlyGenerationKWh', () => {
  it('returns 24 hourly values', () => {
    const gen = hourlyGenerationKWh(flatIrradiance(900), {
      panelCount: 10,
      wattPeak: 400,
      orientation: 'south',
      tiltAngle: 7,
    });
    expect(gen).toHaveLength(24);
  });

  it('produces zero generation at night', () => {
    const gen = hourlyGenerationKWh(flatIrradiance(900), baseInput().pvConfig);
    expect(gen[0]).toBe(0);
    expect(gen[3]).toBe(0);
    expect(gen[23]).toBe(0);
  });

  it('scales linearly with panel count', () => {
    const small = hourlyGenerationKWh(flatIrradiance(900), {
      panelCount: 5,
      wattPeak: 400,
      orientation: 'south',
      tiltAngle: 7,
    });
    const big = hourlyGenerationKWh(flatIrradiance(900), {
      panelCount: 10,
      wattPeak: 400,
      orientation: 'south',
      tiltAngle: 7,
    });
    for (let h = 0; h < 24; h += 1) {
      expect(big[h]).toBeCloseTo(small[h] * 2, 5);
    }
  });

  it('north-facing produces less than south-facing', () => {
    const south = hourlyGenerationKWh(flatIrradiance(900), {
      panelCount: 10,
      wattPeak: 400,
      orientation: 'south',
      tiltAngle: 7,
    });
    const north = hourlyGenerationKWh(flatIrradiance(900), {
      panelCount: 10,
      wattPeak: 400,
      orientation: 'north',
      tiltAngle: 7,
    });
    const sumS = south.reduce((a, b) => a + b, 0);
    const sumN = north.reduce((a, b) => a + b, 0);
    expect(sumN).toBeLessThan(sumS * 0.7);
  });
});

describe('simulate', () => {
  it('returns 24-element arrays for energy balance and SoC', () => {
    const result = simulate(baseInput());
    expect(result.hourlyEnergyBalance).toHaveLength(24);
    expect(result.hourlyStateOfCharge).toHaveLength(24);
  });

  it('throws on invalid input lengths', () => {
    expect(() =>
      simulate(baseInput({ irradianceProfile: [1, 2, 3] })),
    ).toThrow(/24 hourly/);
  });

  it('keeps SoC bounded between minSoC and 1.0', () => {
    const result = simulate(baseInput());
    for (const soc of result.hourlyStateOfCharge) {
      expect(soc).toBeLessThanOrEqual(1.0 + 1e-6);
      expect(soc).toBeGreaterThanOrEqual(0.2 - 1e-6);
    }
  });

  it('triggers load shed when system is undersized', () => {
    const result = simulate(
      baseInput({
        pvConfig: { panelCount: 1, wattPeak: 100, orientation: 'south', tiltAngle: 7 },
        batteryConfig: { capacityKWh: 0.5, chemistry: 'lead-acid', maxDoD: 0.5 },
        loads: [constantLoad(2, 'big-load')],
        initialSoc: 0.5,
      }),
    );
    expect(result.loadShedEvents.length).toBeGreaterThan(0);
    expect(result.reliabilityPct).toBeLessThan(100);
  });

  it('reaches 100% reliability when oversized', () => {
    const result = simulate(
      baseInput({
        pvConfig: { panelCount: 30, wattPeak: 400, orientation: 'south', tiltAngle: 7 },
        batteryConfig: { capacityKWh: 100, chemistry: 'lithium-ion', maxDoD: 0.8 },
        loads: [constantLoad(0.5)],
      }),
    );
    expect(result.loadShedEvents).toHaveLength(0);
    expect(result.reliabilityPct).toBe(100);
  });

  it('sheds non-critical loads before critical ones', () => {
    const critical: PrioritizedLoad = {
      id: 'clinic',
      label: 'Clinic',
      priority: 'critical',
      hourlyKWh: new Array(24).fill(0.3),
    };
    const nonCritical: PrioritizedLoad = {
      id: 'streetlights',
      label: 'Streetlights',
      priority: 'non-critical',
      hourlyKWh: new Array(24).fill(0.4),
    };
    const result = simulate(
      baseInput({
        pvConfig: { panelCount: 1, wattPeak: 50, orientation: 'south', tiltAngle: 7 },
        batteryConfig: { capacityKWh: 0.2, chemistry: 'lead-acid', maxDoD: 0.5 },
        loads: [critical, nonCritical],
        initialSoc: 0.5,
      }),
    );
    const allShed = result.loadShedEvents.flatMap((e) => e.loadsAffected);
    expect(allShed).toContain('streetlights');
  });
});

describe('computeCost', () => {
  it('matches expected NGN figures for a Level 1 reference build', () => {
    const cost = computeCost(baseInput());
    // 10 × 400Wp × ₦150 = ₦600,000 panels
    // 20 kWh LiIon × ₦220,000 = ₦4,400,000 battery
    expect(cost.panelsNGN).toBe(600_000);
    expect(cost.batteryNGN).toBe(4_400_000);
    expect(cost.totalNGN).toBeGreaterThan(cost.panelsNGN + cost.batteryNGN);
  });

  it('lithium-ion costs more per kWh than lead-acid', () => {
    const liIon = computeCost(baseInput());
    const leadAcid = computeCost(
      baseInput({
        batteryConfig: { capacityKWh: 20, chemistry: 'lead-acid', maxDoD: 0.5 },
      }),
    );
    expect(liIon.batteryNGN).toBeGreaterThan(leadAcid.batteryNGN);
  });
});
