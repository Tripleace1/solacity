import { buildSystemPrompt } from '../systemPrompt';
import { serializeContext } from '../serializeState';
import type { TutorContext, TutorMessage } from '../types';
import type { TutorProvider } from './types';

function buildMessages(ctx: TutorContext, history: TutorMessage[]) {
  const stateBlock = serializeContext(ctx);
  const opening = `Current learner state:\n\n${stateBlock}\n\n${
    ctx.learnerMessage
      ? `Learner says: "${ctx.learnerMessage}"`
      : 'Open the conversation with one Socratic question grounded in their numbers.'
  }`;
  const out: { role: 'system' | 'user' | 'assistant'; content: string }[] = [
    { role: 'system', content: buildSystemPrompt(ctx.competency, ctx.language) },
    { role: 'user', content: opening },
  ];
  for (const m of history) out.push({ role: m.role, content: m.content });
  return out;
}

async function* parseSSE(body: ReadableStream<Uint8Array>): AsyncGenerator<string> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  while (true) {
    const { value, done } = await reader.read();
    if (done) return;
    buffer += decoder.decode(value, { stream: true });
    let nl: number;
    while ((nl = buffer.indexOf('\n')) >= 0) {
      const line = buffer.slice(0, nl).trim();
      buffer = buffer.slice(nl + 1);
      if (!line.startsWith('data:')) continue;
      const data = line.slice(5).trim();
      if (data === '[DONE]') return;
      try {
        const json = JSON.parse(data);
        const delta = json.choices?.[0]?.delta?.content;
        if (typeof delta === 'string' && delta.length) yield delta;
      } catch {
        // ignore malformed lines
      }
    }
  }
}

export const freellmProvider: TutorProvider = {
  name: 'freellm',
  stream(ctx, history, handlers) {
    const aborter = new AbortController();
    (async () => {
      const baseUrl = import.meta.env.VITE_FREELLM_BASE_URL;
      const apiKey = import.meta.env.VITE_FREELLM_API_KEY ?? '';
      const model = import.meta.env.VITE_FREELLM_MODEL ?? 'gemini-2.5-flash';
      if (!baseUrl) {
        handlers.onError(new Error('Missing VITE_FREELLM_BASE_URL. Start the freellmapi gateway.'));
        return;
      }
      try {
        const resp = await fetch(`${baseUrl.replace(/\/$/, '')}/chat/completions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
          },
          body: JSON.stringify({
            model,
            messages: buildMessages(ctx, history),
            stream: true,
            max_tokens: 1024,
            temperature: 0.7,
          }),
          signal: aborter.signal,
        });
        if (!resp.ok || !resp.body) {
          throw new Error(`freellmapi error ${resp.status}: ${await resp.text().catch(() => '')}`);
        }
        let full = '';
        for await (const piece of parseSSE(resp.body)) {
          handlers.onDelta(piece);
          full += piece;
        }
        handlers.onComplete(full);
      } catch (err) {
        if (aborter.signal.aborted) return;
        handlers.onError(err as Error);
      }
    })();
    return { abort: () => aborter.abort() };
  },
};
