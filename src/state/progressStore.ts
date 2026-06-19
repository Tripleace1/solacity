import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ScenarioId } from '../scenarios/scenarios';
import type { BadgeId } from '../badges/badges';

interface ProgressState {
  activeScenario: ScenarioId;
  clearedScenarios: ScenarioId[];
  badges: BadgeId[];
  setActiveScenario: (id: ScenarioId) => void;
  awardClear: (id: ScenarioId) => void;
  awardBadges: (ids: BadgeId[]) => void;
  reset: () => void;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      activeScenario: 'level1-school',
      clearedScenarios: [],
      badges: [],
      setActiveScenario: (id) => set({ activeScenario: id }),
      awardClear: (id) =>
        set((s) =>
          s.clearedScenarios.includes(id)
            ? s
            : { clearedScenarios: [...s.clearedScenarios, id] },
        ),
      awardBadges: (ids) =>
        set((s) => {
          const fresh = ids.filter((b) => !s.badges.includes(b));
          if (fresh.length === 0) return s;
          return { badges: [...s.badges, ...fresh] };
        }),
      reset: () => set({ activeScenario: 'level1-school', clearedScenarios: [], badges: [] }),
    }),
    { name: 'solacity-progress' },
  ),
);

export function isScenarioUnlocked(id: ScenarioId, cleared: ScenarioId[]): boolean {
  if (id === 'level1-school') return true;
  if (id === 'level2-clinic') return cleared.includes('level1-school');
  if (id === 'level3-neighborhood') return cleared.includes('level2-clinic');
  return false;
}
