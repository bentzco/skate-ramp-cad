import { useState } from 'react';
import Sketcher, { type Pt } from './Sketcher';

export default function App() {
  const [points, setPoints] = useState<Pt[]>([]);
  const [closed, setClosed] = useState(false);

  return (
    <div>
      <Sketcher points={points} setPoints={setPoints} closed={closed} setClosed={setClosed} />
    </div>
  );
}