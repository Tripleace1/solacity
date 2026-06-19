import {
  BATTERY_ROUND_TRIP_EFFICIENCY,
  COSTS_NGN,
  DEFAULT_PERFORMANCE_RATIO,
  orientationFactor,
  tiltFactor,
} from './constants';
import type {
  CostBreakdown,
  LoadShedEvent,
  PrioritizedLoad,
  SimulationInput,
  SimulationResult,
} from './types';

const PRIORITY_ORDER = ['non-critical', 'essential', 'critical'] as const;

export function hourlyGenerationKWh(
  irradianceWPerM2: number[],
  pvConfig: SimulationInput['pvConfig'],
  performanceRatio = DEFAULT_PERFORMANCE_RATIO,
): number[] {
  const totalWattPeak = pvConfig.panelCount * pvConfig.wattPeak;
  const directional = orientationFactor(pvConfig.orientation) * tiltFactor(pvConfig.tiltAngle);
  return irradianceWPerM2.map((g) => {
    const generationWh = totalWattPeak * (g / 1000) * performanceRatio * directional;
    return Math.max(0, generationWh / 1000);
  });
}

function aggregateLoadByHour(loads: PrioritizedLoad[]): number[] {
  const total = new Array(24).fill(0);
  for (const load of loads) {
    for (let h = 0; h < 24; h += 1) {
      total[h] += load.hourlyKWh[h] ?? 0;
    }
  }
  return total;
}

function applyLoadShed(
  hour: number,
  shortfall: number,
  loads: PrioritizedLoad[],
): LoadShedEvent {
  let remaining = shortfall;
  const affected: string[] = [];
  for (const tier of PRIORITY_ORDER) {
    if (remaining <= 1e-6) break;
    for (const load of loads) {
      if (load.priority !== tier) continue;
      const draw = load.hourlyKWh[hour] ?? 0;
      if (draw <= 0) continue;
      affected.push(load.id);
      remaining -= draw;
      if (remaining <= 1e-6) break;
    }
  }
  return {
    hour,
    loadsAffected: affected,
    kWhShortfall: Math.max(0, shortfall),
  };
}

export function computeCost(input: SimulationInput): CostBreakdown {
  const panelsNGN = input.pvConfig.panelCount * input.pvConfig.wattPeak * COSTS_NGN.perWattPeak;
  const pricePerKWh =
    input.batteryConfig.chemistry === 'lithium-ion'
      ? COSTS_NGN.liIonPerKWh
      : COSTS_NGN.leadAcidPerKWh;
  const batteryNGN = input.batteryConfig.capacityKWh * pricePerKWh;
  const hardware = panelsNGN + batteryNGN;
  const balanceOfSystemNGN =
    COSTS_NGN.balanceOfSystemFlat + hardware * COSTS_NGN.balanceOfSystemPctOfHardware;
  return {
    panelsNGN,
    batteryNGN,
    balanceOfSystemNGN,
    totalNGN: panelsNGN + batteryNGN + balanceOfSystemNGN,
  };
}

export function simulate(input: SimulationInput): SimulationResult {
  if (input.irradianceProfile.length !== 24) {
    throw new Error('irradianceProfile must contain 24 hourly values');
  }
  for (const load of input.loads) {
    if (load.hourlyKWh.length !== 24) {
      throw new Error(`load "${load.id}" hourlyKWh must contain 24 values`);
    }
  }

  const pr = input.performanceRatio ?? DEFAULT_PERFORMANCE_RATIO;
  const hourlyGeneration = hourlyGenerationKWh(input.irradianceProfile, input.pvConfig, pr);
  const hourlyLoad = aggregateLoadByHour(input.loads);

  const { capacityKWh, maxDoD } = input.batteryConfig;
  const minSoCFrac = 1 - maxDoD;
  const roundTrip = BATTERY_ROUND_TRIP_EFFICIENCY[input.batteryConfig.chemistry];
  const oneWayEff = Math.sqrt(roundTrip);

  const hourlyEnergyBalance: number[] = new Array(24).fill(0);
  const hourlyStateOfCharge: number[] = new Array(24).fill(0);
  const loadShedEvents: LoadShedEvent[] = [];

  let socKWh = (input.initialSoc ?? 1.0) * capacityKWh;

  for (let h = 0; h < 24; h += 1) {
    const gen = hourlyGeneration[h];
    const load = hourlyLoad[h];
    const net = gen - load;
    hourlyEnergyBalance[h] = net;

    if (net >= 0) {
      const stored = net * oneWayEff;
      socKWh = Math.min(capacityKWh, socKWh + stored);
    } else {
      const need = -net;
      const availableKWh = Math.max(0, socKWh - minSoCFrac * capacityKWh);
      const deliverable = availableKWh * oneWayEff;
      if (deliverable >= need) {
        const drawnFromBank = need / oneWayEff;
        socKWh -= drawnFromBank;
      } else {
        socKWh = minSoCFrac * capacityKWh;
        const shortfall = need - deliverable;
        loadShedEvents.push(applyLoadShed(h, shortfall, input.loads));
      }
    }

    hourlyStateOfCharge[h] = capacityKWh > 0 ? socKWh / capacityKWh : 0;
  }

  const reliabilityPct = ((24 - loadShedEvents.length) / 24) * 100;

  return {
    hourlyGeneration,
    hourlyLoad,
    hourlyEnergyBalance,
    hourlyStateOfCharge,
    loadShedEvents,
    reliabilityPct,
    totalCost: computeCost(input),
  };
}
