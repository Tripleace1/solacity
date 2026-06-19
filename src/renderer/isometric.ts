export const TILE_W = 64;
export const TILE_H = 32;

export interface TilePoint {
  tx: number;
  ty: number;
}

export interface ScreenPoint {
  x: number;
  y: number;
}

export function tileToScreen({ tx, ty }: TilePoint, originX: number, originY: number): ScreenPoint {
  return {
    x: originX + (tx - ty) * (TILE_W / 2),
    y: originY + (tx + ty) * (TILE_H / 2),
  };
}

export function diamondPoints(cx: number, cy: number, w = TILE_W, h = TILE_H): number[] {
  return [cx, cy - h / 2, cx + w / 2, cy, cx, cy + h / 2, cx - w / 2, cy];
}
