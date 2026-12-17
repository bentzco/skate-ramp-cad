import * as THREE from 'three';
import { STLExporter } from 'three/addons/exporters/STLExporter.js';
import { buildMesh } from './buildMesh';
import type { Pt } from './Sketcher';

export function exportStl(points: Pt[], width: number) {
    if (points.length < 3) return null;

    const geometry = buildMesh(points, width);
    const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial());

    const data = new STLExporter().parse(mesh, {binary: true});
    const blob = new Blob([data], { type: 'model/stl' });

    // make an <a> set href = URL.createObjectURL(blob) and download = "ramp.stl" and click it to download the file
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'ramp.stl';
    a.click();

    geometry.dispose();
}



