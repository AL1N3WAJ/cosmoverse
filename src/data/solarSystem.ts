/**
 * Solar System Dataset — CosmoVerse-3D
 *
 * Keplerian orbital elements at J2000.0 epoch from NASA JPL.
 * Physical parameters from IAU 2015 standards.
 * Texture URLs from Solar System Scope (CC-BY 4.0) and NASA SVS.
 */

// ─── Types ───────────────────────────────────────────────────────────────────

export interface OrbitalElements {
  /** Semi-major axis in AU */
  a: number;
  /** Eccentricity (0 = circle, <1 = ellipse) */
  e: number;
  /** Inclination in degrees */
  i: number;
  /** Longitude of ascending node in degrees (Ω) */
  omega: number;
  /** Argument of periapsis in degrees (ω) */
  w: number;
  /** Mean anomaly at J2000.0 in degrees (M₀) */
  M0: number;
  /** Orbital period in days */
  period: number;
}

export interface PlanetTextures {
  map: string;
  normalMap?: string;
  specularMap?: string;
  cloudsMap?: string;
  ringMap?: string;
}

export interface PlanetData {
  id: string;
  name: string;
  type: 'terrestrial' | 'gas-giant' | 'ice-giant' | 'dwarf';
  orbit: OrbitalElements;

  /** Equatorial radius in km */
  radiusKm: number;
  /** Mass in Earth masses */
  massEarth: number;
  /** Surface gravity (m/s²) — or cloud-top for gas giants */
  gravity: number;
  /** Mean surface/cloud-top temperature in Kelvin */
  tempK: number;
  /** Number of known moons */
  moons: number;
  /** Mean orbital speed in km/s */
  orbitalSpeedKms: number;
  /** Axial tilt in degrees */
  axialTilt: number;
  /** Rotation period in hours (negative = retrograde) */
  rotationPeriodHrs: number;

  textures: PlanetTextures;

  /** Whether to render an atmospheric glow (Fresnel shader) */
  hasAtmosphere: boolean;
  /** Atmosphere color [R, G, B] 0–1 */
  atmosphereColor?: [number, number, number];
  /** Atmosphere power (higher = tighter limb glow) */
  atmospherePower?: number;

  /** Whether to use gas-giant band shader */
  hasGasGiantShader: boolean;

  /** Whether this body has a ring system */
  hasRings: boolean;

  /** Short description for InfoPanel */
  description: string;

  /** Search aliases */
  aliases: string[];
}

// ─── Texture CDN Base URL (Solar System Scope — CC-BY 4.0) ──────────────────
const SSS = 'https://www.solarsystemscope.com/textures/download';

// ─── Planet Definitions ──────────────────────────────────────────────────────

export const SOLAR_SYSTEM_DATA: PlanetData[] = [
  // ── Mercury ──────────────────────────────────────────────────────────────
  {
    id: 'mercury',
    name: 'Mercury',
    type: 'terrestrial',
    orbit: {
      a: 0.387_099,
      e: 0.205_630,
      i: 7.005,
      omega: 48.331,
      w: 29.124,
      M0: 174.796,
      period: 87.969,
    },
    radiusKm: 2_439.7,
    massEarth: 0.055,
    gravity: 3.7,
    tempK: 440,
    moons: 0,
    orbitalSpeedKms: 47.36,
    axialTilt: 0.034,
    rotationPeriodHrs: 1407.6,
    textures: {
      map: `${SSS}/2k_mercury.jpg`,
    },
    hasAtmosphere: false,
    hasGasGiantShader: false,
    hasRings: false,
    description: 'The innermost and smallest planet. Surface temperatures swing from -180°C to 430°C.',
    aliases: ['mercury', 'hermes'],
  },

  // ── Venus ─────────────────────────────────────────────────────────────────
  {
    id: 'venus',
    name: 'Venus',
    type: 'terrestrial',
    orbit: {
      a: 0.723_332,
      e: 0.006_772,
      i: 3.395,
      omega: 76.680,
      w: 54.884,
      M0: 50.115,
      period: 224.701,
    },
    radiusKm: 6_051.8,
    massEarth: 0.815,
    gravity: 8.87,
    tempK: 737,
    moons: 0,
    orbitalSpeedKms: 35.02,
    axialTilt: 177.36,
    rotationPeriodHrs: -5832.5,
    textures: {
      map: `${SSS}/2k_venus_atmosphere.jpg`,
    },
    hasAtmosphere: true,
    atmosphereColor: [1.0, 0.92, 0.60],
    atmospherePower: 4.5,
    hasGasGiantShader: false,
    hasRings: false,
    description: 'The hottest planet. Dense CO₂ atmosphere creates a runaway greenhouse effect.',
    aliases: ['venus', 'aphrodite', 'morning star', 'evening star'],
  },

  // ── Earth ─────────────────────────────────────────────────────────────────
  {
    id: 'earth',
    name: 'Earth',
    type: 'terrestrial',
    orbit: {
      a: 1.000_000,
      e: 0.016_709,
      i: 0.000,
      omega: 0.000,
      w: 102.937,
      M0: 100.464,
      period: 365.256,
    },
    radiusKm: 6_371.0,
    massEarth: 1.000,
    gravity: 9.807,
    tempK: 288,
    moons: 1,
    orbitalSpeedKms: 29.78,
    axialTilt: 23.44,
    rotationPeriodHrs: 23.934,
    textures: {
      map: `${SSS}/2k_earth_daymap.jpg`,
      normalMap: 'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_normal_2048.jpg',
      specularMap: 'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_specular_2048.jpg',
      cloudsMap: `${SSS}/2k_earth_clouds.jpg`,
    },
    hasAtmosphere: true,
    atmosphereColor: [0.25, 0.65, 1.0],
    atmospherePower: 5.0,
    hasGasGiantShader: false,
    hasRings: false,
    description: 'Our home. The only known planet harboring life, with liquid water oceans and a nitrogen-oxygen atmosphere.',
    aliases: ['earth', 'terra', 'blue marble', 'home', 'gaia'],
  },

  // ── Mars ──────────────────────────────────────────────────────────────────
  {
    id: 'mars',
    name: 'Mars',
    type: 'terrestrial',
    orbit: {
      a: 1.523_679,
      e: 0.093_401,
      i: 1.851,
      omega: 49.559,
      w: 286.502,
      M0: 19.373,
      period: 686.971,
    },
    radiusKm: 3_389.5,
    massEarth: 0.107,
    gravity: 3.72,
    tempK: 210,
    moons: 2,
    orbitalSpeedKms: 24.08,
    axialTilt: 25.19,
    rotationPeriodHrs: 24.623,
    textures: {
      map: `${SSS}/2k_mars.jpg`,
    },
    hasAtmosphere: true,
    atmosphereColor: [0.85, 0.38, 0.22],
    atmospherePower: 6.0,
    hasGasGiantShader: false,
    hasRings: false,
    description: 'The Red Planet. Home to Olympus Mons, the largest volcano in the Solar System, and Valles Marineris.',
    aliases: ['mars', 'ares', 'red planet'],
  },

  // ── Jupiter ───────────────────────────────────────────────────────────────
  {
    id: 'jupiter',
    name: 'Jupiter',
    type: 'gas-giant',
    orbit: {
      a: 5.202_887,
      e: 0.048_498,
      i: 1.304,
      omega: 100.556,
      w: 274.005,
      M0: 20.020,
      period: 4_332.59,
    },
    radiusKm: 69_911,
    massEarth: 317.8,
    gravity: 24.79,
    tempK: 165,
    moons: 95,
    orbitalSpeedKms: 13.07,
    axialTilt: 3.13,
    rotationPeriodHrs: 9.925,
    textures: {
      map: `${SSS}/2k_jupiter.jpg`,
    },
    hasAtmosphere: false,
    hasGasGiantShader: true,
    hasRings: false,
    description: 'The largest planet. The Great Red Spot is an anticyclonic storm larger than Earth, raging for 400+ years.',
    aliases: ['jupiter', 'zeus', 'jove', 'gas giant'],
  },

  // ── Saturn ────────────────────────────────────────────────────────────────
  {
    id: 'saturn',
    name: 'Saturn',
    type: 'gas-giant',
    orbit: {
      a: 9.536_676,
      e: 0.053_862,
      i: 2.486,
      omega: 113.715,
      w: 338.717,
      M0: 317.020,
      period: 10_759.22,
    },
    radiusKm: 58_232,
    massEarth: 95.16,
    gravity: 10.44,
    tempK: 134,
    moons: 146,
    orbitalSpeedKms: 9.68,
    axialTilt: 26.73,
    rotationPeriodHrs: 10.656,
    textures: {
      map: `${SSS}/2k_saturn.jpg`,
      ringMap: `${SSS}/2k_saturn_ring_alpha.png`,
    },
    hasAtmosphere: false,
    hasGasGiantShader: true,
    hasRings: true,
    description: 'The Ringed Planet. Its spectacular ring system spans 282,000 km but is less than 1 km thick.',
    aliases: ['saturn', 'cronos', 'ringed planet'],
  },

  // ── Uranus ────────────────────────────────────────────────────────────────
  {
    id: 'uranus',
    name: 'Uranus',
    type: 'ice-giant',
    orbit: {
      a: 19.189_165,
      e: 0.046_381,
      i: 0.773,
      omega: 74.006,
      w: 96.999,
      M0: 142.955,
      period: 30_688.5,
    },
    radiusKm: 25_362,
    massEarth: 14.54,
    gravity: 8.69,
    tempK: 76,
    moons: 28,
    orbitalSpeedKms: 6.80,
    axialTilt: 97.77,
    rotationPeriodHrs: -17.24,
    textures: {
      map: `${SSS}/2k_uranus.jpg`,
    },
    hasAtmosphere: true,
    atmosphereColor: [0.45, 0.85, 0.90],
    atmospherePower: 4.0,
    hasGasGiantShader: true,
    hasRings: true,
    description: 'The ice giant tilted on its side — it rotates almost perpendicular to its orbital plane.',
    aliases: ['uranus', 'caelus', 'ice giant'],
  },

  // ── Neptune ───────────────────────────────────────────────────────────────
  {
    id: 'neptune',
    name: 'Neptune',
    type: 'ice-giant',
    orbit: {
      a: 30.069_923,
      e: 0.009_456,
      i: 1.770,
      omega: 131.784,
      w: 273.187,
      M0: 256.228,
      period: 60_195.0,
    },
    radiusKm: 24_622,
    massEarth: 17.15,
    gravity: 11.15,
    tempK: 72,
    moons: 16,
    orbitalSpeedKms: 5.43,
    axialTilt: 28.32,
    rotationPeriodHrs: 16.11,
    textures: {
      map: `${SSS}/2k_neptune.jpg`,
    },
    hasAtmosphere: true,
    atmosphereColor: [0.20, 0.40, 0.90],
    atmospherePower: 4.5,
    hasGasGiantShader: true,
    hasRings: false,
    description: 'The windiest planet — supersonic winds up to 2,100 km/h. The Great Dark Spot is an Earth-sized storm.',
    aliases: ['neptune', 'poseidon', 'blue giant'],
  },
];

// ─── Sun Data ─────────────────────────────────────────────────────────────────

export interface SunData {
  name: string;
  radiusKm: number;
  massEarth: number;
  tempK: number;
  luminosity: number; // solar luminosities
  spectralClass: string;
  description: string;
  aliases: string[];
}

export const SUN_DATA: SunData = {
  name: 'Sun',
  radiusKm: 695_700,
  massEarth: 333_000,
  tempK: 5_778,
  luminosity: 1.0,
  spectralClass: 'G2V',
  description: 'Our host star — a middle-aged yellow dwarf that has burned for 4.6 billion years and will continue for another 5 billion.',
  aliases: ['sun', 'sol', 'star', 'helios'],
};

// ─── All searchable objects ───────────────────────────────────────────────────

export const ALL_CELESTIAL_NAMES: { id: string; name: string; aliases: string[] }[] = [
  { id: 'sun', name: 'Sun', aliases: SUN_DATA.aliases },
  ...SOLAR_SYSTEM_DATA.map(p => ({ id: p.id, name: p.name, aliases: p.aliases })),
  // Galaxy survey landmark entries
  { id: 'bootes_void',  name: 'Boötes Void',      aliases: ['bootes', 'boötes void', 'great nothing'] },
  { id: 'sloan_wall',   name: 'Sloan Great Wall',  aliases: ['sloan', 'great wall', 'sgw'] },
  { id: 'quasar_dawn',  name: 'Quasar Dawn',       aliases: ['quasar', 'high redshift', 'cosmic dawn'] },
];
