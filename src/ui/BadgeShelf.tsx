import { useTranslation } from 'react-i18next';
import { useProgressStore } from '../state/progressStore';
import { BADGES, type BadgeId } from '../badges/badges';

const ALL_IDS = Object.keys(BADGES) as BadgeId[];

export function BadgeShelf() {
  const { t } = useTranslation();
  const earned = useProgressStore((s) => s.badges);
  return (
    <section className="badge-shelf">
      <h3>{t('badges.title')}</h3>
      <ul>
        {ALL_IDS.map((id) => {
          const b = BADGES[id];
          const got = earned.includes(id);
          const title = t(`badges.items.${id}.title`);
          const blurb = t(`badges.items.${id}.blurb`);
          return (
            <li
              key={id}
              className={`badge ${got ? 'badge-earned' : 'badge-locked'}`}
              title={blurb}
            >
              <span className="badge-emoji">{b.emoji}</span>
              <div className="badge-text">
                <strong>{title}</strong>
                <span>{blurb}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
