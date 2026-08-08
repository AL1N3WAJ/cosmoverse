precision highp float;

// Gas Giant Fragment Shader — CosmoVerse-3D
// Multi-layer latitudinal cloud belt scrolling for Jupiter/Saturn/Uranus/Neptune.
// Features: sinusoidal band pattern, turbulence noise, Great Red Spot (Jupiter only).

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;

uniform float uTime;
uniform sampler2D uTexture;       // base texture map

// Band palette (per-planet, 4 colors cycling through latitude)
uniform vec3  uBandColor0;        // equatorial belt
uniform vec3  uBandColor1;        // zone (bright)
uniform vec3  uBandColor2;        // mid belt
uniform vec3  uBandColor3;        // polar region

// GRS (Great Red Spot) — set to 0 to disable
uniform float uGRSEnabled;        // 1.0 = enabled
uniform vec2  uGRSCenter;         // UV center of GRS (e.g. 0.25, 0.42 for Jupiter)
uniform float uGRSRadius;         // radius in UV space (e.g. 0.06)

// ─── Value Noise ─────────────────────────────────────────────────────────────
float hash2(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 19.19);
  return fract(p.x * p.y);
}

float valueNoise2(vec2 x) {
  vec2 i = floor(x);
  vec2 f = fract(x);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash2(i), hash2(i + vec2(1,0)), u.x),
             mix(hash2(i + vec2(0,1)), hash2(i + vec2(1,1)), u.x), u.y);
}

// 4-octave turbulence
float turbulence(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * valueNoise2(p);
    p  = p * 2.1 + vec2(5.2, 1.3);
    a *= 0.5;
  }
  return v;
}

// ─── Band Pattern ─────────────────────────────────────────────────────────────
// v is latitude [0=north pole, 0.5=equator, 1=south pole]
// Produces sinusoidal band pattern with local turbulence
vec3 getBandColor(float v, float turbU) {
  // Primary band frequency
  float bandFreq = 8.0;
  float lat = (v - 0.5) * 2.0;   // -1 (south) to +1 (north)

  // Core sinusoidal bands
  float band = sin(lat * bandFreq * 3.14159);
  band = band * 0.5 + 0.5;       // remap to [0,1]

  // Secondary finer bands (jet streams)
  float fineBand = sin(lat * bandFreq * 2.5 * 3.14159 + turbU * 5.0) * 0.5 + 0.5;

  // Blend primary and fine bands
  float b = mix(band, fineBand, 0.35);
  b = clamp(b, 0.0, 1.0);

  // Polar darkening
  float polar = 1.0 - pow(abs(lat), 2.5) * 0.4;

  // Sample color gradient from 4-stop palette
  vec3 color;
  if (b < 0.33) {
    color = mix(uBandColor0, uBandColor1, b * 3.03);
  } else if (b < 0.66) {
    color = mix(uBandColor1, uBandColor2, (b - 0.33) * 3.03);
  } else {
    color = mix(uBandColor2, uBandColor3, (b - 0.66) * 2.94);
  }

  return color * polar;
}

// ─── GRS (Great Red Spot) ─────────────────────────────────────────────────────
float grsShape(vec2 uv) {
  if (uGRSEnabled < 0.5) return 0.0;

  // Elliptical GRS shape (wider than tall in UV space)
  vec2 delta = uv - uGRSCenter;
  delta.x *= 0.5;  // elongate horizontally
  float d = length(delta) / uGRSRadius;

  if (d > 1.0) return 0.0;

  // Anticyclonic spiral contribution using angular displacement
  float angle = atan(delta.y, delta.x) + uTime * 0.08;
  float spiral = sin(angle * 4.0 + d * 8.0) * 0.5 + 0.5;

  return (1.0 - smoothstep(0.5, 1.0, d)) * (0.7 + 0.3 * spiral);
}

void main() {
  vec2 uv = vUv;

  // ── Animated Band Scroll ─────────────────────────────────────────────────
  // Different latitudes scroll at different speeds (differential rotation)
  float lat     = (uv.y - 0.5) * 2.0;
  float scrollU = uTime * 0.012 * (1.0 - 0.5 * abs(lat));  // equator fastest
  vec2  turbCoord = vec2(uv.x + scrollU, uv.y) * 4.0;

  float turb = turbulence(turbCoord + vec2(0.0, uTime * 0.006));
  turb = turb * 0.5;  // scale turbulence displacement

  // Displaced V coordinate for band sampling
  float vDisp = uv.y + (turb - 0.25) * 0.07;

  vec3 bandColor = getBandColor(vDisp, turb);

  // ── Blend with base texture ───────────────────────────────────────────────
  vec3 texColor = texture2D(uTexture, uv + vec2(scrollU * 0.5, 0.0)).rgb;
  vec3 color    = mix(texColor, bandColor, 0.55);  // blend shader + texture

  // ── Great Red Spot overlay ────────────────────────────────────────────────
  float grs = grsShape(uv);
  if (grs > 0.0) {
    vec3 grsColor = mix(vec3(0.75, 0.28, 0.18), vec3(0.95, 0.50, 0.35), grs);
    color = mix(color, grsColor, grs * 0.85);
  }

  // ── Specular sheen on cloud tops ─────────────────────────────────────────
  float spec = pow(max(0.0, dot(vNormal, normalize(vec3(0.6, 0.8, 0.4)))), 8.0);
  color += vec3(0.05) * spec;

  gl_FragColor = vec4(color, 1.0);
}
