import type { SceneId } from '../types';

interface Star {
  x: number;
  y: number;
  r: number;
  p: number;
  s: number;
}

function seeded(seed: number): () => number {
  let v = seed >>> 0;
  return () => {
    v = (v * 1664525 + 1013904223) >>> 0;
    return v / 4294967296;
  };
}

function makeStars(count: number, seed: number): Star[] {
  const rng = seeded(seed);
  const arr: Star[] = [];
  for (let i = 0; i < count; i++) {
    arr.push({
      x: rng(),
      y: rng() * 0.66,
      r: 0.6 + Math.pow(rng(), 2.2) * 1.9,
      p: rng() * Math.PI * 2,
      s: 0.8 + rng() * 1.8,
    });
  }
  return arr;
}

const STARS_MAIN = makeStars(180, 20261225);
const STARS_SPRING = makeStars(130, 20270206);

function drawSky(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  top: string,
  mid: string,
  horizon: string,
  time: number,
  stars = STARS_MAIN,
  nebulaColor = 'rgba(72, 118, 186, 0.14)',
): void {
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.78);
  sky.addColorStop(0, top);
  sky.addColorStop(0.55, mid);
  sky.addColorStop(1, horizon);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Subtle painted night-sky atmospheric wash
  const neb1 = ctx.createRadialGradient(w * 0.28, h * 0.28, 0, w * 0.28, h * 0.28, w * 0.42);
  neb1.addColorStop(0, nebulaColor);
  neb1.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = neb1;
  ctx.fillRect(0, 0, w, h);

  const neb2 = ctx.createRadialGradient(w * 0.74, h * 0.24, 0, w * 0.74, h * 0.24, w * 0.36);
  neb2.addColorStop(0, nebulaColor);
  neb2.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = neb2;
  ctx.fillRect(0, 0, w, h);

  for (const st of stars) {
    const tw = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(time * st.s + st.p));
    ctx.globalAlpha = tw * 0.85;
    ctx.fillStyle = st.r > 1.7 ? '#fff5dc' : '#dbe9ff';
    ctx.beginPath();
    ctx.arc(st.x * w, st.y * h, st.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawMoon(ctx: CanvasRenderingContext2D, x: number, y: number, r: number): void {
  const halo = ctx.createRadialGradient(x, y, r * 0.5, x, y, r * 4.5);
  halo.addColorStop(0, 'rgba(232, 240, 255, 0.32)');
  halo.addColorStop(0.45, 'rgba(130, 168, 224, 0.12)');
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, y, r * 4.5, 0, Math.PI * 2);
  ctx.fill();

  const disc = ctx.createRadialGradient(x - r * 0.25, y - r * 0.25, r * 0.1, x, y, r);
  disc.addColorStop(0, '#fffdf4');
  disc.addColorStop(0.75, '#e6edf8');
  disc.addColorStop(1, '#bccde6');
  ctx.fillStyle = disc;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function drawMountainRange(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  baseY: number,
  amp: number,
  colorTop: string,
  colorBot: string,
  seed: number,
  snowHighlight?: string,
): void {
  const rng = seeded(seed);
  const pts: Array<{ x: number; y: number }> = [];
  const segs = 12;
  for (let i = 0; i <= segs; i++) {
    const x = (i / segs) * w;
    const ridge = (Math.sin(i * 1.15 + seed) * 0.5 + 0.5) * 0.65 + rng() * 0.45;
    pts.push({ x, y: baseY - ridge * amp });
  }

  const grad = ctx.createLinearGradient(0, baseY - amp, 0, h);
  grad.addColorStop(0, colorTop);
  grad.addColorStop(1, colorBot);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) {
    const cx = (pts[i - 1].x + pts[i].x) * 0.5;
    const cy = (pts[i - 1].y + pts[i].y) * 0.5;
    ctx.quadraticCurveTo(pts[i - 1].x, pts[i - 1].y, cx, cy);
  }
  ctx.lineTo(w, pts[pts.length - 1].y);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();

  if (snowHighlight) {
    ctx.save();
    ctx.strokeStyle = snowHighlight;
    ctx.lineWidth = Math.max(2, h * 0.004);
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y + 1);
    for (let i = 1; i < pts.length; i++) {
      const cx = (pts[i - 1].x + pts[i].x) * 0.5;
      const cy = (pts[i - 1].y + pts[i].y) * 0.5;
      ctx.quadraticCurveTo(pts[i - 1].x, pts[i - 1].y, cx, cy);
    }
    ctx.stroke();
    ctx.restore();
  }
}

function drawPine(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  h: number,
  bodyColor: string,
  snowColor: string,
): void {
  const tiers = 5;
  ctx.fillStyle = '#0e1726';
  ctx.fillRect(x - h * 0.04, baseY - h * 0.14, h * 0.08, h * 0.16);

  for (let i = 0; i < tiers; i++) {
    const frac = i / (tiers - 1);
    const ty = baseY - h * (0.14 + frac * 0.72);
    const tw = h * (0.34 - frac * 0.22);
    const th = h * (0.28 - frac * 0.06);

    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.moveTo(x, ty - th);
    ctx.bezierCurveTo(x - tw * 0.4, ty - th * 0.25, x - tw * 0.85, ty + th * 0.08, x - tw, ty + th * 0.12);
    ctx.quadraticCurveTo(x - tw * 0.35, ty + th * 0.32, x, ty + th * 0.18);
    ctx.quadraticCurveTo(x + tw * 0.35, ty + th * 0.32, x + tw, ty + th * 0.12);
    ctx.bezierCurveTo(x + tw * 0.85, ty + th * 0.08, x + tw * 0.4, ty - th * 0.25, x, ty - th);
    ctx.closePath();
    ctx.fill();

    // Soft snow cap hugging drooping bough tips
    ctx.fillStyle = snowColor;
    ctx.beginPath();
    ctx.moveTo(x, ty - th);
    ctx.bezierCurveTo(x - tw * 0.34, ty - th * 0.38, x - tw * 0.7, ty - th * 0.08, x - tw * 0.88, ty + th * 0.04);
    ctx.quadraticCurveTo(x - tw * 0.4, ty - th * 0.04, x, ty - th * 0.22);
    ctx.quadraticCurveTo(x + tw * 0.4, ty - th * 0.04, x + tw * 0.88, ty + th * 0.04);
    ctx.bezierCurveTo(x + tw * 0.7, ty - th * 0.08, x + tw * 0.34, ty - th * 0.38, x, ty - th);
    ctx.closePath();
    ctx.fill();
  }
}

function drawSnowGround(ctx: CanvasRenderingContext2D, w: number, h: number, horizonY: number, tintTop: string, tintBot: string): void {
  const grad = ctx.createLinearGradient(0, horizonY, 0, h);
  grad.addColorStop(0, tintTop);
  grad.addColorStop(0.5, '#1b2f4e');
  grad.addColorStop(1, tintBot);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, horizonY + h * 0.02);
  ctx.bezierCurveTo(w * 0.22, horizonY - h * 0.03, w * 0.46, horizonY + h * 0.045, w * 0.72, horizonY + h * 0.01);
  ctx.bezierCurveTo(w * 0.86, horizonY - h * 0.01, w * 0.94, horizonY + h * 0.02, w, horizonY + h * 0.015);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Soft foreground snow bank highlight under tree area (right half)
  const bank = ctx.createRadialGradient(w * 0.7, h * 0.88, w * 0.04, w * 0.7, h * 0.92, w * 0.4);
  bank.addColorStop(0, 'rgba(182, 208, 240, 0.26)');
  bank.addColorStop(1, 'rgba(182, 208, 240, 0)');
  ctx.fillStyle = bank;
  ctx.fillRect(0, horizonY - 20, w, h - horizonY + 20);
}

function drawGlow(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string): void {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(0.45, color.replace(/[\d.]+\)$/, '0.24)'));
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawStreetLamp(ctx: CanvasRenderingContext2D, x: number, baseY: number, h: number, time: number): void {
  const pulse = 0.92 + 0.08 * Math.sin(time * 2.4);
  const lanternY = baseY - h * 0.82;

  // Ground pool of warm light
  const pool = ctx.createRadialGradient(x, baseY, 4, x, baseY, h * 0.48);
  pool.addColorStop(0, `rgba(255, 204, 112, ${0.32 * pulse})`);
  pool.addColorStop(1, 'rgba(255, 204, 112, 0)');
  ctx.fillStyle = pool;
  ctx.beginPath();
  ctx.ellipse(x, baseY, h * 0.48, h * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Iron pole
  ctx.fillStyle = '#0e1724';
  ctx.fillRect(x - h * 0.018, lanternY + h * 0.05, h * 0.036, h * 0.77);
  ctx.beginPath();
  ctx.moveTo(x - h * 0.055, baseY);
  ctx.lineTo(x + h * 0.055, baseY);
  ctx.lineTo(x + h * 0.025, baseY - h * 0.12);
  ctx.lineTo(x - h * 0.025, baseY - h * 0.12);
  ctx.closePath();
  ctx.fill();

  // Crossbar + Red velvet bow
  ctx.fillRect(x - h * 0.06, lanternY + h * 0.14, h * 0.12, h * 0.014);
  const by = lanternY + h * 0.16;
  ctx.fillStyle = '#b41928';
  ctx.beginPath();
  ctx.ellipse(x - h * 0.035, by, h * 0.036, h * 0.022, -0.35, 0, Math.PI * 2);
  ctx.ellipse(x + h * 0.035, by, h * 0.036, h * 0.022, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d42a3a';
  ctx.beginPath();
  ctx.moveTo(x - 2, by + 2);
  ctx.lineTo(x - h * 0.04, by + h * 0.09);
  ctx.lineTo(x - h * 0.012, by + h * 0.075);
  ctx.closePath();
  ctx.moveTo(x + 2, by + 2);
  ctx.lineTo(x + h * 0.04, by + h * 0.09);
  ctx.lineTo(x + h * 0.012, by + h * 0.075);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8b0b18';
  ctx.beginPath();
  ctx.arc(x, by, h * 0.017, 0, Math.PI * 2);
  ctx.fill();

  // Lantern housing
  drawGlow(ctx, x, lanternY, h * 0.36 * pulse, 'rgba(255, 206, 110, 0.85)');
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.moveTo(x - h * 0.058, lanternY - h * 0.05);
  ctx.lineTo(x + h * 0.058, lanternY - h * 0.05);
  ctx.lineTo(x + h * 0.04, lanternY + h * 0.06);
  ctx.lineTo(x - h * 0.04, lanternY + h * 0.06);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#0e1724';
  ctx.lineWidth = Math.max(1.5, h * 0.012);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, lanternY - h * 0.05);
  ctx.lineTo(x, lanternY + h * 0.06);
  ctx.stroke();

  // Cap
  ctx.fillStyle = '#0e1724';
  ctx.beginPath();
  ctx.moveTo(x - h * 0.078, lanternY - h * 0.05);
  ctx.quadraticCurveTo(x, lanternY - h * 0.14, x + h * 0.078, lanternY - h * 0.05);
  ctx.closePath();
  ctx.fill();
}

function drawNightTrain(ctx: CanvasRenderingContext2D, w: number, h: number, time: number): void {
  drawSky(ctx, w, h, '#030d1d', '#091d3a', '#16345c', time, STARS_MAIN, 'rgba(84, 134, 210, 0.14)');
  drawMoon(ctx, w * 0.16, h * 0.18, Math.min(w, h) * 0.04);
  drawMountainRange(ctx, w, h, h * 0.67, h * 0.24, '#1b3559', '#0b1c35', 14, 'rgba(182,212,248,0.28)');
  drawMountainRange(ctx, w, h, h * 0.72, h * 0.17, '#122746', '#081529', 41);

  // Curved stone viaduct spanning left half
  const deckY = h * 0.62;
  ctx.fillStyle = '#1b2638';
  ctx.beginPath();
  ctx.moveTo(-20, deckY);
  ctx.quadraticCurveTo(w * 0.26, deckY - h * 0.04, w * 0.56, deckY + h * 0.025);
  ctx.lineTo(w * 0.56, h * 0.82);
  ctx.lineTo(-20, h * 0.82);
  ctx.closePath();
  ctx.fill();

  // Arches punched cleanly with sky/mist gradient
  ctx.fillStyle = '#0d1f3a';
  const archCount = 5;
  for (let i = 0; i < archCount; i++) {
    const ax = w * (0.04 + i * 0.105);
    const ay = deckY + h * 0.045;
    const aw = w * 0.068;
    ctx.beginPath();
    ctx.moveTo(ax - aw * 0.5, h * 0.84);
    ctx.lineTo(ax - aw * 0.5, ay + aw * 0.42);
    ctx.arc(ax, ay + aw * 0.42, aw * 0.5, Math.PI, 0, false);
    ctx.lineTo(ax + aw * 0.5, h * 0.84);
    ctx.closePath();
    ctx.fill();
  }

  // Snow trim along viaduct deck
  ctx.strokeStyle = 'rgba(218, 234, 255, 0.7)';
  ctx.lineWidth = Math.max(2, h * 0.008);
  ctx.beginPath();
  ctx.moveTo(-10, deckY + 1);
  ctx.quadraticCurveTo(w * 0.26, deckY - h * 0.04 + 1, w * 0.56, deckY + h * 0.025 + 1);
  ctx.stroke();

  // Vintage Crimson & Gold Steam Train crossing left -> right
  const locoX = w * 0.41;
  const locoY = deckY - h * 0.015;
  // Headlight volumetric cone
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const beam = ctx.createLinearGradient(locoX + 20, locoY - 12, locoX + w * 0.26, locoY + 16);
  beam.addColorStop(0, 'rgba(255, 224, 145, 0.48)');
  beam.addColorStop(1, 'rgba(255, 224, 145, 0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(locoX + w * 0.026, locoY - h * 0.022);
  ctx.lineTo(locoX + w * 0.24, locoY - h * 0.065);
  ctx.lineTo(locoX + w * 0.24, locoY + h * 0.042);
  ctx.lineTo(locoX + w * 0.026, locoY - h * 0.01);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Soft animated drifting steam plumes
  for (let i = 0; i < 8; i++) {
    const p = ((time * 0.18 + i / 8) % 1);
    const sx = locoX + w * 0.012 - p * w * 0.24;
    const sy = locoY - h * 0.06 - p * h * 0.14 - Math.sin(p * 6) * h * 0.01;
    const sr = h * (0.018 + p * 0.048);
    ctx.globalAlpha = (1 - p) * 0.34;
    ctx.fillStyle = '#dce8ff';
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // 4 warm glowing passenger carriages
  for (let c = 0; c < 4; c++) {
    const cx = locoX - w * (0.095 + c * 0.092);
    const cy = deckY - h * 0.032 - (c === 1 || c === 2 ? h * 0.01 : 0);
    ctx.fillStyle = '#7e121e';
    ctx.fillRect(cx, cy, w * 0.084, h * 0.048);
    ctx.fillStyle = '#c89b4b';
    ctx.fillRect(cx, cy + h * 0.038, w * 0.084, h * 0.004);
    ctx.fillStyle = '#d8e4f4';
    ctx.fillRect(cx - 2, cy - h * 0.006, w * 0.088, h * 0.007);
    for (let win = 0; win < 4; win++) {
      const wx = cx + w * (0.009 + win * 0.0185);
      ctx.fillStyle = '#ffd98a';
      ctx.fillRect(wx, cy + h * 0.01, w * 0.012, h * 0.02);
    }
    drawGlow(ctx, cx + w * 0.042, cy + h * 0.02, w * 0.055, 'rgba(255, 206, 118, 0.34)');
  }

  // Locomotive boiler & cab
  ctx.fillStyle = '#181e2c';
  ctx.fillRect(locoX - w * 0.055, locoY - h * 0.036, w * 0.08, h * 0.048);
  ctx.fillStyle = '#9c1624';
  ctx.fillRect(locoX - w * 0.058, locoY - h * 0.046, w * 0.032, h * 0.058);
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(locoX - w * 0.05, locoY - h * 0.035, w * 0.016, h * 0.02);
  ctx.fillStyle = '#181e2c';
  ctx.fillRect(locoX + w * 0.005, locoY - h * 0.068, w * 0.014, h * 0.034);
  drawGlow(ctx, locoX + w * 0.026, locoY - h * 0.016, h * 0.05, 'rgba(255, 240, 178, 0.92)');

  drawSnowGround(ctx, w, h, h * 0.74, '#36557d', '#0f2038');

  // Foreground pines flanking left and far right
  drawPine(ctx, w * 0.05, h * 0.85, h * 0.28, '#102438', 'rgba(202, 224, 250, 0.75)');
  drawPine(ctx, w * 0.14, h * 0.83, h * 0.22, '#0e1f32', 'rgba(196, 220, 248, 0.7)');
  drawPine(ctx, w * 0.94, h * 0.82, h * 0.26, '#0f2236', 'rgba(196, 220, 248, 0.72)');
  drawStreetLamp(ctx, w * 0.90, h * 0.86, h * 0.36, time);
}

function drawLighthouse(ctx: CanvasRenderingContext2D, w: number, h: number, time: number): void {
  drawSky(ctx, w, h, '#020b1a', '#071b36', '#143055', time, STARS_MAIN, 'rgba(88, 138, 198, 0.16)');
  drawMoon(ctx, w * 0.42, h * 0.22, Math.min(w, h) * 0.036);

  // Dark calm winter sea
  const seaY = h * 0.65;
  const sea = ctx.createLinearGradient(0, seaY, 0, h * 0.84);
  sea.addColorStop(0, '#0c2340');
  sea.addColorStop(1, '#08172b');
  ctx.fillStyle = sea;
  ctx.fillRect(0, seaY, w, h * 0.22);

  // Shimmering moonlight reflections on waves
  for (let i = 0; i < 18; i++) {
    const ry = seaY + h * (0.01 + i * 0.009);
    const rw = w * (0.02 + Math.sin(time * 1.4 + i) * 0.015 + i * 0.004);
    ctx.fillStyle = `rgba(218, 232, 255, ${0.26 - i * 0.011})`;
    ctx.fillRect(w * 0.42 - rw * 0.5 + Math.sin(time + i * 1.7) * 6, ry, rw, 2);
  }

  // Rocky snowy cape on left third
  ctx.fillStyle = '#121d2e';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.78);
  ctx.quadraticCurveTo(w * 0.08, h * 0.61, w * 0.22, h * 0.61);
  ctx.quadraticCurveTo(w * 0.30, h * 0.62, w * 0.36, h * 0.76);
  ctx.lineTo(0, h * 0.84);
  ctx.closePath();
  ctx.fill();

  // Snow blanket on cape
  ctx.fillStyle = 'rgba(202, 224, 248, 0.55)';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.70);
  ctx.quadraticCurveTo(w * 0.14, h * 0.58, w * 0.29, h * 0.65);
  ctx.quadraticCurveTo(w * 0.16, h * 0.64, 0, h * 0.74);
  ctx.closePath();
  ctx.fill();

  // Keeper's cottage
  const cx = w * 0.125;
  const cy = h * 0.565;
  ctx.fillStyle = '#243145';
  ctx.fillRect(cx, cy, w * 0.068, h * 0.056);
  ctx.fillStyle = '#d9e7fa';
  ctx.beginPath();
  ctx.moveTo(cx - 6, cy + 2);
  ctx.lineTo(cx + w * 0.034, cy - h * 0.032);
  ctx.lineTo(cx + w * 0.074, cy + 2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffcf76';
  ctx.fillRect(cx + w * 0.015, cy + h * 0.018, w * 0.014, h * 0.02);
  ctx.fillRect(cx + w * 0.04, cy + h * 0.018, w * 0.014, h * 0.02);
  drawGlow(ctx, cx + w * 0.035, cy + h * 0.028, h * 0.09, 'rgba(255, 200, 108, 0.5)');

  // Classic Red-and-White striped Lighthouse
  const lx = w * 0.215;
  const baseLY = h * 0.63;
  const lh = h * 0.28;
  const lampY = baseLY - lh;

  // Sweeping volumetric light beam
  const sweep = -0.14 + Math.sin(time * 0.55) * 0.14;
  ctx.save();
  ctx.translate(lx, lampY);
  ctx.rotate(sweep);
  ctx.globalCompositeOperation = 'lighter';
  const beamL = ctx.createLinearGradient(0, 0, -w * 0.34, 0);
  beamL.addColorStop(0, 'rgba(255, 232, 162, 0.58)');
  beamL.addColorStop(1, 'rgba(255, 232, 162, 0)');
  ctx.fillStyle = beamL;
  ctx.beginPath();
  ctx.moveTo(0, -h * 0.012);
  ctx.lineTo(-w * 0.34, -h * 0.09);
  ctx.lineTo(-w * 0.34, h * 0.07);
  ctx.lineTo(0, h * 0.012);
  ctx.closePath();
  ctx.fill();

  const beamR = ctx.createLinearGradient(0, 0, w * 0.32, 0);
  beamR.addColorStop(0, 'rgba(255, 232, 162, 0.42)');
  beamR.addColorStop(1, 'rgba(255, 232, 162, 0)');
  ctx.fillStyle = beamR;
  ctx.beginPath();
  ctx.moveTo(0, -h * 0.01);
  ctx.lineTo(w * 0.32, -h * 0.068);
  ctx.lineTo(w * 0.32, h * 0.056);
  ctx.lineTo(0, h * 0.01);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  for (let s = 0; s < 5; s++) {
    const f0 = s / 5;
    const f1 = (s + 1) / 5;
    const y0 = baseLY - lh * f0;
    const y1 = baseLY - lh * f1;
    const w0 = w * (0.032 - f0 * 0.014);
    const w1 = w * (0.032 - f1 * 0.014);
    ctx.fillStyle = s % 2 === 0 ? '#dbe5f2' : '#b2212f';
    ctx.beginPath();
    ctx.moveTo(lx - w0, y0);
    ctx.lineTo(lx + w0, y0);
    ctx.lineTo(lx + w1, y1);
    ctx.lineTo(lx - w1, y1);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#182436';
  ctx.fillRect(lx - w * 0.022, lampY - h * 0.018, w * 0.044, h * 0.02);
  ctx.fillStyle = '#fff0bc';
  ctx.fillRect(lx - w * 0.014, lampY - h * 0.046, w * 0.028, h * 0.03);
  ctx.fillStyle = '#9e1925';
  ctx.beginPath();
  ctx.moveTo(lx - w * 0.02, lampY - h * 0.046);
  ctx.lineTo(lx, lampY - h * 0.088);
  ctx.lineTo(lx + w * 0.02, lampY - h * 0.046);
  ctx.closePath();
  ctx.fill();
  drawGlow(ctx, lx, lampY - h * 0.032, h * 0.14, 'rgba(255, 232, 160, 0.85)');

  drawSnowGround(ctx, w, h, h * 0.74, '#36547a', '#0c1d34');
  drawPine(ctx, w * 0.06, h * 0.78, h * 0.22, '#0f2336', 'rgba(202, 224, 250, 0.75)');
  drawPine(ctx, w * 0.30, h * 0.79, h * 0.16, '#0f2336', 'rgba(202, 224, 250, 0.7)');
  drawStreetLamp(ctx, w * 0.91, h * 0.86, h * 0.34, time);
}

function drawGingerbreadCottage(ctx: CanvasRenderingContext2D, x: number, baseY: number, cw: number, ch: number, time: number): void {
  // Warm chimney smoke
  for (let i = 0; i < 4; i++) {
    const p = (time * 0.2 + i * 0.25) % 1;
    ctx.globalAlpha = (1 - p) * 0.3;
    ctx.fillStyle = '#eef4ff';
    ctx.beginPath();
    ctx.arc(x + cw * 0.76 + Math.sin(p * 5) * 6, baseY - ch * 1.48 - p * ch * 0.7, cw * (0.06 + p * 0.09), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Chimney
  ctx.fillStyle = '#733d20';
  ctx.fillRect(x + cw * 0.7, baseY - ch * 1.42, cw * 0.14, ch * 0.36);

  // Walls
  const wall = ctx.createLinearGradient(x, baseY - ch, x + cw, baseY);
  wall.addColorStop(0, '#9c5a32');
  wall.addColorStop(1, '#6f3818');
  ctx.fillStyle = wall;
  ctx.fillRect(x, baseY - ch, cw, ch);

  // Peppermint candy-cane pillars
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x - cw * 0.03, baseY - ch, cw * 0.08, ch);
  ctx.fillRect(x + cw * 0.95, baseY - ch, cw * 0.08, ch);
  ctx.fillStyle = '#d1293b';
  for (let s = 0; s < 5; s++) {
    ctx.fillRect(x - cw * 0.03, baseY - ch + s * (ch / 4.5), cw * 0.08, ch * 0.09);
    ctx.fillRect(x + cw * 0.95, baseY - ch + s * (ch / 4.5), cw * 0.08, ch * 0.09);
  }

  // Thick scalloped snow icing roof (soft moonlit tint so hero copy stays crisp)
  ctx.fillStyle = '#4f2410';
  ctx.beginPath();
  ctx.moveTo(x - cw * 0.14, baseY - ch * 0.96);
  ctx.lineTo(x + cw * 0.5, baseY - ch * 1.56);
  ctx.lineTo(x + cw * 1.14, baseY - ch * 0.96);
  ctx.closePath();
  ctx.fill();

  const roofG = ctx.createLinearGradient(x, baseY - ch * 1.6, x, baseY - ch * 0.85);
  roofG.addColorStop(0, '#c8c0da');
  roofG.addColorStop(1, '#8c80a6');
  ctx.fillStyle = roofG;
  ctx.beginPath();
  ctx.moveTo(x - cw * 0.15, baseY - ch * 0.95);
  ctx.lineTo(x + cw * 0.5, baseY - ch * 1.58);
  ctx.lineTo(x + cw * 1.15, baseY - ch * 0.95);
  for (let i = 6; i >= 0; i--) {
    const lx = x - cw * 0.15 + (i / 6) * cw * 1.3;
    const dip = i % 2 === 0 ? ch * 0.14 : ch * 0.03;
    ctx.lineTo(lx, baseY - ch * 0.95 + dip);
  }
  ctx.closePath();
  ctx.fill();

  // Warm glowing door & windows
  ctx.fillStyle = '#ffcf76';
  ctx.beginPath();
  ctx.roundRect(x + cw * 0.39, baseY - ch * 0.5, cw * 0.22, ch * 0.5, [12, 12, 0, 0]);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + cw * 0.5, baseY - ch * 1.2, cw * 0.09, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(x + cw * 0.14, baseY - ch * 0.56, cw * 0.16, ch * 0.26);
  ctx.fillRect(x + cw * 0.7, baseY - ch * 0.56, cw * 0.16, ch * 0.26);
  drawGlow(ctx, x + cw * 0.5, baseY - ch * 0.4, cw * 0.95, 'rgba(255, 198, 108, 0.36)');
}

function drawCandyland(ctx: CanvasRenderingContext2D, w: number, h: number, time: number): void {
  drawSky(ctx, w, h, '#060c20', '#12183a', '#26234d', time, STARS_MAIN, 'rgba(216, 128, 178, 0.14)');
  drawMoon(ctx, w * 0.18, h * 0.16, Math.min(w, h) * 0.036);
  drawMountainRange(ctx, w, h, h * 0.69, h * 0.21, '#222b52', '#121834', 8, 'rgba(220, 200, 232, 0.24)');

  // Frosted sugar snow ground
  drawSnowGround(ctx, w, h, h * 0.72, '#3c4c78', '#141f3a');

  // 3 charming gingerbread cottages tucked cleanly into lower-left third
  drawGingerbreadCottage(ctx, w * 0.03, h * 0.79, w * 0.098, h * 0.095, time);
  drawGingerbreadCottage(ctx, w * 0.14, h * 0.81, w * 0.125, h * 0.115, time + 1.4);
  drawGingerbreadCottage(ctx, w * 0.28, h * 0.79, w * 0.088, h * 0.085, time + 2.8);

  // Peppermint swirl lollipops in background
  const canes = [0.02, 0.145, 0.295, 0.42];
  for (let i = 0; i < canes.length; i++) {
    const px = w * canes[i];
    const py = h * 0.76;
    ctx.strokeStyle = '#fff3f7';
    ctx.lineWidth = Math.max(2, w * 0.004);
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px, py - h * 0.11);
    ctx.stroke();
    ctx.fillStyle = i % 2 === 0 ? '#ff6f99' : '#e0314b';
    ctx.beginPath();
    ctx.arc(px, py - h * 0.11, h * 0.022, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fff6fa';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(px, py - h * 0.11, h * 0.012, 0, Math.PI * 1.4);
    ctx.stroke();
    drawGlow(ctx, px, py - h * 0.11, h * 0.06, 'rgba(255, 178, 206, 0.36)');
  }

  drawPine(ctx, w * 0.94, h * 0.82, h * 0.25, '#192948', 'rgba(255, 232, 244, 0.82)');
  drawStreetLamp(ctx, w * 0.90, h * 0.86, h * 0.35, time);
}

function drawCarousel(ctx: CanvasRenderingContext2D, w: number, h: number, time: number): void {
  drawSky(ctx, w, h, '#040e22', '#0a1f3f', '#19355c', time, STARS_MAIN, 'rgba(110, 146, 206, 0.14)');
  drawMountainRange(ctx, w, h, h * 0.71, h * 0.18, '#1a3154', '#0b1c34', 77, 'rgba(205, 224, 248, 0.28)');
  drawSnowGround(ctx, w, h, h * 0.74, '#3d5c86', '#11223b');

  // Background pines framing scene
  drawPine(ctx, w * 0.44, h * 0.76, h * 0.16, '#12263d', 'rgba(204, 224, 250, 0.72)');
  drawPine(ctx, w * 0.48, h * 0.77, h * 0.13, '#102136', 'rgba(204, 224, 250, 0.68)');
  drawPine(ctx, w * 0.95, h * 0.81, h * 0.27, '#0f2338', 'rgba(204, 224, 250, 0.75)');

  // Illuminated vintage crimson & gold Carousel on left third
  const cx = w * 0.175;
  const baseY = h * 0.80;
  const rw = w * 0.14;
  const ch = h * 0.26;
  const eaveY = baseY - ch * 0.66;
  const peakY = baseY - ch * 1.18;

  // Snow golden reflection
  const refl = ctx.createRadialGradient(cx, baseY + 6, 8, cx, baseY + 6, rw * 1.4);
  refl.addColorStop(0, 'rgba(255, 198, 108, 0.44)');
  refl.addColorStop(1, 'rgba(255, 198, 108, 0)');
  ctx.fillStyle = refl;
  ctx.beginPath();
  ctx.ellipse(cx, baseY + 6, rw * 1.4, h * 0.08, 0, 0, Math.PI * 2);
  ctx.fill();

  // Warm illuminated interior drum
  const core = ctx.createLinearGradient(cx - rw * 0.85, eaveY, cx + rw * 0.85, baseY);
  core.addColorStop(0, '#4f2014');
  core.addColorStop(0.5, '#b86c2c');
  core.addColorStop(1, '#4f2014');
  ctx.fillStyle = core;
  ctx.fillRect(cx - rw * 0.82, eaveY, rw * 1.64, baseY - eaveY);

  // Rotating brass poles & bobbing ivory horses
  for (let i = 0; i < 6; i++) {
    const ang = time * 0.65 + (i / 6) * Math.PI * 2;
    if (Math.sin(ang) < -0.5) continue;
    const hx = cx + Math.cos(ang) * rw * 0.68;
    const bob = Math.sin(time * 2.2 + i * 1.6) * h * 0.012;
    const hy = baseY - h * 0.068 + bob;

    ctx.strokeStyle = '#ffd682';
    ctx.lineWidth = Math.max(1.6, w * 0.0022);
    ctx.beginPath();
    ctx.moveTo(hx, eaveY);
    ctx.lineTo(hx, baseY - h * 0.016);
    ctx.stroke();

    // Stylized sculpted horse silhouette
    ctx.fillStyle = i % 2 === 0 ? '#fff3df' : '#f3dfc2';
    ctx.beginPath();
    ctx.ellipse(hx, hy, rw * 0.11, h * 0.018, -0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(hx + rw * 0.06, hy - h * 0.008);
    ctx.lineTo(hx + rw * 0.11, hy - h * 0.042);
    ctx.lineTo(hx + rw * 0.15, hy - h * 0.03);
    ctx.lineTo(hx + rw * 0.10, hy);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#c42230';
    ctx.fillRect(hx - rw * 0.04, hy - h * 0.018, rw * 0.08, h * 0.014);
  }

  // Ornate wooden base deck
  ctx.fillStyle = '#73101a';
  ctx.fillRect(cx - rw * 0.96, baseY - h * 0.022, rw * 1.92, h * 0.024);
  ctx.fillStyle = '#eec272';
  ctx.fillRect(cx - rw * 0.96, baseY - h * 0.024, rw * 1.92, h * 0.005);

  // Striped crimson-and-ivory conical canopy
  const stripes = 8;
  for (let i = 0; i < stripes; i++) {
    const x0 = cx - rw + (i / stripes) * rw * 2;
    const x1 = cx - rw + ((i + 1) / stripes) * rw * 2;
    ctx.fillStyle = i % 2 === 0 ? '#9c1624' : '#e6d8c3';
    ctx.beginPath();
    ctx.moveTo(cx, peakY);
    ctx.lineTo(x1, eaveY);
    ctx.lineTo(x0, eaveY);
    ctx.closePath();
    ctx.fill();
  }
  // Golden fascia & twinkling bulbs
  ctx.fillStyle = '#73101a';
  ctx.fillRect(cx - rw, eaveY - h * 0.006, rw * 2, h * 0.024);
  ctx.fillStyle = '#f0c470';
  ctx.fillRect(cx - rw, eaveY - h * 0.008, rw * 2, h * 0.005);
  for (let b = 0; b < 13; b++) {
    const bx = cx - rw * 0.92 + (b / 12) * rw * 1.84;
    const tw = 0.65 + 0.35 * Math.sin(time * 5 + b * 0.9);
    ctx.fillStyle = `rgba(255, 240, 178, ${tw})`;
    ctx.beginPath();
    ctx.arc(bx, eaveY + h * 0.006, Math.max(2, h * 0.0042), 0, Math.PI * 2);
    ctx.fill();
  }
  // Spire finial
  ctx.fillStyle = '#ffd580';
  ctx.beginPath();
  ctx.moveTo(cx - 5, peakY + 2);
  ctx.lineTo(cx, peakY - h * 0.055);
  ctx.lineTo(cx + 5, peakY + 2);
  ctx.closePath();
  ctx.fill();
  drawGlow(ctx, cx, peakY - h * 0.04, h * 0.06, 'rgba(255, 224, 148, 0.85)');

  // Two cozy wooden Christmas market stalls beside carousel
  const stalls = [
    { x: w * 0.325, y: h * 0.785, s: 1.0 },
    { x: w * 0.398, y: h * 0.77, s: 0.76 },
  ];
  for (const st of stalls) {
    const sw = w * 0.056 * st.s;
    const sh = h * 0.062 * st.s;
    ctx.fillStyle = '#3b2416';
    ctx.fillRect(st.x - sw * 0.5, st.y - sh, sw, sh);
    ctx.fillStyle = '#ffc76a';
    ctx.fillRect(st.x - sw * 0.38, st.y - sh * 0.76, sw * 0.76, sh * 0.42);
    drawGlow(ctx, st.x, st.y - sh * 0.55, sw * 1.1, 'rgba(255, 198, 108, 0.42)');
    ctx.fillStyle = '#e6effa';
    ctx.beginPath();
    ctx.moveTo(st.x - sw * 0.62, st.y - sh * 0.96);
    ctx.lineTo(st.x, st.y - sh * 1.44);
    ctx.lineTo(st.x + sw * 0.62, st.y - sh * 0.96);
    ctx.closePath();
    ctx.fill();
  }

  drawStreetLamp(ctx, w * 0.90, h * 0.86, h * 0.36, time);
}

function drawSnowCastle(ctx: CanvasRenderingContext2D, w: number, h: number, time: number): void {
  drawSky(ctx, w, h, '#040e24', '#0b2144', '#1f4273', time, STARS_MAIN, 'rgba(130, 196, 255, 0.18)');
  drawMoon(ctx, w * 0.14, h * 0.2, Math.min(w, h) * 0.044);
  drawMountainRange(ctx, w, h, h * 0.68, h * 0.22, '#22416e', '#0d1e3a', 91, 'rgba(202, 232, 255, 0.36)');

  // Fairytale crystal ice castle on snowy left hill
  const cx = w * 0.22;
  const by = h * 0.67;
  drawGlow(ctx, cx, by - h * 0.18, w * 0.22, 'rgba(148, 212, 255, 0.32)');

  const tower = (tx: number, tw: number, th: number, spireH: number) => {
    const body = ctx.createLinearGradient(tx - tw, by - th, tx + tw, by);
    body.addColorStop(0, '#c8e4ff');
    body.addColorStop(0.55, '#6a98ce');
    body.addColorStop(1, '#315486');
    ctx.fillStyle = body;
    ctx.fillRect(tx - tw * 0.5, by - th, tw, th);

    ctx.fillStyle = '#3b649c';
    ctx.beginPath();
    ctx.moveTo(tx - tw * 0.62, by - th);
    ctx.lineTo(tx, by - th - spireH);
    ctx.lineTo(tx + tw * 0.62, by - th);
    ctx.closePath();
    ctx.fill();

    // Snow highlight side
    ctx.fillStyle = 'rgba(235, 246, 255, 0.72)';
    ctx.beginPath();
    ctx.moveTo(tx - tw * 0.62, by - th);
    ctx.lineTo(tx, by - th - spireH);
    ctx.lineTo(tx, by - th);
    ctx.closePath();
    ctx.fill();

    // Lit arched golden windows
    ctx.fillStyle = '#ffe09b';
    const wy = by - th * 0.72;
    ctx.beginPath();
    ctx.roundRect(tx - tw * 0.16, wy, tw * 0.32, tw * 0.52, [8, 8, 0, 0]);
    ctx.fill();
  };

  tower(cx - w * 0.088, w * 0.032, h * 0.17, h * 0.09);
  tower(cx + w * 0.088, w * 0.032, h * 0.16, h * 0.085);
  tower(cx - w * 0.044, w * 0.038, h * 0.24, h * 0.11);
  tower(cx + w * 0.044, w * 0.038, h * 0.22, h * 0.105);
  // Central main keep & spire
  tower(cx, w * 0.056, h * 0.29, h * 0.16);
  // Grand illuminated gatehouse
  ctx.fillStyle = '#7ba6d9';
  ctx.fillRect(cx - w * 0.075, by - h * 0.08, w * 0.15, h * 0.085);
  ctx.fillStyle = '#ffd580';
  ctx.beginPath();
  ctx.roundRect(cx - w * 0.02, by - h * 0.056, w * 0.04, h * 0.06, [18, 18, 0, 0]);
  ctx.fill();
  drawGlow(ctx, cx, by - h * 0.025, w * 0.08, 'rgba(255, 214, 128, 0.56)');

  drawSnowGround(ctx, w, h, h * 0.72, '#5a80b0', '#122644');
  drawPine(ctx, w * 0.05, h * 0.8, h * 0.24, '#132a44', 'rgba(220, 240, 255, 0.82)');
  drawPine(ctx, w * 0.36, h * 0.78, h * 0.18, '#132a44', 'rgba(220, 240, 255, 0.78)');
  drawPine(ctx, w * 0.94, h * 0.82, h * 0.26, '#132a44', 'rgba(220, 240, 255, 0.8)');
  drawStreetLamp(ctx, w * 0.90, h * 0.86, h * 0.35, time);
}

export function renderSceneBackdrop(ctx: CanvasRenderingContext2D, id: SceneId, w: number, h: number, time: number): void {
  switch (id) {
    case 4:
      drawNightTrain(ctx, w, h, time);
      break;
    case 5:
      drawLighthouse(ctx, w, h, time);
      break;
    case 6:
      drawCandyland(ctx, w, h, time);
      break;
    case 7:
      drawCarousel(ctx, w, h, time);
      break;
    case 8:
    default:
      drawSnowCastle(ctx, w, h, time);
      break;
  }
}

export function renderSpringFair(ctx: CanvasRenderingContext2D, w: number, h: number, time: number): void {
  drawSky(ctx, w, h, '#1a060e', '#340b16', '#5e1720', time, STARS_SPRING, 'rgba(255, 130, 72, 0.14)');

  // Distant golden temple pagoda silhouette
  const px = w * 0.5;
  const py = h * 0.68;
  drawGlow(ctx, px, py - h * 0.16, w * 0.2, 'rgba(255, 178, 86, 0.36)');
  for (let tier = 0; tier < 3; tier++) {
    const tw = w * (0.11 - tier * 0.025);
    const ty = py - h * (0.09 + tier * 0.085);
    ctx.fillStyle = '#400e14';
    ctx.fillRect(px - tw * 0.42, ty, tw * 0.84, h * 0.07);
    ctx.fillStyle = '#ffd178';
    ctx.fillRect(px - tw * 0.14, ty + h * 0.02, tw * 0.28, h * 0.032);
    // Upturned eaves
    ctx.fillStyle = '#2c0a0f';
    ctx.beginPath();
    ctx.moveTo(px - tw * 0.72, ty - h * 0.004);
    ctx.quadraticCurveTo(px, ty - h * 0.048, px + tw * 0.72, ty - h * 0.004);
    ctx.lineTo(px + tw * 0.5, ty + h * 0.01);
    ctx.lineTo(px - tw * 0.5, ty + h * 0.01);
    ctx.closePath();
    ctx.fill();
  }

  // Snowy cobblestone festive avenue perspective
  const road = ctx.createLinearGradient(0, h * 0.66, 0, h);
  road.addColorStop(0, '#3a1b24');
  road.addColorStop(0.5, '#2b151e');
  road.addColorStop(1, '#1a0a10');
  ctx.fillStyle = road;
  ctx.fillRect(0, h * 0.66, w, h * 0.34);

  // Flanking traditional snow-roofed walls
  const drawSide = (side: -1 | 1) => {
    const edgeX = side === -1 ? 0 : w;
    const innerX = w * (0.5 + side * 0.18);
    ctx.fillStyle = '#2b0b12';
    ctx.beginPath();
    ctx.moveTo(edgeX, h * 0.18);
    ctx.lineTo(innerX, h * 0.48);
    ctx.lineTo(innerX, h * 0.74);
    ctx.lineTo(edgeX, h);
    ctx.closePath();
    ctx.fill();

    // Snow-topped eaves
    ctx.strokeStyle = 'rgba(255, 232, 224, 0.55)';
    ctx.lineWidth = Math.max(3, h * 0.012);
    ctx.beginPath();
    ctx.moveTo(edgeX, h * 0.24);
    ctx.lineTo(innerX, h * 0.5);
    ctx.stroke();

    // Gently swaying glowing red silk lanterns receding down avenue
    for (let i = 0; i < 6; i++) {
      const t = i / 5;
      const lx = edgeX + (innerX - edgeX) * (0.14 + t * 0.8);
      const ly = h * (0.28 + t * 0.22);
      const lr = Math.max(7, h * (0.044 - t * 0.025));
      const sway = Math.sin(time * 1.8 + i + (side === 1 ? 1.2 : 0)) * (4 - t * 2);

      drawGlow(ctx, lx + sway, ly + lr, lr * 3.4, 'rgba(255, 96, 56, 0.65)');
      ctx.fillStyle = '#d41c24';
      ctx.beginPath();
      ctx.ellipse(lx + sway, ly + lr * 0.6, lr * 0.9, lr * 0.75, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffd278';
      ctx.fillRect(lx + sway - lr * 0.35, ly - lr * 0.15, lr * 0.7, lr * 0.16);
      ctx.fillRect(lx + sway - lr * 0.35, ly + lr * 1.26, lr * 0.7, lr * 0.16);
      // Tassel
      ctx.strokeStyle = '#ffcb6b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(lx + sway, ly + lr * 1.4);
      ctx.lineTo(lx + sway * 1.3, ly + lr * 2.1);
      ctx.stroke();
    }
  };

  drawSide(-1);
  drawSide(1);

  // Soft snow patches & crimson-gold glow on ground
  drawGlow(ctx, w * 0.5, h * 0.82, w * 0.38, 'rgba(255, 118, 62, 0.28)');
}

let grainPattern: CanvasPattern | null = null;
function getGrain(ctx: CanvasRenderingContext2D): CanvasPattern | null {
  if (grainPattern) return grainPattern;
  const n = document.createElement('canvas');
  n.width = n.height = 128;
  const nctx = n.getContext('2d')!;
  const img = nctx.createImageData(128, 128);
  const rnd = seeded(77);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 110 + rnd() * 90;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  nctx.putImageData(img, 0, 0);
  grainPattern = ctx.createPattern(n, 'repeat');
  return grainPattern;
}

/**
 * Painterly finishing pass: soft focus, Orton bloom, warm/cool grade,
 * atmospheric haze, vignette and film grain.  Turns crisp vector shapes
 * into something that sits beside the painted backdrops.
 */
function finishPainterly(
  ctx: CanvasRenderingContext2D,
  src: HTMLCanvasElement,
  small: HTMLCanvasElement,
  w: number,
  h: number,
): void {
  // Soft focus base
  ctx.save();
  ctx.filter = 'blur(0.8px) saturate(1.08)';
  ctx.drawImage(src, 0, 0, w, h);
  ctx.restore();

  // Orton bloom via a downsampled copy (cheap blur), screened on top
  const sctx = small.getContext('2d')!;
  sctx.clearRect(0, 0, small.width, small.height);
  sctx.filter = 'blur(3px) brightness(1.1)';
  sctx.drawImage(src, 0, 0, small.width, small.height);
  sctx.filter = 'none';
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.globalAlpha = 0.42;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(small, 0, 0, w, h);
  ctx.restore();

  // Colour grade: cool sky, warm ground
  ctx.save();
  ctx.globalCompositeOperation = 'soft-light';
  const grade = ctx.createLinearGradient(0, 0, 0, h);
  grade.addColorStop(0, 'rgba(40, 70, 140, 0.55)');
  grade.addColorStop(0.55, 'rgba(120, 120, 140, 0.15)');
  grade.addColorStop(1, 'rgba(255, 190, 120, 0.35)');
  ctx.fillStyle = grade;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();

  // Horizon haze
  const haze = ctx.createLinearGradient(0, h * 0.5, 0, h * 0.82);
  haze.addColorStop(0, 'rgba(180, 205, 240, 0)');
  haze.addColorStop(0.5, 'rgba(180, 205, 240, 0.12)');
  haze.addColorStop(1, 'rgba(180, 205, 240, 0)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, h * 0.5, w, h * 0.32);

  // Vignette
  const v = ctx.createRadialGradient(w * 0.5, h * 0.45, Math.min(w, h) * 0.35, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
  v.addColorStop(0, 'rgba(2, 8, 20, 0)');
  v.addColorStop(1, 'rgba(2, 8, 20, 0.55)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, w, h);

  // Film grain
  const grain = getGrain(ctx);
  if (grain) {
    ctx.save();
    ctx.globalCompositeOperation = 'overlay';
    ctx.globalAlpha = 0.09;
    ctx.fillStyle = grain;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }
}

const thumbCache = new Map<SceneId, string>();

export function renderSceneThumb(id: SceneId): string {
  const cached = thumbCache.get(id);
  if (cached) return cached;
  const W = 448;
  const H = 280;
  const raw = document.createElement('canvas');
  raw.width = W;
  raw.height = H;
  renderSceneBackdrop(raw.getContext('2d')!, id, W, H, 2.4);
  const small = document.createElement('canvas');
  small.width = W / 4;
  small.height = H / 4;
  const c = document.createElement('canvas');
  c.width = 224;
  c.height = 140;
  const ctx = c.getContext('2d')!;
  ctx.scale(0.5, 0.5);
  finishPainterly(ctx, raw, small, W, H);
  const url = c.toDataURL('image/webp', 0.84);
  thumbCache.set(id, url);
  return url;
}

export class ScenePainter {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private raw = document.createElement('canvas');
  private rawCtx: CanvasRenderingContext2D;
  private small = document.createElement('canvas');
  private activeId: SceneId = 1;
  private visible = false;
  private w = 1280;
  private h = 720;
  private lastFrame = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('2D context unavailable');
    this.ctx = ctx;
    this.rawCtx = this.raw.getContext('2d')!;
    this.resize();
  }

  resize(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.canvas.width = Math.round(this.w * dpr);
    this.canvas.height = Math.round(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.raw.width = this.canvas.width;
    this.raw.height = this.canvas.height;
    this.rawCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.small.width = Math.max(64, Math.round(this.w / 5));
    this.small.height = Math.max(36, Math.round(this.h / 5));
  }

  private paint(timeSec: number): void {
    this.rawCtx.clearRect(0, 0, this.w, this.h);
    renderSceneBackdrop(this.rawCtx, this.activeId, this.w, this.h, timeSec);
    finishPainterly(this.ctx, this.raw, this.small, this.w, this.h);
  }

  setScene(id: SceneId, isCanvas: boolean): void {
    this.activeId = id;
    this.visible = isCanvas;
    this.canvas.classList.toggle('active', isCanvas);
    if (isCanvas) this.paint(performance.now() * 0.001);
  }

  render(timeSec: number): void {
    if (!this.visible) return;
    if (timeSec - this.lastFrame < 1 / 30) return;
    this.lastFrame = timeSec;
    this.paint(timeSec);
  }
}
