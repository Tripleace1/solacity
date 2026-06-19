import type { BatteryConfig, PvConfig } from '../engine/types';
import type { WeekOutcome } from '../engine/runWeek';
import type { Scenario } from '../scenarios/scenarios';

export type BadgeId =
  | 'first-light'
  | 'right-sized-battery'
  | 'storm-survivor'
  | 'cost-conscious'
  | 'cold-chain-champion'
  | 'flawless-week';

export interface Badge {
  id: BadgeId;
  title: string;
  blurb: string;
  emoji: string;
}

export const BADGES: Record<BadgeId, Badge> = {
  'first-light': {
    id: 'first-light',
    title: 'First Light',
    blurb: 'Cleared your first SolaCity level.',
    emoji: '☀️',
  },
  'right-sized-battery': {
    id: 'right-sized-battery',
    title: 'Right-Sized',
    blurb: 'Passed without overbuilding the battery (≤ 15 kWh).',
    emoji: '🔋',
  },
  'storm-survivor': {
    id: 'storm-survivor',
    title: 'Storm Survivor',
    blurb: 'No critical load lost on either of the overcast days.',
    emoji: '⛈️',
  },
  'cost-conscious': {
    id: 'cost-conscious',
    title: 'Cost Conscious',
    blurb: 'Cleared a level for under ₦2,000,000.',
    emoji: '💰',
  },
  'cold-chain-champion': {
    id: 'cold-chain-champion',
    title: 'Cold Chain Champion',
    blurb: 'Cleared Level 2 with refrigeration online every hour of the week.',
    emoji: '🧊',
  },
  'flawless-week': {
    id: 'flawless-week',
    title: 'Flawless Week',
    blurb: 'Seven days, zero load-shed events.',
    emoji: '✨',
  },
};

export interface EvalContext {
  pv: PvConfig;
  battery: BatteryConfig;
  outcome: WeekOutcome;
  scenario: Scenario;
}

export function evaluateBadges(ctx: EvalContext): BadgeId[] {
  const earned: BadgeId[] = [];
  const cleared = ctx.outcome.passedFiveConsecutive;

  if (cleared) earned.push('first-light');
  if (cleared && ctx.battery.capacityKWh <= 15) earned.push('right-sized-battery');
  if (cleared && ctx.outcome.days[0].result.totalCost.totalNGN < 2_000_000) {
    earned.push('cost-conscious');
  }
  if (ctx.outcome.totalShedEvents === 0) earned.push('flawless-week');

  const overcastDays = ctx.outcome.days.filter((d) => d.weather === 'overcast');
  if (overcastDays.length > 0 && overcastDays.every((d) => d.passed)) {
    earned.push('storm-survivor');
  }

  if (ctx.scenario.id === 'level2-clinic' && cleared) {
    const refrigerationEverShed = ctx.outcome.days.some((d) =>
      d.result.loadShedEvents.some((e) => e.loadsAffected.includes('clinic-refrigeration')),
    );
    if (!refrigerationEverShed) earned.push('cold-chain-champion');
  }

  return earned;
}
