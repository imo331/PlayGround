import '@fontsource/bebas-neue/400.css';
import '@fontsource/barlow-condensed/500.css';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/barlow-condensed/800.css';
import '@fontsource/barlow-condensed/900.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import './style.css';
import * as THREE from 'three';
import {
  ROAD_X, ROAD_Z, ROAD_HALF, SPAWN, LANDMARKS, PAINTS, QUALITY, WORLD,
  PIER_Z, PIER_START, COAST_X, SHORE_X, districtAt, FREEWAY, DEALERSHIP,
  VEHICLES, VEHICLE_MAP,
} from './data.js';
import { buildWorld } from './world.js';
import { createHeroCar, createTrafficCar } from './car.js';
import { CarPhysics, TrafficSystem, CAR } from './physics.js';
import { createPeopleSystem } from './people.js';
import { GameAudio } from './audio.js';
import { smokeTexture } from './textures.js';

const clamp = THREE.MathUtils.clamp;
const lerp = THREE.MathUtils.lerp;

// ---------------------------------------------------------------- helpers

const $ = (id) => document.getElementById(id);
const app = $('app');
const canvas = $('scene');

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()));
}

function formatNumber(n) {
  return Math.round(n).toLocaleString('en-US');
}

// ---------------------------------------------------------------- persistence

const STORE_KEY = 'sunset-drive-la-v1';
const DEFAULT_SETTINGS = {
  steer: 'wheel',
  paint: 'sunset',
  quality: 'high',
  audio: true,
  bestDrift: 0,
  score: 0,
  discovered: [],
  bonus: false,
  owned: ['sunset-gt'],
  activeVehicle: 'sunset-gt',
};

function loadData() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS, discovered: [] };
    const parsed = JSON.parse(raw);
    const data = { ...DEFAULT_SETTINGS, ...parsed };
    if (!['wheel', 'buttons'].includes(data.steer)) data.steer = 'wheel';
    if (!PAINTS.some((p) => p.id === data.paint)) data.paint = 'sunset';
    if (!QUALITY[data.quality]) data.quality = 'high';
    if (!Array.isArray(data.discovered)) data.discovered = [];
    data.discovered = data.discovered.filter((id) => LANDMARKS.some((l) => l.id === id));
    data.bestDrift = Number(data.bestDrift) || 0;
    data.score = Number(data.score) || 0;
    data.audio = data.audio !== false;
    data.bonus = Boolean(data.bonus);
    if (!Array.isArray(data.owned)) data.owned = ['sunset-gt'];
    data.owned = [...new Set(data.owned.filter((id) => VEHICLE_MAP[id]))];
    if (!data.owned.includes('sunset-gt')) data.owned.unshift('sunset-gt');
    if (!VEHICLE_MAP[data.activeVehicle] || !data.owned.includes(data.activeVehicle)) data.activeVehicle = 'sunset-gt';
    return data;
  } catch (e) {
    return { ...DEFAULT_SETTINGS, discovered: [] };
  }
}

const saved = loadData();
const settings = {
  steer: saved.steer,
  paint: saved.paint,
  quality: saved.quality,
  audio: saved.audio,
  owned: [...saved.owned],
  activeVehicle: saved.activeVehicle,
};
const progress = {
  bestDrift: saved.bestDrift,
  score: saved.score,
  discovered: new Set(saved.discovered),
  bonus: saved.bonus,
};

function saveData() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      ...settings,
      owned: [...settings.owned],
      bestDrift: progress.bestDrift,
      score: progress.score,
      discovered: [...progress.discovered],
      bonus: progress.bonus,
    }));
  } catch (e) {
    /* storage unavailable — game still works for this session */
  }
}

// ---------------------------------------------------------------- game state

let state = 'loading'; // loading | landing | playing
const modalStack = [];
const MODAL_IDS = {
  settings: 'settings-overlay',
  pause: 'pause-overlay',
  map: 'map-overlay',
  dealership: 'dealer-overlay',
};

let renderer, scene, camera, world, heroCar, traffic, physics, audio, people;
let currentVehicle = null;
const vehicleCache = new Map();
let dealerFilter = 'all';
let dealerNear = false;
let elapsed = 0;
let modalPausedTick = 0;

const drift = {
  active: false,
  score: 0,
  mult: 1,
  time: 0,
  hold: 0,
  bankedTimer: 0,
  bankPts: 0,
  bankMult: 1,
};

let impactCool = 0;
let impactShake = 0;
let thudCool = 0;
let lastDistrictId = '';

const camPos = new THREE.Vector3();
const camLook = new THREE.Vector3();
const tmpV = new THREE.Vector3();
const tmpV2 = new THREE.Vector3();

// ---------------------------------------------------------------- renderer setup

function setupRenderer() {
  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
    stencil: false,
  });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(56, 16 / 9, 0.3, 2600);
  camera.position.set(SPAWN.x + 8, 2, SPAWN.z);

  applyRendererQuality();
}

function applyRendererQuality() {
  if (!renderer) return;
  const q = QUALITY[settings.quality] || QUALITY.high;
  const dpr = Math.min(window.devicePixelRatio || 1, q.pixelRatio);
  renderer.setPixelRatio(dpr);
  const w = app.clientWidth || window.innerWidth;
  const h = app.clientHeight || window.innerHeight;
  renderer.setSize(w, h, false);
  if (camera) {
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  if (world && world.sun) {
    const size = q.shadow;
    if (world.sun.shadow.mapSize.x !== size) {
      world.sun.shadow.mapSize.set(size, size);
      if (world.sun.shadow.map) {
        world.sun.shadow.map.dispose();
        world.sun.shadow.map = null;
      }
    }
  }
}

function onResize() {
  if (!renderer) return;
  applyRendererQuality();
  drawMinimap();
  if (modalStack.includes('map')) drawBigMap();
}
// keep the fixed game shell from ever being programmatically scrolled by focus handling
app.addEventListener('scroll', () => {
  if (app.scrollTop !== 0) app.scrollTop = 0;
  if (app.scrollLeft !== 0) app.scrollLeft = 0;
});

window.addEventListener('resize', onResize);
window.addEventListener('orientationchange', () => setTimeout(onResize, 200));

// ---------------------------------------------------------------- input

const keys = { gas: false, brake: false, drift: false, left: false, right: false };
const touch = { gas: false, brake: false, drift: false, left: false, right: false };
const WHEEL_MAX = Math.PI * 0.72;
const wheelState = { angle: 0, dragging: false, pointerId: null, startPointer: 0, startAngle: 0, visual: 999 };

const wheelEl = $('steering-wheel');
const wheelRotor = $('wheel-rotor');
const wheelWrap = wheelEl;
const btnLeftEl = $('btn-left');
const btnRightEl = $('btn-right');
const gasEl = $('btn-gas');
const brakeEl = $('btn-brake');
const driftEl = $('btn-drift');

function steerFromTouch() {
  const kb = (keys.left ? 1 : 0) - (keys.right ? 1 : 0);
  if (kb !== 0) return kb;
  if (settings.steer === 'buttons') {
    return (touch.left ? 1 : 0) - (touch.right ? 1 : 0);
  }
  return clamp(-wheelState.angle / WHEEL_MAX, -1, 1);
}

function readInput() {
  return {
    throttle: keys.gas || touch.gas ? 1 : 0,
    brake: keys.brake || touch.brake ? 1 : 0,
    handbrake: Boolean(keys.drift || touch.drift),
    steer: steerFromTouch(),
  };
}

function bindHold(el, down, up, opts = {}) {
  if (!el) return;
  const press = (e) => {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    try { el.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    el.classList.add('held');
    audio?.init();
    down(e);
  };
  const release = (e) => {
    if (e && e.pointerId !== undefined && el.hasPointerCapture?.(e.pointerId)) {
      try { el.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    }
    el.classList.remove('held');
    up(e);
  };
  el.addEventListener('pointerdown', press);
  el.addEventListener('pointerup', release);
  el.addEventListener('pointercancel', release);
  el.addEventListener('lostpointercapture', () => {
    el.classList.remove('held');
    up();
  });
  el.addEventListener('contextmenu', (e) => e.preventDefault());
  void opts;
}

bindHold(gasEl, () => { touch.gas = true; }, () => { touch.gas = false; });
bindHold(brakeEl, () => { touch.brake = true; }, () => { touch.brake = false; });
bindHold(driftEl, () => { touch.drift = true; }, () => { touch.drift = false; });
bindHold(btnLeftEl, () => { touch.left = true; }, () => { touch.left = false; });
bindHold(btnRightEl, () => { touch.right = true; }, () => { touch.right = false; });

// steering wheel drag
function wheelCenter(e) {
  const r = wheelWrap.getBoundingClientRect();
  return { cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
}

wheelEl.addEventListener('pointerdown', (e) => {
  if (settings.steer !== 'wheel') return;
  e.preventDefault();
  audio?.init();
  try { wheelEl.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  const { cx, cy } = wheelCenter(e);
  wheelState.dragging = true;
  wheelState.pointerId = e.pointerId;
  wheelState.startPointer = Math.atan2(e.clientY - cy, e.clientX - cx);
  wheelState.startAngle = wheelState.angle;
  wheelEl.classList.add('grabbing');
});
wheelEl.addEventListener('pointermove', (e) => {
  if (!wheelState.dragging || e.pointerId !== wheelState.pointerId) return;
  e.preventDefault();
  const { cx, cy } = wheelCenter(e);
  const a = Math.atan2(e.clientY - cy, e.clientX - cx);
  let d = a - wheelState.startPointer;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  wheelState.angle = clamp(wheelState.startAngle + d, -WHEEL_MAX, WHEEL_MAX);
});
const endWheelDrag = (e) => {
  if (e && e.pointerId !== undefined && wheelState.pointerId !== null && e.pointerId !== wheelState.pointerId) return;
  wheelState.dragging = false;
  wheelState.pointerId = null;
  wheelEl.classList.remove('grabbing');
};
wheelEl.addEventListener('pointerup', endWheelDrag);
wheelEl.addEventListener('pointercancel', endWheelDrag);
wheelEl.addEventListener('lostpointercapture', endWheelDrag);
wheelEl.addEventListener('contextmenu', (e) => e.preventDefault());

// keyboard
window.addEventListener('keydown', (e) => {
  const code = e.code;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) e.preventDefault();
  if (e.repeat) return;
  switch (code) {
    case 'KeyW': case 'ArrowUp': keys.gas = true; audio?.init(); break;
    case 'KeyS': case 'ArrowDown': keys.brake = true; audio?.init(); break;
    case 'KeyA': case 'ArrowLeft': keys.left = true; audio?.init(); break;
    case 'KeyD': case 'ArrowRight': keys.right = true; audio?.init(); break;
    case 'Space': keys.drift = true; audio?.init(); break;
    case 'Enter':
      if (state === 'landing' && modalStack.length === 0) startGame();
      break;
    case 'KeyM':
      if (state === 'playing') {
        if (modalStack.includes('map')) closeModal('map');
        else if (modalStack.length === 0) openModal('map');
      }
      break;
    case 'KeyB':
      if (state === 'playing') {
        if (modalStack.includes('dealership')) closeModal('dealership');
        else if (modalStack.length === 0) openModal('dealership');
      }
      break;
    case 'KeyE':
      if (state === 'playing' && modalStack.length === 0 && dealerNear) openModal('dealership');
      break;
    case 'Escape':
      if (modalStack.length > 0) closeModal();
      else if (state === 'playing') openModal('pause');
      break;
    case 'KeyR':
      if (state === 'playing' && modalStack.length === 0) resetToRoad();
      break;
    default: break;
  }
});

window.addEventListener('keyup', (e) => {
  switch (e.code) {
    case 'KeyW': case 'ArrowUp': keys.gas = false; break;
    case 'KeyS': case 'ArrowDown': keys.brake = false; break;
    case 'KeyA': case 'ArrowLeft': keys.left = false; break;
    case 'KeyD': case 'ArrowRight': keys.right = false; break;
    case 'Space': keys.drift = false; break;
    default: break;
  }
});

function clearAllInput() {
  keys.gas = keys.brake = keys.drift = keys.left = keys.right = false;
  touch.gas = touch.brake = touch.drift = touch.left = touch.right = false;
  wheelState.dragging = false;
  wheelState.pointerId = null;
  wheelEl.classList.remove('grabbing');
  [gasEl, brakeEl, driftEl, btnLeftEl, btnRightEl].forEach((el) => el?.classList.remove('held'));
}
window.addEventListener('blur', clearAllInput);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) clearAllInput();
});

// ---------------------------------------------------------------- modals

function openModal(name) {
  if (modalStack.includes(name)) return;
  if ((name === 'pause' || name === 'map' || name === 'dealership') && state !== 'playing') return;
  modalStack.push(name);
  const el = $(MODAL_IDS[name]);
  if (el) el.classList.remove('hidden');
  if (name === 'pause') updatePauseCopy();
  if (name === 'map') drawBigMap();
  if (name === 'dealership') renderDealer();
  clearAllInput();
  updateDealerPrompt();
}

function closeModal(name) {
  let closing = name;
  if (!closing) closing = modalStack[modalStack.length - 1];
  if (!closing) return;
  const idx = modalStack.lastIndexOf(closing);
  if (idx >= 0) modalStack.splice(idx, 1);
  const el = $(MODAL_IDS[closing]);
  if (el) el.classList.add('hidden');
  if (closing === 'settings') syncSettingsUI();
  updateDealerPrompt();
}

function closeAllModals() {
  [...modalStack].forEach((m) => {
    const el = $(MODAL_IDS[m]);
    if (el) el.classList.add('hidden');
  });
  modalStack.length = 0;
  syncSettingsUI();
  updateDealerPrompt();
}

function updateDealerPrompt() {
  const el = $('dealer-prompt');
  if (!el) return;
  const show = state === 'playing' && modalStack.length === 0 && dealerNear;
  el.classList.toggle('hidden', !show);
}

function isSimActive() {
  return state === 'playing' && !modalStack.some((m) => m === 'pause' || m === 'map' || m === 'dealership');
}

function updatePauseCopy() {
  const d = districtAt(physics.x, physics.z);
  $('pause-sub').textContent = `${d.name} · ${progress.discovered.size} of ${LANDMARKS.length} icons found`;
  $('pause-score').textContent = formatNumber(progress.score);
  $('pause-best').textContent = formatNumber(progress.bestDrift);
  $('pause-icons').textContent = `${progress.discovered.size}/${LANDMARKS.length}`;
}

function syncLandingCopy() {
  $('landing-best').textContent = formatNumber(progress.bestDrift);
}

// modal wiring
$('landing-settings-btn').addEventListener('click', () => openModal('settings'));
$('open-settings-btn').addEventListener('click', () => openModal('settings'));
$('pause-settings-btn').addEventListener('click', () => openModal('settings'));
$('settings-close').addEventListener('click', () => closeModal('settings'));
$('settings-done').addEventListener('click', () => closeModal('settings'));
$('pause-btn').addEventListener('click', () => { if (state === 'playing') openModal('pause'); });
$('resume-btn').addEventListener('click', () => closeModal('pause'));
$('map-btn').addEventListener('click', () => { if (state === 'playing') openModal('map'); });
$('dealer-btn').addEventListener('click', () => { if (state === 'playing') openModal('dealership'); });
$('dealer-prompt').addEventListener('click', () => { if (state === 'playing') openModal('dealership'); });
$('dealer-done').addEventListener('click', () => closeModal('dealership'));
$('restart-btn').addEventListener('click', () => {
  resetProgress();
  closeAllModals();
  startRun(true);
});
$('quit-btn').addEventListener('click', () => {
  closeAllModals();
  quitToTitle();
});

// click backdrop to close (not for pause)
for (const [name, id] of Object.entries(MODAL_IDS)) {
  const overlay = $(id);
  overlay.addEventListener('pointerdown', (e) => {
    if (e.target === overlay && name !== 'pause') closeModal(name);
  });
}
document.querySelectorAll('[data-close]').forEach((btn) => {
  btn.addEventListener('click', () => closeModal(btn.dataset.close.replace('-overlay', '')));
});

// ---------------------------------------------------------------- settings UI

function buildPaintSwatches() {
  const row = $('paint-row');
  row.innerHTML = '';
  for (const p of PAINTS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'swatch';
    btn.dataset.paint = p.id;
    btn.style.background = `radial-gradient(circle at 35% 28%, rgba(255,255,255,0.55), transparent 42%), ${p.hex}`;
    btn.title = p.name;
    btn.setAttribute('aria-label', `Paint: ${p.name}`);
    btn.addEventListener('click', () => setPaint(p.id));
    row.appendChild(btn);
  }
}

function setPaint(id, silent = false) {
  const p = PAINTS.find((x) => x.id === id) || PAINTS[0];
  settings.paint = p.id;
  heroCar?.setPaint(p.hex);
  if (currentVehicle) currentVehicle.paintHex = p.hex;
  document.querySelectorAll('.swatch').forEach((s) => s.classList.toggle('active', s.dataset.paint === p.id));
  $('paint-name').textContent = p.name;
  if (modalStack.includes('dealership')) renderDealer();
  if (!silent) saveData();
}

// ---------------------------------------------------------------- vehicles & dealership

function paintHexFor(paintId) {
  return (PAINTS.find((p) => p.id === paintId) || PAINTS[0]).hex;
}

function paintNameFor(paintId) {
  return (PAINTS.find((p) => p.id === paintId) || PAINTS[0]).name;
}

function vehicleSpanExtra() {
  const len = currentVehicle?.def?.len ?? 4.4;
  return Math.max(0, (len - 4.4) * 0.85);
}

function getVehicleEntry(id) {
  let entry = vehicleCache.get(id);
  if (!entry) {
    const def = VEHICLE_MAP[id] || VEHICLES[0];
    const hex = paintHexFor(settings.paint);
    const model = def.type === 'hero' ? createHeroCar(hex) : createTrafficCar(def.type, hex);
    model.root.visible = false;
    model.root.position.set(SPAWN.x, 0.04, SPAWN.z);
    model.root.rotation.y = SPAWN.heading;
    scene.add(model.root);
    entry = {
      id: def.id,
      def,
      model,
      radius: model.def?.collRadius || 2.45,
      paintHex: hex,
    };
    vehicleCache.set(id, entry);
  }
  return entry;
}

function equipVehicle(id, { silent = false, announce = false } = {}) {
  const def = VEHICLE_MAP[id];
  if (!def || !settings.owned.includes(id) || !physics) return false;
  const entry = getVehicleEntry(id);
  const hex = paintHexFor(settings.paint);
  if (currentVehicle && currentVehicle.id !== id) {
    currentVehicle.model.root.visible = false;
  }
  entry.model.setPaint(hex);
  entry.paintHex = hex;
  entry.model.root.visible = true;
  entry.model.root.position.set(physics.x, 0.04, physics.z);
  entry.model.root.rotation.y = physics.heading;
  currentVehicle = entry;
  heroCar = entry.model;
  settings.activeVehicle = id;
  physics.configure({ speedMph: def.speed, accel: def.accel, collRadius: entry.radius });
  // keep the chase camera sensible when swapping between supercars and buses
  if (!silent) {
    const fx = Math.sin(physics.heading);
    const fz = Math.cos(physics.heading);
    const dist = 8.4 + vehicleSpanExtra();
    camPos.set(physics.x - fx * dist, 3.5 + vehicleSpanExtra() * 0.3, physics.z - fz * dist);
    camLook.set(physics.x + fx * 3, 1.05, physics.z + fz * 3);
  }
  if (!silent) saveData();
  if (announce) toast('NOW DRIVING', def.name, def.klass);
  refreshHud(true);
  return true;
}

function showDealerDenied(id) {
  const card = document.querySelector(`.vehicle-card[data-id="${id}"]`);
  if (!card) return;
  card.classList.remove('denied');
  void card.offsetWidth;
  card.classList.add('denied');
}

function buyOrEquipVehicle(id) {
  const def = VEHICLE_MAP[id];
  if (!def || !physics) return false;
  const owned = settings.owned.includes(id);
  if (!owned) {
    if (progress.score < def.price) {
      const short = def.price - progress.score;
      audio?.chime(false);
      toast('SUNSET MOTORS', `Need $${formatNumber(short)} more for the ${def.name}`, '');
      showDealerDenied(id);
      return false;
    }
    progress.score -= def.price;
    settings.owned.push(id);
    equipVehicle(id, { silent: true, announce: false });
    saveData();
    renderDealer();
    refreshHud(true);
    updatePauseCopy();
    audio?.chime(true);
    flashScreen(0.22);
    toast('KEYS HANDED OVER', def.name, `-$${formatNumber(def.price)}`);
    closeModal('dealership');
    return true;
  }
  if (settings.activeVehicle !== id) {
    equipVehicle(id, { silent: false, announce: true });
  }
  renderDealer();
  closeModal('dealership');
  return true;
}

function renderDealerFilters() {
  const row = $('dealer-filters');
  if (!row) return;
  const classes = [];
  for (const v of VEHICLES) if (!classes.includes(v.klass)) classes.push(v.klass);
  const filters = [
    { id: 'all', label: 'All Rides' },
    { id: 'owned', label: 'My Garage' },
    ...classes.map((c) => ({ id: c, label: c })),
  ];
  if (!filters.some((f) => f.id === dealerFilter)) dealerFilter = 'all';
  row.innerHTML = filters.map((f) => {
    const count = f.id === 'all'
      ? VEHICLES.length
      : f.id === 'owned'
        ? settings.owned.length
        : VEHICLES.filter((v) => v.klass === f.id).length;
    return `<button type="button" class="dealer-chip${dealerFilter === f.id ? ' active' : ''}" data-filter="${f.id}" role="tab" aria-selected="${dealerFilter === f.id}">${f.label}<span>${count}</span></button>`;
  }).join('');
}

function renderDealer() {
  if (!$('dealer-overlay')) return;
  $('dealer-balance').textContent = `$${formatNumber(progress.score)}`;
  $('dealer-owned').textContent = `${settings.owned.length} / ${VEHICLES.length} owned`;
  renderDealerFilters();
  const grid = $('dealer-grid');
  const list = VEHICLES.filter((v) => {
    if (dealerFilter === 'all') return true;
    if (dealerFilter === 'owned') return settings.owned.includes(v.id);
    return v.klass === dealerFilter;
  });
  grid.innerHTML = list.map((v) => {
    const owned = settings.owned.includes(v.id);
    const active = settings.activeVehicle === v.id;
    const canAfford = progress.score >= v.price;
    const hex = paintHexFor(v.paint);
    const stateLabel = active ? 'DRIVING' : owned ? 'OWNED' : canAfford ? 'AVAILABLE' : 'LOCKED';
    const stateCls = active ? 'active' : owned ? 'owned' : canAfford ? 'available' : 'locked';
    const actionLabel = active ? 'Driving' : owned ? 'Drive' : canAfford ? 'Buy & Drive' : `Need $${formatNumber(v.price - progress.score)}`;
    return `
      <article class="vehicle-card${active ? ' is-active' : ''}${owned ? ' is-owned' : ''}${!owned && !canAfford ? ' is-locked' : ''}" data-id="${v.id}">
        <div class="vehicle-visual" style="--vehicle-paint:${hex}">
          <span class="vehicle-class">${v.klass}</span>
          <span class="vehicle-paint">${paintNameFor(v.paint)}</span>
          <svg class="vehicle-art" viewBox="0 0 180 62" aria-hidden="true">
            <path d="M8 42c1-8 5-12 14-14l16-2 12-11c5-4 12-6 22-6h28c10 0 18 3 24 9l9 9 22 4c7 1 11 5 11 11v4c0 3-2 5-5 5h-12a13 13 0 0 0-26 0H62a13 13 0 0 0-26 0H13c-3 0-5-2-5-5Z" fill="var(--vehicle-paint)" stroke="rgba(0,0,0,0.35)" stroke-width="2"/>
            <path d="M56 25l9-8c4-3 9-4 16-4h13v13H56Zm44-12h13c8 0 14 2 18 7l5 5H100Z" fill="rgba(140,205,230,0.55)"/>
            <circle cx="49" cy="46" r="10" fill="#121418" stroke="#aeb4bc" stroke-width="3"/>
            <circle cx="49" cy="46" r="4" fill="#8b9199"/>
            <circle cx="131" cy="46" r="10" fill="#121418" stroke="#aeb4bc" stroke-width="3"/>
            <circle cx="131" cy="46" r="4" fill="#8b9199"/>
          </svg>
        </div>
        <div class="vehicle-body">
          <div class="vehicle-title-row">
            <h3>${v.name}</h3>
            <span class="vehicle-state ${stateCls}">${stateLabel}</span>
          </div>
          <p>${v.blurb}</p>
          <div class="vehicle-stats">
            <div><span>TOP SPEED</span><b>${v.speed} MPH</b><i><u style="width:${clamp((v.speed / 175) * 100, 12, 100)}%"></u></i></div>
            <div><span>ACCELERATION</span><b>${Math.round(v.accel * 100)}%</b><i><u style="width:${clamp((v.accel / 1.1) * 100, 12, 100)}%"></u></i></div>
          </div>
        </div>
        <div class="vehicle-buy-row">
          <span class="vehicle-price">${owned ? (active ? 'In your garage' : 'Owned') : `$${formatNumber(v.price)}`}</span>
          <button class="vehicle-btn${active ? ' is-active' : owned ? ' is-owned' : ' is-buy'}" type="button" data-vehicle-action="select" data-id="${v.id}" ${active ? 'disabled' : ''}>${actionLabel}</button>
        </div>
      </article>`;
  }).join('');
  if (!list.length) {
    grid.innerHTML = '<div class="dealer-empty">No vehicles in this category yet — check another tab.</div>';
  }
}

if ($('dealer-filters')) {
  $('dealer-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    dealerFilter = btn.dataset.filter;
    renderDealer();
  });
  $('dealer-grid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-vehicle-action]');
    if (!btn) return;
    audio?.init();
    buyOrEquipVehicle(btn.dataset.id);
  });
}

function setSteer(mode, silent = false) {
  if (!['wheel', 'buttons'].includes(mode)) return;
  settings.steer = mode;
  document.querySelectorAll('[data-steer-setting]').forEach((b) => {
    b.classList.toggle('active', b.dataset.steerSetting === mode);
  });
  $('steering-wheel').classList.toggle('hidden', mode !== 'wheel');
  $('steer-buttons').classList.toggle('hidden', mode !== 'buttons');
  wheelState.angle = 0;
  touch.left = touch.right = false;
  btnLeftEl?.classList.remove('held');
  btnRightEl?.classList.remove('held');
  if (!silent) saveData();
}

function setAudio(on, silent = false) {
  settings.audio = on;
  audio?.setEnabled(on);
  if (on && !silent) audio?.init();
  $('audio-switch').classList.toggle('on', on);
  $('audio-switch').setAttribute('aria-checked', String(on));
  $('sound-btn').classList.toggle('sound-off', !on);
  $('sound-btn').setAttribute('aria-label', on ? 'Mute sound' : 'Unmute sound');
  if (!silent) saveData();
}

function setQuality(q, silent = false) {
  if (!QUALITY[q]) return;
  settings.quality = q;
  applyRendererQuality();
  $('quality-switch').classList.toggle('on', q === 'high');
  $('quality-switch').setAttribute('aria-checked', String(q === 'high'));
  if (!silent) saveData();
}

function syncSettingsUI() {
  document.querySelectorAll('[data-steer-setting]').forEach((b) => {
    b.classList.toggle('active', b.dataset.steerSetting === settings.steer);
  });
  $('steering-wheel').classList.toggle('hidden', settings.steer !== 'wheel');
  $('steer-buttons').classList.toggle('hidden', settings.steer !== 'buttons');
  document.querySelectorAll('.swatch').forEach((s) => s.classList.toggle('active', s.dataset.paint === settings.paint));
  const p = PAINTS.find((x) => x.id === settings.paint) || PAINTS[0];
  $('paint-name').textContent = p.name;
  $('quality-switch').classList.toggle('on', settings.quality === 'high');
  $('quality-switch').setAttribute('aria-checked', String(settings.quality === 'high'));
  $('audio-switch').classList.toggle('on', settings.audio);
  $('audio-switch').setAttribute('aria-checked', String(settings.audio));
  $('sound-btn').classList.toggle('sound-off', !settings.audio);
  syncLandingCopy();
}

document.querySelectorAll('[data-steer-setting]').forEach((btn) => {
  btn.addEventListener('click', () => {
    audio?.init();
    setSteer(btn.dataset.steerSetting);
  });
});
$('quality-switch').addEventListener('click', () => setQuality(settings.quality === 'high' ? 'performance' : 'high'));
$('audio-switch').addEventListener('click', () => setAudio(!settings.audio));
$('sound-btn').addEventListener('click', () => { audio?.init(); setAudio(!settings.audio); });
$('reset-progress-btn').addEventListener('click', (e) => {
  resetProgress();
  const btn = e.currentTarget;
  const old = btn.textContent;
  btn.textContent = 'Progress reset ✓';
  setTimeout(() => { btn.textContent = old; }, 1600);
});

function resetProgress() {
  progress.score = 0;
  progress.bestDrift = 0;
  progress.discovered = new Set();
  progress.bonus = false;
  for (const g of world.landmarkGroups) {
    g.collected = false;
    g.group.visible = true;
    g.group.scale.set(1, 1, 1);
  }
  saveData();
  refreshHud(true);
  updatePauseCopy();
  syncLandingCopy();
}

// ---------------------------------------------------------------- start / quit / reset

function startGame() {
  audio?.init();
  startRun(false);
}

function startRun(restart) {
  state = 'playing';
  app.dataset.state = 'playing';
  $('landing').classList.add('hidden');
  $('hud').classList.remove('hidden');
  audio?.init();
  physics.reset(SPAWN);
  resetDriftState();
  clearAllInput();
  wheelState.angle = 0;
  impactShake = 0;
  impactCool = 0;
  // snap chase camera behind the car
  const fx = Math.sin(physics.heading);
  const fz = Math.cos(physics.heading);
  const startDist = 8.4 + vehicleSpanExtra();
  camPos.set(physics.x - fx * startDist, 3.5 + vehicleSpanExtra() * 0.3, physics.z - fz * startDist);
  camLook.set(physics.x + fx * 3, 1.05, physics.z + fz * 3);
  camera.position.copy(camPos);
  camera.lookAt(camLook);
  camera.fov = 56;
  camera.updateProjectionMatrix();
  lastDistrictId = '';
  refreshHud(true);
  void restart;
}

function quitToTitle() {
  state = 'landing';
  app.dataset.state = 'landing';
  $('hud').classList.add('hidden');
  $('landing').classList.remove('hidden');
  physics.reset(SPAWN);
  resetDriftState();
  clearAllInput();
  wheelState.angle = 0;
  syncLandingCopy();
  syncSettingsUI();
}

function resetToRoad() {
  if (!physics) return;
  // stay on the pier when out on it
  if (physics.x < -452 && Math.abs(physics.z - PIER_Z) < 18) {
    physics.x = clamp(physics.x, -750, -470);
    physics.z = PIER_Z - 2.25;
    physics.heading = -Math.PI / 2;
  } else {
    const cands = [];
    const zMin = WORLD.minZ + 6;
    const zMax = WORLD.maxZ - 6;
    const xMin = COAST_X + 14;
    const xMax = WORLD.maxX - 6;
    const clampZ = (z) => clamp(z, zMin, zMax);
    const clampX = (x) => clamp(x, xMin, xMax);
    for (const rz of ROAD_Z) {
      cands.push({ x: clampX(physics.x), z: clampZ(rz - 2.25), heading: -Math.PI / 2 });
      cands.push({ x: clampX(physics.x), z: clampZ(rz + 2.25), heading: Math.PI / 2 });
    }
    for (const rx of ROAD_X) {
      if (rx < COAST_X + 12) continue;
      cands.push({ x: clampX(rx - 2.25), z: clampZ(physics.z), heading: 0 });
      cands.push({ x: clampX(rx + 2.25), z: clampZ(physics.z), heading: Math.PI });
    }
    let best = null;
    let bestD = Infinity;
    for (const c of cands) {
      const d = Math.hypot(c.x - physics.x, c.z - physics.z);
      if (d < bestD) { bestD = d; best = c; }
    }
    if (best) {
      physics.x = best.x;
      physics.z = best.z;
      physics.heading = best.heading;
    }
  }
  physics.vx = 0;
  physics.vz = 0;
  physics.vLong = 0;
  physics.vLat = 0;
  physics.yawRate = 0;
  physics.steer = 0;
  physics.steerTarget = 0;
  physics.speedMs = 0;
  physics.speedMph = 0;
  resetDriftState();
  const fx = Math.sin(physics.heading);
  const fz = Math.cos(physics.heading);
  const resetDist = 8.4 + vehicleSpanExtra();
  camPos.set(physics.x - fx * resetDist, 3.5 + vehicleSpanExtra() * 0.3, physics.z - fz * resetDist);
  camLook.set(physics.x + fx * 3, 1.05, physics.z + fz * 3);
  toast('TOW TRUCK', 'Back on the road', '');
}

// ---------------------------------------------------------------- UI: toast, banner, flash

let toastTimer = 0;
function toast(kicker, title, reward) {
  const t = $('toast');
  $('toast-kicker').textContent = kicker;
  $('toast-title').textContent = title;
  $('toast-reward').textContent = reward || '';
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}

let bannerTimer = 0;
let bannerLeaveTimer = 0;
function showBanner() {
  const b = $('banner');
  b.classList.remove('hidden', 'leaving');
  clearTimeout(bannerTimer);
  clearTimeout(bannerLeaveTimer);
  bannerTimer = setTimeout(() => {
    b.classList.add('leaving');
    bannerLeaveTimer = setTimeout(() => b.classList.add('hidden'), 650);
  }, 4200);
}

let flashTimer = 0;
function flashScreen(strength = 0.4) {
  const f = $('flash');
  f.style.opacity = String(clamp(strength, 0, 0.9));
  clearTimeout(flashTimer);
  flashTimer = setTimeout(() => { f.style.opacity = '0'; }, 90);
}

function resetDriftState() {
  drift.active = false;
  drift.score = 0;
  drift.mult = 1;
  drift.time = 0;
  drift.hold = 0;
  drift.bankedTimer = 0;
  const dm = $('drift-meter');
  dm.classList.remove('show', 'banked');
  $('drift-label').textContent = 'DRIFT';
}

// ---------------------------------------------------------------- landmark logic

function collectLandmark(entry) {
  if (entry.collected) return;
  entry.collected = true;
  progress.discovered.add(entry.lm.id);
  entry.group.visible = false;
  addScore(500);
  audio?.chime(progress.discovered.size >= LANDMARKS.length);
  toast('ICON DISCOVERED', entry.lm.name, '+$500');
  flashScreen(0.28);
  if (progress.discovered.size >= LANDMARKS.length && !progress.bonus) {
    progress.bonus = true;
    addScore(5000);
    $('banner-sub').textContent = `All ${LANDMARKS.length} icons discovered · +$5,000 bonus`;
    showBanner();
    audio?.chime(true);
  }
  saveData();
  refreshHud(true);
}

function addScore(points) {
  progress.score += Math.round(points);
}

function nearestUncollected() {
  let best = null;
  let bestD = Infinity;
  for (const g of world.landmarkGroups) {
    if (g.collected) continue;
    const d = Math.hypot(g.lm.x - physics.x, g.lm.z - physics.z);
    if (d < bestD) { bestD = d; best = g; }
  }
  return best ? { entry: best, dist: bestD } : null;
}

// ---------------------------------------------------------------- HUD

const rpmArc = $('rpm-arc');
const hudCache = {};
function setText(id, text) {
  if (hudCache[id] === text) return;
  hudCache[id] = text;
  const el = $(id);
  if (el) el.textContent = text;
}

const GEAR_BANDS = [0, 32, 58, 86, 114, 140, 175];

function refreshHud(force = false) {
  if (force) {
    for (const k of Object.keys(hudCache)) delete hudCache[k];
  }
  const found = progress.discovered.size;
  setText('icon-count', `${found}/${LANDMARKS.length}`);
  setText('score-total', formatNumber(progress.score));
  setText('best-drift', formatNumber(progress.bestDrift));
  const near = nearestUncollected();
  if (near) {
    setText('objective-hint', `Next: ${near.entry.lm.name} · ${Math.round(near.dist)} m`);
  } else {
    setText('objective-hint', 'All icons found — free roam');
  }
  const d = districtAt(physics.x, physics.z);
  if (d.id !== lastDistrictId) {
    lastDistrictId = d.id;
    setText('district-name', d.name);
    const pill = document.querySelector('.district-pill');
    if (pill && state === 'playing') {
      pill.classList.remove('bump');
      void pill.offsetWidth;
      pill.classList.add('bump');
    }
  }
}

function updateHud(dt) {
  const mph = Math.round(physics.speedMph);
  setText('speed-value', String(mph));

  let gearLabel = 'N';
  let rpm = 0.1;
  if (physics.vLong < -0.4) {
    gearLabel = 'R';
    rpm = clamp(Math.abs(physics.vLong) / CAR.reverseMax, 0.12, 1);
  } else if (mph < 1 && physics.throttle < 0.05) {
    gearLabel = 'N';
    rpm = 0.1;
  } else {
    let g = 1;
    for (let i = 1; i < GEAR_BANDS.length - 1; i++) {
      if (mph >= GEAR_BANDS[i]) g = i + 1;
    }
    gearLabel = `D${g}`;
    const lo = GEAR_BANDS[g - 1];
    const hi = GEAR_BANDS[g];
    const frac = clamp((mph - lo) / (hi - lo), 0, 1);
    rpm = clamp(0.18 + frac * 0.72 + physics.throttle * 0.09, 0.1, 1);
  }
  const off = (100 - rpm * 100).toFixed(1);
  if (hudCache.rpm !== off) {
    hudCache.rpm = off;
    rpmArc.style.strokeDashoffset = off;
  }
  setText('gear-value', gearLabel);

  let traction = 'CRUISE';
  let cls = '';
  if (impactCool > 0.05) { traction = 'IMPACT'; cls = 'impact'; }
  else if (drift.active) { traction = 'DRIFTING'; cls = 'drift'; }
  else if (physics.handbrake && physics.speedMs > 3) { traction = 'HANDBRAKE'; cls = 'drift'; }
  else if (physics.braking) { traction = 'BRAKING'; cls = 'brake'; }
  else if (physics.speedMs > 44) { traction = 'FLAT OUT'; }
  else if (physics.throttle > 0.1 && physics.speedMs < 55) { traction = 'ACCEL'; }
  setText('traction-label', traction);
  if (hudCache.tractionCls !== cls) {
    hudCache.tractionCls = cls;
    const el = $('traction-label');
    el.className = `traction${cls ? ' ' + cls : ''}`;
  }

  // drift meter
  const dm = $('drift-meter');
  if (drift.active) {
    dm.classList.add('show');
    dm.classList.remove('banked');
    setText('drift-label', 'DRIFT');
    setText('drift-score', formatNumber(drift.score));
    setText('drift-mult', `x${drift.mult.toFixed(1)}`);
    $('drift-bar-fill').style.width = `${clamp(drift.time / 4.5, 0, 1) * 100}%`;
  } else if (drift.bankedTimer > 0) {
    dm.classList.add('show', 'banked');
    setText('drift-label', 'BANKED');
    setText('drift-score', `+${formatNumber(drift.bankPts)}`);
    setText('drift-mult', `x${drift.bankMult.toFixed(1)}`);
    $('drift-bar-fill').style.width = '100%';
  } else {
    dm.classList.remove('show', 'banked');
    setText('drift-label', 'DRIFT');
  }
  void dt;
}

// ---------------------------------------------------------------- drifting

function bankDrift() {
  if (drift.score >= 10) {
    const pts = Math.round(drift.score);
    addScore(pts);
    drift.bankPts = pts;
    drift.bankMult = drift.mult;
    drift.bankedTimer = 1.25;
    if (pts > progress.bestDrift) progress.bestDrift = pts;
    saveData();
    audio?.chime(false);
  }
  drift.active = false;
  drift.score = 0;
  drift.mult = 1;
  drift.time = 0;
  drift.hold = 0;
}

function updateDrift(dt) {
  if (drift.bankedTimer > 0) {
    drift.bankedTimer = Math.max(0, drift.bankedTimer - dt);
  }
  const isSlide = physics.isDrifting && physics.speedMs > 7 && !physics.collided;
  if (isSlide) {
    drift.active = true;
    drift.time += dt;
    drift.hold = 0;
    const ang = Math.abs(physics.driftAngle);
    const targetMult = clamp(1 + ang * 2.4 + physics.speedMs * 0.008, 1, 5);
    drift.mult += (targetMult - drift.mult) * Math.min(1, dt * 3);
    drift.score += dt * (physics.speedMs * 3.4 + 16) * drift.mult;
    drift.bankedTimer = 0;
  } else if (drift.active) {
    drift.hold += dt;
    if (drift.hold > 0.5 || physics.speedMs < 5) bankDrift();
  }
}

// ---------------------------------------------------------------- tyre smoke

const SMOKE_COUNT = 30;
let smokePool = [];
let smokeCursor = 0;
let smokeAccum = 0;

function initSmoke() {
  const tex = smokeTexture();
  smokePool = [];
  for (let i = 0; i < SMOKE_COUNT; i++) {
    const mat = new THREE.SpriteMaterial({
      map: tex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      color: 0xfff0dd,
      toneMapped: true,
    });
    const sp = new THREE.Sprite(mat);
    sp.visible = false;
    sp.renderOrder = 3;
    scene.add(sp);
    smokePool.push({ sp, life: 0, max: 1, vx: 0, vy: 0, vz: 0, s0: 1, s1: 3, baseOpacity: 0.4 });
  }
}

function spawnSmoke(x, z, vx, vz, intensity) {
  const p = smokePool[smokeCursor++ % SMOKE_COUNT];
  p.life = p.max = 0.7 + Math.random() * 0.55;
  p.vx = vx * 0.22 + (Math.random() - 0.5) * 1.3;
  p.vy = 0.45 + Math.random() * 0.75;
  p.vz = vz * 0.22 + (Math.random() - 0.5) * 1.3;
  p.s0 = 0.7 + Math.random() * 0.5;
  p.s1 = 2.8 + Math.random() * 1.8;
  p.baseOpacity = 0.34 + 0.16 * intensity;
  p.sp.position.set(x, 0.32 + Math.random() * 0.22, z);
  p.sp.scale.set(p.s0, p.s0, 1);
  p.sp.material.rotation = Math.random() * Math.PI * 2;
  p.sp.material.opacity = p.baseOpacity;
  p.sp.visible = true;
}

function updateSmoke(dt) {
  for (const p of smokePool) {
    if (p.life <= 0) continue;
    p.life -= dt;
    if (p.life <= 0) {
      p.sp.visible = false;
      p.sp.material.opacity = 0;
      continue;
    }
    const t = 1 - p.life / p.max;
    p.sp.position.x += p.vx * dt;
    p.sp.position.y += p.vy * dt;
    p.sp.position.z += p.vz * dt;
    p.vy *= Math.exp(-dt * 1.6);
    p.sp.material.rotation += dt * 0.7;
    const s = lerp(p.s0, p.s1, Math.pow(t, 0.7));
    p.sp.scale.set(s, s, 1);
    p.sp.material.opacity = p.baseOpacity * (1 - t) * Math.min(1, t * 8 + 0.35);
  }
}

function emitDriftSmoke(dt) {
  const sliding = (physics.isDrifting && physics.speedMs > 6) || (physics.handbrake && physics.speedMs > 5);
  if (!sliding || physics.collided) return;
  const strength = clamp(0.45 + Math.abs(physics.driftAngle) * 0.9 + physics.speedMs * 0.006, 0.4, 1.3);
  smokeAccum += dt * (16 + 22 * strength);
  const fx = Math.sin(physics.heading);
  const fz = Math.cos(physics.heading);
  const rx = -Math.cos(physics.heading);
  const rz = Math.sin(physics.heading);
  while (smokeAccum >= 1) {
    smokeAccum -= 1;
    const side = Math.random() < 0.5 ? -1 : 1;
    const lx = side * 0.86;
    const lz = -1.42;
    const wx = physics.x + rx * lx + fx * lz;
    const wz = physics.z + rz * lx + fz * lz;
    spawnSmoke(wx, wz, physics.vx, physics.vz, strength);
  }
}

// ---------------------------------------------------------------- minimap

const miniCanvas = $('minimap');
const miniCtx = miniCanvas.getContext('2d');
const MINI_SIZE = 360;

function drawPlayerArrow(c, x, y, heading, scale = 1) {
  c.save();
  c.translate(x, y);
  c.rotate(Math.PI - heading);
  c.scale(scale, scale);
  // view cone
  const cone = c.createLinearGradient(0, -34, 0, 10);
  cone.addColorStop(0, 'rgba(255, 190, 90, 0)');
  cone.addColorStop(1, 'rgba(255, 190, 90, 0.38)');
  c.fillStyle = cone;
  c.beginPath();
  c.moveTo(0, -36);
  c.lineTo(20, 8);
  c.lineTo(-20, 8);
  c.closePath();
  c.fill();
  // arrow
  c.shadowColor = 'rgba(0,0,0,0.7)';
  c.shadowBlur = 8;
  c.fillStyle = '#fffaf0';
  c.strokeStyle = '#1a1208';
  c.lineWidth = 2.2;
  c.beginPath();
  c.moveTo(0, -13);
  c.lineTo(8.5, 9);
  c.lineTo(0, 4.5);
  c.lineTo(-8.5, 9);
  c.closePath();
  c.fill();
  c.stroke();
  c.restore();
}

function drawMinimap() {
  if (!physics || !world) return;
  const c = miniCtx;
  const S = MINI_SIZE;
  const R = S / 2;
  const scale = 0.62;
  const px = physics.x;
  const pz = physics.z;
  const toX = (x) => R + (x - px) * scale;
  const toY = (z) => R + (z - pz) * scale;
  c.clearRect(0, 0, S, S);
  c.save();
  c.beginPath();
  c.arc(R, R, R + 2, 0, Math.PI * 2);
  c.clip();

  // base city
  c.fillStyle = '#0c121a';
  c.fillRect(0, 0, S, S);

  // ocean + beach
  c.fillStyle = '#0f3447';
  c.fillRect(toX(-2200), 0, (SHORE_X + 2200) * scale, S);
  const wet = c.createLinearGradient(toX(SHORE_X), 0, toX(SHORE_X + 16), 0);
  wet.addColorStop(0, 'rgba(190,235,240,0.35)');
  wet.addColorStop(1, 'rgba(190,235,240,0)');
  c.fillStyle = wet;
  c.fillRect(toX(SHORE_X), 0, 16 * scale, S);
  c.fillStyle = '#8d7553';
  c.fillRect(toX(SHORE_X), 0, (COAST_X - ROAD_HALF - SHORE_X) * scale, S);

  // city blocks
  const bx0 = toX(-5400);
  const bx1 = toX(5400);
  const bz0 = toY(-5400);
  const bz1 = toY(5400);
  c.fillStyle = '#1b2430';
  for (let ix = 0; ix < ROAD_X.length; ix++) {
    let x0;
    let x1;
    if (ix === 0) { x0 = ROAD_X[0] + ROAD_HALF; x1 = ROAD_X[1] - ROAD_HALF; }
    else { x0 = ROAD_X[ix] + ROAD_HALF; x1 = (ROAD_X[ix + 1] ?? ROAD_X[ix] + 92) - ROAD_HALF; }
    if (x1 <= x0) continue;
    for (let jz = 0; jz < ROAD_Z.length - 1; jz++) {
      const z0 = ROAD_Z[jz] + ROAD_HALF;
      const z1 = ROAD_Z[jz + 1] - ROAD_HALF;
      c.fillRect(toX(x0), toY(z0), (x1 - x0) * scale, (z1 - z0) * scale);
    }
  }
  // parks accent (subway of block grid)
  c.fillStyle = 'rgba(92, 122, 74, 0.35)';
  for (let ix = 0; ix < ROAD_X.length - 1; ix++) {
    for (let jz = 0; jz < ROAD_Z.length - 1; jz++) {
      if ((ix + jz * 3) % 11 === 4) {
        const x0 = ROAD_X[ix] + ROAD_HALF;
        const x1 = ROAD_X[ix + 1] - ROAD_HALF;
        const z0 = ROAD_Z[jz] + ROAD_HALF;
        const z1 = ROAD_Z[jz + 1] - ROAD_HALF;
        c.fillRect(toX(x0) + 10, toY(z0) + 10, (x1 - x0) * scale - 20, (z1 - z0) * scale - 20);
      }
    }
  }
  void bx0; void bx1; void bz0; void bz1;

  // pier
  c.fillStyle = '#a98a63';
  c.fillRect(toX(-772), toY(PIER_Z - 13), (772 - 448) * scale, 26 * scale);
  c.fillRect(toX(-750), toY(47), 76 * scale, 70 * scale);

  // roads
  c.lineCap = 'butt';
  c.strokeStyle = '#3d4857';
  c.lineWidth = ROAD_HALF * 2 * scale;
  for (const rx of ROAD_X) {
    c.beginPath();
    c.moveTo(toX(rx), toY(-556));
    c.lineTo(toX(rx), toY(556));
    c.stroke();
  }
  for (const rz of ROAD_Z) {
    c.beginPath();
    c.moveTo(toX(-449), toY(rz));
    c.lineTo(toX(592), toY(rz));
    c.stroke();
  }
  // centre lines
  c.strokeStyle = 'rgba(255, 218, 150, 0.3)';
  c.lineWidth = 1.4;
  for (const rx of ROAD_X) {
    c.beginPath();
    c.moveTo(toX(rx), toY(-556));
    c.lineTo(toX(rx), toY(556));
    c.stroke();
  }
  for (const rz of ROAD_Z) {
    c.beginPath();
    c.moveTo(toX(-449), toY(rz));
    c.lineTo(toX(592), toY(rz));
    c.stroke();
  }

  // landmarks
  const pulse = 1 + 0.22 * Math.sin(elapsed * 4.2);
  for (const g of world.landmarkGroups) {
    const X = toX(g.lm.x);
    const Y = toY(g.lm.z);
    const d = Math.hypot(X - R, Y - R);
    const limit = R - 14;
    if (d > limit) {
      if (g.collected) continue;
      // edge pointer for undiscovered icons
      const ang = Math.atan2(Y - R, X - R);
      const ex = R + Math.cos(ang) * (R - 13);
      const ey = R + Math.sin(ang) * (R - 13);
      c.save();
      c.translate(ex, ey);
      c.rotate(ang);
      c.fillStyle = 'rgba(255, 196, 92, 0.9)';
      c.beginPath();
      c.moveTo(7, 0);
      c.lineTo(-5, -5);
      c.lineTo(-5, 5);
      c.closePath();
      c.fill();
      c.restore();
      continue;
    }
    if (g.collected) {
      c.fillStyle = 'rgba(255,255,255,0.1)';
      c.beginPath();
      c.arc(X, Y, 6, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = 'rgba(255,255,255,0.55)';
      c.beginPath();
      c.arc(X, Y, 3.2, 0, Math.PI * 2);
      c.fill();
    } else {
      c.fillStyle = 'rgba(255, 179, 71, 0.22)';
      c.beginPath();
      c.arc(X, Y, 11 * pulse, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#ffc45c';
      c.beginPath();
      c.arc(X, Y, 5, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = 'rgba(20, 12, 4, 0.8)';
      c.lineWidth = 1.6;
      c.stroke();
    }
  }

  // player
  drawPlayerArrow(c, R, R, physics.heading, 1.05);
  c.restore();

  // rim vignette
  const vg = c.createRadialGradient(R, R, R * 0.62, R, R, R);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(4,7,12,0.55)');
  c.fillStyle = vg;
  c.beginPath();
  c.arc(R, R, R, 0, Math.PI * 2);
  c.fill();
}

// ---------------------------------------------------------------- big map

const bigCanvas = $('bigmap');
const bigCtx = bigCanvas.getContext('2d');

function drawBigMap() {
  if (!physics || !world) return;
  const c = bigCtx;
  const W = 1000;
  const H = 1000;
  c.clearRect(0, 0, W, H);

  // fit world into canvas
  const minX = -800;
  const maxX = 600;
  const minZ = -560;
  const maxZ = 560;
  const s = Math.min((W - 50) / (maxX - minX), (H - 50) / (maxZ - minZ));
  const ox = (W - (maxX - minX) * s) / 2 - minX * s;
  const oz = (H - (maxZ - minZ) * s) / 2 - minZ * s;
  const X = (x) => ox + x * s;
  const Y = (z) => oz + z * s;

  // background
  const bg = c.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#0d1622');
  bg.addColorStop(1, '#090d14');
  c.fillStyle = bg;
  c.fillRect(0, 0, W, H);

  // ocean
  const sea = c.createLinearGradient(0, 0, X(SHORE_X), H);
  sea.addColorStop(0, '#0d2b3c');
  sea.addColorStop(1, '#12384c');
  c.fillStyle = sea;
  c.fillRect(0, 0, X(SHORE_X), H);
  // waves
  c.strokeStyle = 'rgba(150, 215, 235, 0.1)';
  c.lineWidth = 2;
  for (let i = 0; i < 12; i++) {
    const wx = SHORE_X - 40 - i * 24;
    c.beginPath();
    for (let wy = 20; wy <= H - 20; wy += 18) {
      const px = X(wx) + Math.sin(wy * 0.035 + i * 1.3) * 6;
      if (wy === 20) c.moveTo(px, wy);
      else c.lineTo(px, wy);
    }
    c.stroke();
  }
  // beach
  c.fillStyle = '#a58a66';
  c.fillRect(X(SHORE_X), 0, (COAST_X - ROAD_HALF - SHORE_X) * s, H);
  // surf line
  c.strokeStyle = 'rgba(230, 245, 245, 0.4)';
  c.lineWidth = 2.5;
  c.beginPath();
  c.moveTo(X(SHORE_X), 0);
  c.lineTo(X(SHORE_X), H);
  c.stroke();

  // city base
  c.fillStyle = '#0c121a';
  c.fillRect(X(COAST_X - ROAD_HALF), 0, W, H);

  // blocks
  c.fillStyle = '#18222f';
  for (let ix = 0; ix < ROAD_X.length; ix++) {
    let x0;
    let x1;
    if (ix < ROAD_X.length - 1) {
      x0 = ROAD_X[ix] + ROAD_HALF;
      x1 = ROAD_X[ix + 1] - ROAD_HALF;
    } else {
      x0 = ROAD_X[ix] + ROAD_HALF;
      x1 = maxX + 30;
    }
    for (let jz = 0; jz < ROAD_Z.length - 1; jz++) {
      const z0 = ROAD_Z[jz] + ROAD_HALF;
      const z1 = ROAD_Z[jz + 1] - ROAD_HALF;
      c.fillRect(X(x0), Y(z0), (x1 - x0) * s, (z1 - z0) * s);
    }
  }
  // parks
  c.fillStyle = 'rgba(88, 122, 72, 0.42)';
  for (let ix = 0; ix < ROAD_X.length - 1; ix++) {
    for (let jz = 0; jz < ROAD_Z.length - 1; jz++) {
      if ((ix + jz * 3) % 11 === 4) {
        const x0 = ROAD_X[ix] + ROAD_HALF;
        const x1 = ROAD_X[ix + 1] - ROAD_HALF;
        const z0 = ROAD_Z[jz] + ROAD_HALF;
        const z1 = ROAD_Z[jz + 1] - ROAD_HALF;
        c.fillRect(X(x0) + 8, Y(z0) + 8, (x1 - x0) * s - 16, (z1 - z0) * s - 16);
      }
    }
  }

  // hills hint at north edge
  const hg = c.createLinearGradient(0, 0, 0, Y(-500));
  hg.addColorStop(0, 'rgba(94, 108, 64, 0.55)');
  hg.addColorStop(1, 'rgba(94, 108, 64, 0)');
  c.fillStyle = hg;
  c.fillRect(0, 0, W, Math.max(0, Y(-500)));
  c.fillStyle = 'rgba(255,255,255,0.4)';
  c.font = '700 16px "Barlow Condensed", sans-serif';
  c.textAlign = 'center';
  c.fillText('HOLLYWOOD HILLS', X(-200), Math.max(24, Y(-536)));

  // pier
  c.fillStyle = '#a98a63';
  c.fillRect(X(-772), Y(PIER_Z - 13), (772 - 448) * s, 26 * s);
  c.fillRect(X(-750), Y(47), 76 * s, 70 * s);
  // ferris wheel dot
  c.fillStyle = '#ffd27a';
  c.beginPath();
  c.arc(X(-708), Y(89), 7, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#1a1208';
  c.lineWidth = 2;
  c.stroke();

  // roads
  c.lineCap = 'butt';
  c.strokeStyle = '#3c4756';
  c.lineWidth = ROAD_HALF * 2 * s;
  for (const rx of ROAD_X) {
    c.beginPath();
    c.moveTo(X(rx), Y(-556));
    c.lineTo(X(rx), Y(556));
    c.stroke();
  }
  for (const rz of ROAD_Z) {
    c.beginPath();
    c.moveTo(X(-449), Y(rz));
    c.lineTo(X(592), Y(rz));
    c.stroke();
  }
  // dashed centre lines
  c.strokeStyle = 'rgba(255, 214, 140, 0.38)';
  c.lineWidth = 1.6;
  c.setLineDash([8, 10]);
  for (const rx of ROAD_X) {
    c.beginPath();
    c.moveTo(X(rx), Y(-552));
    c.lineTo(X(rx), Y(552));
    c.stroke();
  }
  for (const rz of ROAD_Z) {
    c.beginPath();
    c.moveTo(X(-445), Y(rz));
    c.lineTo(X(588), Y(rz));
    c.stroke();
  }
  c.setLineDash([]);

  // ocean label
  c.save();
  c.translate(X(-680), Y(210));
  c.rotate(-Math.PI / 2);
  c.fillStyle = 'rgba(150, 215, 240, 0.45)';
  c.font = '700 30px "Barlow Condensed", sans-serif';
  c.textAlign = 'center';
  c.fillText('P A C I F I C   O C E A N', 0, 0);
  c.restore();

  // district labels
  const districts = [
    ['SANTA MONICA', -372, -262],
    ['VENICE', -372, 242],
    ['HOLLYWOOD', -265, -440],
    ['BEVERLY HILLS', -178, -108],
    ['DOWNTOWN LA', 386, -168],
    ['KOREATOWN', 300, 228],
    ['ARTS DISTRICT', 400, 350],
    ['CULVER CITY', -38, 228],
    ['INGLEWOOD', -38, 442],
  ];
  c.font = '700 19px "Barlow Condensed", sans-serif';
  c.textAlign = 'center';
  c.fillStyle = 'rgba(255, 255, 255, 0.3)';
  for (const [name, dx, dz] of districts) {
    c.fillText(name, X(dx), Y(dz));
  }

  // landmarks
  const pulse = 1 + 0.14 * Math.sin(elapsed * 4);
  c.font = '600 16px "Inter", sans-serif';
  c.textAlign = 'left';
  const placed = [];
  const overlaps = (r) => placed.some((p) => r.x < p.x + p.w && r.x + r.w > p.x && r.y < p.y + p.h && r.y + r.h > p.y);
  const dots = world.landmarkGroups.map((g) => ({ x: X(g.lm.x), y: Y(g.lm.z) }));
  // draw dots first so labels can be laid out around every marker
  for (let i = 0; i < world.landmarkGroups.length; i++) {
    const g = world.landmarkGroups[i];
    const { x: tx, y: ty } = dots[i];
    const discovered = g.collected;
    if (!discovered) {
      c.fillStyle = 'rgba(255, 179, 71, 0.24)';
      c.beginPath();
      c.arc(tx, ty, 17 * pulse, 0, Math.PI * 2);
      c.fill();
    }
    c.fillStyle = discovered ? 'rgba(255,255,255,0.34)' : '#ffc45c';
    c.beginPath();
    c.arc(tx, ty, 8, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = discovered ? 'rgba(255,255,255,0.25)' : 'rgba(20,12,4,0.85)';
    c.lineWidth = 2;
    c.stroke();
    placed.push({ x: tx - 12, y: ty - 12, w: 24, h: 24 });
  }
  for (let i = 0; i < world.landmarkGroups.length; i++) {
    const g = world.landmarkGroups[i];
    const { x: tx, y: ty } = dots[i];
    const discovered = g.collected;
    const label = g.lm.name;
    const tw = c.measureText(label).width;
    const th = 19;
    const candidates = [
      { lx: tx + 16, ly: ty + 5, r: { x: tx + 14, y: ty - th / 2, w: tw + 4, h: th } },
      { lx: tx - 16 - tw, ly: ty + 5, r: { x: tx - 18 - tw, y: ty - th / 2, w: tw + 4, h: th } },
      { lx: tx - tw / 2, ly: ty - 18, r: { x: tx - tw / 2 - 2, y: ty - 34, w: tw + 4, h: th } },
      { lx: tx - tw / 2, ly: ty + 27, r: { x: tx - tw / 2 - 2, y: ty + 12, w: tw + 4, h: th } },
    ];
    let pick = candidates[0];
    for (const cand of candidates) {
      const inBounds = cand.r.x >= 8 && cand.r.x + cand.r.w <= W - 8 && cand.r.y >= 8 && cand.r.y + cand.r.h <= H - 8;
      if (inBounds && !overlaps(cand.r)) { pick = cand; break; }
    }
    placed.push(pick.r);
    c.lineWidth = 4;
    c.strokeStyle = 'rgba(7, 10, 15, 0.85)';
    c.strokeText(label, pick.lx, pick.ly);
    c.fillStyle = discovered ? 'rgba(235, 238, 244, 0.55)' : '#fff8ea';
    c.fillText(label, pick.lx, pick.ly);
  }

  // player
  drawPlayerArrow(c, X(physics.x), Y(physics.z), physics.heading, 1.55);

  // frame
  c.strokeStyle = 'rgba(255,255,255,0.08)';
  c.lineWidth = 2;
  c.strokeRect(1, 1, W - 2, H - 2);
}

// ---------------------------------------------------------------- camera

function pointBlocked(x, z, pad) {
  const list = world.colliders;
  for (let i = 0; i < list.length; i++) {
    const b = list[i];
    if (x > b.minX - pad && x < b.maxX + pad && z > b.minZ - pad && z < b.maxZ + pad) return true;
  }
  return false;
}

function updateLandingCamera() {
  const aspect = (app.clientWidth || 16) / (app.clientHeight || 9);
  const a = 1.05 + elapsed * 0.085;
  const r = 8.4;
  const tx = SPAWN.x;
  const tz = SPAWN.z;
  const cx = tx + Math.sin(a) * r;
  const cz = tz + Math.cos(a) * r;
  const cy = 1.72 + Math.sin(elapsed * 0.23) * 0.16;
  camera.position.set(cx, cy, cz);
  const shift = aspect > 1.05 ? 2.35 : aspect > 0.8 ? 1.1 : 0.35;
  // aim slightly to the camera's left so the car sits on the right of the frame
  camera.lookAt(tx - Math.cos(a) * shift, 0.9, tz + Math.sin(a) * shift);
  if (Math.abs(camera.fov - 47) > 0.01) {
    camera.fov = 47;
    camera.updateProjectionMatrix();
  }
}

function updateChaseCamera(dt) {
  const fx = Math.sin(physics.heading);
  const fz = Math.cos(physics.heading);
  const speedF = clamp(physics.speedMs / 60, 0, 1);
  const span = vehicleSpanExtra();
  const dist = 8.5 + span + speedF * 2.3;
  const height = 3.35 + span * 0.3 + speedF * 0.45;
  let bx = -fx;
  let bz = -fz;
  if (physics.speedMs > 5) {
    const inv = 1 / Math.max(0.001, Math.hypot(physics.vx, physics.vz));
    const vfx = physics.vx * inv;
    const vfz = physics.vz * inv;
    const k = physics.isDrifting ? 0.42 : 0.14;
    bx = lerp(bx, -vfx, k);
    bz = lerp(bz, -vfz, k);
    const l = Math.hypot(bx, bz) || 1;
    bx /= l;
    bz /= l;
  }
  tmpV.set(physics.x + bx * dist, height, physics.z + bz * dist);
  // don't put the camera inside a building
  if (pointBlocked(tmpV.x, tmpV.z, 0.7)) {
    tmpV.set(physics.x + bx * (4.4 + span * 0.5), 4.9 + span * 0.25, physics.z + bz * (4.4 + span * 0.5));
  }
  const posRate = 1 - Math.exp(-dt * (physics.isDrifting ? 4.2 : 5.2));
  camPos.lerp(tmpV, posRate);
  // keep the camera above the road
  if (camPos.y < 1.5) camPos.y = 1.5;

  const lookAhead = 2.6 + span * 0.35 + speedF * 4.8;
  tmpV2.set(physics.x + fx * lookAhead, 1.08 + span * 0.08, physics.z + fz * lookAhead);
  camLook.lerp(tmpV2, 1 - Math.exp(-dt * 6.5));

  camera.position.copy(camPos);
  if (impactShake > 0.002) {
    camera.position.x += (Math.random() - 0.5) * impactShake;
    camera.position.y += (Math.random() - 0.5) * impactShake * 0.7;
    camera.position.z += (Math.random() - 0.5) * impactShake;
  }
  camera.lookAt(camLook);

  const targetFov = 56 + clamp(physics.speedMs / 62, 0, 1) * 13 + (physics.isDrifting ? 2.5 : 0);
  const newFov = lerp(camera.fov, targetFov, 1 - Math.exp(-dt * 3));
  if (Math.abs(newFov - camera.fov) > 0.01) {
    camera.fov = newFov;
    camera.updateProjectionMatrix();
  }
}

// ---------------------------------------------------------------- simulation step

function stepSimulation(dt) {
  elapsed += dt;
  impactCool = Math.max(0, impactCool - dt);
  thudCool = Math.max(0, thudCool - dt);
  impactShake *= Math.exp(-dt * 6.5);

  // wheel auto-centre in wheel mode
  if (settings.steer === 'wheel') {
    if (!wheelState.dragging) {
      wheelState.angle *= Math.exp(-dt * 6.5);
      if (Math.abs(wheelState.angle) < 0.004) wheelState.angle = 0;
    }
  } else {
    wheelState.angle = 0;
  }

  const input = readInput();
  physics.step(dt, input, world.colliders);
  traffic.update(dt, physics, physics.speedMs, elapsed);
  const hit = traffic.collidePlayer(physics);
  people?.update(dt, elapsed, physics, physics.speedMs);
  if (hit > 0 || physics.collided) {
    // recompute after collision adjustments
    const fx = Math.sin(physics.heading);
    const fz = Math.cos(physics.heading);
    physics.vLong = physics.vx * fx + physics.vz * fz;
    physics.vLat = physics.vx * -Math.cos(physics.heading) + physics.vz * Math.sin(physics.heading);
    physics.speedMs = Math.hypot(physics.vx, physics.vz);
    physics.speedMph = physics.speedMs * 2.236936;
    physics.driftAngle = Math.atan2(physics.vLat, Math.max(Math.abs(physics.vLong), 0.4));
    physics.isDrifting = physics.speedMs > 7.5 && Math.abs(physics.driftAngle) > 0.17 && (physics.handbrake || Math.abs(physics.driftAngle) > 0.24);
  }
  if (physics.impact > 2.2) {
    impactCool = 0.75;
    impactShake = Math.min(0.5, 0.09 + physics.impact * 0.028);
    flashScreen(clamp(0.16 + physics.impact * 0.03, 0, 0.6));
    if (thudCool <= 0) {
      audio?.thud(clamp(physics.impact / 16, 0.2, 1));
      thudCool = 0.25;
    }
  }

  updateDrift(dt);
  emitDriftSmoke(dt);

  // landmark pickups
  for (const g of world.landmarkGroups) {
    if (g.collected) continue;
    const dx = g.lm.x - physics.x;
    const dz = g.lm.z - physics.z;
    if (dx * dx + dz * dz < 6.8 * 6.8) collectLandmark(g);
  }

  // hero car visuals
  const steerVis = physics.steer;
  const roll = clamp(-steerVis * clamp(physics.speedMs / 45, 0, 1) * 0.055, -0.07, 0.07) - clamp(physics.vLat * 0.0022, -0.05, 0.05);
  const pitch = clamp(-physics.accelLong * 0.0022, -0.035, 0.035);
  heroCar.root.position.set(physics.x, 0.04, physics.z);
  heroCar.root.rotation.y = physics.heading;
  heroCar.updateVisual({
    speed: physics.vLong,
    steer: steerVis,
    roll,
    pitch,
    braking: physics.braking,
    dt,
    elapsed,
  });

  // steering wheel rotor follows the actual steering angle
  const wheelDeg = -steerVis * 138;
  const roundedDeg = Math.round(wheelDeg * 10) / 10;
  if (roundedDeg !== wheelState.visual) {
    wheelState.visual = roundedDeg;
    wheelRotor.style.transform = `rotate(${roundedDeg}deg)`;
  }

  world.update(dt, elapsed, physics);
  updateSmoke(dt);

  // audio
  const rpmAudio = clamp(0.2 + (Math.abs(physics.vLong) / Math.max(18, physics.maxSpeed)) * 0.7 + physics.throttle * 0.15, 0, 1);
  audio?.update({
    rpm: rpmAudio,
    throttle: physics.throttle,
    speed: physics.speedMs,
    drifting: physics.isDrifting,
    handbrake: physics.handbrake,
    active: true,
    dt,
  });

  // HUD + map
  dealerNear = Math.hypot(physics.x - DEALERSHIP.x, physics.z - DEALERSHIP.z) < 32;
  updateDealerPrompt();
  updateHud(dt);
  modalPausedTick += dt;
  if (modalPausedTick > 0.25) {
    modalPausedTick = 0;
    refreshHud();
  }
  drawMinimap();
}

function stepAttract(dt) {
  elapsed += dt;
  traffic.update(dt, { x: SPAWN.x, z: SPAWN.z }, 0, elapsed);
  people?.update(dt, elapsed, { x: SPAWN.x, z: SPAWN.z }, 0);
  heroCar.root.position.set(SPAWN.x, 0.04, SPAWN.z);
  heroCar.root.rotation.y = SPAWN.heading;
  heroCar.updateVisual({ speed: 0, steer: 0, roll: 0, pitch: 0, braking: false, dt, elapsed });
  world.update(dt, elapsed, { x: SPAWN.x, z: SPAWN.z });
  updateSmoke(dt);
  audio?.update({ active: false, dt });
  updateLandingCamera();
}

// ---------------------------------------------------------------- boot

async function boot() {
  try {
    setupRenderer();
    const loadingText = $('loading-text');
    loadingText.textContent = 'Paving the streets of Los Angeles…';
    await nextFrame();

    world = buildWorld(scene, renderer, QUALITY[settings.quality] || QUALITY.high);
    loadingText.textContent = 'Filling the sidewalks and showroom…';
    await nextFrame();

    traffic = new TrafficSystem(scene);
    physics = new CarPhysics(SPAWN);
    people = createPeopleSystem(scene);
    audio = new GameAudio();
    initSmoke();
    if (!equipVehicle(settings.activeVehicle, { silent: true })) {
      equipVehicle('sunset-gt', { silent: true });
    }
    loadingText.textContent = 'Handing over the keys…';
    await nextFrame();

    // restore collected landmarks
    for (const g of world.landmarkGroups) {
      if (progress.discovered.has(g.lm.id)) {
        g.collected = true;
        g.group.visible = false;
      }
    }

    buildPaintSwatches();
    syncSettingsUI();
    setSteer(settings.steer, true);
    setPaint(settings.paint, true);
    setAudio(settings.audio, true);
    syncLandingCopy();

    // first frame before revealing the title
    elapsed = 0;
    updateLandingCamera();
    world.update(0, 0, SPAWN);
    renderer.compile(scene, camera);
    renderer.render(scene, camera);
    await nextFrame();
    await document.fonts.ready.catch(() => {});

    state = 'landing';
    app.dataset.state = 'landing';
    $('loading').classList.add('hidden');
    $('landing').classList.remove('hidden');
    lastFrame = performance.now();
    requestAnimationFrame(frame);
  } catch (err) {
    console.error('Sunset Drive failed to start:', err);
    const loadingText = $('loading-text');
    if (loadingText) loadingText.textContent = 'Could not start the 3D scene. Please enable WebGL / hardware acceleration and reload.';
    app.dataset.state = 'error';
  }
}

// ---------------------------------------------------------------- main loop

let lastFrame = performance.now();

function frame(now) {
  requestAnimationFrame(frame);
  let dt = (now - lastFrame) / 1000;
  lastFrame = now;
  if (!Number.isFinite(dt) || dt <= 0) return;
  dt = Math.min(dt, 0.05);

  if (state === 'landing') {
    stepAttract(dt);
    renderer.render(scene, camera);
    return;
  }

  if (state === 'playing') {
    if (isSimActive()) {
      stepSimulation(dt);
      updateChaseCamera(dt);
    } else {
      // paused for pause menu / map: keep audio quiet and camera static
      impactShake *= Math.exp(-dt * 6);
      audio?.update({ active: false, dt });
    }
    renderer.render(scene, camera);
  }
}

// start button
$('start-btn').addEventListener('click', startGame);

boot();

// expose a small debug handle for automated checks / tinkering
window.__sunsetDrive = {
  get state() { return state; },
  get physics() { return physics; },
  get settings() { return settings; },
  get progress() { return progress; },
  get world() { return world; },
  teleport(x, z, heading = physics.heading) {
    if (!physics) return;
    physics.x = x;
    physics.z = z;
    physics.heading = heading;
    physics.vx = 0;
    physics.vz = 0;
    physics.vLong = 0;
    physics.vLat = 0;
    physics.yawRate = 0;
    physics.speedMs = 0;
    physics.speedMph = 0;
    const fx = Math.sin(heading);
    const fz = Math.cos(heading);
    const dist = 8.5 + vehicleSpanExtra();
    camPos.set(x - fx * dist, 3.5 + vehicleSpanExtra() * 0.3, z - fz * dist);
    camLook.set(x + fx * 3, 1.05, z + fz * 3);
    camera.position.copy(camPos);
    camera.lookAt(camLook);
    lastDistrictId = '';
    refreshHud(true);
  },
  openModal,
  closeModal,
  startGame,
};
