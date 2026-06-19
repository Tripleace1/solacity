import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDesignStore } from '../state/designStore';
import { useProgressStore } from '../state/progressStore';
import { runWeek, type WeekOutcome } from '../engine/runWeek';
import { CityCanvas } from '../renderer/CityCanvas';
import { DEFAULT_BUILDINGS, type PowerStatus } from '../renderer/buildings';
import { SCENARIOS } from '../scenarios/scenarios';
import { evaluateBadges } from '../badges/badges';
import { PanelSelector } from './PanelSelector';
import { BatterySelector } from './BatterySelector';
import { LoadProfileChart } from './LoadProfileChart';
import { ResultsPanel } from './ResultsPanel';
import { TutorPanel } from './TutorPanel';
import { LevelSelector } from './LevelSelector';
import { BadgeShelf } from './BadgeShelf';
import { BadgeToast } from './BadgeToast';
import { useTutorStore } from '../state/tutorStore';
import { useEventLog } from '../feedback/eventLog';
import type { TriggerReason } from '../ai/types';
import type { BadgeId } from '../badges/badges';

export function DesignWorkshop() {
  const { t } = useTranslation();
  const pv = useDesignStore((s) => s.pv);
  const battery = useDesignStore((s) => s.battery);
  const applyStarter = useDesignStore((s) => s.applyStarter);
  const activeScenarioId = useProgressStore((s) => s.activeScenario);
  const awardClear = useProgressStore((s) => s.awardClear);
  const awardBadges = useProgressStore((s) => s.awardBadges);
  const previouslyEarned = useProgressStore((s) => s.badges);

  const scenario = SCENARIOS[activeScenarioId];
  const [outcome, setOutcome] = useState<WeekOutcome | null>(null);
  const [freshBadges, setFreshBadges] = useState<BadgeId[]>([]);
  const [hour, setHour] = useState(12);
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageWidth, setStageWidth] = useState(720);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      const w = Math.max(320, Math.min(840, entry.contentRect.width));
      setStageWidth(w);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const stageHeight = Math.round(stageWidth * 0.64);
  const setTutorOpen = useTutorStore((s) => s.setOpen);
  const resetTutor = useTutorStore((s) => s.reset);
  const bumpCompetency = useTutorStore((s) => s.bumpCompetency);
  const recordEvent = useEventLog((s) => s.record);

  useEffect(() => {
    applyStarter(scenario.starterPv, scenario.starterBattery);
  }, [activeScenarioId, applyStarter, scenario.starterPv, scenario.starterBattery]);

  const handleRun = () => {
    const next = runWeek({
      pv,
      battery,
      loads: scenario.loads,
      weather: scenario.weather,
    });
    setOutcome(next);
    resetTutor();
    setTutorOpen(true);
    recordEvent('sim_run', {
      scenarioId: scenario.id,
      avgReliabilityPct: next.avgReliabilityPct,
      passed: next.passedFiveConsecutive,
    });
    const cleared = next.passedFiveConsecutive;
    if (cleared) {
      awardClear(scenario.id);
      bumpCompetency();
      recordEvent('scenario_cleared', { scenarioId: scenario.id });
    }
    const earned = evaluateBadges({ pv, battery, outcome: next, scenario });
    const newOnes = earned.filter((id) => !previouslyEarned.includes(id));
    if (earned.length > 0) awardBadges(earned);
    if (newOnes.length > 0) {
      setFreshBadges(newOnes);
      newOnes.forEach((id) => recordEvent('badge_earned', { id }));
    }
  };

  const handleSwitchScenario = () => {
    setOutcome(null);
    setFreshBadges([]);
  };

  const trigger: TriggerReason = outcome
    ? outcome.passedFiveConsecutive
      ? 'level_complete'
      : 'fault_event'
    : 'hint_requested';

  const peakSolarOutput = useMemo(() => {
    if (!outcome) return 0;
    return Math.max(...outcome.days[0].result.hourlyGeneration);
  }, [outcome]);

  const powerStatusById: Record<string, PowerStatus> = useMemo(() => {
    const map: Record<string, PowerStatus> = {};
    for (const b of DEFAULT_BUILDINGS) {
      if (b.kind === 'solar-farm' || b.kind === 'battery') {
        map[b.id] = 'powered';
      } else if (scenario.focusBuildingKinds.includes(b.kind)) {
        if (!outcome) map[b.id] = 'unpowered';
        else if (outcome.passedFiveConsecutive) map[b.id] = 'powered';
        else if (outcome.avgReliabilityPct > 70) map[b.id] = 'partial';
        else map[b.id] = 'unpowered';
      } else {
        map[b.id] = 'unpowered';
      }
    }
    return map;
  }, [outcome, scenario.focusBuildingKinds]);

  const weather = outcome?.days[0].weather ?? 'sunny';

  return (
    <div className="workshop-wrapper">
      <LevelSelector onChange={handleSwitchScenario} />
      <div className="workshop">
        <aside className="workshop-controls">
          <h2>{t(scenario.titleKey)}</h2>
          <p className="hint">{t(scenario.blurbKey)}</p>
          <p className="hint">
            <em>{t('workshop.pass')}:</em> {t(scenario.successBlurbKey)}
          </p>
          <PanelSelector />
          <BatterySelector />
          <button className="run-button" onClick={handleRun}>
            {t('workshop.runSimulation')}
          </button>
          <BadgeShelf />
        </aside>

        <section className="workshop-stage" ref={stageRef}>
          <CityCanvas
            width={stageWidth}
            height={stageHeight}
            hour={hour}
            weather={weather}
            solarOutputKWh={peakSolarOutput}
            powerStatusById={powerStatusById}
          />
          <label className="hour-slider">
            {t('workshop.previewHour')}: {hour}:00
            <input
              type="range"
              min={0}
              max={23}
              value={hour}
              onChange={(e) => setHour(Number(e.target.value))}
            />
          </label>
          <LoadProfileChart loads={scenario.loads} />
        </section>

        <section className="workshop-results">
          {outcome ? (
            <ResultsPanel outcome={outcome} />
          ) : (
            <div className="placeholder">
              <h3>{t('workshop.readyHeader')}</h3>
              <p>{t('workshop.readyBody')}</p>
            </div>
          )}
          <div className="tutor-slot">
            <TutorPanel
              outcome={outcome}
              trigger={trigger}
              scenarioTitle={t(scenario.titleKey)}
            />
          </div>
        </section>
      </div>
      <BadgeToast badges={freshBadges} onDismiss={() => setFreshBadges([])} />
    </div>
  );
}
