# Noël · Interactive Christmas Card (`Chirmas`)

A faithful, standalone replication of the **Noël** interactive Christmas greeting card website (`https://joy.yayalu.top/`), built with **Vite + TypeScript + Vanilla CSS + Canvas 2D + Web Audio API**.

## Features

- **8 Winter Scenes**
  - High-resolution generated oil-painting scenes (`Snowfall`, `Fireside`, `Aurora`) stored locally as optimized WebP files under `public/scenes/` (with inlined thumbnails via `src/assets/scenes/`).
  - Live animated painterly Canvas 2D scenes (`Night train` drifting steam, `Lighthouse` sweeping light beam, `Candyland` chimney smoke, `Carousel` rotating horses & twinkling bulbs, `Snow Castle`).
- **7 Interactive 3D-Projected Tree Styles**
  - Volumetric evergreen needle trees: `Classic`, `Frost`, `Velvet` (with plush teddy mascot), and `Gingerbread` (with standing gingerbread man mascot).
  - Luminous particle & spiral light-ribbon trees: `Moonlight`, `Polaris`, and `Rose star` (`nebula`).
  - Drag horizontally (or use `ArrowLeft` / `ArrowRight`) to spin with inertial momentum; tap the treetop (or press `Enter`) to launch a golden bottom-to-top illumination wave and topper stardust burst.
- **Gifts, Snow & Poppable Candies**
  - 14 themed ground gift boxes + 10 floating sky gifts opening an animated `#surprise` unwrap dialog with 24 unique illustrated collectible toys.
  - Multi-layer falling snow, ambient bokeh stars, and floating candies that burst into colorful confetti on click.
- **Interactive Fireworks Engine**
  - Custom Canvas 2D additive-blending engine with crisp velocity spark trails and 10 burst geometries (`chrysanthemum`, `willow`, `double`, `strobe`, `palm`, `plum`, `heart`, `saturn`, `pinwheel`, `bouquet`). Click anywhere in the sky while fireworks are enabled to launch a shell there.
- **Synthesized Holiday Music & SFX**
  - Pure Web Audio polyphonic music-box synthesizer playing 5 public-domain Christmas classics (*We Wish You a Merry Christmas*, *Silent Night*, *Jingle Bells*, *Deck the Halls*, *O Christmas Tree*), a pentatonic Lunar New Year melody, and procedural chimes, pops, fireworks, firecrackers, and gong SFX.
- **Custom Card Creator & QR Sharing**
  - Edit `Scene`, `Tree`, `To`, `From`, `Christmas wishes` (60-char limit), and upload up to 3 photos compressed locally onto hanging Polaroid tree ornaments (`#memories`).
  - Generates a scannable QR code (`qrcode`) and encodes card settings directly into the `#card=...` URL hash (no backend or cloud account required).
- **7-Language i18n**
  - Live switching across Browser language (`auto`), `English`, `简体中文`, `日本語`, `한국어`, `Español`, `Français`, and `Português` (persisted in `localStorage`).
- **On-Device Hand Gestures Mode**
  - Optional webcam motion-tracking mode (`getUserMedia`, 100% local in memory — zero video saved or uploaded) with gesture guide modal.
- **Lunar New Year (`Festivals`) Countdown & Celebration**
  - Full-screen snowy lantern-street backdrop, shimmering gold glitter-particle countdown digits (`2027.02.06` / Year of the Sheep), clickable hanging `福` firecrackers, red envelope fortune blessings, and `Preview` celebration mode with heart fireworks.
- **Immersive / Hide-Text Modes & Responsive Layout**
  - `Hide text` centers the tree and docks the CTA buttons above the bottom switcher; `Full screen` / `Play full screen` hides HUD controls.

## Tech Stack

- **Bundler / Dev**: Vite 6
- **Language**: TypeScript 5 (strict ES2022)
- **Styling**: Vanilla CSS (`src/styles/tokens.css`, `stage.css`, `controls.css`, `modals.css`)
- **Graphics**: HTML5 Canvas 2D + SVG calligraphic hero title
- **Audio**: Web Audio API
- **QR Code**: `qrcode`

## Local Development

```bash
npm install
npm run dev
```

## Type Check & Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

Output is emitted to `dist/` with `base: './'` so it can be deployed directly to any static host (including GitHub Pages).
