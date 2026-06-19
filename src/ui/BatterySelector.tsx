import { useDesignStore } from '../state/designStore';
import type { BatteryChemistry } from '../engine/types';

export function BatterySelector() {
  const { battery, setBatteryCapacity, setBatteryChemistry, setMaxDoD } = useDesignStore();
  const dodLimit = battery.chemistry === 'lithium-ion' ? 0.9 : 0.5;

  return (
    <fieldset className="design-fieldset">
      <legend>Battery storage</legend>
      <label>
        Capacity: <strong>{battery.capacityKWh} kWh</strong>
        <input
          type="range"
          min={2}
          max={40}
          step={1}
          value={battery.capacityKWh}
          onChange={(e) => setBatteryCapacity(Number(e.target.value))}
        />
      </label>
      <label>
        Chemistry:
        <select
          value={battery.chemistry}
          onChange={(e) => {
            const next = e.target.value as BatteryChemistry;
            setBatteryChemistry(next);
            const limit = next === 'lithium-ion' ? 0.9 : 0.5;
            if (battery.maxDoD > limit) setMaxDoD(limit);
          }}
        >
          <option value="lithium-ion">Lithium-ion (high DoD, premium)</option>
          <option value="lead-acid">Lead-acid (cheaper, shorter life)</option>
        </select>
      </label>
      <label>
        Depth of discharge: <strong>{Math.round(battery.maxDoD * 100)}%</strong>
        <input
          type="range"
          min={0.3}
          max={dodLimit}
          step={0.05}
          value={battery.maxDoD}
          onChange={(e) => setMaxDoD(Number(e.target.value))}
        />
        <span className="hint">Cap: {Math.round(dodLimit * 100)}% for chosen chemistry</span>
      </label>
    </fieldset>
  );
}
