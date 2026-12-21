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

export function drawGiftBox(canvas: HTMLCanvasElement, palette: GiftPalette, variant: number): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = 96;
  const h = 96;
  canvas.width = w;
  canvas.height = h;
  ctx.clearRect(0, 0, w, h);

  const list = PALETTE_SWATCHES[palette];
  const sw = list[variant % list.length];

  // Ground shadow
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath();
  ctx.ellipse(48, 84, 32, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Main front face
  const bx = 18;
  const by = 38;
  const bw = 54;
  const bh = 44;
  ctx.fillStyle = sw.box;
  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 4);
  ctx.fill();

  // Right perspective bevel face
  ctx.fillStyle = sw.side;
  ctx.beginPath();
  ctx.moveTo(bx + bw, by);
  ctx.lineTo(bx + bw + 10, by - 7);
  ctx.lineTo(bx + bw + 10, by + bh - 7);
  ctx.lineTo(bx + bw, by + bh);
  ctx.closePath();
  ctx.fill();

  // Diagonal shimmer stripe pattern
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 4);
  ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  for (let i = -2; i < 6; i++) {
    ctx.fillRect(bx + i * 16, by, 6, bh);
  }
  ctx.restore();

  // Overhanging lid
  ctx.fillStyle = sw.box;
  ctx.beginPath();
  ctx.roundRect(bx - 3, by - 10, bw + 6, 14, 3);
  ctx.fill();
  ctx.fillStyle = sw.side;
  ctx.beginPath();
  ctx.moveTo(bx + bw + 3, by - 10);
  ctx.lineTo(bx + bw + 13, by - 17);
  ctx.lineTo(bx + bw + 13, by - 3);
  ctx.lineTo(bx + bw + 3, by + 4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.beginPath();
  ctx.moveTo(bx - 3, by - 10);
  ctx.lineTo(bx + 7, by - 17);
  ctx.lineTo(bx + bw + 13, by - 17);
  ctx.lineTo(bx + bw + 3, by - 10);
  ctx.closePath();
  ctx.fill();

  // Vertical & horizontal satin ribbons
  ctx.fillStyle = sw.ribbon;
  ctx.fillRect(bx + bw * 0.5 - 5.5, by - 10, 11, bh + 10);
  ctx.fillRect(bx, by + bh * 0.42, bw, 9);

  // Multi-loop 3D bow
  const bowX = bx + bw * 0.5 + 1;
  const bowY = by - 12;
  ctx.fillStyle = sw.ribbon;
  ctx.beginPath();
  ctx.ellipse(bowX - 11, bowY - 4, 11, 6.5, -0.45, 0, Math.PI * 2);
  ctx.ellipse(bowX + 11, bowY - 4, 11, 6.5, 0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.16)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(bowX, bowY - 2, 4.8, 0, Math.PI * 2);
  ctx.fill();
}

export function drawMascot(canvas: HTMLCanvasElement, kind: 'teddy' | 'gingerbread'): void {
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

export function drawSurpriseToy(canvas: HTMLCanvasElement, toyId: string): void {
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
}
