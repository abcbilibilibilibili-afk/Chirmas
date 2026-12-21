export type BurstKind =
  | 'chrysanthemum'
  | 'willow'
  | 'double'
  | 'strobe'
  | 'palm'
  | 'plum'
  | 'heart'
  | 'saturn'
  | 'pinwheel'
  | 'bouquet';

const BURST_KINDS: BurstKind[] = [
  'chrysanthemum',
  'willow',
  'double',
  'strobe',
  'palm',
  'plum',
  'heart',
  'saturn',
  'pinwheel',
  'bouquet',
];

const PALETTES = [
  ['#fff4cc', '#ffcb6b', '#f28f3b'],
  ['#ffe6ea', '#ff87a6', '#e63965'],
  ['#e4fbff', '#7ce8ff', '#3d9cff'],
  ['#fff5d9', '#ffd166', '#ef476f'],
  ['#f4ffde', '#b9f58f', '#52c4a3'],
  ['#ffe9f7', '#ff99d6', '#ffcb74'],
];

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  hue: string[];
  kind: BurstKind;
  trail: Array<{ x: number; y: number }>;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  drag: number;
  gravity: number;
  strobe: boolean;
  crackle: boolean;
}

export class FireworksEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private width = 1280;
  private height = 720;
  private dpr = 1;
  private enabled = false;
  private rockets: Rocket[] = [];
  private sparks: Spark[] = [];
  private nextLaunch = 0;
  private sprites = new Map<string, HTMLCanvasElement>();
  private festivalMode = false;
  private onPop?: () => void;

  constructor(canvas: HTMLCanvasElement, festivalMode = false, onPop?: () => void) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('2D context unavailable');
    this.ctx = ctx;
    this.festivalMode = festivalMode;
    this.onPop = onPop;
    this.resize();
  }

  resize(): void {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  setEnabled(on: boolean): void {
    this.enabled = on;
    if (on) {
      this.nextLaunch = performance.now() + 120;
      this.launchRandom();
      this.launchRandom();
    }
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clear(): void {
    this.rockets = [];
    this.sparks = [];
    this.ctx.clearRect(0, 0, this.width, this.height);
  }

  private getGlowSprite(color: string): HTMLCanvasElement {
    const cached = this.sprites.get(color);
    if (cached) return cached;
    const size = 48;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const g = c.getContext('2d')!;
    const grad = g.createRadialGradient(24, 24, 0, 24, 24, 24);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.24, color);
    grad.addColorStop(0.55, `${color}55`);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
    this.sprites.set(color, c);
    return c;
  }

  launchAt(x: number, y: number, kind?: BurstKind): void {
    const palette = this.festivalMode
      ? PALETTES[Math.floor(Math.random() * 4)]
      : PALETTES[Math.floor(Math.random() * PALETTES.length)];
    const chosenKind = kind ?? (this.festivalMode && Math.random() < 0.25 ? 'heart' : BURST_KINDS[Math.floor(Math.random() * BURST_KINDS.length)]);
    this.rockets.push({
      x: x + (Math.random() - 0.5) * 40,
      y: this.height + 10,
      vx: (Math.random() - 0.5) * 1.1,
      vy: -Math.max(8, Math.sqrt(Math.max(100, this.height - y)) * 0.62),
      targetY: Math.min(this.height * 0.56, Math.max(72, y)),
      hue: palette,
      kind: chosenKind,
      trail: [],
    });
  }

  launchRandom(): void {
    const x = this.width * (0.12 + Math.random() * 0.76);
    const y = this.height * (0.14 + Math.random() * 0.34);
    this.launchAt(x, y);
  }

  private detonate(r: Rocket): void {
    const { x, y, hue, kind } = r;
    const add = (
      angle: number,
      speed: number,
      color: string,
      maxLife: number,
      size: number,
      opts?: Partial<Pick<Spark, 'drag' | 'gravity' | 'strobe' | 'crackle'>>,
    ) => {
      if (this.sparks.length > 1400) return;
      this.sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife,
        size,
        color,
        drag: opts?.drag ?? 0.965,
        gravity: opts?.gravity ?? 0.048,
        strobe: opts?.strobe ?? false,
        crackle: opts?.crackle ?? false,
      });
    };

    const pickColor = (i: number) => hue[i % hue.length];
    this.onPop?.();

    switch (kind) {
      case 'heart': {
        for (let i = 0; i < 64; i++) {
          const t = (i / 64) * Math.PI * 2;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          const mag = 0.24 + Math.random() * 0.05;
          add(Math.atan2(hy, hx), Math.hypot(hx, hy) * mag, i % 3 === 0 ? '#fff4d6' : '#ff6b98', 82 + Math.random() * 22, 14, { gravity: 0.025, drag: 0.97 });
        }
        break;
      }
      case 'saturn': {
        for (let i = 0; i < 42; i++) {
          add((i / 42) * Math.PI * 2, 2.2 + Math.random() * 0.5, hue[0], 72, 13, { gravity: 0.03 });
        }
        const tilt = (Math.random() - 0.5) * 0.6;
        for (let i = 0; i < 48; i++) {
          const a = (i / 48) * Math.PI * 2;
          const rx = Math.cos(a) * 5.2;
          const ry = Math.sin(a) * 1.45;
          const tx = rx * Math.cos(tilt) - ry * Math.sin(tilt);
          const ty = rx * Math.sin(tilt) + ry * Math.cos(tilt);
          add(Math.atan2(ty, tx), Math.hypot(tx, ty), hue[1], 80, 11, { gravity: 0.02, drag: 0.96 });
        }
        break;
      }
      case 'willow': {
        for (let i = 0; i < 72; i++) {
          add(Math.random() * Math.PI * 2, 1.4 + Math.random() * 3.8, i % 2 ? '#ffdf9e' : '#ffbe5c', 110 + Math.random() * 30, 12, { drag: 0.955, gravity: 0.075 });
        }
        break;
      }
      case 'double': {
        for (let i = 0; i < 56; i++) add((i / 56) * Math.PI * 2, 4.4 + Math.random() * 0.6, pickColor(0), 74, 13);
        for (let i = 0; i < 36; i++) add((i / 36) * Math.PI * 2, 2.2 + Math.random() * 0.4, pickColor(1), 62, 11);
        break;
      }
      case 'strobe': {
        for (let i = 0; i < 76; i++) {
          add(Math.random() * Math.PI * 2, 1.2 + Math.random() * 4.2, pickColor(i), 86 + Math.random() * 24, 14, { strobe: true });
        }
        break;
      }
      case 'palm': {
        for (let arm = 0; arm < 8; arm++) {
          const base = (arm / 8) * Math.PI * 2;
          for (let j = 0; j < 7; j++) {
            add(base + (Math.random() - 0.5) * 0.14, 1.4 + j * 0.62, j < 3 ? '#fff3d2' : hue[1], 92, 15, { drag: 0.96, gravity: 0.068 });
          }
        }
        break;
      }
      case 'plum': {
        for (let p = 0; p < 5; p++) {
          const a = (p / 5) * Math.PI * 2 - Math.PI / 2;
          for (let j = 0; j < 11; j++) {
            const sp = 2.6 + Math.sin((j / 10) * Math.PI) * 2.1;
            add(a + ((j - 5) / 5) * 0.42, sp, pickColor(p), 78, 13);
          }
        }
        break;
      }
      case 'pinwheel': {
        for (let i = 0; i < 64; i++) {
          const a = (i / 64) * Math.PI * 2;
          const sp = 2.2 + (i % 8) * 0.44;
          add(a, sp, pickColor(i), 76, 12, { drag: 0.97 });
        }
        break;
      }
      case 'bouquet': {
        for (let i = 0; i < 84; i++) {
          add(Math.random() * Math.PI * 2, 1.5 + Math.random() * 4.2, pickColor(i), 68 + Math.random() * 28, 13, { crackle: i % 10 === 0 });
        }
        break;
      }
      case 'chrysanthemum':
      default: {
        for (let i = 0; i < 78; i++) {
          const a = (i / 78) * Math.PI * 2 + (Math.random() - 0.5) * 0.08;
          add(a, 3.6 + Math.random() * 1.4, pickColor(i), 76 + Math.random() * 18, 14, { drag: 0.962 });
        }
      }
    }
  }

  update(dt: number, now: number): void {
    const step = Math.min(2.2, dt / 16.67);
    const ctx = this.ctx;

    // Gentle fade trails using destination-out so underlying starry scene stays crystal clear
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = `rgba(0, 0, 0, ${0.22 * step})`;
    ctx.fillRect(0, 0, this.width, this.height);
    ctx.globalCompositeOperation = 'lighter';

    if (this.enabled && now >= this.nextLaunch) {
      this.launchRandom();
      if (Math.random() < (this.festivalMode ? 0.5 : 0.34)) {
        setTimeout(() => {
          if (this.enabled) this.launchRandom();
        }, 280);
      }
      this.nextLaunch = now + (this.festivalMode ? 900 + Math.random() * 900 : 1200 + Math.random() * 1500);
    }

    for (let i = this.rockets.length - 1; i >= 0; i--) {
      const r = this.rockets[i];
      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 9) r.trail.shift();
      r.x += r.vx * step;
      r.y += r.vy * step;
      r.vy += 0.075 * step;

      for (let t = 0; t < r.trail.length; t++) {
        const pt = r.trail[t];
        const alpha = (t + 1) / r.trail.length;
        ctx.globalAlpha = alpha * 0.7;
        ctx.drawImage(this.getGlowSprite('#ffe4a6'), pt.x - 6, pt.y - 6, 12, 12);
      }
      ctx.globalAlpha = 1;

      if (r.y <= r.targetY || r.vy >= -0.4) {
        this.detonate(r);
        this.rockets.splice(i, 1);
      }
    }

    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.life += step;
      if (s.life >= s.maxLife) {
        if (s.crackle && this.sparks.length < 1350) {
          for (let k = 0; k < 5; k++) {
            this.sparks.push({
              x: s.x,
              y: s.y,
              vx: Math.cos((k / 5) * Math.PI * 2) * 1.4,
              vy: Math.sin((k / 5) * Math.PI * 2) * 1.4,
              life: 0,
              maxLife: 20,
              size: 7,
              color: '#fff6d6',
              drag: 0.92,
              gravity: 0.04,
              strobe: true,
              crackle: false,
            });
          }
        }
        this.sparks.splice(i, 1);
        continue;
      }

      const d = Math.pow(s.drag, step);
      s.vx *= d;
      s.vy *= d;
      s.vy += s.gravity * step;
      s.x += s.vx * step;
      s.y += s.vy * step;

      const t = s.life / s.maxLife;
      let alpha = (1 - t) * (1 - t * 0.35);
      if (s.strobe) alpha *= Math.sin(s.life * 2.1) > -0.1 ? 1 : 0.15;
      if (alpha <= 0.02) continue;

      const sz = Math.max(4, s.size * 0.68 * (1 - t * 0.45));
      ctx.globalAlpha = Math.min(1, alpha);
      ctx.strokeStyle = s.color;
      ctx.lineWidth = Math.max(1.1, sz * 0.22);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - s.vx * 3.4, s.y - s.vy * 3.4);
      ctx.stroke();
      ctx.drawImage(this.getGlowSprite(s.color), s.x - sz / 2, s.y - sz / 2, sz, sz);
    }

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }
}
