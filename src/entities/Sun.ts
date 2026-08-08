import * as THREE from 'three';
import sunVert from '@shaders/sun.vert';
import sunFrag from '@shaders/sun.frag';
import { SUN_VISUAL_RADIUS } from '@utils/constants';
import type { SunData } from '@data/solarSystem';

/**
 * The Sun entity — procedural solar surface shader + point light + optional lens corona.
 * Always fixed at scene origin (0, 0, 0).
 */
export class Sun {
  public readonly group: THREE.Group;
  public readonly light: THREE.PointLight;
  public readonly mesh: THREE.Mesh;

  private material: THREE.ShaderMaterial;
  private uniforms: { uTime: { value: number }; uEmissionStrength: { value: number } };

  public readonly data: SunData;

  constructor(data: SunData, radius = SUN_VISUAL_RADIUS) {
    this.data  = data;
    this.group = new THREE.Group();
    this.group.name = 'sun';

    // ── Shader Uniforms ────────────────────────────────────────────────────
    this.uniforms = {
      uTime:            { value: 0.0 },
      uEmissionStrength: { value: 1.6 },
    };

    // ── Surface Mesh ───────────────────────────────────────────────────────
    const geo = new THREE.SphereGeometry(radius, 64, 64);
    this.material = new THREE.ShaderMaterial({
      vertexShader:   sunVert,
      fragmentShader: sunFrag,
      uniforms: this.uniforms,
      side: THREE.FrontSide,
    });

    this.mesh      = new THREE.Mesh(geo, this.material);
    this.mesh.name = 'sun_mesh';
    this.mesh.castShadow    = false;
    this.mesh.receiveShadow = false;
    this.group.add(this.mesh);

    // ── Corona Halo (additive sphere slightly larger than sun) ─────────────
    const coronaGeo = new THREE.SphereGeometry(radius * 1.35, 32, 32);
    const coronaMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(1.0, 0.65, 0.20),
      transparent: true,
      opacity: 0.12,
      side: THREE.BackSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const coronaMesh = new THREE.Mesh(coronaGeo, coronaMat);
    this.group.add(coronaMesh);

    // ── Outer Glow Disc (billboard-like) ──────────────────────────────────
    const glowGeo = new THREE.SphereGeometry(radius * 2.0, 16, 16);
    const glowMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(1.0, 0.82, 0.40),
      transparent: true,
      opacity: 0.05,
      side: THREE.BackSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.group.add(new THREE.Mesh(glowGeo, glowMat));

    // ── Point Light ────────────────────────────────────────────────────────
    this.light = new THREE.PointLight(0xfff5e0, 3.5, 0, 1.4); // warm white, infinite range
    this.light.position.set(0, 0, 0);
    this.group.add(this.light);

    // Ambient fill (prevents pitch-black backs of planets)
    const ambient = new THREE.AmbientLight(0x111122, 0.12);
    this.group.add(ambient);

    // Ensure Sun is at world origin
    this.group.position.set(0, 0, 0);
  }

  /** Called every frame with simulation time (seconds since epoch) */
  update(timeSec: number): void {
    this.uniforms.uTime.value = timeSec * 0.001; // slower drift for sun
    this.mesh.rotation.y = timeSec * 0.00005;    // very slow axial rotation
  }

  addTo(scene: THREE.Scene): void {
    scene.add(this.group);
  }

  setBloomLayer(bloomLayer: number): void {
    this.mesh.layers.enable(bloomLayer);
  }
}
