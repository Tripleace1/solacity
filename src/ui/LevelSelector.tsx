import { useTranslation } from 'react-i18next';
import { useProgressStore, isScenarioUnlocked } from '../state/progressStore';
import { SCENARIOS, SCENARIO_ORDER, type ScenarioId } from '../scenarios/scenarios';

interface Props {
  onChange: (id: ScenarioId) => void;
}

export function LevelSelector({ onChange }: Props) {
  const { t } = useTranslation();
  const active = useProgressStore((s) => s.activeScenario);
  const cleared = useProgressStore((s) => s.clearedScenarios);
  const setActive = useProgressStore((s) => s.setActiveScenario);

  return (
    <nav className="level-selector" aria-label="Choose a level">
      {SCENARIO_ORDER.map((id) => {
        const scenario = SCENARIOS[id];
        const unlocked = isScenarioUnlocked(id, cleared);
        const isActive = active === id;
        const isClear = cleared.includes(id);
        const titleText = t(scenario.titleKey);
        return (
          <button
            key={id}
            type="button"
            className={`level-tab${isActive ? ' active' : ''}${unlocked ? '' : ' locked'}`}
            disabled={!unlocked}
            onClick={() => {
              setActive(id);
              onChange(id);
            }}
            title={unlocked ? t(scenario.blurbKey) : t('levelTab.unlockHint')}
          >
            <span className="level-tab-num">L{scenario.levelNumber}</span>
            <span className="level-tab-title">
              {titleText.replace(/^.*?\s*—\s*/, '')}
            </span>
            {isClear && <span className="level-tab-check">✓</span>}
            {!unlocked && <span className="level-tab-lock">🔒</span>}
          </button>
        );
      })}
    </nav>
  );
}
