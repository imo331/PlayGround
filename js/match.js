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
    this.ball = { x: 0, y: R, z: 0, vx: 0, vy: 0, vz: 0, owner: null, lastTouch: null, lastTouchTeam: 0, passTarget: null, passTeam: 0, isShot: false, inNet: false, pickupLock: 0, netState: false };
    this.kickoffTeam = 0; this.kickoffTaker = null; this.kickoffPassRequired = false; this.introTimer = 0; this.kickoffTimer = 0; this.goalTimer = 0; this.halftimeTimer = 0; this.halfDone = false; this.restartLock = 0; this.aiSetPiece = null; this.goalScorer = null;
    this.camX = 0; this.camFov = 47; this.shake = 0; this.lastHud = 0; this.toastLock = 0; this.lastToast = '';
    this.playerGroup = new THREE.Group(); this.scene.add(this.playerGroup); this.playerGroup.visible = false;
    const ballMat = new THREE.MeshStandardMaterial({ map: ballTexture(), roughness: .42, metalness: .02 });
    this.ballMesh = new THREE.Mesh(new THREE.SphereGeometry(R, 24, 16), ballMat); this.ballMesh.castShadow = true; this.ballMesh.visible = false; this.scene.add(this.ballMesh);
    this.ring = new THREE.Mesh(new THREE.TorusGeometry(.58, .055, 6, 28), new THREE.MeshBasicMaterial({ color: 0xd9ff36, toneMapped: false })); this.ring.rotation.x = -Math.PI / 2; this.ring.position.y = .04; this.ring.visible = false; this.scene.add(this.ring);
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
          tackleCooldown: 0, pickupCooldown: 0, holdTimer: 0, celebrateTimer: 0, actionLock: 0, aiDecision: Math.random() * 2, aiJitter: Math.random() * 6.28, madeRun: 0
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
  }
  placeKickoffPositions(kickoffTeam) {
    const taker = (() => {
      const mates = this.players.filter(p => p.team === kickoffTeam && !p.isGK);
      const preferred = mates.filter(p => p.role === 'FW' || p.role === 'MF');
      return (preferred[Math.floor(Math.random() * preferred.length)] || mates[0]) || null;
    })();
    for (const p of this.players) {
      p.model.clearAction(); p.slideTimer = 0; p.celebrateTimer = 0; p.holdTimer = 0; p.pickupCooldown = 0; p.tackleCooldown = .25; p.actionLock = 0; p.vx = 0; p.vz = 0; p.speed = 0; p.diveTimer = 0; p.diveArmed = false; p.keeperReady = false; p.slideWon = false; p.aiDecision = .22 + Math.random() * .25; p.stamina = Math.min(1, p.stamina + .2);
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
    const own = this.players.filter(p => p.team === this.userSide && !p.isGK); if (!own.length) return false;
    const sorted = own.slice().sort((a, b) => ((a.x - this.ball.x) ** 2 + (a.z - this.ball.z) ** 2) - ((b.x - this.ball.x) ** 2 + (b.z - this.ball.z) ** 2));
    const i = sorted.indexOf(this.selected); const next = sorted[(i + 1) % sorted.length] || sorted[0];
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
    const now = performance.now(); if (now - this.lastHud < 90) return; this.lastHud = now;
    const p = this.selected, total = this.possessionTime[0] + this.possessionTime[1];
    const possession = total > 0 ? Math.round(this.possessionTime[this.userSide] / total * 100) : 50;
    this.emit('hud', {
      score: [...this.score], minute: this.minute, selected: p ? { name: p.data.name, number: p.data.number, overall: p.data.overall, pos: p.data.pos, stamina: Math.round(p.stamina * 100) } : null,
      possession, prompt: this.kickoffPassRequired ? 'ANSTOSS · PASSE ZU EINEM MITSPIELER' : (this.state === 'kickoff' || this.state === 'intro' ? 'ANSTOSS' : ''), state: this.state, mode: this.mode, half: this.half || 1,
      homeName: this.home?.name || '', awayName: this.away?.name || ''
    });
  }
  triggerAction(type) {
    if (this.mode !== 'match' || this.state !== 'live' || this.paused) return false;
    if (type === 'switch') return this.switchPlayer();
    if (this.restartLock > 0) return false;
    let p = this.selected; if (!p) return false;
    if (type === 'tackle') { this.userTackle(p); return true; }
    const b = this.ball;
    if (b.owner && b.owner.team === this.userSide && !b.owner.isGK) { p = b.owner; this.selected = p; }
    const hasBall = b.owner === p && p.team === this.userSide;
    if (!hasBall) { this.emitToast(b.owner?.team === this.userSide ? 'TORWART HAT DEN BALL' : 'KEIN BALLBESITZ'); return false; }
    if (this.kickoffPassRequired && type !== 'pass') { this.emitToast('ANSTOSS: BITTE ZUERST PASSEN', true); return false; }
    if (type === 'pass') this.userPass(p, 'pass');
    else if (type === 'through') this.userPass(p, 'through');
    else if (type === 'cross') this.userPass(p, 'cross');
    else if (type === 'shoot') this.userShoot(p);
    return true;
  }
  kickBall(p, tx, tz, opts = {}) {
    const b = this.ball; let dx = tx - p.x, dz = tz - p.z, dist = Math.hypot(dx, dz) || 1; const nx = dx / dist, nz = dz / dist;
    let speed = opts.speed || clamp(9 + dist * .42, 11, 26);
    if (opts.loft) speed = opts.speed || clamp(16 + dist * .2, 18, 27);
    b.owner = null; b.x = p.x + nx * .5; b.z = p.z + nz * .5; b.y = R + (opts.loft ? .18 : 0);
    b.vx = nx * speed; b.vz = nz * speed; b.vy = opts.vy || 0;
    if (opts.loft && !opts.isShot) { const t = dist / speed; b.vy = clamp(GRAV * t * .5, 3.4, 11.5); }
    b.lastTouch = p; b.lastTouchTeam = p.team; b.passTarget = opts.target || null; b.passTeam = p.team; b.isShot = !!opts.isShot; b.pickupLock = .12; b.inNet = false; b.netState = false;
    p.pickupCooldown = .62; p.holdTimer = 0; p.actionLock = opts.kind === 'kick' ? .36 : .28; p.facing = Math.atan2(nx, nz);
    p.model.play(opts.kind || 'pass', 1);
    if (opts.onKick) opts.onKick();
    return { speed, nx, nz, dist };
  }
  userPass(p, mode = 'pass') {
    const b = this.ball; if (b.owner !== p) return false;
    const aimLen = Math.hypot(this.input.x, this.input.z);
    const aimX = aimLen > .25 ? this.input.x / aimLen : this.dir[p.team], aimZ = aimLen > .25 ? this.input.z / aimLen : 0;
    let mates = this.players.filter(q => q.team === p.team && !q.isGK && q !== p); if (!mates.length) return false;
    let target, tx, tz, loft = mode === 'cross', speed;
    const acc = this.ai.pass; // AI-like accuracy scaling for clean, reliable user passing
    if (mode === 'cross') {
      const boxX = this.dir[p.team] * (FIELD.halfX - 9.5);
      const cands = mates.filter(q => q.role === 'FW' || q.role === 'MF'); const pool = cands.length ? cands : mates;
      target = pool.slice().sort((a, c) => Math.abs(a.z * .5 - clamp(a.z * .3, -4, 4)) - Math.abs(c.z * .5 - clamp(c.z * .3, -4, 4)))[0];
      tx = boxX; tz = clamp(target.z * .42 + (this.input.z || 0) * 2.2, -5.5, 5.5); loft = true;
      speed = clamp(16 + Math.hypot(tx - p.x, tz - p.z) * .2, 18, 26);
    } else {
      const scored = mates.map(q => {
        const dx = q.x - p.x, dz = q.z - p.z, dist = Math.hypot(dx, dz) || 1;
        const align = (dx * aimX + dz * aimZ) / dist;
        const forward = (q.x - p.x) * this.dir[p.team];
        let lane = 99, open = 14;
        for (const o of this.players) {
          if (o.team === p.team || o.isGK) continue;
          const od = Math.hypot(o.x - q.x, o.z - q.z); if (od < open) open = od;
          const t = clamp(((o.x - p.x) * dx + (o.z - p.z) * dz) / (dist * dist), 0, 1);
          const ld = Math.hypot(o.x - (p.x + dx * t), o.z - (p.z + dz * t)); if (ld < lane) lane = ld;
        }
        let score = align * 2.7 - dist * .012 + (q.role === 'FW' ? .18 : q.role === 'MF' ? .08 : 0) + open * .09;
        if (mode === 'through') score = align * 1.8 + forward * .07 + (q.role === 'FW' ? .45 : q.role === 'MF' ? .2 : 0) - Math.abs(dz - p.z) * .012;
        if (align < -.28) score -= 1.3;
        if (lane < 2.2) score -= (2.2 - lane) * 1.6;
        if (open < 2.2) score -= (2.2 - open) * 1.0;
        return { q, score, dist };
      }).sort((a, c) => c.score - a.score);
      target = scored[0].q; tx = target.x + target.vx * .38; tz = target.z + target.vz * .38;
      if (mode === 'through') { tx = target.x + this.dir[p.team] * 6.0 + target.vx * .3; tz = target.z + (target.vz || 0) * .3; }
      const dist = Math.hypot(tx - p.x, tz - p.z);
      speed = clamp((mode === 'through' ? 11 : 9) + dist * .44 + p.data.stats.passing * .03, 11.5, mode === 'through' ? 27 : 25);
    }
    if (this.kickoffPassRequired) loft = true; // chip the kickoff pass over the first pressing line
    const dist = Math.hypot(tx - p.x, tz - p.z);
    const err = ((99 - p.data.stats.passing) / 100) * (0.55 + dist * .035) * (mode === 'through' ? 1.0 : .7) * (1.25 - acc * .35);
    const perpX = -((tz - p.z) / (dist || 1)), perpZ = (tx - p.x) / (dist || 1);
    const off = (Math.random() - .5) * 2 * err; tx += perpX * off; tz += perpZ * off;
    this.kickBall(p, tx, tz, { target, speed, loft, kind: 'pass', vy: mode === 'cross' ? undefined : 0 });
    if (this.kickoffPassRequired) { this.kickoffPassRequired = false; const s = this.players.find(q => q.team === p.team && !q.isGK); if (s) this.selected = s === p ? target : s; }
    this.selected = target; this.emitToast(mode === 'through' ? 'STEILPASS' : mode === 'cross' ? 'FLANKE' : 'PASS');
    this.emitHud(true); return true;
  }
  userShoot(p) {
    const dir = this.dir[p.team], goalX = dir * FIELD.halfX;
    let aimZ = clamp(-p.z * .24 + this.input.z * 2.2, -3.35, 3.35);
    if (Math.abs(p.z) < 2 && Math.abs(this.input.z) < .2) aimZ = (Math.random() < .5 ? -1 : 1) * clamp(1.1 + Math.random() * 2.0, 1.1, 3.2);
    const distToGoal = Math.hypot(goalX - p.x, aimZ - p.z), skill = clamp((p.data.stats.shooting - 50) / 50, 0, 1);
    const err = (1 - skill * .55) * (1.2 + distToGoal * .025) + clamp(distToGoal - 28, 0, 25) * .03;
    aimZ = clamp(aimZ + (Math.random() - .5) * 2 * err * .55, -4.4, 4.4);
    const power = clamp(22.5 + p.data.stats.shooting * .105 + Math.min(6, distToGoal * .07), 24, 35);
    const vy = clamp(.8 + Math.min(4.4, distToGoal * .045) + (Math.random() - .5) * .6, .7, 5.4);
    this.kickBall(p, goalX + dir * .9, aimZ, { speed: power, vy, isShot: true, kind: 'kick' });
    this.exciteBoost = Math.max(this.exciteBoost, .45); this.shake = Math.max(this.shake, .12);
    this.emitToast('SCHUSS'); this.emit('shot', { team: p.team, user: true }); this.emitHud(true); return true;
  }
  userTackle(p) {
    if (p.tackleCooldown > 0 || p.slideTimer > 0) return;
    if (this.ball.owner === p) { this.emitToast('BALL AM FUSS'); return; }
    p.tackleCooldown = .95; p.slideTimer = .52; p.slideWon = false;
    const len = Math.hypot(p.vx, p.vz);
    if (len > .5) { p.slideDirX = p.vx / len; p.slideDirZ = p.vz / len; }
    else { p.slideDirX = Math.sin(p.facing); p.slideDirZ = Math.cos(p.facing); }
    p.facing = Math.atan2(p.slideDirX, p.slideDirZ); p.actionLock = .64; p.model.play('slide', 1);
    this.emit('tackle', { team: p.team, user: true });
  }
  giveBall(player) {
    if (!player) return;
    const b = this.ball; b.owner = player; b.lastTouch = player; b.lastTouchTeam = player.team; b.vx = 0; b.vy = 0; b.vz = 0; b.passTarget = null; b.isShot = false; b.inNet = false; b.netState = false; b.pickupLock = .12;
    player.pickupCooldown = .4; player.holdTimer = 0; player.aiDecision = .22 + Math.random() * .25;
    if (this.aiSetPiece && this.aiSetPiece.player !== player) this.aiSetPiece = null;
    if (player.team === this.userSide && !player.isGK) this.selected = player;
    else { const n = this.nearestUserOutfielder(player.x, player.z); if (n) this.selected = n; }
    this.emitHud(true);
  }
  stealBall(defender, victim) {
    if (!defender || !victim) return;
    victim.pickupCooldown = .8; defender.pickupCooldown = .3; this.ball.pickupLock = .1; this.ball.owner = defender; this.ball.lastTouch = defender; this.ball.lastTouchTeam = defender.team; this.ball.passTarget = null; this.ball.isShot = false; this.ball.vx = 0; this.ball.vz = 0; this.ball.vy = 0; defender.holdTimer = 0; defender.aiDecision = .28 + Math.random() * .25;
    this.aiSetPiece = null; this.kickoffPassRequired = false;
    if (defender.team === this.userSide && !defender.isGK) this.selected = defender;
    else { const n = this.nearestUserOutfielder(defender.x, defender.z); if (n) this.selected = n; }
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
    Object.assign(b, { x, y: R, z, owner: taker, lastTouch: taker, lastTouchTeam: team, passTarget: null, passTeam: team, vx: 0, vy: 0, vz: 0, pickupLock: .35 });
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
      p.vx = 0; p.vz = 0; p.speed = 0; p.slideTimer = 0; p.actionLock = 0; p.holdTimer = 0; p.model.clearAction();
      if (p.team === team) { p.celebrateTimer = 3.1; p.model.play('celebrate', 1); } else p.celebrateTimer = 0;
    }
    this.kickoffPassRequired = false; this.aiSetPiece = null; this.exciteBoost = .4; this.shake = .6; this.ring.visible = false;
    this.emit('goal', {
      team, ownGoal, scorer: ownGoal ? null : (scorer ? { name: scorer.data.name, number: scorer.data.number } : null),
      ownScorer: ownGoal && b.lastTouch ? { name: b.lastTouch.data.name, number: b.lastTouch.data.number } : null,
      score: [...this.score], minute: this.minute, userSide: this.userSide, half: this.half
    });
    this.emitHud(true);
  }
  beginHalftime() {
    this.state = 'halftime'; this.halftimeTimer = 2.6; this.minute = 45;
    this.kickoffPassRequired = false; this.aiSetPiece = null; this.goalCelebration = null; this.ring.visible = false;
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
    this.kickoffPassRequired = false; this.aiSetPiece = null; this.goalCelebration = null; this.ring.visible = false;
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
  checkPickups() {
    const b = this.ball;
    if (b.owner || this.state !== 'live' || b.pickupLock > 0) return;
    const speed = Math.hypot(b.vx, b.vz);
    let best = null, bestD = Infinity;
    for (const p of this.players) {
      if (p.pickupCooldown > 0 || p.celebrateTimer > 0) continue;
      const dist = Math.hypot(b.x - p.x, b.z - p.z);
      if (p.isGK) {
        const reach = p.model.action === 'dive' ? 2.05 : 1.28;
        if (dist < reach && b.y < 2.3 && dist < bestD) { best = p; bestD = dist; }
        continue;
      }
      if (b.y > 1.5) continue;
      const isTarget = !!(b.passTarget && b.passTarget === p && b.passTeam === p.team);
      if (b.isShot && speed > 19) continue;
      if (p.team === b.passTeam && b.passTarget && !isTarget && speed > 8) continue;
      if (p.team !== b.passTeam && speed > 10) {
        // fast passes can only be cut out when the defender is right on the ball or in its path
        const along = ((b.x - p.x) * b.vx + (b.z - p.z) * b.vz) / (speed || 1);
        if (along < -.35) continue;
      }
      const reach = p.slideTimer > 0 ? 1.05 : isTarget ? 1.08 : (p.team === b.passTeam ? .98 : (speed > 10 ? .44 : .74));
      if (dist < reach && dist < bestD) { best = p; bestD = dist; }
    }
    if (best) {
      const wasGK = best.isGK;
      this.giveBall(best);
      if (wasGK) {
        best.holdTimer = 1.15; best.keeperReady = true;
        this.emitToast(best.team === this.userSide ? 'DEIN TORWART HAT DEN BALL' : 'TORWART HÄLT');
        this.emit('save', { team: best.team });
      }
      return;
    }
    if (b.isShot && speed > 19 && b.y < 1.9) {
      for (const p of this.players) {
        if (p.isGK || p.pickupCooldown > 0 || p === b.lastTouch) continue;
        if (Math.hypot(b.x - p.x, b.z - p.z) < .62) {
          p.pickupCooldown = .22; b.lastTouch = p; b.lastTouchTeam = p.team; b.passTeam = p.team; b.passTarget = null; b.isShot = false; b.pickupLock = .12;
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
    let s = (5.8 + p.data.stats.pace * .028) * scale;
    if (sprint && p.stamina > .06) s *= 1.30;
    return s;
  }
  applySteer(p, dx, dz, maxSpeed, dt, sprinting = false) {
    const mag = Math.hypot(dx, dz), hasInput = mag > .05;
    const desX = dx * maxSpeed, desZ = dz * maxSpeed;
    const k = Math.min(1, dt * (hasInput ? 13 : 17));
    p.vx += (desX - p.vx) * k; p.vz += (desZ - p.vz) * k;
    p.x += p.vx * dt; p.z += p.vz * dt;
    const bx = FIELD.halfX - .35, bz = FIELD.halfZ - .35;
    if (p.x > bx) { p.x = bx; if (p.vx > 0) p.vx = 0; }
    if (p.x < -bx) { p.x = -bx; if (p.vx < 0) p.vx = 0; }
    if (p.z > bz) { p.z = bz; if (p.vz > 0) p.vz = 0; }
    if (p.z < -bz) { p.z = -bz; if (p.vz < 0) p.vz = 0; }
    p.speed = Math.hypot(p.vx, p.vz);
    if (hasInput && p.speed > .55) {
      const ta = Math.atan2(p.vx, p.vz);
      p.facing += shortAngle(p.facing, ta) * Math.min(1, dt * 11);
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
    if (!p || p.team !== this.userSide || p.isGK) {
      p = this.nearestUserOutfielder(this.ball.x, this.ball.z); this.selected = p; if (!p) return;
    }
    if (p.celebrateTimer > 0) return;
    if (this.handleSlideMotion(p, dt)) return;
    if (this.restartLock > 0 || (this.kickoffPassRequired && p === this.kickoffTaker)) { this.applySteer(p, 0, 0, 0, dt, false); return; }
    const ix = this.input.x, iz = this.input.z, mag = Math.hypot(ix, iz);
    if (mag < .08) { this.applySteer(p, 0, 0, 0, dt, false); return; }
    const wantSprint = this.input.sprint && p.stamina > .06 && mag > .35;
    const scale = this.ball.owner === p ? .94 : .97;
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
    let aimZ = clamp((Math.random() * 2 - 1) * 3.15 + (Math.random() - .5) * p.z * .12, -3.7, 3.7);
    const dist = Math.hypot(goalX - p.x, aimZ - p.z), skill = clamp((p.data.stats.shooting - 50) / 50, 0, 1);
    const err = (1 - skill * .55) * (1.1 + dist * .03) * (1.25 - this.ai.shoot * .35);
    aimZ = clamp(aimZ + (Math.random() - .5) * 2 * err * .5, -4.2, 4.2);
    const power = clamp(22.5 + p.data.stats.shooting * .105 + Math.min(5, dist * .07), 24, 35);
    const vy = clamp(.7 + Math.min(3.9, dist * .045) + (Math.random() - .5) * .7, .6, 5.2);
    this.kickBall(p, goalX, aimZ, { speed: power, vy, isShot: true, kind: 'kick' });
    this.exciteBoost = Math.max(this.exciteBoost, .35);
    this.emit('shot', { team: p.team, user: p.team === this.userSide });
    this.emitToast(p.team === this.userSide ? 'SCHUSS' : 'GEGNER SCHIESST');
  }
  updateGoalkeeperAI(gk, dt) {
    const b = this.ball, dir = this.dir[gk.team], ownGoalX = -dir * FIELD.halfX, lineX = ownGoalX + dir * 1.55;
    gk.keeperReady = true;
    const speed = Math.hypot(b.vx, b.vz), towardOwn = b.vx * ownGoalX > 0;
    if (!b.owner && b.isShot && towardOwn && speed > 15 && Math.abs(b.x - ownGoalX) < 20 && gk.diveTimer <= 0 && !gk.diveArmed) {
      gk.diveArmed = true; gk.diveTimer = .85;
      const rz = Math.sign(b.z - gk.z) || 1, localRightZ = -Math.sin(gk.facing);
      gk.model.play('dive', rz * localRightZ >= 0 ? 1 : -1);
    }
    if (!b.isShot || b.owner) gk.diveArmed = false;
    let tx = lineX, tz = clamp(b.z * .32, -3.1, 3.1);
    const distGoal = Math.abs(b.x - ownGoalX), inFront = (b.x - ownGoalX) * dir > -1;
    if (!b.owner && distGoal < 12 && inFront && Math.abs(b.z) < 8) { tx = b.x + b.vx * .18; tz = b.z + b.vz * .18; }
    else if (b.owner && b.owner.team !== gk.team && distGoal < 19 && Math.abs(b.z) < 12) { tx = ownGoalX + dir * clamp(distGoal * .28, 1.6, 4.5); tz = clamp(b.z * .65, -3.2, 3.2); }
    else if (distGoal < 34 && Math.abs(b.z) < 20) tz = clamp(b.z * .48, -3.4, 3.4);
    if (gk.diveTimer > 0) return;
    tx = clamp(tx, -FIELD.halfX + 1.2, FIELD.halfX - 1.2); tz = clamp(tz, -6, 6);
    this.moveToward(gk, tx, tz, 1.0, false, dt, .16);
    if (Math.hypot(b.x - gk.x, b.z - gk.z) > .55) {
      const ta = Math.atan2(b.x - gk.x, b.z - gk.z);
      gk.facing += shortAngle(gk.facing, ta) * Math.min(1, dt * 7);
    }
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
    if (b.passTarget === p && !b.owner) { this.moveToward(p, b.x + b.vx * .3, b.z + b.vz * .3, 1.03, p.stamina > .2, dt, .1); return; }
    if (ctx.holdBack) {
      const tx = clamp(dir * (p.baseX + b.x * .18), -FIELD.halfX + 2, FIELD.halfX - 2);
      const tz = clamp(p.baseZ + b.z * .12, -FIELD.halfZ + 2, FIELD.halfZ - 2);
      this.moveToward(p, tx, tz, .86, false, dt, .5); return;
    }
    if (attacking) {
      const possess = !!b.owner;
      if (!b.owner && !b.passTarget && ctx.chaser[p.team] === p) {
        this.moveToward(p, b.x + b.vx * .2, b.z + b.vz * .2, .98, p.stamina > .15, dt, .1); return;
      }
      const shift = possess ? 5 : 2.5;
      let tx = dir * (p.baseX + b.x * .3 + shift);
      let tz = p.baseZ + b.z * .22;
      const push = (p.role === 'FW' ? 10 : p.role === 'MF' ? 5 : 0) * (possess ? 1 : .55);
      tx += dir * push;
      if (p.role === 'MF' && Math.abs(p.baseZ) > 14) tz = p.baseZ * .9 + b.z * .12;
      if (p.role === 'FW') tz = p.baseZ * .62 + b.z * .12 + Math.sin(this.time * .7 + p.idx) * 2.6;
      if (p.role === 'FW' && possess) tx = dir * (FIELD.halfX - 13 - Math.abs(p.baseZ) * .3) + dir * Math.sin(this.time * .5 + p.idx) * 2.4;
      // drift away from nearby markers so the carrier always has an open outlet
      let nearOpp = null, nearD = 99;
      for (const q of this.players) {
        if (q.team === p.team || q.isGK) continue;
        const d = Math.hypot(q.x - tx, q.z - tz); if (d < nearD) { nearD = d; nearOpp = q; }
      }
      if (nearOpp && nearD < 2.7) {
        const ax = tx - nearOpp.x, az = tz - nearOpp.z, al = Math.hypot(ax, az) || 1, k = (2.7 - nearD) * 1.7;
        tx += ax / al * k; tz += az / al * k;
      }
      tx = clamp(tx, -FIELD.halfX + 2, FIELD.halfX - 2); tz = clamp(tz, -FIELD.halfZ + 2, FIELD.halfZ - 2);
      this.moveToward(p, tx, tz, .9, false, dt, .55); return;
    }
    if (ctx.presser[p.team] === p) {
      const target = b.owner || b;
      if (b.owner && b.owner.team !== p.team) {
        const owner = b.owner, dist = Math.hypot(owner.x - p.x, owner.z - p.z);
        if (dist < 1.35) {
          const ta = Math.atan2(owner.x - p.x, owner.z - p.z);
          p.facing += shortAngle(p.facing, ta) * Math.min(1, dt * 12);
          if (p.tackleCooldown <= 0) this.aiAttemptSteal(p, owner);
          this.applySteer(p, 0, 0, 0, dt, false); return;
        }
        if (dist > 1.9 && dist < 4.4 && p.tackleCooldown <= 0 && p.slideTimer <= 0 && Math.random() < dt * 2.0) {
          p.tackleCooldown = 1.15; p.slideTimer = .46; p.slideWon = false;
          p.slideDirX = (owner.x - p.x) / dist; p.slideDirZ = (owner.z - p.z) / dist; p.facing = Math.atan2(p.slideDirX, p.slideDirZ);
          p.model.clearAction(); p.model.play('slide', 1);
          this.handleSlideMotion(p, dt); return;
        }
      }
      this.moveToward(p, target.x + (target.vx || 0) * .14, target.z + (target.vz || 0) * .14, .95, p.stamina > .1, dt, .1);
      return;
    }
    if (!b.owner && !b.passTarget && Math.hypot(b.x - p.x, b.z - p.z) < 8) {
      this.moveToward(p, b.x + b.vx * .2, b.z + b.vz * .2, .95, p.stamina > .2, dt, .12); return;
    }
    let tx = dir * (p.baseX + b.x * .3 - 3), tz = p.baseZ + b.z * .22 + Math.sin(this.time * .8 + p.aiJitter) * .35;
    tx = clamp(tx, -FIELD.halfX + 2, FIELD.halfX - 2); tz = clamp(tz, -FIELD.halfZ + 2, FIELD.halfZ - 2);
    this.moveToward(p, tx, tz, .86, false, dt, .7);
  }
  updateAI(dt) {
    const b = this.ball;
    const attackingTeam = b.owner ? b.owner.team : (b.passTarget ? b.passTarget.team : (b.lastTouchTeam ?? 0));
    const holdBack = this.kickoffPassRequired;
    const presser = [null, null], chaser = [null, null];
    for (const team of [0, 1]) {
      const out = this.players.filter(p => p.team === team && !p.isGK && !(team === this.userSide && p === this.selected));
      const target = b.owner || b;
      const sortedPress = out.slice().sort((a, c) => Math.hypot(a.x - target.x, a.z - target.z) - Math.hypot(c.x - target.x, c.z - target.z));
      presser[team] = sortedPress[0] || null;
      const sortedBall = out.slice().sort((a, c) => Math.hypot(a.x - b.x, a.z - b.z) - Math.hypot(c.x - b.x, c.z - b.z));
      chaser[team] = sortedBall[0] || null;
    }
    for (const p of this.players) {
      if (p === this.selected && p.team === this.userSide) continue;
      if (p.celebrateTimer > 0) continue;
      if (b.owner === p) this.updateAIBallCarrier(p, dt);
      else if (p.isGK) this.updateGoalkeeperAI(p, dt);
      else this.updateAIOffBall(p, dt, { attackingTeam, holdBack, presser, chaser });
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
    for (const p of this.players) {
      p.model.group.position.set(p.x, 0, p.z);
      p.model.group.rotation.y = p.facing;
      p.model.update(dt, live ? p.speed : 0, { keeperReady: p.keeperReady !== false });
    }
    const sel = this.selected;
    if (sel) {
      this.ring.position.set(sel.x, .05, sel.z);
      const s = 1 + Math.sin(this.time * 5) * .06;
      this.ring.scale.set(s, s, 1);
    }
  }
  updateCamera(dt, snap = false) {
    if (this.mode === 'menu' || !this.home) {
      this.menuT = (this.menuT || 0) + dt;
      const a = Math.sin(this.menuT * .075) * .72;
      const px = Math.sin(a) * 54, py = 23.5 + Math.sin(this.menuT * .11) * 1.4, pz = 44 - Math.abs(Math.sin(a)) * 5;
      const tx = Math.sin(a) * 16, ty = 1.2, tz = -7;
      if (!this.menuCamReady || snap) { this.camPos.set(px, py, pz); this.camTarget.set(tx, ty, tz); this.camFov = 52; this.menuCamReady = true; this.camReady = false; }
      else {
        const k = Math.min(1, dt * 1.4);
        this.camPos.x += (px - this.camPos.x) * k; this.camPos.y += (py - this.camPos.y) * k; this.camPos.z += (pz - this.camPos.z) * k;
        this.camTarget.x += (tx - this.camTarget.x) * k; this.camTarget.y += (ty - this.camTarget.y) * k; this.camTarget.z += (tz - this.camTarget.z) * k;
        this.camFov += (52 - this.camFov) * k;
      }
      this.camera.position.copy(this.camPos); this.camera.lookAt(this.camTarget);
      if (Math.abs(this.camera.fov - this.camFov) > .02) { this.camera.fov = this.camFov; this.camera.updateProjectionMatrix(); }
      return;
    }
    const b = this.ball, cam = this.settings.camera || 'Dynamisch';
    let px, py, pz, tx, ty, tz, fov;
    if (cam === 'Broadcast') {
      px = clamp(b.x * .28, -14, 14); py = 24; pz = 48;
      tx = clamp(b.x * .55, -30, 30); ty = .4; tz = clamp(b.z * .48 + 2, -12, 20); fov = 44;
    } else if (cam === 'Nah') {
      px = clamp(b.x * .62, -23, 23); py = 11.5; pz = 35.5;
      tx = clamp(b.x * .9, -42, 42); ty = .7; tz = clamp(b.z * .7 + 2, -20, 26); fov = 45;
    } else {
      px = clamp(b.x * .45, -18, 18); py = 20.6; pz = 46;
      tx = clamp(b.x * .78 + this.dir[this.userSide] * 2, -36, 36); ty = .6; tz = clamp(b.z * .58 + 3, -16, 23); fov = 43;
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
