import * as THREE from 'three';
import type { Pt } from './Sketcher';

export function buildMesh(points: Pt[], width: number): THREE.ExtrudeGeometry {
    const shape = new THREE.Shape();
    shape.moveTo(points[0].x, points[0].y);

    for (let i = 1; i < points.length; i++) {
        shape.lineTo(points[i].x, points[i].y);
    }

    const extrudeSettings = {
        steps: 1,
        depth: width,
        bevelEnabled: false,
    };
    
    const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geometry.translate(-2150, 0, -width / 2); 


    return geometry;
}   