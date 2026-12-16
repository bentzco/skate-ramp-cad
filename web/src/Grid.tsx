import { Layer, Line } from 'react-konva';

type Props = { width: number; height: number; scale: number ; groundPx: number };

export default function Grid({ width, height, scale, groundPx }: Props) {
  const lines = [];
  const step = 100 * scale;

  for (let x = 0; x < width; x += step) {
    lines.push(<Line key={`v-${x}`} points={[x, 0, x, height]} stroke="#ccc" strokeWidth={1} />);
  }

  for (let y = groundPx; y >= 0; y -= step) {
    lines.push(<Line key={`h-${y}`} points={[0, y, width, y]} stroke="#ccc" strokeWidth={1} />);
  }

  return (
    <Layer>
      {lines}
      <Line
        points={[0, groundPx, width, groundPx]}
        stroke="black"
        strokeWidth={2}
      />
    </Layer>
  );
}