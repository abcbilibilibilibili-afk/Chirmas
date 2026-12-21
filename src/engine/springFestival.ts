import type { Locale } from '../types';
import { t } from '../data/i18n';
import { renderSpringFair } from './scenePainter';
import { FireworksEngine } from './fireworksEngine';
import type { AudioEngine } from './audioEngine';

const LNY_DATES: Array<{ iso: string; label: string; zodiac: string }> = [
  { iso: '2026-02-17T00:00:00+08:00', label: '2026.02.17', zodiac: 'Horse' },
  { iso: '2027-02-06T00:00:00+08:00', label: '2027.02.06', zodiac: 'Sheep' },
  { iso: '2028-01-26T00:00:00+08:00', label: '2028.01.26', zodiac: 'Monkey' },
  { iso: '2029-02-13T00:00:00+08:00', label: '2029.02.13', zodiac: 'Rooster' },
  { iso: '2030-02-03T00:00:00+08:00', label: '2030.02.03', zodiac: 'Dog' },
  { iso: '2031-01-23T00:00:00+08:00', label: '2031.01.23', zodiac: 'Pig' },
  { iso: '2032-02-11T00:00:00+08:00', label: '2032.02.11', zodiac: 'Rat' },
  { iso: '2033-01-31T00:00:00+08:00', label: '2033.01.31', zodiac: 'Ox' },
  { iso: '2034-02-19T00:00:00+08:00', label: '2034.02.19', zodiac: 'Tiger' },
  { iso: '2035-02-08T00:00:00+08:00', label: '2035.02.08', zodiac: 'Rabbit' },
];

function getNextLNY(): { targetMs: number; label: string; zodiac: string } {
  const now = Date.now();
  for (const item of LNY_DATES) {
    const ms = Date.parse(item.iso);
    if (ms > now) return { targetMs: ms, label: item.label, zodiac: item.zodiac };
  }
  const fallback = LNY_DATES[1];
  return { targetMs: Date.parse(fallback.iso), label: fallback.label, zodiac: fallback.zodiac };
}

interface GlitterDot {
  x: number;
  y: number;
  p: number;
  r: number;
}

export class SpringFestivalController {
  private root: HTMLElement;
  private bgCanvas: HTMLCanvasElement;
  private bgCtx: CanvasRenderingContext2D;
  private skyCanvas: HTMLCanvasElement;
  private countdownCanvas: HTMLCanvasElement;
  private cctx: CanvasRenderingContext2D;
  private fireworks: FireworksEngine;
  private audio: AudioEngine;
  private open = false;
  private celebrating = false;
  private locale: Locale = 'en';
  private target = getNextLNY();
  private lastDigits = '';
  private dots: GlitterDot[] = [];
  private off: HTMLCanvasElement;
  private octx: CanvasRenderingContext2D;
  private soundOn = true;

  constructor(root: HTMLElement, audio: AudioEngine, onToast: (msg: string) => void) {
    this.root = root;
    this.audio = audio;
    this.bgCanvas = root.querySelector('.spring-bg') as HTMLCanvasElement;
    this.skyCanvas = root.querySelector('#spring-sky') as HTMLCanvasElement;
    this.countdownCanvas = root.querySelector('#spring-countdown-canvas') as HTMLCanvasElement;
    this.bgCtx = this.bgCanvas.getContext('2d')!;
    this.cctx = this.countdownCanvas.getContext('2d')!;
    this.off = document.createElement('canvas');
    this.off.width = 720;
    this.off.height = 160;
    this.octx = this.off.getContext('2d', { willReadFrequently: true })!;
    this.fireworks = new FireworksEngine(this.skyCanvas, true, () => {
      if (this.open && this.soundOn) this.audio.playFireworkPop();
    });

    this.populateSnow();
    this.wireActions(onToast);
    this.resize();
  }

  private populateSnow(): void {
    const layer = this.root.querySelector('.spring-snow') as HTMLElement;
    if (!layer || layer.childElementCount > 0) return;
    for (let i = 0; i < 68; i++) {
      const iEl = document.createElement('i');
      const sz = 2 + Math.random() * 4.5;
      iEl.style.left = `${Math.random() * 100}%`;
      iEl.style.width = `${sz}px`;
      iEl.style.height = `${sz}px`;
      iEl.style.animationDuration = `${6 + Math.random() * 9}s`;
      iEl.style.animationDelay = `${-Math.random() * 10}s`;
      iEl.style.setProperty('--sx', `${(Math.random() - 0.5) * 90}px`);
      layer.appendChild(iEl);
    }
  }

  private wireActions(onToast: (msg: string) => void): void {
    this.root.querySelectorAll('.firecracker-str').forEach((fc) => {
      fc.addEventListener('click', () => {
        fc.classList.add('lit');
        if (this.soundOn) this.audio.playFirecracker();
        this.fireworks.launchRandom();
        window.setTimeout(() => fc.classList.remove('lit'), 900);
      });
    });

    this.root.querySelectorAll('.red-env').forEach((env, idx) => {
      env.addEventListener('click', () => {
        const fortunes = t(this.locale).springFortunes;
        if (this.soundOn) this.audio.playChime();
        onToast(fortunes[idx % fortunes.length]);
        this.fireworks.launchRandom();
      });
    });
  }

  setLocale(locale: Locale): void {
    this.locale = locale;
    const copy = t(locale);
    const zodiacName = copy.zodiacs[this.target.zodiac] ?? this.target.zodiac;
    const yearLabel = this.root.querySelector('.spring-year-label') as HTMLElement;
    if (yearLabel) {
      yearLabel.textContent =
        locale === 'zh'
          ? `${copy.springYearPrefix}${zodiacName}年 · ${this.target.label}`
          : `${copy.springYearPrefix} ${zodiacName} · ${this.target.label}`;
    }
    const units = this.root.querySelector('.spring-units');
    if (units) {
      const spans = units.querySelectorAll('span');
      if (spans.length === 4) {
        spans[0].textContent = copy.springDays;
        spans[1].textContent = copy.springHours;
        spans[2].textContent = copy.springMinutes;
        spans[3].textContent = copy.springSeconds;
      }
    }
    const h2 = this.root.querySelector('#spring-celebrate-copy h2');
    const p = this.root.querySelector('#spring-celebrate-copy p');
    if (h2) h2.textContent = copy.springHappyNewYear;
    if (p) p.textContent = copy.springSubWish;
    const tip = this.root.querySelector('.spring-tip');
    if (tip) tip.textContent = `${copy.springFirecrackerTip} · ${copy.springEnvelopeTip}`;
    const prevBtn = this.root.querySelector('#spring-preview span');
    if (prevBtn) prevBtn.textContent = this.celebrating ? copy.springBackCountdown : copy.springPreview;
  }

  resize(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.bgCanvas.width = Math.round(w * dpr);
    this.bgCanvas.height = Math.round(h * dpr);
    this.bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.fireworks.resize();

    this.countdownCanvas.width = 720;
    this.countdownCanvas.height = 160;
  }

  show(): void {
    this.open = true;
    this.root.classList.add('open');
    this.setLocale(this.locale);
    this.audio.setSpringMode(true);
    this.fireworks.setEnabled(this.celebrating);
    this.resize();
  }

  hide(): void {
    this.open = false;
    this.celebrating = false;
    this.root.classList.remove('open', 'celebrating');
    this.fireworks.setEnabled(false);
    this.fireworks.clear();
    this.audio.setSpringMode(false);
  }

  isOpen(): boolean {
    return this.open;
  }

  togglePreview(): boolean {
    this.celebrating = !this.celebrating;
    this.root.classList.toggle('celebrating', this.celebrating);
    this.fireworks.setEnabled(this.celebrating);
    if (this.celebrating) {
      if (this.soundOn) this.audio.playGong();
      this.fireworks.launchRandom();
      this.fireworks.launchRandom();
    } else {
      this.fireworks.clear();
    }
    this.setLocale(this.locale);
    return this.celebrating;
  }

  toggleSound(): boolean {
    this.soundOn = !this.soundOn;
    this.audio.setSfxEnabled(this.soundOn);
    return this.soundOn;
  }

  private sampleCountdown(text: string): void {
    const w = this.off.width;
    const h = this.off.height;
    this.octx.clearRect(0, 0, w, h);
    this.octx.fillStyle = '#fff';
    this.octx.font = 'bold 104px Georgia, "Times New Roman", serif';
    this.octx.textAlign = 'center';
    this.octx.textBaseline = 'middle';
    this.octx.fillText(text, w / 2, h / 2);

    const img = this.octx.getImageData(0, 0, w, h).data;
    const dots: GlitterDot[] = [];
    for (let y = 0; y < h; y += 5) {
      for (let x = 0; x < w; x += 5) {
        if (img[(y * w + x) * 4 + 3] > 140) {
          dots.push({
            x: x + (Math.random() - 0.5) * 2.2,
            y: y + (Math.random() - 0.5) * 2.2,
            p: Math.random() * Math.PI * 2,
            r: 1.5 + Math.random() * 1.4,
          });
        }
      }
    }
    this.dots = dots;
  }

  update(dt: number, now: number): void {
    if (!this.open) return;
    const sec = now * 0.001;
    renderSpringFair(this.bgCtx, window.innerWidth, window.innerHeight, sec);
    this.fireworks.update(dt, now);

    if (!this.celebrating) {
      const rem = Math.max(0, this.target.targetMs - Date.now());
      const days = Math.floor(rem / 86400000);
      const hrs = Math.floor((rem % 86400000) / 3600000);
      const mins = Math.floor((rem % 3600000) / 60000);
      const secs = Math.floor((rem % 60000) / 1000);
      const pad = (n: number) => String(n).padStart(2, '0');
      const txt = `${pad(days)}   ${pad(hrs)}   ${pad(mins)}   ${pad(secs)}`;

      if (txt !== this.lastDigits) {
        this.lastDigits = txt;
        this.sampleCountdown(txt);
      }

      const c = this.cctx;
      c.clearRect(0, 0, 720, 160);
      c.globalCompositeOperation = 'lighter';
      for (const d of this.dots) {
        const tw = 0.65 + 0.35 * Math.sin(sec * 4.5 + d.p);
        c.fillStyle = tw > 0.9 ? '#fff8dc' : '#ffc966';
        c.globalAlpha = tw;
        c.beginPath();
        c.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        c.fill();
      }
      c.globalAlpha = 1;
      c.globalCompositeOperation = 'source-over';
    }
  }
}
