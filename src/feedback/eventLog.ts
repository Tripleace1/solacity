import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type EventKind =
  | 'sim_run'
  | 'scenario_cleared'
  | 'badge_earned'
  | 'tutor_opened'
  | 'tutor_message_sent'
  | 'tutor_error'
  | 'language_changed'
  | 'feedback_submitted';

export interface SessionEvent {
  ts: number;
  kind: EventKind;
  data: Record<string, unknown>;
}

interface EventLogState {
  sessionStart: number;
  events: SessionEvent[];
  record: (kind: EventKind, data?: Record<string, unknown>) => void;
  clear: () => void;
}

export const useEventLog = create<EventLogState>()(
  persist(
    (set) => ({
      sessionStart: Date.now(),
      events: [],
      record: (kind, data = {}) =>
        set((s) => ({ events: [...s.events, { ts: Date.now(), kind, data }] })),
      clear: () => set({ sessionStart: Date.now(), events: [] }),
    }),
    { name: 'solacity-event-log' },
  ),
);
