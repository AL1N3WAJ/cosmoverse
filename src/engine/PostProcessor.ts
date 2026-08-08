import * as THREE from 'three';
import { EffectComposer }  from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass }      from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass }      from 'three/addons/postprocessing/OutputPass.js';
import { SMAAPass }        from 'three/addons/postprocessing/SMAAPass.js';
import {
  BLOOM_THRESHOLD,
  BLOOM_STRENGTH,
  BLOOM_RADIUS,
} from '@utils/constants';

/**
 * Post-processing pipeline:
 *  RenderPass → UnrealBloomPass → OutputPass (ACES Filmic) → SMAAPass
 *
 * Optional selective bloom: objects on BLOOM_LAYER get full bloom,
 * objects on default layer get anti-aliased output only.
 */
export class PostProcessor {
  public readonly composer:   EffectComposer;
  private bloomPass:          UnrealBloomPass;
  private bloomEnabled = true;

  /** Layer index for objects that should receive bloom (Sun, stars) */
  static readonly BLOOM_LAYER = 1;

  constructor(
    renderer: THREE.WebGLRenderer,
    scene:    THREE.Scene,
    camera:   THREE.PerspectiveCamera,
  ) {
    // Tone mapping on renderer
    renderer.toneMapping         = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.outputColorSpace    = THREE.SRGBColorSpace;

    // ── Effect Composer ────────────────────────────────────────────────────
    this.composer = new EffectComposer(renderer);

    // 1. Base scene render
    const renderPass = new RenderPass(scene, camera);
    this.composer.addPass(renderPass);

    // 2. UnrealBloom — selective stellar luminescence
    const resolution = new THREE.Vector2(
      renderer.domElement.width,
      renderer.domElement.height,
    );
    this.bloomPass = new UnrealBloomPass(resolution, BLOOM_STRENGTH, BLOOM_RADIUS, BLOOM_THRESHOLD);
    this.composer.addPass(this.bloomPass);

    // 3. OutputPass — applies tone mapping and color space conversion
    const outputPass = new OutputPass();
    this.composer.addPass(outputPass);

    // 4. SMAA anti-aliasing (replaces renderer antialias for better quality)
    const smaaPass = new SMAAPass();
    this.composer.addPass(smaaPass);
  }

  /** Render one frame through the full post-processing stack */
  render(): void {
    this.composer.render();
  }

  /** Resize all passes when the viewport changes */
  setSize(width: number, height: number, pixelRatio: number): void {
    this.composer.setSize(width, height);
    this.bloomPass.resolution.set(width * pixelRatio, height * pixelRatio);
  }

  /** Toggle UnrealBloom on/off */
  toggleBloom(): boolean {
    this.bloomEnabled     = !this.bloomEnabled;
    this.bloomPass.enabled = this.bloomEnabled;
    return this.bloomEnabled;
  }

  setBloomStrength(v: number): void { this.bloomPass.strength  = v; }
  setBloomRadius(v: number):   void { this.bloomPass.radius    = v; }
  setBloomThreshold(v: number):void { this.bloomPass.threshold = v; }
}
