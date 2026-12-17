import { useMemo, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { buildMesh } from './buildMesh';
import type { Pt } from './Sketcher';

type Props = { points: Pt[]; width: number; isClosed: boolean };

export default function Viewer({ points, width, isClosed }: Props) {
  const geometry = useMemo(
    () => (isClosed ? buildMesh(points, width) : null),
    [points, width, isClosed]
  );
  useEffect(() => () => geometry?.dispose(), [geometry]);

  return (
    <div style={{ height: 500 }}>
      <Canvas camera={{ position: [4000, 2500, 5000], far: 20000 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[2000, 4000, 3000]} />
        <gridHelper args={[6000, 60]} />
        { geometry && <mesh geometry={geometry}>
          <meshStandardMaterial color="#1e6091" />
        </mesh> }
        <OrbitControls />
      </Canvas>
    </div>
  );
}