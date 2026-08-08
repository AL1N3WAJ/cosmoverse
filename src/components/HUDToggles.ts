import * as THREE from 'three';
import type { SceneManager } from '@engine/SceneManager';
import type { PostProcessor } from '@engine/PostProcessor';
import type { Planet } from '@entities/Planet';
import type { ConstellationLines } from '@entities/ConstellationLines';

interface ToggleConfig {
  id:      string;
  icon:    string;
  label:   string;
  title:   string;
  default: boolean;
  onToggle: (active: boolean) => void;
}

/**
 * HUD overlay toggle buttons for grid, orbit lines, constellations, labels, bloom.
 * Rendered as a vertical pill stack (top-right, below telemetry in galaxy mode / standalone in solar mode).
 */
export class HUDToggles {
  private el:           HTMLElement;
  private sceneManager: SceneManager;
  private states:       Map<string, boolean> = new Map();

  constructor(
    container:       HTMLElement,
    sceneManager:    SceneManager,
    postProcessor:   PostProcessor,
    planets:         Planet[],
    constellations:  ConstellationLines,
    eclipticGrid:    THREE.GridHelper,
  ) {
    this.sceneManager = sceneManager;
    const toggles: ToggleConfig[] = [
      {
        id: 'bloom',
        icon: '✦',
        label: 'Bloom',
        title: 'Toggle UnrealBloom post-processing (B)',
        default: true,
        onToggle: () => postProcessor.toggleBloom(),
      },
      {
        id: 'orbit-lines',
        icon: '○',
        label: 'Orbits',
        title: 'Toggle orbital path lines (L)',
        default: true,
        onToggle: (v) => planets.forEach(p => p.setOrbitVisible(v)),
      },
      {
        id: 'labels',
        icon: '🏷',
        label: 'Labels',
        title: 'Toggle planet name labels (N)',
        default: false,
        onToggle: (v) => sceneManager.setLabelsVisible(v),
      },
      {
        id: 'ecliptic',
        icon: '⊕',
        label: 'Ecliptic',
        title: 'Toggle ecliptic grid (G)',
        default: false,
        onToggle: (v) => { eclipticGrid.visible = v; },
      },
      {
        id: 'constellations',
        icon: '✧',
        label: 'Stars',
        title: 'Toggle constellation lines (C)',
        default: false,
        onToggle: (v) => constellations.setVisible(v),
      },
      {
        id: 'fullscreen',
        icon: '⛶',
        label: 'Full',
        title: 'Toggle Fullscreen (F)',
        default: false,
        onToggle: () => this._toggleFullscreen(),
      },
    ];

    this.el = document.createElement('div');
    this.el.className = 'hud-toggles glass-card';
    this.el.id        = 'hud-toggles';

    this.el.innerHTML = toggles.map(t => `
      <button
        class="hud-toggle-btn ${t.default ? 'active' : ''}"
        id="toggle-${t.id}"
        title="${t.title}"
        aria-pressed="${t.default}"
        aria-label="${t.label}"
      >
        <span class="toggle-icon">${t.icon}</span>
        <span class="toggle-label">${t.label}</span>
      </button>
    `).join('');

    container.appendChild(this.el);

    // Init state map
    toggles.forEach(t => this.states.set(t.id, t.default));

    // Bind clicks
    toggles.forEach(t => {
      document.getElementById(`toggle-${t.id}`)!.addEventListener('click', () => {
        const current = this.states.get(t.id) ?? false;
        const next    = !current;
        this.states.set(t.id, next);
        const btn = document.getElementById(`toggle-${t.id}`)!;
        btn.classList.toggle('active', next);
        btn.setAttribute('aria-pressed', String(next));
        t.onToggle(next);
      });
    });

    // Keyboard shortcuts (only in solar mode)
    window.addEventListener('keydown', e => {
      if (this.sceneManager.getMode() !== 'solar') return;
      if (['INPUT','TEXTAREA','SELECT'].includes((e.target as Element).tagName)) return;
      const k = e.key.toLowerCase();
      if (k === 'b') document.getElementById('toggle-bloom')!.click();
      if (k === 'l') document.getElementById('toggle-orbit-lines')!.click();
      if (k === 'n') document.getElementById('toggle-labels')!.click();
      if (k === 'g') document.getElementById('toggle-ecliptic')!.click();
      if (k === 'c') document.getElementById('toggle-constellations')!.click();
      if (k === 'f') document.getElementById('toggle-fullscreen')!.click();
    });
  }

  private _toggleFullscreen(): void {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }
}
