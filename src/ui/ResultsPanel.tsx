import { EnergyBalanceChart } from './EnergyBalanceChart';
import type { WeekOutcome } from '../engine/runWeek';

interface Props {
  outcome: WeekOutcome;
}

const NGN = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 });

export function ResultsPanel({ outcome }: Props) {
  const cost = outcome.days[0].result.totalCost;
  const passed = outcome.passedFiveConsecutive;
  const focusDay = outcome.days.find((d) => !d.passed) ?? outcome.days[3];

  return (
    <section className="results-panel">
      <header className={passed ? 'verdict pass' : 'verdict fail'}>
        <h3>{passed ? 'Level 1 cleared' : 'Level 1 incomplete'}</h3>
        <p>
          {passed
            ? `${outcome.passedDays}/7 school days powered without losing critical loads.`
            : `${outcome.passedDays}/7 days powered. Critical loads lost on at least one day — debrief required.`}
        </p>
      </header>

      <ul className="metrics">
        <li><span>Avg reliability</span><strong>{outcome.avgReliabilityPct.toFixed(1)}%</strong></li>
        <li><span>Shed events (week)</span><strong>{outcome.totalShedEvents}</strong></li>
        <li><span>System CAPEX</span><strong>{NGN.format(cost.totalNGN)}</strong></li>
        <li><span>Of which battery</span><strong>{NGN.format(cost.batteryNGN)}</strong></li>
      </ul>

      <h4 style={{ marginBottom: '0.25rem' }}>
        Day {focusDay.day} &mdash; {focusDay.weather}
      </h4>
      <EnergyBalanceChart result={focusDay.result} />

      <table className="day-table">
        <thead>
          <tr><th>Day</th><th>Weather</th><th>Reliability</th><th>Shed events</th><th>Result</th></tr>
        </thead>
        <tbody>
          {outcome.days.map((d) => (
            <tr key={d.day}>
              <td>{d.day}</td>
              <td>{d.weather}</td>
              <td>{d.result.reliabilityPct.toFixed(0)}%</td>
              <td>{d.result.loadShedEvents.length}</td>
              <td>{d.passed ? '✓' : '✗'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
