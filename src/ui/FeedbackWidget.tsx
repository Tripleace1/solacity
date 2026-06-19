import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useFeedbackStore, type FeedbackKind } from '../feedback/feedbackStore';
import { useEventLog } from '../feedback/eventLog';
import { useProgressStore } from '../state/progressStore';
import { useTutorStore } from '../state/tutorStore';

const KINDS: FeedbackKind[] = ['praise', 'bug', 'idea', 'confusion'];

export function FeedbackWidget() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState<1 | 2 | 3 | 4 | 5>(4);
  const [kind, setKind] = useState<FeedbackKind>('idea');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const add = useFeedbackStore((s) => s.add);
  const entries = useFeedbackStore((s) => s.entries);
  const events = useEventLog((s) => s.events);
  const recordEvent = useEventLog((s) => s.record);
  const scenarioId = useProgressStore((s) => s.activeScenario);
  const provider = useTutorStore((s) => s.provider);

  const handleSubmit = () => {
    if (!comment.trim()) return;
    add({
      rating,
      kind,
      comment: comment.trim(),
      context: { scenarioId, language: i18n.language, provider },
    });
    recordEvent('feedback_submitted', { kind, rating });
    setComment('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
  };

  const handleExport = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      feedback: entries,
      events,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `solacity-feedback-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!open) {
    return (
      <button
        type="button"
        className="feedback-fab"
        onClick={() => setOpen(true)}
        aria-label={t('feedback.open')}
        title={t('feedback.open')}
      >
        💬
      </button>
    );
  }

  return (
    <div className="feedback-panel" role="dialog" aria-label={t('feedback.title')}>
      <div className="feedback-header">
        <strong>{t('feedback.title')}</strong>
        <button type="button" onClick={() => setOpen(false)} aria-label={t('feedback.close')}>
          ×
        </button>
      </div>

      <label className="feedback-row">
        <span>{t('feedback.rating')}</span>
        <div className="feedback-stars">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              className={`star ${n <= rating ? 'star-on' : ''}`}
              onClick={() => setRating(n as 1 | 2 | 3 | 4 | 5)}
              aria-label={`${n} ${t('feedback.stars')}`}
            >
              ★
            </button>
          ))}
        </div>
      </label>

      <label className="feedback-row">
        <span>{t('feedback.kind')}</span>
        <select value={kind} onChange={(e) => setKind(e.target.value as FeedbackKind)}>
          {KINDS.map((k) => (
            <option key={k} value={k}>
              {t(`feedback.kinds.${k}`)}
            </option>
          ))}
        </select>
      </label>

      <textarea
        rows={4}
        placeholder={t('feedback.placeholder')}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <div className="feedback-actions">
        <button type="button" onClick={handleSubmit} disabled={!comment.trim()}>
          {t('feedback.submit')}
        </button>
        <button type="button" onClick={handleExport} disabled={entries.length === 0}>
          {t('feedback.export')} ({entries.length})
        </button>
      </div>

      {submitted && <p className="feedback-toast">{t('feedback.thanks')}</p>}
    </div>
  );
}
