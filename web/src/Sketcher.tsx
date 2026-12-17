import { useState, useEffect, type Dispatch, type SetStateAction } from 'react';
import { Stage, Layer, Line, Circle, Text } from 'react-konva';
import type { KonvaEventObject } from 'konva/lib/Node';
import Grid from './Grid';

const SCALE = 0.25, W = 1000, H = 600, GROUND = H - 50, SNAP = 10;
export type Pt = { x: number; y: number };

type Props = { points: Pt[]; setPoints: Dispatch<SetStateAction<Pt[]>>; closed: boolean; setClosed: (c: boolean) => void; };

const snap = (v: number) => Math.round(v / SNAP) * SNAP;
const toPx = (p: Pt) => ({ x: p.x * SCALE, y: GROUND - p.y * SCALE });
const toMm = (px: number, py: number): Pt => ({ x: Math.max(0, snap(px / SCALE)), y: Math.max(0, snap((GROUND - py) / SCALE)) });

const QUARTER_PIPE: Pt[] = [{ x: 1000, y: 0 }, { x: 3300, y: 0 }, { x: 3020, y: 20 }, { x: 2750, y: 80 }, { x: 2500, y: 190 }, { x: 2260, y: 330 }, { x: 2040, y: 510 }, { x: 1860, y: 710 }, { x: 1710, y: 950 }, { x: 1600, y: 1200 }, { x: 1000, y: 1200 }];

export default function Sketcher({ points, setPoints, closed, setClosed }: Props) {
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Added ignore any key that comes from a form field to avoid interfering with typing
      const t = e.target as HTMLElement;
      if (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA') return;

      if ((e.key === 'Backspace' || e.key === 'Delete') && selected !== null) {
        setPoints(pts => pts.filter((_, i) => i !== selected));
        setSelected(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected, setPoints]);

  const onStageClick = (e: KonvaEventObject<MouseEvent>) => {
    const pos = e.target.getStage()!.getPointerPosition()!;
    if (GROUND - pos.y < 0) return; 
    setPoints(pts => [...pts, toMm(pos.x, pos.y)]);
    setSelected(null);
  };

  const onDrag = (i: number) => (e: KonvaEventObject<DragEvent>) => {
    const p = toMm(e.target.x(), e.target.y());
    e.target.position(toPx(p)); 
    setPoints(pts => pts.map((old, j) => (j === i ? p : old)));
  };

  const flat = points.flatMap(p => { const q = toPx(p); return [q.x, q.y]; });
  const isClosed = closed && points.length >= 3;

  return (
    <>
      <div style={{ padding: 8 }}>
        <label>
          <input type="checkbox" checked={closed} onChange={e => setClosed(e.target.checked)} /> Close shape
        </label>
        <button onClick={() => console.log(JSON.stringify(points))} style={{ marginLeft: 12 }}>Log points</button>
        <button onClick={() => { setPoints([]); setSelected(null); }} style={{ marginLeft: 8 }}>Clear</button>
        <button onClick={() => { setPoints(QUARTER_PIPE); setClosed(true); setSelected(null); }} style={{ marginLeft: 8 }}>Quarter-Pipe Template</button>
      </div>
      <Stage width={W} height={H} onClick={onStageClick}>
        <Grid width={W} height={H} scale={SCALE} groundPx={GROUND} />
        <Layer>
          <Line points={flat} closed={isClosed} stroke="#1e6091" strokeWidth={2}
            fill={isClosed ? 'rgba(30,96,145,0.15)' : undefined} />
        {points.map((a, i) => {
               let b: Pt;
                // check if there is a next point
                if (i < points.length - 1) {
                     b = points[i + 1];
                } else if (isClosed) {
                    b = points[0];
                } else {
                    return null;
                }

                // Find midpoint
                const midpointMm = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
                const midpoint = toPx(midpointMm);

                const length = Math.hypot(b.x - a.x, b.y - a.y);

              return (
                <Text key={`Len-${i}`} x={midpoint.x} width={60} offsetX={30} y={midpoint.y - 10} align="center" text={`${Math.round(length)} mm`} fontSize={12} listening={false} fill="#fefefe" />
              );
            })}

        {points.map((p, i) => {
            const q = toPx(p);
            return (
              <Circle key={i} x={q.x} y={q.y} radius={6} draggable
                fill={i === selected ? '#e76f51' : '#1e6091'}
                onClick={e => { e.cancelBubble = true; setSelected(i); }}
                onDragStart={() => setSelected(i)}
                onDragMove={onDrag(i)} />
            );
          })}
        </Layer>
      </Stage>
    </>
  );
}