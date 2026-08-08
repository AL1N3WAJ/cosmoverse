/**
 * Astronomical and scene-scale constants for CosmoVerse-3D.
 *
 * Two scales are supported:
 *  - VISUAL SCALE: compressed AU → scene units for interactive exploration
 *  - TRUE SCALE: real AU → scene units (planets become barely visible dots)
 */

// ─── Unit Conversions ──────────────────────────────────────────────────────

/** 1 AU in kilometres */
export const AU_KM = 149_597_870.7;

/** Scene units per 1 AU (Visual/Compressed Scale) */
export const AU_TO_SCENE_VISUAL = 50.0;

/** Scene units per 1 AU (True Astronomical Scale — same ratio as visual but 1:1 km) */
export const AU_TO_SCENE_TRUE = 1.0;

/** Seconds in one Earth day */
export const SECONDS_PER_DAY = 86_400;

/** Julian Date at J2000.0 epoch (2000-Jan-1 12:00 TT) */
export const J2000_JD = 2_451_545.0;

// ─── Physics ────────────────────────────────────────────────────────────────

/** Speed of light, km/s */
export const C_KMS = 299_792.458;

/** Gravitational constant * solar mass, AU³/day² */
export const GM_SUN_AU3_DAY2 = 0.000_295_912_208_28;

// ─── Visual Scale Factors ───────────────────────────────────────────────────
// Real planet radii are microscopic relative to orbital distances.
// These display-scale multipliers make planets visible in the scene.
// True radii in AU are given for reference.

export const PLANET_VISUAL_SCALE: Record<string, number> = {
  mercury:  0.22,
  venus:    0.40,
  earth:    0.42,
  mars:     0.28,
  jupiter:  1.20,
  saturn:   1.00,
  uranus:   0.75,
  neptune:  0.72,
};

/** Sun visual radius (scene units) */
export const SUN_VISUAL_RADIUS = 3.5;

// ─── Camera ─────────────────────────────────────────────────────────────────

/** Default camera FOV in degrees */
export const DEFAULT_FOV = 50;

/** Camera near clip plane */
export const CAMERA_NEAR = 0.01;

/** Camera far clip plane */
export const CAMERA_FAR = 200_000;

/** Default camera position (behind/above solar system) */
export const DEFAULT_CAMERA_POS = { x: 0, y: 180, z: 350 } as const;

// ─── Post-Processing ─────────────────────────────────────────────────────────

export const BLOOM_THRESHOLD = 0.85;
export const BLOOM_STRENGTH  = 0.65;
export const BLOOM_RADIUS    = 0.40;
