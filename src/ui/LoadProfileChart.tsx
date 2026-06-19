import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useTranslation } from 'react-i18next';
import type { PrioritizedLoad } from '../engine/types';

interface LoadProfileChartProps {
  loads: PrioritizedLoad[];
  height?: number;
}

const PRIORITY_COLORS = {
  critical: '#ef4444',
  essential: '#facc15',
  'non-critical': '#94a3b8',
} as const;

export function LoadProfileChart({ loads, height = 220 }: LoadProfileChartProps) {
  const { t } = useTranslation();
  const data = Array.from({ length: 24 }, (_, h) => {
    const row: Record<string, number | string> = { hour: `${h}:00` };
    for (const load of loads) {
      row[load.label] = load.hourlyKWh[h] ?? 0;
    }
    return row;
  });

  return (
    <div>
      <h4 style={{ margin: '0 0 0.5rem' }}>{t('loads.title')}</h4>
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data} margin={{ top: 8, right: 8, bottom: 8, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(127,127,127,0.2)" />
          <XAxis dataKey="hour" tick={{ fontSize: 10 }} interval={2} />
          <YAxis tick={{ fontSize: 10 }} />
          <Tooltip />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          {loads.map((load) => (
            <Bar
              key={load.id}
              dataKey={load.label}
              stackId="loads"
              fill={PRIORITY_COLORS[load.priority]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
