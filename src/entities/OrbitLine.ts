import * as THREE from 'three';
import type { OrbitalElements } from '@data/solarSystem';
import { sampleOrbitPath } from '@utils/orbitalMath';
import { AU_TO_SCENE_VISUAL } from '@utils/constants';

/**
 * Orbital path line visualized as a THREE.LineLoop.
 * Color-fades based on inclination. Toggleable visibility.
 */
export class OrbitLine {
  public readonly object: THREE.LineLoop;

  constructor(
    elements: OrbitalElements,
    color = 0x334466,
    opacity = 0.45,
    numPoints = 256,
    auToScene = AU_TO_SCENE_VISUAL,
  ) {
    const points   = sampleOrbitPath(elements, numPoints, auToScene);
    const geometry = new THREE.BufferGeometry().setFromPoints(points);

    const material = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    this.object = new THREE.LineLoop(geometry, material);
    this.object.frustumCulled = false;
  }

  setVisible(v: boolean): void {
    this.object.visible = v;
  }

  setOpacity(o: number): void {
    (this.object.material as THREE.LineBasicMaterial).opacity = o;
  }

  addTo(scene: THREE.Scene): void {
    scene.add(this.object);
  }
}
