import type { TreeStyle } from '../types';

function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

interface PineBough {
  angle: number;
  tier: number;
  y: number;
  radius: number;
  scale: number;
  tint: number;
}

interface OrnamentItem {
  angle: number;
  y: number;
  radius: number;
  kind: 'baubleGold' | 'baubleRed' | 'baublePink' | 'baubleBlue' | 'bowRed' | 'bowPink' | 'ginger' | 'peppermint' | 'cane' | 'snow';
  size: number;
  phase: number;
}

interface LightBulb {
  angle: number;
  y: number;
  radius: number;
  phase: number;
  color: string;
}

interface TreeParticle {
  angle: number;
  y: number;
  radius: number;
  size: number;
  phase: number;
  color: string;
  alpha: number;
}

interface TopperBurst {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
}

function makePineSprite(baseDark: string, baseMid: string, tipLight: string, snowTint?: string): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 104;
  c.height = 70;
  const g = c.getContext('2d')!;
  const rng = seeded(baseMid.charCodeAt(2) * 199 + baseDark.charCodeAt(1) * 43);
  g.translate(52, 16);

  // Soft interior shadow pad beneath each branch frond
  const pad = g.createRadialGradient(0, 22, 4, 0, 22, 36);
  pad.addColorStop(0, baseDark);
  pad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = pad;
  g.beginPath();
  g.ellipse(0, 22, 38, 18, 0, 0, Math.PI * 2);
  g.fill();

  // Organic radiating evergreen needles in 3 light passes
  const passes: Array<{ col: string; n: number; lw: number; maxLen: number }> = [
    { col: baseDark, n: 34, lw: 2.3, maxLen: 42 },
    { col: baseMid, n: 30, lw: 1.8, maxLen: 36 },
    { col: tipLight, n: 24, lw: 1.35, maxLen: 29 },
  ];
  g.lineCap = 'round';
  for (const p of passes) {
    g.strokeStyle = p.col;
    g.lineWidth = p.lw;
    for (let i = 0; i < p.n; i++) {
      const t = (i / (p.n - 1)) * 2 - 1;
      const a = Math.PI * 0.5 + t * 1.18 + (rng() - 0.5) * 0.22;
      const len = p.maxLen * (0.58 + (1 - Math.abs(t)) * 0.34 + rng() * 0.24);
      const sx = t * 14 + (rng() - 0.5) * 6;
      const sy = -2 + rng() * 6;
      g.beginPath();
      g.moveTo(sx, sy);
      g.quadraticCurveTo(sx + Math.cos(a) * len * 0.55, sy + Math.sin(a) * len * 0.48 + 3, sx + Math.cos(a) * len, sy + Math.sin(a) * len * 0.85);
      g.stroke();
    }
  }

  if (snowTint) {
    g.strokeStyle = snowTint;
    g.lineWidth = 1.6;
    for (let i = 0; i < 18; i++) {
      const t = (i / 17) * 2 - 1;
      const a = Math.PI * 0.5 + t * 1.05 + (rng() - 0.5) * 0.16;
      const len = 18 + rng() * 14;
      const sx = t * 12;
      g.beginPath();
      g.moveTo(sx + Math.cos(a) * len * 0.48, Math.sin(a) * len * 0.42);
      g.lineTo(sx + Math.cos(a) * len, Math.sin(a) * len * 0.78);
      g.stroke();
    }
  }
  return c;
}

function makeOrnamentSprites(): Record<OrnamentItem['kind'], HTMLCanvasElement> {
  const mk = (draw: (g: CanvasRenderingContext2D) => void) => {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    draw(c.getContext('2d')!);
    return c;
  };

  const bauble = (hi: string, mid: string, dark: string) =>
    mk((g) => {
      g.fillStyle = '#e7be6d';
      g.fillRect(26, 8, 12, 8);
      const grad = g.createRadialGradient(24, 24, 3, 32, 34, 22);
      grad.addColorStop(0, hi);
      grad.addColorStop(0.42, mid);
      grad.addColorStop(1, dark);
      g.fillStyle = grad;
      g.beginPath();
      g.arc(32, 35, 20, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(255,255,255,0.68)';
      g.beginPath();
      g.ellipse(24, 26, 5.5, 3.2, -0.6, 0, Math.PI * 2);
      g.fill();
    });

  const bow = (c1: string, c2: string, center: string) =>
    mk((g) => {
      g.fillStyle = c2;
      g.beginPath();
      g.moveTo(28, 30);
      g.lineTo(14, 54);
      g.lineTo(24, 49);
      g.closePath();
      g.moveTo(36, 30);
      g.lineTo(50, 54);
      g.lineTo(40, 49);
      g.closePath();
      g.fill();

      g.fillStyle = c1;
      g.beginPath();
      g.ellipse(19, 25, 13, 8.5, -0.35, 0, Math.PI * 2);
      g.ellipse(45, 25, 13, 8.5, 0.35, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = center;
      g.beginPath();
      g.arc(32, 26, 6.2, 0, Math.PI * 2);
      g.fill();
    });

  return {
    baubleGold: bauble('#fff8da', '#f2bd52', '#8f5b10'),
    baubleRed: bauble('#ffc6cc', '#cf2032', '#640812'),
    baublePink: bauble('#fff0f6', '#ed7aa8', '#8c2d56'),
    baubleBlue: bauble('#f0fcff', '#62b8e8', '#1c5686'),
    bowRed: bow('#d9293b', '#981020', '#ffcf74'),
    bowPink: bow('#f798ba', '#c95c84', '#fff0f6'),
    ginger: mk((g) => {
      g.fillStyle = '#c47b42';
      g.beginPath();
      g.arc(32, 18, 10, 0, Math.PI * 2);
      g.fill();
      g.lineWidth = 10;
      g.lineCap = 'round';
      g.strokeStyle = '#c47b42';
      g.beginPath();
      g.moveTo(15, 31);
      g.lineTo(49, 31);
      g.moveTo(32, 26);
      g.lineTo(32, 42);
      g.moveTo(32, 42);
      g.lineTo(22, 54);
      g.moveTo(32, 42);
      g.lineTo(42, 54);
      g.stroke();
      g.fillStyle = '#ffffff';
      g.fillRect(28, 30, 8, 2.6);
      g.beginPath();
      g.arc(28.5, 16, 1.8, 0, Math.PI * 2);
      g.arc(35.5, 16, 1.8, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#d92838';
      g.beginPath();
      g.arc(32, 37, 2.3, 0, Math.PI * 2);
      g.arc(32, 44, 2.3, 0, Math.PI * 2);
      g.fill();
    }),
    peppermint: mk((g) => {
      g.fillStyle = '#fff5f7';
      g.beginPath();
      g.arc(32, 32, 20, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#df2c3e';
      for (let i = 0; i < 6; i++) {
        g.beginPath();
        g.moveTo(32, 32);
        const a0 = (i / 6) * Math.PI * 2;
        g.arc(32, 32, 20, a0, a0 + 0.5);
        g.closePath();
        g.fill();
      }
      g.strokeStyle = 'rgba(255,255,255,0.6)';
      g.lineWidth = 2;
      g.beginPath();
      g.arc(32, 32, 18, 0, Math.PI * 2);
      g.stroke();
    }),
    cane: mk((g) => {
      g.lineCap = 'round';
      g.lineWidth = 9;
      g.strokeStyle = '#fff7f7';
      g.beginPath();
      g.moveTo(27, 54);
      g.lineTo(27, 22);
      g.arc(36, 22, 9, Math.PI, 0, false);
      g.stroke();
      g.setLineDash([6, 8]);
      g.strokeStyle = '#d82236';
      g.stroke();
      g.setLineDash([]);
    }),
    snow: mk((g) => {
      g.translate(32, 32);
      g.strokeStyle = '#dff6ff';
      g.lineWidth = 3.2;
      g.lineCap = 'round';
      for (let i = 0; i < 6; i++) {
        g.save();
        g.rotate((i / 6) * Math.PI * 2);
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(0, -21);
        g.moveTo(-5, -13);
        g.lineTo(0, -9);
        g.lineTo(5, -13);
        g.stroke();
        g.restore();
      }
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(0, 0, 4, 0, Math.PI * 2);
      g.fill();
    }),
  };
}

interface TreeData {
  boughs: PineBough[];
  ornaments: OrnamentItem[];
  bulbs: LightBulb[];
  particles: TreeParticle[];
}

function buildTreeData(style: TreeStyle): TreeData {
  const rng = seeded(style.length * 919 + style.charCodeAt(0) * 131 + style.charCodeAt(1) * 37);
  const isPine = style === 'classic' || style === 'frost' || style === 'velvet' || style === 'gingerbread';

  const boughs: PineBough[] = [];
  const ornaments: OrnamentItem[] = [];
  const bulbs: LightBulb[] = [];
  const particles: TreeParticle[] = [];

  if (isPine) {
    const tiers = 22;
    for (let t = 0; t < tiers; t++) {
      const f = t / (tiers - 1); // 0 bottom -> 1 top
      const y = f;
      const baseR = (1 - Math.pow(f, 0.92)) * 0.98 + 0.05;
      const count = Math.max(5, Math.round((1 - f * 0.72) * 26));
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + t * 0.58 + (rng() - 0.5) * 0.25;
        boughs.push({
          angle,
          tier: t,
          y: y + (rng() - 0.5) * 0.025,
          radius: baseR * (0.86 + rng() * 0.2),
          scale: (1.16 - f * 0.62) * (0.9 + rng() * 0.24),
          tint: rng(),
        });
      }
    }

    const ornKinds: Record<'classic' | 'frost' | 'velvet' | 'gingerbread', OrnamentItem['kind'][]> = {
      classic: ['baubleGold', 'baubleRed', 'bowRed', 'baubleGold', 'baubleRed'],
      frost: ['baubleBlue', 'snow', 'baubleBlue', 'snow', 'baubleGold'],
      velvet: ['baublePink', 'bowPink', 'baubleGold', 'baublePink', 'bowPink'],
      gingerbread: ['ginger', 'peppermint', 'cane', 'baubleGold', 'baubleRed'],
    };
    const pool = ornKinds[style];
    for (let i = 0; i < 62; i++) {
      const f = Math.pow(rng(), 0.72) * 0.92;
      const baseR = (1 - Math.pow(f, 0.92)) * 1.0 + 0.06;
      ornaments.push({
        angle: rng() * Math.PI * 2,
        y: 0.05 + f * 0.88,
        radius: baseR * 0.98,
        kind: pool[i % pool.length],
        size: 0.82 + rng() * 0.44,
        phase: rng() * Math.PI * 2,
      });
    }

    const bulbColors: Record<'classic' | 'frost' | 'velvet' | 'gingerbread', string[]> = {
      classic: ['#fff3bd', '#ffd166', '#ff8c66', '#ffe7a3'],
      frost: ['#f0fcff', '#a8e8ff', '#fff8e0', '#8fd3ff'],
      velvet: ['#fff0f5', '#ffb3cf', '#ffdf9e', '#ff8cb8'],
      gingerbread: ['#fff3c4', '#ffd070', '#ff8a73', '#ffe5a8'],
    };
    const bPool = bulbColors[style];
    for (let i = 0; i < 190; i++) {
      const f = i / 190;
      const angle = f * Math.PI * 2 * 11.5 + rng() * 0.3;
      const r = (1 - Math.pow(f, 0.94)) * 1.02 + 0.04;
      bulbs.push({
        angle,
        y: 0.04 + f * 0.92,
        radius: r * (0.94 + rng() * 0.1),
        phase: rng() * Math.PI * 2,
        color: bPool[i % bPool.length],
      });
    }
  } else {
    const pal: Record<'moonlight' | 'polaris' | 'nebula', string[]> = {
      moonlight: ['#fff8dc', '#ffdf91', '#f6ba4e', '#ffe8a8'],
      polaris: ['#f0feff', '#8beeff', '#3dcfff', '#b5f7ff'],
      nebula: ['#fff0fa', '#ff9cd1', '#ff64aa', '#ffd18e'],
    };
    const colors = pal[style];
    for (let i = 0; i < 1650; i++) {
      const f = Math.pow(rng(), 0.78);
      const coneR = (1 - Math.pow(f, 0.9)) * 0.98 + 0.02;
      const radialSpread = Math.sqrt(rng());
      particles.push({
        angle: rng() * Math.PI * 2,
        y: 0.02 + f * 0.96,
        radius: coneR * (0.4 + 0.65 * radialSpread),
        size: 1.4 + Math.pow(rng(), 2.2) * 5.2,
        phase: rng() * Math.PI * 2,
        color: colors[i % colors.length],
        alpha: 0.4 + rng() * 0.6,
      });
    }
  }

  return { boughs, ornaments, bulbs, particles };
}

function drawStar(g: CanvasRenderingContext2D, cx: number, cy: number, spikes: number, outerR: number, innerR: number, fill: string, glow: string): void {
  g.save();
  g.globalCompositeOperation = 'lighter';
  const rad = g.createRadialGradient(cx, cy, 0, cx, cy, outerR * 2.5);
  rad.addColorStop(0, glow);
  rad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = rad;
  g.beginPath();
  g.arc(cx, cy, outerR * 2.5, 0, Math.PI * 2);
  g.fill();
  g.restore();

  g.fillStyle = fill;
  g.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i / (spikes * 2)) * Math.PI * 2 - Math.PI / 2;
    if (i === 0) g.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    else g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
  }
  g.closePath();
  g.fill();
}

function drawTopper(g: CanvasRenderingContext2D, style: TreeStyle, cx: number, cy: number, s: number, boost: number): void {
  const pulse = 1 + boost * 0.35;
  switch (style) {
    case 'classic':
      drawStar(g, cx, cy, 5, s * 0.85 * pulse, s * 0.36 * pulse, '#ffe59c', 'rgba(255, 224, 130, 0.88)');
      drawStar(g, cx, cy, 5, s * 0.48, s * 0.2, '#fff9e0', 'rgba(255,255,255,0.7)');
      break;
    case 'frost': {
      g.save();
      g.globalCompositeOperation = 'lighter';
      const glow = g.createRadialGradient(cx, cy, 0, cx, cy, s * 2.1 * pulse);
      glow.addColorStop(0, 'rgba(210, 246, 255, 0.85)');
      glow.addColorStop(1, 'rgba(130, 210, 255, 0)');
      g.fillStyle = glow;
      g.beginPath();
      g.arc(cx, cy, s * 2.1 * pulse, 0, Math.PI * 2);
      g.fill();
      g.restore();

      g.save();
      g.translate(cx, cy);
      g.strokeStyle = '#eefaff';
      g.lineWidth = Math.max(2.4, s * 0.12);
      g.lineCap = 'round';
      for (let i = 0; i < 6; i++) {
        g.save();
        g.rotate((i / 6) * Math.PI * 2);
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(0, -s * 0.9 * pulse);
        g.moveTo(-s * 0.24, -s * 0.56);
        g.lineTo(0, -s * 0.36);
        g.lineTo(s * 0.24, -s * 0.56);
        g.stroke();
        g.restore();
      }
      g.restore();
      break;
    }
    case 'velvet': {
      g.save();
      g.translate(cx, cy + s * 0.08);
      g.shadowColor = 'rgba(0,0,0,0.45)';
      g.shadowBlur = 12;
      const tailG = g.createLinearGradient(0, 0, 0, s * 1.15);
      tailG.addColorStop(0, '#c84878');
      tailG.addColorStop(1, '#781f42');
      g.fillStyle = tailG;
      g.beginPath();
      g.moveTo(-s * 0.18, s * 0.1);
      g.lineTo(-s * 0.68, s * 1.18);
      g.lineTo(-s * 0.28, s * 0.96);
      g.lineTo(-s * 0.12, s * 0.14);
      g.closePath();
      g.moveTo(s * 0.18, s * 0.1);
      g.lineTo(s * 0.68, s * 1.18);
      g.lineTo(s * 0.28, s * 0.96);
      g.lineTo(s * 0.12, s * 0.14);
      g.closePath();
      g.fill();

      const loopL = g.createRadialGradient(-s * 0.62, -s * 0.18, s * 0.08, -s * 0.56, -s * 0.08, s * 0.62);
      loopL.addColorStop(0, '#ffd8e8');
      loopL.addColorStop(0.45, '#ec76a4');
      loopL.addColorStop(1, '#942854');
      g.fillStyle = loopL;
      g.beginPath();
      g.ellipse(-s * 0.56, -s * 0.08, s * 0.56, s * 0.34, -0.34, 0, Math.PI * 2);
      g.fill();

      const loopR = g.createRadialGradient(s * 0.5, -s * 0.18, s * 0.08, s * 0.56, -s * 0.08, s * 0.62);
      loopR.addColorStop(0, '#ffd8e8');
      loopR.addColorStop(0.45, '#ec76a4');
      loopR.addColorStop(1, '#942854');
      g.fillStyle = loopR;
      g.beginPath();
      g.ellipse(s * 0.56, -s * 0.08, s * 0.56, s * 0.34, 0.34, 0, Math.PI * 2);
      g.fill();

      // Inner dark velvet fold crease
      g.strokeStyle = 'rgba(84, 16, 44, 0.55)';
      g.lineWidth = Math.max(1.5, s * 0.08);
      g.beginPath();
      g.moveTo(-s * 0.58, -s * 0.04);
      g.lineTo(-s * 0.18, s * 0.02);
      g.moveTo(s * 0.58, -s * 0.04);
      g.lineTo(s * 0.18, s * 0.02);
      g.stroke();

      const knotG = g.createRadialGradient(-s * 0.06, -s * 0.06, s * 0.04, 0, 0, s * 0.28);
      knotG.addColorStop(0, '#fff2f8');
      knotG.addColorStop(0.55, '#f08db4');
      knotG.addColorStop(1, '#9c2c5a');
      g.fillStyle = knotG;
      g.beginPath();
      g.arc(0, 0, s * 0.24, 0, Math.PI * 2);
      g.fill();
      g.restore();
      break;
    }
    case 'gingerbread': {
      const w = s * 1.48;
      const h = s * 1.15;
      g.save();
      g.translate(cx, cy + h * 0.14);
      g.shadowColor = 'rgba(255, 200, 108, 0.5)';
      g.shadowBlur = 16;
      const wallG = g.createLinearGradient(-w * 0.44, -h * 0.28, w * 0.44, h * 0.44);
      wallG.addColorStop(0, '#bd6f3a');
      wallG.addColorStop(1, '#753918');
      g.fillStyle = wallG;
      g.fillRect(-w * 0.44, -h * 0.28, w * 0.88, h * 0.72);
      g.fillStyle = '#5c2a10';
      g.beginPath();
      g.moveTo(-w * 0.62, -h * 0.22);
      g.lineTo(0, -h * 0.98);
      g.lineTo(w * 0.62, -h * 0.22);
      g.closePath();
      g.fill();
      const iceG = g.createLinearGradient(0, -h * 1.02, 0, -h * 0.06);
      iceG.addColorStop(0, '#ffffff');
      iceG.addColorStop(1, '#f2dfc8');
      g.fillStyle = iceG;
      g.beginPath();
      g.moveTo(-w * 0.64, -h * 0.22);
      g.lineTo(0, -h * 1.02);
      g.lineTo(w * 0.64, -h * 0.22);
      g.lineTo(w * 0.42, -h * 0.08);
      g.lineTo(w * 0.18, -h * 0.22);
      g.lineTo(0, -h * 0.06);
      g.lineTo(-w * 0.2, -h * 0.22);
      g.lineTo(-w * 0.44, -h * 0.08);
      g.closePath();
      g.fill();
      g.fillStyle = '#ffd982';
      g.beginPath();
      g.roundRect(-w * 0.14, 0, w * 0.28, h * 0.44, [8, 8, 0, 0]);
      g.fill();
      g.beginPath();
      g.arc(0, -h * 0.52, w * 0.11, 0, Math.PI * 2);
      g.fill();
      g.restore();
      break;
    }
    case 'moonlight': {
      g.save();
      g.globalCompositeOperation = 'lighter';
      const mg = g.createRadialGradient(cx, cy, 2, cx, cy, s * 2.2 * pulse);
      mg.addColorStop(0, 'rgba(255, 232, 162, 0.85)');
      mg.addColorStop(1, 'rgba(255, 232, 162, 0)');
      g.fillStyle = mg;
      g.beginPath();
      g.arc(cx, cy, s * 2.2 * pulse, 0, Math.PI * 2);
      g.fill();
      g.restore();
      // Crescent moon
      g.fillStyle = '#ffebb3';
      g.beginPath();
      g.arc(cx, cy, s * 0.72, 0.3, Math.PI * 1.85);
      g.arc(cx + s * 0.28, cy - s * 0.12, s * 0.58, Math.PI * 1.8, 0.38, true);
      g.closePath();
      g.fill();
      drawStar(g, cx + s * 0.35, cy - s * 0.22, 4, s * 0.32, s * 0.11, '#fffdf2', 'rgba(255, 240, 180, 0.7)');
      break;
    }
    case 'polaris':
      drawStar(g, cx, cy, 8, s * 0.96 * pulse, s * 0.24 * pulse, '#e8fcff', 'rgba(105, 235, 255, 0.92)');
      drawStar(g, cx, cy, 4, s * 1.25 * pulse, s * 0.14 * pulse, '#ffffff', 'rgba(165, 248, 255, 0.5)');
      break;
    case 'nebula':
      drawStar(g, cx, cy, 6, s * 0.95 * pulse, s * 0.3 * pulse, '#ffe8f5', 'rgba(255, 130, 198, 0.9)');
      drawStar(g, cx, cy, 4, s * 1.1 * pulse, s * 0.18 * pulse, '#fff7d4', 'rgba(255, 204, 150, 0.5)');
      break;
  }
}

export class TreeRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private style: TreeStyle = 'classic';
  private dataCache = new Map<TreeStyle, TreeData>();
  private pineSprites: Record<'classic' | 'frost' | 'velvet' | 'gingerbread', HTMLCanvasElement>;
  private ornSprites: Record<OrnamentItem['kind'], HTMLCanvasElement>;
  private rotY = 0;
  private velY = 0;
  private lightWave = -1; // -1 inactive, 0..1.4 sweeping bottom -> top
  private bursts: TopperBurst[] = [];
  private w = 640;
  private h = 720;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('2D context unavailable');
    this.ctx = ctx;
    this.pineSprites = {
      classic: makePineSprite('#0c2918', '#1c4d2c', '#3d7a49', 'rgba(220,238,255,0.22)'),
      frost: makePineSprite('#16314a', '#2c587a', '#6ea4c9', 'rgba(232,248,255,0.78)'),
      velvet: makePineSprite('#4a1c32', '#823456', '#c46c92', 'rgba(255,222,238,0.68)'),
      gingerbread: makePineSprite('#12301b', '#235730', '#48824e', 'rgba(255,244,228,0.42)'),
    };
    this.ornSprites = makeOrnamentSprites();
    this.resize();
    this.canvas.classList.add('ready');
  }

  resize(): void {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = Math.max(240, rect.width || 600);
    this.h = Math.max(280, rect.height || 680);
    this.canvas.width = Math.round(this.w * dpr);
    this.canvas.height = Math.round(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  setStyle(style: TreeStyle): void {
    this.style = style;
  }

  getStyle(): TreeStyle {
    return this.style;
  }

  addSpin(deltaRad: number): void {
    this.velY += deltaRad;
  }

  setRotationDelta(deltaRad: number): void {
    this.rotY += deltaRad;
    this.velY = deltaRad * 0.6;
  }

  triggerLightUp(): void {
    this.lightWave = 0;
  }

  private getData(style: TreeStyle): TreeData {
    let d = this.dataCache.get(style);
    if (!d) {
      d = buildTreeData(style);
      this.dataCache.set(style, d);
    }
    return d;
  }

  private renderTo(ctx: CanvasRenderingContext2D, style: TreeStyle, w: number, h: number, timeSec: number, rotY: number, wave: number): void {
    ctx.clearRect(0, 0, w, h);
    const data = this.getData(style);
    const cx = w * 0.5;
    const baseY = h * 0.87;
    const treeH = h * 0.69;
    const maxR = w * 0.34;
    const isPine = style === 'classic' || style === 'frost' || style === 'velvet' || style === 'gingerbread';

    const proj = (angle: number, yNorm: number, rNorm: number) => {
      const a = angle + rotY;
      const sx = Math.sin(a);
      const cz = Math.cos(a); // +1 front, -1 back
      const depth = cz;
      const px = cx + sx * rNorm * maxR;
      const py = baseY - yNorm * treeH + cz * (1 - yNorm * 0.55) * maxR * 0.14;
      return { px, py, depth, sx };
    };

    const waveBoostAt = (yNorm: number) => {
      if (wave < 0) return 0;
      const dist = Math.abs(yNorm - wave);
      return Math.max(0, 1 - dist / 0.2);
    };

    if (isPine) {
      // Soft ambient trunk & grounded shadow cone so zero gaps ever appear
      const trunkW = maxR * 0.13;
      ctx.fillStyle = style === 'velvet' ? '#3a1a28' : '#332014';
      ctx.fillRect(cx - trunkW * 0.5, baseY - treeH * 0.08, trunkW, treeH * 0.16);

      const coreColors: Record<'classic' | 'frost' | 'velvet' | 'gingerbread', [string, string]> = {
        classic: ['#071c10', '#123820'],
        frost: ['#0e253b', '#1c4261'],
        velvet: ['#311120', '#5e223d'],
        gingerbread: ['#0b2213', '#194024'],
      };
      const [cDark, cMid] = coreColors[style];
      const coreGrad = ctx.createLinearGradient(cx - maxR, baseY, cx + maxR, baseY - treeH);
      coreGrad.addColorStop(0, cDark);
      coreGrad.addColorStop(0.55, cMid);
      coreGrad.addColorStop(1, cDark);
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.moveTo(cx, baseY - treeH * 1.01);
      ctx.lineTo(cx - maxR * 0.86, baseY + treeH * 0.02);
      ctx.lineTo(cx + maxR * 0.86, baseY + treeH * 0.02);
      ctx.closePath();
      ctx.fill();

      // Depth-sorted boughs, garlands, ornaments, lights
      type DrawItem = { depth: number; draw: () => void };
      const drawList: DrawItem[] = [];
      const sprite = this.pineSprites[style];

      for (const b of data.boughs) {
        const p = proj(b.angle, b.y, b.radius);
        drawList.push({
          depth: p.depth,
          draw: () => {
            const bw = maxR * 0.44 * b.scale;
            const bh = bw * 0.68;
            ctx.save();
            ctx.translate(p.px, p.py);
            ctx.rotate(p.sx * 0.22);
            const lit = 0.68 + 0.32 * (p.depth * 0.5 + 0.5) + waveBoostAt(b.y) * 0.35;
            ctx.globalAlpha = Math.min(1, lit);
            ctx.drawImage(sprite, -bw * 0.5, -bh * 0.42, bw, bh);
            ctx.restore();
          },
        });
      }

      // Helical garland strand segments
      const garlandColor = style === 'frost' ? 'rgba(220,246,255,0.88)' : style === 'velvet' ? 'rgba(255,214,230,0.88)' : 'rgba(255, 224, 152, 0.85)';
      const strandPts = 140;
      for (let i = 0; i < strandPts; i++) {
        const f = i / strandPts;
        const angle = f * Math.PI * 2 * 5.2;
        const r = (1 - Math.pow(f, 0.94)) * 1.03 + 0.04;
        const y = 0.05 + f * 0.87 + Math.sin(f * Math.PI * 26) * 0.012;
        const p = proj(angle, y, r);
        if (p.depth < -0.15) continue;
        drawList.push({
          depth: p.depth + 0.08,
          draw: () => {
            ctx.fillStyle = style === 'gingerbread' && i % 2 === 0 ? '#ff6978' : garlandColor;
            ctx.globalAlpha = 0.5 + 0.5 * p.depth;
            ctx.beginPath();
            ctx.arc(p.px, p.py, Math.max(1.8, (maxR * 0.016) * (0.8 + 0.3 * p.depth)), 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
          },
        });
      }

      // Ornaments
      for (const o of data.ornaments) {
        const p = proj(o.angle, o.y, o.radius);
        if (p.depth < -0.25) continue;
        drawList.push({
          depth: p.depth + 0.14,
          draw: () => {
            const os = maxR * 0.128 * o.size * (0.78 + 0.25 * (p.depth * 0.5 + 0.5));
            const spr = this.ornSprites[o.kind];
            ctx.drawImage(spr, p.px - os * 0.5, p.py - os * 0.5, os, os);
          },
        });
      }

      // Fairy lights (additive twinkle)
      for (const l of data.bulbs) {
        const p = proj(l.angle, l.y, l.radius);
        if (p.depth < -0.3) continue;
        drawList.push({
          depth: p.depth + 0.22,
          draw: () => {
            const tw = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(timeSec * 3.1 + l.phase));
            const boost = waveBoostAt(l.y);
            const r = maxR * (0.044 + boost * 0.032) * (0.65 + 0.35 * (p.depth * 0.5 + 0.5));
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            const g = ctx.createRadialGradient(p.px, p.py, 0, p.px, p.py, r);
            g.addColorStop(0, '#ffffff');
            g.addColorStop(0.28, l.color);
            g.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.globalAlpha = Math.min(1, tw * 0.85 + boost * 0.9);
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(p.px, p.py, r, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          },
        });
      }

      drawList.sort((a, b) => a.depth - b.depth);
      for (const item of drawList) item.draw();
    } else {
      // Luminous Particle & Spiral Ribbon Trees (moonlight, polaris, nebula)
      const coreTint =
        style === 'moonlight'
          ? 'rgba(255, 206, 98, 0.22)'
          : style === 'polaris'
            ? 'rgba(62, 210, 255, 0.22)'
            : 'rgba(255, 108, 182, 0.22)';
      const coneGlow = ctx.createLinearGradient(cx, baseY - treeH, cx, baseY);
      coneGlow.addColorStop(0, 'rgba(255,255,255,0.28)');
      coneGlow.addColorStop(0.55, coreTint);
      coneGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = coneGlow;
      ctx.beginPath();
      ctx.moveTo(cx, baseY - treeH * 1.02);
      ctx.lineTo(cx - maxR * 0.88, baseY);
      ctx.lineTo(cx + maxR * 0.88, baseY);
      ctx.closePath();
      ctx.fill();

      // 3 intertwined glowing spiral ribbons
      const ribbonColors =
        style === 'moonlight'
          ? ['#ffebb0', '#ffd068', '#fff8e2']
          : style === 'polaris'
            ? ['#a6f3ff', '#45d4ff', '#e8fdff']
            : ['#ffc2e2', '#ff64ad', '#ffdf9e'];

      for (let rIdx = 0; rIdx < 3; rIdx++) {
        const offset = (rIdx / 3) * Math.PI * 2;
        ctx.strokeStyle = ribbonColors[rIdx];
        ctx.lineWidth = rIdx === 0 ? Math.max(3, maxR * 0.022) : Math.max(2, maxR * 0.012);
        ctx.beginPath();
        let started = false;
        for (let i = 0; i <= 150; i++) {
          const f = i / 150;
          const a = offset + f * Math.PI * 2 * 4.5 + timeSec * 0.16;
          const rad = (1 - Math.pow(f, 0.92)) * 1.02 + 0.02;
          const p = proj(a, f * 0.97, rad);
          if (!started) {
            ctx.moveTo(p.px, p.py);
            started = true;
          } else {
            ctx.lineTo(p.px, p.py);
          }
        }
        ctx.globalAlpha = 0.65;
        ctx.stroke();
      }

      // Depth-sorted luminous bokeh particles
      for (const pt of data.particles) {
        const p = proj(pt.angle + timeSec * 0.06, pt.y, pt.radius);
        const tw = 0.55 + 0.45 * Math.sin(timeSec * 2.8 + pt.phase);
        const boost = waveBoostAt(pt.y);
        const sz = pt.size * (0.68 + 0.42 * (p.depth * 0.5 + 0.5)) * (1 + boost * 0.7);
        ctx.globalAlpha = Math.min(1, pt.alpha * tw * (0.52 + 0.48 * (p.depth * 0.5 + 0.5)) + boost * 0.8);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(p.px, p.py, sz, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Tree topper
    const topperBoost = wave >= 0.9 ? 1 - Math.abs(wave - 1.05) * 2.2 : 0;
    drawTopper(ctx, style, cx, baseY - treeH * 1.02, maxR * 0.24, Math.max(0, topperBoost));
  }

  update(dt: number, timeSec: number): void {
    const step = Math.min(2.2, dt / 16.67);
    this.rotY += (this.velY + 0.0022) * step;
    this.velY *= Math.pow(0.92, step);

    if (this.lightWave >= 0) {
      const prev = this.lightWave;
      this.lightWave += 0.016 * step;
      if (prev < 0.96 && this.lightWave >= 0.96) {
        const cx = this.w * 0.5;
        const topY = this.h * 0.87 - this.h * 0.69 * 1.02;
        for (let i = 0; i < 42; i++) {
          const a = Math.random() * Math.PI * 2;
          const sp = 1.6 + Math.random() * 4.5;
          this.bursts.push({
            x: cx,
            y: topY,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp - 1.2,
            life: 0,
            maxLife: 38 + Math.random() * 24,
            color: i % 2 === 0 ? '#fff6d6' : '#ffcf70',
          });
        }
      }
      if (this.lightWave > 1.35) this.lightWave = -1;
    }

    this.renderTo(this.ctx, this.style, this.w, this.h, timeSec, this.rotY, this.lightWave);

    // Topper burst sparkles
    if (this.bursts.length > 0) {
      this.ctx.save();
      this.ctx.globalCompositeOperation = 'lighter';
      for (let i = this.bursts.length - 1; i >= 0; i--) {
        const b = this.bursts[i];
        b.life += step;
        if (b.life >= b.maxLife) {
          this.bursts.splice(i, 1);
          continue;
        }
        b.vx *= Math.pow(0.95, step);
        b.vy += 0.08 * step;
        b.x += b.vx * step;
        b.y += b.vy * step;
        this.ctx.globalAlpha = 1 - b.life / b.maxLife;
        this.ctx.fillStyle = b.color;
        this.ctx.beginPath();
        this.ctx.arc(b.x, b.y, 3.2, 0, Math.PI * 2);
        this.ctx.fill();
      }
      this.ctx.restore();
    }
  }

  renderThumb(style: TreeStyle): string {
    const c = document.createElement('canvas');
    c.width = 160;
    c.height = 120;
    const g = c.getContext('2d')!;
    const bg = g.createRadialGradient(80, 68, 8, 80, 68, 86);
    bg.addColorStop(0, '#132a48');
    bg.addColorStop(1, '#061224');
    g.fillStyle = bg;
    g.fillRect(0, 0, 160, 120);
    this.renderTo(g, style, 160, 120, 1.5, 0.3, -1);
    return c.toDataURL('image/webp', 0.85);
  }
}
