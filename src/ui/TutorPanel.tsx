import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useTutorStore } from '../state/tutorStore';
import { useDesignStore } from '../state/designStore';
import { useEventLog } from '../feedback/eventLog';
import { streamTutorReply } from '../ai/AITutorService';
import { PROVIDER_LABELS, type ProviderName } from '../ai/providers';
import type { TriggerReason, LanguageCode } from '../ai/types';
import type { WeekOutcome } from '../engine/runWeek';

interface Props {
  outcome: WeekOutcome | null;
  trigger: TriggerReason;
  scenarioTitle?: string;
}

const LANG_LABELS: Record<LanguageCode, string> = {
  en: 'English',
  yo: 'Yoruba',
  ha: 'Hausa',
};

export function TutorPanel({ outcome, trigger, scenarioTitle }: Props) {
  const { t } = useTranslation();
  const pv = useDesignStore((s) => s.pv);
  const battery = useDesignStore((s) => s.battery);
  const {
    open,
    language,
    competency,
    provider,
    messages,
    streaming,
    streamingDraft,
    error,
    setOpen,
    setLanguage,
    setProvider,
    reset,
    pushUser,
    pushAssistant,
    setStreaming,
    appendDraft,
    setDraft,
    setError,
  } = useTutorStore();

  const [input, setInput] = useState('');
  const abortRef = useRef<(() => void) | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const recordEvent = useEventLog((s) => s.record);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, streamingDraft]);

  const startStream = (learnerMessage?: string) => {
    setError(null);
    setStreaming(true);
    setDraft('');
    abortRef.current = streamTutorReply(
      {
        pv,
        battery,
        outcome,
        trigger,
        competency,
        language,
        scenarioTitle,
        learnerMessage,
      },
      messages,
      {
        onDelta: (chunk) => appendDraft(chunk),
        onComplete: (text) => pushAssistant(text),
        onError: (err) => {
          setError(err.message);
          recordEvent('tutor_error', { provider, message: err.message });
        },
      },
      provider,
    ).abort;
  };

  const handleOpen = () => {
    setOpen(true);
    recordEvent('tutor_opened', { provider, language, trigger });
    if (messages.length === 0) startStream();
  };

  const handleSend = () => {
    const text = input.trim();
    if (!text || streaming) return;
    pushUser(text);
    setInput('');
    recordEvent('tutor_message_sent', { provider, language, chars: text.length });
    startStream(text);
  };

  const handleClose = () => {
    abortRef.current?.();
    setOpen(false);
  };

  const handleReset = () => {
    abortRef.current?.();
    reset();
  };

  if (!open) {
    return (
      <button className="tutor-launcher" onClick={handleOpen} type="button">
        {t('tutor.launcher')}
      </button>
    );
  }

  return (
    <div className="tutor-panel" role="dialog" aria-label={t('tutor.name')}>
      <header className="tutor-header">
        <div>
          <strong>{t('tutor.name')}</strong>
          <span className="tutor-competency">
            {' '}
            · {competency} · {PROVIDER_LABELS[provider]}
          </span>
        </div>
        <div className="tutor-header-actions">
          <select
            value={provider}
            onChange={(e) => setProvider(e.target.value as ProviderName)}
            disabled={streaming}
            aria-label={t('tutor.provider')}
          >
            {(Object.keys(PROVIDER_LABELS) as ProviderName[]).map((p) => (
              <option key={p} value={p}>
                {PROVIDER_LABELS[p]}
              </option>
            ))}
          </select>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as LanguageCode)}
            disabled={streaming}
            aria-label={t('tutor.language')}
          >
            {(Object.keys(LANG_LABELS) as LanguageCode[]).map((l) => (
              <option key={l} value={l}>
                {LANG_LABELS[l]}
              </option>
            ))}
          </select>
          <button onClick={handleReset} disabled={streaming} type="button">
            {t('tutor.reset')}
          </button>
          <button onClick={handleClose} type="button">
            {t('tutor.close')}
          </button>
        </div>
      </header>

      <div className="tutor-stream" ref={scrollRef}>
        {messages.map((m, i) => (
          <div key={i} className={`tutor-msg tutor-msg-${m.role}`}>
            {m.content}
          </div>
        ))}
        {streamingDraft && (
          <div className="tutor-msg tutor-msg-assistant tutor-msg-streaming">
            {streamingDraft}
          </div>
        )}
        {streaming && !streamingDraft && (
          <div className="tutor-msg tutor-msg-assistant tutor-msg-thinking">
            {t('tutor.thinking')}
          </div>
        )}
        {error && <div className="tutor-error">⚠ {error}</div>}
      </div>

      <div className="tutor-input">
        <input
          type="text"
          placeholder={t('tutor.placeholder')}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSend();
          }}
          disabled={streaming}
        />
        <button onClick={handleSend} disabled={streaming || !input.trim()} type="button">
          {t('tutor.send')}
        </button>
      </div>
    </div>
  );
}
