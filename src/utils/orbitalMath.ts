import * as THREE from 'three';
import type { OrbitalElements } from '@data/solarSystem';
import { J2000_JD, AU_TO_SCENE_VISUAL } from './constants';

// ─── Kepler Equation Solver ───────────────────────────────────────────────────

/**
 * Solves Kepler's equation  M = E - e·sin(E)  for the eccentric anomaly E,
 * given mean anomaly M and eccentricity e.
 * Uses Newton-Raphson iteration — converges in 3-6 steps for e < 0.99.
 *
 * @param M  Mean anomaly in radians
 * @param e  Eccentricity
 * @param tol Convergence tolerance (default 1e-10)
 */
export function solveKeplerEquation(M: number, e: number, tol = 1e-10): number {
  // Initial guess: E ≈ M (works well for low eccentricities)
  let E = e > 0.8 ? Math.PI : M;

  for (let iter = 0; iter < 50; iter++) {
    const dE = (M - E + e * Math.sin(E)) / (1.0 - e * Math.cos(E));
    E += dE;
    if (Math.abs(dE) < tol) break;
  }
  return E;
}

// ─── Keplerian Position ───────────────────────────────────────────────────────

/**
 * Computes the heliocentric 3D position (in scene units) of a body
 * described by Keplerian orbital elements at a given Julian Date.
 *
 * Steps:
 *  1. Compute mean anomaly M = M₀ + n*(t - t₀)
 *  2. Solve Kepler equation for eccentric anomaly E
 *  3. Convert to true anomaly ν
 *  4. Compute heliocentric distance r
 *  5. Rotate from orbital plane → ecliptic → equatorial frame
 *
 * @param elements  Keplerian orbital elements at J2000.0
 * @param julianDate  Current Julian Date
 * @param auToScene  Scale factor AU → scene units
 */
export function keplerianToCartesian(
  elements: OrbitalElements,
  julianDate: number,
  auToScene = AU_TO_SCENE_VISUAL,
): THREE.Vector3 {
  const { a, e, period, M0 } = elements;
  const i_rad     = toRad(elements.i);
  const omega_rad = toRad(elements.omega);   // longitude of ascending node Ω
  const w_rad     = toRad(elements.w);       // argument of periapsis ω

  // Time since J2000.0 in days
  const dt = julianDate - J2000_JD;

  // Mean motion n = 2π / T  (rad/day)
  const n = (2.0 * Math.PI) / period;

  // Current mean anomaly M (radians), normalised to [0, 2π]
  const M = normalizeAngle(toRad(M0) + n * dt);

  // Eccentric anomaly E
  const E = solveKeplerEquation(M, e);

  // True anomaly ν from E
  const sinE = Math.sin(E);
  const cosE = Math.cos(E);
  const nu = Math.atan2(
    Math.sqrt(1.0 - e * e) * sinE,
    cosE - e,
  );

  // Heliocentric distance r (AU)
  const r = a * (1.0 - e * cosE);

  // Position in orbital plane (periapsis along +x)
  const xOrb = r * Math.cos(nu);
  const yOrb = r * Math.sin(nu);

  // Rotate to ecliptic frame using Euler angles Ω, i, ω
  const cosO = Math.cos(omega_rad);
  const sinO = Math.sin(omega_rad);
  const cosI = Math.cos(i_rad);
  const sinI = Math.sin(i_rad);
  const cosW = Math.cos(w_rad);
  const sinW = Math.sin(w_rad);

  // Standard rotation matrix (Ω · i · ω)
  const x =
    xOrb * (cosO * cosW - sinO * sinW * cosI) -
    yOrb * (cosO * sinW + sinO * cosW * cosI);
  const y =
    xOrb * (sinO * cosW + cosO * sinW * cosI) -
    yOrb * (sinO * sinW - cosO * cosW * cosI);
  const z =
    xOrb * (sinW * sinI) +
    yOrb * (cosW * sinI);

  // THREE uses Y-up; ecliptic XZ is the solar system plane
  // Remap: ecliptic X → scene X, ecliptic Y → scene Z, ecliptic Z → scene Y
  return new THREE.Vector3(x * auToScene, z * auToScene, y * auToScene);
}

// ─── Orbit Path Sample ────────────────────────────────────────────────────────

/**
 * Returns an array of 3D scene-space positions tracing the full
 * Keplerian orbital ellipse (360°) at a fixed Julian Date.
 *
 * @param elements  Orbital elements
 * @param numPoints Number of sample points (default 256)
 * @param auToScene Scale factor AU → scene units
 */
export function sampleOrbitPath(
  elements: OrbitalElements,
  numPoints = 256,
  auToScene = AU_TO_SCENE_VISUAL,
): THREE.Vector3[] {
  const { a, e } = elements;
  const i_rad     = toRad(elements.i);
  const omega_rad = toRad(elements.omega);
  const w_rad     = toRad(elements.w);

  const cosO = Math.cos(omega_rad);
  const sinO = Math.sin(omega_rad);
  const cosI = Math.cos(i_rad);
  const sinI = Math.sin(i_rad);
  const cosW = Math.cos(w_rad);
  const sinW = Math.sin(w_rad);

  const points: THREE.Vector3[] = [];

  for (let k = 0; k <= numPoints; k++) {
    const nu = (k / numPoints) * 2.0 * Math.PI;
    const r = (a * (1.0 - e * e)) / (1.0 + e * Math.cos(nu));

    const xOrb = r * Math.cos(nu);
    const yOrb = r * Math.sin(nu);

    const x =
      xOrb * (cosO * cosW - sinO * sinW * cosI) -
      yOrb * (cosO * sinW + sinO * cosW * cosI);
    const y =
      xOrb * (sinO * cosW + cosO * sinW * cosI) -
      yOrb * (sinO * sinW - cosO * cosW * cosI);
    const z =
      xOrb * (sinW * sinI) +
      yOrb * (cosW * sinI);

    points.push(new THREE.Vector3(x * auToScene, z * auToScene, y * auToScene));
  }

  return points;
}

// ─── Time Manager ────────────────────────────────────────────────────────────

export type TimeScale = 1 | 100 | 1000 | 10_000 | 100_000;

export const TIME_SCALES: TimeScale[] = [1, 100, 1000, 10_000, 100_000];

export const TIME_SCALE_LABELS: Record<TimeScale, string> = {
  1:       '1× (Real Time)',
  100:     '100×',
  1000:    '1,000×',
  10_000:  '10,000×',
  100_000: '100,000×',
};

/**
 * Global simulation time manager.
 * Advances a Julian Date counter at a configurable scale factor.
 */
export class TimeManager {
  /** Current Julian Date being simulated */
  currentJD: number;

  /** Simulation multiplier — seconds of sim time per wall-clock second */
  timeScale: TimeScale = 100;

  /** Whether the simulation is advancing */
  isPlaying = true;

  /** True → time flows backwards */
  isReversed = false;

  private _listeners: Array<(jd: number) => void> = [];

  constructor(startJD = J2000_JD) {
    this.currentJD = startJD;
  }

  /**
   * Called every frame with wall-clock delta in seconds.
   * Advances currentJD by (timeScale × delta) / SECONDS_PER_DAY.
   */
  update(deltaSec: number): void {
    if (!this.isPlaying) return;

    // Convert wall-clock seconds → simulation days
    const simDays = (this.timeScale * deltaSec) / 86_400;
    this.currentJD += this.isReversed ? -simDays : simDays;

    for (const fn of this._listeners) fn(this.currentJD);
  }

  setScale(scale: TimeScale): void {
    this.timeScale = scale;
  }

  togglePlay(): boolean {
    this.isPlaying = !this.isPlaying;
    return this.isPlaying;
  }

  toggleReverse(): boolean {
    this.isReversed = !this.isReversed;
    return this.isReversed;
  }

  /** Jump to a specific calendar date */
  jumpToDate(date: Date): void {
    this.currentJD = dateToJulian(date);
  }

  /** Reset to J2000.0 */
  reset(): void {
    this.currentJD = J2000_JD;
  }

  /** Get current date as a JS Date object */
  toDate(): Date {
    return julianToDate(this.currentJD);
  }

  onTick(fn: (jd: number) => void): () => void {
    this._listeners.push(fn);
    return () => {
      this._listeners = this._listeners.filter(l => l !== fn);
    };
  }
}

// ─── Julian Date Utilities ───────────────────────────────────────────────────

/** Convert a JS Date to Julian Date */
export function dateToJulian(date: Date): number {
  const y = date.getUTCFullYear();
  const m = date.getUTCMonth() + 1;
  const d = date.getUTCDate() + (date.getUTCHours() + date.getUTCMinutes() / 60) / 24;
  const A = Math.floor((14 - m) / 12);
  const Y = y + 4800 - A;
  const M = m + 12 * A - 3;
  return d + Math.floor((153 * M + 2) / 5) + 365 * Y + Math.floor(Y / 4) -
    Math.floor(Y / 100) + Math.floor(Y / 400) - 32045;
}

/** Convert Julian Date to JS Date */
export function julianToDate(jd: number): Date {
  const z = Math.floor(jd + 0.5);
  const f = (jd + 0.5) - z;
  let A = z;
  if (z >= 2_299_161) {
    const alpha = Math.floor((z - 1_867_216.25) / 36_524.25);
    A = z + 1 + alpha - Math.floor(alpha / 4);
  }
  const B = A + 1524;
  const C = Math.floor((B - 122.1) / 365.25);
  const D = Math.floor(365.25 * C);
  const E = Math.floor((B - D) / 30.6001);

  const day   = B - D - Math.floor(30.6001 * E);
  const month = E < 14 ? E - 1 : E - 13;
  const year  = month > 2 ? C - 4716 : C - 4715;

  const totalHours = f * 24;
  const hours   = Math.floor(totalHours);
  const minutes = Math.floor((totalHours - hours) * 60);

  return new Date(Date.UTC(year, month - 1, day, hours, minutes));
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function toRad(deg: number): number { return deg * (Math.PI / 180); }

function normalizeAngle(rad: number): number {
  const TWO_PI = 2.0 * Math.PI;
  return ((rad % TWO_PI) + TWO_PI) % TWO_PI;
}
