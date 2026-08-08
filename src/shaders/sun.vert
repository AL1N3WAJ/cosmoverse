// Sun Vertex Shader — CosmoVerse-3D
// Passes UV, normal, and world-position to the fragment shader.
// Also applies subtle surface displacement via time-animated noise.

varying vec2  vUv;
varying vec3  vNormal;
varying vec3  vWorldPos;
varying float vDisplace;

uniform float uTime;

// ─── Hash / Value Noise ─────────────────────────────────────────────────────
float hash(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.71, 0.113, 0.419));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float valueNoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  vec3 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), u.x),
                 mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), u.x), u.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), u.x),
                 mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), u.x), u.y), u.z);
}

// 4-octave FBM for large-scale solar granulation
float fbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * valueNoise(p);
    p  = p * 2.1 + vec3(1.7, 9.2, 4.1);
    a *= 0.5;
  }
  return v;
}

void main() {
  vUv      = uv;
  vNormal  = normalize(normalMatrix * normal);
  vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;

  // Subtle animated surface displacement along normal
  float n = fbm(normal * 2.8 + vec3(uTime * 0.04, uTime * 0.03, uTime * 0.02));
  vDisplace = n;

  vec3 displaced = position + normal * (n - 0.5) * 0.04;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
}
