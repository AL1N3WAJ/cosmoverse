/**
 * App Mode State — tracks active visualization mode ('solar' | 'galaxy').
 */

export type AppMode = 'solar' | 'galaxy';

let currentMode: AppMode = 'solar';

export function getAppMode(): AppMode {
  return currentMode;
}

export function setAppMode(mode: AppMode): void {
  currentMode = mode;
}

export function isSolarMode(): boolean {
  return currentMode === 'solar';
}

export function isGalaxyMode(): boolean {
  return currentMode === 'galaxy';
}
