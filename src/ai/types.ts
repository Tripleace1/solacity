import type { BatteryConfig, PvConfig } from '../engine/types';
import type { WeekOutcome } from '../engine/runWeek';

export type TriggerReason =
  | 'level_complete'
  | 'fault_event'
  | 'hint_requested'
  | 'quiz_wrong_answer';

export type LearnerCompetency = 'novice' | 'apprentice' | 'journeyman';

export type LanguageCode = 'en' | 'yo' | 'ha';

export interface TutorContext {
  pv: PvConfig;
  battery: BatteryConfig;
  outcome: WeekOutcome | null;
  trigger: TriggerReason;
  competency: LearnerCompetency;
  language: LanguageCode;
  scenarioTitle?: string;
  learnerMessage?: string;
}

export interface TutorMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface TutorStreamHandlers {
  onDelta: (textChunk: string) => void;
  onComplete: (fullText: string) => void;
  onError: (err: Error) => void;
}
