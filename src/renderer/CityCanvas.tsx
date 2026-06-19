import { useEffect, useMemo, useRef } from 'react';
import { Circle, Group, Layer, Line, Rect, Stage, Text } from 'react-konva';
import Konva from 'konva';
import { TILE_W, TILE_H, diamondPoints, tileToScreen } from './isometric';
import {
  DEFAULT_BUILDINGS,
  STATUS_COLORS,
  type Building,
  type PowerStatus,
} from './buildings';

export type WeatherKind = 'sunny' | 'partlyCloudy' | 'overcast';

interface CityCanvasProps {
  width?: number;
  height?: number;
  hour?: number;
  weather?: WeatherKind;
  solarOutputKWh?: number;
  powerStatusById?: Record<string, PowerStatus>;
  buildings?: Building[];
}

const GRID_TILES = 14;

function dayNightOverlay(hour: number): string {
  if (hour >= 6 && hour <= 18) {
    const noonDistance = Math.abs(12 - hour) / 6;
    const alpha = noonDistance * 0.25;
    return `rgba(20, 30, 80, ${alpha.toFixed(3)})`;
  }
  return 'rgba(8, 12, 40, 0.65)';
}

function weatherOverlay(weather: WeatherKind): { fill: string; cloudCount: number } {
  switch (weather) {
    case 'sunny':
      return { fill: 'rgba(255,255,255,0)', cloudCount: 0 };
    case 'partlyCloudy':
      return { fill: 'rgba(255,255,255,0.05)', cloudCount: 3 };
    case 'overcast':
      return { fill: 'rgba(180,180,200,0.18)', cloudCount: 7 };
  }
}

export function CityCanvas({
  width = 760,
  height = 520,
  hour = 12,
  weather = 'sunny',
  solarOutputKWh = 0,
  powerStatusById = {},
  buildings = DEFAULT_BUILDINGS,
}: CityCanvasProps) {
  const particleLayerRef = useRef<Konva.Layer>(null);

  const originX = width / 2;
  const originY = 60;

  const solarFarm = useMemo(
    () => buildings.find((b) => b.kind === 'solar-farm') ?? buildings[0],
    [buildings],
  );

  const gridDiamonds = useMemo(() => {
    const tiles: { x: number; y: number }[] = [];
    for (let tx = 0; tx < GRID_TILES; tx += 1) {
      for (let ty = 0; ty < GRID_TILES; ty += 1) {
        tiles.push(tileToScreen({ tx, ty }, originX, originY));
      }
    }
    return tiles;
  }, [originX, originY]);

  const buildingsWithScreen = useMemo(() => {
    return buildings.map((b) => {
      const center = tileToScreen(
        { tx: b.tile.tx + b.footprint.w / 2 - 0.5, ty: b.tile.ty + b.footprint.h / 2 - 0.5 },
        originX,
        originY,
      );
      return { ...b, screen: center };
    });
  }, [buildings, originX, originY]);

  const solarFarmScreen = useMemo(
    () =>
      tileToScreen(
        {
          tx: solarFarm.tile.tx + solarFarm.footprint.w / 2 - 0.5,
          ty: solarFarm.tile.ty + solarFarm.footprint.h / 2 - 0.5,
        },
        originX,
        originY,
      ),
    [solarFarm, originX, originY],
  );

  const consumers = useMemo(
    () => buildingsWithScreen.filter((b) => b.kind !== 'solar-farm' && b.kind !== 'battery'),
    [buildingsWithScreen],
  );

  useEffect(() => {
    const layer = particleLayerRef.current;
    if (!layer) return;

    const particles: { node: Konva.Circle; consumerIdx: number; t: number; speed: number }[] = [];
    const flowRate = Math.min(1, solarOutputKWh / 8);
    const particlesPerLink = Math.max(0, Math.round(flowRate * 4));

    consumers.forEach((_c, idx) => {
      for (let i = 0; i < particlesPerLink; i += 1) {
        const node = new Konva.Circle({
          x: solarFarmScreen.x,
          y: solarFarmScreen.y,
          radius: 3,
          fill: '#fde047',
          opacity: 0.85,
          shadowColor: '#fde047',
          shadowBlur: 6,
        });
        layer.add(node);
        particles.push({
          node,
          consumerIdx: idx,
          t: i / particlesPerLink,
          speed: 0.005 + flowRate * 0.01,
        });
      }
    });

    const anim = new Konva.Animation(() => {
      for (const p of particles) {
        p.t += p.speed;
        if (p.t > 1) p.t -= 1;
        const target = consumers[p.consumerIdx].screen;
        p.node.x(solarFarmScreen.x + (target.x - solarFarmScreen.x) * p.t);
        p.node.y(solarFarmScreen.y + (target.y - solarFarmScreen.y) * p.t);
      }
    }, layer);
    anim.start();

    return () => {
      anim.stop();
      for (const p of particles) p.node.destroy();
      layer.batchDraw();
    };
  }, [consumers, solarFarmScreen, solarOutputKWh]);

  const overlay = weatherOverlay(weather);
  const dayNight = dayNightOverlay(hour);

  return (
    <Stage width={width} height={height} style={{ background: '#1c2435' }}>
      <Layer>
        <Rect x={0} y={0} width={width} height={height} fill="#3a4456" />
      </Layer>

      <Layer listening={false}>
        {gridDiamonds.map((p, i) => (
          <Line
            key={i}
            points={diamondPoints(p.x, p.y)}
            closed
            stroke="rgba(255,255,255,0.05)"
            fill="rgba(255,255,255,0.02)"
            strokeWidth={1}
          />
        ))}
      </Layer>

      <Layer>
        {buildingsWithScreen.map((b) => {
          const status: PowerStatus = powerStatusById[b.id] ?? 'powered';
          const wallH = b.kind === 'solar-farm' ? 6 : 26;
          const footW = b.footprint.w * TILE_W * 0.45;
          const footH = b.footprint.h * TILE_H * 0.45;
          return (
            <Group key={b.id} x={b.screen.x} y={b.screen.y}>
              <Line
                points={diamondPoints(0, wallH, footW * 2, footH * 2)}
                closed
                fill={b.wallColor}
                stroke="rgba(0,0,0,0.3)"
                strokeWidth={1}
              />
              <Line
                points={diamondPoints(0, -wallH + 6, footW * 2, footH * 2)}
                closed
                fill={b.roofColor}
                stroke="rgba(0,0,0,0.4)"
                strokeWidth={1}
              />
              <Circle
                x={0}
                y={-wallH - 6}
                radius={5}
                fill={STATUS_COLORS[status]}
                stroke="rgba(0,0,0,0.6)"
                strokeWidth={1}
              />
              <Text
                x={-50}
                y={wallH + 18}
                width={100}
                align="center"
                text={b.label}
                fontSize={10}
                fill="rgba(255,255,255,0.85)"
              />
            </Group>
          );
        })}
      </Layer>

      <Layer ref={particleLayerRef} listening={false} />

      <Layer listening={false}>
        <Rect x={0} y={0} width={width} height={height} fill={overlay.fill} />
        {Array.from({ length: overlay.cloudCount }).map((_, i) => (
          <Group key={i} x={(i * 137) % width} y={20 + ((i * 53) % 120)}>
            <Circle radius={18} fill="rgba(240,240,255,0.55)" />
            <Circle x={20} y={4} radius={22} fill="rgba(240,240,255,0.55)" />
            <Circle x={42} y={-2} radius={16} fill="rgba(240,240,255,0.55)" />
          </Group>
        ))}
        <Rect x={0} y={0} width={width} height={height} fill={dayNight} />
      </Layer>
    </Stage>
  );
}
