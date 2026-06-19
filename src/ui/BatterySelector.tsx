import { useTranslation } from 'react-i18next';
import { useDesignStore } from '../state/designStore';
import type { BatteryChemistry } from '../engine/types';

const CHEMISTRIES: BatteryChemistry[] = ['lithium-ion', 'lead-acid'];

export function BatterySelector() {
  const { t } = useTranslation();
  const { battery, setBatteryCapacity, setBatteryChemistry, setMaxDoD } = useDesignStore();
  const dodLimit = battery.chemistry === 'lithium-ion' ? 0.9 : 0.5;

  return (
    <fieldset className="design-fieldset">
      <legend>{t('battery.title')}</legend>
      <label>
        {t('battery.capacity')}: <strong>{battery.capacityKWh} kWh</strong>
        <input
          type="range"
          min={2}
          max={60}
          step={1}
          value={battery.capacityKWh}
          onChange={(e) => setBatteryCapacity(Number(e.target.value))}
        />
      </label>
      <label>
        {t('battery.chemistry')}:
        <select
          value={battery.chemistry}
          onChange={(e) => {
            const next = e.target.value as BatteryChemistry;
            setBatteryChemistry(next);
            const limit = next === 'lithium-ion' ? 0.9 : 0.5;
            if (battery.maxDoD > limit) setMaxDoD(limit);
          }}
        >
          {CHEMISTRIES.map((c) => (
            <option key={c} value={c}>
              {t(`battery.chemistries.${c}`)}
            </option>
          ))}
        </select>
      </label>
      <label>
        {t('battery.maxDoD')}: <strong>{Math.round(battery.maxDoD * 100)}%</strong>
        <input
          type="range"
          min={0.3}
          max={dodLimit}
          step={0.05}
          value={battery.maxDoD}
          onChange={(e) => setMaxDoD(Number(e.target.value))}
        />
        <span className="hint">{t('battery.dodHint')}</span>
      </label>
    </fieldset>
  );
}
