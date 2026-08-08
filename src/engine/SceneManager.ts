import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import gsap from 'gsap';
import { PostProcessor } from './PostProcessor';
import {
  DEFAULT_FOV,
  CAMERA_NEAR,
  CAMERA_FAR,
  DEFAULT_CAMERA_POS,
} from '@utils/constants';
import type { PlanetData, SunData } from '@data/solarSystem';

/**
 * SceneManager — the central orchestrator for the Three.js scene.
 *
 * Responsibilities:
 *  - Renderer + Camera + OrbitControls lifecycle
 *  - CSS2DRenderer for planet labels
 *  - Post-processing pipeline management
 *  - Raycasting for planet selection
 *  - Smooth GSAP camera fly-to
 *  - Mode switching: Solar System ↔ Galaxy Survey
 */
export class SceneManager {
  public readonly renderer:  THREE.WebGLRenderer;
  public readonly scene:     THREE.Scene;
  public readonly camera:    THREE.PerspectiveCamera;
  public readonly controls:  OrbitControls;
  public readonly labelRenderer: CSS2DRenderer;

  public readonly postProcessor: PostProcessor;

  private _container:    HTMLElement;
  private _width  = 1;
  private _height = 1;

  // Raycasting
  private _raycaster  = new THREE.Raycaster();
  private _mouse      = new THREE.Vector2();
  private _clickables: THREE.Object3D[] = [];

  // Camera flight state
  private _currentFlight: gsap.core.Tween | null = null;

  // Label DOM map
  private _labels = new Map<string, CSS2DObject>();

  // Mode
  private _mode: 'solar' | 'galaxy' = 'solar';

  constructor(container: HTMLElement) {
    this._container = container;
    this._width     = container.clientWidth  || window.innerWidth;
    this._height    = container.clientHeight || window.innerHeight;

    // ── WebGL Renderer ─────────────────────────────────────────────────────
    this.renderer = new THREE.WebGLRenderer({
      antialias:        false, // SMAA handles AA in post-processor
      powerPreference:  'high-performance',
      alpha:            false,
    });
    this.renderer.setSize(this._width, this._height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x030308, 1);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type    = THREE.PCFSoftShadowMap;
    container.appendChild(this.renderer.domElement);

    // ── Scene ──────────────────────────────────────────────────────────────
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x030308, 0.000002);

    // ── Camera ─────────────────────────────────────────────────────────────
    this.camera = new THREE.PerspectiveCamera(
      DEFAULT_FOV,
      this._width / this._height,
      CAMERA_NEAR,
      CAMERA_FAR,
    );
    const { x, y, z } = DEFAULT_CAMERA_POS;
    this.camera.position.set(x, y, z);

    // ── OrbitControls ──────────────────────────────────────────────────────
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping    = true;
    this.controls.dampingFactor    = 0.06;
    this.controls.minDistance      = 0.5;
    this.controls.maxDistance      = 80_000;
    this.controls.target.set(0, 0, 0);
    this.controls.zoomSpeed        = 1.2;
    this.controls.rotateSpeed      = 0.8;
    this.controls.panSpeed         = 0.8;
    // Touch: pinch-to-zoom and two-finger pan enabled by default
    this.controls.touches = {
      ONE:   THREE.TOUCH.ROTATE,
      TWO:   THREE.TOUCH.DOLLY_PAN,
    };

    // ── CSS2D Label Renderer ───────────────────────────────────────────────
    this.labelRenderer = new CSS2DRenderer();
    this.labelRenderer.setSize(this._width, this._height);
    this.labelRenderer.domElement.style.cssText =
      'position:absolute;top:0;left:0;pointer-events:none;z-index:2;';
    container.appendChild(this.labelRenderer.domElement);

    // ── Post-Processing ────────────────────────────────────────────────────
    this.postProcessor = new PostProcessor(this.renderer, this.scene, this.camera);

    // ── Resize ─────────────────────────────────────────────────────────────
    window.addEventListener('resize', this._onResize);
    window.addEventListener('orientationchange', () => setTimeout(this._onResize, 150));
    this._onResize();
  }

  // ─── Raycasting / Selection ────────────────────────────────────────────────

  /** Register a mesh as a clickable planet target */
  addClickable(obj: THREE.Object3D): void {
    this._clickables.push(obj);
  }

  /** Pick object at screen coordinates. Returns userData.planetId if hit. */
  pick(screenX: number, screenY: number): string | null {
    this._mouse.set(
      (screenX / this._width)  *  2 - 1,
      (screenY / this._height) * -2 + 1,
    );
    this._raycaster.setFromCamera(this._mouse, this.camera);
    const hits = this._raycaster.intersectObjects(this._clickables, true);
    if (hits.length === 0) return null;

    let obj: THREE.Object3D | null = hits[0].object;
    while (obj) {
      if (obj.userData['planetId']) return obj.userData['planetId'] as string;
      obj = obj.parent;
    }
    return null;
  }

  // ─── Camera Fly-To ─────────────────────────────────────────────────────────

  /**
   * Smoothly fly camera to look at a target position.
   * @param targetPos  The point to look at (planet center)
   * @param distance   Distance from target for final camera position
   * @param duration   Animation duration in seconds
   */
  flyTo(targetPos: THREE.Vector3, distance: number, duration = 2.0): void {
    if (this._currentFlight) this._currentFlight.kill();

    // Compute camera end position: slightly above and behind target
    const offset = new THREE.Vector3(distance * 0.6, distance * 0.4, distance);
    const endCam = targetPos.clone().add(offset);

    const startCam    = this.camera.position.clone();
    const startTarget = this.controls.target.clone();

    const proxy = { t: 0 };
    this._currentFlight = gsap.to(proxy, {
      t: 1.0,
      duration,
      ease: 'power3.inOut',
      onUpdate: () => {
        this.camera.position.lerpVectors(startCam,    endCam,    proxy.t);
        this.controls.target.lerpVectors(startTarget, targetPos, proxy.t);
        this.controls.update();
      },
      onComplete: () => { this._currentFlight = null; },
    });
  }

  /** Cancel any in-progress camera flight */
  cancelFlight(): void {
    if (this._currentFlight) {
      this._currentFlight.kill();
      this._currentFlight = null;
    }
  }

  // ─── CSS2D Planet Labels ───────────────────────────────────────────────────

  addLabel(id: string, text: string, parent: THREE.Object3D): CSS2DObject {
    const div = document.createElement('div');
    div.className = 'planet-label';
    div.textContent = text;

    const label = new CSS2DObject(div);
    label.position.set(0, 0, 0);
    label.visible = false;
    parent.add(label);

    this._labels.set(id, label);
    return label;
  }

  setLabelsVisible(v: boolean): void {
    for (const label of this._labels.values()) {
      label.visible = v;
    }
  }

  // ─── Mode Switching ────────────────────────────────────────────────────────

  getMode(): 'solar' | 'galaxy' { return this._mode; }

  setSolarMode(): void {
    this._mode = 'solar';
    this.flyTo(new THREE.Vector3(0, 0, 0), 350, 2.5);
  }

  setGalaxyMode(): void {
    this._mode = 'galaxy';
    // Jump to SDSS survey overview position
    this.camera.position.set(200, 350, 1100);
    this.controls.target.set(0, 0, 0);
    this.controls.update();
  }

  // ─── Update ────────────────────────────────────────────────────────────────

  update(): void {
    this.controls.update();
    this.postProcessor.render();
    this.labelRenderer.render(this.scene, this.camera);
  }

  // ─── Resize ────────────────────────────────────────────────────────────────

  private _onResize = (): void => {
    this._width  = this._container.clientWidth  || window.innerWidth;
    this._height = this._container.clientHeight || window.innerHeight;

    const aspect = this._width / this._height;
    this.camera.aspect = aspect;
    this.camera.fov    = aspect < 1.0 ? Math.min(75, DEFAULT_FOV / aspect) : DEFAULT_FOV;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(this._width, this._height);
    this.labelRenderer.setSize(this._width, this._height);
    this.postProcessor.setSize(this._width, this._height, this.renderer.getPixelRatio());
  };

  // ─── Getters ───────────────────────────────────────────────────────────────

  get width():  number { return this._width;  }
  get height(): number { return this._height; }
}
