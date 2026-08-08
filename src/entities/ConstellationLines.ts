import * as THREE from 'three';

/**
 * Constellation line overlay (placeholder geometry).
 * Lines connect bright stars using pre-defined coordinate pairs.
 * Can be extended with real star catalog data (HIP, Yale BSC).
 */
export class ConstellationLines {
  private readonly group: THREE.Group;
  private readonly material: THREE.LineBasicMaterial;

  constructor(radius = 150_000) {
    this.group = new THREE.Group();
    this.group.name = 'constellations';

    this.material = new THREE.LineBasicMaterial({
      color: 0x334488,
      transparent: true,
      opacity: 0.30,
      depthWrite: false,
    });

    // Example: Orion constellation simplified (8 major stars, projected on sphere)
    // RA/Dec from Yale Bright Star Catalog (degrees)
    const ORION_PAIRS: [number, number][][] = [
      // Shoulder — Belt — Foot connections
      [[88.79, 7.41], [84.05, 6.35]], // Betelgeuse - δ Ori
      [[84.05, 6.35], [81.28, 6.96]], // δ Ori - ε Ori (Alnilam)
      [[81.28, 6.96], [78.63, 0.30]], // ε Ori - ζ Ori (Alnitak)
      [[88.79, 7.41], [83.86, 9.93]], // Betelgeuse - Bellatrix
      [[83.86, 9.93], [84.05, 6.35]], // Bellatrix - δ Ori
      [[78.63, 0.30], [78.23,-8.20]], // Alnitak - Rigel
      [[78.23,-8.20], [84.91,-8.20]], // Rigel - Saiph
    ];

    this.addConstellationPairs(ORION_PAIRS, radius);

    // Visibility off by default — toggled via HUD
    this.group.visible = false;
  }

  private addConstellationPairs(
    pairs: [number, number][][],
    radius: number,
  ): void {
    for (const pair of pairs) {
      const points: THREE.Vector3[] = pair.map(([raDeg, decDeg]) => {
        const ra  = raDeg  * (Math.PI / 180);
        const dec = decDeg * (Math.PI / 180);
        return new THREE.Vector3(
          radius * Math.cos(dec) * Math.cos(ra),
          radius * Math.sin(dec),
          radius * Math.cos(dec) * Math.sin(ra),
        );
      });

      const geo  = new THREE.BufferGeometry().setFromPoints(points);
      const line = new THREE.Line(geo, this.material);
      this.group.add(line);
    }
  }

  addTo(scene: THREE.Scene): void {
    scene.add(this.group);
  }

  setVisible(v: boolean): void {
    this.group.visible = v;
  }
}
