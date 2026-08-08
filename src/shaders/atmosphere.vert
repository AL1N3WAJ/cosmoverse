// Atmosphere Vertex Shader — CosmoVerse-3D
// Fresnel atmospheric scattering edge-glow for terrestrial planets.

varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  vNormal  = normalize(normalMatrix * normal);

  // View direction in view space (from vertex toward camera)
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vViewDir   = normalize(-mvPos.xyz);

  gl_Position = projectionMatrix * mvPos;
}
