precision highp float;

// Sun Fragment Shader — CosmoVerse-3D
// Dynamic solar surface: granulation cells, sunspot regions, flare emission.

varying vec2  vUv;
varying vec3  vNormal;
varying vec3  vWorldPos;
varying float vDisplace;

uniform float uTime;
uniform float uEmissionStrength;  // default 1.6

// ─── Hash / Noise ───────────────────────────────────────────────────────────
float hash(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.71, 0.113, 0.419));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float valueNoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  vec3 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), u.x),
                 mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), u.x), u.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), u.x),
                 mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), u.x), u.y), u.z);
}

float fbm(vec3 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 6; i++) {
    v += a * valueNoise(p);
    p  = p * 2.1 + vec3(1.7, 9.2, 4.1);
    a *= 0.5;
  }
  return v;
}

// Domain-warped FBM for solar flare tendrils
float warpedFbm(vec3 p, float t) {
  vec3 q = vec3(fbm(p + t * 0.06),
                fbm(p + vec3(5.2, 1.3, 2.8) + t * 0.05),
                fbm(p + vec3(4.1, 8.7, 1.9) + t * 0.04));
  return fbm(p + 1.8 * q + t * 0.03);
}

void main() {
  vec3 p = vNormal * 3.5;

  // ── Solar Granulation ────────────────────────────────────────────────────
  float gran = warpedFbm(p, uTime);

  // Granulation cells: bright inter-granular lanes, dark cell centers
  float cell = smoothstep(0.35, 0.65, gran);

  // ── Sunspot ──────────────────────────────────────────────────────────────
  // Dark compact cooler regions near magnetic flux tubes
  float spot = fbm(p * 2.5 - vec3(uTime * 0.02, 0.0, uTime * 0.015));
  float spotMask = smoothstep(0.62, 0.70, spot);   // sunspot core
  float penumbra = smoothstep(0.58, 0.62, spot);   // penumbra halo

  // ── Color Palette ────────────────────────────────────────────────────────
  vec3 cCore      = vec3(1.00, 0.98, 0.88);  // photosphere white-yellow
  vec3 cGranule   = vec3(1.00, 0.78, 0.25);  // hot granule orange
  vec3 cLane      = vec3(0.95, 0.50, 0.08);  // intergranular lane deep orange
  vec3 cSpotCore  = vec3(0.12, 0.06, 0.02);  // sunspot dark core
  vec3 cPenumbra  = vec3(0.45, 0.20, 0.05);  // sunspot penumbra

  // Base solar color from granulation
  vec3 color = mix(cLane, cGranule, cell);
  color      = mix(color, cCore, pow(gran, 3.0) * 0.4);

  // Apply sunspot on top
  color = mix(color, cPenumbra, penumbra * 0.7);
  color = mix(color, cSpotCore, spotMask * 0.9);

  // ── Limb Darkening ───────────────────────────────────────────────────────
  // Real stars are darker at the edge (limb) due to optical depth geometry
  float limb      = dot(normalize(vNormal), normalize(vec3(0.0, 0.0, 1.0)));
  float limbFactor = clamp(limb, 0.0, 1.0);
  // Eddington approximation: I(θ) ∝ 0.4 + 0.6·cos(θ)
  float darkening = 0.40 + 0.60 * limbFactor;
  color *= darkening;

  // ── Solar Flare Emission Glow ────────────────────────────────────────────
  float flare = fbm(p * 1.6 + vec3(uTime * 0.07, 0.0, uTime * -0.04));
  flare = pow(max(0.0, flare - 0.45), 2.5) * 3.5;
  vec3 flareColor = vec3(1.0, 0.55, 0.10) * flare;

  color += flareColor;
  color *= uEmissionStrength;

  // ── Tone Mapping ─────────────────────────────────────────────────────────
  // Reinhard-like clamp for HDR output (EffectComposer bloom picks up >1)
  gl_FragColor = vec4(color, 1.0);
}
