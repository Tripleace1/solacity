import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type FeedbackKind = 'praise' | 'bug' | 'idea' | 'confusion';

export interface FeedbackEntry {
  id: string;
  ts: number;
  rating: 1 | 2 | 3 | 4 | 5;
  kind: FeedbackKind;
  comment: string;
  context: {
    scenarioId?: string;
    language?: string;
    provider?: string;
  };
}

interface FeedbackState {
  entries: FeedbackEntry[];
  add: (entry: Omit<FeedbackEntry, 'id' | 'ts'>) => FeedbackEntry;
  clear: () => void;
}

export const useFeedbackStore = create<FeedbackState>()(
  persist(
    (set) => ({
      entries: [],
      add: (entry) => {
        const full: FeedbackEntry = {
          ...entry,
          id: crypto.randomUUID(),
          ts: Date.now(),
        };
        set((s) => ({ entries: [...s.entries, full] }));
        return full;
      },
      clear: () => set({ entries: [] }),
    }),
    { name: 'solacity-feedback' },
  ),
);
