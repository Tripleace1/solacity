import type { PrioritizedLoad } from '../engine/types';

const expand = (peakHours: Record<number, number>): number[] => {
  return Array.from({ length: 24 }, (_, h) => peakHours[h] ?? 0);
};

export const schoolLoads: PrioritizedLoad[] = [
  {
    id: 'classroom-lighting',
    label: 'Classroom lighting',
    priority: 'essential',
    hourlyKWh: expand({
      7: 0.3,
      8: 0.4,
      9: 0.4,
      10: 0.4,
      11: 0.4,
      12: 0.3,
      13: 0.4,
      14: 0.4,
      15: 0.3,
    }),
  },
  {
    id: 'fans',
    label: 'Classroom fans',
    priority: 'essential',
    hourlyKWh: expand({
      9: 0.6,
      10: 0.8,
      11: 1.0,
      12: 1.0,
      13: 1.0,
      14: 1.0,
      15: 0.8,
    }),
  },
  {
    id: 'computer-lab',
    label: 'Computer lab',
    priority: 'essential',
    hourlyKWh: expand({
      9: 1.2,
      10: 1.2,
      11: 1.2,
      12: 0.6,
      13: 0.6,
      14: 1.2,
      15: 1.2,
    }),
  },
  {
    id: 'water-pump',
    label: 'Water pump',
    priority: 'critical',
    hourlyKWh: expand({
      7: 1.5,
      15: 1.5,
    }),
  },
  {
    id: 'security-lighting',
    label: 'Security lighting',
    priority: 'critical',
    hourlyKWh: expand({
      18: 0.3,
      19: 0.3,
      20: 0.3,
      21: 0.3,
      22: 0.3,
      23: 0.3,
      0: 0.3,
      1: 0.3,
      2: 0.3,
      3: 0.3,
      4: 0.3,
      5: 0.3,
    }),
  },
];

export const clinicLoads: PrioritizedLoad[] = [
  {
    id: 'clinic-refrigeration',
    label: 'Vaccine cold chain',
    priority: 'critical',
    hourlyKWh: new Array(24).fill(0.4),
  },
  {
    id: 'clinic-lighting',
    label: 'Clinic lighting',
    priority: 'critical',
    hourlyKWh: expand({
      6: 0.2,
      7: 0.2,
      8: 0.2,
      18: 0.3,
      19: 0.3,
      20: 0.3,
      21: 0.3,
      22: 0.2,
      23: 0.2,
      0: 0.2,
      1: 0.2,
      2: 0.2,
      3: 0.2,
      4: 0.2,
      5: 0.2,
    }),
  },
];

export const residentialLoads = (households: number): PrioritizedLoad => ({
  id: `residential-${households}`,
  label: `${households} residential units`,
  priority: 'non-critical',
  hourlyKWh: expand({
    5: 0.15 * households,
    6: 0.2 * households,
    7: 0.25 * households,
    8: 0.1 * households,
    18: 0.3 * households,
    19: 0.45 * households,
    20: 0.45 * households,
    21: 0.4 * households,
    22: 0.25 * households,
    23: 0.15 * households,
  }),
});
