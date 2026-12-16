import { useState } from 'react';
import Sketcher, { type Pt } from './Sketcher';
import Viewer from './Viewer';

export default function App() {
  const [points, setPoints] = useState<Pt[]>([]);
  const [closed, setClosed] = useState(false);
  const [rampWidth, setRampWidth] = useState(1200);

  return (
    <div>
      <label>
        Ramp Width (mm):
        <input type="number" value={rampWidth} onChange={e => setRampWidth(Math.max(0, parseInt(e.target.value) || 0))} />
      </label>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        <Sketcher points={points} setPoints={setPoints} closed={closed} setClosed={setClosed} />
        <div style={{ flex: 1, minWidth: 400 }}>
          <Viewer points={points} width={rampWidth} isClosed={closed && points.length >= 3} />
        </div>
      </div>
    </div>
  );
}

