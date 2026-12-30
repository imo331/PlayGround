import * as THREE from 'three';

/* ------------------------------------------------------------------ */
/* Deterministic helpers                                               */
/* ------------------------------------------------------------------ */

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function rand() {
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

function finishTexture(canvas, { srgb = false, repeat = null, anisotropy = 4 } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = anisotropy;
  if (repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat[0], repeat[1]);
  }
  tex.needsUpdate = true;
  return tex;
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function heightCanvasToNormal(canvas, strength = 2.2) {
  const w = canvas.width;
  const h = canvas.height;
  const src = canvas.getContext('2d').getImageData(0, 0, w, h).data;
  const out = makeCanvas(w, h);
  const octx = out.getContext('2d');
  const dst = octx.createImageData(w, h);
  const lum = (x, y) => {
    const xx = ((x % w) + w) % w;
    const yy = ((y % h) + h) % h;
    const i = (yy * w + xx) * 4;
    return src[i];
  };
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (lum(x + 1, y) - lum(x - 1, y)) / 255;
      const dy = (lum(x, y + 1) - lum(x, y - 1)) / 255;
      let nx = -dx * strength;
      let ny = dy * strength;
      let nz = 1;
      const len = Math.hypot(nx, ny, nz) || 1;
      nx /= len;
      ny /= len;
      nz /= len;
      const i = (y * w + x) * 4;
      dst.data[i] = (nx * 0.5 + 0.5) * 255;
      dst.data[i + 1] = (ny * 0.5 + 0.5) * 255;
      dst.data[i + 2] = (nz * 0.5 + 0.5) * 255;
      dst.data[i + 3] = 255;
    }
  }
  octx.putImageData(dst, 0, 0);
  return out;
}

/* ------------------------------------------------------------------ */
/* Concrete / wall / floor                                             */
/* ------------------------------------------------------------------ */

export function createConcreteTexture({
  size = 512,
  base = [92, 95, 98],
  variation = 18,
  seed = 1,
  cracks = 6,
  darkStains = 14,
  repeat = [4, 8],
  scale = 1,
} = {}) {
  const rand = mulberry32(seed);
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const grain = (rand() - 0.5) * variation * 2;
      const wave = Math.sin(x * 0.045 + seed) * 4 + Math.cos(y * 0.038 + seed * 2) * 4;
      img.data[i] = clamp(base[0] + grain + wave, 0, 255);
      img.data[i + 1] = clamp(base[1] + grain + wave, 0, 255);
      img.data[i + 2] = clamp(base[2] + grain + wave, 0, 255);
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  // soft tonal blotches
  for (let i = 0; i < 26; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 30 + rand() * 110;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const dark = rand() > 0.45;
    g.addColorStop(0, dark ? 'rgba(15,18,20,0.18)' : 'rgba(210,210,205,0.10)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // dark stains
  for (let i = 0; i < darkStains; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 12 + rand() * 45;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(10,12,14,${0.12 + rand() * 0.16})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // aggregate speckles
  for (let i = 0; i < 1300; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const a = 0.05 + rand() * 0.14;
    ctx.fillStyle = rand() > 0.5 ? `rgba(230,230,225,${a})` : `rgba(8,10,12,${a})`;
    const s = 0.6 + rand() * 1.8;
    ctx.fillRect(x, y, s, s);
  }

  // cracks
  ctx.lineCap = 'round';
  for (let c = 0; c < cracks; c++) {
    let x = rand() * size;
    let y = rand() * size;
    ctx.beginPath();
    ctx.moveTo(x, y);
    let angle = rand() * Math.PI * 2;
    const segs = 14 + Math.floor(rand() * 22);
    for (let s = 0; s < segs; s++) {
      angle += (rand() - 0.5) * 1.15;
      const len = 4 + rand() * 10;
      x += Math.cos(angle) * len;
      y += Math.sin(angle) * len;
      ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `rgba(10,11,13,${0.18 + rand() * 0.2})`;
    ctx.lineWidth = 0.6 + rand() * 1.3;
    ctx.stroke();
  }

  // expansion joint grid for tiled look
  ctx.strokeStyle = 'rgba(8, 10, 12, 0.3)';
  ctx.lineWidth = 2;
  ctx.strokeRect(0.5, 0.5, size - 1, size - 1);

  const map = finishTexture(canvas, { srgb: true, repeat, anisotropy: 8 });
  const normal = finishTexture(heightCanvasToNormal(canvas, 2.4 * scale), { repeat, anisotropy: 8 });
  return { map, normal };
}

export function createRoughnessFromNoise(size = 256, seed = 5, low = 120, high = 220, repeat = [2, 2]) {
  const rand = mulberry32(seed);
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const v = low + rand() * (high - low);
    img.data[i * 4] = v;
    img.data[i * 4 + 1] = v;
    img.data[i * 4 + 2] = v;
    img.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return finishTexture(canvas, { repeat, anisotropy: 4 });
}

/* ------------------------------------------------------------------ */
/* Weapon surface textures                                             */
/* ------------------------------------------------------------------ */

export function createStippleTextures(size = 256, seed = 17) {
  const rand = mulberry32(seed);
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);
  const step = 7;
  for (let gy = 0; gy < size + step; gy += step) {
    for (let gx = 0; gx < size + step; gx += step) {
      const x = gx + (rand() - 0.5) * 3;
      const y = gy + (rand() - 0.5) * 3;
      const r = 1.6 + rand() * 1.5;
      const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 0, x, y, r);
      g.addColorStop(0, '#f2f2f2');
      g.addColorStop(0.55, '#b0b0b0');
      g.addColorStop(1, '#5c5c5c');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const normal = finishTexture(heightCanvasToNormal(canvas, 4.5), { repeat: [3, 3], anisotropy: 8 });
  // Fine noise roughness so polymer is never flat
  const rough = createRoughnessFromNoise(128, seed + 3, 150, 235, [2, 2]);
  return { normal, rough };
}

export function createBrushedMetalTextures(size = 256, seed = 31) {
  const rand = mulberry32(seed);
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 520; i++) {
    const y = rand() * size;
    const x = rand() * size;
    const len = 30 + rand() * 190;
    ctx.strokeStyle = rand() > 0.5 ? `rgba(255,255,255,${0.04 + rand() * 0.12})` : `rgba(0,0,0,${0.04 + rand() * 0.12})`;
    ctx.lineWidth = 0.5 + rand() * 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y + (rand() - 0.5) * 1.6);
    ctx.stroke();
  }
  const normal = finishTexture(heightCanvasToNormal(canvas, 1.3), { repeat: [1, 2], anisotropy: 8 });
  const roughCanvas = makeCanvas(size, size);
  const rctx = roughCanvas.getContext('2d');
  rctx.fillStyle = '#8c8c8c';
  rctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 420; i++) {
    const y = rand() * size;
    const x = rand() * size;
    const len = 20 + rand() * 140;
    rctx.strokeStyle = rand() > 0.5 ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.16)';
    rctx.lineWidth = 0.6 + rand() * 1.4;
    rctx.beginPath();
    rctx.moveTo(x, y);
    rctx.lineTo(x + len, y + (rand() - 0.5) * 1.2);
    rctx.stroke();
  }
  const rough = finishTexture(roughCanvas, { repeat: [1, 2], anisotropy: 8 });
  return { normal, rough };
}

export function createFabricTextures(size = 256, seed = 47, repeat = [3, 3]) {
  const rand = mulberry32(seed);
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const weave = (Math.sin(x * 1.5) * 14 + Math.sin(y * 1.5) * 14) * 0.5;
      const n = (rand() - 0.5) * 50;
      const v = clamp(128 + weave + n, 0, 255);
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const normal = finishTexture(heightCanvasToNormal(canvas, 2.6), { repeat, anisotropy: 8 });
  const rough = createRoughnessFromNoise(128, seed + 5, 190, 250, repeat);
  return { normal, rough };
}

/* ------------------------------------------------------------------ */
/* Targets                                                             */
/* ------------------------------------------------------------------ */

function scuffSteel(ctx, w, h, rand, count = 80) {
  for (let i = 0; i < count; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const len = 4 + rand() * 34;
    const a = rand() * Math.PI;
    ctx.strokeStyle = rand() > 0.5 ? `rgba(235,235,230,${0.12 + rand() * 0.25})` : `rgba(20,20,20,${0.12 + rand() * 0.22})`;
    ctx.lineWidth = 0.6 + rand() * 1.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
  }
}

export function createRoundTargetTexture({ seed = 3, ring = '#f0ede2', paint = '#e85a23', bull = '#f5b642' } = {}) {
  const size = 512;
  const rand = mulberry32(seed);
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const c = size / 2;

  const bg = ctx.createRadialGradient(c * 0.8, c * 0.7, 20, c, c, c);
  bg.addColorStop(0, '#ff7b33');
  bg.addColorStop(0.55, paint);
  bg.addColorStop(1, '#a83612');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // outer white band
  ctx.strokeStyle = ring;
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.arc(c, c, c - 22, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(30, 18, 12, 0.5)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(c, c, c - 35, 0, Math.PI * 2);
  ctx.stroke();

  // inner white ring
  ctx.strokeStyle = ring;
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(c, c, c * 0.52, 0, Math.PI * 2);
  ctx.stroke();

  // bullseye
  ctx.fillStyle = bull;
  ctx.beginPath();
  ctx.arc(c, c, c * 0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(25, 18, 10, 0.55)';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = 'rgba(25, 18, 10, 0.72)';
  ctx.beginPath();
  ctx.arc(c, c, c * 0.065, 0, Math.PI * 2);
  ctx.fill();

  // mounting bolts
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + (i * Math.PI) / 2;
    const x = c + Math.cos(a) * c * 0.86;
    const y = c + Math.sin(a) * c * 0.86;
    ctx.fillStyle = '#1b1c1e';
    ctx.beginPath();
    ctx.arc(x, y, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#777b80';
    ctx.beginPath();
    ctx.arc(x - 2, y - 2, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // paint chips / scuffs
  scuffSteel(ctx, size, size, rand, 95);
  for (let i = 0; i < 16; i++) {
    const a = rand() * Math.PI * 2;
    const r = c * (0.15 + rand() * 0.78);
    const x = c + Math.cos(a) * r;
    const y = c + Math.sin(a) * r;
    ctx.fillStyle = `rgba(40,40,42,${0.25 + rand() * 0.35})`;
    ctx.beginPath();
    ctx.ellipse(x, y, 2 + rand() * 6, 1 + rand() * 3, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  return finishTexture(canvas, { srgb: true, anisotropy: 8 });
}

export function createRectTargetTexture({ seed = 9, paint = '#e85a23', ring = '#f0ede2' } = {}) {
  const w = 512;
  const h = 512;
  const rand = mulberry32(seed);
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#f06a2a');
  bg.addColorStop(1, '#b23a14');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = ring;
  ctx.lineWidth = 18;
  ctx.strokeRect(24, 24, w - 48, h - 48);
  ctx.strokeStyle = 'rgba(25, 16, 10, 0.5)';
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 42, w - 84, h - 84);
  // inner scoring squares
  ctx.strokeStyle = ring;
  ctx.lineWidth = 8;
  ctx.strokeRect(w * 0.27, h * 0.27, w * 0.46, h * 0.46);
  ctx.fillStyle = 'rgba(20, 15, 10, 0.2)';
  ctx.fillRect(w * 0.39, h * 0.39, w * 0.22, h * 0.22);
  ctx.fillStyle = '#f5b642';
  ctx.beginPath();
  ctx.arc(w / 2, h / 2, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(20, 15, 10, 0.6)';
  ctx.lineWidth = 4;
  ctx.stroke();
  // corner bolts
  for (const [x, y] of [[54, 54], [w - 54, 54], [54, h - 54], [w - 54, h - 54]]) {
    ctx.fillStyle = '#1b1c1e';
    ctx.beginPath();
    ctx.arc(x, y, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#7b7f84';
    ctx.beginPath();
    ctx.arc(x - 2, y - 2, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  // stenciled text
  ctx.save();
  ctx.translate(w / 2, 88);
  ctx.font = '700 28px "Arial Narrow", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(240, 237, 226, 0.72)';
  ctx.fillText('STEEL // 07', 0, 0);
  ctx.restore();
  scuffSteel(ctx, w, h, rand, 90);
  return finishTexture(canvas, { srgb: true, anisotropy: 8 });
}

export function createSilhouetteTargetTexture({ seed = 13, label = 'B-27', variant = 0 } = {}) {
  const w = 512;
  const h = 900;
  const rand = mulberry32(seed);
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');

  // paper
  const paper = ctx.createLinearGradient(0, 0, w, h);
  paper.addColorStop(0, variant ? '#d8d2c2' : '#e7e1d2');
  paper.addColorStop(1, variant ? '#bdb6a5' : '#cfc8b7');
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, w, h);

  // faint paper fibers / stains
  for (let i = 0; i < 28; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const r = 20 + rand() * 90;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(80, 70, 50, ${0.03 + rand() * 0.05})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // header
  ctx.fillStyle = '#1d2023';
  ctx.font = '700 36px "Arial Narrow", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('RANGE 07', w / 2, 58);
  ctx.font = '600 20px "Arial Narrow", Arial, sans-serif';
  ctx.fillStyle = '#4e5156';
  ctx.fillText(`QUALIFICATION TARGET // ${label}`, w / 2, 88);

  // silhouette path: head + shoulders + torso
  const silhouette = new Path2D();
  silhouette.moveTo(256, 132);
  silhouette.bezierCurveTo(308, 132, 334, 168, 334, 214);
  silhouette.bezierCurveTo(334, 242, 326, 264, 312, 282);
  silhouette.bezierCurveTo(352, 298, 408, 320, 430, 380);
  silhouette.lineTo(448, 570);
  silhouette.lineTo(398, 590);
  silhouette.lineTo(390, 860);
  silhouette.lineTo(122, 860);
  silhouette.lineTo(114, 590);
  silhouette.lineTo(64, 570);
  silhouette.lineTo(82, 380);
  silhouette.bezierCurveTo(104, 320, 160, 298, 200, 282);
  silhouette.bezierCurveTo(186, 264, 178, 242, 178, 214);
  silhouette.bezierCurveTo(178, 168, 204, 132, 256, 132);
  silhouette.closePath();

  ctx.save();
  ctx.fillStyle = '#25292d';
  ctx.fill(silhouette);
  ctx.restore();

  // scoring rings clipped to silhouette
  ctx.save();
  ctx.clip(silhouette);
  const cx = 256;
  const cy = 490;
  const rings = [255, 220, 185, 150, 118, 86, 56, 30];
  ctx.lineWidth = 3;
  for (let i = 0; i < rings.length; i++) {
    ctx.strokeStyle = i >= 5 ? 'rgba(240, 235, 220, 0.78)' : 'rgba(240, 235, 220, 0.42)';
    ctx.beginPath();
    ctx.arc(cx, cy, rings[i], 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(240, 235, 220, 0.82)';
  ctx.beginPath();
  ctx.arc(cx, cy, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // ring numbers
  ctx.font = '600 17px "Arial Narrow", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(235, 230, 216, 0.7)';
  const nums = ['6', '7', '8', '9', '10', 'X'];
  for (let i = 0; i < nums.length; i++) {
    const y = cy - [248, 212, 176, 140, 108, 72][i];
    ctx.fillText(nums[i], cx + 14, y);
  }

  // footer + grid lines
  ctx.fillStyle = '#33373b';
  ctx.font = '500 15px "IBM Plex Mono", monospace';
  ctx.fillText('25 M · 9×19 MM · SCORE & SIGN', w / 2, 884);
  ctx.strokeStyle = 'rgba(30, 30, 30, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  // staple marks
  for (const x of [40, w - 40]) {
    ctx.fillStyle = 'rgba(40,40,40,0.55)';
    ctx.fillRect(x - 12, 18, 24, 3);
    ctx.fillRect(x - 12, h - 24, 24, 3);
  }

  return finishTexture(canvas, { srgb: true, anisotropy: 8 });
}

/* ------------------------------------------------------------------ */
/* Signs, labels, flash, decals                                        */
/* ------------------------------------------------------------------ */

export function createSignTexture({
  width = 512,
  height = 256,
  background = '#0d1115',
  border = '#f5b642',
  title = 'RANGE 07',
  subtitle = '',
  titleColor = '#ece8dd',
  subtitleColor = '#f5b642',
  titleSize = 110,
  subtitleSize = 28,
  stripes = false,
} = {}) {
  const canvas = makeCanvas(width, height);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, width, height);

  if (stripes) {
    ctx.save();
    ctx.globalAlpha = 0.08;
    ctx.strokeStyle = titleColor;
    ctx.lineWidth = 2;
    for (let x = -height; x < width + height; x += 26) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height, height);
      ctx.stroke();
    }
    ctx.restore();
  }

  if (border) {
    ctx.strokeStyle = border;
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, width - 16, height - 16);
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = titleColor;
  ctx.font = `700 ${titleSize}px "Arial Narrow", Arial, sans-serif`;
  const hasSub = Boolean(subtitle);
  ctx.fillText(title, width / 2, hasSub ? height * 0.42 : height * 0.5);
  if (hasSub) {
    ctx.fillStyle = subtitleColor;
    ctx.font = `600 ${subtitleSize}px "IBM Plex Mono", monospace`;
    ctx.fillText(subtitle, width / 2, height * 0.78);
  }
  return finishTexture(canvas, { srgb: true, anisotropy: 8 });
}

export function createFloorLabelTexture(text, { color = 'rgba(245, 182, 66, 0.82)', size = 128, width = 512, height = 160 } = {}) {
  const canvas = makeCanvas(width, height);
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, width, height);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.font = `700 ${size}px "Arial Narrow", Arial, sans-serif`;
  ctx.fillText(text, width / 2, height / 2 + 4);
  // stencil breaks
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillRect(width * 0.44, 0, 5, height);
  ctx.fillRect(width * 0.54, 0, 5, height);
  return finishTexture(canvas, { srgb: true, anisotropy: 8 });
}

export function createMuzzleFlashTexture(seed = 7) {
  const rand = mulberry32(seed);
  const size = 256;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const c = size / 2;
  ctx.clearRect(0, 0, size, size);
  ctx.globalCompositeOperation = 'lighter';

  // soft bloom
  const bloom = ctx.createRadialGradient(c, c, 0, c, c, c);
  bloom.addColorStop(0, 'rgba(255,255,240,1)');
  bloom.addColorStop(0.12, 'rgba(255,225,150,0.95)');
  bloom.addColorStop(0.32, 'rgba(255,150,50,0.55)');
  bloom.addColorStop(0.65, 'rgba(255,90,20,0.15)');
  bloom.addColorStop(1, 'rgba(255,70,10,0)');
  ctx.fillStyle = bloom;
  ctx.fillRect(0, 0, size, size);

  // irregular flame spikes
  const spikes = 11;
  for (let i = 0; i < spikes; i++) {
    const angle = (i / spikes) * Math.PI * 2 + rand() * 0.28;
    const len = c * (0.55 + rand() * 0.42);
    const width = 0.07 + rand() * 0.07;
    ctx.save();
    ctx.translate(c, c);
    ctx.rotate(angle);
    const g = ctx.createLinearGradient(0, 0, len, 0);
    g.addColorStop(0, 'rgba(255,255,235,0.95)');
    g.addColorStop(0.35, 'rgba(255,205,105,0.8)');
    g.addColorStop(1, 'rgba(255,95,25,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, -width * c * 0.65);
    ctx.quadraticCurveTo(len * 0.45, -width * c, len, 0);
    ctx.quadraticCurveTo(len * 0.45, width * c, 0, width * c * 0.65);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // hot core
  const core = ctx.createRadialGradient(c, c, 0, c, c, c * 0.3);
  core.addColorStop(0, 'rgba(255,255,255,1)');
  core.addColorStop(0.5, 'rgba(255,245,200,0.9)');
  core.addColorStop(1, 'rgba(255,190,90,0)');
  ctx.fillStyle = core;
  ctx.fillRect(0, 0, size, size);
  ctx.globalCompositeOperation = 'source-over';
  return finishTexture(canvas, { srgb: true, anisotropy: 4 });
}

export function createBulletHoleTexture() {
  const size = 128;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const c = size / 2;
  const rand = mulberry32(91);
  ctx.clearRect(0, 0, size, size);

  // chipped halo
  ctx.fillStyle = 'rgba(155, 152, 142, 0.32)';
  ctx.beginPath();
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    const r = c * (0.52 + rand() * 0.3);
    const x = c + Math.cos(a) * r;
    const y = c + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();

  const g = ctx.createRadialGradient(c, c, 2, c, c, c * 0.48);
  g.addColorStop(0, 'rgba(3, 3, 3, 1)');
  g.addColorStop(0.55, 'rgba(8, 8, 9, 0.97)');
  g.addColorStop(0.82, 'rgba(32, 31, 30, 0.9)');
  g.addColorStop(1, 'rgba(60, 58, 54, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(c, c, c * 0.48, 0, Math.PI * 2);
  ctx.fill();

  // radial cracks
  ctx.strokeStyle = 'rgba(20, 20, 20, 0.55)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 6; i++) {
    const a = rand() * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(c + Math.cos(a) * c * 0.28, c + Math.sin(a) * c * 0.28);
    ctx.lineTo(c + Math.cos(a + 0.1) * c * 0.55, c + Math.sin(a + 0.1) * c * 0.55);
    ctx.stroke();
  }
  return finishTexture(canvas, { srgb: true, anisotropy: 4 });
}

export function createGlowTexture(inner = 'rgba(255,220,150,1)', outer = 'rgba(255,150,50,0)') {
  const size = 128;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, inner);
  g.addColorStop(0.4, inner.replace(/[\d.]+\)$/, '0.55)'));
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return finishTexture(canvas, { srgb: true, anisotropy: 2 });
}

export function createHazardStripeTexture(repeat = [6, 1]) {
  const canvas = makeCanvas(128, 128);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#e6aa2f';
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = '#15171a';
  for (let i = -128; i < 256; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 32, 0);
    ctx.lineTo(i + 32 + 128, 128);
    ctx.lineTo(i + 128, 128);
    ctx.closePath();
    ctx.fill();
  }
  // grime
  const rand = mulberry32(51);
  for (let i = 0; i < 200; i++) {
    ctx.fillStyle = `rgba(0,0,0,${rand() * 0.18})`;
    ctx.fillRect(rand() * 128, rand() * 128, 1 + rand() * 4, 1 + rand() * 2);
  }
  return finishTexture(canvas, { srgb: true, repeat, anisotropy: 8 });
}

export function createWoodTexture(repeat = [2, 1]) {
  const w = 512;
  const h = 128;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const rand = mulberry32(77);
  const base = ctx.createLinearGradient(0, 0, 0, h);
  base.addColorStop(0, '#5b4634');
  base.addColorStop(0.5, '#4a3829');
  base.addColorStop(1, '#3a2b20');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) {
    const y = rand() * h;
    ctx.strokeStyle = rand() > 0.5 ? `rgba(20, 12, 8, ${0.12 + rand() * 0.2})` : `rgba(150, 115, 80, ${0.06 + rand() * 0.12})`;
    ctx.lineWidth = 0.6 + rand() * 1.8;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(w * 0.3, y + (rand() - 0.5) * 10, w * 0.6, y + (rand() - 0.5) * 12, w, y + (rand() - 0.5) * 8);
    ctx.stroke();
  }
  return finishTexture(canvas, { srgb: true, repeat, anisotropy: 8 });
}

export function createPosterTexture({
  width = 512,
  height = 720,
  kicker = 'RANGE 07',
  title = 'FUNDAMENTALS',
  lines = ['FRONT SIGHT', 'PRESS', 'RESET'],
  accent = '#f5b642',
} = {}) {
  const canvas = makeCanvas(width, height);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#0c1014';
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = 'rgba(236,232,221,0.22)';
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 18, width - 36, height - 36);
  ctx.fillStyle = accent;
  ctx.font = '600 26px "IBM Plex Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(kicker, 52, 84);
  ctx.fillStyle = '#ece8dd';
  ctx.font = '700 82px "Arial Narrow", Arial, sans-serif';
  ctx.fillText(title, 50, 178);
  ctx.fillStyle = accent;
  ctx.fillRect(52, 206, 120, 6);
  ctx.font = '600 48px "Arial Narrow", Arial, sans-serif';
  lines.forEach((line, i) => {
    ctx.fillStyle = '#ece8dd';
    ctx.fillText(line, 52, 296 + i * 76);
  });
  // target diagram
  const cx = width * 0.68;
  const cy = height * 0.7;
  ctx.strokeStyle = 'rgba(236,232,221,0.25)';
  ctx.lineWidth = 3;
  for (const r of [120, 88, 56, 26]) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(cx, cy, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx - 150, cy);
  ctx.lineTo(cx - 128, cy);
  ctx.moveTo(cx + 128, cy);
  ctx.lineTo(cx + 150, cy);
  ctx.moveTo(cx, cy - 150);
  ctx.lineTo(cx, cy - 128);
  ctx.moveTo(cx, cy + 128);
  ctx.lineTo(cx, cy + 150);
  ctx.stroke();
  ctx.fillStyle = 'rgba(236,232,221,0.5)';
  ctx.font = '500 18px "IBM Plex Mono", monospace';
  ctx.fillText('LANE 01 · 25 METRES · LIVE FIRE', 52, height - 50);
  return finishTexture(canvas, { srgb: true, anisotropy: 8 });
}
