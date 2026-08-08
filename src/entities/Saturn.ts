import * as THREE from 'three';
import { Planet } from './Planet';
import type { PlanetData } from '@data/solarSystem';
import { AU_TO_SCENE_VISUAL, PLANET_VISUAL_SCALE } from '@utils/constants';

/**
 * Saturn entity — extends Planet with a ring system.
 * Ring geometry uses a custom UV-mapped RingGeometry with ring texture alpha.
 */
export class Saturn extends Planet {
  public readonly rings: THREE.Mesh;

  constructor(data: PlanetData, auToScene = AU_TO_SCENE_VISUAL) {
    super(data, auToScene);

    const visualRadius = PLANET_VISUAL_SCALE['saturn'] ?? 1.0;

    // ── Ring Geometry ──────────────────────────────────────────────────────
    // Saturn's rings span 1.11 to 2.27 planet radii
    const innerRadius = visualRadius * 1.20;
    const outerRadius = visualRadius * 2.30;
    const ringGeo = new THREE.RingGeometry(innerRadius, outerRadius, 128, 4);

    // RingGeometry default UVs map radially — remap to use as 1D ring texture
    this.remapRingUVs(ringGeo, innerRadius, outerRadius);

    // ── Ring Material ──────────────────────────────────────────────────────
    const ringTexture = data.textures.ringMap
      ? new THREE.TextureLoader().load(data.textures.ringMap)
      : this.generateRingTexture();

    const ringMat = new THREE.MeshBasicMaterial({
      map:         ringTexture,
      side:        THREE.DoubleSide,
      transparent: true,
      depthWrite:  false,
      blending:    THREE.NormalBlending,
    });

    this.rings = new THREE.Mesh(ringGeo, ringMat);
    this.rings.name = 'rings';

    // Rings lie in equatorial plane (XZ) — rotate to be flat in local space
    this.rings.rotation.x = Math.PI / 2;

    // Add rings to planet group (so they orbit + tilt with Saturn)
    this.group.add(this.rings);
  }

  /** Remap RingGeometry UVs so the ring texture maps radially outward */
  private remapRingUVs(geo: THREE.RingGeometry, inner: number, outer: number): void {
    const pos = geo.attributes['position'] as THREE.BufferAttribute;
    const uv  = geo.attributes['uv'] as THREE.BufferAttribute;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const r = Math.sqrt(x * x + y * y);
      // Map radial distance to U: 0 = inner edge, 1 = outer edge
      const u = (r - inner) / (outer - inner);
      uv.setXY(i, u, 0.5);
    }
    uv.needsUpdate = true;
  }

  /**
   * Generate a procedural Saturn ring texture if no CDN texture is loaded.
   * Creates bands from inner B-ring through Cassini Division to outer A-ring.
   */
  private generateRingTexture(): THREE.CanvasTexture {
    const width = 512, height = 1;
    const canvas = document.createElement('canvas');
    canvas.width  = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d')!;

    const grad = ctx.createLinearGradient(0, 0, width, 0);

    // Inner C-ring (faint, translucent)
    grad.addColorStop(0.00, 'rgba(120, 100, 70, 0.0)');
    grad.addColorStop(0.10, 'rgba(140, 115, 80, 0.35)');
    // B-ring (brightest)
    grad.addColorStop(0.25, 'rgba(185, 155, 105, 0.90)');
    grad.addColorStop(0.40, 'rgba(200, 170, 115, 1.00)');
    grad.addColorStop(0.52, 'rgba(175, 148, 100, 0.95)');
    // Cassini Division (gap — nearly transparent)
    grad.addColorStop(0.56, 'rgba(80, 60, 40, 0.05)');
    grad.addColorStop(0.60, 'rgba(80, 60, 40, 0.05)');
    // A-ring
    grad.addColorStop(0.65, 'rgba(160, 135, 90, 0.85)');
    grad.addColorStop(0.78, 'rgba(155, 130, 85, 0.80)');
    // F-ring (very faint)
    grad.addColorStop(0.90, 'rgba(130, 110, 75, 0.20)');
    grad.addColorStop(1.00, 'rgba(100, 80, 55, 0.0)');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }
}
