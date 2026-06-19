import type { TutorContext, TutorMessage, TutorStreamHandlers } from '../types';

export interface TutorProvider {
  name: 'claude' | 'gemini' | 'freellm';
  stream(
    ctx: TutorContext,
    history: TutorMessage[],
    handlers: TutorStreamHandlers,
  ): { abort: () => void };
}
