import { useDesignStore } from '../state/designStore';
import type { PanelOrientation } from '../engine/types';

export function PanelSelector() {
  const { pv, setPanelCount, setOrientation, setTilt } = useDesignStore();

  return (
    <fieldset className="design-fieldset">
      <legend>Solar PV array</legend>
      <label>
        Panel count: <strong>{pv.panelCount}</strong>
        <input
          type="range"
          min={4}
          max={24}
          value={pv.panelCount}
          onChange={(e) => setPanelCount(Number(e.target.value))}
        />
        <span className="hint">Each panel: 400 Wp monocrystalline</span>
      </label>
      <label>
        Orientation:
        <select
          value={pv.orientation}
          onChange={(e) => setOrientation(e.target.value as PanelOrientation)}
        >
          <option value="south">South-facing</option>
          <option value="east-west-split">East/west split</option>
          <option value="east">East</option>
          <option value="west">West</option>
          <option value="north">North (suboptimal)</option>
        </select>
      </label>
      <label>
        Tilt angle: <strong>{pv.tiltAngle}&deg;</strong>
        <input
          type="range"
          min={0}
          max={45}
          value={pv.tiltAngle}
          onChange={(e) => setTilt(Number(e.target.value))}
        />
        <span className="hint">Abeokuta latitude is ~7&deg;</span>
      </label>
    </fieldset>
  );
}
