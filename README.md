# 🪐 🌌 CosmoVerse-3D: Interactive 3D Solar System & Galaxy Survey Map

[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge&logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Three.js](https://img.shields.io/badge/Three.js-r185-black?style=for-the-badge&logo=three.js)](https://threejs.org/)
[![GLSL](https://img.shields.io/badge/GLSL-Custom%20Shaders-990000?style=for-the-badge&logo=opengl)](https://www.khronos.org/opengl/wiki/Core_Language_(GLSL))
[![HTML5](https://img.shields.io/badge/HTML5-Modern-E34F26?style=for-the-badge&logo=html5)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Glassmorphism-1572B6?style=for-the-badge&logo=css3)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![Vite](https://img.shields.io/badge/Vite-8.2-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)]()

**CosmoVerse-3D** is an advanced, high-performance web application for interactive 3D astronomical exploration. Combining physical Keplerian solar system simulation with deep observational cosmic survey mapping, CosmoVerse-3D allows users to seamlessly navigate between the local planetary system and the large-scale structures of the universe.

---

## 🎯 Purpose of the Project

The primary purpose of **CosmoVerse-3D** is to provide an immersive, accessible, and scientifically grounded 3D visualization platform that bridges the gap between planetary astronomy and deep-space observational cosmology.

Key goals:
- **Interactive Planetary Exploration**: Render our Solar System in real-time 3D, computing true astronomical orbital positions from Keplerian orbital elements for any given date.
- **Deep Space Cosmological Mapping**: Render 240,000 celestial objects (galaxies and quasars/QSOs) from the Sloan Digital Sky Survey (SDSS DR18), converting redshift values ($z$) into accurate comoving distances and lookback times based on the **Planck 2018 Cosmological Model**.
- **Educational & Visual Excellence**: Combine high-performance WebGL graphics, custom GLSL shaders, level-of-detail (LOD) optimizations, and cyberpunk glassmorphic UI telemetry into an engaging learning tool.

---

## 📸 Screenshots

| Solar System View | Deep Cosmic Survey Wedge |
| :---: | :---: |
| ![Solar System Hero](src/assets/hero.png) | ![Cosmic Survey Wedge](docs/screenshots/survey_wedge.png) |

| Deep Quasar Dawn View ($z = 6.52$, 8.64 Gpc Comoving Distance) |
| :---: |
| ![Quasar Dawn View](docs/screenshots/quasar_dawn.png) |

---

## ✨ Key Features

### 🪐 1. Solar System Engine
- **Accurate Keplerian Mechanics**: Real-time position calculation for all 8 major planets based on semi-major axis ($a$), eccentricity ($e$), inclination ($i$), longitude of ascending node ($\Omega$), argument of perihelion ($\omega$), and mean anomaly ($M_0$).
- **Procedural Solar Surface Shader**: Dynamic Sun shader (`sun.vert`, `sun.frag`) rendering solar granulation cells, magnetic sunspots, and coronal flare emissions.
- **Atmospheric Fresnel Scattering**: Custom atmospheric scattering shaders (`atmosphere.vert`, `atmosphere.frag`) for Earth, Venus, Uranus, and Neptune.
- **Procedural Gas Giant Shaders**: Atmospheric band animation and Great Red Spot rendering for Jupiter, Saturn, Uranus, and Neptune.
- **Instanced Asteroid Belt**: 5,000 low-poly procedural asteroids rendered in a single GPU draw call using `InstancedMesh`, with individual orbital inclination, heights, and Keplerian angular velocities ($\omega \propto a^{-1.5}$).
- **Celestial Overlays**: Toggleable ecliptic orbital grid, 3D orbit line paths, and constellation lines overlay.
- **Interactive Focus & Telemetry**: Click or search any planet or the Sun to smoothly fly the camera to it, displaying physical parameters (radius, mass, surface temperature, gravity, moons, axial tilt, description).

### 🌌 2. SDSS DR18 Galaxy Survey Engine
- **240,000 Particle GPU Cloud Engine**: Custom GLSL shaders (`galaxy.vert`, `galaxy.frag`) rendering high-density particle clouds with distance-based attenuation, dynamic glow halos, and redshift-based spectral coloring.
- **Planck 2018 Cosmological Model**: Converts redshift ($z = 0.0$ to $z = 7.0$) into comoving distance (Mpc/Gpc) and lookback time (Gyr) using $H_0 = 67.4 \text{ km/s/Mpc}$ and $\Omega_m = 0.315$.
- **Landmark Presets**: Quick camera flights to famous cosmic structures:
  - **Boötes Void** (Great Nothing)
  - **Sloan Great Wall**
  - **Quasar Dawn** ($z > 6.0$)
  - **Earth Origin** & Overview Wedges
- **Streamed Data Control**: Simulates live telescope data ingestion with playback speed controls (0.2 to 25,000 pts/sec), order selection, and time scrubbing.
- **Redshift Histogram & Slice Filter**: Interactive distribution graph showing object counts across redshift bins ($z = 0.0$ to $z = 7.0$).

### 🎛️ 3. UI & Engine Controls
- **Cyberpunk Glassmorphic HUD**: Dark-mode sci-fi interface featuring real-time telemetry counters, live FPS display, and sleek floating panels.
- **Search Bar**: Instant autocomplete search for planets, the Sun, and deep-space cosmic landmarks (`/` or `Ctrl+K`).
- **Post-Processing Stack**: EffectComposer pipeline with UnrealBloom luminescence and SMAA anti-aliasing.
- **Mode-Aware Keyboard Shortcuts**: Hotkeys for quick toggles (`Space`, `B`, `L`, `N`, `G`, `C`, `F`, `H`, `O`, `T`) scoped to the active visualization mode.

---

## 💻 Languages & Tech Stack

- **TypeScript**: Core modular application logic, engine components, entity classes, and type definitions.
- **JavaScript (ES6+)**: Galaxy survey controllers, SDSS data processing, and cosmological distance calculations.
- **GLSL (OpenGL Shading Language)**: Custom GPU shaders for Sun surface animation, planetary atmosphere scattering, gas giant cloud bands, and 240k particle point cloud rendering.
- **HTML5**: Semantic document structure, UI container overlays, and canvas elements.
- **CSS3**: Custom vanilla CSS with CSS variables, backdrop-filter glassmorphism, responsive grid/flex layouts, and smooth keyframe animations.
- **Three.js (r185)**: WebGL 3D rendering engine, OrbitControls, LOD management, and post-processing pipeline.
- **Vite**: Ultra-fast build tool and local development server.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- [npm](https://www.npmjs.com/)

### Installation & Run

1. **Clone the repository**
   ```bash
   git clone https://github.com/developerrahulofficial/CosmoVerse-3D.git
   cd CosmoVerse-3D
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start local development server**
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:5173`.

4. **Build for production**
   ```bash
   npm run build
   ```

---

## 🎮 Controls & Shortcuts

| Action / Shortcut | Function |
| :--- | :--- |
| **Left Click + Drag** | Orbit camera |
| **Right Click + Drag** | Pan camera |
| **Scroll Wheel** | Zoom in / out |
| **Click Object** | Inspect planet, Sun, or galaxy data |
| **`/` or `Ctrl + K`** | Open Search Bar |
| **`Space`** | Play / Pause simulation timeline |
| **`B`** | Toggle Bloom post-processing |
| **`L`** | Toggle Orbit Lines |
| **`N`** | Toggle Planet Labels |
| **`G`** | Toggle Ecliptic Grid |
| **`C`** | Toggle Constellations Overlay |
| **`F`** | Toggle Fullscreen |
| **`H`** | Hide / Show HUD UI |

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for details.
