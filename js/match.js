/* NOCTURNE FC 27 match engine: 3D camera, physics, football AI, input state and set pieces */
import * as THREE from '../vendor/three.module.min.js';
import { Stadium, FIELD } from './stadium.js';
import { Player3D } from './player3d.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const R = .22;
const GRAV = 13.2;
const DIFFS = { 'Anfänger': { ai: .80, react: .72, pass: .74, shoot: .68, keeper: .78 }, 'Amateur': { ai: .89, react: .84, pass: .82, shoot: .79, keeper: .87 }, 'Profi': { ai: 1.0, react: 1.0, pass: .89, shoot: .88, keeper: .96 }, 'Weltklasse': { ai: 1.08, react: 1.12, pass: .94, shoot: .94, keeper: 1.03 }, 'Legende': { ai: 1.16, react: 1.22, pass: .97, shoot: .98, keeper: 1.09 } };
function qualityKey(q) { const s = String(q || 'Hoch').toLowerCase(); if (s.startsWith('n') || s.startsWith('l')) return 'low'; if (s.startsWith('m')) return 'medium'; if (s.startsWith('u')) return 'ultra'; return 'high'; }
function shortAngle(a, b) { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; }
function ballTexture() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d');
  x.fillStyle = '#f7f9fa'; x.fillRect(0, 0, 256, 128);
  const pent = (cx, cy, r, rot) => { x.beginPath(); for (let i = 0; i < 5; i++) { const a = rot + i * Math.PI * 2 / 5; const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r; i ? x.lineTo(px, py) : x.moveTo(px, py); } x.closePath(); x.fillStyle = '#101820'; x.fill(); x.strokeStyle = '#101820'; x.lineWidth = 2; x.stroke(); };
  [[24, 24, 15, .2], [100, 34, 16, 1.2], [182, 22, 15, 2.1], [238, 54, 14, .7], [58, 86, 16, 1.7], [144, 92, 15, .4], [218, 112, 14, 1.1], [0, 66, 14, 2.4], [120, 0, 13, 2.1], [102, 124, 13, .4], [254, 0, 13, 2.1]].forEach(p => pent(...p));
  x.strokeStyle = 'rgba(255,255,255,.65)'; for (const [cx, cy] of [[62, 20], [142, 22], [212, 24], [20, 104], [102, 66], [180, 64], [246, 86], [60, 54]]) { x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + 15, cy + 6); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export class MatchEngine {
  constructor(canvas, emit = () => {}) {
    this.canvas = canvas; this.emit = emit;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping; this.renderer.toneMappingExposure = 1.12;
    this.renderer.shadowMap.enabled = true; this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(47, 1, .1, 650);
    this.stadium = new Stadium(this.scene, this.renderer);
    this.settings = { quality: 'Hoch', camera: 'Dynamisch', difficulty: 'Profi', halfLength: 4, sound: 80, music: 55, fps: 60, resolution: 'Automatisch' };
    this.mode = 'menu'; this.state = 'menu'; this.paused = false; this.time = 0; this.last = performance.now(); this.lastRender = 0;
    this.width = window.innerWidth; this.height = window.innerHeight;
    this.players = []; this.selected = null; this.home = null; this.away = null; this.userSide = 0; this.dir = [1, -1];
    this.camPos = new THREE.Vector3(); this.camTarget = new THREE.Vector3(); this._axis = new THREE.Vector3(); this.camReady = false; this.menuCamReady = false; this.menuT = 0; this._quality = null; this.exciteBoost = 0; this.goalCelebration = null; this.half = 1; this.firstKickoffTeam = 0; this.nextKickoffTeam = 0;
    this.score = [0, 0]; this.elapsed = 0; this.minute = 0; this.possessionTime = [0, 0]; this.excite = [.12, .12]; this.exciteTimer = 0;
    this.input = { x: 0, z: 0, sprint: false };
    this.aimX = 1; this.aimZ = 0;
    this.ball = { x: 0, y: R, z: 0, vx: 0, vy: 0, vz: 0, owner: null, lastTouch: null, lastTouchTeam: 0, passTarget: null, passTeam: 0, passKind: 'pass', isShot: false, inNet: false, pickupLock: 0, netState: false, shotBy: null };
    this.kickoffTeam = 0; this.kickoffTaker = null; this.kickoffPassRequired = false; this.introTimer = 0; this.kickoffTimer = 0; this.goalTimer = 0; this.halftimeTimer = 0; this.halfDone = false; this.restartLock = 0; this.aiSetPiece = null; this.goalScorer = null;
    this.camX = 0; this.camFov = 47; this.shake = 0; this.lastHud = 0; this.toastLock = 0; this.lastToast = '';
    this.playerGroup = new THREE.Group(); this.scene.add(this.playerGroup); this.playerGroup.visible = false;
    const ballMat = new THREE.MeshStandardMaterial({ map: ballTexture(), roughness: .42, metalness: .02 });
    this.ballMesh = new THREE.Mesh(new THREE.SphereGeometry(R, 24, 16), ballMat); this.ballMesh.castShadow = true; this.ballMesh.visible = false; this.scene.add(this.ballMesh);
    this.ring = new THREE.Mesh(new THREE.TorusGeometry(.58, .055, 6, 28), new THREE.MeshBasicMaterial({ color: 0xd9ff36, toneMapped: false })); this.ring.rotation.x = -Math.PI / 2; this.ring.position.y = .04; this.ring.visible = false; this.scene.add(this.ring);
    this.passMarker = new THREE.Group(); this.passMarker.visible = false;
    const pmMat = new THREE.MeshBasicMaterial({ color: 0x71e8ff, transparent: true, opacity: .85, toneMapped: false, depthWrite: false });
    const pmRing = new THREE.Mesh(new THREE.RingGeometry(.42, .58, 28), pmMat); pmRing.rotation.x = -Math.PI / 2; pmRing.position.y = .045; this.passMarker.add(pmRing);
    const pmDot = new THREE.Mesh(new THREE.CircleGeometry(.12, 16), pmMat); pmDot.rotation.x = -Math.PI / 2; pmDot.position.y = .05; this.passMarker.add(pmDot);
    const pmBeam = new THREE.Mesh(new THREE.CylinderGeometry(.028, .028, 1.2, 6), new THREE.MeshBasicMaterial({ color: 0x71e8ff, transparent: true, opacity: .35, toneMapped: false, depthWrite: false })); pmBeam.position.y = .6; this.passMarker.add(pmBeam);
    this.scene.add(this.passMarker);
    this.frame = this.frame.bind(this); this.onResize = this.onResize.bind(this); window.addEventListener('resize', this.onResize);
    this.applySettings(this.settings); this.resize();
    this.clock = performance.now(); requestAnimationFrame(this.frame);
  }
  onResize() { this.resize(); }
  resize() {
    this.width = window.innerWidth; this.height = window.innerHeight;
    this.camera.aspect = this.width / Math.max(1, this.height); this.camera.updateProjectionMatrix();
    this.applyResolution();
  }
  applyResolution() {
    const q = qualityKey(this.settings.quality), dpr = window.devicePixelRatio || 1;
    let ratio = Math.min(dpr, { low: .72, medium: 1, high: 1.35, ultra: 1.75 }[q]);
    const res = String(this.settings.resolution || 'Automatisch');
    if (res.includes('1280')) ratio = Math.min(ratio, 1280 / this.width, 720 / this.height);
    else if (res.includes('1920')) ratio = Math.min(ratio, 1920 / this.width, 1080 / this.height);
    ratio = Math.max(.5, ratio);
    this.renderer.setPixelRatio(ratio); this.renderer.setSize(this.width, this.height, false);
  }
  applySettings(s = {}) {
    this.settings = { ...this.settings, ...s };
    const q = qualityKey(this.settings.quality);
    if (this._quality !== q) { this.stadium.applyQuality(q); this._quality = q; }
    this.ai = DIFFS[this.settings.difficulty] || DIFFS['Profi'];
    const hl = Number(this.settings.halfLength) || 4;
    this.halfDuration = hl * 30;
    this.matchDuration = hl * 60;
    const fps = Number(this.settings.fps) || 60; this.frameInterval = fps >= 120 ? 0 : 1000 / (fps || 60);
    this.applyResolution();
  }
  clearPlayers() {
    for (const p of this.players) p.model.dispose();
    this.players = []; this.selected = null; this.ball.owner = null;
    if (this.passMarker) this.passMarker.visible = false;
  }
  getMinimapData() {
    return {
      halfX: FIELD.halfX, halfZ: FIELD.halfZ, time: this.time,
      ball: { x: this.ball.x, z: this.ball.z, y: this.ball.y, vx: this.ball.vx, vz: this.ball.vz },
      players: this.players.map(p => ({
        x: p.x, z: p.z, facing: p.facing, team: p.team, isGK: p.isGK,
        selected: p === this.selected, user: p.team === this.userSide, number: p.data.number
      })),
      userSide: this.userSide, state: this.state
    };
  }
  startMatch(home, away, userSide = 0, settings = {}) {
    this.applySettings(settings); this.clearPlayers();
    this.home = home; this.away = away; this.userSide = userSide; this.dir = [1, -1];
    this.score = [0, 0]; this.elapsed = 0; this.minute = 0; this.possessionTime = [0, 0]; this.halfDone = false; this.paused = false; this.mode = 'match';
    this.stadium.setTeams(home, away); this.stadium.setScore([0, 0], 0);
    this.playerGroup.visible = true; this.ballMesh.visible = true; this.ring.visible = true;
    this.camX = 0; this.shake = 0; this.restartLock = 0; this.aiSetPiece = null; this.lastHud = 0;
    const qual = qualityKey(this.settings.quality);
    for (const side of [0, 1]) {
      const team = side === 0 ? home : away;
      team.starters.forEach((data, idx) => {
        const model = new Player3D(data, team, { isGK: data.role === 'GK', quality: qual }); this.playerGroup.add(model.group);
        this.players.push({
          team: side, idx, data, isGK: data.role === 'GK', model, role: data.role, baseX: data.slot.x * 44, baseZ: data.slot.z * 31,
          x: 0, z: 0, vx: 0, vz: 0, speed: 0, facing: side === 0 ? Math.PI / 2 : -Math.PI / 2, stamina: 1, slideTimer: 0, slideDirX: 0, slideDirZ: 0,
          tackleCooldown: 0, pickupCooldown: 0, holdTimer: 0, celebrateTimer: 0, actionLock: 0, aiDecision: Math.random() * 2, aiJitter: Math.random() * 6.28, madeRun: 0,
          skillCooldown: 0, pressTimer: 0, controlGrace: 0,
          gkReaction: 0, gkDiveTimer: 0, gkDiveDuration: .66, gkDiveDir: 0, gkDiveTargetZ: 0, gkDiveTargetY: 0, gkDiveHigh: false, gkDiving: false, gkDiveActive: false, gkDiveCooldown: 0, gkShotSeen: null, gkLaunchX: 0, gkLaunchZ: 0, gkSmotherCooldown: 0, gkSavedShot: null
        });
      });
    }
    const first = Math.random() < .5 ? 0 : 1;
    this.half = 1; this.firstKickoffTeam = first; this.camReady = false; this.last = performance.now();
    this.startKickoff(first, { intro: true });
    this.emit('intro', { home, away, userSide, team: first });
    this.emitHud(true);
  }
  setModeMenu() {
    this.mode = 'menu'; this.state = 'menu'; this.paused = false; this.clearPlayers(); this.playerGroup.visible = false; this.ballMesh.visible = false; this.ring.visible = false; this.home = null; this.away = null; this.excite = [.12, .12];
    this.aiSetPiece = null; this.restartLock = 0; this.kickoffPassRequired = false; this.camReady = false; this.menuCamReady = false; this.menuT = 0; this._quality = null;
    if (this.passMarker) this.passMarker.visible = false;
  }
  setConditions(cond) { this.stadium.setConditions(cond); }
  setPreviewFocus(on) { this.previewFocus = !!on; this.menuCamReady = false; }
  placeKickoffPositions(kickoffTeam) {
    const taker = (() => {
      const mates = this.players.filter(p => p.team === kickoffTeam && !p.isGK);
      const preferred = mates.filter(p => p.role === 'FW' || p.role === 'MF');
      return (preferred[Math.floor(Math.random() * preferred.length)] || mates[0]) || null;
    })();
    for (const p of this.players) {
      p.model.clearAction(); p.slideTimer = 0; p.celebrateTimer = 0; p.holdTimer = 0; p.pickupCooldown = 0; p.tackleCooldown = .25; p.actionLock = 0; p.vx = 0; p.vz = 0; p.speed = 0; p.diveTimer = 0; p.diveArmed = false; p.keeperReady = false; p.slideWon = false; p.aiDecision = .22 + Math.random() * .25; p.stamina = Math.min(1, p.stamina + .2);
      p.skillCooldown = 0; p.pressTimer = 0; p.controlGrace = 0;
      p.gkReaction = 0; p.gkDiveTimer = 0; p.gkDiving = false; p.gkDiveActive = false; p.gkDiveCooldown = 0; p.gkShotSeen = null; p.gkSmotherCooldown = 0; p.gkSavedShot = null;
      let x, z;
      if (p === taker) { x = 0; z = 0; }
      else if (p.isGK) { x = -this.dir[p.team] * (FIELD.halfX - 2.1); z = 0; }
      else { x = Math.min(p.baseX, -9.8) * this.dir[p.team]; z = clamp(p.baseZ, -31, 31); }
      p.x = x; p.z = z; p.facing = this.dir[p.team] > 0 ? Math.PI / 2 : -Math.PI / 2;
      p.model.group.position.set(x, 0, z); p.model.group.rotation.y = p.facing; p.model.update(0, 0);
    }
    Object.assign(this.ball, { x: 0, y: R, z: 0, vx: 0, vy: 0, vz: 0, owner: taker, lastTouch: taker, lastTouchTeam: kickoffTeam, passTarget: null, passTeam: kickoffTeam, isShot: false, inNet: false, netState: false, pickupLock: .15 });
    this.ballMesh.position.set(0, R, 0); this.ballMesh.rotation.set(0, 0, 0);
    this.kickoffTaker = taker; this.kickoffPassRequired = false;
    this.passMarker.visible = false;
    if (kickoffTeam === this.userSide && taker) this.selected = taker;
    else this.selected = this.nearestUserOutfielder(0, 0);
  }
  startKickoff(kickoffTeam, { intro = false } = {}) {
    this.kickoffTeam = kickoffTeam; this.placeKickoffPositions(kickoffTeam);
    this.state = intro ? 'intro' : 'kickoff'; this.introTimer = intro ? 1.6 : 0; this.kickoffTimer = .9; this.aiSetPiece = null; this.restartLock = 0;
    this.excite = [.12, .12]; this.exciteBoost = 0; this.goalCelebration = null; this.ring.visible = true; this.goalScorer = null; this.kickoffPassRequired = false;
    this.emit('kickoff', { team: kickoffTeam, intro, userSide: this.userSide });
    this.emitHud(true);
  }
  setInput(x, z) {
    let mx = Number(x) || 0, mz = Number(z) || 0; const len = Math.hypot(mx, mz);
    if (len > 1) { mx /= len; mz /= len; }
    this.input.x = mx; this.input.z = mz;
    if (len > .22) { const il = len > 1 ? 1 : len; this.aimX = mx / il; this.aimZ = mz / il; }
  }
  setSprint(on) { this.input.sprint = !!on; }
  clearInput() { this.input.x = 0; this.input.z = 0; this.input.sprint = false; }
  setPaused(p) { if (this.mode !== 'match') return false; this.paused = !!p; if (this.paused) this.clearInput(); this.last = performance.now(); return this.paused; }
  nearestUserOutfielder(x, z, exclude = null) {
    const own = this.players.filter(p => p.team === this.userSide && !p.isGK && p !== exclude);
    if (!own.length) return null;
    return own.slice().sort((a, b) => ((a.x - x) ** 2 + (a.z - z) ** 2) - ((b.x - x) ** 2 + (b.z - z) ** 2))[0];
  }
  switchPlayer() {
    if (this.mode !== 'match' || this.state !== 'live') return false;
    if (this.kickoffPassRequired) { this.emitToast('ANSTOSS: PASSE ZUERST', true); return false; }
    const b = this.ball;
    if (b.owner && b.owner.team === this.userSide && !b.owner.isGK) { this.selected = b.owner; return false; }
    const own = this.players.filter(p => p.team === this.userSide && !p.isGK); if (!own.length) return false;
    const sorted = own.slice().sort((a, c) => ((a.x - b.x) ** 2 + (a.z - b.z) ** 2) - ((c.x - b.x) ** 2 + (c.z - b.z) ** 2));
    // Keep the active player if already among the two closest to the ball, otherwise take the nearest.
    let next;
    if (this.selected && sorted[0] !== this.selected && sorted.indexOf(this.selected) < 2) next = sorted[0];
    else { const i = sorted.indexOf(this.selected); next = sorted[(i + 1) % Math.min(4, sorted.length)] || sorted[0]; }
    if (next === this.selected) next = sorted[0];
    this.selected = next; this.emitHud(true); this.emitToast('WECHSEL: #' + next.data.number + ' ' + next.data.name);
    return true;
  }
  emitToast(text, force = false) {
    const now = performance.now(); if (!force && text === this.lastToast && now - this.toastLock < 1600) return;
    if (!force && now - this.toastLock < 350) return;
    this.lastToast = text; this.toastLock = now; this.emit('toast', text);
  }
  emitHud(force = false) {
    if (force) this.lastHud = 0;
    const now = performance.now(); if (now - this.lastHud < 70) return; this.lastHud = now;
    const p = this.selected, b = this.ball, total = this.possessionTime[0] + this.possessionTime[1];
    const possession = total > 0 ? Math.round(this.possessionTime[this.userSide] / total * 100) : 50;
    const userHasBall = !!(b.owner && b.owner.team === this.userSide && !b.owner.isGK);
    const keeperHasBall = !!(b.owner && b.owner.team === this.userSide && b.owner.isGK);
    const defending = this.state === 'live' && !userHasBall && !keeperHasBall;
    this.emit('hud', {
      score: [...this.score], minute: this.minute, selected: p ? { name: p.data.name, number: p.data.number, overall: p.data.overall, pos: p.data.pos, stamina: Math.round(p.stamina * 100) } : null,
      possession, prompt: this.kickoffPassRequired ? 'ANSTOSS · PASSE ZU EINEM MITSPIELER' : (this.state === 'kickoff' || this.state === 'intro' ? 'ANSTOSS' : ''), state: this.state, mode: this.mode, half: this.half || 1,
      hasBall: userHasBall, defending, keeperHasBall,
      passTarget: b.passTarget && b.passTeam === this.userSide && !b.owner ? b.passTarget.data.name : '',
      homeName: this.home?.name || '', awayName: this.away?.name || ''
    });
  }
  triggerAction(type) {
    if (this.mode !== 'match' || this.state !== 'live' || this.paused) return false;
    if (type === 'switch') return this.switchPlayer();
    if (this.restartLock > 0 && type !== 'press') return false;
    const b = this.ball;
    let p = this.selected; if (!p) return false;
    const userOwns = !!(b.owner && b.owner.team === this.userSide && !b.owner.isGK);
    if (userOwns) p = b.owner;
    // Defensive actions -------------------------------------------------
    if (type === 'tackle') {
      if (this.kickoffPassRequired) { this.emitToast('ANSTOSS: PASSE ZUERST', true); return false; }
      this.userTackle(p); return true;
    }
    if (type === 'press') {
      if (userOwns) return false;
      const n = this.nearestUserOutfielder(b.x, b.z); if (!n) return false;
      this.selected = n; n.pressTimer = 1.35; this.emit('tackle', { team: this.userSide, user: true });
      return true;
    }
    if (type === 'clear') {
      if (userOwns) {
        if (this.kickoffPassRequired) { this.emitToast('ANSTOSS: PASSE ZUERST', true); return false; }
        this.userClearance(p); return true;
      }
      if (!this.kickoffPassRequired) { this.userTackle(p); return true; }
      return false;
    }
    if (type === 'skill') {
      if (!userOwns) return false;
      if (this.kickoffPassRequired) { this.emitToast('ANSTOSS: PASSE ZUERST', true); return false; }
      return this.userSkill(p);
    }
    if (!userOwns) {
      if (type === 'pass' || type === 'through' || type === 'cross' || type === 'shoot') {
        if (b.owner?.team === this.userSide) { this.emitToast('TORWART HAT DEN BALL'); return false; }
        if (type === 'pass') return this.switchPlayer();
        this.emitToast('KEIN BALLBESITZ'); return false;
      }
      return false;
    }
    if (this.kickoffPassRequired && type !== 'pass') { this.emitToast('ANSTOSS: BITTE ZUERST PASSEN', true); return false; }
    if (type === 'pass') return this.userPass(p, 'pass');
    if (type === 'through') return this.userPass(p, 'through');
    if (type === 'cross') return this.userPass(p, 'cross');
    if (type === 'shoot') return this.userShoot(p);
    return false;
  }
  kickBall(p, tx, tz, opts = {}) {
    const b = this.ball; let dx = tx - p.x, dz = tz - p.z, dist = Math.hypot(dx, dz) || 1; const nx = dx / dist, nz = dz / dist;
    let speed = opts.speed || clamp(9 + dist * .42, 11, 30);
    if (opts.loft) speed = opts.speed || clamp(16 + dist * .2, 18, 27);
    b.owner = null; b.x = p.x + nx * .5; b.z = p.z + nz * .5; b.y = R + (opts.loft ? .18 : 0);
    b.vx = nx * speed; b.vz = nz * speed; b.vy = opts.vy || 0;
    if (opts.loft && !opts.isShot) { const t = dist / speed; b.vy = clamp(GRAV * t * .5, 3.4, 11.5); }
    b.lastTouch = p; b.lastTouchTeam = p.team; b.passTarget = opts.target || null; b.passTeam = p.team; b.passKind = opts.passKind || (opts.target ? 'pass' : 'clear');
    b.isShot = !!opts.isShot; b.shotBy = opts.isShot ? p : null; b.pickupLock = .12; b.inNet = false; b.netState = false;
    this.kickSeq = (this.kickSeq || 0) + 1; b.kickSeq = this.kickSeq;
    if (opts.isShot) { this.shotSeq = (this.shotSeq || 0) + 1; b.shotSeq = this.shotSeq; } else b.shotSeq = 0;
    p.pickupCooldown = .62; p.holdTimer = 0; p.actionLock = opts.kind === 'kick' ? .36 : .28; p.facing = Math.atan2(nx, nz);
    p.model.play(opts.kind || 'pass', 1);
    if (opts.target) {
      // The receiver is AI-guided until the ball arrives; selection only switches on control.
      p.controlGrace = 0;
      this.passMarker.visible = true; this.passMarker.position.set(tx, 0, tz);
    } else this.passMarker.visible = false;
    if (opts.onKick) opts.onKick();
    return { speed, nx, nz, dist };
  }
  laneInfo(fromX, fromZ, toX, toZ, team) {
    const dx = toX - fromX, dz = toZ - fromZ, dist = Math.hypot(dx, dz) || 1;
    let lane = 99, open = 99, closest = null;
    for (const o of this.players) {
      if (o.team === team || o.isGK) continue;
      // distance from opponent to the projected pass corridor
      const t = clamp(((o.x - fromX) * dx + (o.z - fromZ) * dz) / (dist * dist), 0, 1);
      const px = fromX + dx * t, pz = fromZ + dz * t;
      const ld = Math.hypot(o.x - px, o.z - pz);
      if (ld < lane) { lane = ld; closest = o; }
    }
    for (const o of this.players) {
      if (o.team === team || o.isGK) continue;
      const od = Math.hypot(o.x - toX, o.z - toZ); if (od < open) open = od;
    }
    return { lane, open, closest, dist };
  }
  userPass(p, mode = 'pass') {
    const b = this.ball; if (b.owner !== p) return false;
    const aimLen = Math.hypot(this.input.x, this.input.z);
    // Joystick direction has priority; without input the current facing carries the pass.
    const aimX = aimLen > .25 ? this.input.x / aimLen : Math.sin(p.facing);
    const aimZ = aimLen > .25 ? this.input.z / aimLen : Math.cos(p.facing);
    const dir = this.dir[p.team];
    const mates = this.players.filter(q => q.team === p.team && !q.isGK && q !== p); if (!mates.length) return false;
    let target, tx, tz, loft = mode === 'cross', speed, kind = 'pass';
    const kickShort = this.kickoffPassRequired && aimLen <= .25;
    if (mode === 'cross') {
      const boxX = clamp(dir * (FIELD.halfX - 9.2), -FIELD.halfX + 3, FIELD.halfX - 3);
      const pool = mates.filter(q => q.role === 'FW' || q.role === 'MF'); const cands = pool.length ? pool : mates;
      target = cands.slice().sort((a, c) => Math.hypot(c.x - boxX, c.z * .2) - Math.hypot(a.x - boxX, a.z * .2) + (c.role === 'FW' ? 2 : 0) - (a.role === 'FW' ? 2 : 0))[0];
      tx = boxX; tz = clamp(target.z * .32 + aimZ * 2.2, -5.2, 5.2); loft = true; kind = 'cross';
      speed = clamp(17 + Math.hypot(tx - p.x, tz - p.z) * .18, 19, 27);
    } else {
      const scored = mates.map(q => {
        const dx = q.x - p.x, dz = q.z - p.z, dist = Math.hypot(dx, dz) || 1;
        const align = (dx * aimX + dz * aimZ) / dist;
        const forward = (q.x - p.x) * dir;
        const lead = mode === 'through' ? dir * 6.8 : 0;
        const tx0 = q.x + lead + q.vx * .18, tz0 = q.z + q.vz * .18;
        const lane = this.laneInfo(p.x, p.z, tx0, tz0, p.team);
        if (kickShort) return { q, score: -dist, dist, align, lane };
        let score;
        if (mode === 'through') {
          // Through balls favour runners ahead with a clean lane into space.
          score = align * 1.8 + forward * .085 + (q.role === 'FW' ? .55 : q.role === 'MF' ? .26 : 0) + lane.open * .10 + lane.lane * .12 - Math.abs(dz - p.z) * .008 - dist * .006;
          if (forward < 1) score -= .75;
        } else {
          // Short passes strongly respect the joystick/facing cone and favour the nearest
          // open mate in that cone, so pointing at a teammate reliably finds him.
          score = align * 3.0 - dist * .038 + lane.open * .11 + (q.role === 'MF' ? .07 : q.role === 'FW' ? .05 : 0);
          if (align < .15) score -= 2.2; else if (align < .45) score -= .8;
          if (dist > 28) score -= (dist - 28) * .05;
          if (dist < 4) score -= (4 - dist) * .12;
        }
        if (lane.lane < 2.0) score -= (2.0 - lane.lane) * (mode === 'through' ? .45 : .8);
        if (lane.open < 2.2) score -= (2.2 - lane.open) * .5;
        return { q, score, dist, align, lane };
      }).sort((a, c) => c.score - a.score);
      const best = scored[0]; target = best.q;
      // Small, skill-based error (never sends the pass to a random direction).
      const err = ((99 - p.data.stats.passing) / 100) * (0.22 + Math.min(.45, best.dist * .008)) * (mode === 'through' ? 1.35 : 1);
      const leadTime = clamp(best.dist / 22, 0, .46);
      tx = target.x + target.vx * leadTime; tz = target.z + target.vz * leadTime;
      if (mode === 'through') {
        tx += dir * 6.4; tz += (target.vz || 0) * .18;
        tx = clamp(tx, -FIELD.halfX + 2, FIELD.halfX - 2); tz = clamp(tz, -FIELD.halfZ + 2, FIELD.halfZ - 2);
        kind = 'through';
      }
      const dist = Math.hypot(tx - p.x, tz - p.z);
      const perpX = -((tz - p.z) / (dist || 1)), perpZ = (tx - p.x) / (dist || 1);
      const off = (Math.random() - .5) * 2 * err;
      tx += perpX * off; tz += perpZ * off;
      // Precise weighted ground pass: speed chosen so the ball arrives in the receiver's stride.
      speed = clamp(10.5 + dist * .42 + p.data.stats.passing * .022, 12, mode === 'through' ? 25.5 : 24);
      if (mode === 'through') speed = Math.max(speed, 16.5);
    }
    if (this.kickoffPassRequired) loft = true;
    const dist = Math.hypot(tx - p.x, tz - p.z);
    this.kickBall(p, tx, tz, { target, speed, loft, kind, passKind: mode, vy: mode === 'cross' ? undefined : 0 });
    if (this.kickoffPassRequired) this.kickoffPassRequired = false;
    // IMPORTANT: selection stays on the passer while the ball travels. The receiver collects it
    // with AI help (or joystick control); selection switches only when the receiver controls the ball.
    this.selected = p;
    this.emitToast(mode === 'through' ? 'STEILPASS' : mode === 'cross' ? 'FLANKE' : 'PASS');
    this.emitHud(true); return true;
  }
  userShoot(p) {
    const dir = this.dir[p.team], goalX = dir * FIELD.halfX;
    const aimLen = Math.hypot(this.input.x, this.input.z);
    // Right stick pushes the shot to the right side of the goal, left to the left.
    let aimZ = clamp(-p.z * .22 + (aimLen > .2 ? this.input.z * 2.9 : 0), -3.4, 3.4);
    if (Math.abs(aimZ) < .55) aimZ += (this.aimZ || 0) * 1.25 + (Math.abs(p.z) > .5 ? -Math.sign(p.z) * .25 : 0);
    aimZ = clamp(aimZ, -3.5, 3.5);
    const distToGoal = Math.hypot(goalX - p.x, aimZ - p.z), skill = clamp((p.data.stats.shooting - 50) / 50, 0, 1);
    const err = (1 - skill * .5) * (1.15 + distToGoal * .04);
    aimZ = clamp(aimZ + (Math.random() - .5) * 2 * err * .72, -4.6, 4.6);
    const power = clamp(23 + p.data.stats.shooting * .11 + Math.min(6, distToGoal * .075), 24, 36);
    // Aimed low or high depending on distance; close shots stay crisp and low.
    const highShot = this.input.z > .55 || distToGoal > 25;
    const vy = clamp(highShot ? 2.6 + Math.min(3.0, distToGoal * .035) : .65 + Math.min(1.3, distToGoal * .018), .55, 5.4);
    this.kickBall(p, goalX + dir * .9, aimZ, { speed: power, vy, isShot: true, kind: 'kick' });
    this.exciteBoost = Math.max(this.exciteBoost, .45); this.shake = Math.max(this.shake, .12);
    this.emitToast('SCHUSS'); this.emit('shot', { team: p.team, user: true }); this.emitHud(true); return true;
  }
  userClearance(p) {
    const dir = this.dir[p.team];
    let tx = clamp(p.x + dir * 34, -FIELD.halfX + 4, FIELD.halfX - 4);
    let tz = clamp(p.z * .35 + this.aimZ * 26 + (Math.random() - .5) * 8, -FIELD.halfZ + 3, FIELD.halfZ - 3);
    // Clear toward the opponent half / touchline, never toward own goal.
    if ((tx - p.x) * dir < 14) tx = p.x + dir * 24;
    this.kickBall(p, tx, tz, { speed: 25 + Math.random() * 4, loft: true, kind: 'clear', passKind: 'clear' });
    this.emitToast('GEKLÄRT'); this.emit('shot', { team: p.team, user: true }); this.emitHud(true); return true;
  }
  userSkill(p) {
    if (p.skillCooldown > 0 || this.ball.owner !== p) return false;
    p.skillCooldown = .72;
    const ix = this.input.x, iz = this.input.z, mag = Math.hypot(ix, iz);
    const fx = Math.sin(p.facing), fz = Math.cos(p.facing);
    // Diagonal body feint / knock-on into space; keeps ball glued and preserves control.
    const side = (p.idx % 2 === 0 ? 1 : -1);
    let dx = mag > .25 ? ix : fx + (-fz) * side * .75, dz = mag > .25 ? iz : fz + (fx) * side * .75;
    const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
    p.vx = dx * Math.max(7.6, this.computeSpeed(p, 1, true) * .92); p.vz = dz * Math.max(7.6, this.computeSpeed(p, 1, true) * .92);
    p.facing = Math.atan2(dx, dz);
    p.controlGrace = .3; p.slideTimer = 0; p.touchTimer = .16;
    p.model.play('skill', side);
    this.emitToast('TRICK'); this.exciteBoost = Math.max(this.exciteBoost, .15);
    return true;
  }
  userTackle(p) {
    if (p.tackleCooldown > 0 || p.slideTimer > 0) return;
    if (this.ball.owner === p) { this.emitToast('BALL AM FUSS'); return; }
    p.tackleCooldown = .9; p.slideTimer = .52; p.slideWon = false;
    const len = Math.hypot(p.vx, p.vz);
    if (len > .5) { p.slideDirX = p.vx / len; p.slideDirZ = p.vz / len; }
    else { p.slideDirX = Math.sin(p.facing); p.slideDirZ = Math.cos(p.facing); }
    p.facing = Math.atan2(p.slideDirX, p.slideDirZ); p.actionLock = .64; p.model.play('slide', 1);
    this.emit('tackle', { team: p.team, user: true });
  }
  autoSelectForBall(x, z, allowKeep = true) {
    if (!allowKeep) { const n = this.nearestUserOutfielder(x, z); if (n) this.selected = n; return; }
    const sel = this.selected;
    const nearest = this.nearestUserOutfielder(x, z);
    if (!sel || sel.team !== this.userSide || sel.isGK) { if (nearest) this.selected = nearest; return; }
    const ds = Math.hypot(sel.x - x, sel.z - z), dn = nearest ? Math.hypot(nearest.x - x, nearest.z - z) : 999;
    // Avoid jarring auto-switches: only switch when the active player is clearly out of the play.
    if (nearest && ds > dn + 7 && ds > 13) this.selected = nearest;
  }
  giveBall(player) {
    if (!player) return;
    const b = this.ball; b.owner = player; b.lastTouch = player; b.lastTouchTeam = player.team; b.vx = 0; b.vy = 0; b.vz = 0; b.passTarget = null; b.isShot = false; b.inNet = false; b.netState = false; b.pickupLock = .12; b.shotBy = null;
    this.passMarker.visible = false;
    player.pickupCooldown = Math.max(player.pickupCooldown, .32); player.holdTimer = 0; player.aiDecision = .22 + Math.random() * .25; player.controlGrace = .12;
    if (player.isGK) {
      player.holdTimer = 1.15; player.gkDiving = false; player.gkDiveActive = false; player.gkReaction = 0; player.gkDiveTimer = 0; player.gkDiveCooldown = 0; player.gkShotSeen = null;
      if (player.model.action === 'dive' || player.model.action === 'diveHigh' || player.model.action === 'diveLow' || player.model.action === 'catch') player.model.clearAction();
    }
    if (this.aiSetPiece && this.aiSetPiece.player !== player) this.aiSetPiece = null;
    if (player.team === this.userSide && !player.isGK) {
      this.selected = player;
      // On a pass reception, keep the receiver's own momentum/facing rather than snapping to the joystick.
      if (player.controlGrace > 0 && Math.hypot(this.input.x, this.input.z) < .08) player.model && null;
    } else if (player.team === this.userSide && player.isGK) {
      this.autoSelectForBall(player.x, player.z);
    } else {
      this.autoSelectForBall(player.x, player.z);
    }
    this.emitHud(true);
  }
  stealBall(defender, victim) {
    if (!defender || !victim) return;
    const b = this.ball;
    victim.pickupCooldown = .8; defender.pickupCooldown = .3; b.pickupLock = .1; b.owner = defender; b.lastTouch = defender; b.lastTouchTeam = defender.team; b.passTarget = null; b.isShot = false; b.vx = 0; b.vz = 0; b.vy = 0; b.shotBy = null; defender.holdTimer = 0; defender.aiDecision = .28 + Math.random() * .25; defender.controlGrace = .1;
    this.passMarker.visible = false;
    this.aiSetPiece = null; this.kickoffPassRequired = false;
    if (defender.team === this.userSide && !defender.isGK) this.selected = defender;
    else if (defender.isGK) { defender.holdTimer = 1.1; this.autoSelectForBall(defender.x, defender.z); }
    else this.autoSelectForBall(defender.x, defender.z);
    this.emitToast(defender.team === this.userSide ? 'BALL EROBERT' : 'GEGNER EROBERT'); this.emit('tackle', { team: defender.team, user: defender.team === this.userSide }); this.emitHud(true);
  }
  aiKickoffPass(owner) {
    if (!owner) return;
    const mates = this.players.filter(q => q.team === owner.team && !q.isGK && q !== owner && Math.hypot(q.x - owner.x, q.z - owner.z) < 30);
    const opps = this.players.filter(q => q.team !== owner.team && !q.isGK);
    const scored = mates.map(q => {
      const d = Math.hypot(q.x - owner.x, q.z - owner.z);
      let open = 14; for (const o of opps) { const od = Math.hypot(o.x - q.x, o.z - q.z); if (od < open) open = od; }
      return { q, score: open * .8 - Math.abs(d - 12) * .08 };
    }).sort((a, b) => b.score - a.score);
    const target = scored[0]?.q || this.players.find(q => q.team === owner.team && !q.isGK && q !== owner);
    if (!target) return;
    const dist = Math.hypot(target.x - owner.x, target.z - owner.z);
    this.kickBall(owner, target.x, target.z, { target, speed: clamp(11 + dist * .32, 13, 20), loft: true, kind: 'pass' });
    this.kickoffPassRequired = false;
  }
  awardRestart(team, x, z, label, { keeper = false } = {}) {
    if (this.state !== 'live') return;
    x = clamp(x, -FIELD.halfX + .5, FIELD.halfX - .5); z = clamp(z, -FIELD.halfZ + .45, FIELD.halfZ - .45);
    const b = this.ball; b.vx = b.vy = b.vz = 0; b.inNet = false; b.netState = false; b.owner = null; b.passTarget = null; b.isShot = false; b.pickupLock = .55;
    const teamPlayers = this.players.filter(p => p.team === team);
    let taker;
    if (keeper) taker = teamPlayers.filter(p => p.isGK).sort((a, c) => Math.hypot(a.x - x, a.z - z) - Math.hypot(c.x - x, c.z - z))[0];
    else taker = teamPlayers.filter(p => !p.isGK).sort((a, c) => Math.hypot(a.x - x, a.z - z) - Math.hypot(c.x - x, c.z - z))[0];
    if (!taker) taker = teamPlayers[0]; if (!taker) return;
    taker.x = x; taker.z = z; taker.vx = taker.vz = 0; taker.slideTimer = 0; taker.celebrateTimer = 0; taker.model.clearAction(); taker.holdTimer = keeper ? .5 : 0;
    taker.pickupCooldown = 0; taker.facing = this.dir[team] > 0 ? Math.PI / 2 : -Math.PI / 2; taker.model.group.position.set(x, 0, z); taker.model.group.rotation.y = taker.facing;
    Object.assign(b, { x, y: R, z, owner: taker, lastTouch: taker, lastTouchTeam: team, passTarget: null, passTeam: team, vx: 0, vy: 0, vz: 0, pickupLock: .35, isShot: false, shotBy: null });
    this.passMarker.visible = false;
    if (taker.isGK) { taker.gkDiving = false; taker.gkDiveActive = false; taker.gkReaction = 0; taker.gkDiveTimer = 0; taker.gkDiveCooldown = 0; taker.model.clearAction(); }
    this.selected = (team === this.userSide && !taker.isGK) ? taker : this.nearestUserOutfielder(x, z);
    this.restartLock = .55; this.aiSetPiece = null;
    if (team !== this.userSide && !taker.isGK) this.aiSetPiece = { player: taker, timer: .7, type: label === 'ECKBALL' ? 'cross' : 'pass' };
    this.emitToast(label); this.emitHud(true);
  }
  /* ------------------------------------------------------------------ */
  /* Match flow                                                          */
  /* ------------------------------------------------------------------ */
  beginLiveFromKickoff() {
    this.state = 'live';
    const taker = this.kickoffTaker, team = this.kickoffTeam;
    this.restartLock = 0;
    if (taker && team === this.userSide) {
      this.kickoffPassRequired = true; this.selected = taker; this.aiSetPiece = null;
      this.emitToast('ANSTOSS: DU HAST DEN BALL – PASSE ZU EINEM MITSPIELER', true);
    } else {
      this.kickoffPassRequired = false;
      this.aiSetPiece = taker ? { player: taker, timer: .72, type: 'kickoff' } : null;
      const teamName = team === this.userSide ? 'DEIN TEAM' : ((team === 0 ? this.home?.name : this.away?.name) || 'GEGNER');
      this.emitToast('ANSTOSS: ' + teamName + ' HAT DEN BALL', true);
    }
    this.emit('state', { state: 'live' });
    this.emitHud(true);
  }
  scoreGoal(team) {
    const b = this.ball, dir = this.dir[team];
    const ownGoal = !!(b.lastTouch && b.lastTouchTeam !== team);
    let scorer = (b.lastTouch && b.lastTouch.team === team) ? b.lastTouch : null;
    if (!scorer) scorer = this.players.filter(p => p.team === team && !p.isGK).sort((a, c) => Math.hypot(dir * FIELD.halfX - c.x, c.z) - Math.hypot(dir * FIELD.halfX - a.x, a.z))[0] || null;
    this.score[team]++;
    this.state = 'goal'; this.goalTimer = 3.2; this.nextKickoffTeam = 1 - team;
    this.goalCelebration = team === 0 ? [1.18, .2] : [.2, 1.18];
    this.minute = Math.min(90, Math.floor(this.elapsed / this.matchDuration * 90));
    this.stadium.setScore(this.score, this.minute);
    for (const p of this.players) {
      p.vx = 0; p.vz = 0; p.speed = 0; p.slideTimer = 0; p.actionLock = 0; p.holdTimer = 0; p.gkDiving = false; p.gkDiveActive = false; p.model.clearAction();
      if (p.team === team) { p.celebrateTimer = 3.1; p.model.play('celebrate', 1); }
      else { p.celebrateTimer = 0; p.model.play('dejected', 1); }
    }
    this.kickoffPassRequired = false; this.aiSetPiece = null; this.exciteBoost = .4; this.shake = .6; this.ring.visible = false; this.passMarker.visible = false;
    this.emit('goal', {
      team, ownGoal, scorer: ownGoal ? null : (scorer ? { name: scorer.data.name, number: scorer.data.number } : null),
      ownScorer: ownGoal && b.lastTouch ? { name: b.lastTouch.data.name, number: b.lastTouch.data.number } : null,
      score: [...this.score], minute: this.minute, userSide: this.userSide, half: this.half
    });
    this.emitHud(true);
  }
  beginHalftime() {
    this.state = 'halftime'; this.halftimeTimer = 2.6; this.minute = 45;
    this.kickoffPassRequired = false; this.aiSetPiece = null; this.goalCelebration = null; this.ring.visible = false; this.passMarker.visible = false;
    Object.assign(this.ball, { x: 0, y: R, z: 0, vx: 0, vy: 0, vz: 0, owner: null, passTarget: null, isShot: false, inNet: false, netState: false });
    this.ballMesh.position.set(0, R, 0);
    for (const p of this.players) {
      p.vx = 0; p.vz = 0; p.speed = 0; p.slideTimer = 0; p.celebrateTimer = 0; p.pickupCooldown = 0; p.model.clearAction();
      p.facing = this.dir[p.team] > 0 ? Math.PI / 2 : -Math.PI / 2;
    }
    this.emit('halftime', { score: [...this.score], userSide: this.userSide });
    this.emitToast('HALBZEIT', true);
    this.emitHud(true);
  }
  beginFulltime() {
    this.state = 'fulltime'; this.minute = 90;
    this.kickoffPassRequired = false; this.aiSetPiece = null; this.goalCelebration = null; this.ring.visible = false; this.passMarker.visible = false;
    Object.assign(this.ball, { owner: null, vx: 0, vy: 0, vz: 0, passTarget: null, isShot: false });
    for (const p of this.players) { p.vx = 0; p.vz = 0; p.speed = 0; p.slideTimer = 0; p.celebrateTimer = 0; p.model.clearAction(); }
    this.stadium.setScore(this.score, 90);
    const total = this.possessionTime[0] + this.possessionTime[1];
    const possession = total > 0 ? Math.round(this.possessionTime[this.userSide] / total * 100) : 50;
    const result = this.score[this.userSide] > this.score[1 - this.userSide] ? 'win' : this.score[this.userSide] < this.score[1 - this.userSide] ? 'loss' : 'draw';
    this.emit('fulltime', { score: [...this.score], userSide: this.userSide, possession, result, homeName: this.home?.name || '', awayName: this.away?.name || '' });
    this.emitToast('ABPFIFF', true);
    this.emitHud(true);
  }
  /* ------------------------------------------------------------------ */
  /* Ball physics and pickups                                            */
  /* ------------------------------------------------------------------ */
  postCollisions(b) {
    if (b.inNet) return;
    for (const side of [-1, 1]) {
      const gx = side * FIELD.halfX;
      if (Math.abs(b.x - gx) > 3.4) continue;
      if (Math.abs(b.z) < FIELD.goalHalf + .2 && Math.abs(b.y - FIELD.goalHeight) < R + .085 && Math.abs(b.x - gx) < R + .1) {
        if (b.vy > 0) b.vy = -Math.abs(b.vy) * .55; else b.y = FIELD.goalHeight - (R + .085);
        b.vx *= .82;
      }
      for (const pz of [-FIELD.goalHalf, FIELD.goalHalf]) {
        const dx = b.x - gx, dz = b.z - pz, dist = Math.hypot(dx, dz), rad = R + .115;
        if (dist < rad && b.y < FIELD.goalHeight) {
          const nx = dx / (dist || 1), nz = dz / (dist || 1);
          b.x = gx + nx * rad; b.z = pz + nz * rad;
          const vn = b.vx * nx + b.vz * nz;
          if (vn < 0) { b.vx -= 1.58 * vn * nx; b.vz -= 1.58 * vn * nz; }
          b.vx *= .9; b.vz *= .9;
        }
      }
    }
  }
  keeperSkill(gk) {
    const base = clamp((gk.data.stats.goalkeeping || 70) / 99, .45, 1);
    return clamp(base * this.ai.keeper, .35, 1.28);
  }
  handleKeeperSave(prevX, prevY, prevZ, dt) {
    const b = this.ball; if (b.owner || b.inNet || this.state !== 'live') return false;
    const speed = Math.hypot(b.vx, b.vz);
    if (speed < 7) return false;
    for (const gk of this.players) {
      if (!gk.isGK) continue;
      const dir = this.dir[gk.team];
      // Only consider balls arriving at this goalkeeper's goal.
      if (b.vx * dir > -1) continue;
      // The keeper saves the ball at his own line of position (he may be off his line
      // closing down a 1v1), not magically at the goal line while stranded upfield.
      const planeX = gk.x;
      if (Math.abs(b.x - planeX) > 7) continue;
      const segX = b.x - prevX; if (Math.abs(segX) < 1e-5) continue;
      let t = (planeX - prevX) / segX;
      if (t < -0.35 || t > 1.25) continue;
      t = clamp(t, 0, 1.15);
      const ix = prevX + segX * t, iz = prevZ + (b.z - prevZ) * t, iy = Math.max(.1, prevY + (b.y - prevY) * t - .5 * GRAV * Math.max(0, t * dt) * Math.max(0, t * dt));
      // If the ball is right at the keeper's plane, test its actual current position.
      const nearX = Math.abs(b.x - planeX) < 1.35;
      const zCheck = nearX ? b.z : iz, yCheck = nearX ? b.y : iy;
      const skill = this.keeperSkill(gk);
      const diving = gk.gkDiving && gk.gkDiveActive;
      const recovering = !diving && gk.gkDiveCooldown > 0;
      const prog = diving ? clamp(gk.gkDiveTimer / Math.max(.05, gk.gkDiveDuration), 0, 1) : (recovering ? 1 : 0);
      const extension = diving ? Math.sin(Math.min(1, prog * 1.15) * Math.PI) * (1.05 + skill * .72) : (recovering ? .26 + skill * .18 : 0);
      const reachZ = .66 + skill * .36 + extension;
      const dz = Math.abs(zCheck - gk.z);
      const high = yCheck > 1.35;
      const reachY = high ? (diving && gk.gkDiveHigh ? 2.65 : (diving ? 2.05 : 1.72 + skill * .18)) : 2.35;
      if (dz > reachZ || yCheck > reachY || yCheck < -.05) continue;
      // Keeper can also cover near-post shots with his legs/body even before full extension.
      const central = dz < .52 + skill * .16;
      const saveChance = clamp(.58 + skill * .33 - speed * .008 - Math.max(0, dz - reachZ * .55) * .08 + (central ? .18 : 0) - (recovering ? .06 : 0), .24, .95);
      // One roll per strike: a keeper either gets a hand to it or is beaten —
      // never re-rolls the save on every frame while the ball crosses the box.
      const rollKey = b.kickSeq || 0;
      if (gk.gkSaveRollKey !== rollKey) { gk.gkSaveRollKey = rollKey; gk.gkSaveRollOk = Math.random() <= saveChance; }
      if (!gk.gkSaveRollOk) {
        gk.gkDiveCooldown = Math.max(gk.gkDiveCooldown, .35); // beaten by a well-placed strike
        continue;
      }
      gk.gkDiveCooldown = .8; gk.gkSavedShot = b.shotBy || b.lastTouch;
      const catchBall = (speed < 18 && dz < reachZ * .62 && Math.random() < .45 + skill * .35) || (speed < 12 && central);
      this.emit('save', { team: gk.team, user: gk.team === this.userSide, catch: catchBall });
      this.exciteBoost = Math.max(this.exciteBoost, .35);
      if (catchBall) {
        gk.gkDiving = false; gk.gkDiveActive = false; gk.gkReaction = 0;
        this.giveBall(gk);
        gk.model.play('catch', 1);
        this.emitToast(gk.team === this.userSide ? 'DEIN TORWART HÄLT!' : 'TORWART HÄLT');
      } else {
        // Parry away from the goal line into a safe zone.
        const sideZ = Math.sign(zCheck - gk.z) || (Math.random() < .5 ? -1 : 1);
        b.x = planeX + dir * .38; b.z = clamp(zCheck + sideZ * .25, -FIELD.goalHalf - .4, FIELD.goalHalf + .4); b.y = clamp(yCheck, R, FIELD.goalHeight - .15);
        b.vx = dir * clamp(6.5 + Math.random() * 4, 6, 11); b.vz = sideZ * (4.5 + Math.random() * 4.5); b.vy = 2.2 + Math.random() * 2.6;
        b.lastTouch = gk; b.lastTouchTeam = gk.team; b.passTarget = null; b.isShot = false; b.passTeam = gk.team; b.pickupLock = .18; b.shotBy = null;
        gk.pickupCooldown = .32;
        this.emitToast(gk.team === this.userSide ? 'GLANZPARADE!' : 'TORWART PARIERT');
      }
      return true;
    }
    return false;
  }
  stepBall(dt) {
    const b = this.ball, owner = b.owner;
    b.pickupLock = Math.max(0, b.pickupLock - dt);
    if (owner) {
      const f = owner.facing, off = owner.slideTimer > 0 ? .3 : .5;
      b.x = owner.x + Math.sin(f) * off; b.z = owner.z + Math.cos(f) * off; b.y = R; b.vx = 0; b.vy = 0; b.vz = 0;
      this.ballMesh.position.set(b.x, b.y, b.z);
      const sp = owner.speed || 0;
      if (sp > .4) {
        this._axis.set(owner.vz, 0, -owner.vx);
        if (this._axis.lengthSq() > 1e-5) { this._axis.normalize(); this.ballMesh.rotateOnWorldAxis(this._axis, sp * dt / R); }
      }
      return;
    }
    const prevX = b.x, prevY = b.y, prevZ = b.z;
    b.vy -= GRAV * dt;
    b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt;
    if (b.y < R) {
      b.y = R;
      if (b.vy < -1.1) { b.vy = -b.vy * .46; b.vx *= .93; b.vz *= .93; } else b.vy = 0;
    }
    if (b.y <= R + .02) { const d = Math.pow(.984, dt * 60); b.vx *= d; b.vz *= d; }
    else { const d = Math.pow(.9975, dt * 60); b.vx *= d; b.vz *= d; }
    if (Math.abs(b.vx) < .035) b.vx = 0;
    if (Math.abs(b.vz) < .035) b.vz = 0;
    this.postCollisions(b);
    if (this.handleKeeperSave(prevX, prevY, prevZ, dt)) { this.ballMesh.position.set(b.x, b.y, b.z); return; }
    if (this.state === 'live' && !b.inNet) {
      const side = Math.sign(b.x) || 1;
      if (Math.abs(b.x) > FIELD.halfX + .12 && Math.abs(b.z) < FIELD.goalHalf - .08 && b.y < FIELD.goalHeight - .06) {
        b.inNet = true;
        const scoring = this.dir[0] === side ? 0 : 1;
        this.scoreGoal(scoring);
      }
    }
    if (b.inNet) {
      const side = Math.sign(b.x) || 1, back = FIELD.halfX + FIELD.goalDepth - R * .7;
      if (Math.abs(b.x) > back) { b.x = side * back; b.vx *= -.22; b.vy *= .5; b.vz *= .5; }
      if (b.y > FIELD.goalHeight - R * .6) { b.y = FIELD.goalHeight - R * .6; if (b.vy > 0) b.vy *= -.18; }
      const zd = FIELD.goalHalf - R * .55;
      if (Math.abs(b.z) > zd) { b.z = Math.sign(b.z) * zd; b.vz *= -.35; }
    }
    if (this.state === 'live' && !b.inNet) {
      if (Math.abs(b.z) > FIELD.halfZ + R) {
        const team = 1 - (b.lastTouchTeam ?? 0);
        this.awardRestart(team, clamp(b.x, -FIELD.halfX + 2, FIELD.halfX - 2), Math.sign(b.z || 1) * (FIELD.halfZ - .35), 'EINWURF');
        this.ballMesh.position.set(b.x, b.y, b.z);
        return;
      }
      if (Math.abs(b.x) > FIELD.halfX + R) {
        const side = Math.sign(b.x) || 1;
        const defending = this.dir[0] === side ? 1 : 0, lt = b.lastTouchTeam ?? defending, attacking = 1 - defending;
        if (lt === defending) this.awardRestart(attacking, side * (FIELD.halfX - .45), (b.z >= 0 ? 1 : -1) * (FIELD.halfZ - .45), 'ECKBALL');
        else this.awardRestart(defending, side * (FIELD.halfX - 5.5), 0, 'ABSTOSS', { keeper: true });
        this.ballMesh.position.set(b.x, b.y, b.z);
        return;
      }
    }
    this.ballMesh.position.set(b.x, b.y, b.z);
    const hs = Math.hypot(b.vx, b.vz);
    if (hs > .08) {
      this._axis.set(b.vz, 0, -b.vx);
      if (this._axis.lengthSq() > 1e-5) { this._axis.normalize(); this.ballMesh.rotateOnWorldAxis(this._axis, hs * dt / R); }
    }
  }
  performHeader(p, b) {
    const dir = this.dir[p.team], attack = p.team === (b.passTeam ?? p.team);
    const goalX = dir * FIELD.halfX;
    const power = 15 + (p.data.stats.physical || 70) * .07;
    let tx, tz, vy;
    if (p.team === this.userSide || p.team !== b.lastTouchTeam) {
      if ((goalX - p.x) * dir < 34 && Math.abs(p.z) < 22) {
        tx = goalX + dir * .8; tz = clamp(p.z * .35 + (Math.random() - .5) * 4.2, -3.6, 3.6);
        vy = 1.2 + Math.random() * 1.2;
      } else { tx = p.x + dir * 28; tz = clamp(p.z + (Math.random() - .5) * 18, -FIELD.halfZ + 3, FIELD.halfZ - 3); vy = 3.4; }
    } else { tx = p.x + dir * 26; tz = clamp(p.z + (Math.random() - .5) * 16, -FIELD.halfZ + 3, FIELD.halfZ - 3); vy = 2.8; }
    const dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz) || 1;
    b.owner = null; b.x = p.x + dx / d * .45; b.z = p.z + dz / d * .45; b.y = Math.max(R, Math.min(b.y, 2.25));
    b.vx = dx / d * power; b.vz = dz / d * power; b.vy = vy;
    b.lastTouch = p; b.lastTouchTeam = p.team; b.passTeam = p.team; b.passTarget = null; b.isShot = false; b.pickupLock = .22; b.inNet = false; b.netState = false;
    p.pickupCooldown = .5; p.actionLock = .32; p.facing = Math.atan2(dx, dz); p.model.play('header', 1);
    this.passMarker.visible = false;
    this.emitToast('KOPFBALL');
  }
  checkPickups() {
    const b = this.ball;
    if (b.owner || this.state !== 'live' || b.pickupLock > 0) return;
    const speed = Math.hypot(b.vx, b.vz);
    let best = null, bestD = Infinity;
    for (const p of this.players) {
      if (p.pickupCooldown > 0 || p.celebrateTimer > 0) continue;
      const dist = Math.hypot(b.x - p.x, b.z - p.z);
      if (p.isGK) {
        if (b.isShot && speed > 13) continue; // fast shots are resolved by the swept save model
        const reach = p.gkDiving ? 1.85 : 1.25;
        if (dist < reach && b.y < 2.35 && speed < 23 && dist < bestD) { best = p; bestD = dist; }
        continue;
      }
      const isTarget = !!(b.passTarget && b.passTarget === p && b.passTeam === p.team);
      // Air-ball headers/chest controls
      if (b.y > 1.35 && b.y < 2.35 && dist < (isTarget ? 1.1 : .88) && !p.isGK && speed > 3.5) {
        const distToOppGoal = Math.abs(this.dir[p.team] * FIELD.halfX - p.x);
        // Planned pass receivers only head the ball in the final third (crosses); otherwise they control it.
        if (!isTarget || (distToOppGoal < 26 && Math.abs(b.z - p.z) < 1.4)) { this.performHeader(p, b); return; }
      }
      if (b.y > 1.55) continue;
      if (b.isShot && speed > 19) continue;
      if (isTarget) {
        // Optimal interception point slightly ahead of the rolling ball so the receiver collects cleanly.
        if (dist < 1.22 && dist < bestD) { best = p; bestD = dist; }
        continue;
      }
      if (p.team === b.passTeam && b.passTarget && speed > 8) continue;
      if (p.team !== b.passTeam) {
        if (speed > 11) {
          const along = ((b.x - p.x) * b.vx + (b.z - p.z) * b.vz) / (speed || 1);
          if (along < -.35) continue;
        }
        // Defenders need to be genuinely in the lane; they no longer vacuum up passes from afar.
        const laneCut = this.laneInfo(p.x, p.z, b.x, b.z, p.team);
        if (speed > 8 && laneCut.lane > 1.0) continue;
      }
      const reach = p.slideTimer > 0 ? 1.02 : isTarget ? 1.22 : (p.team === b.passTeam ? .92 : (speed > 10 ? .42 : .72));
      if (dist < reach && dist < bestD) { best = p; bestD = dist; }
    }
    if (best) {
      const wasGK = best.isGK;
      const wasTarget = b.passTarget === best;
      this.giveBall(best);
      if (wasGK) {
        best.keeperReady = true;
        this.emitToast(best.team === this.userSide ? 'DEIN TORWART HAT DEN BALL' : 'TORWART HÄLT');
        this.emit('save', { team: best.team, user: best.team === this.userSide, catch: true });
      } else if (wasTarget && best.team === this.userSide) {
        this.emitToast('PASS ANGENOMMEN');
      }
      return;
    }
    if (b.isShot && speed > 19 && b.y < 1.9) {
      for (const p of this.players) {
        if (p.isGK || p.pickupCooldown > 0 || p === b.lastTouch) continue;
        // Only a defender directly in the shot lane can block.
        const along = ((b.x - p.x) * b.vx + (b.z - p.z) * b.vz) / (speed || 1);
        if (along < -.2) continue;
        if (Math.hypot(b.x - p.x, b.z - p.z) < .58) {
          p.pickupCooldown = .24; b.lastTouch = p; b.lastTouchTeam = p.team; b.passTeam = p.team; b.passTarget = null; b.isShot = false; b.pickupLock = .12; b.shotBy = null;
          b.vx = b.vx * .28 + (p.x - b.x) * 3.2; b.vz = b.vz * .28 + (p.z - b.z) * 3.2 + (Math.random() - .5) * 3; b.vy = 2.2;
          this.emitToast('GEBLOCKT'); this.emit('block', { team: p.team }); break;
        }
      }
    }
  }
  checkSlideTackles() {
    const b = this.ball; if (!b.owner) return;
    const victim = b.owner;
    for (const p of this.players) {
      if (p.team === victim.team || p.slideTimer <= 0 || p.slideWon) continue;
      const d = Math.hypot(p.x - victim.x, p.z - victim.z);
      if (d < 1.95) {
        p.slideWon = true;
        const chance = clamp(.62 + (p.data.stats.defending - victim.data.stats.dribbling) * .006 + (p.team === this.userSide ? .08 : 0), .35, .9);
        if (Math.random() < chance) this.stealBall(p, victim);
      }
    }
  }
  /* ------------------------------------------------------------------ */
  /* Movement and user control                                           */
  /* ------------------------------------------------------------------ */
  computeSpeed(p, scale = 1, sprint = false) {
    let s;
    if (p.isGK) s = (6.4 + p.data.stats.goalkeeping * .020) * scale;
    else s = (5.9 + p.data.stats.pace * .029) * scale;
    if (sprint && p.stamina > .06) s *= p.isGK ? 1.34 : 1.31;
    return s;
  }
  applySteer(p, dx, dz, maxSpeed, dt, sprinting = false) {
    const mag = Math.hypot(dx, dz), hasInput = mag > .05;
    const desX = dx * maxSpeed, desZ = dz * maxSpeed;
    // With input: crisp response. Without input: keep momentum and heading, only gently decelerate.
    // This prevents the controlled player from snapping or running off in a different direction.
    const k = Math.min(1, dt * (hasInput ? 11.5 : (p.controlGrace > 0 ? 3.8 : 6.8)));
    const impulse = hasInput ? k : Math.min(1, dt * 5.5);
    p.vx += (desX - p.vx) * impulse; p.vz += (desZ - p.vz) * impulse;
    if (!hasInput && Math.hypot(p.vx, p.vz) < .12) { p.vx = 0; p.vz = 0; }
    p.x += p.vx * dt; p.z += p.vz * dt;
    const bx = FIELD.halfX - .35, bz = FIELD.halfZ - .35;
    if (p.x > bx) { p.x = bx; if (p.vx > 0) p.vx = 0; }
    if (p.x < -bx) { p.x = -bx; if (p.vx < 0) p.vx = 0; }
    if (p.z > bz) { p.z = bz; if (p.vz > 0) p.vz = 0; }
    if (p.z < -bz) { p.z = -bz; if (p.vz < 0) p.vz = 0; }
    p.speed = Math.hypot(p.vx, p.vz);
    if (hasInput && p.speed > .55) {
      // Smooth turn: keeps facing stable at high speed instead of flipping instantly.
      const ta = Math.atan2(p.vx, p.vz);
      p.facing += shortAngle(p.facing, ta) * Math.min(1, dt * (p.controlGrace > 0 ? 7.5 : 11));
    }
    if (sprinting && hasInput) p.stamina = Math.max(0, p.stamina - dt * .032);
    else if (!sprinting) p.stamina = Math.min(1, p.stamina + dt * (hasInput ? .018 : .042));
  }
  moveToward(p, tx, tz, scale = 1, sprint = false, dt = .016, arrive = .45) {
    let dx = tx - p.x, dz = tz - p.z; const dist = Math.hypot(dx, dz);
    let mag = 0;
    if (dist > .001) { mag = Math.min(1, dist / arrive); dx = dx / dist * mag; dz = dz / dist * mag; }
    const useSprint = sprint && mag > .5 && p.stamina > .06;
    const sp = this.computeSpeed(p, scale, useSprint);
    this.applySteer(p, dx, dz, sp, dt, useSprint);
  }
  handleSlideMotion(p, dt) {
    if (p.slideTimer <= 0) return false;
    const mul = 6.0 * Math.sqrt(p.slideTimer / .52) + 1.4;
    p.vx = p.slideDirX * mul; p.vz = p.slideDirZ * mul;
    p.x = clamp(p.x + p.vx * dt, -FIELD.halfX + .35, FIELD.halfX - .35);
    p.z = clamp(p.z + p.vz * dt, -FIELD.halfZ + .35, FIELD.halfZ - .35);
    p.speed = mul;
    return true;
  }
  separatePlayers() {
    const arr = this.players, min = .82;
    for (let i = 0; i < arr.length; i++) for (let j = i + 1; j < arr.length; j++) {
      const a = arr[i], c = arr[j];
      if (a.celebrateTimer > 0 || c.celebrateTimer > 0) continue;
      let dx = c.x - a.x, dz = c.z - a.z, d = Math.hypot(dx, dz);
      if (d >= min) continue;
      if (d < .001) { dx = (Math.random() - .5) * .02 + .01; dz = .82; d = Math.hypot(dx, dz); }
      const push = (min - d) * .5; dx /= d; dz /= d;
      a.x = clamp(a.x - dx * push, -FIELD.halfX + .35, FIELD.halfX - .35); a.z = clamp(a.z - dz * push, -FIELD.halfZ + .35, FIELD.halfZ - .35);
      c.x = clamp(c.x + dx * push, -FIELD.halfX + .35, FIELD.halfX - .35); c.z = clamp(c.z + dz * push, -FIELD.halfZ + .35, FIELD.halfZ - .35);
    }
  }
  updateUser(dt) {
    let p = this.selected;
    const b = this.ball;
    if (!p || p.team !== this.userSide || p.isGK) {
      p = this.nearestUserOutfielder(b.x, b.z); this.selected = p; if (!p) return;
    }
    if (p.celebrateTimer > 0) return;
    if (this.handleSlideMotion(p, dt)) return;
    if (p.controlGrace > 0) p.controlGrace = Math.max(0, p.controlGrace - dt);
    const ix = this.input.x, iz = this.input.z, mag = Math.hypot(ix, iz);
    // Auto-press: selected defender closes down the ball carrier for a short window.
    if (p.pressTimer > 0) {
      p.pressTimer = Math.max(0, p.pressTimer - dt);
      if (b.owner && b.owner.team === p.team) p.pressTimer = 0;
    }
    if (p.pressTimer > 0 && mag < .12 && b.owner && b.owner.team !== this.userSide) {
      const d = Math.hypot(b.owner.x - p.x, b.owner.z - p.z);
      if (d < 1.55) {
        if (p.tackleCooldown <= 0) this.aiAttemptSteal(p, b.owner);
        this.applySteer(p, 0, 0, 0, dt, false);
      } else this.moveToward(p, b.owner.x + b.owner.vx * .16, b.owner.z + b.owner.vz * .16, 1.14, true, dt, .08);
      return;
    }
    // Receiving a pass: guide the receiver onto the ball while they are off the stick.
    const receiving = !b.owner && b.passTarget === p && b.passTeam === p.team;
    if (receiving && mag < .15) {
      const tx = b.x + b.vx * .22, tz = b.z + b.vz * .22;
      const d = Math.hypot(tx - p.x, tz - p.z);
      if (d > .35) { this.moveToward(p, tx, tz, 1.04, p.stamina > .15, dt, .08); return; }
    }
    if (this.kickoffPassRequired && p === this.kickoffTaker) {
      // On the kickoff spot the taker stays put until the first pass is played.
      this.applySteer(p, 0, 0, 0, dt, false); return;
    }
    if (this.restartLock > 0) { this.applySteer(p, 0, 0, 0, dt, false); return; }
    if (mag < .08) {
      // No directional input: preserve momentum/heading, never auto-steer elsewhere.
      this.applySteer(p, 0, 0, 0, dt, false); return;
    }
    const wantSprint = this.input.sprint && p.stamina > .06 && mag > .35;
    const scale = b.owner === p ? .94 : .97;
    const sp = this.computeSpeed(p, scale, wantSprint);
    this.applySteer(p, ix, iz, sp, dt, wantSprint);
  }
  /* ------------------------------------------------------------------ */
  /* AI                                                                  */
  /* ------------------------------------------------------------------ */
  aiAttemptSteal(defender, owner) {
    defender.tackleCooldown = .62;
    if (owner.pickupCooldown > .22) return;
    const diff = defender.data.stats.defending - (owner.data.stats.dribbling * .7 + owner.data.stats.physical * .3);
    let chance = clamp(.2 + diff * .005 + this.ai.ai * .07, .1, .58);
    if (defender.team === this.userSide && this.ai.ai < 1) chance += .08;
    if (Math.random() < chance) this.stealBall(defender, owner);
  }
  aiKeeperDistribute(p) {
    const dir = this.dir[p.team]; p.holdTimer = 0;
    const mates = this.players.filter(q => q.team === p.team && !q.isGK && q !== p);
    if (!mates.length) return;
    const opps = this.players.filter(q => q.team !== p.team && !q.isGK);
    const scored = mates.map(q => {
      let open = 16; for (const o of opps) { const d = Math.hypot(o.x - q.x, o.z - q.z); if (d < open) open = d; }
      const forward = (q.x - p.x) * dir, dist = Math.hypot(q.x - p.x, q.z - p.z);
      return { q, score: open * .4 + forward * .05 - Math.abs(dist - 20) * .025 + (q.role === 'DF' ? .2 : 0) };
    }).sort((a, c) => c.score - a.score);
    let best = scored[0]; if (!best) return;
    let dist = Math.hypot(best.q.x - p.x, best.q.z - p.z);
    if (dist > 42) {
      const fw = scored.slice().sort((a, c) => (c.q.role === 'FW' ? 1 : 0) - (a.q.role === 'FW' ? 1 : 0))[0];
      if (fw) { best = fw; dist = Math.hypot(best.q.x - p.x, best.q.z - p.z); }
    }
    const q = best.q, long = dist > 32 || Math.random() < .22;
    let tx = q.x + q.vx * .25 + (long ? dir * 6 : 0), tz = clamp(q.z + q.vz * .2, -FIELD.halfZ + 1.5, FIELD.halfZ - 1.5);
    const speed = long ? clamp(20 + dist * .13, 22, 27) : clamp(13 + dist * .3, 14, 21);
    const err = ((99 - p.data.stats.passing) / 100) * (0.9 + dist * .06) * (1.2 - this.ai.pass * .3);
    tx += (Math.random() - .5) * 2 * err; tz += (Math.random() - .5) * 2 * err;
    this.kickBall(p, tx, tz, { target: q, speed, loft: long, kind: 'kick' });
    this.emitToast(p.team === this.userSide ? 'TORWART-ABSCHLAG' : 'GEGNER-TORWART ABSCHLAG');
  }
  aiPass(p, mode = 'pass') {
    const dir = this.dir[p.team];
    const mates = this.players.filter(q => q.team === p.team && !q.isGK && q !== p);
    if (!mates.length) return false;
    const opps = this.players.filter(q => q.team !== p.team && !q.isGK);
    const openness = (q, dx, dz, dist) => {
      let open = 14, lane = 99;
      for (const o of opps) {
        const od = Math.hypot(o.x - q.x, o.z - q.z); if (od < open) open = od;
        const t = clamp(((o.x - p.x) * dx + (o.z - p.z) * dz) / (dist * dist), 0, 1);
        const ld = Math.hypot(o.x - (p.x + dx * t), o.z - (p.z + dz * t)); if (ld < lane) lane = ld;
      }
      return { open, lane };
    };
    const scored = mates.map(q => {
      const dx = q.x - p.x, dz = q.z - p.z, dist = Math.hypot(dx, dz);
      if (dist < 3.5 || dist > 46) return { q, score: -99, dist };
      let tx0 = q.x + q.vx * .42, tz0 = q.z + q.vz * .42;
      if (mode === 'cross') { tx0 = dir * (FIELD.halfX - 8.5); tz0 = clamp(q.z * .35, -6.5, 6.5); }
      else if (mode === 'through') { tx0 = q.x + q.vx * .3 + dir * 6.4; tz0 = q.z + q.vz * .3; }
      const { open, lane } = openness({ x: tx0, z: tz0 }, tx0 - p.x, tz0 - p.z, Math.hypot(tx0 - p.x, tz0 - p.z) || 1);
      const openQ = Math.min(open, Math.hypot(q.x - p.x, q.z - p.z) > 0 ? 14 : 14);
      const forward = (q.x - p.x) * dir;
      let score;
      if (mode === 'cross') {
        score = q.x * dir * .10 - Math.abs(q.z) * .06 + (q.role === 'FW' ? 1.2 : q.role === 'MF' ? .55 : 0) + openQ * .14 - dist * .015 + lane * .04;
      } else {
        score = forward * .10 + openQ * .24 - Math.abs(q.z - p.z) * .014 + (q.role === 'FW' ? .38 : q.role === 'MF' ? .22 : 0) - dist * .012;
        if (forward < -6) score -= .7;
        if (lane < 2.6) score -= (2.6 - lane) * 2.0;
        if (openQ < 2.4) score -= (2.4 - openQ) * 1.1;
        if (q.x * dir > FIELD.halfX - 4) score -= .5;
        if (mode === 'through') score += forward * .05 + (q.role === 'FW' ? .55 : .15) - Math.abs(q.z - p.z) * .02 + lane * .08;
      }
      return { q, score, dist };
    }).sort((a, c) => c.score - a.score);
    const best = scored[0];
    const threshold = mode === 'cross' ? .05 : (mode === 'through' ? .35 : .2);
    if (!best || best.score < threshold) return false;
    const q = best.q;
    let tx = q.x + q.vx * .42, tz = q.z + q.vz * .42, loft = mode === 'cross';
    if (mode === 'through') { tx += dir * 6.4; tz += q.vz * .2; }
    if (mode === 'cross') { tx = dir * (FIELD.halfX - 8.5); tz = clamp(q.z * .35 + (Math.random() - .5) * 7, -6.5, 6.5); }
    const dist = Math.hypot(tx - p.x, tz - p.z);
    const speed = mode === 'cross' ? clamp(16 + dist * .2, 18, 26) : clamp((mode === 'through' ? 11.5 : 9.5) + dist * .43 + p.data.stats.passing * .02, 12, mode === 'through' ? 27 : 25);
    const err = ((99 - p.data.stats.passing) / 100) * (0.85 + dist * .06) * (mode === 'through' ? 1.2 : 1) * (1.3 - this.ai.pass * .42);
    const off = (Math.random() - .5) * 2 * err, perpX = -(tz - p.z) / (dist || 1), perpZ = (tx - p.x) / (dist || 1);
    tx += perpX * off; tz += perpZ * off;
    this.kickBall(p, tx, tz, { target: q, speed, loft, kind: 'pass', vy: 0 });
    return true;
  }
  aiShoot(p) {
    const dir = this.dir[p.team], goalX = dir * (FIELD.halfX + .6);
    const gk = this.players.find(q => q.isGK && q.team !== p.team);
    // Aim into the far corner away from the goalkeeper's current position.
    let side = gk ? -Math.sign(gk.z || (Math.random() - .5)) : (Math.random() < .5 ? -1 : 1);
    if (!side) side = Math.random() < .5 ? -1 : 1;
    let aimZ = clamp(side * (1.7 + Math.random() * 1.55), -3.55, 3.55);
    const dist = Math.hypot(goalX - p.x, aimZ - p.z), skill = clamp((p.data.stats.shooting - 50) / 50, 0, 1);
    const err = (1 - skill * .58) * (1.05 + dist * .029) * (1.25 - this.ai.shoot * .35);
    aimZ = clamp(aimZ + (Math.random() - .5) * 2 * err * .7, -4.2, 4.2);
    const power = clamp(23 + p.data.stats.shooting * .105 + Math.min(5.5, dist * .07), 24, 35.5);
    const high = dist > 24 || Math.random() < .3;
    const vy = clamp((high ? 1.6 : .45) + Math.min(high ? 3.0 : 1.4, dist * (high ? .04 : .02)) + (Math.random() - .5) * .6, .4, 5.1);
    this.kickBall(p, goalX, aimZ, { speed: power, vy, isShot: true, kind: 'kick' });
    this.exciteBoost = Math.max(this.exciteBoost, .35);
    this.emit('shot', { team: p.team, user: p.team === this.userSide });
    this.emitToast(p.team === this.userSide ? 'SCHUSS' : 'GEGNER SCHIESST');
  }
  updateGoalkeeperAI(gk, dt) {
    const b = this.ball, dir = this.dir[gk.team], ownGoalX = -dir * FIELD.halfX, skill = this.keeperSkill(gk);
    gk.keeperReady = true;
    if (gk.gkDiveCooldown > 0) gk.gkDiveCooldown = Math.max(0, gk.gkDiveCooldown - dt);
    if (gk.gkSmotherCooldown > 0) gk.gkSmotherCooldown = Math.max(0, gk.gkSmotherCooldown - dt);
    const speed = Math.hypot(b.vx, b.vz);
    const distGoal = Math.abs(b.x - ownGoalX);
    const inFront = (b.x - ownGoalX) * dir > -.6;
    const towardOwn = b.vx * (-dir) > 0;
    const shotCandidate = !b.owner && towardOwn && inFront && speed > 9.5 && distGoal < 46;
    let threatZ = null, threatY = null, timeToLine = 99;
    if (shotCandidate && Math.abs(b.vx) > .01) {
      timeToLine = (ownGoalX - b.x) / b.vx;
      if (timeToLine > 0 && timeToLine < 2.4) {
        const tz = b.z + b.vz * timeToLine;
        const ty = b.y + b.vy * timeToLine - .5 * GRAV * timeToLine * timeToLine;
        if (Math.abs(tz) < FIELD.goalHalf + 1.8 && ty < FIELD.goalHeight + .9) { threatZ = tz; threatY = clamp(ty, 0, 4.2); }
      }
    }
    // New shot detected → start difficulty-based reaction timer.
    if (threatZ !== null && !gk.gkDiving) {
      const shotKey = b.shotBy || b.lastTouch || b.passTarget || b;
      if (gk.gkShotSeen !== shotKey) {
        gk.gkShotSeen = shotKey;
        const elite = clamp(.27 - skill * .165, .055, .25);
        const reaction = clamp(Math.min(elite * (0.88 + Math.random() * 0.24), timeToLine * .56), .035, .27);
        if (gk.gkDiveCooldown <= 0) {
          gk.gkReaction = Math.max(.035, reaction);
          gk.gkDiveTargetZ = clamp(threatZ, -FIELD.goalHalf - .7, FIELD.goalHalf + .7);
          gk.gkDiveTargetY = threatY; gk.gkDiveHigh = threatY > 1.12;
          gk.gkDiveActive = false;
        }
      } else if (gk.gkReaction > 0) {
        // refine prediction while waiting to react
        gk.gkDiveTargetZ = clamp(threatZ, -FIELD.goalHalf - .7, FIELD.goalHalf + .7);
        gk.gkDiveTargetY = threatY; gk.gkDiveHigh = threatY > 1.12;
      }
    }
    if (!shotCandidate && !gk.gkDiving) {
      gk.gkShotSeen = null;
      if (gk.gkReaction > 0) gk.gkReaction = 0;
    }
    // Wait for reaction, then explode into the save.
    if (gk.gkReaction > 0 && !gk.gkDiving) {
      gk.gkReaction = Math.max(0, gk.gkReaction - dt);
      // stay balanced and track the ball with the eyes/body
      const ta = Math.atan2(b.x - gk.x, b.z - gk.z);
      gk.facing += shortAngle(gk.facing, ta) * Math.min(1, dt * 12);
      this.applySteer(gk, 0, 0, 0, dt, false);
      if (gk.gkReaction <= 0 && threatZ !== null) {
        gk.gkReaction = 0; gk.gkDiving = true; gk.gkDiveActive = true; gk.gkDiveTimer = 0;
        gk.gkDiveDuration = clamp(.64 - skill * .16, .40, .68);
        gk.gkDiveLaunchZ = gk.z; gk.gkLaunchX = gk.x;
        const reachLimit = 2.45 + skill * .9;
        // Reading a fast, well-placed strike is imperfect: add a skill-dependent
        // prediction error so corner shots can beat even a strong goalkeeper.
        const predErr = (1 - skill) * .55 + Math.min(.55, speed * .013);
        const noisyTarget = gk.gkDiveTargetZ + (Math.random() - .5) * 2 * predErr;
        gk.gkDiveTargetZ = gk.gkDiveLaunchZ + clamp(noisyTarget - gk.gkDiveLaunchZ, -reachLimit, reachLimit);
        gk.gkDiveTargetZ = clamp(gk.gkDiveTargetZ, -FIELD.goalHalf - .75, FIELD.goalHalf + .75);
        const side = Math.sign(gk.gkDiveTargetZ - gk.gkDiveLaunchZ) || (Math.random() < .5 ? -1 : 1);
        const localSign = side * (-Math.sin(gk.facing));
        gk.model.play(gk.gkDiveHigh ? 'diveHigh' : 'diveLow', localSign >= 0 ? 1 : -1);
        this.exciteBoost = Math.max(this.exciteBoost, .18);
      }
      return;
    }
    // Active dive: fast lateral displacement toward the predicted interception point.
    if (gk.gkDiving && gk.gkDiveActive) {
      gk.gkDiveTimer += dt;
      const prog = clamp(gk.gkDiveTimer / gk.gkDiveDuration, 0, 1);
      const ease = 1 - Math.pow(1 - prog, 2.25);
      gk.z = gk.gkDiveLaunchZ + (gk.gkDiveTargetZ - gk.gkDiveLaunchZ) * ease;
      gk.x = clamp((gk.gkLaunchX ?? (ownGoalX + dir * 1.15)) - dir * prog * .42, -FIELD.halfX + .55, FIELD.halfX - .55);
      gk.vx = 0; gk.vz = 0; gk.speed = Math.sin(Math.min(1, prog) * Math.PI) * 11;
      const face = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      gk.facing += shortAngle(gk.facing, face) * Math.min(1, dt * 14);
      if (prog >= 1) { gk.gkDiving = false; gk.gkDiveActive = false; gk.gkDiveCooldown = .72; gk.gkReaction = 0; }
      return;
    }
    // Hold the extended save position while the struck ball is still on its way,
    // then recover to the goal line instead of snapping back immediately.
    if (gk.gkDiveCooldown > 0) {
      const face = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      gk.facing += shortAngle(gk.facing, face) * Math.min(1, dt * 12);
      gk.vx = 0; gk.vz = 0; gk.speed = 0;
      return;
    }
    // 1v1 smother when an attacker runs clean through on goal.
    if (b.owner && b.owner.team !== gk.team && !b.owner.isGK && inFront) {
      const carrier = b.owner, d = Math.hypot(carrier.x - gk.x, carrier.z - gk.z);
      if (d < 1.55 && gk.gkSmotherCooldown <= 0) {
        gk.gkSmotherCooldown = .95;
        const chance = clamp(.40 + skill * .34 + (gk.data.stats.goalkeeping - carrier.data.stats.dribbling) * .003, .22, .86);
        if (Math.random() < chance) {
          carrier.pickupCooldown = .75; gk.pickupCooldown = .18;
          this.giveBall(gk); gk.model.play('catch', 1);
          this.emitToast(gk.team === this.userSide ? 'DEIN TORWART KLÄRT!' : 'TORWART KLÄRT');
          this.emit('save', { team: gk.team, user: gk.team === this.userSide, catch: true });
          return;
        }
      }
    }
    // Positioning / sweeping. The keeper works on the line between the ball and
    // the centre of his goal: the further he comes off his line, the tighter the
    // angle he covers (instead of drifting to the near post and leaving the far corner open).
    let out = 1.35, tz = clamp(b.z * .10, -1.0, 1.0), urgent = false;
    if (distGoal < 38 && Math.abs(b.z) < 25) {
      out = clamp(1.35 + (38 - distGoal) * .13, 1.35, 4.8);
      tz = clamp(b.z * clamp(out / Math.max(7, distGoal), 0, .6), -3.3, 3.3);
      urgent = distGoal < 20;
    }
    if (b.owner && b.owner.team !== gk.team && !b.owner.isGK) {
      const carrier = b.owner, d = Math.hypot(carrier.x - gk.x, carrier.z - gk.z);
      const cd = Math.abs(carrier.x - ownGoalX);
      if (cd < 26 && Math.abs(carrier.z) < 17) {
        // Aggressive 1v1 closing: come out to cut the angle, but stay a step ahead of the shooter.
        out = clamp(cd - 1.7, 1.3, 11.0);
        tz = clamp(carrier.z * clamp(out / Math.max(4.5, cd), 0, .85), -3.6, 3.6);
        urgent = d < 19;
      }
    } else if (!b.owner) {
      const d = Math.hypot(b.x - gk.x, b.z - gk.z);
      if (distGoal < 11 && Math.abs(b.z) < 7 && speed < 16) { out = Math.max(1, distGoal - .4); tz = b.z; urgent = true; }
      else if (distGoal < 30 && Math.abs(b.z) < 19) {
        out = clamp(1.3 + (30 - distGoal) * .11, 1.3, 4.4);
        tz = clamp(b.z * clamp(out / Math.max(7, distGoal), 0, .6), -3.3, 3.3);
      }
    }
    let tx = ownGoalX + dir * out;
    tx = clamp(tx, -FIELD.halfX + 1.0, FIELD.halfX - 1.0); tz = clamp(tz, -6.2, 6.2);
    this.moveToward(gk, tx, tz, urgent ? 1.16 : 1.02, urgent, dt, .13);
    const ta = Math.atan2(b.x - gk.x, b.z - gk.z);
    gk.facing += shortAngle(gk.facing, ta) * Math.min(1, dt * 10);
  }
  updateAIBallCarrier(p, dt) {
    const dir = this.dir[p.team];
    if (this.aiSetPiece && this.aiSetPiece.player === p) {
      this.aiSetPiece.timer -= dt;
      if (this.aiSetPiece.timer > 0) { this.applySteer(p, 0, 0, 0, dt, false); return; }
      const type = this.aiSetPiece.type; this.aiSetPiece = null;
      if (type === 'kickoff') this.aiKickoffPass(p);
      else if (type === 'cross') { if (!this.aiPass(p, 'cross')) this.aiPass(p, 'pass'); }
      else this.aiPass(p, 'pass');
      return;
    }
    if (p.isGK) {
      p.holdTimer = Math.max(0, p.holdTimer - dt);
      if (p.holdTimer <= 0) this.aiKeeperDistribute(p); else this.applySteer(p, 0, 0, 0, dt, false);
      return;
    }
    p.aiDecision -= dt;
    if (p.aiDecision > 0) { /* keep dribbling until next decision */ }
    else {
      p.aiDecision = .26 + Math.random() * .24;
      const goalX = dir * FIELD.halfX, distGoal = Math.hypot(goalX - p.x, p.z);
      let nearestOpp = 99, nearestOppP = null;
      for (const q of this.players) {
        if (q.team === p.team || q.isGK) continue;
        const d = Math.hypot(q.x - p.x, q.z - p.z); if (d < nearestOpp) { nearestOpp = d; nearestOppP = q; }
      }
      const shootRange = p.data.stats.shooting > 78 ? 30 : 27;
      if (distGoal < shootRange && Math.abs(p.z) < 20 && nearestOpp > 1.05) {
        const pShoot = clamp((shootRange - distGoal) / shootRange * 1.05 + .22 + this.ai.shoot * .12, 0, .96);
        if (Math.random() < pShoot) { this.aiShoot(p); return; }
      }
      const inFinal = p.x * dir > FIELD.halfX * .42;
      if (inFinal) {
        if (this.aiPass(p, 'through')) return;
        if (Math.abs(p.z) > 12 && this.aiPass(p, 'cross')) return;
      }
      if (nearestOpp < 4.3 && Math.random() < .72) { if (this.aiPass(p, 'pass')) return; }
      if (Math.random() < .48 && this.aiPass(p, 'through')) return;
      if (Math.random() < .6 && this.aiPass(p, 'pass')) return;
    }
    let nearestOpp = 99, nearestOppP = null;
    for (const q of this.players) {
      if (q.team === p.team || q.isGK) continue;
      const d = Math.hypot(q.x - p.x, q.z - p.z); if (d < nearestOpp) { nearestOpp = d; nearestOppP = q; }
    }
    let targetZ = p.z * .72;
    if (Math.abs(p.z) > 22) targetZ = clamp(p.z * .92, -29, 29);
    if (nearestOppP && nearestOpp < 5) {
      const ahead = ((nearestOppP.x - p.x) * dir) > -1.5;
      if (ahead) { const sideDir = (p.z >= nearestOppP.z) ? 1 : -1; targetZ = p.z + sideDir * 6.5; }
    }
    targetZ = clamp(targetZ, -FIELD.halfZ + 2.5, FIELD.halfZ - 2.5);
    const targetX = clamp(p.x + dir * 9.5, -FIELD.halfX + 2, FIELD.halfX - 2);
    const sprint = nearestOpp > .9 && p.stamina > .16;
    this.moveToward(p, targetX, targetZ, 1.0, sprint, dt, .3);
  }
  updateAIOffBall(p, dt, ctx) {
    const b = this.ball, dir = this.dir[p.team];
    const attacking = ctx.attackingTeam === p.team;
    // A planned pass receiver always moves to collect the ball.
    if (b.passTarget === p && !b.owner) {
      const lead = Math.min(.34, .12 + Math.hypot(b.vx, b.vz) * .012);
      const tx = clamp(b.x + b.vx * lead, -FIELD.halfX + 1, FIELD.halfX - 1);
      const tz = clamp(b.z + b.vz * lead, -FIELD.halfZ + 1, FIELD.halfZ - 1);
      this.moveToward(p, tx, tz, 1.04, p.stamina > .15, dt, .07); return;
    }
    if (ctx.holdBack) {
      const tx = clamp(dir * (p.baseX + b.x * .18), -FIELD.halfX + 2, FIELD.halfX - 2);
      const tz = clamp(p.baseZ + b.z * .12, -FIELD.halfZ + 2, FIELD.halfZ - 2);
      this.moveToward(p, tx, tz, .86, false, dt, .5); return;
    }
    if (attacking) {
      const possess = !!b.owner;
      if (!b.owner && !b.passTarget && ctx.chaser[p.team] === p) {
        // one designated chaser attacks a loose ball, everyone else holds shape
        this.moveToward(p, b.x + b.vx * .22, b.z + b.vz * .22, .98, p.stamina > .15, dt, .1); return;
      }
      // Attacking shape: spread, offer passing angles and run into space.
      const ballAdv = b.x * dir; // how deep we are in the opponent half
      let push = 0, tx, tz;
      if (p.role === 'FW') {
        push = possess ? 10 : 5;
        tx = dir * (p.baseX + b.x * .28 + push);
        tz = p.baseZ * .72 + b.z * .14 + Math.sin(this.time * .7 + p.aiJitter + p.idx) * 2.4;
        if (possess && ballAdv > 6) {
          // strikers stretch the pitch vertically and offer a run behind the defence
          const run = Math.sin(this.time * .42 + p.idx * 1.7);
          tx = dir * clamp(FIELD.halfX - 12 - Math.abs(p.baseZ) * .22 + run * 3.0, 8, FIELD.halfX - 7);
          tz = clamp(p.baseZ * .6 + run * 3.4 + b.z * .10, -22, 22);
        }
      } else if (p.role === 'MF') {
        push = possess ? 4.5 : 2.0;
        tx = dir * (p.baseX + b.x * .26 + push);
        tz = p.baseZ * .92 + b.z * .16 + Math.sin(this.time * .55 + p.idx) * 1.1;
        if (Math.abs(p.baseZ) > 15) { tz = p.baseZ * .78 + b.z * .08; tx += dir * 3.5; }
      } else {
        push = ballAdv > 8 ? 3 : 0;
        // defenders stay behind the ball and keep a compact back line
        tx = dir * (p.baseX + clamp(b.x * .20, -10, 16) + push);
        tz = p.baseZ * .92 + b.z * .12;
      }
      // Drift away from a nearby marker into open space (creates a clean passing lane).
      let nearOpp = null, nearD = 99;
      for (const q of this.players) {
        if (q.team === p.team || q.isGK) continue;
        const d = Math.hypot(q.x - tx, q.z - tz); if (d < nearD) { nearD = d; nearOpp = q; }
      }
      if (nearOpp && nearD < 3.4) {
        const ax = tx - nearOpp.x, az = tz - nearOpp.z, al = Math.hypot(ax, az) || 1;
        let k = (3.4 - nearD) * 1.5;
        // prefer moving toward open space, not backward into our own goal when attacking
        let mx = ax / al, mz = az / al;
        if (mx * dir < -.2) { mx += dir * .8; mz += (p.baseZ >= nearOpp.z ? .8 : -.8); const ml = Math.hypot(mx, mz) || 1; mx /= ml; mz /= ml; }
        tx += mx * k; tz += mz * k;
      }
      tx = clamp(tx, -FIELD.halfX + 2.5, FIELD.halfX - 2.5); tz = clamp(tz, -FIELD.halfZ + 2, FIELD.halfZ - 2);
      const far = Math.hypot(tx - p.x, tz - p.z);
      this.moveToward(p, tx, tz, p.role === 'FW' && possess ? .98 : .88, far > 13 && p.role === 'FW', dt, .5); return;
    }
    // ------------------------- Defending -------------------------
    const ownGoalSide = -dir;
    if (ctx.presser[p.team] === p) {
      const target = b.owner || b;
      if (b.owner && b.owner.team !== p.team) {
        const owner = b.owner, dist = Math.hypot(owner.x - p.x, owner.z - p.z);
        if (dist < 1.38) {
          const ta = Math.atan2(owner.x - p.x, owner.z - p.z);
          p.facing += shortAngle(p.facing, ta) * Math.min(1, dt * 12);
          if (p.tackleCooldown <= 0) this.aiAttemptSteal(p, owner);
          // jockey: match the carrier's lateral movement instead of standing still
          this.applySteer(p, owner.vx * .12, owner.vz * .12, 1.6, dt, false);
          return;
        }
        if (dist > 1.9 && dist < 4.2 && p.tackleCooldown <= 0 && p.slideTimer <= 0) {
          // Slide only at a sensible angle/zone; not a constant all-out lunge.
          const inOwnHalf = (p.x * dir) < 8;
          if ((inOwnHalf || dist < 2.6) && Math.random() < dt * (inOwnHalf ? 1.2 : 0.55)) {
            p.tackleCooldown = 1.35; p.slideTimer = .46; p.slideWon = false;
            p.slideDirX = (owner.x - p.x) / dist; p.slideDirZ = (owner.z - p.z) / dist; p.facing = Math.atan2(p.slideDirX, p.slideDirZ);
            p.model.clearAction(); p.model.play('slide', 1);
            this.handleSlideMotion(p, dt); return;
          }
        }
        // approach from the goal side / cut the direct route to goal
        const approachX = owner.x + owner.vx * .16 - dir * .35;
        const approachZ = owner.z + owner.vz * .16;
        this.moveToward(p, approachX, approachZ, .97, p.stamina > .12 && dist > 4, dt, .08);
        return;
      }
      this.moveToward(p, target.x + (target.vx || 0) * .14, target.z + (target.vz || 0) * .14, .96, p.stamina > .1, dt, .1);
      return;
    }
    // Lane interceptor: when a pass is in flight, one defender steps into the passing lane.
    if (b.passTarget && !b.owner && ctx.cutter[p.team] === p) {
      const q = b.passTarget;
      const t = clamp(.46, 0, 1);
      const tx = clamp(b.x + (q.x + q.vx * .2 - b.x) * t, -FIELD.halfX + 1.5, FIELD.halfX - 1.5);
      const tz = clamp(b.z + (q.z + q.vz * .2 - b.z) * t, -FIELD.halfZ + 1.5, FIELD.halfZ - 1.5);
      this.moveToward(p, tx, tz, 1.02, true, dt, .08); return;
    }
    // Second defender: mark the most dangerous open attacker goal-side, blocking the next pass.
    if (ctx.cover[p.team] === p) {
      let opp = null, best = 999;
      for (const q of this.players) {
        if (q.team === p.team || q.isGK || q === b.owner) continue;
        const dGoal = Math.abs(q.x + dir * FIELD.halfX);
        const d = Math.hypot(q.x - p.x, q.z - p.z) + dGoal * .12 - (q.x * dir > 0 ? 7 : 0);
        if (d < best) { best = d; opp = q; }
      }
      if (opp) {
        const markX = clamp(opp.x - dir * 2.1 + (b.x - opp.x) * .10, -FIELD.halfX + 4, FIELD.halfX - 4);
        const markZ = clamp(opp.z * .88 + b.z * .12, -FIELD.halfZ + 2.5, FIELD.halfZ - 2.5);
        this.moveToward(p, markX, markZ, .92, Math.hypot(markX - p.x, markZ - p.z) > 10, dt, .2);
        return;
      }
    }
    if (!b.owner && !b.passTarget && Math.hypot(b.x - p.x, b.z - p.z) < 7 && ctx.chaser[p.team] === p) {
      this.moveToward(p, b.x + b.vx * .2, b.z + b.vz * .2, .96, p.stamina > .2, dt, .12); return;
    }
    // Zonal shape: hold the line, stay compact and shift with the ball (no headless chasing).
    const ballInOwnHalf = (b.x * dir) < 0;
    const lineShift = ballInOwnHalf ? 3.5 : -1.5;
    let tx = dir * (p.baseX + clamp(b.x * .24, -18, 20) + lineShift);
    let tz = p.baseZ * .88 + b.z * .20 + Math.sin(this.time * .55 + p.aiJitter) * .35;
    // Pick up the nearest unmarked attacker in this player's zone, staying goal-side.
    let zoneOpp = null, zd = 7.5;
    for (const q of this.players) {
      if (q.team === p.team || q.isGK || q === b.owner) continue;
      const d = Math.hypot(q.x - tx, q.z - tz);
      if (d < zd) { zd = d; zoneOpp = q; }
    }
    if (zoneOpp) {
      tx = tx * .58 + zoneOpp.x * .42 - dir * 1.35;
      tz = tz * .58 + zoneOpp.z * .42;
    }
    // keep a defensive line (defenders don't get dragged out of shape)
    if (p.role === 'DF') tx = clamp(tx, dir * (-FIELD.halfX + 12), dir * (Math.max(b.x * dir, -8) + 10));
    tx = clamp(tx, -FIELD.halfX + 2.5, FIELD.halfX - 2.5); tz = clamp(tz, -FIELD.halfZ + 2, FIELD.halfZ - 2);
    this.moveToward(p, tx, tz, .82, false, dt, .75);
  }
  updateAI(dt) {
    const b = this.ball;
    const attackingTeam = b.owner ? b.owner.team : (b.passTarget ? b.passTarget.team : (b.lastTouchTeam ?? 0));
    const holdBack = this.kickoffPassRequired;
    const presser = [null, null], cover = [null, null], cutter = [null, null], chaser = [null, null];
    for (const team of [0, 1]) {
      const out = this.players.filter(p => p.team === team && !p.isGK && !(team === this.userSide && p === this.selected));
      const target = b.owner || b;
      const sortedPress = out.slice().sort((a, c) => Math.hypot(a.x - target.x, a.z - target.z) - Math.hypot(c.x - target.x, c.z - target.z));
      presser[team] = sortedPress[0] || null;
      cover[team] = sortedPress[1] || null;
      const sortedBall = out.slice().sort((a, c) => Math.hypot(a.x - b.x, a.z - b.z) - Math.hypot(c.x - b.x, c.z - b.z));
      chaser[team] = sortedBall[0] || null;
      if (b.passTarget && !b.owner) {
        const pool = out.filter(p => p !== presser[team]);
        cutter[team] = pool.slice().sort((a, c) => Math.hypot(a.x - (b.x + b.vx * .25), a.z - (b.z + b.vz * .25)) - Math.hypot(c.x - (b.x + b.vx * .25), c.z - (b.z + b.vz * .25)))[0] || null;
      }
    }
    for (const p of this.players) {
      if (p === this.selected && p.team === this.userSide) continue;
      if (p.celebrateTimer > 0) continue;
      if (b.owner === p) this.updateAIBallCarrier(p, dt);
      else if (p.isGK) this.updateGoalkeeperAI(p, dt);
      else this.updateAIOffBall(p, dt, { attackingTeam, holdBack, presser, cover, cutter, chaser });
    }
  }
  updatePossession(dt) {
    const b = this.ball; const t = b.owner ? b.owner.team : null;
    if (t === 0 || t === 1) this.possessionTime[t] += dt;
    this.stadium.setScore(this.score, this.minute);
    this.emitHud();
  }
  /* ------------------------------------------------------------------ */
  /* Camera, models and main loop                                        */
  /* ------------------------------------------------------------------ */
  updateModels(dt) {
    const live = this.state === 'live';
    const owner = this.ball.owner;
    for (const p of this.players) {
      p.model.group.position.set(p.x, 0, p.z);
      p.model.group.rotation.y = p.facing;
      p.model.update(dt, live ? p.speed : 0, {
        keeperReady: p.keeperReady !== false,
        dribbling: live && owner === p && !p.isGK && p.speed > .6,
        high: p.gkDiveHigh,
        hasBall: live && owner === p
      });
    }
    const sel = this.selected;
    if (sel) {
      this.ring.position.set(sel.x, .05, sel.z);
      const s = 1 + Math.sin(this.time * 5) * .06;
      this.ring.scale.set(s, s, 1);
      this.ring.material.color.setHex(this.ball.owner && this.ball.owner.team === this.userSide ? 0xd9ff36 : 0x71e8ff);
    }
    if (this.passMarker.visible) {
      this.passMarker.rotation.y = this.time * 1.2;
      const sc = 1 + Math.sin(this.time * 9) * .1;
      this.passMarker.scale.set(sc, 1, sc);
    }
  }
  updateCamera(dt, snap = false) {
    if (this.mode === 'menu' || !this.home) {
      this.menuT = (this.menuT || 0) + dt;
      const a = Math.sin(this.menuT * .075) * .72;
      let px = Math.sin(a) * 54, py = 23.5 + Math.sin(this.menuT * .11) * 1.4, pz = 44 - Math.abs(Math.sin(a)) * 5;
      let tx = Math.sin(a) * 16, ty = 1.2, tz = -7, fov = 52;
      if (this.previewFocus) {
        // lower, wider framing: sky + stands on top, pitch below, so weather and lighting read clearly
        px = Math.sin(a) * 34 + 8; py = 8.6 + Math.sin(this.menuT * .13) * .7; pz = 37 - Math.abs(Math.sin(a)) * 4;
        tx = Math.sin(a) * 11 + 2; ty = 8.2; tz = -32; fov = 56;
      }
      if (!this.menuCamReady || snap) { this.camPos.set(px, py, pz); this.camTarget.set(tx, ty, tz); this.camFov = fov; this.menuCamReady = true; this.camReady = false; }
      else {
        const k = Math.min(1, dt * 1.4);
        this.camPos.x += (px - this.camPos.x) * k; this.camPos.y += (py - this.camPos.y) * k; this.camPos.z += (pz - this.camPos.z) * k;
        this.camTarget.x += (tx - this.camTarget.x) * k; this.camTarget.y += (ty - this.camTarget.y) * k; this.camTarget.z += (tz - this.camTarget.z) * k;
        this.camFov += (fov - this.camFov) * k;
      }
      this.camera.position.copy(this.camPos); this.camera.lookAt(this.camTarget);
      if (Math.abs(this.camera.fov - this.camFov) > .02) { this.camera.fov = this.camFov; this.camera.updateProjectionMatrix(); }
      return;
    }
    const b = this.ball, cam = this.settings.camera || 'Dynamisch';
    const sel = this.selected;
    const ballSpd = Math.hypot(b.vx, b.vz);
    const lookAheadX = clamp(b.vx * .16, -5, 5), lookAheadZ = clamp(b.vz * .16, -3.5, 3.5);
    const selX = sel ? (sel.x - b.x) * .10 : 0, selZ = sel ? (sel.z - b.z) * .08 : 0;
    let px, py, pz, tx, ty, tz, fov;
    if (cam === 'Broadcast') {
      px = clamp(b.x * .30, -14, 14); py = 25.5; pz = 49;
      tx = clamp(b.x * .58 + lookAheadX * .6, -32, 32); ty = .4; tz = clamp(b.z * .46 + 1 + lookAheadZ * .6, -13, 20); fov = 43;
    } else if (cam === 'Nah') {
      px = clamp(b.x * .56 + lookAheadX * .2, -21, 21); py = 14.5; pz = 38.5;
      tx = clamp(b.x * .84 + lookAheadX * .6 + selX, -42, 42); ty = .7; tz = clamp(b.z * .62 + 1.5 + lookAheadZ * .5 + selZ, -21, 25); fov = 43;
    } else {
      // FC Mobile style: elevated sideline follow-cam with subtle speed look-ahead and smooth glide.
      const speedZoom = clamp((ballSpd - 6) / 34, 0, 1);
      px = clamp(b.x * .36 + lookAheadX * .22, -17, 17);
      py = 22.6 - speedZoom * 1.1;
      pz = 45.5 + speedZoom * 1.2;
      tx = clamp(b.x * .72 + lookAheadX * .78 + selX + this.dir[this.userSide] * 1.6, -37, 37);
      ty = .55;
      tz = clamp(b.z * .52 + 2.2 + lookAheadZ * .72 + selZ, -17, 23);
      fov = 43.5 - speedZoom * .7;
    }
    if (!this.camReady || snap) { this.camPos.set(px, py, pz); this.camTarget.set(tx, ty, tz); this.camFov = fov; this.camReady = true; }
    else {
      const k = Math.min(1, dt * 3.2), kz = Math.min(1, dt * 3.8), kf = Math.min(1, dt * 2.2);
      this.camPos.x += (px - this.camPos.x) * k; this.camPos.y += (py - this.camPos.y) * k; this.camPos.z += (pz - this.camPos.z) * k;
      this.camTarget.x += (tx - this.camTarget.x) * k; this.camTarget.y += (ty - this.camTarget.y) * k; this.camTarget.z += (tz - this.camTarget.z) * kz;
      this.camFov += (fov - this.camFov) * kf;
    }
    this.camera.position.copy(this.camPos);
    if (this.shake > 0) {
      this.shake = Math.max(0, this.shake - dt * 1.9);
      const s = this.shake * .3;
      this.camera.position.x += (Math.random() - .5) * s; this.camera.position.y += (Math.random() - .5) * s;
    }
    this.camera.lookAt(this.camTarget);
    if (Math.abs(this.camera.fov - this.camFov) > .02) { this.camera.fov = this.camFov; this.camera.updateProjectionMatrix(); }
  }
  update(dt) {
    const b = this.ball;
    if (this.state === 'intro') {
      this.introTimer -= dt; this.stepBall(dt); this.updateModels(dt);
      if (this.introTimer <= 0) { this.state = 'kickoff'; this.kickoffTimer = .9; this.emit('state', { state: 'kickoff' }); this.emitHud(true); }
    } else if (this.state === 'kickoff') {
      this.kickoffTimer -= dt; this.stepBall(dt); this.updateModels(dt);
      if (this.kickoffTimer <= 0) this.beginLiveFromKickoff();
    } else if (this.state === 'live') {
      this.elapsed = Math.min(this.matchDuration, this.elapsed + dt);
      this.minute = Math.min(90, Math.floor(this.elapsed / Math.max(.001, this.matchDuration) * 90));
      if (this.elapsed >= this.matchDuration) this.beginFulltime();
      else if (this.half === 1 && this.elapsed >= this.halfDuration) this.beginHalftime();
      else {
        if (this.restartLock > 0) this.restartLock = Math.max(0, this.restartLock - dt);
        for (const p of this.players) {
          if (p.pickupCooldown > 0) p.pickupCooldown = Math.max(0, p.pickupCooldown - dt);
          if (p.tackleCooldown > 0) p.tackleCooldown = Math.max(0, p.tackleCooldown - dt);
          if (p.actionLock > 0) p.actionLock = Math.max(0, p.actionLock - dt);
          if (p.slideTimer > 0) p.slideTimer = Math.max(0, p.slideTimer - dt);
          if (p.holdTimer > 0) p.holdTimer = Math.max(0, p.holdTimer - dt);
          if (p.diveTimer > 0) p.diveTimer = Math.max(0, p.diveTimer - dt);
          if (p.skillCooldown > 0) p.skillCooldown = Math.max(0, p.skillCooldown - dt);
          if (p.controlGrace > 0) p.controlGrace = Math.max(0, p.controlGrace - dt);
          if (p.touchTimer > 0) p.touchTimer = Math.max(0, p.touchTimer - dt);
        }
        this.updateUser(dt);
        this.updateAI(dt);
        this.separatePlayers();
        this.checkSlideTackles();
        this.checkPickups();
        this.stepBall(dt);
        this.updateModels(dt);
        this.updatePossession(dt);
      }
    } else if (this.state === 'goal') {
      this.goalTimer -= dt; this.stepBall(dt); this.updateModels(dt);
      if (this.goalTimer <= 0) this.startKickoff(this.nextKickoffTeam ?? 0);
    } else if (this.state === 'halftime') {
      this.halftimeTimer -= dt; this.updateModels(dt);
      if (this.halftimeTimer <= 0) { this.half = 2; this.startKickoff(1 - this.firstKickoffTeam); }
    } else if (this.state === 'fulltime') {
      this.updateModels(dt);
    }
    let th = .12, ta = .12;
    if (this.state === 'goal' && this.goalCelebration) { th = this.goalCelebration[0]; ta = this.goalCelebration[1]; }
    else if (this.state === 'live' || this.state === 'kickoff' || this.state === 'intro') {
      const near = clamp(1 - Math.abs(Math.abs(b.x) - FIELD.halfX) / 24, 0, 1);
      th = ta = .12 + near * .38 + this.exciteBoost;
    } else if (this.state === 'fulltime') { th = ta = .22; }
    this.stadium.update(dt, th, ta);
    if (this.exciteBoost > 0) this.exciteBoost = Math.max(0, this.exciteBoost - dt * .55);
    this.updateCamera(dt);
    this.emitHud();
  }
  frame(now) {
    requestAnimationFrame(this.frame);
    const elapsedMs = now - this.last;
    if (this.mode === 'match' && this.paused) { this.last = now; this.renderer.render(this.scene, this.camera); return; }
    if (this.frameInterval > 0 && elapsedMs < this.frameInterval * .82) return;
    const dt = Math.min(.05, Math.max(.0005, elapsedMs / 1000));
    this.last = now; this.time += dt;
    if (this.mode === 'menu') {
      this.stadium.update(dt, .12, .12); this.updateCamera(dt);
    } else if (this.mode === 'match') {
      this.update(dt);
    } else { this.updateCamera(dt); }
    this.renderer.render(this.scene, this.camera);
  }
}
