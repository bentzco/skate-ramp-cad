import { useState } from 'react';
import Sketcher, { type Pt } from './Sketcher';
import Viewer from './Viewer';
import { exportStl } from './exportStl';

export default function App() {
  const [points, setPoints] = useState<Pt[]>([]);
  const [closed, setClosed] = useState(false);
  const [rampWidth, setRampWidth] = useState(1200);
  const isClosed = closed && points.length >= 3;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 12 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <label>
          Ramp Width (mm):
          <input type="number" min={1} value={rampWidth} onChange={e => setRampWidth(Math.max(1, parseInt(e.target.value) || 1))} />
        </label>
        <button disabled={!isClosed} onClick={() => exportStl(points, rampWidth)}>
          Download STL
        </button>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        <Sketcher points={points} setPoints={setPoints} closed={closed} setClosed={setClosed} />
        <div style={{ flex: 1, minWidth: 400 }}>
          <Viewer points={points} width={rampWidth} isClosed={isClosed} />
        </div>
      </div>
    </div>
  );
}

