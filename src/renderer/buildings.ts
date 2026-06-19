import type { TilePoint } from './isometric';

export type BuildingKind =
  | 'school'
  | 'clinic'
  | 'residential'
  | 'market'
  | 'solar-farm'
  | 'battery';

export type PowerStatus = 'powered' | 'partial' | 'unpowered';

export interface Building {
  id: string;
  kind: BuildingKind;
  label: string;
  tile: TilePoint;
  footprint: { w: number; h: number };
  roofColor: string;
  wallColor: string;
}

export const DEFAULT_BUILDINGS: Building[] = [
  {
    id: 'solar-farm',
    kind: 'solar-farm',
    label: 'Solar farm',
    tile: { tx: 5, ty: 1 },
    footprint: { w: 3, h: 3 },
    roofColor: '#1e3a8a',
    wallColor: '#3b82f6',
  },
  {
    id: 'battery',
    kind: 'battery',
    label: 'Battery storage',
    tile: { tx: 8, ty: 2 },
    footprint: { w: 2, h: 2 },
    roofColor: '#374151',
    wallColor: '#6b7280',
  },
  {
    id: 'school',
    kind: 'school',
    label: 'Primary school',
    tile: { tx: 1, ty: 4 },
    footprint: { w: 3, h: 2 },
    roofColor: '#b45309',
    wallColor: '#fbbf24',
  },
  {
    id: 'clinic',
    kind: 'clinic',
    label: 'Health clinic',
    tile: { tx: 8, ty: 5 },
    footprint: { w: 2, h: 2 },
    roofColor: '#b91c1c',
    wallColor: '#fecaca',
  },
  {
    id: 'res-1',
    kind: 'residential',
    label: 'Residential A',
    tile: { tx: 2, ty: 7 },
    footprint: { w: 2, h: 2 },
    roofColor: '#65a30d',
    wallColor: '#bef264',
  },
  {
    id: 'res-2',
    kind: 'residential',
    label: 'Residential B',
    tile: { tx: 5, ty: 8 },
    footprint: { w: 2, h: 2 },
    roofColor: '#65a30d',
    wallColor: '#bef264',
  },
  {
    id: 'res-3',
    kind: 'residential',
    label: 'Residential C',
    tile: { tx: 8, ty: 8 },
    footprint: { w: 2, h: 2 },
    roofColor: '#65a30d',
    wallColor: '#bef264',
  },
  {
    id: 'res-4',
    kind: 'residential',
    label: 'Residential D',
    tile: { tx: 1, ty: 10 },
    footprint: { w: 2, h: 2 },
    roofColor: '#65a30d',
    wallColor: '#bef264',
  },
  {
    id: 'market',
    kind: 'market',
    label: 'Market',
    tile: { tx: 5, ty: 11 },
    footprint: { w: 3, h: 2 },
    roofColor: '#7c2d12',
    wallColor: '#fdba74',
  },
];

export const STATUS_COLORS: Record<PowerStatus, string> = {
  powered: '#22c55e',
  partial: '#facc15',
  unpowered: '#ef4444',
};
