/* Instanced 3D crowd: thousands of animated spectators with flags, scarves, empty seats and home/away blocks */
import * as THREE from '../vendor/three.module.min.js';

const MAX_CROWD = 5200;
const SKIN = ['#e8b98f', '#cc9568', '#a46b45', '#7d4f31', '#5d3a24', '#f0c8a4'];
const CASUAL = ['#e8e2d6', '#252a31', '#2c3e6b', '#8c2f39', '#c9a227', '#427a5b', '#7b5e8f', '#b9c2cb', '#db6b2f', '#385a7c'];
const lum = hex => { const n = parseInt(hex.replace('#', '').slice(0, 6), 16); return ((n >> 16 & 255) * .299 + (n >> 8 & 255) * .587 + (n & 255) * .114) / 255; };
const vivid = (team, variant, i) => {
  const c = team.colors, arr = [c.primary, c.secondary, c.accent].filter(Boolean);
  let pick = arr[variant % arr.length] || c.primary;
  if (lum(pick) < .09) pick = arr.find(x => lum(x) > .22) || c.secondary || '#d9ff36';
  return (variant === 3 && i % 3 !== 0) ? CASUAL[i % CASUAL.length] : pick;
};

export class Crowd {
  constructor(scene) {
    this.scene = scene; this.group = new THREE.Group(); this.group.name = 'crowd'; scene.add(this.group);
    this.time = 0; this.home = .12; this.away = .12; this.crowdShaders = []; this.flagShaders = [];
    this.prepareCandidates(); this.buildMeshes();
  }
  prepareCandidates() {
    let seed = 0x27f00d; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    const pos = [];
    // Far/north stand (faces +Z)
    for (let row = 0; row < 16; row++) {
      const y = 1.7 + (row + 1) * .98, z = -43.5 - (row + .5) * 1.5;
      for (let x = -71.5; x <= 71.5; x += .78) {
        const empty = rnd() < (.16 + (row > 13 ? .07 : 0) + (Math.abs(x) > 58 ? .05 : 0));
        const r = rnd(); if (!empty) pos.push({ x: x + (r - .5) * .12, y, z, rot: 0, stand: 'far' });
      }
    }
    // West & east end stands
    for (const side of [-1, 1]) {
      for (let row = 0; row < 13; row++) {
        const y = 1.7 + (row + 1) * .96, x = side * (58.5 + (row + .5) * 1.45);
        for (let z = -40.5; z <= 40.5; z += .82) {
          const empty = rnd() < (.17 + (row > 10 ? .08 : 0));
          const r = rnd(); if (!empty) pos.push({ x, y, z: z + (r - .5) * .1, rot: side < 0 ? Math.PI / 2 : -Math.PI / 2, stand: side < 0 ? 'west' : 'east' });
        }
      }
    }
    // Low main stand behind the broadcast camera
    for (let row = 0; row < 10; row++) {
      const y = 1.55 + (row + 1) * .86, z = 45.5 + (row + .5) * 1.5;
      for (let x = -59; x <= 59; x += .82) {
        const empty = rnd() < (.18 + (row > 8 ? .1 : 0));
        const r = rnd(); if (!empty) pos.push({ x: x + (r - .5) * .1, y, z, rot: Math.PI, stand: 'south' });
      }
    }
    // Evenly thin out to the maximum instance budget so every stand stays populated
    let list = pos;
    if (pos.length > MAX_CROWD) { const out = []; const step = pos.length / MAX_CROWD; for (let i = 0; i < MAX_CROWD; i++) out.push(pos[Math.floor(i * step)]); list = out; }
    this.maxCount = list.length;
    this.candidates = list.map((p, i) => {
      const r = rnd(), r2 = rnd(), r3 = rnd();
      let team = 0;
      if (p.stand === 'far') team = p.x > 18 ? 2 : (p.x < -8 ? 1 : (r < .24 ? 1 : 0));
      else if (p.stand === 'west') team = r < .72 ? 1 : (r < .18 ? 2 : 0);
      else if (p.stand === 'east') team = r < .50 ? 2 : (r < .32 ? 1 : 0);
      else team = r < .80 ? 1 : 0;
      return { ...p, team, variant: Math.floor(r2 * 4), phase: r3 * Math.PI * 2, skin: Math.floor(r3 * 6 + r * 2) % 6,
        scale: .91 + r * .17, width: .92 + r2 * .14, tilt: (r3 - .5) * .18, colorIdx: (i * 7 + 3) % CASUAL.length };
    });
    this.phases = new Float32Array(this.maxCount); this.teams = new Float32Array(this.maxCount);
    this.candidates.forEach((c, i) => { this.phases[i] = c.phase; this.teams[i] = c.team; });
  }
  makeCrowdMaterial() {
    const mat = new THREE.MeshLambertMaterial({ color: 0xffffff });
    mat.onBeforeCompile = shader => {
      shader.uniforms.uTime = { value: 0 }; shader.uniforms.uHome = { value: .12 }; shader.uniforms.uAway = { value: .12 };
      shader.vertexShader = 'uniform float uTime; uniform float uHome; uniform float uAway; attribute float aPhase; attribute float aTeam;\n' + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        float ex = aTeam > 1.5 ? uAway : (aTeam > 0.5 ? uHome : max(uHome, uAway) * 0.45);
        float jump = max(0.0, sin(uTime * 5.4 + aPhase * 6.2831)) * (0.012 + ex * 0.23);
        transformed.y += jump + sin(uTime * 1.5 + aPhase * 3.1) * 0.012;
        transformed.x += sin(uTime * 2.7 + aPhase * 4.0) * 0.018 * (0.35 + ex);`);
      this.crowdShaders.push(shader);
    };
    mat.customProgramCacheKey = () => 'nfc-crowd-anim';
    return mat;
  }
  makeFlagMaterial() {
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
    mat.onBeforeCompile = shader => {
      shader.uniforms.uTime = { value: 0 }; shader.uniforms.uHome = { value: .12 }; shader.uniforms.uAway = { value: .12 };
      shader.vertexShader = 'uniform float uTime; uniform float uHome; uniform float uAway; attribute float aPhase; attribute float aTeam;\n' + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        float ex = aTeam > 1.5 ? uAway : (aTeam > 0.5 ? uHome : 0.2);
        float k = position.x / 0.62;
        transformed.z += sin(uTime * (5.5 + ex * 3.0) + aPhase * 6.28 + position.x * 7.0) * (0.055 + ex * 0.12) * k;
        transformed.y += sin(uTime * 2.4 + aPhase * 6.28 + position.x * 3.0) * 0.045 * k;`);
      this.flagShaders.push(shader);
    };
    mat.customProgramCacheKey = () => 'nfc-flag-anim';
    return mat;
  }
  buildMeshes() {
    const N = this.maxCount;
    const bodyGeo = new THREE.CapsuleGeometry(.19, .34, 3, 7).translate(0, .36, 0); bodyGeo.scale(1.08, 1, .77);
    const headGeo = new THREE.SphereGeometry(.145, 10, 8).translate(0, .88, 0);
    const addAttrs = (geo, phases, teams) => { geo.setAttribute('aPhase', new THREE.InstancedBufferAttribute(phases, 1)); geo.setAttribute('aTeam', new THREE.InstancedBufferAttribute(teams, 1)); return geo; };
    this.body = new THREE.InstancedMesh(addAttrs(bodyGeo, this.phases, this.teams), this.makeCrowdMaterial(), N);
    this.head = new THREE.InstancedMesh(addAttrs(headGeo, this.phases, this.teams), this.makeCrowdMaterial(), N);
    for (const m of [this.body, this.head]) { m.instanceMatrix.setUsage(THREE.StaticDrawUsage); m.frustumCulled = false; m.receiveShadow = true; this.group.add(m); }
    const mat4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(), e = new THREE.Euler();
    const skinColor = new THREE.Color();
    this.candidates.forEach((c, i) => {
      e.set(0, c.rot + c.tilt, 0); q.setFromEuler(e); p.set(c.x, c.y, c.z); s.set(c.width, c.scale, c.width);
      mat4.compose(p, q, s); this.body.setMatrixAt(i, mat4); this.head.setMatrixAt(i, mat4);
      skinColor.set(SKIN[c.skin]); this.head.setColorAt(i, skinColor);
    });
    this.body.instanceMatrix.needsUpdate = true; this.head.instanceMatrix.needsUpdate = true; this.head.instanceColor.needsUpdate = true;
    // Scarves (every third fan)
    this.scarfIdx = []; this.candidates.forEach((c, i) => { if (i % 3 === 1 && this.scarfIdx.length < 1800) this.scarfIdx.push(i); });
    const sPh = new Float32Array(this.scarfIdx.length), sTm = new Float32Array(this.scarfIdx.length);
    this.scarfIdx.forEach((idx, j) => { sPh[j] = this.candidates[idx].phase; sTm[j] = this.candidates[idx].team; });
    const scarfGeo = new THREE.TorusGeometry(.155, .034, 4, 9).rotateX(Math.PI / 2).translate(0, .68, 0);
    this.scarf = new THREE.InstancedMesh(addAttrs(scarfGeo, sPh, sTm), this.makeCrowdMaterial(), this.scarfIdx.length);
    this.scarf.frustumCulled = false; this.scarf.instanceMatrix.setUsage(THREE.StaticDrawUsage); this.group.add(this.scarf);
    this.scarfIdx.forEach((idx, j) => { this.scarf.setMatrixAt(j, this._m || (this._m = new THREE.Matrix4())); this.scarf.getMatrixAt(j, this._m); this.body.getMatrixAt(idx, this._m); this.scarf.setMatrixAt(j, this._m); });
    // Flags (every ~15th fan)
    this.flagIdx = []; this.candidates.forEach((c, i) => { if (i % 15 === 4 && this.flagIdx.length < 380) this.flagIdx.push(i); });
    const fPh = new Float32Array(this.flagIdx.length), fTm = new Float32Array(this.flagIdx.length);
    const flagGeo = new THREE.PlaneGeometry(.62, .38).translate(.31, .19, 0);
    this.flag = new THREE.InstancedMesh(addAttrs(flagGeo, fPh, fTm), this.makeFlagMaterial(), this.flagIdx.length);
    this.flag.frustumCulled = false; this.flag.instanceMatrix.setUsage(THREE.StaticDrawUsage); this.group.add(this.flag);
    this.flagIdx.forEach((idx, j) => {
      const c = this.candidates[idx]; fPh[j] = c.phase; fTm[j] = c.team;
      const side = idx % 2 ? 1 : -1, off = side * .24, rr = c.rot;
      e.set(0, rr + (j % 5 - 2) * .07, (j % 3 - 1) * .07); q.setFromEuler(e);
      p.set(c.x + Math.cos(rr) * off, c.y + .62 + (j % 3) * .07, c.z - Math.sin(rr) * off);
      s.set(.95 + (j % 4) * .08, .95 + (j % 3) * .06, 1); mat4.compose(p, q, s); this.flag.setMatrixAt(j, mat4);
    });
    this.flag.instanceMatrix.needsUpdate = true;
  }
  setTeams(home, away) {
    this.homeTeam = home; this.awayTeam = away;
    const c = new THREE.Color(), mat4 = new THREE.Matrix4();
    for (let i = 0; i < this.maxCount; i++) {
      const fan = this.candidates[i];
      let col;
      if (fan.team === 1) col = vivid(home, fan.variant, i);
      else if (fan.team === 2) col = vivid(away, fan.variant, i);
      else col = CASUAL[fan.colorIdx];
      c.set(col); this.body.setColorAt(i, c);
    }
    this.body.instanceColor.needsUpdate = true;
    this.scarfIdx.forEach((idx, j) => {
      const fan = this.candidates[idx], team = fan.team === 1 ? home : fan.team === 2 ? away : null;
      let col = team ? [team.colors.accent, team.colors.secondary, team.colors.primary].filter(Boolean)[j % 3] : (j % 2 ? '#f1f4f6' : '#c5ccd2');
      if (lum(col) < .09) col = team?.colors.secondary || '#f1f4f6';
      c.set(col); this.scarf.setColorAt(j, c);
    });
    if (this.scarf.instanceColor) this.scarf.instanceColor.needsUpdate = true;
    this.flagIdx.forEach((idx, j) => {
      const fan = this.candidates[idx], team = fan.team === 1 ? home : fan.team === 2 ? away : null;
      let col = team ? vivid(team, j % 3, j) : '#d6dde2';
      if (team && j % 7 === 0) col = '#f7f7f7';
      c.set(col); this.flag.setColorAt(j, c);
    });
    if (this.flag.instanceColor) this.flag.instanceColor.needsUpdate = true;
  }
  setQuality(q) {
    const frac = { low: .22, medium: .46, high: .74, ultra: 1 }[q] ?? .74;
    this.body.count = this.head.count = Math.max(600, Math.floor(this.maxCount * frac));
    this.scarf.count = Math.max(80, Math.floor(this.scarfIdx.length * frac));
    this.flag.count = Math.max(24, Math.floor(this.flagIdx.length * frac));
  }
  update(dt, targetHome = .12, targetAway = .12) {
    this.time += dt; const k = Math.min(1, dt * 4.5);
    this.home += (targetHome - this.home) * k; this.away += (targetAway - this.away) * k;
    for (const s of this.crowdShaders) { s.uniforms.uTime.value = this.time; s.uniforms.uHome.value = this.home; s.uniforms.uAway.value = this.away; }
    for (const s of this.flagShaders) { s.uniforms.uTime.value = this.time; s.uniforms.uHome.value = this.home; s.uniforms.uAway.value = this.away; }
  }
}
