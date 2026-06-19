import { describe, expect, it } from 'vitest';
import { runWeek } from './runWeek';
import { schoolLoads } from '../data/loadProfiles';

describe('runWeek', () => {
  it('passes 5 consecutive days with an oversized Level 1 system', () => {
    const outcome = runWeek({
      pv: { panelCount: 20, wattPeak: 400, orientation: 'south', tiltAngle: 7 },
      battery: { capacityKWh: 30, chemistry: 'lithium-ion', maxDoD: 0.8 },
      loads: schoolLoads,
    });
    expect(outcome.passedFiveConsecutive).toBe(true);
    expect(outcome.avgReliabilityPct).toBeGreaterThan(95);
  });

  it('fails consecutive-day check when severely undersized', () => {
    const outcome = runWeek({
      pv: { panelCount: 2, wattPeak: 100, orientation: 'north', tiltAngle: 45 },
      battery: { capacityKWh: 0.5, chemistry: 'lead-acid', maxDoD: 0.5 },
      loads: schoolLoads,
    });
    expect(outcome.passedFiveConsecutive).toBe(false);
    expect(outcome.totalShedEvents).toBeGreaterThan(0);
  });
});
