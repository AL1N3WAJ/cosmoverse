import type { PlanetData, SunData } from '@data/solarSystem';
import { AU_KM } from '@utils/constants';

type PanelData = (PlanetData & { kind: 'planet' }) | (SunData & { kind: 'sun' });

/**
 * Glassmorphism info panel sliding in from the right.
 * Shows metadata for the selected celestial body.
 */
export class InfoPanel {
  private el:      HTMLElement;
  private visible  = false;

  constructor(container: HTMLElement) {
    this.el = document.createElement('aside');
    this.el.className = 'info-panel glass-card hidden';
    this.el.id        = 'info-panel';
    this.el.setAttribute('aria-label', 'Celestial body information');
    this.el.innerHTML = `
      <button class="info-panel-close" id="info-panel-close" title="Close (Escape)" aria-label="Close panel">✕</button>
      <div class="info-panel-content" id="info-panel-content"></div>
    `;
    container.appendChild(this.el);

    document.getElementById('info-panel-close')!.addEventListener('click', () => this.hide());
    window.addEventListener('keydown', e => { if (e.key === 'Escape') this.hide(); });
  }

  /** Show panel populated with planet data */
  showPlanet(data: PlanetData): void {
    const distAU  = data.orbit.a;
    const distKm  = (distAU * AU_KM).toLocaleString();
    const content = document.getElementById('info-panel-content')!;

    content.innerHTML = `
      <div class="info-type-badge ${data.type}">${typeLabel(data.type)}</div>
      <h2 class="info-name">${data.name}</h2>
      <p class="info-desc">${data.description}</p>

      <div class="info-grid">
        <div class="info-stat">
          <span class="info-stat-label">Radius</span>
          <span class="info-stat-value">${data.radiusKm.toLocaleString()} km</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Mass</span>
          <span class="info-stat-value">${data.massEarth.toFixed(3)} M⊕</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Surface Temp</span>
          <span class="info-stat-value">${data.tempK} K <span class="muted">(${Math.round(data.tempK - 273.15)}°C)</span></span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Distance from Sun</span>
          <span class="info-stat-value">${distAU.toFixed(3)} AU <span class="muted">(${distKm} km)</span></span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Orbital Period</span>
          <span class="info-stat-value">${formatPeriod(data.orbit.period)}</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Orbital Speed</span>
          <span class="info-stat-value">${data.orbitalSpeedKms.toFixed(2)} km/s</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Gravity</span>
          <span class="info-stat-value">${data.gravity.toFixed(2)} m/s²</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Axial Tilt</span>
          <span class="info-stat-value">${data.axialTilt.toFixed(2)}°</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Rotation Period</span>
          <span class="info-stat-value">${formatRotation(data.rotationPeriodHrs)}</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Known Moons</span>
          <span class="info-stat-value">${data.moons}</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Eccentricity</span>
          <span class="info-stat-value">${data.orbit.e.toFixed(6)}</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Inclination</span>
          <span class="info-stat-value">${data.orbit.i.toFixed(3)}°</span>
        </div>
      </div>
    `;

    this._show();
  }

  /** Show panel for the Sun */
  showSun(data: SunData): void {
    const content = document.getElementById('info-panel-content')!;
    content.innerHTML = `
      <div class="info-type-badge star">⭐ Star</div>
      <h2 class="info-name">${data.name}</h2>
      <p class="info-desc">${data.description}</p>
      <div class="info-grid">
        <div class="info-stat">
          <span class="info-stat-label">Spectral Class</span>
          <span class="info-stat-value accent-gold">${data.spectralClass}</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Radius</span>
          <span class="info-stat-value">${data.radiusKm.toLocaleString()} km</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Surface Temp</span>
          <span class="info-stat-value accent-gold">${data.tempK.toLocaleString()} K</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Mass</span>
          <span class="info-stat-value">${data.massEarth.toLocaleString()} M⊕</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-label">Luminosity</span>
          <span class="info-stat-value">${data.luminosity} L☉</span>
        </div>
      </div>
    `;
    this._show();
  }

  hide(): void {
    this.el.classList.add('hidden');
    this.el.classList.remove('panel-open');
    this.visible = false;
  }

  private _show(): void {
    this.el.classList.remove('hidden');
    requestAnimationFrame(() => this.el.classList.add('panel-open'));
    this.visible = true;
  }
}

function typeLabel(type: PlanetData['type']): string {
  const map: Record<string, string> = {
    'terrestrial': '🪨 Terrestrial',
    'gas-giant':   '🌀 Gas Giant',
    'ice-giant':   '🔵 Ice Giant',
    'dwarf':       '⚫ Dwarf Planet',
  };
  return map[type] ?? type;
}

function formatPeriod(days: number): string {
  if (days < 365) return `${days.toFixed(1)} days`;
  return `${(days / 365.25).toFixed(2)} years`;
}

function formatRotation(hrs: number): string {
  const retrograde = hrs < 0 ? ' (retrograde)' : '';
  const abs = Math.abs(hrs);
  if (abs < 24) return `${abs.toFixed(2)} hrs${retrograde}`;
  return `${(abs / 24).toFixed(2)} days${retrograde}`;
}
