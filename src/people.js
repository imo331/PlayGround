// Stylized Los Angeles pedestrians — sidewalk strollers, beachgoers and Pacific Park visitors.
// Rendered with a handful of InstancedMeshes so 200+ characters cost only a few draw calls.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { ROAD_X, ROAD_Z, PIER_Z, PIER_START } from './data.js';
import { mulberry32 } from './textures.js';

const SHIRTS = [0xe8564a, 0x2d9aa6, 0xf2b544, 0xf4f0e6, 0x2a2d33, 0x3f6fb0, 0xe88aa4, 0x63b489, 0xe27a3c, 0x7e5bb0, 0xf1d16a, 0xc43d52, 0x3d8b8b, 0xd9d3c5, 0x243b63, 0xff8c69];
const PANTS = [0x2b3d5c, 0x202226, 0x8a7a62, 0xdad6cc, 0x44543f, 0x5a5f68, 0x31456b, 0xb9a27d, 0x1a1c20, 0x6b3b33];
const SKINS = [0xf3c9a4, 0xe5b088, 0xc98d63, 0xa46b45, 0x7a4a2e, 0xf7d7b9, 0x8f5a37];
const HAIRS = [0x1b1612, 0x3a2618, 0x6b4a2a, 0xb98a4a, 0xd9b77a, 0x8c8c8c, 0x2a1c14, 0x161210];
const HATS = [0xf1e5c8, 0x2a2d33, 0xd35a45, 0x3b7d8c, 0xe0b04e];
const SHORTS = [0xd9c9a3, 0x31456b, 0x202226, 0xe7594d, 0x4c8b8f, 0xf1e6c9];

const _partDummy = new THREE.Object3D();
const _rootDummy = new THREE.Object3D();
const _m = new THREE.Matrix4();

function perimeterPoint(cx, cz, h, s) {
  const L = h * 2;
  const P = L * 4;
  let t = ((s % P) + P) % P;
  let x;
  let z;
  let dx = 0;
  let dz = 0;
  if (t < L) { x = cx - h + t; z = cz - h; dx = 1; }
  else if (t < L * 2) { t -= L; x = cx + h; z = cz - h + t; dz = 1; }
  else if (t < L * 3) { t -= L * 2; x = cx + h - t; z = cz + h; dx = -1; }
  else { t -= L * 3; x = cx - h; z = cz + h - t; dz = -1; }
  return { x, z, dx, dz };
}

export function createPeopleSystem(scene) {
  const rng = mulberry32(424242);
  const npcs = [];
  const pick = (arr) => arr[Math.floor(rng() * arr.length) % arr.length];

  const makeLook = () => ({
    shirt: pick(SHIRTS), pants: pick(PANTS), skin: pick(SKINS), hair: pick(HAIRS),
    hat: rng() < 0.2 ? pick(HATS) : null,
    shorts: rng() < 0.32,
    scale: 0.9 + rng() * 0.18,
  });

  const addWalker = (x, z, opts) => {
    const look = makeLook();
    npcListPush({
      x, z, y: opts.y ?? 0.13, heading: opts.heading ?? rng() * Math.PI * 2,
      mode: opts.mode || 'ring',
      ring: opts.ring || null,
      line: opts.line || null,
      speed: opts.speed ?? 1.2 + rng() * 0.5,
      phase: rng() * 10,
      dir: opts.dir ?? (rng() < 0.5 ? 1 : -1),
      stride: opts.stride ?? 1,
      look,
      hop: 0,
      panic: 0,
      sy: 1,
      idleYaw: 0,
      ...opts.extra,
    });
  };

  // fix: simple forward-declared array so inline addWalker can push
  const npcListPush = (n) => npcs.push(n);
  let npcList = npcs;

  // ---- sidewalk loop walkers around every city block
  for (let ix = 0; ix < ROAD_X.length - 1; ix++) {
    for (let jz = 0; jz < ROAD_Z.length - 1; jz++) {
      const cx = (ROAD_X[ix] + ROAD_X[ix + 1]) / 2;
      const cz = (ROAD_Z[jz] + ROAD_Z[jz + 1]) / 2;
      const h = 43.4;
      const count = 5 + (rng() < 0.5 ? 1 : 0) + ((ix === 0 && jz === 4) || (ix === 5 && jz === 3) ? 4 : 0);
      for (let k = 0; k < count; k++) {
        const s = rng() * h * 8;
        const dir = rng() < 0.5 ? 1 : -1;
        const speed = 1.05 + rng() * 0.55;
        const p0 = perimeterPoint(cx, cz, h, s);
        addWalker(p0.x, p0.z, {
          mode: 'ring',
          ring: { cx, cz, h, s },
          dir, speed,
          heading: Math.atan2(p0.dx * dir, p0.dz * dir),
          extra: { pauseTimer: rng() < 0.18 ? 2 + rng() * 5 : 0, sightsee: rng() < 0.3 },
        });
      }
    }
  }

  // ---- beach walkers (Venice / Santa Monica sand)
  for (let k = 0; k < 16; k++) {
    const north = k < 5;
    const z0 = north ? -470 + rng() * 420 : 170 + rng() * 320;
    const x0 = -470 - rng() * 52;
    if (Math.abs(z0 - 202) < 5 || Math.abs(z0 - 352) < 5 || Math.abs(z0 - 452) < 5) continue;
    addWalker(x0, z0, {
      mode: 'line',
      y: 0.05,
      line: { axis: 'z', min: north ? -495 : 150, max: north ? 25 : 505, x: x0, wobble: 1.5 + rng() * 3 },
      dir: rng() < 0.5 ? 1 : -1,
      speed: 0.9 + rng() * 0.55,
      heading: 0,
    });
  }
  // boardwalk strollers between the coast road and the sand
  for (let k = 0; k < 6; k++) {
    const z0 = -420 + rng() * 860;
    if (Math.abs(z0 - PIER_Z) < 16) continue;
    addWalker(-458.2, z0, {
      mode: 'line',
      y: 0.13,
      line: { axis: 'z', min: -480, max: 480, x: -458.2, wobble: 0.4 },
      dir: rng() < 0.5 ? 1 : -1,
      speed: 1.15 + rng() * 0.4,
    });
  }
  // sunbathers sitting near the towels / umbrellas
  for (let k = 0; k < 9; k++) {
    const z0 = 182 + rng() * 300;
    const x0 = -512 + rng() * 38;
    const look = makeLook();
    npcs.push({
      x: x0, z: z0, y: 0.06, heading: rng() * Math.PI * 2, mode: 'idle', speed: 0, phase: rng() * 10,
      dir: 1, stride: 1, look, hop: 0, panic: 0,
      sy: rng() < 0.65 ? 0.58 : 1, sit: true, idleYaw: 0, sway: 0.05 + rng() * 0.06,
    });
  }
  // beach spectators gazing at the ocean
  for (let k = 0; k < 5; k++) {
    const z0 = 165 + rng() * 320;
    npcs.push({
      x: -531 + rng() * 5, z: z0, y: 0.05, heading: -Math.PI / 2 + (rng() - 0.5) * 0.5, mode: 'idle', speed: 0,
      phase: rng() * 10, dir: 1, stride: 1, look: makeLook(), hop: 0, panic: 0, sy: 1, idleYaw: 0, sway: 0.04,
    });
  }

  // ---- pier + Pacific Park visitors
  for (let k = 0; k < 8; k++) {
    const x0 = -745 + rng() * 280;
    const side = rng() < 0.5 ? -1 : 1;
    const z0 = PIER_Z + side * (4 + rng() * 6.5);
    addWalker(x0, z0, {
      mode: 'line',
      y: 0.09,
      line: { axis: 'x', min: -752, max: -456, x: z0, wobble: 1.2 },
      dir: rng() < 0.5 ? 1 : -1,
      speed: 0.85 + rng() * 0.5,
    });
  }
  for (let k = 0; k < 6; k++) {
    const s = rng() * 60 * 4;
    const cx = -712;
    const cz = 74;
    const h = 34;
    const p0 = perimeterPoint(cx, cz, 34, s);
    addWalker(p0.x, p0.z, {
      mode: 'ring',
      y: 0.09,
      ring: { cx, cz, h, s },
      dir: rng() < 0.5 ? 1 : -1,
      speed: 0.75 + rng() * 0.5,
    });
  }
  // queue at the Ferris wheel
  for (let k = 0; k < 5; k++) {
    npcs.push({
      x: -712 + (k % 2) * 1.2 + (rng() - 0.5) * 0.3, z: 60 - k * 1.3, y: 0.09, heading: Math.PI + (rng() - 0.5) * 0.3,
      mode: 'idle', speed: 0, phase: rng() * 10, dir: 1, stride: 1, look: makeLook(), hop: 0, panic: 0, sy: 1, idleYaw: 0, sway: 0.06,
    });
  }

  void npcList;

  const N = npcs.length;
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.82, metalness: 0.02 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35, metalness: 0.1 });

  const geo = {
    torso: new RoundedBoxGeometry(0.42, 0.6, 0.24, 2, 0.085),
    leg: new RoundedBoxGeometry(0.155, 0.86, 0.185, 2, 0.055).translate(0, -0.43, 0),
    arm: new RoundedBoxGeometry(0.115, 0.62, 0.13, 2, 0.05).translate(0, -0.31, 0),
    head: new THREE.SphereGeometry(0.15, 12, 10).scale(0.96, 1.1, 0.98),
    hair: new THREE.SphereGeometry(0.162, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.56),
    brim: new THREE.CylinderGeometry(0.235, 0.245, 0.025, 12),
    crown: new THREE.CylinderGeometry(0.125, 0.15, 0.13, 12),
  };

  const parts = {
    torso: new THREE.InstancedMesh(geo.torso, mat, N),
    legL: new THREE.InstancedMesh(geo.leg, mat, N),
    legR: new THREE.InstancedMesh(geo.leg, mat, N),
    armL: new THREE.InstancedMesh(geo.arm, mat, N),
    armR: new THREE.InstancedMesh(geo.arm, mat, N),
    head: new THREE.InstancedMesh(geo.head, mat, N),
    hair: new THREE.InstancedMesh(geo.hair, mat, N),
    hatBrim: new THREE.InstancedMesh(geo.brim, mat, N),
    hatCrown: new THREE.InstancedMesh(geo.crown, mat, N),
  };
  const col = new THREE.Color();
  for (let i = 0; i < N; i++) {
    const n = npcs[i];
    const L = n.look;
    for (const [key, color] of [
      ['torso', L.shirt], ['armL', L.shirt], ['armR', L.shirt],
      ['legL', L.shorts ? L.pants : L.pants], ['legR', L.pants],
      ['head', L.skin], ['hair', L.hair],
      ['hatBrim', L.hat ?? 0x000000], ['hatCrown', L.hat ?? 0x000000],
    ]) {
      col.setHex(color);
      parts[key].setColorAt(i, col);
    }
    // sitting beachgoers get bare legs / shorts colours
    if (L.shorts) {
      col.setHex(pick(SHORTS));
      parts.legL.setColorAt(i, col);
      parts.legR.setColorAt(i, col);
    }
  }
  for (const key of Object.keys(parts)) {
    const mesh = parts[key];
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false;
    mesh.castShadow = key !== 'hatBrim' && key !== 'hatCrown';
    mesh.receiveShadow = false;
    mesh.instanceColor.needsUpdate = true;
    scene.add(mesh);
  }
  void darkMat;

  function setPart(mesh, i, rootMat, lx, ly, lz, rx = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    _partDummy.position.set(lx, ly, lz);
    _partDummy.rotation.set(rx, 0, rz);
    _partDummy.scale.set(sx, sy, sz);
    _partDummy.updateMatrix();
    _m.multiplyMatrices(rootMat, _partDummy.matrix);
    mesh.setMatrixAt(i, _m);
  }

  function updateNpc(n, i, dt, elapsed, player, playerSpeed) {
    // ---- movement
    if (n.mode === 'ring') {
      if (n.pauseTimer > 0) {
        n.pauseTimer -= dt;
        n.moving = false;
        if (n.sightsee) n.idleYaw = Math.sin(elapsed * 0.7 + n.phase) * 0.5;
      } else {
        n.moving = true;
        const ring = n.ring;
        ring.s += n.speed * n.dir * dt;
        const p = perimeterPoint(ring.cx, ring.cz, ring.h, ring.s);
        n.x = p.x;
        n.z = p.z;
        const targetHeading = Math.atan2(p.dx * n.dir, p.dz * n.dir);
        let dh = targetHeading - n.heading;
        while (dh > Math.PI) dh -= Math.PI * 2;
        while (dh < -Math.PI) dh += Math.PI * 2;
        n.heading += dh * Math.min(1, dt * 6);
        if (ringgyNoise(n, dt)) {
          if (Math.random() < 0.004) n.pauseTimer = 2 + Math.random() * 4;
        }
      }
    } else if (n.mode === 'line') {
      n.moving = true;
      const l = n.line;
      const step = (l.speed ?? n.speed) * n.dir * dt;
      if (l.axis === 'z') {
        n.z += step;
        if (n.z > l.max) { n.z = l.max; n.dir = -1; }
        if (n.z < l.min) { n.z = l.min; n.dir = 1; }
        n.x = l.x + Math.sin(n.z * 0.045 + n.phase) * l.wobble;
        const dxdt = Math.cos(n.z * 0.045 + n.phase) * l.wobble * 0.045 * n.dir;
        n.heading = Math.atan2(dxdt, n.dir);
      } else {
        n.x += step;
        if (n.x > l.max) { n.x = l.max; n.dir = -1; }
        if (n.x < l.min) { n.x = l.min; n.dir = 1; }
        n.z = l.x + Math.sin(n.x * 0.05 + n.phase) * l.wobble;
        const dzdt = Math.cos(n.x * 0.05 + n.phase) * l.wobble * 0.05 * n.dir;
        n.heading = Math.atan2(n.dir, dzdt);
      }
    } else {
      n.moving = false;
      n.idleYaw = Math.sin(elapsed * 0.6 + n.phase) * (n.sway || 0);
    }

    // ---- hop out of the way when a car comes charging in
    if (player && playerSpeed > 3.5) {
      const dx = n.x - player.x;
      const dz = n.z - player.z;
      if (dx * dx + dz * dz < 34) {
        n.panic = 0.65;
      }
    }
    if (n.panic > 0) {
      n.panic = Math.max(0, n.panic - dt);
      const k = 1 - n.panic / 0.65;
      n.hop = Math.sin(Math.min(1, k * 1.15) * Math.PI) * 0.42;
    } else {
      n.hop = 0;
    }

    // ---- pose
    const moving = n.moving && !n.panic;
    const freq = n.speed * 2.45 * n.stride;
    if (moving) n.phase += dt * freq;
    const swing = moving ? 0.62 : 0.04;
    const legA = Math.sin(n.phase) * swing;
    const armA = -Math.sin(n.phase) * swing * 0.8;
    const bob = moving ? Math.abs(Math.sin(n.phase)) * 0.045 : Math.sin(elapsed * 1.3 + i) * 0.012;

    _rootDummy.position.set(n.x, n.y + n.hop + bob, n.z);
    _rootDummy.rotation.set(0, n.heading + n.idleYaw, 0);
    _rootDummy.scale.set(n.look.scale, n.look.scale * n.sy, n.look.scale);
    _rootDummy.updateMatrix();
    const rm = _rootDummy.matrix;

    const s = n.sit && n.sy < 0.9 ? 0 : 1;
    setPart(parts.torso, i, rm, 0, 1.17, 0, 0, 0);
    setPart(parts.legL, i, rm, -0.105, 0.88, 0, n.sit ? -1.35 * s - 0.05 * (1 - s) + legA * s : legA, 0, 1, 1, 1);
    setPart(parts.legR, i, rm, 0.105, 0.88, 0, n.sit ? -1.35 * s - 0.05 * (1 - s) - legA * s : -legA, 0, 1, 1, 1);
    setPart(parts.armL, i, rm, -0.285, 1.4, 0, armA, 0.09, 1, 1, 1);
    setPart(parts.armR, i, rm, 0.285, 1.4, 0, -armA, -0.09, 1, 1, 1);
    setPart(parts.head, i, rm, 0, 1.64, 0.01, 0, 0);
    setPart(parts.hair, i, rm, 0, 1.655, -0.012, -0.12, 0);
    if (n.look.hat) {
      setPart(parts.hatBrim, i, rm, 0, 1.755, 0, 0, 0);
      setPart(parts.hatCrown, i, rm, 0, 1.82, 0, 0, 0);
    } else {
      setPart(parts.hatBrim, i, rm, 0, 1.75, 0, 0, 0, 0, 0, 0);
      setPart(parts.hatCrown, i, rm, 0, 1.82, 0, 0, 0, 0, 0, 0);
    }
  }

  function ringgyNoise(n, dt) {
    n._t = (n._t || 0) + dt;
    return n._t > 0.5;
  }

  function update(dt, elapsed, player, playerSpeed = 0) {
    for (let i = 0; i < N; i++) {
      updateNpc(npcs[i], i, dt, elapsed, player, playerSpeed);
    }
    for (const key of Object.keys(parts)) parts[key].instanceMatrix.needsUpdate = true;
  }

  // initial pose upload
  update(0, 0, null, 0);

  return {
    update,
    count: N,
    npcs,
  };
}
