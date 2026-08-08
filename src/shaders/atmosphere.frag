precision highp float;

// Atmosphere Fragment Shader — CosmoVerse-3D
// Fresnel-effect limb glow simulating Rayleigh atmospheric scattering.
// Rendered on a slightly enlarged BackSide sphere around each terrestrial planet.

varying vec3 vNormal;
varying vec3 vViewDir;

uniform vec3  uAtmosphereColor;   // e.g. Earth = (0.25, 0.65, 1.0)
uniform float uAtmospherePower;   // falloff sharpness (Earth ~5, Mars ~6)
uniform float uAtmosphereStrength; // opacity scale (default 1.0)

void main() {
  // Fresnel term: glow is strongest at grazing angles (limb)
  // fresnelFactor = 1 - |N · V|
  float NdotV       = abs(dot(normalize(vNormal), normalize(vViewDir)));
  float fresnelFactor = 1.0 - NdotV;

  // Power the Fresnel for a tight, physically motivated limb glow
  float glow = pow(fresnelFactor, uAtmospherePower);

  // Altitude-based color shift: deeper atmosphere layers are warmer
  vec3 innerColor = uAtmosphereColor * 1.15;
  vec3 outerColor = uAtmosphereColor * vec3(0.70, 0.75, 1.00);
  vec3 color      = mix(innerColor, outerColor, fresnelFactor);

  float alpha = glow * uAtmosphereStrength;
  alpha = clamp(alpha, 0.0, 0.85);

  // Additive-blended atmosphere for correct HDR compositing
  gl_FragColor = vec4(color, alpha);
}
