import './styles/tokens.css';
import './styles/stage.css';
import './styles/controls.css';
import './styles/modals.css';

import type { AppState, CardConfig, LocaleChoice, SceneId, TreeStyle } from './types';
import { TREES } from './data/trees';
import { resolveLocale, t } from './data/i18n';
import { createIcon } from './engine/icons';
import { ScenePainter } from './engine/scenePainter';
import { TreeRenderer } from './engine/treeRenderer';
import { WeatherEngine } from './engine/weatherEngine';
import { FireworksEngine } from './engine/fireworksEngine';
import { AudioEngine } from './engine/audioEngine';
import { HandTracker } from './engine/handTracker';
import { SpringFestivalController } from './engine/springFestival';
import { StageUI } from './ui/stageUI';
import { ControlsUI } from './ui/controlsUI';
import { ModalsUI } from './ui/modalsUI';

const STORAGE_LANG = 'noel.language';
const STORAGE_CARD = 'noel.card.v1';

const DEFAULT_CARD: CardConfig = {
  scene: 1,
  tree: 'classic',
  to: '',
  from: '',
  wish: '',
  photos: [],
};

function encodeCardHash(card: CardConfig): string {
  const payload = JSON.stringify({
    s: card.scene,
    t: card.tree,
    to: card.to,
    f: card.from,
    w: card.wish,
  });
  const bytes = new TextEncoder().encode(payload);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeCardHash(): Partial<CardConfig> | null {
  try {
    const hash = window.location.hash;
    if (!hash.startsWith('#card=')) return null;
    const raw = hash.slice(6).replace(/-/g, '+').replace(/_/g, '/');
    const pad = raw.length % 4 ? '='.repeat(4 - (raw.length % 4)) : '';
    const bin = atob(raw + pad);
    const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
    const parsed = JSON.parse(new TextDecoder().decode(bytes)) as {
      s?: number;
      t?: string;
      to?: string;
      f?: string;
      w?: string;
    };
    const validScene = [1, 2, 3, 4, 5, 6, 7, 8].includes(parsed.s ?? 0) ? (parsed.s as SceneId) : undefined;
    const validTree = TREES.some((tr) => tr.id === parsed.t) ? (parsed.t as TreeStyle) : undefined;
    return {
      scene: validScene,
      tree: validTree,
      to: typeof parsed.to === 'string' ? parsed.to.slice(0, 40) : '',
      from: typeof parsed.f === 'string' ? parsed.f.slice(0, 40) : '',
      wish: typeof parsed.w === 'string' ? parsed.w.slice(0, 60) : '',
    };
  } catch {
    return null;
  }
}

function loadInitialCard(): CardConfig {
  let base: CardConfig = { ...DEFAULT_CARD, photos: [] };
  try {
    const saved = localStorage.getItem(STORAGE_CARD);
    if (saved) {
      const p = JSON.parse(saved) as Partial<CardConfig>;
      base = {
        scene: ([1, 2, 3, 4, 5, 6, 7, 8].includes(p.scene ?? 0) ? p.scene : 1) as SceneId,
        tree: TREES.some((tr) => tr.id === p.tree) ? (p.tree as TreeStyle) : 'classic',
        to: typeof p.to === 'string' ? p.to : '',
        from: typeof p.from === 'string' ? p.from : '',
        wish: typeof p.wish === 'string' ? p.wish : '',
        photos: Array.isArray(p.photos) ? p.photos.slice(0, 3) : [],
      };
    }
  } catch {
    // ignore corrupted local storage
  }
  const fromHash = decodeCardHash();
  if (fromHash) {
    base = {
      ...base,
      scene: fromHash.scene ?? base.scene,
      tree: fromHash.tree ?? base.tree,
      to: fromHash.to ?? base.to,
      from: fromHash.from ?? base.from,
      wish: fromHash.wish ?? base.wish,
    };
  }
  return base;
}

function buildAppShell(root: HTMLElement): void {
  root.innerHTML = `
    <div id="stage">
      <div id="landscape">
        <canvas id="scene-canvas" aria-hidden="true"></canvas>
      </div>
      <canvas id="drift" aria-hidden="true"></canvas>
      <canvas id="fireworks-canvas" aria-hidden="true"></canvas>
      <div id="far-gifts" class="sky-gifts"></div>

      <div id="tree-wrap" role="region" aria-label="Interactive Christmas Tree">
        <canvas id="tree-canvas"></canvas>
      </div>

      <div id="near-gifts" class="sky-gifts"></div>
      <div id="gifts"></div>
      <canvas id="weather" aria-hidden="true"></canvas>
      <div id="memories"></div>

      <section id="letter" aria-live="polite">
        <div id="hero-title"></div>
        <div class="wish-divider">
          <span class="rule"></span>
          <span class="diamond"></span>
          <p id="wish-copy"></p>
          <span class="diamond"></span>
          <span class="rule right"></span>
        </div>
        <div id="card-salutation"></div>
        <div id="card-actions">
          <button id="create" type="button" class="ruby"></button>
          <button id="play" type="button" class="glass"></button>
        </div>
      </section>

      <div id="card-actions-dock">
        <button id="create-dock" type="button" class="ruby"></button>
        <button id="play-dock" type="button" class="glass"></button>
      </div>

      <p id="hint"></p>

      <header>
        <nav class="controls capsules" aria-label="Scene controls">
          <button id="hand-toggle" type="button" class="glass"></button>
          <button id="music" type="button" class="glass" aria-pressed="false">
            <span class="equalizer" aria-hidden="true"><span></span><span></span><span></span><span></span></span>
            <span class="lbl"></span>
          </button>
          <button id="snow" type="button" class="glass" aria-pressed="true"></button>
          <button id="fireworks" type="button" class="glass" aria-pressed="false"></button>
          <button id="text-toggle" type="button" class="glass" aria-pressed="true"></button>
          <button id="festival" type="button" class="glass"></button>
          <button id="full" type="button" class="glass"></button>
        </nav>

        <div class="meta-bar">
          <a id="author" class="glass" href="https://github.com/abcbilibilibilibili-afk/Chirmas" target="_blank" rel="noopener noreferrer"></a>
          <div class="glass lang-pill">
            <span class="lang-icon" aria-hidden="true"></span>
            <select id="locale" aria-label="Language"></select>
          </div>
        </div>
      </header>

      <aside id="appearance" aria-label="Appearance selector">
        <div id="categories">
          <button id="scene-tab" type="button" aria-pressed="true"></button>
          <button id="tree-tab" type="button" aria-pressed="false"></button>
        </div>
        <div id="swatch-strip" role="listbox"></div>
      </aside>

      <button id="exit-immersive" type="button" class="glass"></button>

      <!-- Live webcam corner pill & star cursor for Hand Gestures -->
      <div id="hand-live">
        <video id="hand-video" playsinline muted></video>
        <button id="stop-camera" type="button" class="glass"><span>Stop camera</span></button>
      </div>
      <div id="hand-star" aria-hidden="true"></div>
    </div>

    <!-- Gift Surprise Modal -->
    <div id="surprise" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="surprise-name">
      <div class="modal-card">
        <div class="surprise-stage">
          <div class="surprise-rays"></div>
          <div class="surprise-box-wrap">
            <canvas id="surprise-toy"></canvas>
            <div class="open-box-lid"></div>
            <div class="open-box-base"></div>
          </div>
        </div>
        <h2 id="surprise-name"></h2>
        <button id="surprise-close" type="button" class="glass" data-close><span>Close gift</span></button>
      </div>
    </div>

    <!-- QR Share / Create Modal -->
    <div id="create-modal" class="modal-backdrop" role="dialog" aria-modal="true">
      <div class="modal-card">
        <div class="modal-header">
          <h2>Create a card</h2>
          <button type="button" class="icon-close" data-close aria-label="Close"></button>
        </div>
        <div class="qr-wrap">
          <p id="create-prompt" class="modal-desc"></p>
          <div class="qr-frame">
            <canvas id="qr-canvas"></canvas>
          </div>
          <p id="create-waiting" class="modal-desc"></p>
          <div class="modal-btn-row">
            <button id="open-editor" type="button" class="ruby"><span>Edit on this device</span></button>
            <button id="copy-link-btn" type="button" class="glass"><span>Copy link</span></button>
          </div>
          <p id="create-note" class="modal-note"></p>
        </div>
      </div>
    </div>

    <!-- Card Customizer Editor Modal -->
    <div id="editor-modal" class="modal-backdrop" role="dialog" aria-modal="true">
      <div class="modal-card">
        <div class="modal-header">
          <h2>Customize your card</h2>
          <button type="button" class="icon-close" data-close aria-label="Close"></button>
        </div>
        <div class="field-group">
          <div class="field-label"><span id="lbl-scene">Scene</span></div>
          <div id="ed-scenes" class="editor-grid-4"></div>
        </div>
        <div class="field-group">
          <div class="field-label"><span id="lbl-tree">Tree</span></div>
          <div id="ed-trees" class="editor-grid-7"></div>
        </div>
        <div class="field-row-2 field-group">
          <div>
            <label class="field-label" for="ed-to"><span id="lbl-to">To</span></label>
            <input id="ed-to" class="text-input" type="text" maxlength="40" />
          </div>
          <div>
            <label class="field-label" for="ed-from"><span id="lbl-from">From</span></label>
            <input id="ed-from" class="text-input" type="text" maxlength="40" />
          </div>
        </div>
        <div class="field-group">
          <label class="field-label" for="ed-wish">
            <span id="lbl-wish">Christmas wishes</span>
            <span id="ed-count">0 / 60</span>
          </label>
          <textarea id="ed-wish" class="text-area" maxlength="60"></textarea>
        </div>
        <div class="field-group">
          <div class="field-label">
            <span id="lbl-photos">Photos</span>
            <span id="ed-photo-count">0 / 3</span>
          </div>
          <input id="ed-photo-input" type="file" accept="image/*" multiple class="sr-only" />
          <div id="ed-photo-slots" class="photo-slots"></div>
        </div>
        <p id="ed-privacy" class="modal-note" style="margin-bottom: 14px;"></p>
        <div class="modal-btn-row">
          <button id="ed-back-qr" type="button" class="glass"><span>Show QR</span></button>
          <button id="ed-preview-btn" type="button" class="glass"><span>Preview</span></button>
          <button id="ed-send-btn" type="button" class="ruby"><span>Send card</span></button>
        </div>
      </div>
    </div>

    <!-- Hanging Photo Lightbox -->
    <div id="photo-lightbox" class="modal-backdrop" role="dialog" aria-modal="true">
      <img src="" alt="Tree memory photo" />
    </div>

    <!-- Hand Gesture Guide Modal -->
    <div id="hand-guide" class="modal-backdrop" role="dialog" aria-modal="true">
      <div class="modal-card">
        <div class="modal-header">
          <h2>Hand gestures</h2>
          <button type="button" class="icon-close" data-close aria-label="Close"></button>
        </div>
        <div class="gesture-list">
          <div class="gesture-item"><div class="gesture-icon" data-ico="sparkles"></div><div><strong id="hg1-t"></strong><span id="hg1-d"></span></div></div>
          <div class="gesture-item"><div class="gesture-icon" data-ico="rotateCw"></div><div><strong id="hg2-t"></strong><span id="hg2-d"></span></div></div>
          <div class="gesture-item"><div class="gesture-icon" data-ico="hand"></div><div><strong id="hg3-t"></strong><span id="hg3-d"></span></div></div>
          <div class="gesture-item"><div class="gesture-icon" data-ico="gift"></div><div><strong id="hg4-t"></strong><span id="hg4-d"></span></div></div>
          <div class="gesture-item"><div class="gesture-icon" data-ico="partyPopper"></div><div><strong id="hg5-t"></strong><span id="hg5-d"></span></div></div>
        </div>
        <p id="hand-privacy" class="modal-note" style="text-align:center; margin-bottom:14px;"></p>
        <div class="modal-btn-row">
          <button id="start-camera" type="button" class="ruby"><span>Start camera</span></button>
        </div>
      </div>
    </div>

    <!-- Full-Screen Lunar New Year Modal -->
    <div id="spring" role="dialog" aria-modal="true" aria-label="Lunar New Year Countdown">
      <canvas class="spring-bg"></canvas>
      <div class="spring-vignette"></div>
      <canvas id="spring-sky"></canvas>
      <div class="spring-snow"></div>

      <div class="spring-topbar">
        <button id="spring-close" type="button" class="glass"><span>Close</span></button>
        <div class="spring-actions">
          <button id="spring-sound" type="button" class="glass" aria-pressed="true"><span>Sound</span></button>
          <button id="spring-music" type="button" class="glass" aria-pressed="false"><span>Music</span></button>
          <button id="spring-expand" type="button" class="glass"><span>Expand</span></button>
          <button id="spring-preview" type="button" class="ruby" style="height:36px;padding:0 18px;font-size:0.84rem;"><span>Preview</span></button>
        </div>
      </div>

      <button type="button" class="firecracker-str left" aria-label="Ignite firecrackers">
        <div class="fc-medallion">福</div>
        <div class="fc-chain"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
      </button>
      <button type="button" class="firecracker-str right" aria-label="Ignite firecrackers">
        <div class="fc-medallion">福</div>
        <div class="fc-chain"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
      </button>

      <div class="spring-center">
        <svg class="spring-emblem" viewBox="0 0 120 120" aria-hidden="true">
          <defs>
            <linearGradient id="ramGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#fff4c4"/>
              <stop offset="55%" stop-color="#f7c45e"/>
              <stop offset="100%" stop-color="#b87118"/>
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="52" fill="rgba(165, 18, 28, 0.35)" stroke="url(#ramGold)" stroke-width="2.5"/>
          <circle cx="60" cy="60" r="44" fill="none" stroke="rgba(255,220,145,0.45)" stroke-width="1"/>
          <path d="M36 52 C24 38, 36 22, 50 34 C44 40, 42 46, 46 52 M84 52 C96 38, 84 22, 70 34 C76 40, 78 46, 74 52" fill="none" stroke="url(#ramGold)" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M44 50 C44 40, 76 40, 76 50 C78 68, 70 84, 60 88 C50 84, 42 68, 44 50 Z" fill="url(#ramGold)"/>
          <circle cx="52" cy="58" r="2.8" fill="#6b1018"/>
          <circle cx="68" cy="58" r="2.8" fill="#6b1018"/>
          <path d="M55 72 Q60 77 65 72" fill="none" stroke="#6b1018" stroke-width="2.4" stroke-linecap="round"/>
        </svg>
        <div class="spring-year-label">Year of the Sheep · 2027.02.06</div>

        <div id="spring-countdown-box">
          <canvas id="spring-countdown-canvas"></canvas>
          <div class="spring-units">
            <span>Days</span><span>Hours</span><span>Minutes</span><span>Seconds</span>
          </div>
        </div>

        <div id="spring-celebrate-copy">
          <h2>Happy Lunar New Year</h2>
          <p></p>
        </div>
      </div>

      <p class="spring-tip"></p>
      <div class="envelope-tray">
        <button type="button" class="red-env" aria-label="Open red envelope">福</button>
        <button type="button" class="red-env" aria-label="Open red envelope">吉</button>
        <button type="button" class="red-env" aria-label="Open red envelope">安</button>
        <button type="button" class="red-env" aria-label="Open red envelope">喜</button>
      </div>
    </div>

    <div id="toast" role="status" aria-live="polite"></div>
  `;

  // Populate Lucide-style icons
  const addIco = (sel: string, icon: Parameters<typeof createIcon>[0], label?: string, prepend = true) => {
    const el = root.querySelector(sel);
    if (!el) return;
    if (prepend) el.prepend(createIcon(icon));
    else el.append(createIcon(icon));
    if (label !== undefined) {
      const span = document.createElement('span');
      span.textContent = label;
      el.append(span);
    }
  };

  addIco('#hand-toggle', 'hand', '');
  addIco('#snow', 'snowflake', '');
  addIco('#fireworks', 'sparkles', '');
  addIco('#text-toggle', 'type', '');
  addIco('#festival', 'partyPopper', '');
  addIco('#full', 'maximize', '');
  addIco('#create', 'qrCode', '');
  addIco('#play', 'play', '');
  addIco('#create-dock', 'qrCode', '');
  addIco('#play-dock', 'play', '');
  root.querySelector('#create-dock')?.addEventListener('click', () => (root.querySelector('#create') as HTMLElement)?.click());
  root.querySelector('#play-dock')?.addEventListener('click', () => (root.querySelector('#play') as HTMLElement)?.click());
  addIco('#exit-immersive', 'minimize', '');
  addIco('#scene-tab', 'image', '');
  addIco('#tree-tab', 'treePine', '');
  addIco('#author', 'user', 'Creator');
  root.querySelector('#author')?.append(createIcon('arrowUpRight', 13));
  root.querySelector('.lang-icon')?.append(createIcon('languages', 17));
  root.querySelectorAll('.icon-close').forEach((btn) => btn.append(createIcon('x', 16)));
  root.querySelectorAll('[data-ico]').forEach((el) => {
    el.append(createIcon(el.getAttribute('data-ico') as Parameters<typeof createIcon>[0], 18));
  });
  addIco('#spring-close', 'x');
  addIco('#spring-sound', 'volume2');
  addIco('#spring-music', 'music');
  addIco('#spring-expand', 'maximize');
  addIco('#spring-preview', 'flame');
}

function bootstrap(): void {
  const root = document.querySelector('#app') as HTMLElement;
  buildAppShell(root);

  const savedLang = (localStorage.getItem(STORAGE_LANG) as LocaleChoice | null) ?? 'auto';
  const card = loadInitialCard();

  const state: AppState = {
    localeChoice: savedLang,
    locale: resolveLocale(savedLang),
    scene: card.scene,
    tree: card.tree,
    musicPlaying: false,
    snowVisible: true,
    fireworksVisible: false,
    textHidden: false,
    immersive: false,
    card,
    treeLitCount: 0,
    activeTab: 'scene',
  };

  const scenePainter = new ScenePainter(root.querySelector('#scene-canvas') as HTMLCanvasElement);
  const treeRenderer = new TreeRenderer(root.querySelector('#tree-canvas') as HTMLCanvasElement);
  const weather = new WeatherEngine(
    root.querySelector('#drift') as HTMLCanvasElement,
    root.querySelector('#weather') as HTMLCanvasElement,
  );
  const audio = new AudioEngine();
  const fireworks = new FireworksEngine(
    root.querySelector('#fireworks-canvas') as HTMLCanvasElement,
    false,
    () => audio.playFireworkPop(),
  );

  // Pre-render crisp tree thumbnails once for bottom switcher & card editor
  const treeThumbs = {} as Record<TreeStyle, string>;
  for (const tr of TREES) {
    treeThumbs[tr.id] = treeRenderer.renderThumb(tr.id);
  }

  let autoMusicAttempted = false;
  const ensureFirstInteractionMusic = () => {
    if (autoMusicAttempted) return;
    autoMusicAttempted = true;
    if (!audio.isPlaying()) {
      audio.start();
      state.musicPlaying = true;
      controlsUI.sync(state);
    }
  };

  const getShareUrl = (c: CardConfig): string => {
    const base = window.location.href.split('#')[0];
    return `${base}#card=${encodeCardHash(c)}`;
  };

  const modalsUI = new ModalsUI(root, state.card, treeThumbs, {
    onApplyCard: (updated, closeModal) => {
      state.card = updated;
      state.scene = updated.scene;
      state.tree = updated.tree;
      try {
        localStorage.setItem(STORAGE_CARD, JSON.stringify(updated));
      } catch {
        // storage quota may be tight with large photos
      }
      window.history.replaceState(null, '', `#card=${encodeCardHash(updated)}`);
      stageUI.syncScene(state.scene);
      treeRenderer.setStyle(state.tree);
      stageUI.syncTree(state.tree);
      syncAll();
      if (closeModal) modalsUI.closeAll();
    },
    onGetShareUrl: getShareUrl,
    onStartCamera: async () => {
      await handTracker.start();
    },
  });

  const spring = new SpringFestivalController(
    root.querySelector('#spring') as HTMLElement,
    audio,
    (msg) => modalsUI.showToast(msg),
  );

  const stageUI = new StageUI(
    root.querySelector('#stage') as HTMLElement,
    scenePainter,
    (toyIndex) => {
      ensureFirstInteractionMusic();
      audio.playUnwrap();
      modalsUI.openSurprise(toyIndex);
    },
    (src) => modalsUI.openPhotoLightbox(src),
  );

  const handTracker = new HandTracker(
    root.querySelector('#hand-video') as HTMLVideoElement,
    root.querySelector('#hand-star') as HTMLElement,
    root.querySelector('#hand-live') as HTMLElement,
    {
      onMove: () => undefined,
      onSpin: (delta) => treeRenderer.addSpin(delta * 0.08),
      onWave: () => {
        treeRenderer.triggerLightUp();
        audio.playChime();
      },
      onBurst: (nx, ny) => {
        weather.scatterSparks(nx * window.innerWidth, ny * window.innerHeight, 95);
        audio.playPop();
      },
      onDwellOpen: (nx, ny) => {
        const px = nx * window.innerWidth;
        const py = ny * window.innerHeight;
        const el = document.elementFromPoint(px, py)?.closest<HTMLButtonElement>('.gift-btn, .air-gift');
        if (el) el.click();
      },
      onStatus: (status) => {
        const c = t(state.locale);
        if (status === 'unavailable') modalsUI.showToast(c.cameraUnavailable);
        else if (status === 'denied') modalsUI.showToast(c.cameraDenied);
        else if (status === 'active') modalsUI.showToast(c.cameraActive);
      },
    },
  );
  root.querySelector('#stop-camera')?.addEventListener('click', () => handTracker.stop());

  const toggleFullscreen = async () => {
    if (!document.fullscreenElement) {
      state.immersive = true;
      try {
        await document.documentElement.requestFullscreen();
      } catch {
        // stay in CSS immersive mode if fullscreen API is blocked
      }
    } else {
      state.immersive = false;
      try {
        await document.exitFullscreen();
      } catch {
        // ignore
      }
    }
    syncAll();
  };

  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && state.immersive) {
      state.immersive = false;
      syncAll();
    }
  });

  const controlsUI = new ControlsUI(root, treeThumbs, {
    onHandClick: () => {
      ensureFirstInteractionMusic();
      modalsUI.openHandGuide();
    },
    onMusicToggle: () => {
      autoMusicAttempted = true;
      state.musicPlaying = audio.toggle();
      syncAll();
    },
    onSnowToggle: () => {
      ensureFirstInteractionMusic();
      state.snowVisible = !state.snowVisible;
      weather.setEnabled(state.snowVisible);
      syncAll();
    },
    onFireworksToggle: () => {
      ensureFirstInteractionMusic();
      state.fireworksVisible = !state.fireworksVisible;
      fireworks.setEnabled(state.fireworksVisible);
      if (!state.fireworksVisible) fireworks.clear();
      syncAll();
    },
    onTextToggle: () => {
      ensureFirstInteractionMusic();
      state.textHidden = !state.textHidden;
      syncAll();
    },
    onFestivalClick: () => {
      ensureFirstInteractionMusic();
      spring.show();
    },
    onFullscreenToggle: () => {
      ensureFirstInteractionMusic();
      void toggleFullscreen();
    },
    onCreateClick: () => {
      ensureFirstInteractionMusic();
      void modalsUI.openCreate(state.card);
    },
    onLocaleChange: (choice) => {
      state.localeChoice = choice;
      state.locale = resolveLocale(choice);
      localStorage.setItem(STORAGE_LANG, choice);
      syncAll();
    },
    onSceneSelect: (id) => {
      ensureFirstInteractionMusic();
      state.scene = id;
      state.card.scene = id;
      stageUI.syncScene(id);
      syncAll();
    },
    onTreeSelect: (style) => {
      ensureFirstInteractionMusic();
      state.tree = style;
      state.card.tree = style;
      treeRenderer.setStyle(style);
      stageUI.syncTree(style);
      syncAll();
    },
    onTabChange: (tab) => {
      state.activeTab = tab;
      syncAll();
    },
    onSpinBy: (delta) => treeRenderer.addSpin(delta * 0.25),
    onLightTree: () => {
      treeRenderer.triggerLightUp();
      audio.playChime();
    },
    onEscape: () => {
      if (spring.isOpen()) {
        spring.hide();
      } else if (modalsUI.hasOpenModal()) {
        modalsUI.closeAll();
      } else if (state.immersive) {
        state.immersive = false;
        if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
        syncAll();
      }
    },
  });

  // Wire Lunar New Year topbar controls
  root.querySelector('#spring-close')?.addEventListener('click', () => spring.hide());
  root.querySelector('#spring-sound')?.addEventListener('click', (e) => {
    const on = spring.toggleSound();
    (e.currentTarget as HTMLElement).setAttribute('aria-pressed', String(on));
  });
  root.querySelector('#spring-music')?.addEventListener('click', (e) => {
    state.musicPlaying = audio.toggle();
    (e.currentTarget as HTMLElement).setAttribute('aria-pressed', String(state.musicPlaying));
    controlsUI.sync(state);
  });
  root.querySelector('#spring-expand')?.addEventListener('click', () => void toggleFullscreen());
  root.querySelector('#spring-preview')?.addEventListener('click', () => spring.togglePreview());

  // Tree drag-to-spin & tap treetop to light up
  const treeWrap = root.querySelector('#tree-wrap') as HTMLElement;
  let dragging = false;
  let lastX = 0;
  let movedDist = 0;
  treeWrap.addEventListener('pointerdown', (e) => {
    dragging = true;
    lastX = e.clientX;
    movedDist = 0;
    treeWrap.classList.add('dragging');
    treeWrap.setPointerCapture(e.pointerId);
  });
  treeWrap.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    movedDist += Math.abs(dx);
    treeRenderer.setRotationDelta(dx * 0.0085);
  });
  treeWrap.addEventListener('pointerup', (e) => {
    if (!dragging) return;
    dragging = false;
    treeWrap.classList.remove('dragging');
    if (movedDist < 8) {
      ensureFirstInteractionMusic();
      const rect = treeWrap.getBoundingClientRect();
      const relY = (e.clientY - rect.top) / rect.height;
      if (relY < 0.45) {
        treeRenderer.triggerLightUp();
        audio.playChime();
      }
    }
  });
  treeWrap.addEventListener('pointercancel', () => {
    dragging = false;
    treeWrap.classList.remove('dragging');
  });

  // Unified stage click handler for popping floating candies & sky fireworks
  const stageEl = root.querySelector('#stage') as HTMLElement;
  stageEl.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a, select, input, textarea, #appearance, header, .modal-backdrop, #card-actions')) {
      return;
    }
    ensureFirstInteractionMusic();
    if (weather.hitTestAndPopCandy(e.clientX, e.clientY)) {
      audio.playPop();
      return;
    }
    if (state.fireworksVisible) {
      fireworks.launchAt(e.clientX, e.clientY);
    }
  });

  const syncAll = () => {
    stageUI.sync(state);
    controlsUI.sync(state);
    modalsUI.setLocale(state.locale);
    spring.setLocale(state.locale);
  };

  stageUI.syncScene(state.scene);
  treeRenderer.setStyle(state.tree);
  stageUI.syncTree(state.tree);
  syncAll();

  const onResize = () => {
    scenePainter.resize();
    treeRenderer.resize();
    weather.resize();
    fireworks.resize();
    spring.resize();
  };
  window.addEventListener('resize', onResize);

  // Unified animation loop paused automatically when tab is hidden
  let lastTs = performance.now();
  const frame = (now: number) => {
    const dt = Math.min(48, Math.max(8, now - lastTs));
    lastTs = now;
    if (!document.hidden) {
      const sec = now * 0.001;
      if (spring.isOpen()) {
        spring.update(dt, now);
      } else {
        scenePainter.render(sec);
        treeRenderer.update(dt, sec);
        fireworks.update(dt, now);
        weather.update(dt, sec);
      }
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

bootstrap();
