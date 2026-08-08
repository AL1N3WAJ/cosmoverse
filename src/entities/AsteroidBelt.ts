import * as THREE from 'three';
import { AU_TO_SCENE_VISUAL } from '@utils/constants';

/**
 * Main Asteroid Belt — InstancedMesh of 5,000 low-poly rocks
 * distributed in a toroidal region between 2.2 and 3.2 AU.
 * Uses a single draw call for full GPU efficiency.
 */
export class AsteroidBelt {
  public readonly mesh: THREE.InstancedMesh;

  private readonly _matrix  = new THREE.Matrix4();
  private readonly _position = new THREE.Vector3();
  private readonly _rotation = new THREE.Euler();
  private readonly _scale    = new THREE.Vector3();
  private readonly _quat     = new THREE.Quaternion();

  private orbitalAngles:  Float32Array;
  private orbitalRadii:   Float32Array;
  private orbitalSpeeds:  Float32Array;
  private orbitalHeights: Float32Array;

  constructor(count = 5_000, auToScene = AU_TO_SCENE_VISUAL) {
    // ── Geometry ────────────────────────────────────────────────────────────
    // Icosahedron gives a craggy rock look with minimal vertex count
    const geo = new THREE.IcosahedronGeometry(0.06, 0);

    // Slightly varied geometry per-instance via scale — instancing handles the rest
    const mat = new THREE.MeshStandardMaterial({
      color:     new THREE.Color(0.55, 0.50, 0.45),
      roughness: 0.95,
      metalness: 0.05,
    });

    this.mesh = new THREE.InstancedMesh(geo, mat, count);
    this.mesh.name = 'asteroid_belt';
    this.mesh.frustumCulled = true;
    this.mesh.castShadow    = false;
    this.mesh.receiveShadow = false;

    // ── Orbital Parameters (per instance) ──────────────────────────────────
    this.orbitalAngles  = new Float32Array(count);
    this.orbitalRadii   = new Float32Array(count);
    this.orbitalSpeeds  = new Float32Array(count);
    this.orbitalHeights = new Float32Array(count);

    const INNER_AU = 2.20;
    const OUTER_AU = 3.20;

    for (let i = 0; i < count; i++) {
      const angle  = Math.random() * 2.0 * Math.PI;
      const radius   = (INNER_AU + Math.random() * (OUTER_AU - INNER_AU)) * auToScene;
      const radiusAU = radius / auToScene;
      // Kepler 3rd law: period T ∝ a^1.5 → angular speed ω ∝ a^-1.5
      const speed    = 0.00035 / Math.pow(radiusAU, 1.5);
      const height = (Math.random() - 0.5) * 1.5 * auToScene * 0.05;

      this.orbitalAngles[i]  = angle;
      this.orbitalRadii[i]   = radius;
      this.orbitalSpeeds[i]  = speed;
      this.orbitalHeights[i] = height;

      // Initial placement
      this._placeAsteroid(i, angle, radius, height);
    }

    this.mesh.instanceMatrix.needsUpdate = true;
  }

  private _placeAsteroid(i: number, angle: number, radius: number, height: number): void {
    this._position.set(
      radius * Math.cos(angle),
      height,
      radius * Math.sin(angle),
    );
    this._rotation.set(
      Math.random() * Math.PI,
      Math.random() * Math.PI,
      Math.random() * Math.PI,
    );
    const s = 0.4 + Math.random() * 1.2; // size variation
    this._scale.set(s, s * (0.7 + Math.random() * 0.6), s * (0.7 + Math.random() * 0.6));

    this._quat.setFromEuler(this._rotation);
    this._matrix.compose(this._position, this._quat, this._scale);
    this.mesh.setMatrixAt(i, this._matrix);
  }

  /**
   * Update all asteroid positions. Called every frame.
   * @param wallDeltaSec Wall-clock delta in seconds (used for angular velocity)
   */
  update(wallDeltaSec: number): void {
    const count = this.orbitalAngles.length;
    for (let i = 0; i < count; i++) {
      this.orbitalAngles[i] += this.orbitalSpeeds[i] * wallDeltaSec;
      this._placeAsteroid(
        i,
        this.orbitalAngles[i],
        this.orbitalRadii[i],
        this.orbitalHeights[i],
      );
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  addTo(scene: THREE.Scene): void {
    scene.add(this.mesh);
  }

  setVisible(v: boolean): void {
    this.mesh.visible = v;
  }
}
