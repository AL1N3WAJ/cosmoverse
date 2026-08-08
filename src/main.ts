/**
 * CosmoVerse-3D — Main Entry Point
 *
 * Initializes the full solar system visualization:
 *   - SceneManager (renderer, camera, controls, post-processing)
 *   - Solar system entities (Sun, 8 planets, asteroid belt, starfield)
 *   - UI components (search, info panel, time controls, HUD toggles)
 *   - Galaxy survey mode (SDSS DR18) — switchable via mode button
 *   - RenderLoop tying everything together
 */

import './style.css';
import * as THREE from 'three';

// Engine
import { SceneManager }  from '@engine/SceneManager';
import { RenderLoop }    from '@engine/RenderLoop';

// Entities
import { StarField }          from '@entities/StarField';
import { Sun }                from '@entities/Sun';
import { Planet }             from '@entities/Planet';
import { Saturn }             from '@entities/Saturn';
import { AsteroidBelt }       from '@entities/AsteroidBelt';
import { ConstellationLines } from '@entities/ConstellationLines';

// Data & utils
import { SOLAR_SYSTEM_DATA, SUN_DATA, ALL_CELESTIAL_NAMES } from '@data/solarSystem';
import { TimeManager, dateToJulian }  from '@utils/orbitalMath';
import { AU_TO_SCENE_VISUAL }         from '@utils/constants';

// Components
import { SearchBar }    from '@components/SearchBar';
import { InfoPanel }    from '@components/InfoPanel';
import { TimeControls } from '@components/TimeControls';
import { HUDToggles }   from '@components/HUDToggles';

// Legacy Galaxy Survey (preserved — JS files with no type declarations)
// @ts-ignore
import { GalaxyScene }        from './rendering/GalaxyScene.js';
// @ts-ignore
import { PlottingController } from './controller/PlottingController.js';
// @ts-ignore
import { HUD }                from './ui/HUD.js';
// @ts-ignore
import { generateSDSSCatalog } from './data/sdssGenerator.js';

// ─── Bootstrap ───────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  const appContainer = document.getElementById('app');
  if (!appContainer) return;

  // ── Scene ─────────────────────────────────────────────────────────────────
  const sceneManager = new SceneManager(appContainer);
  const renderLoop   = new RenderLoop();

  // ── Time Manager ──────────────────────────────────────────────────────────
  const timeManager = new TimeManager(dateToJulian(new Date())); // Start from today
  timeManager.timeScale = 100;

  // ── Solar System Entities ─────────────────────────────────────────────────

  // Starfield
  const starField = new StarField(50_000);
  starField.addTo(sceneManager.scene);

  // Sun
  const sun = new Sun(SUN_DATA);
  sun.addTo(sceneManager.scene);

  // Ecliptic Grid (visible in XZ plane, Y-up world)
  const eclipticGrid = new THREE.GridHelper(
    AU_TO_SCENE_VISUAL * 35,  // total width (covers to Neptune ~30 AU)
    60,
    0x112244,
    0x0a1a33,
  );
  eclipticGrid.visible = false; // toggled by HUDToggles
  sceneManager.scene.add(eclipticGrid);

  // Constellation lines overlay
  const constellations = new ConstellationLines();
  constellations.addTo(sceneManager.scene);

  // Planets — build all 8
  const planets: Planet[] = [];

  for (const data of SOLAR_SYSTEM_DATA) {
    const planet = data.id === 'saturn'
      ? new Saturn(data, AU_TO_SCENE_VISUAL)
      : new Planet(data, AU_TO_SCENE_VISUAL);

    planet.addTo(sceneManager.scene);

    // Register mesh for raycasting
    sceneManager.addClickable(planet.group);
    planet.group.userData['planetId'] = data.id;

    // Planet labels
    sceneManager.addLabel(data.id, data.name, planet.group);

    planets.push(planet);
  }

  // Register Sun for raycasting
  sceneManager.addClickable(sun.group);
  sun.group.userData['planetId'] = 'sun';

  // Asteroid belt
  const asteroidBelt = new AsteroidBelt(5_000, AU_TO_SCENE_VISUAL);
  asteroidBelt.addTo(sceneManager.scene);

  // ── UI Components ─────────────────────────────────────────────────────────
  const infoPanel    = new InfoPanel(appContainer);
  const searchBar    = new SearchBar(appContainer);
  const timeControls = new TimeControls(appContainer, timeManager, () => sceneManager.getMode());
  const hudToggles   = new HUDToggles(
    appContainer,
    sceneManager,
    sceneManager.postProcessor,
    planets,
    constellations,
    eclipticGrid,
  );

  // ── Mode Toggle Button ────────────────────────────────────────────────────
  const modeBtn = document.getElementById('btn-mode-toggle');
  let galaxyMode = false;
  let galaxyInitialized = false;
  let galaxyScene: InstanceType<typeof GalaxyScene> | null = null;
  let galaxyController: InstanceType<typeof PlottingController> | null = null;
  let galaxyHUD: InstanceType<typeof HUD> | null = null;

  if (modeBtn) {
    modeBtn.addEventListener('click', () => {
      galaxyMode = !galaxyMode;
      modeBtn.textContent = galaxyMode ? '🪐 Solar System' : '🌌 Galaxy Survey';

      if (galaxyMode) {
        sceneManager.setGalaxyMode();

        // Lazy-initialize galaxy scene on first entry
        if (!galaxyInitialized) {
          galaxyInitialized = true;
          try {
            // Create a separate container layer for galaxy (above solar canvas)
            const galaxyLayer = document.createElement('div');
            galaxyLayer.id    = 'galaxy-layer';
            galaxyLayer.style.cssText = 'position:absolute;inset:0;z-index:1;';
            appContainer.prepend(galaxyLayer);

            galaxyScene      = new GalaxyScene(galaxyLayer);
            galaxyController = new PlottingController(galaxyScene);
            galaxyHUD        = new HUD(appContainer, galaxyController, galaxyScene);

            const catalog = generateSDSSCatalog(240_000);
            galaxyScene.loadDataset(catalog);
            galaxyController.setDataset(catalog);
          } catch (err) {
            console.warn('Galaxy scene init failed:', err);
          }
        }

        // Hide solar canvas & controls, show galaxy layer
        sceneManager.renderer.domElement.style.display = 'none';
        sceneManager.labelRenderer.domElement.style.display = 'none';
        sceneManager.controls.enabled = false;

        document.getElementById('search-bar')?.parentElement?.style.setProperty('display', 'none');
        document.getElementById('time-controls')?.style.setProperty('display', 'none');
        document.getElementById('hud-toggles')?.style.setProperty('display', 'none');
        document.getElementById('galaxy-layer')?.style.setProperty('display', 'block');

      } else {
        // Return to solar system
        sceneManager.setSolarMode();
        sceneManager.renderer.domElement.style.display = '';
        sceneManager.labelRenderer.domElement.style.display = '';
        sceneManager.controls.enabled = true;

        document.getElementById('search-bar')?.parentElement?.style.setProperty('display', '');
        document.getElementById('time-controls')?.style.setProperty('display', '');
        document.getElementById('hud-toggles')?.style.setProperty('display', '');
        document.getElementById('galaxy-layer')?.style.setProperty('display', 'none');
      }
    });
  }

  // ── Search & Focus ────────────────────────────────────────────────────────
  searchBar.onFocus(id => {
    // Solar system planets
    const planetData = SOLAR_SYSTEM_DATA.find(p => p.id === id);
    if (planetData) {
      const planet = planets.find(p => p.data.id === id);
      if (planet) {
        const pos      = planet.group.position;
        const dist     = pos.length() * 0.12;
        sceneManager.flyTo(pos, Math.max(dist, 1.5));
        infoPanel.showPlanet(planetData);
      }
      return;
    }

    // Sun
    if (id === 'sun') {
      sceneManager.flyTo(new THREE.Vector3(0, 0, 0), 8);
      infoPanel.showSun(SUN_DATA);
      return;
    }

    // Galaxy landmarks — switch to galaxy mode
    const LANDMARK_MAP: Record<string, string> = {
      bootes_void: 'bootes',
      sloan_wall: 'sloan_wall',
      quasar_dawn: 'quasar_dawn',
    };
    const landmark = LANDMARK_MAP[id];
    if (landmark) {
      if (!galaxyMode) modeBtn?.click(); // enter galaxy mode
      setTimeout(() => galaxyScene?.flyToLandmark(landmark), 400);
    }
  });

  // ── Raycasting Click ──────────────────────────────────────────────────────
  let _mouseDownX = 0, _mouseDownY = 0;
  sceneManager.renderer.domElement.addEventListener('mousedown', e => {
    _mouseDownX = e.clientX; _mouseDownY = e.clientY;
  });
  sceneManager.renderer.domElement.addEventListener('mouseup', e => {
    if (Math.hypot(e.clientX - _mouseDownX, e.clientY - _mouseDownY) > 5) return;
    if (galaxyMode) return;

    const id = sceneManager.pick(e.clientX, e.clientY);
    if (!id) return;

    if (id === 'sun') {
      sceneManager.flyTo(new THREE.Vector3(0, 0, 0), 8);
      infoPanel.showSun(SUN_DATA);
      return;
    }

    const data   = SOLAR_SYSTEM_DATA.find(p => p.id === id);
    const planet = planets.find(p => p.data.id === id);
    if (data && planet) {
      const pos  = planet.group.position;
      sceneManager.flyTo(pos, Math.max(pos.length() * 0.12, 1.5));
      infoPanel.showPlanet(data);
    }
  });

  // ── Render Loop ───────────────────────────────────────────────────────────
  renderLoop.addSystem((dt, totalTime) => {
    if (galaxyMode) {
      // Galaxy mode: update galaxy controller + its scene
      if (galaxyController) galaxyController.update(dt);
      if (galaxyScene)      galaxyScene.update(dt);
      return;
    }

    // Solar system mode
    timeManager.update(dt);
    const jd = timeManager.currentJD;

    // Update sun animation
    sun.update(totalTime);

    // Update all planets
    for (const planet of planets) {
      planet.update(jd, dt, totalTime);
    }

    // Update asteroid belt at wall-clock speed (visual only)
    asteroidBelt.update(dt);

    // Render (post-processing + labels)
    sceneManager.update();
  });

  renderLoop.start();

  // ── Debug exposure ────────────────────────────────────────────────────────
  (window as any).__COSMOVERSE__ = {
    sceneManager, renderLoop, timeManager,
    sun, planets, asteroidBelt,
    infoPanel, searchBar, timeControls, hudToggles,
  };

  console.log('%c🪐 CosmoVerse-3D loaded!', 'color:#00f0ff;font-size:16px;font-weight:bold;');
  console.log('%cPress / or Ctrl+K to search planets', 'color:#8494b8;');
  console.log('%cClick any planet to focus', 'color:#8494b8;');
  console.log('%cDebug: window.__COSMOVERSE__', 'color:#8494b8;');
});
