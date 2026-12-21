import type { AppState, SceneId, TreeStyle } from '../types';
import { SCENES, getSceneById } from '../data/scenes';
import { getTreeById } from '../data/trees';
import { FLOATING_GIFTS, GROUND_GIFTS } from '../data/gifts';
import { t } from '../data/i18n';
import { renderHeroTitle } from '../engine/titleArt';
import { drawGiftBox, drawMascot } from '../engine/giftSprites';
import type { ScenePainter } from '../engine/scenePainter';

const MEMORY_SLOTS = [
  { left: 42, top: 34, tilt: -8, delay: -0.6 },
  { left: 58, top: 44, tilt: 7, delay: -2.1 },
  { left: 49, top: 56, tilt: -4, delay: -3.4 },
];

export class StageUI {
  private stageEl: HTMLElement;
  private landscapeEl: HTMLElement;
  private farGiftsEl: HTMLElement;
  private nearGiftsEl: HTMLElement;
  private giftsEl: HTMLElement;
  private memoriesEl: HTMLElement;
  private heroTitleEl: HTMLElement;
  private wishCopyEl: HTMLElement;
  private salutationEl: HTMLElement;
  private hintEl: HTMLElement;
  private scenePainter: ScenePainter;
  private imgMap = new Map<SceneId, HTMLImageElement>();
  private onOpenGift: (toyIndex: number) => void;
  private onOpenPhoto: (src: string) => void;
  private lastTitleLocale = '';

  constructor(
    stageEl: HTMLElement,
    scenePainter: ScenePainter,
    onOpenGift: (toyIndex: number) => void,
    onOpenPhoto: (src: string) => void,
  ) {
    this.stageEl = stageEl;
    this.landscapeEl = stageEl.querySelector('#landscape') as HTMLElement;
    this.farGiftsEl = stageEl.querySelector('#far-gifts') as HTMLElement;
    this.nearGiftsEl = stageEl.querySelector('#near-gifts') as HTMLElement;
    this.giftsEl = stageEl.querySelector('#gifts') as HTMLElement;
    this.memoriesEl = stageEl.querySelector('#memories') as HTMLElement;
    this.heroTitleEl = stageEl.querySelector('#hero-title') as HTMLElement;
    this.wishCopyEl = stageEl.querySelector('#wish-copy') as HTMLElement;
    this.salutationEl = stageEl.querySelector('#card-salutation') as HTMLElement;
    this.hintEl = stageEl.querySelector('#hint') as HTMLElement;
    this.scenePainter = scenePainter;
    this.onOpenGift = onOpenGift;
    this.onOpenPhoto = onOpenPhoto;

    this.preloadSceneImages();
    this.buildFloatingGifts();
  }

  private preloadSceneImages(): void {
    for (const s of SCENES) {
      if (s.kind !== 'image' || !s.image) continue;
      const img = document.createElement('img');
      img.src = s.image;
      img.alt = '';
      img.decoding = 'async';
      img.setAttribute('aria-hidden', 'true');
      this.landscapeEl.insertBefore(img, this.landscapeEl.firstChild);
      this.imgMap.set(s.id, img);
    }
  }

  private buildFloatingGifts(): void {
    this.farGiftsEl.innerHTML = '';
    this.nearGiftsEl.innerHTML = '';
    for (const fg of FLOATING_GIFTS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'air-gift';
      btn.style.left = `${fg.left}%`;
      btn.style.top = `${fg.top}%`;
      btn.style.width = `${fg.size}px`;
      btn.style.height = `${fg.size}px`;
      btn.style.setProperty('--dur', `${fg.duration}s`);
      btn.style.setProperty('--delay', `${fg.delay}s`);
      btn.style.setProperty('--dx', `${fg.driftX}px`);
      btn.style.setProperty('--dy', `${-fg.driftY}px`);
      btn.setAttribute('aria-label', 'Floating gift');
      btn.dataset.toyIndex = String(fg.toyIndex);
      const canvas = document.createElement('canvas');
      btn.appendChild(canvas);
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.onOpenGift(fg.toyIndex);
      });
      if (fg.layer === 'far') this.farGiftsEl.appendChild(btn);
      else this.nearGiftsEl.appendChild(btn);
    }
  }

  private renderGiftsForTree(treeId: TreeStyle): void {
    const meta = getTreeById(treeId);
    this.giftsEl.innerHTML = '';
    document.documentElement.style.setProperty('--floor-glow', meta.floorGlow);

    for (const slot of GROUND_GIFTS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gift-btn';
      const pxSize = Math.round(76 * slot.size * meta.giftScale);
      btn.style.left = `${slot.left}%`;
      btn.style.top = `${slot.top}%`;
      btn.style.width = `clamp(${Math.round(pxSize * 0.62)}px, ${(pxSize / 6.2).toFixed(2)}%, ${pxSize}px)`;
      btn.style.aspectRatio = '1';
      btn.style.zIndex = String(slot.z + 1);
      btn.style.setProperty('--gtilt', `${slot.tilt}deg`);
      btn.style.setProperty('--gscale', '1');
      btn.setAttribute('aria-label', `Gift ${slot.id}`);
      const c = document.createElement('canvas');
      drawGiftBox(c, meta.giftPalette, slot.variant);
      btn.appendChild(c);
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.onOpenGift(slot.toyIndex);
      });
      this.giftsEl.appendChild(btn);
    }

    if (meta.mascot) {
      const badge = document.createElement('div');
      badge.className = 'mascot-badge';
      badge.setAttribute('aria-hidden', 'true');
      const mc = document.createElement('canvas');
      drawMascot(mc, meta.mascot);
      badge.appendChild(mc);
      this.giftsEl.appendChild(badge);
    }

    // Re-skin floating gifts to harmonize with active tree palette
    document.querySelectorAll<HTMLButtonElement>('.air-gift').forEach((btn, idx) => {
      const c = btn.querySelector('canvas');
      if (c) drawGiftBox(c, meta.giftPalette, idx);
    });
  }

  private renderMemories(photos: string[], label: string): void {
    this.memoriesEl.innerHTML = '';
    photos.slice(0, 3).forEach((src, i) => {
      const slot = MEMORY_SLOTS[i];
      const wrap = document.createElement('button');
      wrap.type = 'button';
      wrap.className = 'memory-hanger';
      wrap.style.left = `${slot.left}%`;
      wrap.style.top = `${slot.top}%`;
      wrap.style.setProperty('--tilt', `${slot.tilt}deg`);
      wrap.style.setProperty('--delay', `${slot.delay}s`);
      wrap.setAttribute('aria-label', `${label} ${i + 1}`);

      const print = document.createElement('div');
      print.className = 'memory-print';
      const img = document.createElement('img');
      img.src = src;
      img.alt = `${label} ${i + 1}`;
      print.appendChild(img);
      wrap.appendChild(print);

      wrap.addEventListener('click', (e) => {
        e.stopPropagation();
        this.onOpenPhoto(src);
      });
      this.memoriesEl.appendChild(wrap);
    });
  }

  syncScene(sceneId: SceneId): void {
    const meta = getSceneById(sceneId);
    this.imgMap.forEach((img, id) => {
      img.classList.toggle('active', meta.kind === 'image' && id === sceneId);
    });
    this.scenePainter.setScene(sceneId, meta.kind === 'canvas');
  }

  syncTree(treeId: TreeStyle): void {
    this.renderGiftsForTree(treeId);
  }

  sync(state: AppState): void {
    const copy = t(state.locale);
    document.title = copy.pageTitle;
    document.documentElement.lang = state.locale;

    if (this.lastTitleLocale !== state.locale) {
      renderHeroTitle(this.heroTitleEl, state.locale);
      this.lastTitleLocale = state.locale;
    }

    const wishText = state.card.wish.trim() || copy.defaultWish;
    this.wishCopyEl.textContent = wishText;

    const toStr = state.card.to.trim();
    const fromStr = state.card.from.trim();
    if (toStr || fromStr) {
      const parts: string[] = [];
      if (toStr) parts.push(`${copy.toPrefix}: ${toStr}`);
      if (fromStr) parts.push(`${copy.fromPrefix}: ${fromStr}`);
      this.salutationEl.textContent = parts.join('  ·  ');
      this.salutationEl.classList.add('visible');
    } else {
      this.salutationEl.textContent = '';
      this.salutationEl.classList.remove('visible');
    }

    this.hintEl.textContent = copy.hint;
    this.stageEl.classList.toggle('text-hidden', state.textHidden);
    this.stageEl.classList.toggle('immersive', state.immersive);
    this.farGiftsEl.classList.toggle('hidden', !state.snowVisible);
    this.nearGiftsEl.classList.toggle('hidden', !state.snowVisible);
    this.renderMemories(state.card.photos, copy.photosOnTree);
  }
}
