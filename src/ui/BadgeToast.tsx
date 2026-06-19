import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { BADGES, type BadgeId } from '../badges/badges';

interface Props {
  badges: BadgeId[];
  onDismiss: () => void;
}

export function BadgeToast({ badges, onDismiss }: Props) {
  const { t } = useTranslation();
  useEffect(() => {
    if (badges.length === 0) return;
    const tid = setTimeout(onDismiss, 6000);
    return () => clearTimeout(tid);
  }, [badges, onDismiss]);

  if (badges.length === 0) return null;

  return (
    <div className="badge-toast" role="status" aria-live="polite">
      <div className="badge-toast-header">
        <strong>
          {badges.length > 1 ? t('badges.newAchievements') : t('badges.newAchievement')}
        </strong>
        <button type="button" onClick={onDismiss} aria-label={t('badges.dismiss')}>
          ×
        </button>
      </div>
      <ul>
        {badges.map((id) => (
          <li key={id}>
            <span>{BADGES[id].emoji}</span>
            <div>
              <strong>{t(`badges.items.${id}.title`)}</strong>
              <p>{t(`badges.items.${id}.blurb`)}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
