/**
 * Coordinate system utilities — ecliptic ↔ equatorial conversions,
 * spherical coordinate helpers for CosmoVerse-3D.
 */
import * as THREE from 'three';

/** Obliquity of the ecliptic at J2000.0 (degrees) */
export const OBLIQUITY_J2000_DEG = 23.439_291_1;
const EPS = OBLIQUITY_J2000_DEG * (Math.PI / 180);

/**
 * Convert ecliptic (λ, β) in degrees to equatorial (α, δ) in degrees.
 * Uses J2000.0 obliquity.
 */
export function eclipticToEquatorial(
  lambdaDeg: number,
  betaDeg: number,
): { raDeg: number; decDeg: number } {
  const l = lambdaDeg * (Math.PI / 180);
  const b = betaDeg * (Math.PI / 180);

  const sinB   = Math.sin(b);
  const cosB   = Math.cos(b);
  const sinL   = Math.sin(l);
  const cosL   = Math.cos(l);
  const sinEps = Math.sin(EPS);
  const cosEps = Math.cos(EPS);

  const sinDec = sinB * cosEps + cosB * sinEps * sinL;
  const dec    = Math.asin(sinDec);

  const ra = Math.atan2(
    sinL * cosEps - Math.tan(b) * sinEps,
    cosL,
  );

  return {
    raDeg:  ((ra * (180 / Math.PI)) % 360 + 360) % 360,
    decDeg: dec * (180 / Math.PI),
  };
}

/**
 * Convert a 3D scene-space position (Y-up, ecliptic plane = XZ)
 * back to ecliptic longitude/latitude in degrees.
 */
export function cartesianToEcliptic(pos: THREE.Vector3): { lon: number; lat: number } {
  // Remap from scene (X, Y=up, Z) → ecliptic (X, Y, Z=up)
  const ex = pos.x;
  const ey = pos.z;   // scene Z → ecliptic Y
  const ez = pos.y;   // scene Y → ecliptic Z

  const lon = (Math.atan2(ey, ex) * (180 / Math.PI) + 360) % 360;
  const r   = Math.sqrt(ex * ex + ey * ey + ez * ez);
  const lat = r > 0 ? Math.asin(ez / r) * (180 / Math.PI) : 0;

  return { lon, lat };
}

/**
 * Convert spherical coordinates (RA/Dec in degrees) to a
 * unit direction vector in equatorial space.
 */
export function raDecToVector3(raDeg: number, decDeg: number): THREE.Vector3 {
  const ra  = raDeg  * (Math.PI / 180);
  const dec = decDeg * (Math.PI / 180);
  return new THREE.Vector3(
    Math.cos(dec) * Math.cos(ra),
    Math.sin(dec),
    Math.cos(dec) * Math.sin(ra),
  );
}

/**
 * Computes the angle (degrees) between two celestial objects as seen
 * from the origin (angular separation).
 */
export function angularSeparation(a: THREE.Vector3, b: THREE.Vector3): number {
  const ua = a.clone().normalize();
  const ub = b.clone().normalize();
  return Math.acos(Math.min(1, Math.max(-1, ua.dot(ub)))) * (180 / Math.PI);
}
