import Anthropic from '@anthropic-ai/sdk';
import { buildSystemPrompt } from '../systemPrompt';
import { serializeContext } from '../serializeState';
import type { TutorContext, TutorMessage } from '../types';
import type { TutorProvider } from './types';

const MODEL = 'claude-opus-4-7';

let cachedClient: Anthropic | null = null;

function getClient(): Anthropic {
  if (cachedClient) return cachedClient;
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error(
      'Missing VITE_ANTHROPIC_API_KEY. Either add one to .env or set VITE_TUTOR_PROVIDER=gemini.',
    );
  }
  cachedClient = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
  return cachedClient;
}

function buildMessages(ctx: TutorContext, history: TutorMessage[]): Anthropic.MessageParam[] {
  const stateBlock = serializeContext(ctx);
  const opener: Anthropic.MessageParam = {
    role: 'user',
    content: [
      {
        type: 'text',
        text: `Current learner state:\n\n${stateBlock}\n\n${
          ctx.learnerMessage
            ? `Learner says: "${ctx.learnerMessage}"`
            : 'Open the conversation with one Socratic question grounded in their numbers.'
        }`,
      },
    ],
  };
  const past: Anthropic.MessageParam[] = history.map((m) => ({
    role: m.role,
    content: m.content,
  }));
  return [opener, ...past];
}

export const claudeProvider: TutorProvider = {
  name: 'claude',
  stream(ctx, history, handlers) {
    const aborter = new AbortController();
    const client = (() => {
      try {
        return getClient();
      } catch (err) {
        handlers.onError(err as Error);
        return null;
      }
    })();
    if (!client) return { abort: () => aborter.abort() };

    (async () => {
      try {
        const stream = client.messages.stream(
          {
            model: MODEL,
            max_tokens: 1024,
            thinking: { type: 'adaptive' },
            system: [
              {
                type: 'text',
                text: buildSystemPrompt(ctx.competency, ctx.language),
                cache_control: { type: 'ephemeral' },
              },
            ],
            messages: buildMessages(ctx, history),
          },
          { signal: aborter.signal },
        );

        stream.on('text', (chunk) => handlers.onDelta(chunk));
        const final = await stream.finalMessage();
        const text = final.content
          .filter((b): b is Anthropic.TextBlock => b.type === 'text')
          .map((b) => b.text)
          .join('');
        handlers.onComplete(text);
      } catch (err) {
        if (aborter.signal.aborted) return;
        if (err instanceof Anthropic.RateLimitError) {
          handlers.onError(new Error('Mentor is rate-limited. Try again in a moment.'));
        } else if (err instanceof Anthropic.AuthenticationError) {
          handlers.onError(new Error('Invalid Anthropic API key. Check your .env file.'));
        } else {
          handlers.onError(err as Error);
        }
      }
    })();

    return { abort: () => aborter.abort() };
  },
};
