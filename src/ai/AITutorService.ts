import { getProvider, resolveProviderName, type ProviderName } from './providers';
import type { TutorContext, TutorMessage, TutorStreamHandlers } from './types';

export function streamTutorReply(
  ctx: TutorContext,
  history: TutorMessage[],
  handlers: TutorStreamHandlers,
  providerName?: ProviderName,
): { abort: () => void } {
  return getProvider(providerName).stream(ctx, history, handlers);
}

export { resolveProviderName };
export type { ProviderName };
