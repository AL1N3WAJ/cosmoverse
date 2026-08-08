import * as THREE from 'three';

/**
 * Background starfield using InstancedMesh for <50k stars with
 * spectral-class color temperature distribution.
 * Always rendered at far clipping distance (sky sphere).
 */
export class StarField {
  public readonly mesh: THREE.Points;
  private material: THREE.ShaderMaterial;

  constructor(numStars = 50_000, radius = 180_000) {
    const geometry  = new THREE.BufferGeometry();
    const positions = new Float32Array(numStars * 3);
    const colors    = new Float32Array(numStars * 3);
    const sizes     = new Float32Array(numStars);

    // Stellar spectral class color temperatures (approximate sRGB)
    const spectralColors: [number, number, number][] = [
      [0.60, 0.70, 1.00], // O - blue-white (rare)
      [0.70, 0.80, 1.00], // B - blue-white
      [0.92, 0.95, 1.00], // A - white
      [1.00, 1.00, 0.90], // F - yellow-white
      [1.00, 0.98, 0.80], // G - yellow (solar)
      [1.00, 0.82, 0.60], // K - orange
      [1.00, 0.55, 0.25], // M - red-orange (most common)
    ];
    // Probability weights approximating IMF (Initial Mass Function)
    const weights = [0.0001, 0.001, 0.01, 0.04, 0.08, 0.16, 0.71];

    for (let i = 0; i < numStars; i++) {
      // Uniform distribution on sphere surface
      const theta = 2.0 * Math.PI * Math.random();
      const phi   = Math.acos(2.0 * Math.random() - 1.0);
      const r     = radius * (0.97 + 0.03 * Math.random());

      positions[i * 3 + 0] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      // Pick spectral class by weighted probability
      const cls = sampleWeighted(weights);
      const [cr, cg, cb] = spectralColors[cls];
      // Slight random tinting per star
      colors[i * 3 + 0] = cr * (0.90 + 0.10 * Math.random());
      colors[i * 3 + 1] = cg * (0.90 + 0.10 * Math.random());
      colors[i * 3 + 2] = cb * (0.90 + 0.10 * Math.random());

      // Size varies — most stars are small points, a few are large bright ones
      sizes[i] = Math.random() < 0.008 ? 3.0 + Math.random() * 4.0 : 1.0 + Math.random() * 1.5;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color',    new THREE.BufferAttribute(colors,    3));
    geometry.setAttribute('aSize',    new THREE.BufferAttribute(sizes,     1));

    this.material = new THREE.ShaderMaterial({
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      },
      vertexShader: /* glsl */`
        attribute float aSize;
        varying vec3 vColor;
        uniform float uPixelRatio;
        void main() {
          vColor = color;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uPixelRatio * (300.0 / -mvPos.z);
          gl_PointSize = clamp(gl_PointSize, 0.5, 8.0);
          gl_Position  = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: /* glsl */`
        precision highp float;
        varying vec3 vColor;
        void main() {
          vec2 coord = gl_PointCoord - 0.5;
          float d    = dot(coord, coord);
          if (d > 0.25) discard;
          float brightness = exp(-d * 14.0);
          gl_FragColor = vec4(vColor * brightness, brightness);
        }
      `,
    });

    this.mesh = new THREE.Points(geometry, this.material);
    this.mesh.frustumCulled = false; // always render
  }

  addTo(scene: THREE.Scene): void {
    scene.add(this.mesh);
  }
}

function sampleWeighted(weights: number[]): number {
  const r = Math.random();
  let cumulative = 0;
  for (let i = 0; i < weights.length; i++) {
    cumulative += weights[i];
    if (r < cumulative) return i;
  }
  return weights.length - 1;
}
