interface Flake {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  wobble: number;
  alpha: number;
}

interface Bokeh {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  color: string;
}

interface FloatingCandy {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  rot: number;
  vr: number;
  kind: 'peppermint' | 'cane' | 'toffee' | 'star';
  color: string;
}

interface Confetti {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rot: number;
  vr: number;
  life: number;
  maxLife: number;
  color: string;
}

const CANDY_COLORS = ['#ff6b8b', '#ffd166', '#ffffff', '#7ce8ff', '#ff9f43', '#ff85c0'];

export class WeatherEngine {
  private driftCanvas: HTMLCanvasElement;
  private dctx: CanvasRenderingContext2D;
  private weatherCanvas: HTMLCanvasElement;
  private wctx: CanvasRenderingContext2D;
  private width = 1280;
  private height = 720;
  private dpr = 1;
  private enabled = true;
  private farSnow: Flake[] = [];
  private nearSnow: Flake[] = [];
  private bokeh: Bokeh[] = [];
  private candies: FloatingCandy[] = [];
  private confetti: Confetti[] = [];

  constructor(driftCanvas: HTMLCanvasElement, weatherCanvas: HTMLCanvasElement) {
    this.driftCanvas = driftCanvas;
    this.weatherCanvas = weatherCanvas;
    const dctx = driftCanvas.getContext('2d');
    const wctx = weatherCanvas.getContext('2d');
    if (!dctx || !wctx) throw new Error('2D context unavailable');
    this.dctx = dctx;
    this.wctx = wctx;
    this.resize();
    this.seed();
  }

  resize(): void {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    for (const [c, ctx] of [
      [this.driftCanvas, this.dctx],
      [this.weatherCanvas, this.wctx],
    ] as const) {
      c.width = Math.round(this.width * this.dpr);
      c.height = Math.round(this.height * this.dpr);
      c.style.width = `${this.width}px`;
      c.style.height = `${this.height}px`;
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }
  }

  private seed(): void {
    this.farSnow = [];
    this.nearSnow = [];
    this.bokeh = [];
    this.candies = [];

    for (let i = 0; i < 64; i++) {
      this.farSnow.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        r: 1.0 + Math.random() * 1.9,
        vx: -0.25 + Math.random() * 0.5,
        vy: 0.45 + Math.random() * 0.7,
        wobble: Math.random() * Math.PI * 2,
        alpha: 0.35 + Math.random() * 0.4,
      });
    }

    for (let i = 0; i < 58; i++) {
      this.nearSnow.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        r: 1.8 + Math.random() * 3.1,
        vx: -0.35 + Math.random() * 0.7,
        vy: 0.9 + Math.random() * 1.5,
        wobble: Math.random() * Math.PI * 2,
        alpha: 0.55 + Math.random() * 0.42,
      });
    }

    const bColors = ['rgba(255,224,158,', 'rgba(200,232,255,', 'rgba(255,244,218,'];
    for (let i = 0; i < 20; i++) {
      this.bokeh.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height * 0.72,
        r: 4 + Math.random() * 14,
        phase: Math.random() * Math.PI * 2,
        speed: 0.5 + Math.random() * 1.2,
        color: bColors[i % bColors.length],
      });
    }

    const kinds: FloatingCandy['kind'][] = ['peppermint', 'cane', 'toffee', 'star'];
    for (let i = 0; i < 11; i++) {
      this.candies.push(this.spawnCandy(kinds[i % kinds.length], Math.random() * this.height));
    }
  }

  private spawnCandy(kind: FloatingCandy['kind'], y = -36): FloatingCandy {
    return {
      x: 50 + Math.random() * Math.max(200, this.width - 100),
      y,
      vx: -0.25 + Math.random() * 0.5,
      vy: 0.25 + Math.random() * 0.4,
      r: 15 + Math.random() * 7,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.015,
      kind,
      color: ['#d92b3f', '#f25c84', '#e6a542'][Math.floor(Math.random() * 3)],
    };
  }

  setEnabled(on: boolean): void {
    this.enabled = on;
  }

  hitTestAndPopCandy(x: number, y: number): boolean {
    if (!this.enabled) return false;
    for (let i = 0; i < this.candies.length; i++) {
      const c = this.candies[i];
      if (Math.hypot(x - c.x, y - c.y) <= c.r + 16) {
        this.emitConfetti(c.x, c.y, 118);
        this.candies[i] = this.spawnCandy(c.kind, -40);
        return true;
      }
    }
    return false;
  }

  scatterSparks(x: number, y: number, count = 90): void {
    this.emitConfetti(x, y, count);
  }

  private emitConfetti(x: number, y: number, count: number): void {
    for (let i = 0; i < count; i++) {
      if (this.confetti.length > 520) break;
      const a = Math.random() * Math.PI * 2;
      const sp = 1.6 + Math.random() * 6.8;
      this.confetti.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 2.2,
        w: 4 + Math.random() * 5,
        h: 3 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.25,
        life: 0,
        maxLife: 48 + Math.random() * 38,
        color: CANDY_COLORS[i % CANDY_COLORS.length],
      });
    }
  }

  private drawCandy(ctx: CanvasRenderingContext2D, c: FloatingCandy): void {
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(c.rot);

    // Subtle soft glow
    const g = ctx.createRadialGradient(0, 0, 2, 0, 0, c.r * 1.9);
    g.addColorStop(0, 'rgba(255, 224, 168, 0.28)');
    g.addColorStop(1, 'rgba(255, 224, 168, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, c.r * 1.9, 0, Math.PI * 2);
    ctx.fill();

    if (c.kind === 'peppermint') {
      ctx.fillStyle = '#fff5f7';
      ctx.beginPath();
      ctx.arc(0, 0, c.r * 0.72, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e02c40';
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        const a0 = (i / 6) * Math.PI * 2;
        ctx.arc(0, 0, c.r * 0.72, a0, a0 + 0.52);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.beginPath();
      ctx.arc(-c.r * 0.22, -c.r * 0.22, c.r * 0.16, 0, Math.PI * 2);
      ctx.fill();
    } else if (c.kind === 'cane') {
      ctx.lineWidth = c.r * 0.34;
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#fff7f7';
      ctx.beginPath();
      ctx.moveTo(0, c.r * 0.85);
      ctx.lineTo(0, -c.r * 0.3);
      ctx.arc(c.r * 0.32, -c.r * 0.3, c.r * 0.32, Math.PI, 0, false);
      ctx.stroke();
      ctx.setLineDash([4, 5]);
      ctx.strokeStyle = '#d92136';
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (c.kind === 'toffee') {
      ctx.fillStyle = c.color;
      ctx.beginPath();
      ctx.moveTo(-c.r * 1.0, -c.r * 0.36);
      ctx.lineTo(-c.r * 0.45, 0);
      ctx.lineTo(-c.r * 1.0, c.r * 0.36);
      ctx.closePath();
      ctx.moveTo(c.r * 1.0, -c.r * 0.36);
      ctx.lineTo(c.r * 0.45, 0);
      ctx.lineTo(c.r * 1.0, c.r * 0.36);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.roundRect(-c.r * 0.52, -c.r * 0.38, c.r * 1.04, c.r * 0.76, 6);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,235,190,0.65)';
      ctx.fillRect(-c.r * 0.42, -c.r * 0.08, c.r * 0.84, c.r * 0.16);
    } else {
      ctx.fillStyle = '#ffdf95';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? c.r * 0.76 : c.r * 0.34;
        const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  }

  update(dt: number, nowSec: number): void {
    const step = Math.min(2.2, dt / 16.67);
    this.dctx.clearRect(0, 0, this.width, this.height);
    this.wctx.clearRect(0, 0, this.width, this.height);

    // Subtle bokeh sparkles always gently glow
    for (const b of this.bokeh) {
      const tw = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(nowSec * b.speed + b.phase));
      const g = this.dctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      g.addColorStop(0, `${b.color}${0.38 * tw})`);
      g.addColorStop(1, `${b.color}0)`);
      this.dctx.fillStyle = g;
      this.dctx.beginPath();
      this.dctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      this.dctx.fill();
    }

    if (this.enabled) {
      for (const f of this.farSnow) {
        f.wobble += 0.014 * step;
        f.x += (f.vx + Math.sin(f.wobble) * 0.26) * step;
        f.y += f.vy * step;
        if (f.y > this.height + 10) {
          f.y = -10;
          f.x = Math.random() * this.width;
        }
        if (f.x < -10) f.x = this.width + 10;
        if (f.x > this.width + 10) f.x = -10;
        this.dctx.fillStyle = `rgba(232, 244, 255, ${f.alpha})`;
        this.dctx.beginPath();
        this.dctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        this.dctx.fill();
      }

      for (const c of this.candies) {
        c.x += (c.vx + Math.sin(nowSec * 0.9 + c.rot) * 0.16) * step;
        c.y += c.vy * step;
        c.rot += c.vr * step;
        if (c.y > this.height + 40) {
          c.y = -40;
          c.x = 50 + Math.random() * Math.max(200, this.width - 100);
        }
        this.drawCandy(this.wctx, c);
      }

      for (const f of this.nearSnow) {
        f.wobble += 0.02 * step;
        f.x += (f.vx + Math.sin(f.wobble) * 0.44) * step;
        f.y += f.vy * step;
        if (f.y > this.height + 12) {
          f.y = -12;
          f.x = Math.random() * this.width;
        }
        if (f.x < -12) f.x = this.width + 12;
        if (f.x > this.width + 12) f.x = -12;
        const grad = this.wctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
        grad.addColorStop(0, `rgba(255, 255, 255, ${f.alpha})`);
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        this.wctx.fillStyle = grad;
        this.wctx.beginPath();
        this.wctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        this.wctx.fill();
      }
    }

    // Confetti bursts play regardless of snow toggle
    for (let i = this.confetti.length - 1; i >= 0; i--) {
      const p = this.confetti[i];
      p.life += step;
      if (p.life >= p.maxLife) {
        this.confetti.splice(i, 1);
        continue;
      }
      p.vx *= Math.pow(0.97, step);
      p.vy += 0.14 * step;
      p.x += p.vx * step;
      p.y += p.vy * step;
      p.rot += p.vr * step;
      const alpha = 1 - p.life / p.maxLife;
      this.wctx.save();
      this.wctx.translate(p.x, p.y);
      this.wctx.rotate(p.rot);
      this.wctx.globalAlpha = Math.max(0, alpha);
      this.wctx.fillStyle = p.color;
      this.wctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      this.wctx.restore();
    }
  }
}
