import { useState } from 'react';
import { Stage, Layer, Line, Circle } from 'react-konva';
import type { KonvaEventObject } from 'konva/lib/Node';
import Grid from './Grid';

const SCALE = 0.25, W = 1000, H = 600, GROUND = H - 50, SNAP = 10;
type Pt = { x: number; y: number }; // mm, y up from ground

const snap = (v: number) => Math.round(v / SNAP) * SNAP;
const toPx = (p: Pt) => ({ x: p.x * SCALE, y: GROUND - p.y * SCALE });
const toMm = (px: number, py: number): Pt => ({ x: snap(px / SCALE), y: snap((GROUND - py) / SCALE) });

export default function App() {
  const [points, setPoints] = useState<Pt[]>([]);

  const onClick = (e: KonvaEventObject<MouseEvent>) => {
    const pos = e.target.getStage()!.getPointerPosition()!;
    const p = toMm(pos.x, pos.y);
    if (p.y < 0) return; 
    setPoints([...points, p]);
    console.log(p);
  };

  const flat = points.flatMap(p => { const q = toPx(p); return [q.x, q.y]; });

  return (
    <Stage width={W} height={H} onClick={onClick}>
      <Grid width={W} height={H} scale={SCALE} groundPx={GROUND} />
      <Layer>
        <Line points={flat} stroke="#1e6091" strokeWidth={2} />
        {points.map((p, i) => { const q = toPx(p); return <Circle key={i} x={q.x} y={q.y} radius={5} fill="#1e6091" />; })}
      </Layer>
    </Stage>
  );
}
