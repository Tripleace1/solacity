import { create } from 'zustand';
import type { LanguageCode, LearnerCompetency, TutorMessage } from '../ai/types';
import { resolveProviderName, type ProviderName } from '../ai/providers';

interface TutorState {
  open: boolean;
  language: LanguageCode;
  competency: LearnerCompetency;
  provider: ProviderName;
  messages: TutorMessage[];
  streaming: boolean;
  streamingDraft: string;
  error: string | null;
  setOpen: (v: boolean) => void;
  setLanguage: (l: LanguageCode) => void;
  setProvider: (p: ProviderName) => void;
  bumpCompetency: () => void;
  reset: () => void;
  pushUser: (text: string) => void;
  pushAssistant: (text: string) => void;
  setStreaming: (v: boolean) => void;
  setDraft: (text: string) => void;
  appendDraft: (chunk: string) => void;
  setError: (e: string | null) => void;
}

const COMPETENCY_LADDER: LearnerCompetency[] = ['novice', 'apprentice', 'journeyman'];

export const useTutorStore = create<TutorState>((set, get) => ({
  open: false,
  language: 'en',
  competency: 'novice',
  provider: resolveProviderName(),
  messages: [],
  streaming: false,
  streamingDraft: '',
  error: null,
  setOpen: (v) => set({ open: v }),
  setLanguage: (l) => set({ language: l }),
  setProvider: (p) => set({ provider: p, messages: [], streamingDraft: '', error: null }),
  bumpCompetency: () => {
    const idx = COMPETENCY_LADDER.indexOf(get().competency);
    const next = COMPETENCY_LADDER[Math.min(idx + 1, COMPETENCY_LADDER.length - 1)];
    set({ competency: next });
  },
  reset: () => set({ messages: [], streamingDraft: '', error: null, streaming: false }),
  pushUser: (text) =>
    set((s) => ({ messages: [...s.messages, { role: 'user', content: text }] })),
  pushAssistant: (text) =>
    set((s) => ({
      messages: [...s.messages, { role: 'assistant', content: text }],
      streamingDraft: '',
      streaming: false,
    })),
  setStreaming: (v) => set({ streaming: v }),
  setDraft: (text) => set({ streamingDraft: text }),
  appendDraft: (chunk) => set((s) => ({ streamingDraft: s.streamingDraft + chunk })),
  setError: (e) => set({ error: e, streaming: false }),
}));
