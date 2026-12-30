/* Procedural articulated 3D football player with real limbs, face, hair, kit and animations */
import * as THREE from '../vendor/three.module.min.js';

const SKIN = ['#f1c7a2', '#dfab7d', '#c78d5f', '#a06a43', '#7a4d2f', '#57341f'];
const HAIR = ['#15120f', '#2f2018', '#573720', '#b48a56', '#9c9c9e'];
const BOOTS = ['#f4f6f8', '#101214', '#ff3b52', '#ffd23f', '#53d7ff'];
const FACE_COLORS = ['#2b1a11', '#15110e'];

let faceTexCache = {}, faceMatCache = {}, kitMatCache = {}, kitTexCache = {}, shortsMatCache = {}, sockMatCache = {}, numMatCache = {};
const G = {
  torso: new THREE.CapsuleGeometry(.22, .34, 5, 10), shorts: new THREE.CylinderGeometry(.185, .225, .28, 10),
  thigh: new THREE.CapsuleGeometry(.088, .25, 3, 7), shin: new THREE.CapsuleGeometry(.07, .25, 3, 7),
  foot: new THREE.CapsuleGeometry(.07, .15, 3, 7).rotateX(Math.PI / 2).scale(1.08, .72, 1),
  upperArm: new THREE.CapsuleGeometry(.06, .19, 3, 7), forearm: new THREE.CapsuleGeometry(.05, .21, 3, 7),
  neck: new THREE.CylinderGeometry(.062, .075, .13, 8), head: new THREE.SphereGeometry(.155, 16, 12),
  face: new THREE.PlaneGeometry(.225, .2), nose: new THREE.ConeGeometry(.024, .06, 6).rotateX(Math.PI / 2),
  hand: new THREE.SphereGeometry(.06, 7, 6), num: new THREE.PlaneGeometry(.3, .3),
  hairShort: new THREE.SphereGeometry(.163, 14, 9, 0, Math.PI * 2, 0, Math.PI * .56),
  hairBuzz: new THREE.SphereGeometry(.159, 14, 8, 0, Math.PI * 2, 0, Math.PI * .48),
  hairAfro: new THREE.SphereGeometry(.19, 14, 10),
  hairLong: new THREE.CapsuleGeometry(.11, .2, 3, 8),
  hairMohawk: new THREE.BoxGeometry(.085, .11, .27)
};
const std = (color, rough = .78) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: .02 });

function makeCanvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; }
function getFaceTexture(skin, face) {
  const key = skin + '-' + face; if (faceTexCache[key]) return faceTexCache[key];
  const c = makeCanvas(128, 128, ctx => {
    ctx.clearRect(0, 0, 128, 128);
    const dark = FACE_COLORS[face % 2], brow = skin >= 3 ? '#1b120d' : '#5b3a22';
    ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.beginPath(); ctx.ellipse(64, 100, 20, 5, 0, 0, Math.PI * 2); ctx.fill();
    for (const ex of [43, 85]) {
      ctx.fillStyle = '#f7f4ec'; ctx.beginPath(); ctx.ellipse(ex, 58, 11, 5.6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = dark; ctx.beginPath(); ctx.arc(ex + 1, 59, 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex + 2.4, 57.5, 1.2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = brow; ctx.lineWidth = 3.2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(ex - 10, 47); ctx.lineTo(ex + 10, 45); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(70,25,20,.65)'; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(50, 94); ctx.quadraticCurveTo(64, 100, 78, 94); ctx.stroke();
    ctx.fillStyle = 'rgba(85,40,25,.16)'; ctx.beginPath(); ctx.ellipse(64, 76, 6, 10, 0, 0, Math.PI * 2); ctx.fill();
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; faceTexCache[key] = t; return t;
}
function faceMaterial(skin, face) {
  const key = skin + '-' + face; if (faceMatCache[key]) return faceMatCache[key];
  return faceMatCache[key] = new THREE.MeshStandardMaterial({ map: getFaceTexture(skin, face), transparent: true, roughness: .72, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
}
function kitTexture(team, isGK) {
  return makeCanvas(256, 256, (ctx, w, h) => {
    const p = isGK ? team.colors.gk : team.colors.primary, s = isGK ? '#151b20' : team.colors.secondary;
    ctx.fillStyle = p; ctx.fillRect(0, 0, w, h);
    const pat = isGK ? 'solid' : team.pattern;
    if (pat === 'stripes') { ctx.fillStyle = s; for (let x = 8; x < w; x += 64) ctx.fillRect(x, 0, 28, h); }
    else if (pat === 'hoops') { ctx.fillStyle = s; for (let y = 24; y < h; y += 72) ctx.fillRect(0, y, w, 26); }
    else if (pat === 'halves') { ctx.fillStyle = s; ctx.fillRect(0, 0, w / 2, h); }
    else if (pat === 'sash') { ctx.fillStyle = s; ctx.beginPath(); ctx.moveTo(0, 25); ctx.lineTo(w, 90); ctx.lineTo(w, 132); ctx.lineTo(0, 67); ctx.closePath(); ctx.fill(); }
    else if (pat === 'pinstripes') { ctx.strokeStyle = s; ctx.lineWidth = 4; for (let x = 10; x < w; x += 18) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); } }
    else if (pat === 'checkers') { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if ((x + y) % 2) { ctx.fillStyle = s; ctx.fillRect(x * 32, y * 32, 32, 32); } }
    const grd = ctx.createLinearGradient(0, 0, w, 0); grd.addColorStop(0, 'rgba(0,0,0,.22)'); grd.addColorStop(.35, 'rgba(255,255,255,.09)'); grd.addColorStop(.62, 'rgba(255,255,255,.16)'); grd.addColorStop(1, 'rgba(0,0,0,.25)');
    ctx.fillStyle = grd; ctx.fillRect(0, 0, w, h);
    ctx.globalAlpha = .055; for (let i = 0; i < 550; i++) { ctx.fillStyle = i % 2 ? '#fff' : '#000'; ctx.fillRect((i * 97) % w, (i * 53) % h, 1.5, 1.5); }
    ctx.globalAlpha = 1;
  });
}
function kitMaterial(team, isGK) {
  const key = team.id + (isGK ? '-gk' : ''); if (kitMatCache[key]) return kitMatCache[key];
  const tex = new THREE.CanvasTexture(kitTexture(team, isGK)); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; kitTexCache[key] = tex;
  return kitMatCache[key] = new THREE.MeshStandardMaterial({ map: tex, roughness: .84, metalness: 0 });
}
function numberMaterial(number, light) {
  const key = number + (light ? '-l' : '-d'); if (numMatCache[key]) return numMatCache[key];
  const c = makeCanvas(128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h); ctx.font = '900 ' + (String(number).length > 1 ? 75 : 88) + 'px Arial Black, Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = 8; ctx.strokeStyle = light ? 'rgba(0,0,0,.55)' : 'rgba(255,255,255,.62)'; ctx.strokeText(String(number), w / 2, h / 2 + 4);
    ctx.fillStyle = light ? '#ffffff' : '#111111'; ctx.fillText(String(number), w / 2, h / 2 + 4);
  });
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return numMatCache[key] = new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: .9, depthWrite: false });
}
function isLight(hex) { const c = new THREE.Color(hex); return c.r * .299 + c.g * .587 + c.b * .114 > .56; }
function skinMat(i) { return (skinMat._c || (skinMat._c = SKIN.map(c => std(c, .72))))[i % SKIN.length]; }
function hairMat(i) { return (hairMat._c || (hairMat._c = HAIR.map(c => std(c, .86))))[i % HAIR.length]; }
function shortsMat(team, isGK) { const c = isGK ? '#171c22' : team.colors.shorts; return shortsMatCache[c] || (shortsMatCache[c] = std(c, .8)); }
function sockMat(team, isGK) { const c = isGK ? team.colors.gk : team.colors.socks; return sockMatCache[c] || (sockMatCache[c] = std(c, .84)); }
function bootMat(i) { return (bootMat._c || (bootMat._c = BOOTS.map(c => std(c, .45))))[i % BOOTS.length]; }
function mesh(geo, mat) { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; return m; }

export class Player3D {
  constructor(data, team, { isGK = false, quality = 'high' } = {}) {
    this.data = data; this.team = team; this.isGK = isGK; this.quality = quality;
    this.group = new THREE.Group(); this.rig = new THREE.Group(); this.group.add(this.rig);
    this.group.userData.playerId = data.id;
    const hs = (data.height / 1.9) * 1.12, bs = data.build;
    this.group.scale.set(hs * bs, hs, hs * bs);
    this.baseScale = hs;
    this.action = null; this.actionTime = 0; this.actionDuration = 0; this.actionSign = 1; this.phase = Math.random() * 6.28;
    this.build();
  }
  build() {
    const d = this.data, team = this.team, skin = skinMat(d.skin), kit = kitMaterial(team, this.isGK);
    const torso = mesh(G.torso, kit); torso.position.y = 1.25; torso.scale.set(1.22, 1, .8); this.rig.add(torso); this.torso = torso;
    const shorts = mesh(G.shorts, shortsMat(team, this.isGK)); shorts.position.y = .89; shorts.scale.set(1.12, 1, .82); this.rig.add(shorts);
    const collar = mesh(new THREE.TorusGeometry(.105, .022, 6, 14), std(this.isGK ? '#171c22' : team.colors.secondary, .8)); collar.rotation.x = Math.PI / 2; collar.position.y = 1.645; this.rig.add(collar);
    const neck = mesh(G.neck, skin); neck.position.y = 1.7; this.rig.add(neck);
    const headG = new THREE.Group(); headG.position.y = 1.85; this.rig.add(headG); this.head = headG;
    const head = mesh(G.head, skin); head.scale.set(.94, 1.04, .96); headG.add(head);
    const face = new THREE.Mesh(G.face, faceMaterial(d.skin, d.face)); face.position.set(0, -.005, .146); headG.add(face);
    const nose = mesh(G.nose, skin); nose.position.set(0, -.03, .162); headG.add(nose);
    // hair styles: 0 short, 1 buzz, 2 afro, 3 long, 4 bald, 5 mohawk
    const hm = hairMat(d.hairColor);
    if (d.hair === 0) { const h = mesh(G.hairShort, hm); h.position.set(0, .03, -.006); h.scale.set(1.02, .96, 1.04); headG.add(h); }
    else if (d.hair === 1) { const h = mesh(G.hairBuzz, hm); h.position.set(0, .025, -.004); h.scale.set(1.0, .82, 1.02); headG.add(h); }
    else if (d.hair === 2) { const h = mesh(G.hairAfro, hm); h.position.set(0, .075, -.025); h.scale.set(1.02, .9, 1.0); headG.add(h); }
    else if (d.hair === 3) { const h = mesh(G.hairShort, hm); h.position.set(0, .03, -.006); headG.add(h); const l = mesh(G.hairLong, hm); l.position.set(0, -.09, -.12); l.scale.set(1.25, 1, .62); headG.add(l); }
    else if (d.hair === 5) { const h = mesh(G.hairMohawk, hm); h.position.set(0, .145, -.01); h.scale.set(.82, .9, 1); headG.add(h); }
    if (d.hair === 4) { const stubble = mesh(G.hairBuzz, hm); stubble.position.set(0, .022, -.006); stubble.scale.set(.985, .3, .985); headG.add(stubble); }
    // back number
    const num = new THREE.Mesh(G.num, numberMaterial(d.number, isLight(this.isGK ? team.colors.gk : team.colors.primary)));
    num.position.set(0, 1.32, -.181); num.rotation.y = Math.PI; this.rig.add(num);
    // arms
    this.armL = new THREE.Group(); this.armL.position.set(-.285, 1.52, 0); this.rig.add(this.armL);
    this.armR = new THREE.Group(); this.armR.position.set(.285, 1.52, 0); this.rig.add(this.armR);
    for (const [grp, side] of [[this.armL, -1], [this.armR, 1]]) {
      const upper = mesh(G.upperArm, kit); upper.position.y = -.16; upper.castShadow = true; grp.add(upper);
      const elbow = new THREE.Group(); elbow.position.y = -.32; grp.add(elbow);
      const fore = mesh(G.forearm, skin); fore.position.y = -.16; elbow.add(fore);
      const hand = mesh(G.hand, this.isGK ? std('#f4f6f8', .6) : skin); hand.position.y = -.33; hand.scale.set(.9, 1.15, .8); elbow.add(hand);
      if (side < 0) { this.elbowL = elbow; this.handL = hand; } else { this.elbowR = elbow; this.handR = hand; }
      const sleeve = mesh(new THREE.CylinderGeometry(.071, .071, .11, 8), kit); sleeve.position.y = -.055; grp.add(sleeve);
      if (d.captain && side < 0) { const band = mesh(new THREE.CylinderGeometry(.076, .076, .05, 8), std(team.colors.accent || '#ffd23f', .6)); band.position.y = -.15; grp.add(band); }
    }
    // legs
    this.legL = new THREE.Group(); this.legL.position.set(-.108, .92, 0); this.rig.add(this.legL);
    this.legR = new THREE.Group(); this.legR.position.set(.108, .92, 0); this.rig.add(this.legR);
    for (const [grp, side] of [[this.legL, -1], [this.legR, 1]]) {
      const thigh = mesh(G.thigh, skin); thigh.position.y = -.21; grp.add(thigh);
      const shortLeg = mesh(new THREE.CylinderGeometry(.103, .107, .16, 8), shortsMat(team, this.isGK)); shortLeg.position.y = -.075; grp.add(shortLeg);
      const knee = new THREE.Group(); knee.position.y = -.43; grp.add(knee);
      const shin = mesh(G.shin, sockMat(team, this.isGK)); shin.position.y = -.2; knee.add(shin);
      const sockBand = mesh(new THREE.CylinderGeometry(.074, .074, .07, 8), std(this.isGK ? '#ffffff' : team.colors.secondary, .8)); sockBand.position.y = -.05; knee.add(sockBand);
      const foot = mesh(G.foot, bootMat(d.boot)); foot.position.set(0, -.405, .065); foot.scale.set(1, .8, 1.05); knee.add(foot);
      if (side < 0) { this.kneeL = knee; this.footL = foot; } else { this.kneeR = knee; this.footR = foot; }
    }
    this.resetPose();
  }
  resetPose() {
    this.rig.rotation.set(0, 0, 0); this.rig.position.set(0, 0, 0);
    this.armL.rotation.set(0, 0, -.1); this.armR.rotation.set(0, 0, .1);
    this.elbowL.rotation.set(-.28, 0, 0); this.elbowR.rotation.set(-.28, 0, 0);
    this.legL.rotation.set(0, 0, 0); this.legR.rotation.set(0, 0, 0);
    this.kneeL.rotation.set(.08, 0, 0); this.kneeR.rotation.set(.08, 0, 0);
    this.head.rotation.set(0, 0, 0);
  }
  play(action, sign = 1) {
    const durations = { kick: .36, pass: .3, slide: .62, dive: .78, celebrate: 1.9, header: .4 };
    this.action = action; this.actionDuration = durations[action] || .35; this.actionTime = this.actionDuration; this.actionSign = sign;
  }
  clearAction() { this.action = null; this.actionTime = 0; }
  setBalls(ballPos) { /* head look handled by engine via rotation */ }
  update(dt, speed = 0, opts = {}) {
    const run = Math.min(1.8, speed / 6), sprint = THREE.MathUtils.clamp((speed - 6.2) / 2.2, 0, 1);
    this.phase += dt * (speed > .12 ? (5.2 + speed * 1.55 + sprint * 1.7) : 1.5);
    const p = this.phase, t = performance.now() / 1000;
    this.resetPose();
    if (this.action) {
      this.actionTime -= dt;
      if (this.actionTime <= 0) this.action = null;
    }
    if (this.action === 'kick' || this.action === 'pass' || this.action === 'header') {
      const prog = 1 - this.actionTime / this.actionDuration;
      const wind = prog < .32 ? prog / .32 : 1, swing = prog < .32 ? 0 : (prog - .32) / .68;
      const amp = this.action === 'pass' ? .85 : 1.25;
      const kickAngle = (wind * .95 - Math.sin(swing * Math.PI) * (1.2 * amp) - (swing > .7 ? (swing - .7) * .4 : 0));
      this.legR.rotation.x = kickAngle;
      this.kneeR.rotation.x = prog < .32 ? .35 + wind * 1.15 : Math.max(0, .9 * (1 - swing * 2.2));
      this.legL.rotation.x = -.22; this.kneeL.rotation.x = .32;
      this.armL.rotation.x = -.75 * amp; this.armR.rotation.x = .65 * amp; this.armL.rotation.z = -.45; this.armR.rotation.z = .42;
      this.elbowL.rotation.x = -.7; this.elbowR.rotation.x = -.6;
      this.rig.rotation.y = Math.sin(prog * Math.PI) * .25 * this.actionSign; this.rig.rotation.x = .08 + swing * .08;
      return;
    }
    if (this.action === 'slide') {
      const prog = 1 - this.actionTime / this.actionDuration, out = Math.sin(Math.min(1, prog * 1.05) * Math.PI);
      this.rig.position.y = -0.34 * out; this.rig.position.z = .22 * out; this.rig.rotation.x = -.62 * out; this.rig.rotation.z = .12 * this.actionSign * out;
      this.legR.rotation.x = -1.32 * out; this.kneeR.rotation.x = .16 * out;
      this.legL.rotation.x = -.55 * out; this.kneeL.rotation.x = 1.15 * out;
      this.armL.rotation.x = -1.0 * out; this.armR.rotation.x = .8 * out; this.armL.rotation.z = -.65 * out; this.armR.rotation.z = .8 * out;
      return;
    }
    if (this.action === 'dive') {
      const prog = 1 - this.actionTime / this.actionDuration, out = Math.sin(Math.min(1, prog) * Math.PI);
      const s = this.actionSign;
      this.rig.rotation.z = -1.15 * s * out; this.rig.position.y = .18 * out; this.rig.position.x = .25 * s * out;
      this.armL.rotation.x = -2.75; this.armR.rotation.x = -2.75; this.armL.rotation.z = 1.55 * s; this.armR.rotation.z = 1.55 * s;
      this.legL.rotation.x = -.15; this.legR.rotation.x = .2; this.kneeL.rotation.x = .3; this.kneeR.rotation.x = .25;
      return;
    }
    if (this.action === 'celebrate') {
      const b = Math.abs(Math.sin(p * 2.1));
      this.rig.position.y = b * .11; this.rig.rotation.x = -.08;
      this.armL.rotation.x = -2.65 + Math.sin(p * 3) * .2; this.armR.rotation.x = -2.65 - Math.sin(p * 3) * .2;
      this.armL.rotation.z = -.38 + Math.sin(p * 2) * .12; this.armR.rotation.z = .38 - Math.sin(p * 2) * .12;
      this.elbowL.rotation.x = -.35; this.elbowR.rotation.x = -.35;
      this.legL.rotation.x = Math.sin(p * 2.1) * .22; this.legR.rotation.x = -Math.sin(p * 2.1) * .22; this.kneeL.rotation.x = .25; this.kneeR.rotation.x = .25;
      return;
    }
    const moving = speed > .12;
    if (!moving) {
      const idle = Math.sin(t * 1.8 + this.phase);
      this.rig.position.y = idle * .006; this.rig.rotation.z = Math.sin(t * 1.1 + this.phase) * .012;
      this.armL.rotation.x = Math.sin(t * 1.3 + this.phase) * .035; this.armR.rotation.x = -Math.sin(t * 1.3 + this.phase) * .035;
      this.kneeL.rotation.x = .07 + idle * .015; this.kneeR.rotation.x = .07 - idle * .015;
      if (this.isGK) {
        const ready = opts.keeperReady === false ? 0 : 1;
        this.armL.rotation.z = -0.62 * ready; this.armR.rotation.z = .62 * ready; this.armL.rotation.x = -.35 * ready; this.armR.rotation.x = -.35 * ready;
        this.elbowL.rotation.x = -.85 * ready; this.elbowR.rotation.x = -.85 * ready;
        this.kneeL.rotation.x = .18 * ready; this.kneeR.rotation.x = .18 * ready; this.rig.position.y = -.045 * ready;
        this.legL.rotation.z = -.07 * ready; this.legR.rotation.z = .07 * ready;
      }
      return;
    }
    const amp = .55 + run * .42 + sprint * .13;
    const s = Math.sin(p), c = Math.cos(p);
    this.legL.rotation.x = -s * amp; this.legR.rotation.x = s * amp;
    this.kneeL.rotation.x = Math.max(0.04, Math.sin(p - .9)) * (.72 + run * .68 + sprint * .28);
    this.kneeR.rotation.x = Math.max(0.04, Math.sin(p + Math.PI - .9)) * (.72 + run * .68 + sprint * .28);
    this.armL.rotation.x = s * amp * .82; this.armR.rotation.x = -s * amp * .82;
    this.armL.rotation.z = -.13 - sprint * .06; this.armR.rotation.z = .13 + sprint * .06;
    this.elbowL.rotation.x = -.38 - run * .48 - sprint * .25; this.elbowR.rotation.x = -.38 - run * .48 - sprint * .25;
    this.rig.rotation.x = .035 + run * .055 + sprint * .1;
    this.rig.rotation.z = c * .02 * run;
    this.rig.position.y = Math.abs(c) * .028 * run;
  }
  dispose() { this.group.parent?.remove(this.group); }
}
