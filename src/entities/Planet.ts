import * as THREE from 'three';
import atmosphereVert from '@shaders/atmosphere.vert';
import atmosphereFrag from '@shaders/atmosphere.frag';
import gasGiantVert   from '@shaders/gasGiant.vert';
import gasGiantFrag   from '@shaders/gasGiant.frag';
import type { PlanetData } from '@data/solarSystem';
import { keplerianToCartesian } from '@utils/orbitalMath';
import { PLANET_VISUAL_SCALE, AU_TO_SCENE_VISUAL } from '@utils/constants';
import { OrbitLine } from './OrbitLine';

// Jupiter band palette
const JUPITER_BANDS: [THREE.Color, THREE.Color, THREE.Color, THREE.Color] = [
  new THREE.Color(0.72, 0.48, 0.30),  // equatorial belt — warm brown
  new THREE.Color(0.90, 0.80, 0.65),  // zone — cream
  new THREE.Color(0.65, 0.40, 0.25),  // mid belt — reddish-brown
  new THREE.Color(0.55, 0.48, 0.42),  // polar — grey-brown
];

const SATURN_BANDS: [THREE.Color, THREE.Color, THREE.Color, THREE.Color] = [
  new THREE.Color(0.80, 0.70, 0.52),
  new THREE.Color(0.93, 0.88, 0.72),
  new THREE.Color(0.75, 0.65, 0.48),
  new THREE.Color(0.62, 0.58, 0.50),
];

const ICE_GIANT_BANDS: [THREE.Color, THREE.Color, THREE.Color, THREE.Color] = [
  new THREE.Color(0.25, 0.65, 0.82),
  new THREE.Color(0.40, 0.80, 0.92),
  new THREE.Color(0.20, 0.55, 0.75),
  new THREE.Color(0.30, 0.70, 0.88),
];

const textureLoader = new THREE.TextureLoader();

function loadTexture(url: string): THREE.Texture {
  const tex = textureLoader.load(url);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generic planetary body with:
 * - THREE.LOD for high/medium/low geometry at different camera distances
 * - Optional atmospheric Fresnel shader sphere
 * - Optional gas-giant band shader
 * - Keplerian orbital position update
 * - OrbitLine child
 */
export class Planet {
  public readonly group:     THREE.Group;
  public readonly lod:       THREE.LOD;
  public readonly orbitLine: OrbitLine;

  public readonly data: PlanetData;

  private atmMesh?:   THREE.Mesh;
  private atmUniforms?: {
    uAtmosphereColor:    { value: THREE.Color };
    uAtmospherePower:    { value: number };
    uAtmosphereStrength: { value: number };
  };

  private gasUniforms?: {
    uTime:        { value: number };
    uTexture:     { value: THREE.Texture };
    uBandColor0:  { value: THREE.Color };
    uBandColor1:  { value: THREE.Color };
    uBandColor2:  { value: THREE.Color };
    uBandColor3:  { value: THREE.Color };
    uGRSEnabled:  { value: number };
    uGRSCenter:   { value: THREE.Vector2 };
    uGRSRadius:   { value: number };
  };

  private auToScene: number;

  constructor(data: PlanetData, auToScene = AU_TO_SCENE_VISUAL) {
    this.data     = data;
    this.auToScene = auToScene;
    this.group    = new THREE.Group();
    this.group.name = data.id;

    // ── Orbit Line ─────────────────────────────────────────────────────────
    const orbitColor = planetOrbitColor(data.type);
    this.orbitLine  = new OrbitLine(data.orbit, orbitColor, 0.5, 256, auToScene);
    // Orbit line is added directly to scene by SceneManager (not grouped)

    // ── Visual scale ───────────────────────────────────────────────────────
    const visualRadius = (PLANET_VISUAL_SCALE[data.id] ?? 0.5);

    // ── LOD Meshes ─────────────────────────────────────────────────────────
    this.lod = new THREE.LOD();

    const textures = this.loadTextures(data);
    const mat = this.buildMaterial(data, textures);

    const meshHigh = new THREE.Mesh(new THREE.SphereGeometry(visualRadius, 64, 64), mat);
    const meshMed  = new THREE.Mesh(new THREE.SphereGeometry(visualRadius, 32, 32), mat);
    const meshLow  = new THREE.Mesh(new THREE.SphereGeometry(visualRadius, 16, 16), mat);

    meshHigh.castShadow    = true;
    meshHigh.receiveShadow = true;

    // Switch LOD levels at distances scaled by visual radius
    const base = auToScene * 0.8;
    this.lod.addLevel(meshHigh, 0);
    this.lod.addLevel(meshMed,  base * 2.0);
    this.lod.addLevel(meshLow,  base * 6.0);

    this.group.add(this.lod);

    // ── Cloud overlay (Earth) ──────────────────────────────────────────────
    if (data.textures.cloudsMap) {
      const cloudTex = loadTexture(data.textures.cloudsMap);
      cloudTex.colorSpace = THREE.NoColorSpace;
      const cloudMat = new THREE.MeshPhongMaterial({
        map: cloudTex,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
        blending: THREE.NormalBlending,
      });
      const cloudMesh = new THREE.Mesh(
        new THREE.SphereGeometry(visualRadius * 1.012, 48, 48),
        cloudMat,
      );
      cloudMesh.name = 'clouds';
      this.group.add(cloudMesh);
    }

    // ── Atmosphere ─────────────────────────────────────────────────────────
    if (data.hasAtmosphere && data.atmosphereColor) {
      const [r, g, b] = data.atmosphereColor;
      this.atmUniforms = {
        uAtmosphereColor:    { value: new THREE.Color(r, g, b) },
        uAtmospherePower:    { value: data.atmospherePower ?? 5.0 },
        uAtmosphereStrength: { value: 1.0 },
      };

      const atmMat = new THREE.ShaderMaterial({
        vertexShader:   atmosphereVert,
        fragmentShader: atmosphereFrag,
        uniforms: this.atmUniforms,
        transparent:  true,
        depthWrite:   false,
        side:         THREE.BackSide,
        blending:     THREE.AdditiveBlending,
      });

      this.atmMesh = new THREE.Mesh(
        new THREE.SphereGeometry(visualRadius * 1.08, 32, 32),
        atmMat,
      );
      this.atmMesh.name = 'atmosphere';
      this.group.add(this.atmMesh);
    }

    // ── Axial tilt ─────────────────────────────────────────────────────────
    this.group.rotation.z = data.axialTilt * (Math.PI / 180);
  }

  // ── Orbital Position Update ───────────────────────────────────────────────

  update(julianDate: number, wallTimeSec: number): void {
    // Update position from Keplerian mechanics
    const pos = keplerianToCartesian(this.data.orbit, julianDate, this.auToScene);
    this.group.position.copy(pos);

    // Axial rotation
    const rotPerSec = (2.0 * Math.PI) / (Math.abs(this.data.rotationPeriodHrs) * 3600);
    const dir = this.data.rotationPeriodHrs < 0 ? -1 : 1;
    this.lod.rotation.y += dir * rotPerSec * wallTimeSec * 0.016; // approximate frame dt

    // Cloud layer slower rotation
    const clouds = this.group.getObjectByName('clouds');
    if (clouds) clouds.rotation.y += dir * rotPerSec * wallTimeSec * 0.016 * 0.6;

    // Update gas giant time uniform
    if (this.gasUniforms) {
      this.gasUniforms.uTime.value = wallTimeSec;
    }
  }

  // ── Material Builders ─────────────────────────────────────────────────────

  private loadTextures(data: PlanetData): {
    map: THREE.Texture;
    normal?: THREE.Texture;
    specular?: THREE.Texture;
  } {
    const map = loadTexture(data.textures.map);
    const normal  = data.textures.normalMap  ? loadTexture(data.textures.normalMap)  : undefined;
    const specular = data.textures.specularMap ? loadTexture(data.textures.specularMap) : undefined;
    return { map, normal, specular };
  }

  private buildMaterial(
    data: PlanetData,
    textures: { map: THREE.Texture; normal?: THREE.Texture; specular?: THREE.Texture },
  ): THREE.Material {
    if (data.hasGasGiantShader) {
      return this.buildGasGiantMaterial(data, textures.map);
    }

    // Standard Phong for terrestrial planets
    const mat = new THREE.MeshPhongMaterial({
      map:         textures.map,
      normalMap:   textures.normal,
      specularMap: textures.specular,
      specular:    new THREE.Color(0.25, 0.25, 0.25),
      shininess:   textures.specular ? 30 : 5,
    });
    return mat;
  }

  private buildGasGiantMaterial(data: PlanetData, texture: THREE.Texture): THREE.ShaderMaterial {
    const palette = data.id === 'jupiter' ? JUPITER_BANDS
                  : data.id === 'saturn'  ? SATURN_BANDS
                  : ICE_GIANT_BANDS;

    this.gasUniforms = {
      uTime:       { value: 0.0 },
      uTexture:    { value: texture },
      uBandColor0: { value: palette[0].clone() },
      uBandColor1: { value: palette[1].clone() },
      uBandColor2: { value: palette[2].clone() },
      uBandColor3: { value: palette[3].clone() },
      uGRSEnabled: { value: data.id === 'jupiter' ? 1.0 : 0.0 },
      uGRSCenter:  { value: new THREE.Vector2(0.28, 0.42) },
      uGRSRadius:  { value: 0.065 },
    };

    return new THREE.ShaderMaterial({
      vertexShader:   gasGiantVert,
      fragmentShader: gasGiantFrag,
      uniforms: this.gasUniforms,
    });
  }

  addTo(scene: THREE.Scene): void {
    scene.add(this.group);
    this.orbitLine.addTo(scene);
  }

  setOrbitVisible(v: boolean): void {
    this.orbitLine.setVisible(v);
  }
}

// ─── Color by planet type ─────────────────────────────────────────────────────
function planetOrbitColor(type: PlanetData['type']): number {
  switch (type) {
    case 'terrestrial': return 0x2255aa;
    case 'gas-giant':   return 0x885522;
    case 'ice-giant':   return 0x225577;
    default:            return 0x334466;
  }
}
