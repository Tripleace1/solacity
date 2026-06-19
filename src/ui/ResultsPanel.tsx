import { useTranslation } from 'react-i18next';
import { EnergyBalanceChart } from './EnergyBalanceChart';
import type { WeekOutcome } from '../engine/runWeek';

interface Props {
  outcome: WeekOutcome;
}

const NGN = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  maximumFractionDigits: 0,
});

export function ResultsPanel({ outcome }: Props) {
  const { t } = useTranslation();
  const cost = outcome.days[0].result.totalCost;
  const passed = outcome.passedFiveConsecutive;
  const focusDay = outcome.days.find((d) => !d.passed) ?? outcome.days[3];

  return (
    <section className="results-panel">
      <header className={passed ? 'verdict pass' : 'verdict fail'}>
        <h3>{passed ? t('results.cleared') : t('results.incomplete')}</h3>
        <p>
          {passed
            ? t('results.daysPowered', { count: outcome.passedDays })
            : t('results.daysFailed', { count: outcome.passedDays })}
        </p>
      </header>

      <ul className="metrics">
        <li>
          <span>{t('results.avgReliability')}</span>
          <strong>{outcome.avgReliabilityPct.toFixed(1)}%</strong>
        </li>
        <li>
          <span>{t('results.shedEvents')}</span>
          <strong>{outcome.totalShedEvents}</strong>
        </li>
        <li>
          <span>{t('results.capex')}</span>
          <strong>{NGN.format(cost.totalNGN)}</strong>
        </li>
        <li>
          <span>{t('results.batteryShare')}</span>
          <strong>{NGN.format(cost.batteryNGN)}</strong>
        </li>
      </ul>

      <h4 style={{ marginBottom: '0.25rem' }}>
        {t('results.dayHeading', {
          day: focusDay.day,
          weather: t(`weather.${focusDay.weather}`),
        })}
      </h4>
      <EnergyBalanceChart result={focusDay.result} />

      <table className="day-table">
        <thead>
          <tr>
            <th>{t('results.tableHeaders.day')}</th>
            <th>{t('results.tableHeaders.weather')}</th>
            <th>{t('results.tableHeaders.reliability')}</th>
            <th>{t('results.tableHeaders.shedEvents')}</th>
            <th>{t('results.tableHeaders.result')}</th>
          </tr>
        </thead>
        <tbody>
          {outcome.days.map((d) => (
            <tr key={d.day}>
              <td>{d.day}</td>
              <td>{t(`weather.${d.weather}`)}</td>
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
