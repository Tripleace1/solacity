import { useMemo, useState } from 'react';
import { useDesignStore } from '../state/designStore';
import { schoolLoads } from '../data/loadProfiles';
import { runWeek, type WeekOutcome } from '../engine/runWeek';
import { CityCanvas } from '../renderer/CityCanvas';
import { DEFAULT_BUILDINGS, type PowerStatus } from '../renderer/buildings';
import { PanelSelector } from './PanelSelector';
import { BatterySelector } from './BatterySelector';
import { LoadProfileChart } from './LoadProfileChart';
import { ResultsPanel } from './ResultsPanel';

export function DesignWorkshop() {
  const pv = useDesignStore((s) => s.pv);
  const battery = useDesignStore((s) => s.battery);
  const [outcome, setOutcome] = useState<WeekOutcome | null>(null);
  const [hour, setHour] = useState(12);

  const handleRun = () => {
    setOutcome(runWeek({ pv, battery, loads: schoolLoads }));
  };

  const peakSolarOutput = useMemo(() => {
    if (!outcome) return 0;
    const firstDay = outcome.days[0].result;
    return Math.max(...firstDay.hourlyGeneration);
  }, [outcome]);

  const powerStatusById: Record<string, PowerStatus> = useMemo(() => {
    const map: Record<string, PowerStatus> = {};
    for (const b of DEFAULT_BUILDINGS) {
      if (b.kind === 'solar-farm' || b.kind === 'battery') {
        map[b.id] = 'powered';
      } else if (b.kind === 'school') {
        if (!outcome) map[b.id] = 'unpowered';
        else if (outcome.passedFiveConsecutive) map[b.id] = 'powered';
        else if (outcome.avgReliabilityPct > 70) map[b.id] = 'partial';
        else map[b.id] = 'unpowered';
      } else {
        map[b.id] = 'unpowered';
      }
    }
    return map;
  }, [outcome]);

  const weather = outcome?.days[0].weather ?? 'sunny';

  return (
    <div className="workshop">
      <aside className="workshop-controls">
        <h2>Level 1: power the school</h2>
        <p className="hint">
          Abeokuta New District Primary School &mdash; 450 students, 6 classroom blocks, computer lab,
          water pump. Pass: 5 consecutive simulated days without losing critical loads.
        </p>
        <PanelSelector />
        <BatterySelector />
        <button className="run-button" onClick={handleRun}>
          Run 7-day simulation
        </button>
      </aside>

      <section className="workshop-stage">
        <CityCanvas
          width={720}
          height={460}
          hour={hour}
          weather={weather}
          solarOutputKWh={peakSolarOutput}
          powerStatusById={powerStatusById}
        />
        <label className="hour-slider">
          Preview hour: {hour}:00
          <input
            type="range"
            min={0}
            max={23}
            value={hour}
            onChange={(e) => setHour(Number(e.target.value))}
          />
        </label>
        <LoadProfileChart loads={schoolLoads} />
      </section>

      <section className="workshop-results">
        {outcome ? (
          <ResultsPanel outcome={outcome} />
        ) : (
          <div className="placeholder">
            <h3>Ready when you are</h3>
            <p>
              Pick a panel array and battery bank, then run the simulation. The school&apos;s power
              status indicator on the city will update.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
