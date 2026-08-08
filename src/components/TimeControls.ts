import { TimeManager, TIME_SCALES, TIME_SCALE_LABELS, julianToDate } from '@utils/orbitalMath';
import type { TimeScale } from '@utils/orbitalMath';
import { AU_TO_SCENE_VISUAL } from '@utils/constants';

/**
 * Time Controls HUD strip — bottom-center.
 * Play/Pause/Reverse buttons, time scale selector, date display.
 * Also handles Visual ↔ True astronomical scale toggle.
 */
export class TimeControls {
  private el:       HTMLElement;
  private tm:       TimeManager;
  private _dateEl:  HTMLElement | null = null;
  private _onScaleToggle?: (trueScale: boolean) => void;
  private _isTrueScale = false;

  constructor(container: HTMLElement, timeManager: TimeManager) {
    this.tm = timeManager;
    this.el = document.createElement('div');
    this.el.className = 'time-controls glass-card';
    this.el.id        = 'time-controls';

    this.el.innerHTML = `
      <div class="time-controls-inner">

        <!-- Date Display -->
        <div class="time-date-block">
          <span class="time-label">Simulation Date</span>
          <span class="time-date accent-cyan" id="time-date-display">2000 Jan 1</span>
          <span class="time-jd muted" id="time-jd-display">JD 2451545.0</span>
        </div>

        <!-- Playback Buttons -->
        <div class="time-playback">
          <button class="time-btn" id="time-btn-reverse" title="Reverse time">
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M11 19V5l-9 7 9 7zm2-14v14l9-7-9-7z"/>
            </svg>
          </button>
          <button class="time-btn time-btn-play" id="time-btn-play" title="Play / Pause (Space)">
            <svg id="time-play-icon" viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
            </svg>
          </button>
          <button class="time-btn" id="time-btn-reset" title="Reset to J2000.0">
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/>
            </svg>
          </button>
        </div>

        <!-- Time Scale -->
        <div class="time-scale-block">
          <span class="time-label">Time Scale</span>
          <div class="time-scale-pills" id="time-scale-pills">
            ${TIME_SCALES.map(s => `
              <button class="time-scale-pill ${s === 100 ? 'active' : ''}"
                      data-scale="${s}"
                      title="${TIME_SCALE_LABELS[s]}">
                ${s >= 1000 ? formatScale(s) : s + '×'}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Visual / True Scale Toggle -->
        <div class="time-scale-toggle-block">
          <span class="time-label">Scene Scale</span>
          <button class="time-scale-toggle-btn" id="time-scale-toggle" title="Toggle true astronomical scale">
            <span id="time-scale-label">Visual Scale</span>
          </button>
        </div>

      </div>
    `;

    container.appendChild(this.el);

    this._dateEl = document.getElementById('time-date-display');
    this._bindEvents();

    // Register tick listener to update date display
    this.tm.onTick(() => this._updateDateDisplay());
  }

  onScaleToggle(cb: (trueScale: boolean) => void): void {
    this._onScaleToggle = cb;
  }

  private _bindEvents(): void {
    // Play/Pause
    const playBtn     = document.getElementById('time-btn-play')!;
    const playIcon    = document.getElementById('time-play-icon')!;
    const PAUSE_PATH  = '<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>';
    const PLAY_PATH   = '<path d="M8 5v14l11-7L8 5z"/>';

    playBtn.addEventListener('click', () => {
      const playing = this.tm.togglePlay();
      playIcon.innerHTML = playing ? PAUSE_PATH : PLAY_PATH;
    });

    // Space bar shortcut
    window.addEventListener('keydown', e => {
      if (e.code === 'Space' && !['INPUT','TEXTAREA','SELECT'].includes((e.target as Element).tagName)) {
        e.preventDefault();
        const playing = this.tm.togglePlay();
        playIcon.innerHTML = playing ? PAUSE_PATH : PLAY_PATH;
      }
    });

    // Reverse
    document.getElementById('time-btn-reverse')!.addEventListener('click', () => {
      const rev = this.tm.toggleReverse();
      document.getElementById('time-btn-reverse')!.classList.toggle('active', rev);
    });

    // Reset
    document.getElementById('time-btn-reset')!.addEventListener('click', () => {
      this.tm.reset();
    });

    // Time scale pills
    document.getElementById('time-scale-pills')!.addEventListener('click', e => {
      const btn = (e.target as HTMLElement).closest('.time-scale-pill') as HTMLElement | null;
      if (!btn) return;
      const scale = parseInt(btn.dataset['scale'] ?? '100') as TimeScale;
      this.tm.setScale(scale);
      document.querySelectorAll('.time-scale-pill').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
    });

    // Visual / True scale toggle
    document.getElementById('time-scale-toggle')!.addEventListener('click', () => {
      this._isTrueScale = !this._isTrueScale;
      const label = document.getElementById('time-scale-label')!;
      label.textContent = this._isTrueScale ? 'True Scale' : 'Visual Scale';
      document.getElementById('time-scale-toggle')!.classList.toggle('active', this._isTrueScale);
      this._onScaleToggle?.(this._isTrueScale);
    });
  }

  private _updateDateDisplay(): void {
    if (!this._dateEl) return;
    const date = this.tm.toDate();
    this._dateEl.textContent = date.toUTCString().slice(0, 16);
    const jdEl = document.getElementById('time-jd-display');
    if (jdEl) jdEl.textContent = `JD ${this.tm.currentJD.toFixed(1)}`;
  }
}

function formatScale(s: number): string {
  if (s >= 1_000_000) return `${s / 1_000_000}M×`;
  if (s >= 1_000)     return `${s / 1_000}k×`;
  return `${s}×`;
}
