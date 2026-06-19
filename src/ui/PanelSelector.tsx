import { useTranslation } from 'react-i18next';
import { useDesignStore } from '../state/designStore';
import type { PanelOrientation } from '../engine/types';

const ORIENTATIONS: PanelOrientation[] = ['south', 'east-west-split', 'east', 'west', 'north'];

export function PanelSelector() {
  const { t } = useTranslation();
  const { pv, setPanelCount, setOrientation, setTilt } = useDesignStore();

  return (
    <fieldset className="design-fieldset">
      <legend>{t('panel.title')}</legend>
      <label>
        {t('panel.panelCount')}: <strong>{pv.panelCount}</strong>
        <input
          type="range"
          min={4}
          max={32}
          value={pv.panelCount}
          onChange={(e) => setPanelCount(Number(e.target.value))}
        />
        <span className="hint">{t('panel.wattPeak')}: 400 Wp</span>
      </label>
      <label>
        {t('panel.orientation')}:
        <select
          value={pv.orientation}
          onChange={(e) => setOrientation(e.target.value as PanelOrientation)}
        >
          {ORIENTATIONS.map((o) => (
            <option key={o} value={o}>
              {t(`panel.orientations.${o}`)}
            </option>
          ))}
        </select>
        <span className="hint">{t('panel.orientationHint')}</span>
      </label>
      <label>
        {t('panel.tilt')}: <strong>{pv.tiltAngle}&deg;</strong>
        <input
          type="range"
          min={0}
          max={45}
          value={pv.tiltAngle}
          onChange={(e) => setTilt(Number(e.target.value))}
        />
        <span className="hint">{t('panel.tiltHint')}</span>
      </label>
    </fieldset>
  );
}
