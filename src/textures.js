import * as THREE from 'three';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function toTexture(canvas, { repeat = true, srgb = true, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
  }
  t.anisotropy = aniso;
  t.needsUpdate = true;
  return t;
}

function speckle(ctx, w, h, rng, count, colors, minR = 1, maxR = 3) {
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = colors[(rng() * colors.length) | 0];
    const r = minR + rng() * (maxR - minR);
    ctx.beginPath();
    ctx.arc(rng() * w, rng() * h, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function softStains(ctx, w, h, rng, count, color = 'rgba(0,0,0,0.08)') {
  for (let i = 0; i < count; i++) {
    const x = rng() * w;
    const y = rng() * h;
    const g = ctx.createLinearGradient(x, y, x + (rng() - 0.5) * 30, y + 80 + rng() * 160);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, 4 + rng() * 16, 80 + rng() * 180);
  }
}

function hsl(h, s, l, a = 1) {
  return `hsla(${h}, ${s}%, ${l}%, ${a})`;
}

// ---------------------------------------------------------------- ground

export function asphaltTexture() {
  const c = makeCanvas(256, 256);
  const x = c.getContext('2d');
  const rng = mulberry32(11);
  x.fillStyle = '#303237';
  x.fillRect(0, 0, 256, 256);
  speckle(x, 256, 256, rng, 2600, ['rgba(255,255,255,0.035)', 'rgba(0,0,0,0.08)', 'rgba(190,180,165,0.05)'], 0.5, 1.8);
  // faint tar seams
  x.strokeStyle = 'rgba(15,15,18,0.35)';
  x.lineWidth = 1.5;
  for (let i = 0; i < 3; i++) {
    x.beginPath();
    let px = rng() * 256;
    let py = rng() * 256;
    x.moveTo(px, py);
    for (let j = 0; j < 5; j++) {
      px += (rng() - 0.5) * 80;
      py += (rng() - 0.5) * 80;
      x.lineTo(px, py);
    }
    x.stroke();
  }
  return toTexture(c);
}

export function roadTexture() {
  const W = 512;
  const H = 512;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  const rng = mulberry32(21);
  x.fillStyle = '#2d2f34';
  x.fillRect(0, 0, W, H);
  speckle(x, W, H, rng, 4200, ['rgba(255,255,255,0.04)', 'rgba(0,0,0,0.09)', 'rgba(200,185,160,0.045)'], 0.5, 2.2);
  // darker tire tracks in each lane
  const laneCenters = [128, 384, 64, 192, 320, 448];
  laneCenters.forEach((lx, i) => {
    x.fillStyle = `rgba(12,13,16,${i < 2 ? 0.16 : 0.11})`;
    x.fillRect(lx - 22, 0, 20, H);
    x.fillRect(lx + 2, 0, 20, H);
  });
  // patches / repairs
  for (let i = 0; i < 4; i++) {
    x.fillStyle = `rgba(${20 + rng() * 20},${22 + rng() * 20},${26 + rng() * 20},0.35)`;
    x.fillRect(rng() * W, rng() * H, 30 + rng() * 70, 16 + rng() * 40);
  }
  // edge lines
  x.fillStyle = 'rgba(235,232,220,0.82)';
  x.fillRect(18, 0, 5, H);
  x.fillRect(W - 23, 0, 5, H);
  // lane dashes at +-4.5m
  [128, 384].forEach((lx) => {
    x.fillStyle = 'rgba(240,236,222,0.86)';
    for (let y = 18; y < H; y += 170) x.fillRect(lx - 3, y, 6, 82);
  });
  // double yellow centre
  x.fillStyle = '#e0b23a';
  x.fillRect(W / 2 - 10, 0, 7, H);
  x.fillRect(W / 2 + 3, 0, 7, H);
  // weather the paint
  for (let i = 0; i < 220; i++) {
    x.fillStyle = 'rgba(45,47,52,0.45)';
    x.fillRect(rng() * W, rng() * H, 1 + rng() * 5, 1 + rng() * 3);
  }
  return toTexture(c, { aniso: 16 });
}

export function intersectionTexture() {
  const S = 512;
  const c = makeCanvas(S, S);
  const x = c.getContext('2d');
  const rng = mulberry32(31);
  x.fillStyle = '#2c2e33';
  x.fillRect(0, 0, S, S);
  speckle(x, S, S, rng, 3200, ['rgba(255,255,255,0.04)', 'rgba(0,0,0,0.09)', 'rgba(200,185,160,0.04)'], 0.5, 2);
  // crosswalks on all four sides
  const band = 58;
  x.fillStyle = 'rgba(238,234,222,0.85)';
  // top & bottom: stripes run across x
  for (let i = 0; i < 9; i++) {
    const px = 36 + i * 52;
    x.fillRect(px, 18, 28, band);
    x.fillRect(px, S - 18 - band, 28, band);
  }
  // left & right: stripes run across y
  for (let i = 0; i < 9; i++) {
    const py = 36 + i * 52;
    x.fillRect(18, py, band, 28);
    x.fillRect(S - 18 - band, py, band, 28);
  }
  // stop lines
  x.fillStyle = 'rgba(238,234,222,0.8)';
  x.fillRect(S / 2, S - 92, 228, 9);
  x.fillRect(30, 84, 228, 9);
  x.fillRect(84, 30, 9, 228);
  x.fillRect(S - 93, S / 2, 9, 228);
  // asphalt wear over markings
  for (let i = 0; i < 250; i++) {
    x.fillStyle = 'rgba(44,46,51,0.36)';
    x.fillRect(rng() * S, rng() * S, 2 + rng() * 6, 1 + rng() * 4);
  }
  return toTexture(c, { repeat: false, aniso: 16 });
}

export function sidewalkTexture() {
  const S = 512;
  const c = makeCanvas(S, S);
  const x = c.getContext('2d');
  const rng = mulberry32(41);
  x.fillStyle = '#b3aea4';
  x.fillRect(0, 0, S, S);
  speckle(x, S, S, rng, 5000, ['rgba(255,255,255,0.06)', 'rgba(0,0,0,0.055)', 'rgba(90,80,70,0.05)'], 0.5, 2.2);
  // concrete slabs 2x2 per tile
  x.strokeStyle = 'rgba(60,56,50,0.42)';
  x.lineWidth = 5;
  for (let i = 0; i <= 2; i++) {
    x.beginPath();
    x.moveTo(i * 256, 0);
    x.lineTo(i * 256, S);
    x.stroke();
    x.beginPath();
    x.moveTo(0, i * 256);
    x.lineTo(S, i * 256);
    x.stroke();
  }
  x.strokeStyle = 'rgba(255,255,255,0.16)';
  x.lineWidth = 2;
  for (let i = 0; i <= 2; i++) {
    x.beginPath();
    x.moveTo(i * 256 + 4, 0);
    x.lineTo(i * 256 + 4, S);
    x.stroke();
  }
  softStains(x, S, S, rng, 14, 'rgba(50,45,40,0.09)');
  // a few cracks
  x.strokeStyle = 'rgba(45,40,35,0.35)';
  x.lineWidth = 1.5;
  for (let i = 0; i < 5; i++) {
    let px = rng() * S;
    let py = rng() * S;
    x.beginPath();
    x.moveTo(px, py);
    for (let j = 0; j < 5; j++) {
      px += (rng() - 0.5) * 60;
      py += rng() * 30;
      x.lineTo(px, py);
    }
    x.stroke();
  }
  return toTexture(c, { aniso: 16 });
}

export function grassTexture() {
  const S = 256;
  const c = makeCanvas(S, S);
  const x = c.getContext('2d');
  const rng = mulberry32(51);
  x.fillStyle = '#5b6d3a';
  x.fillRect(0, 0, S, S);
  speckle(x, S, S, rng, 3600, ['rgba(150,170,80,0.22)', 'rgba(40,58,25,0.28)', 'rgba(110,125,70,0.22)'], 0.5, 2);
  return toTexture(c);
}

export function sandTexture() {
  const S = 512;
  const c = makeCanvas(S, S);
  const x = c.getContext('2d');
  const rng = mulberry32(61);
  const g = x.createLinearGradient(0, 0, S, 0);
  g.addColorStop(0, '#dcc092');
  g.addColorStop(0.5, '#cfb083');
  g.addColorStop(1, '#bfa074');
  x.fillStyle = g;
  x.fillRect(0, 0, S, S);
  speckle(x, S, S, rng, 6000, ['rgba(255,244,220,0.2)', 'rgba(110,85,55,0.16)', 'rgba(255,230,190,0.14)'], 0.5, 1.6);
  // wind ripples
  for (let i = 0; i < 28; i++) {
    x.strokeStyle = `rgba(110,86,58,${0.07 + rng() * 0.08})`;
    x.lineWidth = 2 + rng() * 3;
    x.beginPath();
    const yy = rng() * S;
    x.moveTo(0, yy);
    for (let px = 0; px <= S; px += 24) x.lineTo(px, yy + Math.sin(px * 0.03 + i) * 8);
    x.stroke();
  }
  return toTexture(c);
}

export function hillTexture() {
  const S = 512;
  const c = makeCanvas(S, S);
  const x = c.getContext('2d');
  const rng = mulberry32(71);
  x.fillStyle = '#6f7441';
  x.fillRect(0, 0, S, S);
  speckle(x, S, S, rng, 7000, ['rgba(120,130,65,0.3)', 'rgba(70,75,40,0.28)', 'rgba(160,140,80,0.2)', 'rgba(55,70,40,0.25)'], 0.6, 3.5);
  // dry brush patches
  for (let i = 0; i < 50; i++) {
    x.fillStyle = `rgba(${120 + rng() * 40},${100 + rng() * 30},${55 + rng() * 20},${0.08 + rng() * 0.1})`;
    x.beginPath();
    x.ellipse(rng() * S, rng() * S, 20 + rng() * 70, 8 + rng() * 22, rng() * 3, 0, Math.PI * 2);
    x.fill();
  }
  return toTexture(c);
}

export function woodTexture() {
  const S = 512;
  const c = makeCanvas(S, S);
  const x = c.getContext('2d');
  const rng = mulberry32(81);
  const planks = 10;
  const ph = S / planks;
  for (let i = 0; i < planks; i++) {
    const l = 28 + rng() * 12;
    x.fillStyle = `hsl(${24 + rng() * 10}, ${32 + rng() * 16}%, ${l}%)`;
    x.fillRect(0, i * ph, S, ph - 3);
    // grain
    for (let g = 0; g < 16; g++) {
      x.strokeStyle = `rgba(${50 + rng() * 30},${30 + rng() * 15},10,${0.08 + rng() * 0.12})`;
      x.lineWidth = 1 + rng();
      x.beginPath();
      const gy = i * ph + rng() * ph;
      x.moveTo(0, gy);
      for (let px = 0; px <= S; px += 32) x.lineTo(px, gy + Math.sin(px * 0.03 + g) * 2.2);
      x.stroke();
    }
    // plank gaps and nails
    x.fillStyle = 'rgba(20,14,10,0.75)';
    x.fillRect(0, i * ph + ph - 3, S, 3);
    x.fillStyle = 'rgba(25,18,12,0.6)';
    for (let n = 0; n < 2; n++) {
      x.beginPath();
      x.arc(20 + n * (S - 40), i * ph + ph * 0.5, 2.2, 0, 7);
      x.fill();
    }
  }
  return toTexture(c, { aniso: 16 });
}

// ---------------------------------------------------------------- facades

const FACADE_SIZE = 512;
const CELL = 128;

function glassPane(ctx, x, y, w, h, hue, sat, light, rng, warm = 0.2) {
  const g = ctx.createLinearGradient(x, y, x + w * 0.8, y + h);
  g.addColorStop(0, hsl(hue, sat, light + 16 + rng() * 8));
  g.addColorStop(0.45, hsl(hue + 4, sat, light + 2));
  g.addColorStop(1, hsl(hue - 4, sat * 0.85, light - 14));
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  // sky / sunset reflection sweeping across the pane
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = `rgba(255,${170 + rng() * 50},${110 + rng() * 40},${warm * (0.45 + rng() * 0.6)})`;
  ctx.beginPath();
  ctx.moveTo(x + w * rng() * 0.4, y);
  ctx.lineTo(x + w * (0.6 + rng() * 0.4), y);
  ctx.lineTo(x + w * (0.15 + rng() * 0.3), y + h);
  ctx.lineTo(x - w * 0.2, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.13)';
  ctx.beginPath();
  ctx.moveTo(x + w * 0.72, y);
  ctx.lineTo(x + w * 0.86, y);
  ctx.lineTo(x + w * 0.42, y + h);
  ctx.lineTo(x + w * 0.28, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawLit(ctxA, ctxE, x, y, w, h, rng, hue = 36) {
  // warm interior light on albedo + emissive canvas
  ctxA.save();
  ctxA.fillStyle = `rgba(${255},${190 + rng() * 30},${110 + rng() * 40},${0.62 + rng() * 0.25})`;
  ctxA.fillRect(x, y, w, h);
  ctxA.fillStyle = 'rgba(60,35,20,0.25)';
  ctxA.fillRect(x + w * (0.15 + rng() * 0.2), y + h * 0.55, w * 0.18, h * 0.45);
  ctxA.restore();
  const g = ctxE.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, `hsla(${hue}, 95%, 78%, 0.95)`);
  g.addColorStop(1, `hsla(${hue - 10}, 90%, 52%, 0.85)`);
  ctxE.fillStyle = g;
  ctxE.fillRect(x + 3, y + 3, w - 6, h - 6);
  // blinds / interior silhouettes on emissive
  ctxE.fillStyle = 'rgba(40,20,5,0.35)';
  if (rng() > 0.45) {
    for (let ly = y + 12; ly < y + h * 0.6; ly += 9) ctxE.fillRect(x + 3, ly, w - 6, 2.5);
  } else {
    ctxE.fillRect(x + w * (0.2 + rng() * 0.4), y + h * 0.5, w * 0.16, h * 0.5);
  }
}

function drawWindowAura(ctxA, x, y, w, h, rng) {
  ctxA.save();
  ctxA.shadowColor = 'rgba(255,170,90,0.55)';
  ctxA.shadowBlur = 10;
  ctxA.fillStyle = 'rgba(255,200,120,0.15)';
  ctxA.fillRect(x, y, w, h);
  ctxA.restore();
}

function makeFacade(style, seed) {
  const A = makeCanvas(FACADE_SIZE, FACADE_SIZE);
  const E = makeCanvas(FACADE_SIZE, FACADE_SIZE);
  const a = A.getContext('2d');
  const e = E.getContext('2d');
  const rng = mulberry32(seed);
  e.fillStyle = '#000';
  e.fillRect(0, 0, FACADE_SIZE, FACADE_SIZE);

  if (style === 'glass' || style === 'glassDark' || style === 'glassTeal') {
    const dark = style === 'glassDark';
    const teal = style === 'glassTeal';
    a.fillStyle = dark ? '#2a1e17' : teal ? '#102324' : '#152530';
    a.fillRect(0, 0, 512, 512);
    for (let gy = 0; gy < 4; gy++) {
      for (let gx = 0; gx < 4; gx++) {
        const px = gx * CELL;
        const py = gy * CELL;
        const wx = px + 6;
        const wy = py + 18;
        const ww = CELL - 12;
        const wh = CELL - 24;
        const hue = dark ? 29 : teal ? 178 : 204;
        const sat = dark ? 26 : teal ? 38 : 48;
        const light = dark ? 25 + rng() * 9 : teal ? 27 + rng() * 10 : 31 + rng() * 12;
        glassPane(a, wx, wy, ww, wh, hue, sat, light, rng, dark ? 0.36 : 0.24);
        // spandrel shadow line + highlights
        a.fillStyle = 'rgba(0,0,0,0.3)';
        a.fillRect(px, py, CELL, 7);
        a.fillStyle = 'rgba(255,255,255,0.12)';
        a.fillRect(px + 4, py + 8, CELL - 8, 2);
        const lit = rng() < (dark ? 0.26 : 0.2);
        if (lit) {
          drawLit(a, e, wx + 3, wy + 3, ww - 6, wh - 6, rng, dark ? 34 : 38);
          drawWindowAura(a, wx, wy, ww, wh, rng);
        }
      }
    }
    softStains(a, 512, 512, rng, 6, 'rgba(0,0,0,0.08)');
  } else if (style === 'modern') {
    a.fillStyle = '#c9c6bf';
    a.fillRect(0, 0, 512, 512);
    speckle(a, 512, 512, rng, 1500, ['rgba(255,255,255,0.07)', 'rgba(0,0,0,0.04)'], 0.5, 2);
    for (let gy = 0; gy < 4; gy++) {
      for (let gx = 0; gx < 4; gx++) {
        const px = gx * CELL;
        const py = gy * CELL;
        // panel joints
        a.fillStyle = 'rgba(50,48,45,0.35)';
        a.fillRect(px, py, CELL, 3);
        a.fillRect(px, py, 3, CELL);
        const accent = (gx + gy) % 4 === 0;
        if (accent) {
          a.fillStyle = ['#d15b2a', '#2a7c8a', '#c9a13b'][(gx + gy) % 3];
          a.fillRect(px + 8, py + 16, CELL - 16, 24);
        }
        const wx = px + 16;
        const wy = py + 48;
        const ww = CELL - 32;
        const wh = CELL - 66;
        a.fillStyle = '#1a2229';
        a.fillRect(wx - 4, wy - 4, ww + 8, wh + 8);
        glassPane(a, wx, wy, ww, wh, 203, 36, 28 + rng() * 9, rng, 0.2);
        a.fillStyle = 'rgba(230,230,225,0.8)';
        a.fillRect(wx + ww / 2 - 2, wy, 4, wh);
        if (rng() < 0.15) drawLit(a, e, wx + 3, wy + 3, ww - 6, wh - 6, rng, 39);
      }
    }
  } else if (style === 'concrete') {
    a.fillStyle = '#ada595';
    a.fillRect(0, 0, 512, 512);
    speckle(a, 512, 512, rng, 3800, ['rgba(255,255,255,0.06)', 'rgba(0,0,0,0.05)', 'rgba(90,80,65,0.06)'], 0.5, 2.6);
    softStains(a, 512, 512, rng, 16, 'rgba(60,52,40,0.1)');
    for (let gy = 0; gy < 4; gy++) {
      for (let gx = 0; gx < 4; gx++) {
        const px = gx * CELL;
        const py = gy * CELL;
        // floor band
        a.fillStyle = 'rgba(60,54,46,0.35)';
        a.fillRect(px, py + CELL - 8, CELL, 5);
        a.fillStyle = 'rgba(255,255,255,0.18)';
        a.fillRect(px, py + CELL - 12, CELL, 2);
        const wx = px + 22;
        const wy = py + 22;
        const ww = CELL - 44;
        const wh = CELL - 48;
        // frame
        a.fillStyle = '#d4cec1';
        a.fillRect(wx - 7, wy - 7, ww + 14, wh + 14);
        a.fillStyle = '#5e5a53';
        a.fillRect(wx - 3, wy - 3, ww + 6, wh + 6);
        glassPane(a, wx, wy, ww, wh, 203, 26, 21 + rng() * 8, rng, 0.2);
        a.fillStyle = 'rgba(30,30,30,0.75)';
        a.fillRect(wx + ww / 2 - 2, wy, 4, wh);
        a.fillRect(wx, wy + wh * 0.38, ww, 4);
        if (rng() < 0.19) {
          drawLit(a, e, wx + 2, wy + 2, ww - 4, wh - 4, rng, 36);
          drawWindowAura(a, wx, wy, ww, wh, rng);
        }
      }
    }
  } else if (style === 'deco') {
    a.fillStyle = '#d6c5a2';
    a.fillRect(0, 0, 512, 512);
    speckle(a, 512, 512, rng, 2400, ['rgba(255,250,235,0.09)', 'rgba(90,70,40,0.06)'], 0.5, 2.2);
    softStains(a, 512, 512, rng, 10, 'rgba(80,60,35,0.08)');
    for (let gy = 0; gy < 4; gy++) {
      for (let gx = 0; gx < 4; gx++) {
        const px = gx * CELL;
        const py = gy * CELL;
        // pilasters
        const pg = a.createLinearGradient(px, 0, px + 18, 0);
        pg.addColorStop(0, '#b8a37c');
        pg.addColorStop(0.45, '#f0e2c2');
        pg.addColorStop(1, '#cab68f');
        a.fillStyle = pg;
        a.fillRect(px, py, 16, CELL);
        a.fillStyle = 'rgba(70,55,30,0.35)';
        a.fillRect(px + 16, py, 3, CELL);
        // deco band under window
        a.fillStyle = '#b59a68';
        a.fillRect(px + 20, py + CELL - 26, CELL - 22, 10);
        a.fillStyle = '#7d6642';
        for (let d = 0; d < 6; d++) {
          a.beginPath();
          a.moveTo(px + 26 + d * 17, py + CELL - 24);
          a.lineTo(px + 35 + d * 17, py + CELL - 16);
          a.lineTo(px + 44 + d * 17, py + CELL - 24);
          a.closePath();
          a.fill();
        }
        const wx = px + 36;
        const wy = py + 26;
        const ww = CELL - 56;
        const wh = CELL - 62;
        a.fillStyle = '#f3e8d1';
        a.fillRect(wx - 6, wy - 6, ww + 12, wh + 12);
        a.fillStyle = '#5a5043';
        a.fillRect(wx - 2, wy - 2, ww + 4, wh + 4);
        glassPane(a, wx, wy, ww, wh, 192, 32, 22 + rng() * 8, rng, 0.26);
        a.fillStyle = 'rgba(40,35,28,0.85)';
        a.fillRect(wx + ww / 2 - 2, wy, 4, wh);
        a.fillRect(wx, wy + wh * 0.42, ww, 4);
        if (rng() < 0.22) {
          drawLit(a, e, wx + 2, wy + 2, ww - 4, wh - 4, rng, 35);
          drawWindowAura(a, wx, wy, ww, wh, rng);
        }
      }
    }
  } else if (style === 'brick') {
    a.fillStyle = '#6c5a4c';
    a.fillRect(0, 0, 512, 512);
    const bw = 32;
    const bh = 14;
    for (let row = 0; row < 512 / bh; row++) {
      const off = row % 2 ? -bw / 2 : 0;
      for (let col = -1; col < 512 / bw + 1; col++) {
        const shade = rng();
        const rr = 125 + shade * 45;
        const gg = 62 + shade * 28;
        const bb = 44 + shade * 22;
        a.fillStyle = `rgb(${rr | 0},${gg | 0},${bb | 0})`;
        a.fillRect(col * bw + off + 1.5, row * bh + 1.5, bw - 3, bh - 3);
      }
    }
    speckle(a, 512, 512, rng, 1200, ['rgba(0,0,0,0.1)', 'rgba(255,220,190,0.06)'], 0.5, 2.5);
    softStains(a, 512, 512, rng, 14, 'rgba(25,15,10,0.14)');
    for (let gy = 0; gy < 4; gy++) {
      for (let gx = 0; gx < 4; gx++) {
        const px = gx * CELL;
        const py = gy * CELL;
        const wx = px + 24;
        const wy = py + 20;
        const ww = CELL - 48;
        const wh = CELL - 42;
        // stone lintel + sill
        a.fillStyle = '#b8aa96';
        a.fillRect(wx - 10, wy - 12, ww + 20, 10);
        a.fillRect(wx - 10, wy + wh + 2, ww + 20, 9);
        a.fillStyle = '#211c19';
        a.fillRect(wx - 4, wy - 2, ww + 8, wh + 4);
        glassPane(a, wx, wy, ww, wh, 198, 24, 18 + rng() * 8, rng, 0.14);
        // industrial grid mullions
        a.fillStyle = 'rgba(42,34,28,0.95)';
        for (let c = 1; c < 3; c++) a.fillRect(wx + (ww / 3) * c - 2, wy, 4, wh);
        for (let r = 1; r < 4; r++) a.fillRect(wx, wy + (wh / 4) * r - 2, ww, 4);
        if (rng() < 0.24) {
          drawLit(a, e, wx + 2, wy + 2, ww - 4, wh - 4, rng, 33);
          e.fillStyle = 'rgba(20,10,0,0.55)';
          for (let c = 1; c < 3; c++) e.fillRect(wx + (ww / 3) * c - 2, wy, 4, wh);
          for (let r = 1; r < 4; r++) e.fillRect(wx, wy + (wh / 4) * r - 2, ww, 4);
          drawWindowAura(a, wx, wy, ww, wh, rng);
        }
      }
    }
  } else {
    // stucco variants: pink / mint / cream / blue
    const palettes = {
      stuccoPink: ['#d9a08d', '#c98c7a', '#f1c6b4'],
      stuccoMint: ['#9bb7a3', '#82a18e', '#c2d8c6'],
      stuccoCream: ['#d6c39d', '#c2ad83', '#efe2c2'],
      stuccoBlue: ['#92aec0', '#7b98ab', '#bdd3de'],
    };
    const [bg, dark, lightc] = palettes[style] || palettes.stuccoCream;
    a.fillStyle = bg;
    a.fillRect(0, 0, 512, 512);
    speckle(a, 512, 512, rng, 8000, ['rgba(255,255,255,0.07)', 'rgba(0,0,0,0.05)'], 0.5, 1.8);
    softStains(a, 512, 512, rng, 12, 'rgba(60,40,25,0.08)');
    for (let gy = 0; gy < 4; gy++) {
      for (let gx = 0; gx < 4; gx++) {
        const px = gx * CELL;
        const py = gy * CELL;
        // cornice line
        a.fillStyle = dark;
        a.fillRect(px, py, CELL, 3);
        a.fillStyle = lightc;
        a.fillRect(px, py + 4, CELL, 5);
        const wx = px + 28;
        const wy = py + 26;
        const ww = CELL - 56;
        const wh = CELL - 50;
        a.fillStyle = '#f4ece0';
        a.fillRect(wx - 8, wy - 8, ww + 16, wh + 16);
        a.fillStyle = '#4d4a45';
        a.fillRect(wx - 3, wy - 3, ww + 6, wh + 6);
        glassPane(a, wx, wy, ww, wh, 202, 26, 23 + rng() * 8, rng, 0.24);
        a.fillStyle = 'rgba(244,236,224,0.92)';
        a.fillRect(wx + ww / 2 - 3, wy, 6, wh);
        a.fillRect(wx, wy + wh * 0.36, ww, 5);
        // little window awning
        if ((gx + gy) % 3 === 0) {
          a.fillStyle = ['#b84a3c', '#2f6c78', '#d39a3a'][(gx + gy) % 3];
          a.beginPath();
          a.moveTo(wx - 12, wy - 14);
          a.lineTo(wx + ww + 12, wy - 14);
          a.lineTo(wx + ww + 2, wy - 2);
          a.lineTo(wx - 2, wy - 2);
          a.closePath();
          a.fill();
        }
        if (rng() < 0.17) {
          drawLit(a, e, wx + 2, wy + 2, ww - 4, wh - 4, rng, 36);
          drawWindowAura(a, wx, wy, ww, wh, rng);
        }
      }
    }
  }

  return {
    map: toTexture(A, { aniso: 16 }),
    emissiveMap: toTexture(E, { aniso: 8 }),
    tileW: 13.6,
    tileH: 14.4,
  };
}

export function createFacadeLibrary() {
  const defs = [
    ['glass', 'glass', 101],
    ['glassDark', 'glassDark', 102],
    ['glassTeal', 'glassTeal', 103],
    ['modern', 'modern', 104],
    ['concrete', 'concrete', 105],
    ['deco', 'deco', 106],
    ['brick', 'brick', 107],
    ['stuccoPink', 'stuccoPink', 108],
    ['stuccoMint', 'stuccoMint', 109],
    ['stuccoCream', 'stuccoCream', 110],
    ['stuccoBlue', 'stuccoBlue', 111],
  ];
  const mats = {};
  for (const [key, style, seed] of defs) {
    const f = makeFacade(style, seed);
    const mat = new THREE.MeshStandardMaterial({
      map: f.map,
      emissiveMap: f.emissiveMap,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.62,
      roughness: style.startsWith('glass') ? 0.22 : style === 'modern' ? 0.55 : 0.86,
      metalness: style.startsWith('glass') ? 0.62 : style === 'modern' ? 0.18 : 0.02,
      envMapIntensity: style.startsWith('glass') ? 1.2 : 0.55,
    });
    mat.userData.tileW = f.tileW;
    mat.userData.tileH = f.tileH;
    mat.name = `facade-${key}`;
    mats[key] = mat;
  }
  return mats;
}

// ---------------------------------------------------------------- storefronts

const SHOP_NAMES = {
  retail: [
    ['CAFE', '#f1e4c8', '#2a3a36'],
    ['VINYL', '#ffd35a', '#221a2e'],
    ['TACOS', '#fff4e0', '#b33b2b'],
    ['BOOKS', '#e9dcc0', '#274a45'],
    ['DINER', '#f8e9d2', '#a2312e'],
    ['PIZZA', '#ffe9b8', '#24553b'],
    ['RECORDS', '#f6d365', '#34213d'],
    ['SUNSET', '#f4e6d0', '#c2502e'],
  ],
  luxury: [
    ['MAISON', '#f3e8d3', '#1c1a18'],
    ['ATELIER', '#d8b56a', '#201d1a'],
    ['MONCEAU', '#f1e6d4', '#22201d'],
    ['LUXE', '#e6c583', '#1b1917'],
    ['MODE', '#efe4d2', '#24211e'],
    ['ORO', '#dcb668', '#1e1c19'],
    ['RODEO', '#f3e9d8', '#26221e'],
    ['NOIR', '#e8d6ac', '#1c1a18'],
  ],
  beach: [
    ['SURF SHACK', '#f7f1de', '#1c8f9c'],
    ['TACOS', '#fff3dc', '#e2593c'],
    ['SUNGLASSES', '#fff8e8', '#e07b2f'],
    ['ICE CREAM', '#fff2e8', '#d9557e'],
    ['BIKES', '#f3f5e8', '#2e7c62'],
    ['JUICE', '#fdf5d8', '#d69a22'],
    ['GIFTS', '#f8f0e0', '#4c7f9e'],
    ['SKATE', '#f6f0de', '#333a40'],
  ],
  brick: [
    ['ARTS CO.', '#e9d8b8', '#2d2620'],
    ['BREWERY', '#f0deb4', '#3a2a1d'],
    ['STUDIO 7', '#ecdcc0', '#2a2a2a'],
    ['ROASTERS', '#f1e2c4', '#3a2618'],
    ['GALLERY', '#efe9df', '#232323'],
    ['MAKER', '#ead8b4', '#27352e'],
    ['FLOWERS', '#f2e4cd', '#3f5a3b'],
    ['POTTERY', '#ebd9b8', '#4a3328'],
  ],
  lobby: [
    ['THE WILSHIRE', '#e8dfcf', '#1e2328'],
    ['777 TOWER', '#e4dccd', '#1d2228'],
    ['ONE CAL', '#e9e1d2', '#1b2126'],
    ['GRAND LA', '#e6dcc9', '#20252a'],
    ['PACIFIC', '#e8e0d1', '#1d2328'],
    ['BROADWAY', '#e4dbc9', '#1f2429'],
    ['GOLDEN', '#ece3d2', '#1c2126'],
    ['METRO', '#e6dfd0', '#1e2325'],
  ],
  hotel: [
    ['HOTEL', '#f4ead8', '#3b5870'],
    ['THE PALMS', '#f2e7d4', '#2f6a64'],
    ['OCEAN VIEW', '#f6ecdc', '#3b6f8f'],
    ['CASA DEL MAR', '#f2e7d3', '#376c7e'],
    ['BEVERLY', '#f4e9d6', '#7b4b63'],
    ['CHATEAU', '#f1e6d2', '#5a4d6e'],
    ['MARMONT', '#f4ead8', '#4e5c6e'],
    ['SHORE', '#f4ead9', '#3a7385'],
  ],
};

function makeStorefront(kind, seed) {
  const W = 1024;
  const H = 448;
  const A = makeCanvas(W, H);
  const E = makeCanvas(W, H);
  const a = A.getContext('2d');
  const e = E.getContext('2d');
  const rng = mulberry32(seed);
  e.fillStyle = '#000';
  e.fillRect(0, 0, W, H);

  const themes = {
    retail: { wall: '#bfb6a6', trim: '#544f49', base: '#4b4742', glassTop: '#365267', glassBot: '#1a2933' },
    luxury: { wall: '#d8ccb6', trim: '#2d2a26', base: '#282522', glassTop: '#3d3a3c', glassBot: '#1a1819' },
    beach: { wall: '#f0d9c2', trim: '#fbf4e5', base: '#6a9aa0', glassTop: '#4b8aa0', glassBot: '#1d4356' },
    brick: { wall: '#7c4a3b', trim: '#d9c9ae', base: '#3a2e28', glassTop: '#3d4d55', glassBot: '#1a2429' },
    lobby: { wall: '#b9b2a6', trim: '#2c2f33', base: '#25282c', glassTop: '#41637a', glassBot: '#101e29' },
    hotel: { wall: '#f2e7d5', trim: '#d9cbb6', base: '#62747d', glassTop: '#48748a', glassBot: '#1c3747' },
  };
  const th = themes[kind] || themes.retail;
  a.fillStyle = th.wall;
  a.fillRect(0, 0, W, H);
  speckle(a, W, H, rng, 2600, ['rgba(255,255,255,0.05)', 'rgba(0,0,0,0.05)'], 0.5, 2.2);
  if (kind === 'brick') {
    for (let row = 0; row < H / 16; row++) {
      for (let col = -1; col < W / 36 + 1; col++) {
        const off = row % 2 ? -18 : 0;
        a.fillStyle = `rgba(${100 + rng() * 50},${55 + rng() * 22},${40 + rng() * 16},0.55)`;
        a.fillRect(col * 36 + off + 1.5, row * 16 + 1.5, 33, 13);
      }
    }
  }

  const names = SHOP_NAMES[kind] || SHOP_NAMES.retail;
  for (let s = 0; s < 2; s++) {
    const x0 = s * 512;
    const [name, ink, accent] = names[Math.floor(rng() * names.length) % names.length];
    // pilaster edge
    a.fillStyle = th.trim;
    a.fillRect(x0, 0, 12, H);
    a.fillRect(x0 + 500, 0, 12, H);
    // fascia board
    a.fillStyle = kind === 'beach' ? accent : kind === 'luxury' ? '#1f1c19' : th.trim;
    a.fillRect(x0 + 12, 28, 488, 104);
    a.fillStyle = 'rgba(255,255,255,0.12)';
    a.fillRect(x0 + 22, 36, 468, 3);
    // shop name
    const label = name;
    let fsize = 74;
    a.textAlign = 'center';
    a.textBaseline = 'middle';
    do {
      a.font = `900 ${fsize}px "Arial Narrow", "Helvetica Neue", Arial, sans-serif`;
      fsize -= 2;
    } while (a.measureText(label).width > 420 && fsize > 28);
    a.fillStyle = kind === 'beach' ? '#fff8ec' : kind === 'luxury' ? '#e2c07a' : ink;
    a.shadowColor = 'rgba(0,0,0,0.35)';
    a.shadowBlur = 4;
    a.shadowOffsetY = 3;
    a.fillText(label, x0 + 256, 84);
    a.shadowColor = 'transparent';
    a.shadowBlur = 0;
    a.shadowOffsetY = 0;
    // emissive letters for some signs
    e.font = `900 74px "Arial Narrow", "Helvetica Neue", Arial, sans-serif`;
    e.textAlign = 'center';
    e.textBaseline = 'middle';
    e.fillStyle = kind === 'luxury' ? 'rgba(255,215,150,0.35)' : kind === 'beach' ? 'rgba(160,250,255,0.45)' : 'rgba(255,210,130,0.38)';
    e.fillText(label, x0 + 256, 84);

    // awning
    const aw = kind === 'beach' || kind === 'retail';
    if (aw) {
      const c1 = kind === 'beach' ? accent : '#e7d8b8';
      const c2 = kind === 'beach' ? '#fff7e8' : accent;
      const n = 16;
      for (let i = 0; i < n; i++) {
        a.fillStyle = i % 2 ? c1 : c2;
        a.beginPath();
        a.moveTo(x0 + 24 + (i * 464) / n, 132);
        a.lineTo(x0 + 24 + ((i + 1) * 464) / n, 132);
        a.lineTo(x0 + 24 + ((i + 1) * 464) / n + 4, 176);
        a.lineTo(x0 + 24 + (i * 464) / n + 4, 176);
        a.closePath();
        a.fill();
      }
      a.fillStyle = 'rgba(0,0,0,0.25)';
      a.fillRect(x0 + 20, 176, 472, 8);
    }

    // big display window
    const wx = x0 + 34;
    const wy = 192;
    const ww = 332;
    const wh = 196;
    a.fillStyle = '#1c1c1c';
    a.fillRect(wx - 8, wy - 8, ww + 16, wh + 16);
    const g = a.createLinearGradient(wx, wy, wx + ww, wy + wh);
    g.addColorStop(0, th.glassTop);
    g.addColorStop(0.5, th.glassBot);
    g.addColorStop(1, th.glassTop);
    a.fillStyle = g;
    a.fillRect(wx, wy, ww, wh);
    // reflection sweep
    a.save();
    a.beginPath();
    a.rect(wx, wy, ww, wh);
    a.clip();
    a.fillStyle = 'rgba(255,205,140,0.24)';
    a.beginPath();
    a.moveTo(wx + 180, wy);
    a.lineTo(wx + 300, wy);
    a.lineTo(wx + 100, wy + wh);
    a.lineTo(wx - 20, wy + wh);
    a.closePath();
    a.fill();
    // interior display
    const lit = kind !== 'lobby' || rng() < 0.6;
    if (lit) {
      a.fillStyle = kind === 'luxury' ? 'rgba(255,214,150,0.35)' : 'rgba(255,196,120,0.38)';
      a.fillRect(wx, wy, ww, wh);
      // mannequins / shelves / lamps silhouettes
      a.fillStyle = 'rgba(25,20,16,0.5)';
      for (let i = 0; i < 3; i++) {
        if (kind === 'retail' || kind === 'beach') {
          a.fillRect(wx + 30 + i * 96, wy + 105 + rng() * 20, 42, 90);
          a.beginPath();
          a.arc(wx + 51 + i * 96, wy + 94 + rng() * 20, 15, 0, 7);
          a.fill();
        } else {
          a.fillRect(wx + 28 + i * 98, wy + 120, 56, 76);
        }
      }
      // hanging pendant lights
      a.fillStyle = 'rgba(255,238,190,0.9)';
      for (let i = 0; i < 4; i++) {
        a.beginPath();
        a.arc(wx + 46 + i * 80, wy + 30, 8, 0, 7);
        a.fill();
      }
      // emissive interior
      const eg = e.createLinearGradient(wx, wy, wx, wy + wh);
      eg.addColorStop(0, 'rgba(255,215,150,0.8)');
      eg.addColorStop(1, 'rgba(255,160,80,0.55)');
      e.fillStyle = eg;
      e.fillRect(wx + 4, wy + 4, ww - 8, wh - 8);
      e.fillStyle = 'rgba(20,10,0,0.6)';
      for (let i = 0; i < 3; i++) {
        if (kind === 'retail' || kind === 'beach') {
          e.fillRect(wx + 30 + i * 96, wy + 105 + rng() * 20, 42, 90);
        } else {
          e.fillRect(wx + 28 + i * 98, wy + 120, 56, 76);
        }
      }
    }
    a.fillStyle = 'rgba(240,240,235,0.2)';
    a.fillRect(wx + ww / 2 - 2, wy, 4, wh);
    // door
    const dx = x0 + 392;
    a.fillStyle = '#222';
    a.fillRect(dx - 6, 186, 100, 214);
    a.fillStyle = th.glassTop;
    a.fillRect(dx, 192, 88, 200);
    a.fillStyle = 'rgba(255,200,130,0.3)';
    a.fillRect(dx, 192, 88, 200);
    a.fillStyle = '#d9c79a';
    a.fillRect(dx + 72, 288, 5, 30);
    if (lit) {
      e.fillStyle = 'rgba(255,190,110,0.65)';
      e.fillRect(dx + 2, 194, 84, 198);
    }
    // base plinth
    a.fillStyle = th.base;
    a.fillRect(x0, 400, 512, 48);
    a.fillStyle = 'rgba(255,255,255,0.1)';
    a.fillRect(x0, 400, 512, 4);
  }
  softStains(a, W, H, rng, 12, 'rgba(20,15,10,0.08)');

  return {
    map: toTexture(A, { aniso: 16 }),
    emissiveMap: toTexture(E, { aniso: 8 }),
    tileW: 10,
    tileH: 4.2,
  };
}

export function createStorefrontLibrary() {
  const defs = [
    ['retail', 'retail', 301],
    ['luxury', 'luxury', 302],
    ['beach', 'beach', 303],
    ['brick', 'brick', 304],
    ['lobby', 'lobby', 305],
    ['hotel', 'hotel', 306],
  ];
  const mats = {};
  for (const [key, style, seed] of defs) {
    const f = makeStorefront(style, seed);
    const mat = new THREE.MeshStandardMaterial({
      map: f.map,
      emissiveMap: f.emissiveMap,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.7,
      roughness: key === 'lobby' ? 0.25 : 0.7,
      metalness: key === 'lobby' ? 0.45 : 0.02,
      envMapIntensity: key === 'lobby' ? 0.9 : 0.4,
    });
    mat.userData.tileW = f.tileW;
    mat.userData.tileH = f.tileH;
    mat.name = `storefront-${key}`;
    mats[key] = mat;
  }
  return mats;
}

// ---------------------------------------------------------------- signs & decals

export function textTexture(text, {
  w = 1024, h = 256, bg = '#111', color = '#fff', font = '900 150px "Arial Narrow", Impact, sans-serif',
  border = null, sub = null, subColor = null, italic = false, align = 'center', glow = null, pad = 0,
} = {}) {
  const c = makeCanvas(w, h);
  const x = c.getContext('2d');
  if (bg) {
    x.fillStyle = bg;
    x.fillRect(0, 0, w, h);
  } else {
    x.clearRect(0, 0, w, h);
  }
  if (border) {
    x.strokeStyle = border;
    x.lineWidth = Math.max(6, h * 0.035);
    x.strokeRect(x.lineWidth / 2, x.lineWidth / 2, w - x.lineWidth, h - x.lineWidth);
  }
  x.textAlign = align;
  x.textBaseline = 'middle';
  x.font = font;
  if (italic) {
    x.save();
    x.transform(1, 0, -0.12, 1, h * 0.06, 0);
  }
  if (glow) {
    x.shadowColor = glow;
    x.shadowBlur = 28;
  }
  let fs = parseInt(font.match(/(\d+)px/)?.[1] || '150', 10);
  do {
    x.font = font.replace(/\d+px/, `${fs}px`);
    fs -= 4;
  } while (x.measureText(text).width > w - pad * 2 - 30 && fs > 24);
  const tx = align === 'center' ? w / 2 : align === 'left' ? pad + 20 : w - pad - 20;
  const ty = sub ? h * 0.43 : h * 0.52;
  x.fillStyle = color;
  x.fillText(text, tx, ty);
  if (glow) {
    x.shadowBlur = 0;
    x.fillText(text, tx, ty);
  }
  if (italic) x.restore();
  if (sub) {
    x.font = `700 ${Math.round(h * 0.16)}px "Helvetica Neue", Arial, sans-serif`;
    x.fillStyle = subColor || color;
    x.fillText(sub, w / 2, h * 0.8);
  }
  return c;
}

export function signTexture(opts) {
  const c = textTexture(opts.text, opts);
  return toTexture(c, { repeat: false, aniso: 16 });
}

export function hollywoodSignTexture() {
  const W = 2048;
  const H = 512;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  x.clearRect(0, 0, W, H);
  const letters = 'HOLLYWOOD'.split('');
  const base = 400;
  letters.forEach((ch, i) => {
    const widths = [150, 165, 130, 130, 160, 150, 170, 165, 150];
    const total = widths.reduce((s, v) => s + v, 0) + 40 * (letters.length - 1);
    let px = (W - total) / 2;
    for (let k = 0; k < i; k++) px += widths[k] + 40;
    const w = widths[i];
    const h = 300 + (i === 4 || i === 5 ? 10 : 0);
    x.save();
    x.translate(px + w / 2, base);
    x.transform(1, 0, (i - 4) * 0.012, 1, 0, 0);
    x.font = `900 ${h}px "Arial Narrow", Impact, sans-serif`;
    x.textAlign = 'center';
    x.textBaseline = 'alphabetic';
    x.fillStyle = 'rgba(30,25,20,0.4)';
    x.fillText(ch, 8, 8);
    x.fillStyle = '#f4efe4';
    x.fillText(ch, 0, 0);
    x.fillStyle = 'rgba(120,105,85,0.35)';
    for (let k = 0; k < 10; k++) x.fillRect(-w / 2 + ((k * 37 + i * 13) % w), -h * (0.3 + ((k * 0.19) % 0.6)), 3 + ((k * 7) % 5), 18 + ((k * 11) % 40));
    x.restore();
  });
  return toTexture(c, { repeat: false, aniso: 16 });
}

export function santaMonicaSignTexture() {
  const W = 1024;
  const H = 256;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#f8f1df');
  g.addColorStop(1, '#e8dcc0');
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
  x.strokeStyle = '#1d6a8a';
  x.lineWidth = 14;
  x.strokeRect(7, 7, W - 14, H - 14);
  x.fillStyle = '#1d5f83';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.font = '900 112px "Arial Narrow", Impact, sans-serif';
  x.fillText('SANTA MONICA', W / 2, 96);
  x.fillStyle = '#c9512f';
  x.font = '900 66px "Arial Narrow", Impact, sans-serif';
  x.fillText('YACHT HARBOR  ·  PIER', W / 2, 190);
  // little waves
  x.strokeStyle = '#1d6a8a';
  x.lineWidth = 5;
  for (let k = 0; k < 2; k++) {
    x.beginPath();
    for (let px = 0; px <= W; px += 8) x.lineTo(px, 222 + k * 12 + Math.sin(px * 0.04 + k) * 5);
    x.stroke();
  }
  return toTexture(c, { repeat: false, aniso: 16 });
}

export function veniceSignTexture() {
  const W = 1024;
  const H = 256;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  x.fillStyle = '#101417';
  x.fillRect(0, 0, W, H);
  x.strokeStyle = '#f4f1e8';
  x.lineWidth = 8;
  x.strokeRect(10, 10, W - 20, H - 20);
  x.fillStyle = '#f7f4ea';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.font = '900 168px "Arial Narrow", Impact, sans-serif';
  x.letterSpacing = '14px';
  x.fillText('VENICE', W / 2, 124);
  x.strokeStyle = '#44c2c9';
  x.lineWidth = 7;
  for (let k = 0; k < 2; k++) {
    x.beginPath();
    for (let px = 150; px <= W - 150; px += 8) x.lineTo(px, 208 + k * 12 + Math.sin(px * 0.045 + k) * 5);
    x.stroke();
  }
  return toTexture(c, { repeat: false, aniso: 16 });
}

export function rodeoSignTexture() {
  const W = 1024;
  const H = 256;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  x.fillStyle = '#171513';
  x.fillRect(0, 0, W, H);
  x.strokeStyle = '#d8b56a';
  x.lineWidth = 10;
  x.strokeRect(12, 12, W - 24, H - 24);
  x.strokeStyle = 'rgba(216,181,106,0.5)';
  x.lineWidth = 3;
  x.strokeRect(28, 28, W - 56, H - 56);
  x.fillStyle = '#e7c881';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.font = '900 150px "Arial Narrow", Impact, sans-serif';
  x.letterSpacing = '8px';
  x.fillText('RODEO DRIVE', W / 2, 118);
  x.font = '700 44px "Helvetica Neue", Arial, sans-serif';
  x.letterSpacing = '12px';
  x.fillStyle = '#f1e5ca';
  x.fillText('BEVERLY HILLS', W / 2, 210);
  return toTexture(c, { repeat: false, aniso: 16 });
}

export function starTileTexture() {
  const S = 256;
  const c = makeCanvas(S, S);
  const x = c.getContext('2d');
  x.fillStyle = '#b7afa2';
  x.fillRect(0, 0, S, S);
  speckle(x, S, S, rngLocal(91), 900, ['rgba(255,255,255,0.08)', 'rgba(0,0,0,0.06)'], 0.5, 2);
  // charcoal star tile
  x.fillStyle = '#3b3936';
  x.fillRect(28, 28, 200, 200);
  x.fillStyle = '#c9a14a';
  x.strokeStyle = '#e4c574';
  x.lineWidth = 5;
  x.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 40 : 88;
    const ang = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = 128 + Math.cos(ang) * r;
    const py = 122 + Math.sin(ang) * r;
    if (i === 0) x.moveTo(px, py);
    else x.lineTo(px, py);
  }
  x.closePath();
  x.fill();
  x.stroke();
  x.fillStyle = '#3b3936';
  x.font = '900 22px Arial, sans-serif';
  x.textAlign = 'center';
  x.fillText('HOLLYWOOD', 128, 198);
  return toTexture(c, { repeat: false, aniso: 16 });
}

function rngLocal(seed) {
  return mulberry32(seed);
}

export function billboardTexture(kind) {
  const W = 1024;
  const H = 512;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  const rng = mulberry32(500 + kind * 17);
  if (kind === 0) {
    // Sunset Drive
    const g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#2a1a3e');
    g.addColorStop(0.5, '#c2443f');
    g.addColorStop(1, '#ffb347');
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    // sun
    x.fillStyle = '#ffe08a';
    x.beginPath();
    x.arc(760, 300, 150, 0, 7);
    x.fill();
    x.fillStyle = '#2a1a3e';
    for (let i = 0; i < 8; i++) x.fillRect(560, 260 + i * 24, 420, 8 + i * 1.5);
    // palm silhouettes
    x.fillStyle = '#160d20';
    x.fillRect(150, 260, 18, 252);
    for (let i = 0; i < 8; i++) {
      x.save();
      x.translate(159, 260);
      x.rotate((i - 3.5) * 0.42);
      x.beginPath();
      x.ellipse(0, -95, 26, 110, 0, 0, 7);
      x.fill();
      x.restore();
    }
    x.fillStyle = '#fff6e0';
    x.font = '900 128px "Arial Narrow", Impact, sans-serif';
    x.textAlign = 'left';
    x.fillText('SUNSET', 250, 120);
    x.fillStyle = '#ffe7b0';
    x.font = '900 72px "Arial Narrow", Impact, sans-serif';
    x.fillText('DRIVE  LOS  ANGELES', 254, 190);
  } else if (kind === 1) {
    // Visit LA
    x.fillStyle = '#f4e7cf';
    x.fillRect(0, 0, W, H);
    x.fillStyle = '#d8572f';
    x.fillRect(0, 0, 46, H);
    x.fillStyle = '#b33b2b';
    x.font = '900 170px "Arial Narrow", Impact, sans-serif';
    x.textAlign = 'center';
    x.fillText('LOS ANGELES', W / 2, 200);
    x.fillStyle = '#243b3e';
    x.font = '900 92px "Arial Narrow", Impact, sans-serif';
    x.fillText('COME FOR THE GOLDEN HOUR', W / 2, 322);
    x.fillStyle = '#d8572f';
    x.fillRect(90, 380, W - 180, 12);
    x.fillStyle = '#243b3e';
    x.font = '700 46px Georgia, serif';
    x.fillText('visit  ·  explore  ·  cruise', W / 2, 450);
  } else if (kind === 2) {
    // Pacific Park
    x.fillStyle = '#0f4c63';
    x.fillRect(0, 0, W, H);
    const g = x.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#43b5c4');
    g.addColorStop(1, '#f7c56b');
    x.fillStyle = g;
    x.beginPath();
    x.arc(820, 256, 250, 0, 7);
    x.fill();
    // wheel
    x.strokeStyle = '#ffffff';
    x.lineWidth = 12;
    x.beginPath();
    x.arc(820, 256, 170, 0, 7);
    x.stroke();
    for (let i = 0; i < 12; i++) {
      x.save();
      x.translate(820, 256);
      x.rotate((i * Math.PI) / 6);
      x.beginPath();
      x.moveTo(0, 0);
      x.lineTo(0, -170);
      x.stroke();
      x.fillStyle = ['#ef5b5b', '#f5c84c', '#41a6b0'][i % 3];
      x.beginPath();
      x.arc(0, -170, 15, 0, 7);
      x.fill();
      x.restore();
    }
    x.fillStyle = '#fff7e4';
    x.textAlign = 'left';
    x.font = '900 150px "Arial Narrow", Impact, sans-serif';
    x.fillText('PACIFIC', 50, 190);
    x.fillText('PARK', 50, 330);
    x.font = '700 48px Arial, sans-serif';
    x.fillText('SANTA MONICA PIER', 56, 430);
  } else if (kind === 3) {
    // Neon nights
    x.fillStyle = '#14101f';
    x.fillRect(0, 0, W, H);
    x.strokeStyle = '#45e0ea';
    x.lineWidth = 10;
    x.shadowColor = '#45e0ea';
    x.shadowBlur = 26;
    x.strokeRect(36, 36, W - 72, H - 72);
    x.fillStyle = '#ff7ac8';
    x.font = '900 152px "Arial Narrow", Impact, sans-serif';
    x.textAlign = 'center';
    x.fillText('K-TOWN', W / 2, 232);
    x.shadowColor = '#ffd166';
    x.fillStyle = '#ffd166';
    x.font = '900 76px "Arial Narrow", Impact, sans-serif';
    x.fillText('OPEN LATE  ·  WILSHIRE BLVD', W / 2, 370);
    x.shadowBlur = 0;
  } else {
    // Arts district mural
    x.fillStyle = '#e9b94b';
    x.fillRect(0, 0, W, H);
    const cols = ['#d24b35', '#2b7d87', '#f4e6c8', '#1f2d3a', '#e07c9c', '#6e9b5b'];
    for (let i = 0; i < 14; i++) {
      x.fillStyle = cols[(rng() * cols.length) | 0];
      x.beginPath();
      x.moveTo(rng() * W, rng() * H);
      x.lineTo(rng() * W, rng() * H);
      x.lineTo(rng() * W, rng() * H);
      x.closePath();
      x.fill();
    }
    x.fillStyle = 'rgba(18,20,24,0.85)';
    x.fillRect(0, 300, W, 212);
    x.fillStyle = '#f7e9c9';
    x.font = '900 138px "Arial Narrow", Impact, sans-serif';
    x.textAlign = 'center';
    x.fillText('ARTS DISTRICT', W / 2, 420);
    x.font = '700 38px Arial, sans-serif';
    x.fillText('CREATE  ·  DRIFT  ·  REPEAT', W / 2, 480);
  }
  return toTexture(c, { repeat: false, aniso: 16 });
}

export function ledBandTexture(text = 'LA LIVE  ·  CRYPTO.COM ARENA  ·  ') {
  const W = 2048;
  const H = 128;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  x.fillStyle = '#080b10';
  x.fillRect(0, 0, W, H);
  x.textBaseline = 'middle';
  x.textAlign = 'center';
  x.font = '900 78px "Arial Narrow", Impact, sans-serif';
  x.fillStyle = '#7ff4ff';
  x.shadowColor = '#2ad4ff';
  x.shadowBlur = 18;
  x.fillText(text, W / 2, H / 2 + 4);
  x.fillStyle = '#ffe27a';
  x.fillText(text, W / 2, H / 2 + 4);
  x.shadowBlur = 0;
  return toTexture(c, { repeat: false, aniso: 8 });
}

export function ledTickerTexture() {
  const W = 2048;
  const H = 128;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  x.fillStyle = '#090c12';
  x.fillRect(0, 0, W, H);
  x.fillStyle = '#ffcf5a';
  x.font = '900 64px "Arial Narrow", Impact, sans-serif';
  x.textBaseline = 'middle';
  x.fillText('LA LIVE  ★  CRYPTO.COM ARENA  ★  SUNSET DRIVE  ★  LOS ANGELES  ★  LA LIVE  ★  CRYPTO.COM ARENA  ★  SUNSET DRIVE  ★  LOS ANGELES  ★  ', 20, H / 2 + 4);
  return toTexture(c, { aniso: 8 });
}

export function licensePlateTexture(text = 'SUNSET') {
  const W = 256;
  const H = 128;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  x.fillStyle = '#f4f1e6';
  x.fillRect(0, 0, W, H);
  x.strokeStyle = '#1e3c6e';
  x.lineWidth = 6;
  x.strokeRect(4, 4, W - 8, H - 8);
  x.fillStyle = '#b3261e';
  x.font = 'italic 700 26px Georgia, serif';
  x.textAlign = 'center';
  x.fillText('California', W / 2, 30);
  x.fillStyle = '#17274d';
  x.font = '900 62px "Arial Narrow", Impact, sans-serif';
  x.fillText(text, W / 2, 92);
  return toTexture(c, { repeat: false });
}

export function smokeTexture() {
  const S = 128;
  const c = makeCanvas(S, S);
  const x = c.getContext('2d');
  const g = x.createRadialGradient(S / 2, S / 2, 2, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(255,255,255,0.85)');
  g.addColorStop(0.35, 'rgba(240,235,228,0.5)');
  g.addColorStop(0.7, 'rgba(230,225,218,0.16)');
  g.addColorStop(1, 'rgba(230,225,218,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, S, S);
  return toTexture(c, { repeat: false, srgb: true, aniso: 1 });
}

export function wheelFaceTexture() {
  const S = 256;
  const c = makeCanvas(S, S);
  const x = c.getContext('2d');
  x.fillStyle = '#0d0d0f';
  x.fillRect(0, 0, S, S);
  // tire
  x.fillStyle = '#17181b';
  x.beginPath();
  x.arc(128, 128, 126, 0, 7);
  x.fill();
  x.fillStyle = '#2a2c30';
  x.beginPath();
  x.arc(128, 128, 98, 0, 7);
  x.fill();
  // rim dish
  const g = x.createRadialGradient(118, 112, 8, 128, 128, 92);
  g.addColorStop(0, '#e8eaee');
  g.addColorStop(0.45, '#9ca2ab');
  g.addColorStop(1, '#3e4249');
  x.fillStyle = g;
  x.beginPath();
  x.arc(128, 128, 88, 0, 7);
  x.fill();
  // dark gaps
  x.fillStyle = '#1a1c20';
  for (let i = 0; i < 5; i++) {
    x.save();
    x.translate(128, 128);
    x.rotate((i * Math.PI * 2) / 5 + 0.31);
    x.beginPath();
    x.ellipse(0, -56, 21, 26, 0, 0, 7);
    x.fill();
    x.restore();
  }
  x.fillStyle = '#777d87';
  x.beginPath();
  x.arc(128, 128, 22, 0, 7);
  x.fill();
  x.fillStyle = '#d7dbe0';
  x.beginPath();
  x.arc(128, 128, 10, 0, 7);
  x.fill();
  return toTexture(c, { repeat: false });
}

export function cloudTexture(seed = 1) {
  const W = 512;
  const H = 192;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  const rng = mulberry32(seed * 991 + 7);
  x.clearRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) {
    const px = 70 + rng() * (W - 140);
    const py = 85 + (rng() - 0.5) * 55;
    const rx = 50 + rng() * 90;
    const ry = 18 + rng() * 26;
    const g = x.createRadialGradient(px, py, 2, px, py, rx);
    const warm = py > 95;
    g.addColorStop(0, warm ? 'rgba(255,196,158,0.5)' : 'rgba(255,236,222,0.55)');
    g.addColorStop(0.5, warm ? 'rgba(245,165,135,0.22)' : 'rgba(240,214,206,0.22)');
    g.addColorStop(1, 'rgba(240,210,200,0)');
    x.save();
    x.translate(px, py);
    x.scale(1, ry / rx);
    x.translate(-px, -py);
    x.fillStyle = g;
    x.beginPath();
    x.arc(px, py, rx, 0, 7);
    x.fill();
    x.restore();
  }
  return toTexture(c, { repeat: false, aniso: 2 });
}

export function veniceMuralTexture() {
  const W = 1024;
  const H = 512;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  const rng = mulberry32(1201);
  x.fillStyle = '#1f7f96';
  x.fillRect(0, 0, W, H);
  // sunset bands
  const cols = ['#ff7c57', '#ffb44a', '#ffe07d', '#e6547c', '#7d4ca8', '#26a6b5', '#f7ecd6', '#1f3d56'];
  for (let i = 0; i < 22; i++) {
    x.fillStyle = cols[(rng() * cols.length) | 0];
    x.globalAlpha = 0.9;
    if (i % 3 === 0) {
      x.beginPath();
      x.arc(100 + rng() * (W - 200), 100 + rng() * (H - 200), 40 + rng() * 130, 0, 7);
      x.fill();
    } else if (i % 3 === 1) {
      x.beginPath();
      x.moveTo(rng() * W, rng() * H);
      x.lineTo(rng() * W, rng() * H);
      x.lineTo(rng() * W, rng() * H);
      x.closePath();
      x.fill();
    } else {
      x.save();
      x.translate(rng() * W, rng() * H);
      x.rotate(rng() * 3);
      x.fillRect(-120, -14, 240, 28);
      x.restore();
    }
  }
  x.globalAlpha = 1;
  // big sun
  x.fillStyle = '#ffe08a';
  x.beginPath();
  x.arc(780, 170, 110, 0, 7);
  x.fill();
  // palm silhouettes
  x.fillStyle = '#122320';
  [150, 910].forEach((px) => {
    x.fillRect(px - 10, 190, 20, 322);
    for (let i = 0; i < 9; i++) {
      x.save();
      x.translate(px, 200);
      x.rotate((i - 4) * 0.38);
      x.beginPath();
      x.ellipse(0, -95, 22, 105, 0, 0, 7);
      x.fill();
      x.restore();
    }
  });
  // waves
  for (let k = 0; k < 4; k++) {
    x.strokeStyle = ['#f7ecd6', '#44c2c9', '#f7ecd6', '#ffb44a'][k];
    x.lineWidth = 14;
    x.beginPath();
    for (let px = 0; px <= W; px += 10) x.lineTo(px, 380 + k * 28 + Math.sin(px * 0.026 + k * 1.3) * 16);
    x.stroke();
  }
  // lettering
  x.fillStyle = 'rgba(10,24,28,0.82)';
  x.fillRect(200, 36, 624, 86);
  x.fillStyle = '#fff4de';
  x.font = '900 62px "Arial Narrow", Impact, sans-serif';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText('VENICE BEACH · CALIFORNIA', W / 2, 82);
  return toTexture(c, { repeat: false, aniso: 16 });
}

export function glowTexture(color = '#ffd27a') {
  const S = 128;
  const c = makeCanvas(S, S);
  const x = c.getContext('2d');
  const g = x.createRadialGradient(S / 2, S / 2, 1, S / 2, S / 2, S / 2);
  g.addColorStop(0, color);
  g.addColorStop(0.35, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  x.globalAlpha = 0.45;
  x.fillStyle = g;
  x.fillRect(0, 0, S, S);
  return toTexture(c, { repeat: false, aniso: 1 });
}

// ---------------------------------------------------------------- extra LA textures

export function freewayTexture() {
  const S = 1024;
  const c = makeCanvas(S, S);
  const x = c.getContext('2d');
  const rng = mulberry32(8181);
  x.fillStyle = '#34363a';
  x.fillRect(0, 0, S, S);
  speckle(x, S, S, rng, 26000, ['rgba(255,255,255,0.055)', 'rgba(0,0,0,0.09)', 'rgba(190,180,165,0.05)'], 0.5, 2.0);
  // subtle tyre wear bands
  const laneCenters = [0.115, 0.235, 0.355, 0.645, 0.765, 0.885];
  for (const lc of laneCenters) {
    const g = x.createLinearGradient((lc - 0.045) * S, 0, (lc + 0.045) * S, 0);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(0.5, 'rgba(12,12,14,0.22)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g;
    x.fillRect((lc - 0.045) * S, 0, 0.09 * S, S);
  }
  // median double yellow
  x.fillStyle = '#e8b83a';
  x.fillRect(S * 0.5 - 10, 0, 6, S);
  x.fillRect(S * 0.5 + 4, 0, 6, S);
  // solid white edge lines + shoulder edge
  x.fillStyle = '#dfe0dc';
  for (const px of [0.055, 0.455, 0.545, 0.945]) x.fillRect(px * S - 3, 0, 6, S);
  // dashed lane dividers (3 dashes per tile)
  for (const px of [0.17, 0.29, 0.40, 0.60, 0.71, 0.83]) {
    for (let d = 0; d < 3; d++) {
      x.fillStyle = 'rgba(238,238,232,0.9)';
      x.fillRect(px * S - 3, d * (S / 3) + S * 0.05, 6, S * 0.2);
    }
  }
  // occasional repair seams
  x.strokeStyle = 'rgba(15,15,16,0.35)';
  x.lineWidth = 3;
  for (let k = 0; k < 4; k++) {
    const py = (0.14 + k * 0.27) * S;
    x.beginPath();
    x.moveTo(0, py);
    x.lineTo(S, py + (rng() - 0.5) * 4);
    x.stroke();
  }
  // concrete shoulder strips outside the edge lines
  x.fillStyle = 'rgba(160,154,144,0.18)';
  x.fillRect(0, 0, 0.055 * S, S);
  x.fillRect(0.945 * S, 0, 0.055 * S, S);
  const tex = toTexture(c, { aniso: 16 });
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function honeycombTexture() {
  const S = 512;
  const A = makeCanvas(S, S);
  const E = makeCanvas(S, S);
  const a = A.getContext('2d');
  const e = E.getContext('2d');
  const rng = mulberry32(7170);
  a.fillStyle = '#b8b9b6';
  a.fillRect(0, 0, S, S);
  e.fillStyle = '#000';
  e.fillRect(0, 0, S, S);
  const R = 42;
  const dx = R * 1.5;
  const dy = R * Math.sqrt(3);
  for (let row = -1; row < S / dy + 2; row++) {
    for (let col = -1; col < S / dx + 2; col++) {
      const cx = col * dx + (row % 2 ? dx / 2 : 0);
      const cy = row * dy * 0.5 + dy * 0.25;
      a.beginPath();
      for (let k = 0; k < 6; k++) {
        const ang = (Math.PI / 3) * k;
        const px = cx + Math.cos(ang) * (R - 6);
        const py = cy + Math.sin(ang) * (R - 6);
        if (k === 0) a.moveTo(px, py);
        else a.lineTo(px, py);
      }
      a.closePath();
      const shade = 206 + Math.floor(rng() * 26);
      a.fillStyle = `rgb(${shade - 14},${shade - 10},${shade - 8})`;
      a.fill();
      a.strokeStyle = '#6f716f';
      a.lineWidth = 5;
      a.stroke();
      if (rng() < 0.22) {
        const g = e.createRadialGradient(cx, cy, 2, cx, cy, R);
        g.addColorStop(0, 'rgba(255,205,135,0.5)');
        g.addColorStop(1, 'rgba(255,150,70,0.08)');
        e.fillStyle = g;
        e.beginPath();
        e.arc(cx, cy, R - 10, 0, Math.PI * 2);
        e.fill();
      }
    }
  }
  a.fillStyle = 'rgba(40,35,30,0.06)';
  a.fillRect(0, S * 0.82, S, S * 0.18);
  return {
    map: toTexture(A, { aniso: 8 }),
    emissiveMap: toTexture(E, { aniso: 8 }),
    tileW: 22,
    tileH: 22,
  };
}

export function pyramidTileTexture() {
  const S = 512;
  const c = makeCanvas(S, S);
  const x = c.getContext('2d');
  const rng = mulberry32(1933);
  x.fillStyle = '#d8b25e';
  x.fillRect(0, 0, S, S);
  const tiles = ['#e3bd62', '#d39a45', '#b9543a', '#2f8c8f', '#1f5f74', '#e9d08a', '#f1e3b8', '#3c6d8a', '#c66b3d', '#e8a94e'];
  // radiating sunburst mosaic from the bottom center
  for (let band = 0; band < 14; band++) {
    const r0 = 20 + band * 48;
    const seg = 26;
    for (let k = 0; k < seg; k++) {
      const a0 = -Math.PI + (k / seg) * Math.PI + (band % 2 ? Math.PI / seg : 0);
      const a1 = a0 + Math.PI / seg * 1.05;
      x.beginPath();
      x.moveTo(S / 2 + Math.cos(a0) * r0, S - Math.sin(a0) * r0);
      x.lineTo(S / 2 + Math.cos(a1) * r0, S - Math.sin(a1) * r0);
      x.lineTo(S / 2 + Math.cos(a1) * (r0 + 50), S - Math.sin(a1) * (r0 + 50));
      x.lineTo(S / 2 + Math.cos(a0) * (r0 + 50), S - Math.sin(a0) * (r0 + 50));
      x.closePath();
      x.fillStyle = tiles[Math.floor(rng() * tiles.length)];
      x.fill();
      x.strokeStyle = 'rgba(60,35,15,0.35)';
      x.lineWidth = 2;
      x.stroke();
    }
  }
  x.fillStyle = 'rgba(255,240,200,0.12)';
  x.fillRect(0, 0, S, S * 0.25);
  const tex = toTexture(c, { aniso: 8 });
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 1);
  return tex;
}

export function boardwalkTexture() {
  const W = 256;
  const H = 512;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  const rng = mulberry32(6262);
  x.fillStyle = '#b6a793';
  x.fillRect(0, 0, W, H);
  speckle(x, W, H, rng, 5000, ['rgba(255,255,255,0.07)', 'rgba(0,0,0,0.07)'], 0.5, 2.2);
  x.strokeStyle = 'rgba(70,60,50,0.35)';
  x.lineWidth = 3;
  for (let y = 0; y <= H; y += 64) {
    x.beginPath();
    x.moveTo(0, y);
    x.lineTo(W, y);
    x.stroke();
  }
  x.beginPath();
  x.moveTo(W * 0.5, 0);
  x.lineTo(W * 0.5, H);
  x.stroke();
  // painted bike lane edges
  x.fillStyle = 'rgba(240,236,224,0.55)';
  x.fillRect(18, 0, 6, H);
  x.fillRect(W - 24, 0, 6, H);
  x.fillStyle = 'rgba(80,150,130,0.55)';
  x.fillRect(W * 0.24, 0, W * 0.52, H);
  speckle(x, W, H, rng, 3000, ['rgba(255,255,255,0.06)', 'rgba(0,0,0,0.08)'], 0.5, 2.0);
  const tex = toTexture(c, { aniso: 8 });
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}
