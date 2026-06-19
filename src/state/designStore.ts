import { create } from 'zustand';
import type { BatteryConfig, PvConfig } from '../engine/types';

interface DesignState {
  pv: PvConfig;
  battery: BatteryConfig;
  setPanelCount: (n: number) => void;
  setOrientation: (o: PvConfig['orientation']) => void;
  setTilt: (t: number) => void;
  setBatteryCapacity: (c: number) => void;
  setBatteryChemistry: (c: BatteryConfig['chemistry']) => void;
  setMaxDoD: (d: number) => void;
  applyStarter: (pv: PvConfig, battery: BatteryConfig) => void;
}

export const useDesignStore = create<DesignState>((set) => ({
  pv: { panelCount: 8, wattPeak: 400, orientation: 'south', tiltAngle: 7 },
  battery: { capacityKWh: 10, chemistry: 'lithium-ion', maxDoD: 0.8 },
  setPanelCount: (n) => set((s) => ({ pv: { ...s.pv, panelCount: n } })),
  setOrientation: (o) => set((s) => ({ pv: { ...s.pv, orientation: o } })),
  setTilt: (t) => set((s) => ({ pv: { ...s.pv, tiltAngle: t } })),
  setBatteryCapacity: (c) => set((s) => ({ battery: { ...s.battery, capacityKWh: c } })),
  setBatteryChemistry: (c) => set((s) => ({ battery: { ...s.battery, chemistry: c } })),
  setMaxDoD: (d) => set((s) => ({ battery: { ...s.battery, maxDoD: d } })),
  applyStarter: (pv, battery) => set({ pv, battery }),
}));
