import { GoogleGenAI } from '@google/genai';
import { buildSystemPrompt } from '../systemPrompt';
import { serializeContext } from '../serializeState';
import type { TutorContext, TutorMessage } from '../types';
import type { TutorProvider } from './types';

const MODEL = 'gemini-2.5-flash';

let cachedClient: GoogleGenAI | null = null;

function getClient(): GoogleGenAI {
  if (cachedClient) return cachedClient;
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('Missing VITE_GEMINI_API_KEY. Add one to .env.');
  }
  cachedClient = new GoogleGenAI({ apiKey });
  return cachedClient;
}

function buildContents(ctx: TutorContext, history: TutorMessage[]) {
  const stateBlock = serializeContext(ctx);
  const opening = `Current learner state:\n\n${stateBlock}\n\n${
    ctx.learnerMessage
      ? `Learner says: "${ctx.learnerMessage}"`
      : 'Open the conversation with one Socratic question grounded in their numbers.'
  }`;
  const turns: { role: 'user' | 'model'; parts: { text: string }[] }[] = [
    { role: 'user', parts: [{ text: opening }] },
  ];
  for (const m of history) {
    turns.push({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    });
  }
  return turns;
}

export const geminiProvider: TutorProvider = {
  name: 'gemini',
  stream(ctx, history, handlers) {
    let aborted = false;
    const abort = () => {
      aborted = true;
    };

    (async () => {
      let client: GoogleGenAI;
      try {
        client = getClient();
      } catch (err) {
        handlers.onError(err as Error);
        return;
      }
      try {
        const stream = await client.models.generateContentStream({
          model: MODEL,
          contents: buildContents(ctx, history),
          config: {
            systemInstruction: buildSystemPrompt(ctx.competency, ctx.language),
            maxOutputTokens: 1024,
            temperature: 0.7,
          },
        });
        let full = '';
        for await (const chunk of stream) {
          if (aborted) return;
          const piece = chunk.text ?? '';
          if (piece) {
            handlers.onDelta(piece);
            full += piece;
          }
        }
        if (!aborted) handlers.onComplete(full);
      } catch (err) {
        if (aborted) return;
        handlers.onError(err as Error);
      }
    })();

    return { abort };
  },
};
