import type { TreeMeta } from '../types';

type GiftPalette = TreeMeta['giftPalette'];

const PALETTE_SWATCHES: Record<GiftPalette, Array<{ box: string; side: string; ribbon: string }>> = {
  classic: [
    { box: '#b81d2c', side: '#7d0f1a', ribbon: '#f6d282' },
    { box: '#1f5e3b', side: '#133d26', ribbon: '#e6b85c' },
    { box: '#f1e3c4', side: '#cbb68e', ribbon: '#b81d2c' },
    { box: '#264f8a', side: '#163159', ribbon: '#ffdf9e' },
  ],
  frost: [
    { box: '#4f90cc', side: '#2b598a', ribbon: '#e8f7ff' },
    { box: '#dceeff', side: '#a3c6e8', ribbon: '#4f90cc' },
    { box: '#5b66b8', side: '#333b7a', ribbon: '#c7eaff' },
    { box: '#2e6f8e', side: '#1b475c', ribbon: '#e8f7ff' },
  ],
  velvet: [
    { box: '#d96f98', side: '#9a3c62', ribbon: '#fff0f6' },
    { box: '#f5dbe5', side: '#cca4b4', ribbon: '#c94c7a' },
    { box: '#9e3860', side: '#661d3a', ribbon: '#ffdf9e' },
    { box: '#b86c9c', side: '#7a3e64', ribbon: '#fff0f6' },
  ],
  moonlight: [
    { box: '#e8b954', side: '#a67a21', ribbon: '#fff6da' },
    { box: '#fff2d0', side: '#d4be8c', ribbon: '#d49d35' },
    { box: '#38588c', side: '#1f3459', ribbon: '#ffe29c' },
    { box: '#c88c38', side: '#845618', ribbon: '#fff6da' },
  ],
  gingerbread: [
    { box: '#b82534', side: '#7a121d', ribbon: '#fff5e8' },
    { box: '#a86434', side: '#6e3d1a', ribbon: '#fff3dc' },
    { box: '#246640', side: '#143f26', ribbon: '#ffcf76' },
    { box: '#f5e1c2', side: '#c9af87', ribbon: '#c82b3a' },
  ],
  polaris: [
    { box: '#248db8', side: '#125573', ribbon: '#e4fcff' },
    { box: '#b8f0ff', side: '#70b7cf', ribbon: '#196f96' },
    { box: '#1f4f80', side: '#102e4f', ribbon: '#9cf0ff' },
    { box: '#3ca8a8', side: '#1f6868', ribbon: '#e4fcff' },
  ],
  nebula: [
    { box: '#d94d90', side: '#912257', ribbon: '#ffe9f4' },
    { box: '#6e3c8f', side: '#411f59', ribbon: '#ffb8dd' },
    { box: '#ffbfd9', side: '#c97e9e', ribbon: '#b52f72' },
    { box: '#b84276', side: '#732045', ribbon: '#ffdf9e' },
  ],
};

/* ------------------------------------------------------------------ */
/* Colour helpers                                                       */
/* ------------------------------------------------------------------ */

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** Mix a hex colour toward white (amt > 0) or black (amt < 0). */
function shade(hex: string, amt: number, alpha = 1): string {
  const [r, g, b] = hexToRgb(hex);
  const t = amt < 0 ? 0 : 255;
  const p = Math.abs(amt);
  const mix = (c: number) => Math.round(c + (t - c) * p);
  return `rgba(${mix(r)}, ${mix(g)}, ${mix(b)}, ${alpha})`;
}

type Pattern = 'stripe' | 'dots' | 'plain' | 'stars' | 'check' | 'flakes';
const PATTERNS: Pattern[] = ['stripe', 'dots', 'plain', 'flakes', 'check', 'stars', 'plain'];

/** Paints a wrapping-paper motif in local face coordinates (0..fw, 0..fh). */
function paintPattern(ctx: CanvasRenderingContext2D, kind: Pattern, fw: number, fh: number, color: string): void {
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  switch (kind) {
    case 'stripe': {
      ctx.lineWidth = 7;
      for (let x = -fh; x < fw + fh; x += 19) {
        ctx.beginPath();
        ctx.moveTo(x, fh + 4);
        ctx.lineTo(x + fh, -4);
        ctx.stroke();
      }
      break;
    }
    case 'dots': {
      for (let y = 6, row = 0; y < fh + 8; y += 15, row++) {
        for (let x = row % 2 ? 4 : 11.5; x < fw + 8; x += 15) {
          ctx.beginPath();
          ctx.arc(x, y, 3.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      break;
    }
    case 'check': {
      ctx.globalAlpha *= 0.7;
      for (let x = 0; x < fw; x += 22) ctx.fillRect(x, 0, 9, fh);
      for (let y = 0; y < fh; y += 22) ctx.fillRect(0, y, fw, 9);
      break;
    }
    case 'stars': {
      for (let y = 9, row = 0; y < fh + 10; y += 22, row++) {
        for (let x = row % 2 ? 6 : 17; x < fw + 10; x += 22) {
          ctx.beginPath();
          for (let i = 0; i < 10; i++) {
            const r = i % 2 === 0 ? 5.2 : 2.2;
            const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
            ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
          }
          ctx.closePath();
          ctx.fill();
        }
      }
      break;
    }
    case 'flakes': {
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      for (let y = 10, row = 0; y < fh + 12; y += 24, row++) {
        for (let x = row % 2 ? 8 : 20; x < fw + 12; x += 24) {
          for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI;
            ctx.beginPath();
            ctx.moveTo(x - Math.cos(a) * 6, y - Math.sin(a) * 6);
            ctx.lineTo(x + Math.cos(a) * 6, y + Math.sin(a) * 6);
            ctx.stroke();
          }
        }
      }
      break;
    }
    case 'plain':
    default: {
      // Fine velvet weave
      ctx.globalAlpha *= 0.35;
      for (let y = 0; y < fh; y += 3) ctx.fillRect(0, y, fw, 1);
      break;
    }
  }
}

function poly(ctx: CanvasRenderingContext2D, pts: Array<[number, number]>): void {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.closePath();
}

/** Satin band gradient across a direction vector — dark edges, bright core. */
function satin(ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, base: string): CanvasGradient {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, shade(base, -0.38));
  g.addColorStop(0.28, shade(base, 0.05));
  g.addColorStop(0.5, shade(base, 0.42));
  g.addColorStop(0.72, shade(base, 0.02));
  g.addColorStop(1, shade(base, -0.42));
  return g;
}

/**
 * Hand-shaded three-quarter gift box: lidded box with wrapping-paper
 * pattern on three faces, satin ribbons with specular core and a
 * double-loop bow with tails.  Rendered at 192px for crisp retina output.
 */
export function drawGiftBox(canvas: HTMLCanvasElement, palette: GiftPalette, variant: number): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const S = 192;
  canvas.width = S;
  canvas.height = S;
  ctx.clearRect(0, 0, S, S);

  const list = PALETTE_SWATCHES[palette];
  const sw = list[variant % list.length];
  const pattern = PATTERNS[(variant * 3 + 1) % PATTERNS.length];
  const tall = variant % 3 === 1;

  // Geometry ----------------------------------------------------------
  const fx = 30; // front-left x
  const fw = 100; // front width
  const dx = 30; // depth offset x
  const dy = -18; // depth offset y
  const bodyTop = tall ? 86 : 100;
  const bodyBot = 170;
  const lidH = 22;
  const lidOver = 4;
  const lidTop = bodyTop - lidH + 6;
  const lx = fx - lidOver;
  const lw = fw + lidOver * 2;
  const [pr, pg, pb] = hexToRgb(sw.box);
  const isLight = pr * 0.299 + pg * 0.587 + pb * 0.114 > 170;
  const patCol = isLight ? shade(sw.ribbon, 0, 0.42) : shade(sw.box, 0.3, 0.5);

  // Soft contact shadow -----------------------------------------------
  const sh = ctx.createRadialGradient(98, 170, 4, 98, 170, 86);
  sh.addColorStop(0, 'rgba(0, 0, 0, 0.5)');
  sh.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = sh;
  ctx.beginPath();
  ctx.ellipse(98, 168, 86, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // Body front ----------------------------------------------------------
  const front: Array<[number, number]> = [
    [fx, bodyTop], [fx + fw, bodyTop], [fx + fw, bodyBot], [fx, bodyBot],
  ];
  let g = ctx.createLinearGradient(fx, bodyTop, fx + fw, bodyBot);
  g.addColorStop(0, shade(sw.box, 0.12));
  g.addColorStop(0.55, sw.box);
  g.addColorStop(1, shade(sw.box, -0.22));
  ctx.fillStyle = g;
  poly(ctx, front);
  ctx.fill();
  ctx.save();
  poly(ctx, front);
  ctx.clip();
  ctx.translate(fx, bodyTop);
  paintPattern(ctx, pattern, fw, bodyBot - bodyTop, patCol);
  ctx.restore();

  // Body side -----------------------------------------------------------
  const side: Array<[number, number]> = [
    [fx + fw, bodyTop], [fx + fw + dx, bodyTop + dy], [fx + fw + dx, bodyBot + dy], [fx + fw, bodyBot],
  ];
  g = ctx.createLinearGradient(fx + fw, 0, fx + fw + dx, 0);
  g.addColorStop(0, shade(sw.side, 0.06));
  g.addColorStop(1, shade(sw.side, -0.3));
  ctx.fillStyle = g;
  poly(ctx, side);
  ctx.fill();
  ctx.save();
  poly(ctx, side);
  ctx.clip();
  ctx.transform(1, dy / dx, 0, 1, fx + fw, bodyTop);
  ctx.globalAlpha = 0.7;
  paintPattern(ctx, pattern, dx, bodyBot - bodyTop + 20, shade(sw.side, 0.18, 0.5));
  ctx.restore();

  // Ambient occlusion under lid
  g = ctx.createLinearGradient(0, bodyTop, 0, bodyTop + 22);
  g.addColorStop(0, 'rgba(0,0,0,0.42)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(fx, bodyTop, fw, 22);
  ctx.save();
  poly(ctx, side);
  ctx.clip();
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  poly(ctx, [[fx + fw, bodyTop], [fx + fw + dx, bodyTop + dy], [fx + fw + dx, bodyTop + dy + 14], [fx + fw, bodyTop + 14]]);
  ctx.fill();
  ctx.restore();

  // Body vertical ribbon (front) + side ribbon --------------------------
  const rw = 17;
  const rcx = fx + fw / 2;
  ctx.fillStyle = satin(ctx, rcx - rw / 2, 0, rcx + rw / 2, 0, sw.ribbon);
  ctx.fillRect(rcx - rw / 2, bodyTop, rw, bodyBot - bodyTop);
  const sideMid = 0.5;
  const sx0 = fx + fw + dx * sideMid - 6;
  ctx.save();
  poly(ctx, side);
  ctx.clip();
  ctx.fillStyle = satin(ctx, sx0, 0, sx0 + 12, 0, shade(sw.ribbon, -0.18));
  poly(ctx, [
    [sx0, bodyTop + dy * sideMid - 4], [sx0 + 12, bodyTop + dy * sideMid - 11],
    [sx0 + 12, bodyBot + dy * sideMid - 6], [sx0, bodyBot + dy * sideMid + 2],
  ]);
  ctx.fill();
  ctx.restore();

  // Lid -----------------------------------------------------------------
  const lidFront: Array<[number, number]> = [[lx, lidTop], [lx + lw, lidTop], [lx + lw, lidTop + lidH], [lx, lidTop + lidH]];
  const lidSide: Array<[number, number]> = [
    [lx + lw, lidTop], [lx + lw + dx, lidTop + dy], [lx + lw + dx, lidTop + lidH + dy], [lx + lw, lidTop + lidH],
  ];
  const lidTopFace: Array<[number, number]> = [[lx, lidTop], [lx + lw, lidTop], [lx + lw + dx, lidTop + dy], [lx + dx, lidTop + dy]];

  g = ctx.createLinearGradient(lx, 0, lx + lw, 0);
  g.addColorStop(0, shade(sw.box, 0.16));
  g.addColorStop(1, shade(sw.box, -0.12));
  ctx.fillStyle = g;
  poly(ctx, lidFront);
  ctx.fill();
  ctx.save();
  poly(ctx, lidFront);
  ctx.clip();
  ctx.translate(lx, lidTop);
  paintPattern(ctx, pattern, lw, lidH, patCol);
  ctx.restore();

  ctx.fillStyle = shade(sw.side, -0.12);
  poly(ctx, lidSide);
  ctx.fill();

  g = ctx.createLinearGradient(lx, lidTop + dy, lx + lw, lidTop);
  g.addColorStop(0, shade(sw.box, 0.34));
  g.addColorStop(1, shade(sw.box, 0.08));
  ctx.fillStyle = g;
  poly(ctx, lidTopFace);
  ctx.fill();
  ctx.save();
  poly(ctx, lidTopFace);
  ctx.clip();
  ctx.transform(1, 0, dx / dy, 1, lx + dx, lidTop + dy);
  ctx.globalAlpha = 0.8;
  paintPattern(ctx, pattern, lw + dx, -dy, patCol);
  ctx.restore();

  // Lid edge highlight
  ctx.strokeStyle = shade(sw.box, 0.55, 0.7);
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(lx, lidTop + 0.7);
  ctx.lineTo(lx + lw, lidTop + 0.7);
  ctx.lineTo(lx + lw + dx, lidTop + dy + 0.7);
  ctx.stroke();

  // Lid ribbons (front band, side band, top cross) ----------------------
  ctx.fillStyle = satin(ctx, rcx - rw / 2, 0, rcx + rw / 2, 0, sw.ribbon);
  ctx.fillRect(rcx - rw / 2, lidTop, rw, lidH);
  ctx.save();
  poly(ctx, lidSide);
  ctx.clip();
  ctx.fillStyle = shade(sw.ribbon, -0.22);
  poly(ctx, [
    [lx + lw + dx * 0.5 - 6, lidTop + dy * 0.5 + 3], [lx + lw + dx * 0.5 + 6, lidTop + dy * 0.5 - 4],
    [lx + lw + dx * 0.5 + 6, lidTop + lidH + dy * 0.5 - 4], [lx + lw + dx * 0.5 - 6, lidTop + lidH + dy * 0.5 + 3],
  ]);
  ctx.fill();
  ctx.restore();

  // Top: band running front → back
  const tA: Array<[number, number]> = [
    [rcx - rw / 2, lidTop], [rcx + rw / 2, lidTop], [rcx + rw / 2 + dx, lidTop + dy], [rcx - rw / 2 + dx, lidTop + dy],
  ];
  ctx.fillStyle = satin(ctx, rcx - rw / 2, lidTop, rcx + rw / 2, lidTop, shade(sw.ribbon, 0.08));
  poly(ctx, tA);
  ctx.fill();
  // Top: band running left → right (at mid-depth)
  const md = 0.5;
  const bandH = 0.36;
  const p = (u: number, v: number): [number, number] => [lx + u + dx * v, lidTop + dy * v];
  ctx.fillStyle = satin(ctx, 0, lidTop + dy * (md - bandH / 2), 0, lidTop + dy * (md + bandH / 2), shade(sw.ribbon, 0.06));
  poly(ctx, [p(0, md - bandH / 2), p(lw, md - bandH / 2), p(lw, md + bandH / 2), p(0, md + bandH / 2)]);
  ctx.fill();

  // Bow -----------------------------------------------------------------
  const [bx, by] = p(lw / 2, md);
  const loop = (dir: -1 | 1) => {
    const tipX = bx + dir * 44;
    const tipY = by - 30;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.bezierCurveTo(bx + dir * 10, by - 40, tipX + dir * 2, tipY - 22, tipX + dir * 6, tipY + 2);
    ctx.bezierCurveTo(tipX + dir * 8, tipY + 22, bx + dir * 22, by + 6, bx, by);
    ctx.closePath();
    const lg = ctx.createLinearGradient(bx, by - 36, tipX, by + 4);
    lg.addColorStop(0, shade(sw.ribbon, 0.35));
    lg.addColorStop(0.5, sw.ribbon);
    lg.addColorStop(1, shade(sw.ribbon, -0.35));
    ctx.fillStyle = lg;
    ctx.fill();
    ctx.strokeStyle = shade(sw.ribbon, -0.45, 0.55);
    ctx.lineWidth = 1.2;
    ctx.stroke();
    // inner fold (hollow of the loop)
    ctx.beginPath();
    ctx.moveTo(bx + dir * 6, by - 4);
    ctx.bezierCurveTo(bx + dir * 14, by - 28, tipX - dir * 4, tipY - 10, tipX, tipY + 2);
    ctx.bezierCurveTo(tipX - dir * 2, tipY + 10, bx + dir * 18, by - 2, bx + dir * 6, by - 4);
    ctx.fillStyle = shade(sw.ribbon, -0.42, 0.75);
    ctx.fill();
    // specular streak
    ctx.beginPath();
    ctx.moveTo(bx + dir * 8, by - 16);
    ctx.quadraticCurveTo(bx + dir * 20, by - 36, tipX - dir * 2, tipY - 12);
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();
  };
  const tail = (dir: -1 | 1) => {
    ctx.beginPath();
    ctx.moveTo(bx - 4 * dir, by);
    ctx.bezierCurveTo(bx + dir * 10, by + 12, bx + dir * 22, by + 20, bx + dir * 30, by + 34);
    ctx.lineTo(bx + dir * 22, by + 30);
    ctx.lineTo(bx + dir * 18, by + 38);
    ctx.bezierCurveTo(bx + dir * 12, by + 22, bx + dir * 4, by + 12, bx + 4 * dir, by + 2);
    ctx.closePath();
    ctx.fillStyle = shade(sw.ribbon, -0.15);
    ctx.fill();
    ctx.strokeStyle = shade(sw.ribbon, -0.45, 0.5);
    ctx.lineWidth = 1;
    ctx.stroke();
  };
  tail(-1);
  tail(1);
  loop(-1);
  loop(1);
  const kg = ctx.createRadialGradient(bx - 3, by - 5, 1, bx, by - 2, 10);
  kg.addColorStop(0, shade(sw.ribbon, 0.5));
  kg.addColorStop(1, shade(sw.ribbon, -0.3));
  ctx.fillStyle = kg;
  ctx.beginPath();
  ctx.ellipse(bx, by - 2, 9, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Global soft light from upper-left -----------------------------------
  ctx.globalCompositeOperation = 'source-atop';
  g = ctx.createLinearGradient(20, 40, 170, 175);
  g.addColorStop(0, 'rgba(255, 236, 200, 0.16)');
  g.addColorStop(0.5, 'rgba(255, 236, 200, 0)');
  g.addColorStop(1, 'rgba(0, 0, 20, 0.22)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  ctx.globalCompositeOperation = 'source-over';
}

/** Mascot with volumetric key light, rim light and contact shadow. */
export function drawMascot(canvas: HTMLCanvasElement, kind: 'teddy' | 'gingerbread'): void {
  drawMascotBase(canvas, kind);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.save();
  ctx.globalCompositeOperation = 'source-atop';
  const key = ctx.createRadialGradient(46, 34, 4, 60, 64, 82);
  key.addColorStop(0, 'rgba(255, 240, 210, 0.38)');
  key.addColorStop(0.45, 'rgba(255, 240, 210, 0)');
  key.addColorStop(1, 'rgba(20, 8, 2, 0.45)');
  ctx.fillStyle = key;
  ctx.fillRect(0, 0, 128, 128);
  const rim = ctx.createLinearGradient(128, 0, 90, 0);
  rim.addColorStop(0, 'rgba(255, 214, 150, 0.4)');
  rim.addColorStop(1, 'rgba(255, 214, 150, 0)');
  ctx.fillStyle = rim;
  ctx.fillRect(0, 0, 128, 128);
  ctx.restore();
  ctx.save();
  ctx.globalCompositeOperation = 'destination-over';
  const sh = ctx.createRadialGradient(64, 120, 2, 64, 120, 44);
  sh.addColorStop(0, 'rgba(0,0,0,0.45)');
  sh.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = sh;
  ctx.beginPath();
  ctx.ellipse(64, 120, 44, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawMascotBase(canvas: HTMLCanvasElement, kind: 'teddy' | 'gingerbread'): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.width = 128;
  canvas.height = 128;
  ctx.clearRect(0, 0, 128, 128);

  if (kind === 'teddy') {
    ctx.fillStyle = '#c48d5d';
    ctx.beginPath();
    ctx.arc(44, 34, 12, 0, Math.PI * 2);
    ctx.arc(84, 34, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#9e683e';
    ctx.beginPath();
    ctx.arc(44, 34, 6, 0, Math.PI * 2);
    ctx.arc(84, 34, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c48d5d';
    ctx.beginPath();
    ctx.ellipse(64, 86, 26, 28, 0, 0, Math.PI * 2);
    ctx.arc(64, 48, 24, 0, Math.PI * 2);
    ctx.ellipse(34, 84, 11, 16, 0.45, 0, Math.PI * 2);
    ctx.ellipse(94, 84, 11, 16, -0.45, 0, Math.PI * 2);
    ctx.ellipse(46, 110, 13, 10, 0, 0, Math.PI * 2);
    ctx.ellipse(82, 110, 13, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ecd2b3';
    ctx.beginPath();
    ctx.ellipse(64, 54, 11, 8, 0, 0, Math.PI * 2);
    ctx.ellipse(64, 88, 14, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    // Red velvet scarf bow
    ctx.fillStyle = '#cf2438';
    ctx.fillRect(46, 65, 36, 9);
    ctx.fillRect(68, 70, 9, 18);
    // Eyes & nose
    ctx.fillStyle = '#24140c';
    ctx.beginPath();
    ctx.arc(54, 44, 3.2, 0, Math.PI * 2);
    ctx.arc(74, 44, 3.2, 0, Math.PI * 2);
    ctx.ellipse(64, 51, 4.2, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  // Standing iced gingerbread mascot
  ctx.strokeStyle = '#bc723c';
  ctx.lineWidth = 22;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(28, 68);
  ctx.lineTo(100, 68);
  ctx.moveTo(64, 58);
  ctx.lineTo(64, 88);
  ctx.moveTo(64, 88);
  ctx.lineTo(44, 112);
  ctx.moveTo(64, 88);
  ctx.lineTo(84, 112);
  ctx.stroke();

  ctx.fillStyle = '#bc723c';
  ctx.beginPath();
  ctx.arc(64, 38, 22, 0, Math.PI * 2);
  ctx.fill();

  // White icing trim
  ctx.strokeStyle = '#fff5ea';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(28, 62);
  ctx.lineTo(36, 70);
  ctx.moveTo(100, 62);
  ctx.lineTo(92, 70);
  ctx.moveTo(39, 106);
  ctx.lineTo(50, 106);
  ctx.moveTo(78, 106);
  ctx.lineTo(89, 106);
  ctx.stroke();

  // Smile, eyes, bow tie & buttons
  ctx.fillStyle = '#fff5ea';
  ctx.beginPath();
  ctx.arc(56, 33, 3.2, 0, Math.PI * 2);
  ctx.arc(72, 33, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#fff5ea';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(64, 40, 8, 0.2, Math.PI - 0.2);
  ctx.stroke();
  ctx.fillStyle = '#d92838';
  ctx.beginPath();
  ctx.ellipse(57, 58, 7, 4.5, -0.25, 0, Math.PI * 2);
  ctx.ellipse(71, 58, 7, 4.5, 0.25, 0, Math.PI * 2);
  ctx.arc(64, 74, 4.5, 0, Math.PI * 2);
  ctx.arc(64, 86, 4.5, 0, Math.PI * 2);
  ctx.fill();
}

/* Painted keepsake sprites (public/toys/<id>.webp, alpha WebP). */
const PAINTED_TOYS = new Set([
  'reindeer', 'gingerbread', 'snowglobe', 'nutcracker', 'bell', 'teddy',
  'candycane', 'musicbox', 'castle', 'mittens', 'cocoa', 'snowflake',
]);
const toyImages = new Map<string, HTMLImageElement>();

function loadToyImage(id: string): HTMLImageElement {
  let img = toyImages.get(id);
  if (!img) {
    img = new Image();
    img.decoding = 'async';
    img.src = `./toys/${id}.webp`;
    toyImages.set(id, img);
  }
  return img;
}

/** Warm the cache so the surprise reveal never flashes a placeholder. */
export function preloadPaintedToys(): void {
  PAINTED_TOYS.forEach((id) => loadToyImage(id));
}

function drawPaintedToy(canvas: HTMLCanvasElement, img: HTMLImageElement): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const s = 240;
  canvas.width = s;
  canvas.height = s;
  ctx.clearRect(0, 0, s, s);
  // soft contact glow beneath the keepsake
  const g = ctx.createRadialGradient(s / 2, s * 0.86, 4, s / 2, s * 0.86, s * 0.36);
  g.addColorStop(0, 'rgba(0, 0, 0, 0.35)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(s / 2, s * 0.88, s * 0.34, s * 0.06, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 12, 6, s - 24, s - 24);
}

export function drawSurpriseToy(canvas: HTMLCanvasElement, toyId: string): void {
  if (PAINTED_TOYS.has(toyId)) {
    const img = loadToyImage(toyId);
    if (img.complete && img.naturalWidth > 0) {
      drawPaintedToy(canvas, img);
      return;
    }
    canvas.dataset.toy = toyId;
    img.addEventListener('load', () => {
      if (canvas.dataset.toy === toyId) drawPaintedToy(canvas, img);
    }, { once: true });
  }
  canvas.dataset.toy = toyId;
  drawProceduralToy(canvas, toyId);
}

function drawProceduralToy(canvas: HTMLCanvasElement, toyId: string): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const s = 240;
  canvas.width = s;
  canvas.height = s;
  ctx.clearRect(0, 0, s, s);
  ctx.save();
  ctx.translate(120, 124);

  switch (toyId) {
    case 'reindeer': {
      // Antlers
      ctx.strokeStyle = '#6e4728';
      ctx.lineWidth = 9;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-22, -38);
      ctx.lineTo(-48, -82);
      ctx.moveTo(-36, -60);
      ctx.lineTo(-18, -76);
      ctx.moveTo(22, -38);
      ctx.lineTo(48, -82);
      ctx.moveTo(36, -60);
      ctx.lineTo(18, -76);
      ctx.stroke();
      // Body & head
      ctx.fillStyle = '#a86c3e';
      ctx.beginPath();
      ctx.ellipse(0, 48, 42, 46, 0, 0, Math.PI * 2);
      ctx.ellipse(0, -14, 38, 36, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f2d3b0';
      ctx.beginPath();
      ctx.ellipse(0, 0, 22, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      // Red scarf & glowing red nose
      ctx.fillStyle = '#d12132';
      ctx.fillRect(-34, 20, 68, 14);
      ctx.fillRect(14, 28, 16, 36);
      ctx.fillStyle = '#e81c2c';
      ctx.beginPath();
      ctx.arc(0, -4, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.beginPath();
      ctx.arc(-4, -8, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#24140a';
      ctx.beginPath();
      ctx.arc(-15, -24, 5, 0, Math.PI * 2);
      ctx.arc(15, -24, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'snowglobe': {
      ctx.fillStyle = '#733e1c';
      ctx.beginPath();
      ctx.roundRect(-52, 44, 104, 34, 8);
      ctx.fill();
      ctx.fillStyle = '#e6b85c';
      ctx.fillRect(-44, 52, 88, 6);
      const glass = ctx.createRadialGradient(-20, -28, 10, 0, -4, 68);
      glass.addColorStop(0, 'rgba(235, 250, 255, 0.92)');
      glass.addColorStop(0.55, 'rgba(130, 190, 240, 0.55)');
      glass.addColorStop(1, 'rgba(54, 106, 176, 0.72)');
      ctx.fillStyle = glass;
      ctx.beginPath();
      ctx.arc(0, -4, 62, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1b4f2f';
      ctx.beginPath();
      ctx.moveTo(0, -42);
      ctx.lineTo(-26, 26);
      ctx.lineTo(26, 26);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fff';
      for (let i = 0; i < 16; i++) {
        ctx.beginPath();
        ctx.arc(Math.cos(i * 1.9) * 38, Math.sin(i * 2.3) * 36 - 4, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'bell': {
      const grad = ctx.createRadialGradient(-16, -24, 10, 0, 0, 74);
      grad.addColorStop(0, '#fff7d4');
      grad.addColorStop(0.45, '#f2c052');
      grad.addColorStop(1, '#9e6810');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 6, 56, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#6e450a';
      ctx.beginPath();
      ctx.arc(0, 14, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(-3.5, 14, 7, 36);
      // Red ribbon loop
      ctx.fillStyle = '#d12132';
      ctx.beginPath();
      ctx.ellipse(-26, -48, 22, 13, -0.35, 0, Math.PI * 2);
      ctx.ellipse(26, -48, 22, 13, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, -46, 9, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'gingerbread': {
      const c = document.createElement('canvas');
      drawMascot(c, 'gingerbread');
      ctx.drawImage(c, -86, -86, 172, 172);
      break;
    }
    case 'teddy':
    case 'polarbear': {
      const c = document.createElement('canvas');
      drawMascot(c, 'teddy');
      ctx.save();
      if (toyId === 'polarbear') ctx.filter = 'grayscale(0.92) brightness(1.45)';
      ctx.drawImage(c, -88, -88, 176, 176);
      ctx.restore();
      break;
    }
    case 'candycane': {
      ctx.lineCap = 'round';
      ctx.lineWidth = 22;
      ctx.strokeStyle = '#fff8f8';
      ctx.beginPath();
      ctx.moveTo(-20, 74);
      ctx.lineTo(-20, -28);
      ctx.arc(10, -28, 30, Math.PI, 0, false);
      ctx.stroke();
      ctx.setLineDash([16, 20]);
      ctx.strokeStyle = '#d92136';
      ctx.stroke();
      ctx.setLineDash([]);
      break;
    }
    case 'cocoa': {
      ctx.fillStyle = '#b81d2c';
      ctx.beginPath();
      ctx.roundRect(-48, -24, 96, 86, [8, 8, 22, 22]);
      ctx.fill();
      ctx.strokeStyle = '#b81d2c';
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.arc(48, 18, 22, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();
      ctx.fillStyle = '#5c2e16';
      ctx.beginPath();
      ctx.ellipse(0, -22, 46, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      // Marshmallows
      ctx.fillStyle = '#fff8ee';
      ctx.fillRect(-26, -34, 18, 14);
      ctx.fillRect(-2, -38, 18, 16);
      ctx.fillRect(18, -32, 16, 13);
      break;
    }
    case 'snowflake':
    case 'prism': {
      ctx.strokeStyle = toyId === 'prism' ? '#ffe8b0' : '#dcf8ff';
      ctx.lineWidth = 9;
      ctx.lineCap = 'round';
      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate((i / 6) * Math.PI * 2);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -76);
        ctx.moveTo(-20, -48);
        ctx.lineTo(0, -32);
        ctx.lineTo(20, -48);
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'nutcracker': {
      ctx.fillStyle = '#1d2230';
      ctx.fillRect(-30, -82, 60, 42);
      ctx.fillStyle = '#e6b85c';
      ctx.fillRect(-34, -44, 68, 8);
      ctx.fillStyle = '#f2ceb0';
      ctx.fillRect(-26, -36, 52, 42);
      ctx.fillStyle = '#c41c2c';
      ctx.fillRect(-32, 6, 64, 58);
      ctx.fillStyle = '#ffd57a';
      ctx.fillRect(-32, 32, 64, 8);
      ctx.fillStyle = '#1d2230';
      ctx.fillRect(-24, 64, 18, 28);
      ctx.fillRect(6, 64, 18, 28);
      ctx.fillStyle = '#1d2230';
      ctx.beginPath();
      ctx.arc(-10, -20, 4, 0, Math.PI * 2);
      ctx.arc(10, -20, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-20, -2, 40, 10);
      break;
    }
    case 'lantern':
    case 'musicbox': {
      ctx.fillStyle = '#e6b85c';
      ctx.fillRect(-40, -48, 80, 14);
      ctx.fillRect(-44, 46, 88, 16);
      const glow = ctx.createRadialGradient(0, 0, 6, 0, 0, 52);
      glow.addColorStop(0, '#fff9db');
      glow.addColorStop(0.5, '#ffcf6b');
      glow.addColorStop(1, '#c97c1e');
      ctx.fillStyle = glow;
      ctx.fillRect(-34, -34, 68, 80);
      ctx.strokeStyle = '#6e4512';
      ctx.lineWidth = 4;
      ctx.strokeRect(-34, -34, 68, 80);
      ctx.beginPath();
      ctx.arc(0, -64, 18, Math.PI, 0);
      ctx.stroke();
      break;
    }
    case 'stocking': {
      ctx.fillStyle = '#c41c2c';
      ctx.beginPath();
      ctx.roundRect(-24, -66, 48, 92, 12);
      ctx.roundRect(-24, 8, 76, 46, 22);
      ctx.fill();
      ctx.fillStyle = '#fff5ea';
      ctx.beginPath();
      ctx.roundRect(-30, -76, 60, 26, 10);
      ctx.fill();
      break;
    }
    case 'wreath': {
      ctx.strokeStyle = '#1f6438';
      ctx.lineWidth = 24;
      ctx.beginPath();
      ctx.arc(0, 0, 52, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#e02438';
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * 52, Math.sin(a) * 52, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#d92136';
      ctx.beginPath();
      ctx.ellipse(-18, -52, 18, 11, -0.35, 0, Math.PI * 2);
      ctx.ellipse(18, -52, 18, 11, 0.35, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'train': {
      ctx.fillStyle = '#9e1925';
      ctx.fillRect(-62, -24, 46, 56);
      ctx.fillStyle = '#1f2b3d';
      ctx.fillRect(-16, -6, 74, 38);
      ctx.fillRect(36, -34, 14, 30);
      ctx.fillStyle = '#ffd57a';
      ctx.fillRect(-52, -14, 24, 22);
      ctx.fillStyle = '#e6b85c';
      ctx.beginPath();
      ctx.arc(-40, 38, 18, 0, Math.PI * 2);
      ctx.arc(0, 42, 14, 0, Math.PI * 2);
      ctx.arc(38, 42, 14, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'cupcake': {
      ctx.fillStyle = '#c47b42';
      ctx.beginPath();
      ctx.moveTo(-36, 12);
      ctx.lineTo(36, 12);
      ctx.lineTo(26, 62);
      ctx.lineTo(-26, 62);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fff5f8';
      ctx.beginPath();
      ctx.arc(-22, 2, 24, 0, Math.PI * 2);
      ctx.arc(22, 2, 24, 0, Math.PI * 2);
      ctx.arc(0, -18, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#d92838';
      ctx.beginPath();
      ctx.arc(0, -48, 13, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    default: {
      // Ornate golden star/charm emblem for remaining collectibles (horse, castle, mittens, watch, crane, cookies, pony)
      const grad = ctx.createRadialGradient(-12, -16, 8, 0, 0, 74);
      grad.addColorStop(0, '#fff7dc');
      grad.addColorStop(0.5, '#f2c15a');
      grad.addColorStop(1, '#a66d14');
      ctx.fillStyle = grad;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 68 : 30;
        const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#c41c2c';
      ctx.beginPath();
      ctx.arc(0, 0, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff8dc';
      ctx.beginPath();
      ctx.arc(-5, -5, 6, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
  }

  ctx.restore();

  // Volumetric key light + rim so every toy reads as a 3D keepsake
  ctx.save();
  ctx.globalCompositeOperation = 'source-atop';
  const key = ctx.createRadialGradient(s * 0.36, s * 0.3, 6, s * 0.5, s * 0.55, s * 0.62);
  key.addColorStop(0, 'rgba(255, 244, 220, 0.42)');
  key.addColorStop(0.42, 'rgba(255, 244, 220, 0)');
  key.addColorStop(1, 'rgba(18, 6, 0, 0.5)');
  ctx.fillStyle = key;
  ctx.fillRect(0, 0, s, s);
  const rim = ctx.createLinearGradient(s, 0, s * 0.7, 0);
  rim.addColorStop(0, 'rgba(255, 214, 150, 0.35)');
  rim.addColorStop(1, 'rgba(255, 214, 150, 0)');
  ctx.fillStyle = rim;
  ctx.fillRect(0, 0, s, s);
  ctx.restore();
}
