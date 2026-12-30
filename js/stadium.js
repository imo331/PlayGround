/* Modern floodlit 3D stadium: textured pitch, real goals/nets, four stands, roofs, screens, tunnel, dugouts, flags */
import * as THREE from '../vendor/three.module.min.js';
import { Crowd } from './crowd.js';

export const FIELD = { halfX: 52.5, halfZ: 34, goalHalf: 3.66, goalHeight: 2.44, goalDepth: 2.0 };

function makePitchTextures(maxAniso) {
  const W = 2048, H = 1328;
  const c = document.createElement('canvas'); c.width = W; c.height = H; const ctx = c.getContext('2d');
  const bands = 14;
  for (let i = 0; i < bands; i++) {
    ctx.fillStyle = i % 2 ? '#1e8049' : '#237f4c'; ctx.fillRect(Math.floor(i * W / bands), 0, Math.ceil(W / bands) + 1, H);
  }
  const grd = ctx.createLinearGradient(0, 0, W, H);
  grd.addColorStop(0, 'rgba(210,255,220,.12)'); grd.addColorStop(.45, 'rgba(0,0,0,0)'); grd.addColorStop(1, 'rgba(0,15,10,.18)');
  ctx.fillStyle = grd; ctx.fillRect(0, 0, W, H);
  let s = 0x27a1; const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  for (let i = 0; i < 62000; i++) {
    const x = rnd() * W, y = rnd() * H, len = 2 + rnd() * 8;
    ctx.strokeStyle = rnd() < .5 ? 'rgba(190,255,190,' + (.06 + rnd() * .14) + ')' : 'rgba(0,35,15,' + (.06 + rnd() * .15) + ')';
    ctx.lineWidth = .7 + rnd() * 1.3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rnd() - .5) * 3, y - len); ctx.stroke();
  }
  const sx = W / 105, sy = H / 68, px = x => x * sx, py = y => y * sy;
  ctx.strokeStyle = 'rgba(247,255,249,.94)'; ctx.fillStyle = 'rgba(247,255,249,.94)'; ctx.lineWidth = 6; ctx.lineJoin = 'round';
  const rect = (x, y, w, h) => ctx.strokeRect(px(x), py(y), w * sx, h * sy);
  const m = .35;
  rect(m, m, 105 - m * 2, 68 - m * 2);
  ctx.beginPath(); ctx.moveTo(px(52.5), py(m)); ctx.lineTo(px(52.5), py(68 - m)); ctx.stroke();
  ctx.beginPath(); ctx.arc(px(52.5), py(34), 9.15 * sx, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(px(52.5), py(34), 5, 0, Math.PI * 2); ctx.fill();
  for (const side of [0, 1]) {
    const gx = side ? 105 - m : m, dir = side ? -1 : 1;
    rect(gx, 34 - 20.16, dir * 16.5, 40.32);
    rect(gx, 34 - 9.16, dir * 5.5, 18.32);
    const spotX = gx + dir * 11;
    ctx.beginPath(); ctx.arc(px(spotX), py(34), 5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(px(spotX), py(34), 9.15 * sx, dir > 0 ? -0.93 : Math.PI - 0.93, dir > 0 ? 0.93 : Math.PI + 0.93); ctx.stroke();
    const cornerX = side ? 105 - m : m;
    for (const cz of [m, 68 - m]) { ctx.beginPath(); ctx.arc(px(cornerX), py(cz), 1 * sx, 0, Math.PI * 2); ctx.stroke(); }
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso; tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  // bump / grass grain map
  const bc = document.createElement('canvas'); bc.width = 256; bc.height = 256; const bctx = bc.getContext('2d');
  bctx.fillStyle = '#808080'; bctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2800; i++) { bctx.strokeStyle = i % 2 ? 'rgba(255,255,255,.28)' : 'rgba(0,0,0,.28)'; bctx.beginPath(); const x = rnd() * 256, y = rnd() * 256; bctx.moveTo(x, y); bctx.lineTo(x + (rnd() - .5) * 4, y - 3 - rnd() * 6); bctx.stroke(); }
  const bump = new THREE.CanvasTexture(bc); bump.wrapS = bump.wrapT = THREE.RepeatWrapping; bump.repeat.set(18, 12);
  return { map: tex, bump };
}
function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function box(w, h, d, mat, x, y, z) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m; }

export class Stadium {
  constructor(scene, renderer) {
    this.scene = scene; this.renderer = renderer; this.group = new THREE.Group(); scene.add(this.group);
    this.aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    this.time = 0; this.home = null; this.away = null; this.score = [0, 0]; this.minute = 0;
    this.cornerFlags = []; this.screenTex = null; this.boardTex = null;
    this.buildSky(); this.buildLights(); this.buildField(); this.buildGoals(); this.buildStands(); this.buildScreensAndBoards(); this.buildTechAreas();
    this.crowd = new Crowd(scene);
    this.applyQuality('high');
  }
  buildSky() {
    this.scene.background = new THREE.Color('#050b13');
    this.scene.fog = new THREE.FogExp2(0x07111a, .0036);
    const g = new THREE.BufferGeometry(); const pts = []; let s = 77; const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
    for (let i = 0; i < 460; i++) { const a = rnd() * Math.PI * 2, r = 170 + rnd() * 110, y = 34 + rnd() * 120; pts.push(Math.cos(a) * r, y, Math.sin(a) * r); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    const stars = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xcfe6ff, size: .7, transparent: true, opacity: .7, fog: false, depthWrite: false }));
    this.group.add(stars);
    const moon = new THREE.Mesh(new THREE.SphereGeometry(6, 20, 14), new THREE.MeshBasicMaterial({ color: 0xcfe0ef, fog: false }));
    moon.position.set(-105, 78, -160); this.group.add(moon);
  }
  buildLights() {
    this.scene.add(new THREE.HemisphereLight(0xd7e9ff, 0x163025, 1.05));
    this.scene.add(new THREE.AmbientLight(0xffffff, .22));
    this.key = new THREE.DirectionalLight(0xf3f7ff, 2.65); this.key.position.set(38, 62, 34); this.key.target.position.set(0, 0, 0);
    this.key.castShadow = true; this.key.shadow.mapSize.set(2048, 2048); this.key.shadow.camera.left = -66; this.key.shadow.camera.right = 66; this.key.shadow.camera.top = 64; this.key.shadow.camera.bottom = -64; this.key.shadow.camera.near = 2; this.key.shadow.camera.far = 170; this.key.shadow.bias = -.0004; this.key.shadow.normalBias = .035;
    this.scene.add(this.key, this.key.target);
    const fill = new THREE.DirectionalLight(0x8fc5ff, .72); fill.position.set(-42, 38, -46); this.scene.add(fill);
    const warm = new THREE.DirectionalLight(0xffe6c4, .42); warm.position.set(0, 28, 50); this.scene.add(warm);
    this.spots = [];
    for (const [x, z] of [[-46, -30], [46, -30], [-46, 30], [46, 30]]) {
      const sp = new THREE.SpotLight(0xf5f9ff, 520, 160, .72, .8, 1.4); sp.position.set(x, 25, z); sp.target.position.set(0, 0, 0);
      this.scene.add(sp, sp.target); this.spots.push(sp);
    }
  }
  buildField() {
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(190, 150), new THREE.MeshStandardMaterial({ color: 0x111b20, roughness: 1 }));
    ground.rotation.x = -Math.PI / 2; ground.position.y = -.12; ground.receiveShadow = true; this.group.add(ground);
    const apron = new THREE.Mesh(new THREE.PlaneGeometry(128, 90), new THREE.MeshStandardMaterial({ color: 0x17382b, roughness: .95 }));
    apron.rotation.x = -Math.PI / 2; apron.position.y = -.025; apron.receiveShadow = true; this.group.add(apron);
    const { map, bump } = makePitchTextures(this.aniso);
    const pitchMat = new THREE.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: .1, roughness: .93, metalness: 0 });
    const pitch = new THREE.Mesh(new THREE.PlaneGeometry(105, 68), pitchMat);
    pitch.rotation.x = -Math.PI / 2; pitch.position.y = 0; pitch.receiveShadow = true; this.group.add(pitch); this.pitch = pitch;
    // Subtle surround lettering on the apron
    const apronTex = canvasTexture(1024, 128, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h); ctx.font = '900 58px Arial Black, Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgba(217,255,54,.38)';
      ctx.fillText('NOCTURNE  FC  27', w / 2, h / 2 + 4);
    });
    const apronSign = new THREE.Mesh(new THREE.PlaneGeometry(36, 4.5), new THREE.MeshBasicMaterial({ map: apronTex, transparent: true, depthWrite: false }));
    apronSign.rotation.x = -Math.PI / 2; apronSign.position.set(0, .012, 39.2); this.group.add(apronSign);
    // Grass tufts for close-up detail (quality controlled)
    const count = 2400; const bladeGeo = new THREE.ConeGeometry(.035, .23, 3).translate(0, .115, 0);
    const blades = new THREE.InstancedMesh(bladeGeo, new THREE.MeshLambertMaterial({ color: 0x2a9d57 }), count);
    const dummy = new THREE.Object3D(), col = new THREE.Color(); let s = 9917; const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
    for (let i = 0; i < count; i++) {
      dummy.position.set((rnd() - .5) * 104, 0, (rnd() - .5) * 67); dummy.rotation.y = rnd() * 6.28; const sc = .6 + rnd() * .9; dummy.scale.set(sc, sc, sc); dummy.updateMatrix(); blades.setMatrixAt(i, dummy.matrix);
      col.setHSL(.36 + rnd() * .035, .5 + rnd() * .15, .26 + rnd() * .12); blades.setColorAt(i, col);
    }
    blades.instanceMatrix.needsUpdate = true; blades.receiveShadow = true; blades.frustumCulled = false; this.blades = blades; this.group.add(blades);
  }
  buildGoals() {
    const postMat = new THREE.MeshStandardMaterial({ color: 0xf6f8fa, roughness: .32, metalness: .35 });
    const netTex = canvasTexture(128, 128, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h); ctx.strokeStyle = 'rgba(245,250,255,.9)'; ctx.lineWidth = 3;
      for (let i = 0; i <= 8; i++) { ctx.beginPath(); ctx.moveTo(i * w / 8, 0); ctx.lineTo(i * w / 8, h); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, i * h / 8); ctx.lineTo(w, i * h / 8); ctx.stroke(); }
    });
    netTex.wrapS = netTex.wrapT = THREE.RepeatWrapping; netTex.repeat.set(5, 2);
    const netMat = new THREE.MeshBasicMaterial({ map: netTex, transparent: true, opacity: .62, side: THREE.DoubleSide, depthWrite: false });
    const addCyl = (len, mat, x, y, z, rx = 0, ry = 0, rz = 0, rad = .1) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, len, 10), mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; this.group.add(m); return m;
    };
    for (const side of [-1, 1]) {
      const gx = side * FIELD.halfX, zd = FIELD.goalHalf, gh = FIELD.goalHeight, gd = FIELD.goalDepth;
      for (const z of [-zd, zd]) {
        addCyl(gh, postMat, gx, gh / 2, z, 0, 0, 0, .115);
        addCyl(gh, postMat, gx + side * gd, gh / 2, z, 0, 0, 0, .07);
        addCyl(gh + .05, postMat, gx, gh, z, 0, 0, 0, .06);
      }
      addCyl(zd * 2 + .22, postMat, gx, gh, 0, Math.PI / 2, 0, 0, .115);
      addCyl(zd * 2, postMat, gx + side * gd, gh, 0, Math.PI / 2, 0, 0, .07);
      const back = new THREE.Mesh(new THREE.PlaneGeometry(zd * 2, gh), netMat); back.rotation.y = Math.PI / 2; back.position.set(gx + side * gd, gh / 2, 0); this.group.add(back);
      for (const z of [-zd, zd]) { const s = new THREE.Mesh(new THREE.PlaneGeometry(gd, gh), netMat); s.position.set(gx + side * gd / 2, gh / 2, z); this.group.add(s); }
      const top = new THREE.Mesh(new THREE.PlaneGeometry(gd, zd * 2), netMat); top.rotation.x = -Math.PI / 2; top.position.set(gx + side * gd / 2, gh, 0); this.group.add(top);
    }
  }
  buildStands() {
    const concrete = new THREE.MeshStandardMaterial({ color: 0x2a333a, roughness: .92 });
    const concreteDark = new THREE.MeshStandardMaterial({ color: 0x151d24, roughness: .9 });
    const seatMat = new THREE.MeshStandardMaterial({ color: 0x172a36, roughness: .86 });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x141d25, roughness: .52, metalness: .35, side: THREE.DoubleSide });
    const steel = new THREE.MeshStandardMaterial({ color: 0x66747e, roughness: .38, metalness: .62 });
    const lightStrip = new THREE.MeshBasicMaterial({ color: 0xdcecff });
    const unit = (w, h, d, mat, x, y, z) => { const m = box(w, h, d, mat, x, y, z); this.group.add(m); return m; };
    // Far stand, 16 terraced rows
    for (let i = 0; i < 16; i++) {
      const h = 1.7 + (i + 1) * .98, z = -43.5 - (i + .5) * 1.5;
      unit(150, h, 1.52, i % 3 === 0 ? seatMat : concrete, 0, h / 2, z);
    }
    // End stands left & right, 13 rows each
    for (const side of [-1, 1]) {
      for (let i = 0; i < 13; i++) {
        const h = 1.7 + (i + 1) * .96, x = side * (58.5 + (i + .5) * 1.45);
        unit(1.47, h, 86, i % 3 === 0 ? seatMat : concrete, x, h / 2, 0);
      }
    }
    // Main stand behind broadcast camera (low, 10 rows)
    for (let i = 0; i < 10; i++) {
      const h = 1.55 + (i + 1) * .86, z = 45.5 + (i + .5) * 1.5;
      unit(122, h, 1.52, i % 2 ? concrete : seatMat, 0, h / 2, z);
    }
    // Perimeter walls
    unit(154, 18, .8, concreteDark, 0, 9, -68.2);
    for (const side of [-1, 1]) unit(.8, 15.5, 90, concreteDark, side * 79.8, 7.7, 0);
    unit(124, 11.5, .7, concreteDark, 0, 5.7, 60.9);
    // Corner infill towers / stair cores
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const tower = unit(10, 19, 10, concreteDark, sx * 75, 9.5, sz * 65);
      tower.material = concreteDark;
      unit(7.5, 2.2, .3, lightStrip, sx * 75, 16.4, sz * 58 - sz * .2);
    }
    // Roofs: far, both ends, plus two main-stand wings so the camera stays unobstructed
    unit(158, .7, 31, roofMat, 0, 22.6, -57);
    unit(154, 1.5, .6, roofMat, 0, 21.8, -41.5);
    for (let x = -66; x <= 66; x += 12) unit(.34, .46, 29, steel, x, 21.95, -57);
    for (let x = -64; x <= 64; x += 16) unit(5.2, .15, .36, lightStrip, x, 21.15, -42.35);
    for (const side of [-1, 1]) {
      unit(27, .7, 90, roofMat, side * 68.5, 20.5, 0);
      unit(.6, 1.3, 88, roofMat, side * 55.3, 19.9, 0);
      for (let z = -36; z <= 36; z += 12) unit(26, .4, .34, steel, side * 68.5, 19.95, z);
      unit(.3, .18, 84, lightStrip, side * 55.9, 19.35, 0);
      unit(46, .6, 18, roofMat, side * 45, 16.7, 54.5);
      unit(46, 1.15, .4, roofMat, side * 45, 16.0, 45.6);
      for (let x = 26; x <= 64; x += 9.5) unit(.32, .4, 17, steel, side * x, 16.1, 54.5);
    }
    // Roof support masts
    for (const x of [-68, -34, 34, 68]) unit(.55, 21, .55, steel, x, 10.5, -68);
    for (const side of [-1, 1]) for (const z of [-34, 0, 34]) unit(.55, 20, .55, steel, side * 79.2, 10, z);
    // Floodlight banks on the roof corners with glow sprites
    const glowTex = canvasTexture(128, 128, (ctx, w, h) => { const g = ctx.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.25, 'rgba(205,230,255,.55)'); g.addColorStop(1, 'rgba(180,220,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); });
    for (const [x, z, ry] of [[-58, -42, 0], [58, -42, 0], [-56, 0, Math.PI / 2], [56, 0, -Math.PI / 2]]) {
      const bank = new THREE.Group(); bank.position.set(x, 23.6, z); bank.rotation.y = ry;
      for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) { const lamp = new THREE.Mesh(new THREE.BoxGeometry(1.05, .58, .25), new THREE.MeshBasicMaterial({ color: 0xf5fbff })); lamp.position.set((c - 2) * 1.18, (1 - r) * .68, 0); bank.add(lamp); }
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xdcecff, transparent: true, opacity: .75, blending: THREE.AdditiveBlending, depthWrite: false })); glow.scale.set(13, 9, 1); glow.position.set(0, 0, .3); bank.add(glow);
      this.group.add(bank);
    }
    // Stadium lettering on roof fascia
    const signTex = canvasTexture(1024, 112, (ctx, w, h) => { ctx.clearRect(0, 0, w, h); ctx.font = 'italic 900 72px Arial Black, Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#d9ff36'; ctx.shadowColor = '#d9ff36'; ctx.shadowBlur = 18; ctx.fillText('NOCTURNE  ARENA', w / 2, h / 2 + 4); });
    const signMat = new THREE.MeshBasicMaterial({ map: signTex, transparent: true, depthWrite: false, toneMapped: false });
    const s1 = new THREE.Mesh(new THREE.PlaneGeometry(32, 3.5), signMat); s1.position.set(-45, 22.0, -41.16); this.group.add(s1);
    const signTex2 = canvasTexture(1024, 112, (ctx, w, h) => { ctx.clearRect(0, 0, w, h); ctx.font = 'italic 900 70px Arial Black, Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#71e8ff'; ctx.shadowColor = '#71e8ff'; ctx.shadowBlur = 18; ctx.fillText('THE NIGHT SHIFT', w / 2, h / 2 + 4); });
    const s2 = new THREE.Mesh(new THREE.PlaneGeometry(28, 3.1), new THREE.MeshBasicMaterial({ map: signTex2, transparent: true, depthWrite: false, toneMapped: false })); s2.position.set(46, 22.0, -41.16); this.group.add(s2);
    // Corner flags
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const grp = new THREE.Group(); grp.position.set(sx * FIELD.halfX, 0, sz * FIELD.halfZ);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(.022, .028, 1.65, 7), new THREE.MeshStandardMaterial({ color: 0xf1f4f6, roughness: .4 })); pole.position.y = .825; grp.add(pole);
      const shape = new THREE.Shape(); shape.moveTo(0, 0); shape.lineTo(.58, .19); shape.lineTo(0, .38); shape.closePath();
      const flag = new THREE.Mesh(new THREE.ShapeGeometry(shape), new THREE.MeshStandardMaterial({ color: 0xd9ff36, side: THREE.DoubleSide, roughness: .65 })); flag.position.y = 1.27; grp.add(flag); grp.userData.flag = flag; grp.userData.phase = Math.random() * 6;
      grp.userData.flagMat = flag.material; this.cornerFlags.push(grp); this.group.add(grp);
    }
  }
  buildScreensAndBoards() {
    const sc = document.createElement('canvas'); sc.width = 1024; sc.height = 256; this.screenCtx = sc.getContext('2d');
    this.screenTex = new THREE.CanvasTexture(sc); this.screenTex.colorSpace = THREE.SRGBColorSpace; this.screenTex.anisotropy = this.aniso;
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x0b1116, roughness: .45, metalness: .5 });
    const mainFrame = box(28.4, 7.8, .5, frameMat, 0, 26.4, -56.95); this.group.add(mainFrame);
    const main = new THREE.Mesh(new THREE.PlaneGeometry(27.2, 6.6), new THREE.MeshBasicMaterial({ map: this.screenTex, toneMapped: false })); main.position.set(0, 26.4, -56.66); this.group.add(main);
    for (const side of [-1, 1]) {
      const f = box(.5, 4.3, 15.2, frameMat, side * 55.35, 22.2, 0); this.group.add(f);
      const scr = new THREE.Mesh(new THREE.PlaneGeometry(14.4, 3.5), new THREE.MeshBasicMaterial({ map: this.screenTex, toneMapped: false }));
      scr.position.set(side * 55.05, 22.2, 0); scr.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2; this.group.add(scr);
    }
    // LED perimeter boards
    const bc = document.createElement('canvas'); bc.width = 2048; bc.height = 128; this.boardCtx = bc.getContext('2d');
    this.boardTex = new THREE.CanvasTexture(bc); this.boardTex.colorSpace = THREE.SRGBColorSpace; this.boardTex.anisotropy = this.aniso;
    this.boardMat = new THREE.MeshBasicMaterial({ map: this.boardTex, toneMapped: false });
    const mkBoard = (w, x, y, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 1.05), this.boardMat); m.position.set(x, y, z); m.rotation.y = ry; this.group.add(m); const back = box(w + .3, 1.15, .16, frameMat, x - Math.sin(ry) * .13, y, z - Math.cos(ry) * .13); back.rotation.y = ry; this.group.add(back); };
    mkBoard(107, 0, .58, -35.75, 0);
    mkBoard(107, 0, .58, 35.75, Math.PI);
    mkBoard(72, -56.5, .58, 0, Math.PI / 2);
    mkBoard(72, 56.5, .58, 0, -Math.PI / 2);
    this.drawBoards(); this.drawScoreboard();
  }
  drawBoards() {
    const ctx = this.boardCtx, w = 2048, h = 128; if (!ctx) return;
    const hc = this.home?.colors.primary || '#d9ff36', ac = this.away?.colors.primary || '#71e8ff';
    const items = [this.home?.name.toUpperCase() || 'NOCTURNE FC 27', 'THE NIGHT SHIFT', 'NFC ARENA', this.away?.name.toUpperCase() || 'SAISON 27', 'VOLT ENERGY', 'LIVE  •  27'];
    ctx.fillStyle = '#050b10'; ctx.fillRect(0, 0, w, h);
    const colors = [hc, '#d9ff36', '#0c1720', ac, '#71e8ff', '#0c1720'];
    for (let i = 0; i < 8; i++) {
      const x = i * 256, light = i % 2 === 0;
      ctx.fillStyle = light ? colors[(i / 2) % 2 === 0 ? 0 : 4] || '#d9ff36' : '#0b141b'; ctx.fillRect(x, 0, 256, h);
      ctx.fillStyle = light ? 'rgba(0,0,0,.78)' : 'rgba(240,250,255,.9)'; ctx.font = 'italic 900 38px Arial Black, Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(items[(i + (light ? 0 : 0)) % items.length].slice(0, 16), x + 128, h / 2 + 4, 232);
      ctx.fillStyle = light ? 'rgba(0,0,0,.4)' : 'rgba(217,255,54,.8)'; ctx.fillRect(x, 0, 4, h);
    }
    if (this.boardTex) this.boardTex.needsUpdate = true;
  }
  drawScoreboard() {
    const ctx = this.screenCtx; if (!ctx) return;
    const home = this.home, away = this.away, hc = home?.colors.primary || '#d9ff36', ac = away?.colors.primary || '#71e8ff';
    const g = ctx.createLinearGradient(0, 0, 1024, 256); g.addColorStop(0, '#071018'); g.addColorStop(.5, '#0f1c25'); g.addColorStop(1, '#071018');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 1024, 256);
    ctx.fillStyle = hc; ctx.fillRect(0, 0, 1024, 8); ctx.fillStyle = ac; ctx.fillRect(0, 248, 1024, 8);
    ctx.fillStyle = 'rgba(217,255,54,.75)'; ctx.fillRect(0, 0, 280, 8);
    ctx.textBaseline = 'middle'; ctx.font = 'italic 900 22px Arial Black, Arial'; ctx.textAlign = 'center'; ctx.fillStyle = '#9fb2be'; ctx.fillText('NOCTURNE FC 27  •  NIGHT SHIFT ARENA', 512, 28);
    ctx.textAlign = 'left'; ctx.fillStyle = hc; ctx.font = 'italic 900 48px Arial Black, Arial'; ctx.fillText((home?.short || 'NFC'), 32, 112, 150);
    ctx.fillStyle = '#f1f6f9'; ctx.font = 'italic 900 40px Arial Black, Arial'; ctx.fillText((home?.name || 'NOCTURNE FC').toUpperCase(), 190, 112, 260);
    ctx.textAlign = 'right'; ctx.fillStyle = ac; ctx.font = 'italic 900 48px Arial Black, Arial'; ctx.fillText((away?.short || 'AUS'), 992, 112, 150);
    ctx.fillStyle = '#f1f6f9'; ctx.font = 'italic 900 40px Arial Black, Arial'; ctx.fillText((away?.name || 'AUSWAHL').toUpperCase(), 838, 112, 258);
    ctx.textAlign = 'center'; ctx.fillStyle = '#d9ff36'; ctx.fillRect(392, 58, 240, 130); ctx.fillStyle = '#071018'; ctx.font = 'italic 900 92px Arial Black, Arial'; ctx.fillText(`${this.score[0]} - ${this.score[1]}`, 512, 128);
    ctx.fillStyle = '#e8f1f5'; ctx.font = '900 38px Arial'; ctx.fillText(`${String(this.minute).padStart(2, '0')}'`, 512, 218);
    this.screenTex.needsUpdate = true;
  }
  buildTechAreas() {
    const dark = new THREE.MeshStandardMaterial({ color: 0x101920, roughness: .55, metalness: .35 });
    const lime = new THREE.MeshBasicMaterial({ color: 0xd9ff36, toneMapped: false });
    const glass = new THREE.MeshStandardMaterial({ color: 0x8bd3ff, transparent: true, opacity: .2, roughness: .1, metalness: .25, side: THREE.DoubleSide, depthWrite: false });
    // Tunnel mouth at the far stand, facing the pitch
    const tn = new THREE.Group(); tn.position.set(0, 0, -43.25);
    const mouth = box(4.4, 2.5, .35, dark, 0, 1.25, 0); tn.add(mouth);
    const innerGlow = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 2.15), new THREE.MeshBasicMaterial({ color: 0x1a3a42, toneMapped: false })); innerGlow.position.set(0, 1.2, .19); tn.add(innerGlow);
    for (const x of [-2.28, 2.28]) { tn.add(box(.32, 2.8, .55, dark, x, 1.4, .05)); tn.add(box(.09, 2.55, .06, lime, x, 1.36, .34)); }
    tn.add(box(4.9, .32, .62, dark, 0, 2.82, .05)); tn.add(box(6.2, .28, 3.2, dark, 0, 3.1, 1.6));
    const tunTex = canvasTexture(512, 96, (ctx, w, h) => { ctx.fillStyle = '#081117'; ctx.fillRect(0, 0, w, h); ctx.font = 'italic 900 48px Arial Black, Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#d9ff36'; ctx.fillText('SPIELERTUNNEL', w / 2, h / 2 + 3); });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(4.6, .84), new THREE.MeshBasicMaterial({ map: tunTex, toneMapped: false })); sign.position.set(0, 3.52, .35); tn.add(sign);
    this.group.add(tn);
    // Technical area line
    const pts = [[-29, .028, 34.7], [29, .028, 34.7], [29, .028, 39.9], [-29, .028, 39.9]];
    const line = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts.map(p => new THREE.Vector3(...p))), new THREE.LineBasicMaterial({ color: 0xeafff2, transparent: true, opacity: .5 }));
    this.group.add(line);
    // Dugouts with simple seated substitutes
    this.dugouts = [];
    for (const side of [-1, 1]) {
      const grp = new THREE.Group(); const cx = side * 17.5;
      grp.add(box(8.8, .28, 1.15, dark, cx, .2, 37.55));
      grp.add(box(8.8, 1.05, .14, dark, cx, .95, 38.1));
      grp.add(box(9.3, .13, 1.95, dark, cx, 2.32, 37.45));
      for (const dx of [-4.35, 4.35]) { grp.add(box(.1, 2.1, 1.7, glass, cx + dx, 1.22, 37.45)); grp.add(box(.18, 2.3, .18, dark, cx + dx, 1.15, 38.15)); }
      grp.add(box(2.2, .18, .62, dark, cx, .68, 37.75));
      const mats = [];
      const subs = [-2.9, -1.05, .85, 2.7];
      subs.forEach((dx, i) => {
        const m = new THREE.MeshStandardMaterial({ color: side < 0 ? '#27313a' : '#27313a', roughness: .82 }); mats.push(m);
        const torso = box(.44, .55, .26, m, cx + dx, 1.06, 37.82); grp.add(torso);
        const head = new THREE.Mesh(new THREE.SphereGeometry(.145, 10, 8), new THREE.MeshStandardMaterial({ color: ['#e6b88f', '#c48d63', '#8b5c3b', '#f0c8a4'][i], roughness: .72 })); head.position.set(cx + dx, 1.49, 37.82); grp.add(head);
        const hair = new THREE.Mesh(new THREE.SphereGeometry(.15, 10, 6, 0, Math.PI * 2, 0, Math.PI * .5), new THREE.MeshStandardMaterial({ color: i % 2 ? '#1b1410' : '#3a2415', roughness: .9 })); hair.position.set(cx + dx, 1.53, 37.82); grp.add(hair);
        grp.add(box(.15, .16, .52, new THREE.MeshStandardMaterial({ color: side < 0 ? '#1d2835' : '#1d2835', roughness: .85 }), cx + dx - .1, .74, 37.24));
        grp.add(box(.15, .16, .52, new THREE.MeshStandardMaterial({ color: side < 0 ? '#1d2835' : '#1d2835', roughness: .85 }), cx + dx + .1, .74, 37.24));
      });
      this.group.add(grp); this.dugouts.push({ grp, mats });
    }
    // Team benches are the same dugout shells; setTeams recolours substitutes
    this.dugoutSideMats = this.dugouts.map((d, i) => d.mats);
  }
  setTeams(home, away) {
    this.home = home; this.away = away; this.crowd.setTeams(home, away);
    this.drawBoards();
    this.cornerFlags.forEach((g, i) => { const team = (i % 2 === 0) ? home : away; const c = team.colors.primary; g.userData.flagMat.color.set(c === '#ffffff' || c === '#f4f4f4' ? team.colors.accent : c); });
    this.dugouts?.forEach((d, s) => { const team = s === 0 ? home : away; d.mats.forEach(m => m.color.set(team.colors.primary)); });
    this.drawScoreboard();
  }
  setScore(score, minute) {
    if (score[0] === this.score[0] && score[1] === this.score[1] && minute === this.minute) return;
    this.score = [...score]; this.minute = minute; this.drawScoreboard();
  }
  applyQuality(q) {
    this.quality = q; this.crowd?.setQuality(q);
    if (this.blades) this.blades.count = { low: 0, medium: 500, high: 1300, ultra: 2400 }[q] ?? 1300;
    const shadows = q !== 'low'; const size = q === 'ultra' ? 4096 : q === 'high' ? 2048 : 1024;
    this.renderer.shadowMap.enabled = shadows; this.key.castShadow = shadows;
    if (this.key.shadow.mapSize.x !== size || !this.key.shadow.map) {
      this.key.shadow.mapSize.set(size, size);
      if (this.key.shadow.map) { this.key.shadow.map.dispose(); this.key.shadow.map = null; }
    }
    this.scene.traverse(o => { if (o.isMesh && o.material) { const ms = Array.isArray(o.material) ? o.material : [o.material]; ms.forEach(m => { if (m.userData.q !== q) { m.userData.q = q; m.needsUpdate = true; } }); } });
  }
  update(dt, homeExcite = .12, awayExcite = .12) {
    this.time += dt; this.crowd?.update(dt, homeExcite, awayExcite);
    this.cornerFlags.forEach(g => { const f = g.userData.flag, t = this.time * 4.2 + g.userData.phase; f.rotation.y = Math.sin(t) * .42; f.rotation.z = Math.sin(t * 1.4) * .08; g.userData.flagMat.side = THREE.DoubleSide; });
  }
}
