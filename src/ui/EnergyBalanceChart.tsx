import {
  Area,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { SimulationResult } from '../engine/types';

interface Props {
  result: SimulationResult;
  height?: number;
}

export function EnergyBalanceChart({ result, height = 220 }: Props) {
  const data = result.hourlyGeneration.map((gen, h) => ({
    hour: `${h}:00`,
    generation: Number(gen.toFixed(3)),
    load: Number(result.hourlyLoad[h].toFixed(3)),
    soc: Number((result.hourlyStateOfCharge[h] * 100).toFixed(1)),
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart data={data} margin={{ top: 8, right: 8, bottom: 8, left: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(127,127,127,0.2)" />
        <XAxis dataKey="hour" tick={{ fontSize: 10 }} interval={2} />
        <YAxis yAxisId="kwh" tick={{ fontSize: 10 }} label={{ value: 'kWh', angle: -90, fontSize: 10, position: 'insideLeft' }} />
        <YAxis yAxisId="soc" orientation="right" domain={[0, 100]} tick={{ fontSize: 10 }} />
        <Tooltip />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        <Area yAxisId="kwh" type="monotone" dataKey="generation" stroke="#22c55e" fill="rgba(34,197,94,0.25)" name="Generation" />
        <Area yAxisId="kwh" type="monotone" dataKey="load" stroke="#ef4444" fill="rgba(239,68,68,0.2)" name="Load" />
        <Line yAxisId="soc" type="monotone" dataKey="soc" stroke="#3b82f6" strokeWidth={2} dot={false} name="Battery SoC %" />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
