/* Procedural articulated 3D football player: detailed anatomy, fabric kits, faces, hair and blended animations */
import * as THREE from '../vendor/three.module.min.js';

const SKIN = ['#f1c7a2', '#dfab7d', '#c78d5f', '#a06a43', '#7a4d2f', '#57341f'];
const HAIR = ['#15120f', '#2f2018', '#573720', '#b48a56', '#9c9c9e'];
const BOOTS = ['#f4f6f8', '#101214', '#ff3b52', '#ffd23f', '#53d7ff'];

let faceTexCache = {}, faceMatCache = {}, kitMatCache = {}, clothBump = null, shortsMatCache = {}, sockMatCache = {}, numMatCache = {}, badgeMatCache = {};

const G = {
  torso: new THREE.CapsuleGeometry(.22, .34, 6, 14),
  shoulder: new THREE.SphereGeometry(.095, 10, 8),
  shorts: new THREE.CylinderGeometry(.185, .225, .28, 12),
  thigh: new THREE.CapsuleGeometry(.088, .25, 4, 9), shin: new THREE.CapsuleGeometry(.07, .25, 4, 9),
  foot: new THREE.CapsuleGeometry(.07, .15, 4, 9).rotateX(Math.PI / 2).scale(1.08, .72, 1),
  sole: new THREE.BoxGeometry(.1, .026, .29),
  upperArm: new THREE.CapsuleGeometry(.06, .19, 4, 9), forearm: new THREE.CapsuleGeometry(.05, .21, 4, 9),
  sleeve: new THREE.CylinderGeometry(.071, .073, .115, 10),
  neck: new THREE.CylinderGeometry(.062, .078, .14, 10), head: new THREE.SphereGeometry(.155, 20, 16),
  face: new THREE.PlaneGeometry(.232, .205), nose: new THREE.ConeGeometry(.024, .06, 8).rotateX(Math.PI / 2),
  ear: new THREE.SphereGeometry(.034, 8, 6),
  hand: new THREE.SphereGeometry(.058, 9, 7), num: new THREE.PlaneGeometry(.3, .3), badge: new THREE.PlaneGeometry(.088, .102), sponsor: new THREE.PlaneGeometry(.17, .052),
  stripe: new THREE.BoxGeometry(.018, .235, .11),
  hairShort: new THREE.SphereGeometry(.163, 18, 12, 0, Math.PI * 2, 0, Math.PI * .56),
  hairBuzz: new THREE.SphereGeometry(.159, 18, 10, 0, Math.PI * 2, 0, Math.PI * .48),
  hairAfro: new THREE.SphereGeometry(.19, 16, 12),
  hairLong: new THREE.CapsuleGeometry(.11, .2, 4, 10),
  hairMohawk: new THREE.BoxGeometry(.085, .11, .27)
};
const std = (color, rough = .78) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: .02 });
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function makeCanvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; }
function faceTexture(skin, face) {
  const key = skin + '-' + face; if (faceTexCache[key]) return faceTexCache[key];
  const c = makeCanvas(256, 256, ctx => {
    ctx.clearRect(0, 0, 256, 256);
    const dark = ['#2b1a11', '#15110e', '#3d6a55', '#4b2c18'][face % 4];
    const brow = [ '#3a2416', '#18120e', '#6a4a2a', '#22160f' ][face % 4];
    // subtle cheek / jaw shading
    let g = ctx.createRadialGradient(128, 118, 8, 128, 128, 118);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.78, 'rgba(120,65,35,.05)'); g.addColorStop(1, 'rgba(70,35,20,.16)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(128, 140, 96, 108, 0, 0, Math.PI * 2); ctx.fill();
    // brows + eyes
    for (const ex of [86, 170]) {
      const side = ex < 128 ? -1 : 1;
      ctx.strokeStyle = brow; ctx.lineWidth = 6.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(ex - 21, 93 - side * 1.5); ctx.quadraticCurveTo(ex, 85, ex + 21, 92 + side * 1.5); ctx.stroke();
      // eye socket shadow
      ctx.fillStyle = 'rgba(55,30,18,.16)'; ctx.beginPath(); ctx.ellipse(ex, 111, 23, 11, 0, 0, Math.PI * 2); ctx.fill();
      // sclera
      ctx.fillStyle = '#f7f3ea'; ctx.beginPath(); ctx.ellipse(ex, 110, 20, 9.6, 0, 0, Math.PI * 2); ctx.fill();
      // iris / pupil / glint
      ctx.fillStyle = dark; ctx.beginPath(); ctx.arc(ex + 1.5, 110.5, 7.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0a0705'; ctx.beginPath(); ctx.arc(ex + 1.5, 110.5, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.beginPath(); ctx.arc(ex + 4, 108, 1.9, 0, Math.PI * 2); ctx.fill();
      // upper lid
      ctx.strokeStyle = 'rgba(45,25,15,.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ex - 20, 105); ctx.quadraticCurveTo(ex, 97, ex + 20, 105); ctx.stroke();
    }
    // nose bridge & nostrils
    ctx.strokeStyle = 'rgba(85,45,25,.28)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(120, 112); ctx.quadraticCurveTo(116, 132, 121, 143); ctx.moveTo(136, 112); ctx.quadraticCurveTo(140, 132, 135, 143); ctx.stroke();
    ctx.fillStyle = 'rgba(65,32,18,.42)';
    ctx.beginPath(); ctx.ellipse(121, 147, 3.6, 2.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(135, 147, 3.6, 2.5, 0, 0, Math.PI * 2); ctx.fill();
    // mouth: neutral / determined expression
    ctx.strokeStyle = 'rgba(92,37,31,.82)'; ctx.lineWidth = 5.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(101, 183); ctx.quadraticCurveTo(128, 176, 155, 183); ctx.stroke();
    ctx.strokeStyle = 'rgba(190,105,90,.45)'; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(108, 190); ctx.quadraticCurveTo(128, 198, 148, 190); ctx.stroke();
    // chin / stubble for some players
    if (face % 2 === 1) {
      ctx.fillStyle = 'rgba(25,18,13,.16)'; ctx.beginPath(); ctx.ellipse(128, 216, 38, 20, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(30,20,14,.22)'; ctx.beginPath(); ctx.ellipse(128, 180, 27, 7, 0, 0, Math.PI * 2); ctx.fill();
    }
    // cheek blush / skin warmth
    ctx.fillStyle = 'rgba(205,105,85,.10)';
    ctx.beginPath(); ctx.ellipse(75, 148, 20, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(181, 148, 20, 12, 0, 0, Math.PI * 2); ctx.fill();
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; faceTexCache[key] = t; return t;
}
function faceMaterial(skin, face) {
  const key = skin + '-' + face; if (faceMatCache[key]) return faceMatCache[key];
  return faceMatCache[key] = new THREE.MeshStandardMaterial({ map: faceTexture(skin, face), transparent: true, roughness: .74, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 });
}
function getClothBump() {
  if (clothBump) return clothBump;
  const c = makeCanvas(128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 3) { ctx.fillStyle = y % 6 ? 'rgba(255,255,255,.22)' : 'rgba(0,0,0,.18)'; ctx.fillRect(0, y, w, 1.2); }
    for (let i = 0; i < 900; i++) { ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.22)' : 'rgba(0,0,0,.22)'; ctx.fillRect((i * 37) % w, (i * 61) % h, 1.5, 1.5); }
  });
  clothBump = new THREE.CanvasTexture(c); clothBump.wrapS = clothBump.wrapT = THREE.RepeatWrapping; clothBump.repeat.set(5, 5); return clothBump;
}
function kitTexture(team, isGK) {
  return makeCanvas(512, 512, (ctx, w, h) => {
    const p = isGK ? team.colors.gk : team.colors.primary, s = isGK ? '#151b20' : team.colors.secondary;
    ctx.fillStyle = p; ctx.fillRect(0, 0, w, h);
    const pat = isGK ? 'solid' : team.pattern;
    if (pat === 'stripes') { ctx.fillStyle = s; for (let x = 14; x < w; x += 128) ctx.fillRect(x, 0, 56, h); }
    else if (pat === 'hoops') { ctx.fillStyle = s; for (let y = 48; y < h; y += 144) ctx.fillRect(0, y, w, 52); }
    else if (pat === 'halves') { ctx.fillStyle = s; ctx.fillRect(0, 0, w / 2, h); }
    else if (pat === 'sash') { ctx.fillStyle = s; ctx.beginPath(); ctx.moveTo(0, 50); ctx.lineTo(w, 180); ctx.lineTo(w, 264); ctx.lineTo(0, 134); ctx.closePath(); ctx.fill(); }
    else if (pat === 'pinstripes') { ctx.strokeStyle = s; ctx.lineWidth = 8; for (let x = 20; x < w; x += 36) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); } }
    else if (pat === 'checkers') { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) if ((x + y) % 2) { ctx.fillStyle = s; ctx.fillRect(x * 32, y * 32, 32, 32); } }
    // fabric folds and lighting baked into the kit
    const grd = ctx.createLinearGradient(0, 0, w, 0);
    grd.addColorStop(0, 'rgba(0,0,0,.30)'); grd.addColorStop(.28, 'rgba(255,255,255,.10)'); grd.addColorStop(.5, 'rgba(255,255,255,.17)'); grd.addColorStop(.72, 'rgba(255,255,255,.07)'); grd.addColorStop(1, 'rgba(0,0,0,.32)');
    ctx.fillStyle = grd; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 18; i++) {
      const x = (i * 97) % w, a = .035 + (i % 4) * .012;
      const fg = ctx.createLinearGradient(x - 22, 0, x + 22, 0);
      fg.addColorStop(0, 'rgba(0,0,0,0)'); fg.addColorStop(.5, `rgba(0,0,0,${a})`); fg.addColorStop(1, 'rgba(255,255,255,.035)');
      ctx.fillStyle = fg; ctx.fillRect(x - 22, 0, 44, h);
    }
    // woven cloth grain
    ctx.globalAlpha = .07;
    for (let y = 0; y < h; y += 4) { ctx.fillStyle = y % 8 ? '#fff' : '#000'; ctx.fillRect(0, y, w, 1); }
    for (let i = 0; i < 2000; i++) { ctx.fillStyle = i % 2 ? '#fff' : '#000'; ctx.fillRect((i * 97) % w, (i * 53) % h, 1.5, 1.5); }
    ctx.globalAlpha = 1;
    // hem trim
    ctx.fillStyle = isGK ? '#ffffff' : (team.colors.accent || s); ctx.globalAlpha = .55; ctx.fillRect(0, h - 22, w, 9); ctx.globalAlpha = 1;
  });
}
function kitMaterial(team, isGK) {
  const key = team.id + (isGK ? '-gk' : ''); if (kitMatCache[key]) return kitMatCache[key];
  const tex = new THREE.CanvasTexture(kitTexture(team, isGK)); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: .86, metalness: 0, bumpMap: getClothBump(), bumpScale: .014 });
  kitMatCache[key] = mat; return mat;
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
function badgeMaterial(team, isGK) {
  const key = team.id + (isGK ? '-b' : ''); if (badgeMatCache[key]) return badgeMatCache[key];
  const c = makeCanvas(128, 160, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const p = isGK ? team.colors.gk : team.colors.primary, s = isGK ? '#ffffff' : (team.colors.accent || team.colors.secondary);
    const grd = ctx.createLinearGradient(0, 0, 0, h); grd.addColorStop(0, 'rgba(255,255,255,.22)'); grd.addColorStop(1, 'rgba(0,0,0,.18)');
    // shield shape
    ctx.beginPath(); ctx.moveTo(16, 14); ctx.lineTo(112, 14); ctx.lineTo(112, 88); ctx.quadraticCurveTo(108, 130, 64, 150); ctx.quadraticCurveTo(20, 130, 16, 88); ctx.closePath();
    ctx.fillStyle = p; ctx.fill(); ctx.strokeStyle = s; ctx.lineWidth = 8; ctx.stroke();
    ctx.fillStyle = grd; ctx.fill();
    ctx.fillStyle = s; ctx.beginPath(); ctx.moveTo(64, 24); ctx.lineTo(84, 44); ctx.lineTo(64, 64); ctx.lineTo(44, 44); ctx.closePath(); ctx.fill();
    ctx.fillStyle = p; ctx.beginPath(); ctx.arc(64, 44, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = s; ctx.font = '900 34px Arial Black, Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(team.short || team.code || 'FC').slice(0, 3).toUpperCase(), 64, 104, 84);
  });
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return badgeMatCache[key] = new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: .8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
}
function sponsorMaterial(team, isGK) {
  const key = team.id + (isGK ? '-sp' : ''); if (numMatCache[key]) return numMatCache[key];
  const light = isLight(isGK ? team.colors.gk : team.colors.primary);
  const col = light ? 'rgba(12,18,22,.75)' : 'rgba(255,255,255,.78)';
  const c = makeCanvas(256, 80, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h); ctx.font = 'italic 900 48px Arial Black, Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col;
    ctx.fillText((team.short || 'NFC').toUpperCase() + ' 27', w / 2, h / 2 + 3, 236);
  });
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return numMatCache[key] = new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: .85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
}
function isLight(hex) { const c = new THREE.Color(hex); return c.r * .299 + c.g * .587 + c.b * .114 > .56; }
function skinMat(i) { return (skinMat._c || (skinMat._c = SKIN.map(c => std(c, .68))))[i % SKIN.length]; }
function hairMat(i) { return (hairMat._c || (hairMat._c = HAIR.map(c => std(c, .88))))[i % HAIR.length]; }
function shortsMat(team, isGK) {
  const c = isGK ? '#171c22' : team.colors.shorts; return shortsMatCache[c] || (shortsMatCache[c] = new THREE.MeshStandardMaterial({ color: c, roughness: .82, bumpMap: getClothBump(), bumpScale: .008 }));
}
function sockMat(team, isGK) {
  const c = isGK ? team.colors.gk : team.colors.socks; return sockMatCache[c] || (sockMatCache[c] = std(c, .86));
}
function bootMat(i) { return (bootMat._c || (bootMat._c = BOOTS.map(c => std(c, .42))))[i % BOOTS.length]; }
function mesh(geo, mat) { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; return m; }

export class Player3D {
  constructor(data, team, { isGK = false, quality = 'high' } = {}) {
    this.data = data; this.team = team; this.isGK = isGK; this.quality = quality;
    this.group = new THREE.Group(); this.rig = new THREE.Group(); this.group.add(this.rig);
    this.group.userData.playerId = data.id;
    // Realistic proportions: roughly 1.8–2.05 m tall including hair.
    const hs = (data.height / 1.9) * 0.99, bs = clamp(data.build, .88, 1.12);
    this.group.scale.set(hs * (0.94 + bs * .06), hs, hs * (0.94 + bs * .06));
    this.baseScale = hs;
    this.action = null; this.actionTime = 0; this.actionDuration = 0; this.actionSign = 1; this.phase = Math.random() * 6.28;
    this.build();
  }
  build() {
    const d = this.data, team = this.team, skin = skinMat(d.skin), kit = kitMaterial(team, this.isGK);
    const shortsM = shortsMat(team, this.isGK), accentCol = this.isGK ? '#f2f6f8' : (team.colors.accent || team.colors.secondary);
    const accentM = std(accentCol, .72);
    // Torso with layered shoulders and collar
    const torso = mesh(G.torso, kit); torso.position.y = 1.25; torso.scale.set(1.22, 1, .8); this.rig.add(torso); this.torso = torso;
    for (const sx of [-1, 1]) { const sh = mesh(G.shoulder, kit); sh.position.set(sx * .255, 1.555, 0); sh.scale.set(1.08, .82, .96); this.rig.add(sh); }
    const pelvis = mesh(new THREE.SphereGeometry(.2, 12, 8), shortsM); pelvis.position.y = .92; pelvis.scale.set(1.18, .62, .86); this.rig.add(pelvis);
    const shorts = mesh(G.shorts, shortsM); shorts.position.y = .89; shorts.scale.set(1.12, 1, .82); this.rig.add(shorts);
    for (const sx of [-1, 1]) { const st = mesh(G.stripe, accentM); st.position.set(sx * .228, .895, 0); st.scale.set(1, 1, .9); this.rig.add(st); }
    const collar = mesh(new THREE.TorusGeometry(.105, .023, 8, 18), std(this.isGK ? '#171c22' : (team.colors.accent || team.colors.secondary), .8)); collar.rotation.x = Math.PI / 2; collar.position.y = 1.645; this.rig.add(collar);
    const neck = mesh(G.neck, skin); neck.position.y = 1.7; this.rig.add(neck);
    // Head, ears, face and hair
    const headG = new THREE.Group(); headG.position.y = 1.85; this.rig.add(headG); this.head = headG;
    const head = mesh(G.head, skin); head.scale.set(.94, 1.05, .96); headG.add(head);
    const face = new THREE.Mesh(G.face, faceMaterial(d.skin, d.face)); face.position.set(0, -.004, .151); headG.add(face);
    const nose = mesh(G.nose, skin); nose.position.set(0, -.031, .169); headG.add(nose);
    for (const sx of [-1, 1]) { const ear = mesh(G.ear, skin); ear.position.set(sx * .148, -.005, -.004); ear.scale.set(.5, 1.15, .85); headG.add(ear); }
    const hm = hairMat(d.hairColor);
    if (d.hair === 0) { const h = mesh(G.hairShort, hm); h.position.set(0, .032, -.006); h.scale.set(1.02, .97, 1.05); headG.add(h); }
    else if (d.hair === 1) { const h = mesh(G.hairBuzz, hm); h.position.set(0, .027, -.004); h.scale.set(1.0, .82, 1.03); headG.add(h); }
    else if (d.hair === 2) { const h = mesh(G.hairAfro, hm); h.position.set(0, .075, -.025); h.scale.set(1.02, .92, 1.0); headG.add(h); }
    else if (d.hair === 3) { const h = mesh(G.hairShort, hm); h.position.set(0, .032, -.006); h.scale.set(1.02, .98, 1.04); headG.add(h); const l = mesh(G.hairLong, hm); l.position.set(0, -.1, -.125); l.scale.set(1.28, 1, .62); headG.add(l); const fringe = mesh(new THREE.BoxGeometry(.18, .045, .06), hm); fringe.position.set(0, .11, .115); fringe.rotation.x = .25; headG.add(fringe); }
    else if (d.hair === 5) { const h = mesh(G.hairMohawk, hm); h.position.set(0, .148, -.01); h.scale.set(.82, .92, 1); headG.add(h); const b = mesh(G.hairBuzz, hm); b.position.set(0, .026, -.004); b.scale.set(.985, .34, 1.0); b.material = std('#1b1512', .9); headG.add(b); }
    if (d.hair === 4) { const stubble = mesh(G.hairBuzz, hm); stubble.position.set(0, .022, -.006); stubble.scale.set(.985, .3, .985); headG.add(stubble); }
    // Back number, chest badge and sponsor
    const num = new THREE.Mesh(G.num, numberMaterial(d.number, isLight(this.isGK ? team.colors.gk : team.colors.primary)));
    num.position.set(0, 1.33, -.183); num.rotation.y = Math.PI; this.rig.add(num);
    const badge = new THREE.Mesh(G.badge, badgeMaterial(team, this.isGK)); badge.position.set(-.085, 1.4, .178); badge.rotation.y = -.16; this.rig.add(badge);
    const sponsor = new THREE.Mesh(G.sponsor, sponsorMaterial(team, this.isGK)); sponsor.position.set(.008, 1.255, .179); this.rig.add(sponsor);
    // Arms
    this.armL = new THREE.Group(); this.armL.position.set(-.285, 1.52, 0); this.rig.add(this.armL);
    this.armR = new THREE.Group(); this.armR.position.set(.285, 1.52, 0); this.rig.add(this.armR);
    for (const [grp, side] of [[this.armL, -1], [this.armR, 1]]) {
      const upper = mesh(G.upperArm, kit); upper.position.y = -.16; grp.add(upper);
      const sleeve = mesh(G.sleeve, kit); sleeve.position.y = -.06; grp.add(sleeve);
      const cuff = mesh(new THREE.TorusGeometry(.068, .012, 5, 12), accentM); cuff.rotation.x = Math.PI / 2; cuff.position.y = -.118; grp.add(cuff);
      const elbow = new THREE.Group(); elbow.position.y = -.32; grp.add(elbow);
      const fore = mesh(G.forearm, skin); fore.position.y = -.16; elbow.add(fore);
      const hand = mesh(G.hand, this.isGK ? std('#f4f6f8', .58) : skin); hand.position.y = -.33; hand.scale.set(.9, 1.18, .82); elbow.add(hand);
      if (side < 0) { this.elbowL = elbow; this.handL = hand; } else { this.elbowR = elbow; this.handR = hand; }
      if (d.captain && side < 0) { const band = mesh(new THREE.CylinderGeometry(.078, .078, .052, 12), std(team.colors.accent || '#ffd23f', .55)); band.position.y = -.158; grp.add(band); }
    }
    // Legs
    this.legL = new THREE.Group(); this.legL.position.set(-.108, .92, 0); this.rig.add(this.legL);
    this.legR = new THREE.Group(); this.legR.position.set(.108, .92, 0); this.rig.add(this.legR);
    for (const [grp, side] of [[this.legL, -1], [this.legR, 1]]) {
      const thigh = mesh(G.thigh, skin); thigh.position.y = -.21; grp.add(thigh);
      const shortLeg = mesh(new THREE.CylinderGeometry(.103, .107, .16, 10), shortsM); shortLeg.position.y = -.075; grp.add(shortLeg);
      const knee = new THREE.Group(); knee.position.y = -.43; grp.add(knee);
      const shin = mesh(G.shin, sockMat(team, this.isGK)); shin.position.y = -.2; knee.add(shin);
      const sockBand = mesh(new THREE.CylinderGeometry(.075, .075, .07, 10), std(this.isGK ? '#ffffff' : (team.colors.accent || team.colors.secondary), .8)); sockBand.position.y = -.05; knee.add(sockBand);
      const foot = mesh(G.foot, bootMat(d.boot)); foot.position.set(0, -.405, .065); foot.scale.set(1, .8, 1.05); knee.add(foot);
      const sole = mesh(G.sole, std('#15181c', .55)); sole.position.set(0, -.444, .05); knee.add(sole);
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
    const durations = {
      kick: .38, pass: .31, through: .34, clear: .46, shot: .38, skill: .44, slide: .62, tackle: .5,
      dive: .66, diveLow: .64, diveHigh: .68, catch: .58, celebrate: 2.1, dejected: 3.2, header: .5
    };
    this.action = action; this.actionDuration = durations[action] || .36; this.actionTime = this.actionDuration; this.actionSign = sign >= 0 ? 1 : -1;
  }
  clearAction() { this.action = null; this.actionTime = 0; }
  setBalls() { /* reserved */ }
  update(dt, speed = 0, opts = {}) {
    const run = clamp(speed / 6, 0, 1.7), sprint = clamp((speed - 6.2) / 2.2, 0, 1);
    const moving = speed > .12;
    this.phase += dt * (speed > .12 ? (5.0 + speed * 1.55 + sprint * 1.9) : 1.4);
    const p = this.phase, t = performance.now() / 1000;
    const dribbling = !!opts.dribbling;
    if (this.action) {
      this.actionTime -= dt;
      if (this.actionTime <= 0) { this.action = null; this.actionTime = 0; }
    }
    const a = this.action;
    const prog = a ? clamp(1 - this.actionTime / this.actionDuration, 0, 1) : 0;

    // ----- target pose (defaults = idle / run cycle) -----
    let rigX = 0, rigY = 0, rigZ = 0, rigPX = 0, rigPY = 0, rigPZ = 0;
    let aLx = 0, aLy = 0, aLz = -.1, aRx = 0, aRy = 0, aRz = .1;
    let eLx = -.28, eRx = -.28, lLx = 0, lLy = 0, lLz = 0, lRx = 0, lRy = 0, lRz = 0;
    let kLx = .08, kRx = .08, hX = 0, hY = 0, hZ = 0;

    if (!a) {
      if (!moving) {
        const idle = Math.sin(t * 1.9 + this.phase * .4), br = Math.sin(t * 1.3 + this.phase);
        rigPY = idle * .006;
        rigZ = br * .012;
        rigX = .015;
        aLx = br * .035; aRx = -br * .035;
        aLz = -.12 - br * .015; aRz = .12 + br * .015;
        kLx = .07 + idle * .012; kRx = .07 - idle * .012;
        if (this.isGK) {
          const ready = opts.keeperReady === false ? 0 : 1;
          rigPY -= .055 * ready; rigX += .1 * ready;
          lLx = -.16 * ready; lRx = .16 * ready; kLx = .3 * ready; kRx = .3 * ready;
          lLz = -.1 * ready; lRz = .1 * ready;
          aLx = -.55 * ready; aRx = -.55 * ready; aLz = -.72 * ready; aRz = .72 * ready;
          eLx = -.95 * ready; eRx = -.95 * ready;
          if (opts.hasBall) { aLx = -1.15; aRx = -1.15; aLz = .35; aRz = -.35; eLx = -1.0; eRx = -1.0; rigX = .06; }
        }
      } else {
        const s = Math.sin(p), c = Math.cos(p);
        const amp = .5 + run * .4 + sprint * .12 + (dribbling ? .05 : 0);
        lLx = -s * amp; lRx = s * amp;
        kLx = Math.max(.05, Math.sin(p - .86)) * (.62 + run * .62 + sprint * .25 + (dribbling ? .12 : 0));
        kRx = Math.max(.05, Math.sin(p + Math.PI - .86)) * (.62 + run * .62 + sprint * .25 + (dribbling ? .12 : 0));
        aLx = s * amp * .8; aRx = -s * amp * .8;
        aLz = -.14 - sprint * .08; aRz = .14 + sprint * .08;
        eLx = -.42 - run * .48 - sprint * .24; eRx = -.42 - run * .48 - sprint * .24;
        rigX = .035 + run * .055 + sprint * .1 + (dribbling ? .03 : 0);
        rigY = -s * .09 * run;
        rigZ = c * .022 * run;
        rigPY = Math.abs(c) * .03 * run - (dribbling ? .025 : 0);
        // subtle ball-touch stab while dribbling
        if (dribbling) { lRx += Math.sin(p * 2) * .11; kRx += Math.max(0, Math.cos(p * 2)) * .1; }
        if (this.isGK) { aLx -= .25; aRx -= .25; aLz -= .3; aRz += .3; rigX += .06; }
      }
    } else if (a === 'kick' || a === 'shot') {
      const wind = prog < .3 ? prog / .3 : 1, swing = prog < .3 ? 0 : (prog - .3) / .7;
      const sw = Math.sin(swing * Math.PI), follow = swing > .62 ? (swing - .62) / .38 : 0;
      lRx = wind * .95 - sw * 1.35 - follow * .5;
      kRx = prog < .3 ? .25 + wind * 1.12 : Math.max(.05, .95 * (1 - swing * 2.1));
      lLx = -.2 - follow * .25; kLx = .26 + follow * .1;
      rigX = .06 + swing * .12 - follow * .05; rigY = -sw * .3;
      rigPY = .015 * sw;
      aLx = -.85 * sw - .15; aRx = .55 * sw; aLz = -.5; aRz = .45;
      eLx = -.75; eRx = -.55;
      hX = .08;
    } else if (a === 'pass' || a === 'through') {
      const strong = a === 'through' ? 1.15 : .88;
      const wind = prog < .32 ? prog / .32 : 1, swing = prog < .32 ? 0 : (prog - .32) / .68;
      const sw = Math.sin(swing * Math.PI), follow = swing > .68 ? (swing - .68) / .32 : 0;
      lRx = wind * .55 * strong - sw * .95 * strong - follow * .3;
      kRx = prog < .32 ? .2 + wind * .7 : Math.max(.05, .58 * (1 - swing * 2.4));
      lLx = -.15; kLx = .28;
      rigX = .07 + sw * .06; rigY = -sw * .26 * strong;
      aLx = -.55 * sw; aRx = .35 * sw; aLz = -.42; aRz = .36;
      eLx = -.65; eRx = -.5;
      hY = -sw * .08;
    } else if (a === 'clear') {
      const wind = prog < .34 ? prog / .34 : 1, swing = prog < .34 ? 0 : (prog - .34) / .66;
      const sw = Math.sin(swing * Math.PI), follow = swing > .65 ? (swing - .65) / .35 : 0;
      lRx = wind * 1.08 - sw * 1.55 - follow * .55;
      kRx = prog < .34 ? .22 + wind * 1.22 : Math.max(.05, 1.05 * (1 - swing * 2.1));
      lLx = -.26 - follow * .3; kLx = .32;
      rigX = .02 + wingLean(swing) * .2; rigY = -sw * .32;
      aLx = -1.0 * sw; aRx = .7 * sw; aLz = -.55; aRz = .52;
      eLx = -.8; eRx = -.6;
    } else if (a === 'header') {
      const jump = Math.sin(clamp(prog * 1.05, 0, 1) * Math.PI);
      const wind = prog < .34 ? prog / .34 : 1, snap = prog < .34 ? 0 : (prog - .34) / .66;
      const ns = Math.sin(snap * Math.PI);
      rigPY = jump * .34; rigX = -.2 * wind + ns * .48 + .06;
      rigZ = 0;
      lLx = -.5 * jump - .15; lRx = .38 * jump + .1; kLx = .55 + .35 * jump; kRx = .45 + .35 * jump;
      aLx = -.55 * ns; aRx = -.55 * ns; aLz = -.85 * jump - .15; aRz = .85 * jump + .15;
      eLx = -.45; eRx = -.45;
      hX = -.25 * wind + ns * .58;
    } else if (a === 'slide' || a === 'tackle') {
      const out = Math.sin(Math.min(1, prog * 1.04) * Math.PI);
      const slideAmp = a === 'tackle' ? .78 : 1;
      rigPY = -.33 * out * slideAmp; rigPZ = .24 * out * slideAmp;
      rigX = -.6 * out * slideAmp; rigZ = .14 * this.actionSign * out;
      lRx = -1.35 * out * slideAmp; kRx = .18 * out;
      lLx = -.55 * out; kLx = 1.15 * out; lLz = -.18 * out;
      aLx = -1.0 * out; aRx = .8 * out; aLz = -.7 * out; aRz = .85 * out;
      eLx = -.5; eRx = -.4;
      hX = -.15 * out;
    } else if (a === 'dive' || a === 'diveLow' || a === 'diveHigh') {
      const s = this.actionSign, high = a === 'diveHigh' || (a === 'dive' && opts.high);
      const out = Math.sin(Math.min(1, prog * 1.02) * Math.PI);
      const ext = Math.min(1, prog * 2.6);
      rigPX = .5 * s * out; rigPY = (high ? .46 : .14) * out; rigPZ = .14 * out;
      rigZ = -(high ? 1.34 : 1.2) * s * out * ext;
      rigX = (high ? -.14 : .1) * out;
      aLx = -.18; aRx = -.18;
      aLz = s * (high ? 2.05 : 2.25); aRz = s * (high ? 2.55 : 2.2);
      eLx = -.08; eRx = -.08;
      if (high) { lLx = -.25 * out; lRx = .18 * out; kLx = .35 * out; kRx = .22 * out; }
      else { lLx = -.12 * out; lRx = .22 * out; kLx = .28 * out; kRx = .5 * out; }
      hZ = s * .25 * out;
    } else if (a === 'catch') {
      const kIn = Math.sin(clamp(prog * 1.4, 0, 1) * Math.PI * .5);
      rigX = .06; rigPY = -.05 * kIn;
      aLx = -1.35 * kIn; aRx = -1.35 * kIn; aLz = .42 * kIn; aRz = -.42 * kIn;
      eLx = -1.15 * kIn; eRx = -1.15 * kIn;
      lLx = -.16; lRx = .16; kLx = .3; kRx = .3;
    } else if (a === 'skill') {
      const s = this.actionSign, w = Math.sin(prog * Math.PI), w2 = Math.sin(prog * Math.PI * 2);
      rigZ = s * .3 * w; rigY = s * .45 * w; rigX = .12 * w; rigPY = -.06 * w;
      lLx = s * .75 * w; lRx = -s * .55 * w; kLx = .55 * w + .08; kRx = .4 * w + .08;
      aLx = s * .55 * w; aRx = -s * .55 * w; aLz = -.55 * w - .12; aRz = .55 * w + .12;
      eLx = -.6; eRx = -.6;
      hY = -s * w2 * .22;
    } else if (a === 'celebrate') {
      const b = Math.abs(Math.sin(p * 2.1)), pump = Math.sin(p * 4.2);
      rigPY = b * .13; rigX = -.06;
      aLx = -2.55 + pump * .18; aRx = -2.55 - pump * .18;
      aLz = -.36 + Math.sin(p * 2) * .12; aRz = .36 - Math.sin(p * 2) * .12;
      eLx = -.35; eRx = -.35;
      lLx = Math.sin(p * 2.1) * .22; lRx = -Math.sin(p * 2.1) * .22;
      kLx = .25; kRx = .25;
      hX = -.12;
    } else if (a === 'dejected') {
      const slump = Math.min(1, prog * 3.2);
      const sway = Math.sin(prog * Math.PI * 2.5);
      rigX = .14 * slump; rigZ = sway * .03; rigPY = -.035 * slump;
      aLx = -2.05 * slump; aRx = -2.05 * slump;
      aLz = .62 * slump; aRz = -.62 * slump;
      eLx = -1.65 * slump; eRx = -1.65 * slump;
      hX = .42 * slump; hZ = sway * .1;
      lLx = -.08 * slump; lRx = .06 * slump; kLx = .18 * slump + .07; kRx = .16 * slump + .07;
    }

    // ----- smooth blending between all poses -----
    const k = 1 - Math.exp(-dt * (a ? 24 : (moving ? 15 : 7)));
    lerpRot(this.rig, rigX, rigY, rigZ, k);
    this.rig.position.x += (rigPX - this.rig.position.x) * k;
    this.rig.position.y += (rigPY - this.rig.position.y) * k;
    this.rig.position.z += (rigPZ - this.rig.position.z) * k;
    lerpRot(this.armL, aLx, aLy, aLz, k); lerpRot(this.armR, aRx, aRy, aRz, k);
    lerpRot(this.elbowL, eLx, 0, 0, k); lerpRot(this.elbowR, eRx, 0, 0, k);
    lerpRot(this.legL, lLx, lLy, lLz, k); lerpRot(this.legR, lRx, lRy, lRz, k);
    lerpRot(this.kneeL, kLx, 0, 0, k); lerpRot(this.kneeR, kRx, 0, 0, k);
    lerpRot(this.head, hX, hY, hZ, k);
  }
  dispose() { this.group.parent?.remove(this.group); }
}
function lerpRot(obj, x, y, z, k) {
  obj.rotation.x += (x - obj.rotation.x) * k;
  obj.rotation.y += (y - obj.rotation.y) * k;
  obj.rotation.z += (z - obj.rotation.z) * k;
}
function wingLean(x) { return Math.sin(x * Math.PI); }
