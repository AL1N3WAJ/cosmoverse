/**
 * High-precision animation render loop for CosmoVerse-3D.
 * Manages requestAnimationFrame, delta-time clamping, and FPS counter.
 */
export class RenderLoop {
  private _running    = false;
  private _lastTime   = 0;
  private _frameId    = 0;

  private _systems: Array<(dt: number, totalTime: number) => void> = [];

  // FPS tracking
  private _fpsFrames  = 0;
  private _fpsAccum   = 0;
  private _fps        = 60;
  private _fpsDisplay: HTMLElement | null = null;

  /** Total elapsed wall-clock time in seconds since start */
  totalTime = 0;

  constructor() {
    const el = document.getElementById('hud-fps');
    this._fpsDisplay = el;
  }

  /**
   * Register a system callback that will be called every frame.
   * @param fn  (deltaTime: seconds, totalTime: seconds) => void
   * @returns   Unregister function
   */
  addSystem(fn: (dt: number, totalTime: number) => void): () => void {
    this._systems.push(fn);
    return () => {
      this._systems = this._systems.filter(s => s !== fn);
    };
  }

  start(): void {
    if (this._running) return;
    this._running  = true;
    this._lastTime = performance.now();
    this._tick(this._lastTime);
  }

  stop(): void {
    this._running = false;
    cancelAnimationFrame(this._frameId);
  }

  private _tick = (now: number): void => {
    if (!this._running) return;
    this._frameId = requestAnimationFrame(this._tick);

    // Delta in seconds, clamped to avoid spiral of death on tab-switch
    const rawDelta = (now - this._lastTime) * 0.001;
    const dt       = Math.min(rawDelta, 0.1);
    this._lastTime = now;

    this.totalTime += dt;

    // FPS counter (update every 30 frames)
    this._fpsAccum += dt;
    this._fpsFrames++;
    if (this._fpsFrames >= 30) {
      this._fps      = Math.round(this._fpsFrames / this._fpsAccum);
      this._fpsAccum = 0;
      this._fpsFrames = 0;
      if (this._fpsDisplay) {
        this._fpsDisplay.textContent = `${this._fps} FPS`;
        this._fpsDisplay.style.color = this._fps < 45 ? '#ff4455' : '#00f0aa';
      }
    }

    for (const sys of this._systems) {
      sys(dt, this.totalTime);
    }
  };

  get fps(): number { return this._fps; }
}
