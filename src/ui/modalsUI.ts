import type { CardConfig, Locale, SceneId, TreeStyle } from '../types';
import { SCENES } from '../data/scenes';
import { TREES } from '../data/trees';
import { TOYS } from '../data/gifts';
import { t } from '../data/i18n';
import { drawSurpriseToy, preloadPaintedToys } from '../engine/giftSprites';

preloadPaintedToys();
import { renderQrCanvas } from '../engine/qrCode';
import { renderSceneThumb } from '../engine/scenePainter';

function compressImage(file: File, maxDim = 560, quality = 0.72): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const g = c.getContext('2d')!;
        g.drawImage(img, 0, 0, w, h);
        const webp = c.toDataURL('image/webp', quality);
        resolve(webp.startsWith('data:image/webp') ? webp : c.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
      img.src = String(reader.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export class ModalsUI {
  private surpriseEl: HTMLElement;
  private createEl: HTMLElement;
  private editorEl: HTMLElement;
  private handGuideEl: HTMLElement;
  private photoBoxEl: HTMLElement;
  private toastEl: HTMLElement;
  private treeThumbs: Record<TreeStyle, string>;
  private toastTimer = 0;
  private draftCard: CardConfig;
  private locale: Locale = 'en';

  private onApplyCard: (card: CardConfig, closeModal: boolean) => void;
  private onGetShareUrl: (card: CardConfig) => string;
  private onStartCamera: () => Promise<void>;

  constructor(
    root: HTMLElement,
    initialCard: CardConfig,
    treeThumbs: Record<TreeStyle, string>,
    opts: {
      onApplyCard: (card: CardConfig, closeModal: boolean) => void;
      onGetShareUrl: (card: CardConfig) => string;
      onStartCamera: () => Promise<void>;
    },
  ) {
    this.surpriseEl = root.querySelector('#surprise') as HTMLElement;
    this.createEl = root.querySelector('#create-modal') as HTMLElement;
    this.editorEl = root.querySelector('#editor-modal') as HTMLElement;
    this.handGuideEl = root.querySelector('#hand-guide') as HTMLElement;
    this.photoBoxEl = root.querySelector('#photo-lightbox') as HTMLElement;
    this.toastEl = root.querySelector('#toast') as HTMLElement;
    this.treeThumbs = treeThumbs;
    this.draftCard = { ...initialCard, photos: [...initialCard.photos] };
    this.onApplyCard = opts.onApplyCard;
    this.onGetShareUrl = opts.onGetShareUrl;
    this.onStartCamera = opts.onStartCamera;

    this.wireCloseButtons();
    this.wireCreateAndEditor();
    this.wireHandGuide();
  }

  private wireCloseButtons(): void {
    [this.surpriseEl, this.createEl, this.editorEl, this.handGuideEl, this.photoBoxEl].forEach((m) => {
      m.addEventListener('click', (e) => {
        if (e.target === m) this.closeAll();
      });
      m.querySelectorAll('[data-close]').forEach((btn) => {
        btn.addEventListener('click', () => this.closeAll());
      });
    });
  }

  private wireCreateAndEditor(): void {
    this.createEl.querySelector('#open-editor')?.addEventListener('click', () => {
      this.createEl.classList.remove('open');
      this.openEditor(this.draftCard);
    });

    this.createEl.querySelector('#copy-link-btn')?.addEventListener('click', async () => {
      const url = this.onGetShareUrl(this.draftCard);
      try {
        await navigator.clipboard.writeText(url);
      } catch {
        // fallback ignored in restricted clipboard contexts
      }
      this.showToast(t(this.locale).linkCopied);
    });

    const toInput = this.editorEl.querySelector('#ed-to') as HTMLInputElement;
    const fromInput = this.editorEl.querySelector('#ed-from') as HTMLInputElement;
    const wishInput = this.editorEl.querySelector('#ed-wish') as HTMLTextAreaElement;
    const counterEl = this.editorEl.querySelector('#ed-count') as HTMLElement;
    const fileInput = this.editorEl.querySelector('#ed-photo-input') as HTMLInputElement;

    toInput.addEventListener('input', () => {
      this.draftCard.to = toInput.value;
    });
    fromInput.addEventListener('input', () => {
      this.draftCard.from = fromInput.value;
    });
    wishInput.addEventListener('input', () => {
      const trimmed = wishInput.value.slice(0, 60);
      wishInput.value = trimmed;
      this.draftCard.wish = trimmed;
      counterEl.textContent = `${trimmed.length} / 60`;
    });

    fileInput.addEventListener('change', async () => {
      const files = Array.from(fileInput.files ?? []);
      fileInput.value = '';
      for (const file of files) {
        if (this.draftCard.photos.length >= 3) break;
        try {
          const dataUrl = await compressImage(file);
          this.draftCard.photos.push(dataUrl);
        } catch {
          // ignore unreadable image file
        }
      }
      this.renderPhotoSlots();
    });

    this.editorEl.querySelector('#ed-preview-btn')?.addEventListener('click', () => {
      this.onApplyCard({ ...this.draftCard, photos: [...this.draftCard.photos] }, true);
    });

    this.editorEl.querySelector('#ed-send-btn')?.addEventListener('click', async () => {
      const finalized = { ...this.draftCard, photos: [...this.draftCard.photos], updatedAt: Date.now() };
      this.onApplyCard(finalized, false);
      this.editorEl.classList.remove('open');
      await this.openCreate(finalized);
      this.showToast(t(this.locale).cardReadyToast);
    });

    this.editorEl.querySelector('#ed-back-qr')?.addEventListener('click', async () => {
      this.editorEl.classList.remove('open');
      await this.openCreate(this.draftCard);
    });
  }

  private wireHandGuide(): void {
    this.handGuideEl.querySelector('#start-camera')?.addEventListener('click', async () => {
      this.handGuideEl.classList.remove('open');
      await this.onStartCamera();
    });
  }

  setLocale(locale: Locale): void {
    this.locale = locale;
    const c = t(locale);

    const setText = (sel: string, txt: string) => {
      const el = document.querySelector(sel);
      if (el) el.textContent = txt;
    };

    setText('#surprise-close span', c.closeGift);
    setText('#create-modal h2', c.createCardTitle);
    setText('#create-prompt', c.scanPrompt);
    setText('#create-waiting', c.waitingPhone);
    setText('#open-editor span', c.editOnDevice);
    setText('#copy-link-btn span', c.copyLink);
    setText('#create-note', c.pairNote);

    setText('#editor-modal h2', c.editorTitle);
    setText('#lbl-scene', c.labelScene);
    setText('#lbl-tree', c.labelTree);
    setText('#lbl-to', c.labelTo);
    setText('#lbl-from', c.labelFrom);
    setText('#lbl-wish', c.labelWish);
    setText('#lbl-photos', c.labelPhotos);
    setText('#ed-privacy', c.privacyNote);
    setText('#ed-preview-btn span', c.previewCard);
    setText('#ed-send-btn span', c.sendCard);
    setText('#ed-back-qr span', c.backToQr);

    (this.editorEl.querySelector('#ed-to') as HTMLInputElement).placeholder = c.placeholderTo;
    (this.editorEl.querySelector('#ed-from') as HTMLInputElement).placeholder = c.placeholderFrom;
    (this.editorEl.querySelector('#ed-wish') as HTMLTextAreaElement).placeholder = c.placeholderWish;

    setText('#hand-guide h2', c.handGuideTitle);
    setText('#hg1-t', c.handG1Title);
    setText('#hg1-d', c.handG1Desc);
    setText('#hg2-t', c.handG2Title);
    setText('#hg2-d', c.handG2Desc);
    setText('#hg3-t', c.handG3Title);
    setText('#hg3-d', c.handG3Desc);
    setText('#hg4-t', c.handG4Title);
    setText('#hg4-d', c.handG4Desc);
    setText('#hg5-t', c.handG5Title);
    setText('#hg5-d', c.handG5Desc);
    setText('#hand-privacy', c.handPrivacy);
    setText('#start-camera span', c.startCamera);
    setText('#stop-camera span', c.stopCamera);
  }

  openSurprise(toyIndex: number): void {
    const toy = TOYS[toyIndex % TOYS.length];
    const canvas = this.surpriseEl.querySelector('#surprise-toy') as HTMLCanvasElement;
    drawSurpriseToy(canvas, toy.id);
    const nameEl = this.surpriseEl.querySelector('#surprise-name') as HTMLElement;
    nameEl.textContent = `✧ ${toy.names[this.locale] ?? toy.names.en} ✧`;
    this.surpriseEl.classList.add('open');
  }

  openPhotoLightbox(src: string): void {
    const img = this.photoBoxEl.querySelector('img') as HTMLImageElement;
    img.src = src;
    this.photoBoxEl.classList.add('open');
  }

  async openCreate(card: CardConfig): Promise<void> {
    this.draftCard = { ...card, photos: [...card.photos] };
    this.createEl.classList.add('open');
    const url = this.onGetShareUrl(this.draftCard);
    const qrCanvas = this.createEl.querySelector('#qr-canvas') as HTMLCanvasElement;
    await renderQrCanvas(qrCanvas, url);
  }

  openEditor(card: CardConfig): void {
    this.draftCard = { ...card, photos: [...card.photos] };
    const c = t(this.locale);

    const sceneGrid = this.editorEl.querySelector('#ed-scenes') as HTMLElement;
    sceneGrid.innerHTML = '';
    for (const s of SCENES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pick-tile';
      btn.setAttribute('aria-pressed', String(this.draftCard.scene === s.id));
      const img = document.createElement('img');
      img.src = s.kind === 'image' && s.thumb ? s.thumb : renderSceneThumb(s.id);
      img.alt = '';
      const sp = document.createElement('span');
      sp.textContent = String(c[s.key as keyof typeof c] ?? s.key);
      btn.append(img, sp);
      btn.addEventListener('click', () => {
        this.draftCard.scene = s.id as SceneId;
        sceneGrid.querySelectorAll('.pick-tile').forEach((el, i) => {
          el.setAttribute('aria-pressed', String(SCENES[i].id === s.id));
        });
      });
      sceneGrid.appendChild(btn);
    }

    const treeGrid = this.editorEl.querySelector('#ed-trees') as HTMLElement;
    treeGrid.innerHTML = '';
    for (const tr of TREES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pick-tile';
      btn.setAttribute('aria-pressed', String(this.draftCard.tree === tr.id));
      const img = document.createElement('img');
      img.src = this.treeThumbs[tr.id];
      img.alt = '';
      const sp = document.createElement('span');
      sp.textContent = String(c[tr.key as keyof typeof c] ?? tr.key);
      btn.append(img, sp);
      btn.addEventListener('click', () => {
        this.draftCard.tree = tr.id;
        treeGrid.querySelectorAll('.pick-tile').forEach((el, i) => {
          el.setAttribute('aria-pressed', String(TREES[i].id === tr.id));
        });
      });
      treeGrid.appendChild(btn);
    }

    (this.editorEl.querySelector('#ed-to') as HTMLInputElement).value = this.draftCard.to;
    (this.editorEl.querySelector('#ed-from') as HTMLInputElement).value = this.draftCard.from;
    const wishInput = this.editorEl.querySelector('#ed-wish') as HTMLTextAreaElement;
    wishInput.value = this.draftCard.wish;
    (this.editorEl.querySelector('#ed-count') as HTMLElement).textContent = `${this.draftCard.wish.length} / 60`;
    this.renderPhotoSlots();
    this.editorEl.classList.add('open');
  }

  private renderPhotoSlots(): void {
    const wrap = this.editorEl.querySelector('#ed-photo-slots') as HTMLElement;
    const countEl = this.editorEl.querySelector('#ed-photo-count') as HTMLElement;
    countEl.textContent = `${this.draftCard.photos.length} / 3`;
    wrap.innerHTML = '';

    this.draftCard.photos.forEach((src, i) => {
      const box = document.createElement('div');
      box.className = 'photo-thumb';
      const img = document.createElement('img');
      img.src = src;
      img.alt = '';
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.textContent = '×';
      rm.setAttribute('aria-label', t(this.locale).removePhoto);
      rm.addEventListener('click', () => {
        this.draftCard.photos.splice(i, 1);
        this.renderPhotoSlots();
      });
      box.append(img, rm);
      wrap.appendChild(box);
    });

    if (this.draftCard.photos.length < 3) {
      const lbl = document.createElement('label');
      lbl.className = 'photo-add-btn';
      lbl.htmlFor = 'ed-photo-input';
      lbl.innerHTML = `<span>＋</span><span>${t(this.locale).addPhoto}</span>`;
      wrap.appendChild(lbl);
    }
  }

  openHandGuide(): void {
    this.handGuideEl.classList.add('open');
  }

  closeAll(): void {
    this.surpriseEl.classList.remove('open');
    this.createEl.classList.remove('open');
    this.editorEl.classList.remove('open');
    this.handGuideEl.classList.remove('open');
    this.photoBoxEl.classList.remove('open');
  }

  hasOpenModal(): boolean {
    return (
      this.surpriseEl.classList.contains('open') ||
      this.createEl.classList.contains('open') ||
      this.editorEl.classList.contains('open') ||
      this.handGuideEl.classList.contains('open') ||
      this.photoBoxEl.classList.contains('open')
    );
  }

  showToast(message: string): void {
    this.toastEl.textContent = message;
    this.toastEl.classList.remove('show');
    void this.toastEl.offsetWidth;
    this.toastEl.classList.add('show');
    if (this.toastTimer) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.remove('show');
    }, 2800);
  }
}
