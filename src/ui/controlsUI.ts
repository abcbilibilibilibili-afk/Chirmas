import type { AppState, LocaleChoice, SceneId, TreeStyle } from '../types';
import { SCENES } from '../data/scenes';
import { TREES } from '../data/trees';
import { LOCALE_OPTIONS, t } from '../data/i18n';
import { renderSceneThumb } from '../engine/scenePainter';

export interface ControlsCallbacks {
  onHandClick: () => void;
  onMusicToggle: () => void;
  onSnowToggle: () => void;
  onFireworksToggle: () => void;
  onTextToggle: () => void;
  onFestivalClick: () => void;
  onFullscreenToggle: () => void;
  onCreateClick: () => void;
  onLocaleChange: (choice: LocaleChoice) => void;
  onSceneSelect: (id: SceneId) => void;
  onTreeSelect: (style: TreeStyle) => void;
  onTabChange: (tab: 'scene' | 'tree') => void;
  onSpinBy: (deltaRad: number) => void;
  onLightTree: () => void;
  onEscape: () => void;
}

export class ControlsUI {
  private root: HTMLElement;
  private cb: ControlsCallbacks;
  private treeThumbs: Record<TreeStyle, string>;
  private localeSelect: HTMLSelectElement;
  private swatchStrip: HTMLElement;

  constructor(root: HTMLElement, treeThumbs: Record<TreeStyle, string>, cb: ControlsCallbacks) {
    this.root = root;
    this.treeThumbs = treeThumbs;
    this.cb = cb;
    this.localeSelect = root.querySelector('#locale') as HTMLSelectElement;
    this.swatchStrip = root.querySelector('#swatch-strip') as HTMLElement;

    this.populateLocales();
    this.wireEvents();
  }

  private populateLocales(): void {
    this.localeSelect.innerHTML = '';
    for (const opt of LOCALE_OPTIONS) {
      const o = document.createElement('option');
      o.value = opt.value;
      o.textContent = opt.label;
      this.localeSelect.appendChild(o);
    }
  }

  private wireEvents(): void {
    this.root.querySelector('#hand-toggle')?.addEventListener('click', () => this.cb.onHandClick());
    this.root.querySelector('#music')?.addEventListener('click', () => this.cb.onMusicToggle());
    this.root.querySelector('#snow')?.addEventListener('click', () => this.cb.onSnowToggle());
    this.root.querySelector('#fireworks')?.addEventListener('click', () => this.cb.onFireworksToggle());
    this.root.querySelector('#text-toggle')?.addEventListener('click', () => this.cb.onTextToggle());
    this.root.querySelector('#festival')?.addEventListener('click', () => this.cb.onFestivalClick());
    this.root.querySelector('#full')?.addEventListener('click', () => this.cb.onFullscreenToggle());
    this.root.querySelector('#play')?.addEventListener('click', () => this.cb.onFullscreenToggle());
    this.root.querySelector('#exit-immersive')?.addEventListener('click', () => this.cb.onFullscreenToggle());
    this.root.querySelector('#create')?.addEventListener('click', () => this.cb.onCreateClick());

    this.localeSelect.addEventListener('change', () => {
      this.cb.onLocaleChange(this.localeSelect.value as LocaleChoice);
    });

    this.root.querySelector('#scene-tab')?.addEventListener('click', () => this.cb.onTabChange('scene'));
    this.root.querySelector('#tree-tab')?.addEventListener('click', () => this.cb.onTabChange('tree'));

    window.addEventListener('keydown', (e) => {
      const tag = (document.activeElement?.tagName ?? '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') {
        if (e.key === 'Escape') this.cb.onEscape();
        return;
      }
      if (e.key === 'ArrowLeft') this.cb.onSpinBy(-0.22);
      else if (e.key === 'ArrowRight') this.cb.onSpinBy(0.22);
      else if (e.key === 'Enter' && e.target === document.body) this.cb.onLightTree();
      else if (e.key === 'Escape') this.cb.onEscape();
    });
  }

  private renderSwatches(state: AppState): void {
    const copy = t(state.locale);
    this.swatchStrip.innerHTML = '';

    if (state.activeTab === 'scene') {
      for (const s of SCENES) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'swatch';
        btn.dataset.scene = String(s.id);
        btn.setAttribute('aria-pressed', String(state.scene === s.id));
        const frame = document.createElement('div');
        frame.className = 'swatch-frame';
        const img = document.createElement('img');
        img.src = s.kind === 'image' && s.thumb ? s.thumb : renderSceneThumb(s.id);
        img.alt = '';
        frame.appendChild(img);
        const label = document.createElement('span');
        label.textContent = String(copy[s.key as keyof typeof copy] ?? s.key);
        btn.append(frame, label);
        btn.addEventListener('click', () => this.cb.onSceneSelect(s.id));
        this.swatchStrip.appendChild(btn);
      }
      return;
    }

    for (const tr of TREES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'swatch';
      btn.dataset.tree = tr.id;
      btn.setAttribute('aria-pressed', String(state.tree === tr.id));
      const frame = document.createElement('div');
      frame.className = 'swatch-frame';
      const img = document.createElement('img');
      img.src = this.treeThumbs[tr.id];
      img.alt = '';
      frame.appendChild(img);
      const label = document.createElement('span');
      label.textContent = String(copy[tr.key as keyof typeof copy] ?? tr.key);
      btn.append(frame, label);
      btn.addEventListener('click', () => this.cb.onTreeSelect(tr.id));
      this.swatchStrip.appendChild(btn);
    }
  }

  sync(state: AppState): void {
    const copy = t(state.locale);
    this.localeSelect.value = state.localeChoice;
    this.localeSelect.setAttribute('aria-label', copy.languageLabel);
    const autoOpt = this.localeSelect.querySelector('option[value="auto"]');
    if (autoOpt) autoOpt.textContent = copy.browserLanguage;

    const setLabel = (sel: string, txt: string) => {
      const el = this.root.querySelector(sel);
      if (el) el.textContent = txt;
    };

    setLabel('#hand-toggle span', copy.handGestures);
    setLabel('#music .lbl', state.musicPlaying ? copy.pauseMusic : copy.playMusic);
    setLabel('#snow span', state.snowVisible ? copy.hideSnow : copy.showSnow);
    setLabel('#fireworks span', state.fireworksVisible ? copy.noFireworks : copy.fireworks);
    setLabel('#text-toggle span', state.textHidden ? copy.showText : copy.hideText);
    setLabel('#festival span', copy.festivals);
    setLabel('#full span', copy.fullScreen);
    setLabel('#author span', copy.creator);
    setLabel('#create span', copy.scanToCreate);
    setLabel('#play span', copy.playFullScreen);
    setLabel('#create-dock span', copy.scanToCreate);
    setLabel('#play-dock span', copy.playFullScreen);
    setLabel('#exit-immersive span', copy.exitFullScreen);
    setLabel('#scene-tab span', copy.sceneTab);
    setLabel('#tree-tab span', copy.treeTab);

    const musicBtn = this.root.querySelector('#music') as HTMLElement;
    musicBtn.classList.toggle('playing', state.musicPlaying);
    musicBtn.setAttribute('aria-pressed', String(state.musicPlaying));

    const snowBtn = this.root.querySelector('#snow') as HTMLElement;
    snowBtn.setAttribute('aria-pressed', String(state.snowVisible));

    const fwBtn = this.root.querySelector('#fireworks') as HTMLElement;
    fwBtn.setAttribute('aria-pressed', String(state.fireworksVisible));
    fwBtn.classList.toggle('glow-active', state.fireworksVisible);

    const textBtn = this.root.querySelector('#text-toggle') as HTMLElement;
    textBtn.setAttribute('aria-pressed', String(!state.textHidden));

    this.root.querySelector('#scene-tab')?.setAttribute('aria-pressed', String(state.activeTab === 'scene'));
    this.root.querySelector('#tree-tab')?.setAttribute('aria-pressed', String(state.activeTab === 'tree'));

    this.renderSwatches(state);
  }
}
