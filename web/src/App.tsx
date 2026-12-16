import { useState } from 'react';
import Sketcher, { type Pt } from './Sketcher';

export default function App() {
  const [points, setPoints] = useState<Pt[]>([]);
  const [closed, setClosed] = useState(false);
  const [rampWidth, setRampWidth] = useState(1200);

  return (
    <div>
      <Sketcher points={points} setPoints={setPoints} closed={closed} setClosed={setClosed} />
      <input type="number" value={rampWidth} onChange={e => setRampWidth(parseInt(e.target.value) || 0)} /> Width (mm)
    </div>
  );
}