import { useTranslation } from 'react-i18next';
import { UI_LANGUAGE_LABELS, setUILanguage, type UILanguage } from '../i18n';
import { useEventLog } from '../feedback/eventLog';

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const recordEvent = useEventLog((s) => s.record);
  const current = (i18n.language ?? 'en') as UILanguage;
  return (
    <label className="language-switcher">
      <span>{t('app.language')}:</span>
      <select
        value={current}
        onChange={(e) => {
          const next = e.target.value as UILanguage;
          setUILanguage(next);
          recordEvent('language_changed', { from: current, to: next });
        }}
        aria-label={t('app.language')}
      >
        {(Object.keys(UI_LANGUAGE_LABELS) as UILanguage[]).map((code) => (
          <option key={code} value={code}>
            {UI_LANGUAGE_LABELS[code]}
          </option>
        ))}
      </select>
    </label>
  );
}
