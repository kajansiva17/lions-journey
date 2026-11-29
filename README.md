# Lion's Journey – A 3D Village Exploration Adventure

Lion's Journey is a warm, browser-based third-person adventure about a guardian lion protecting a peaceful low-poly village. Explore landmarks, collect magic crystals, and awaken the ancient guardian tree. The game is entirely client-side and deploys as a single page on GitHub Pages.

> “Lion’s Journey is a browser-based third-person 3D exploration game developed with React, Three.js, and React Three Fiber. It features a procedurally animated lion, an interactive low-poly village, collectibles, missions, collision detection, responsive controls, and locally persisted progress.”

## Features

- Original lion assembled from procedural low-poly geometry with idle, walk, run, jump, and roar animation
- Smooth orbiting third-person camera with drag, touch, zoom limits, and reset
- Detailed village with houses, paths, trees, farm, pond, river, bridge, well, windmill, flowers, butterflies, hills, and an ancient tree
- Custom lightweight obstacle and circular world-boundary collision
- Desktop and responsive touch controls
- Three quality levels, reduced motion, optional synthesized audio, pause, and accessible menus
- Versioned, validated localStorage saves and persistent statistics
- No backend, external models, textures, or paid assets

## Missions

1. **Guardian Crystals** — collect 10 unique glowing crystals.
2. **Village Explorer** — discover the village well, Sunrise Windmill, and Willow Bridge.
3. **Guardian's Roar** — stand beneath the ancient tree and roar.

## Controls

| Action | Desktop |
|---|---|
| Move | W/S or Up/Down |
| Turn | A/D or Left/Right |
| Run | Shift |
| Jump | Space |
| Roar | R |
| Pause | Escape |
| Orbit / zoom | Mouse drag / wheel |

On touch devices, use the virtual joystick to move and turn, drag the 3D view to orbit, and use the Jump, Roar, and Pause buttons. Landscape orientation is recommended on narrow phones.

## Technology

React 19, Vite 7, JavaScript, Three.js, React Three Fiber, Drei, CSS, Vitest, localStorage, and gh-pages.

## Project structure

`src/components/game` contains the canvas, lion, camera, terrain, and world runtime. `src/components/environment` contains reusable village geometry. `src/components/ui` contains menus, HUD, mobile controls, and fallbacks. Mission/world data lives in `src/data`; collisions, constants, math, and save validation live in `src/utils`. Unit tests are in `test`.

## Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Other commands:

```bash
npm test
npm run build
npm run preview
```

## GitHub Pages deployment

The Vite base is already `/lions-journey/` and `gh-pages` publishes `dist`:

```bash
git init
git add .
git commit -m "Build Lion's Journey"
git branch -M main
git remote add origin https://github.com/USERNAME/lions-journey.git
git push -u origin main
npm run deploy
```

In GitHub repository settings, set Pages to deploy from the `gh-pages` branch. The expected URL is `https://USERNAME.github.io/lions-journey/`. Replace `USERNAME` with the account owner. **Live demo:** add the deployed URL here.

## Saves and performance

Progress is stored under a versioned browser localStorage key. Invalid JSON, missing fields, unsupported versions, unavailable storage, and unavailable audio all fail safely. Important actions save immediately; movement and play-time statistics are batched. Quality presets adjust shadows, decorations, pixel ratio, and antialiasing. Repeated scenery uses shared primitive types and the animation loop uses refs rather than per-frame React state.

## Browser requirements

A current desktop or mobile version of Chrome, Edge, Firefox, or Safari with WebGL and JavaScript enabled. Hardware acceleration is recommended. Keyboard focus and visible focus outlines are supported throughout the UI.

## Assets and licenses

All 3D geometry, interface art, the SVG favicon, and procedural Web Audio effects are original project code and may be used under the repository license. No downloaded 3D, image, or audio assets are included. The optional Nunito and Rye fonts are loaded from Google Fonts and distributed under the SIL Open Font License.

## Known limitations

- Terrain is intentionally flat and uses lightweight circle collision rather than a physics engine.
- Audio is synthesized and intentionally minimal; browsers require the first user interaction before audio is available.
- Very old phones without WebGL are not supported.

## Future improvements

Additional village stories, gamepad support, more ambient wildlife, an offline font bundle, and optional installable-PWA support would fit naturally.

## Screenshots

Add menu, village exploration, and completion screenshots after deploying or running the game locally.
