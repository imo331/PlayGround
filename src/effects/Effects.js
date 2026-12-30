import * as THREE from 'three';
import { createMuzzleFlashTexture, createGlowTexture, createBulletHoleTexture, mulberry32 } from '../utils/textures.js';

const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();
const _q1 = new THREE.Quaternion();
const Z_AXIS = new THREE.Vector3(0, 0, 1);

class ParticlePool {
  constructor(scene, { max = 96, size = 0.022, color = 0xffc46b, additive = true, gravity = -6, opacity = 1, depthTest = true } = {}) {
    this.max = max;
    this.gravity = gravity;
    this.positions = new Float32Array(max * 3);
    this.colors = new Float32Array(max * 3);
    this.velocities = new Float32Array(max * 3);
    this.life = new Float32Array(max);
    this.maxLife = new Float32Array(max);
    this.cursor = 0;
    this.baseColor = new THREE.Color(color);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(this.colors, 3));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 200);
    this.material = new THREE.PointsMaterial({
      size,
      vertexColors: true,
      transparent: true,
      opacity,
      depthWrite: false,
      depthTest,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      sizeAttenuation: true,
    });
    this.points = new THREE.Points(geo, this.material);
    this.points.frustumCulled = false;
    this.points.renderOrder = additive ? 900 : 800;
    scene.add(this.points);
    for (let i = 0; i < max; i++) this.positions[i * 3 + 1] = -100;
  }

  spawn(origin, velocity, life, color = this.baseColor, scale = 1) {
    const i = this.cursor;
    this.cursor = (this.cursor + 1) % this.max;
    this.positions[i * 3] = origin.x;
    this.positions[i * 3 + 1] = origin.y;
    this.positions[i * 3 + 2] = origin.z;
    this.velocities[i * 3] = velocity.x;
    this.velocities[i * 3 + 1] = velocity.y;
    this.velocities[i * 3 + 2] = velocity.z;
    this.life[i] = life;
    this.maxLife[i] = life;
    this.colors[i * 3] = color.r * scale;
    this.colors[i * 3 + 1] = color.g * scale;
    this.colors[i * 3 + 2] = color.b * scale;
  }

  update(dt) {
    const pos = this.positions;
    const vel = this.velocities;
    const col = this.colors;
    let any = false;
    for (let i = 0; i < this.max; i++) {
      if (this.life[i] <= 0) continue;
      any = true;
      this.life[i] -= dt;
      if (this.life[i] <= 0) {
        pos[i * 3 + 1] = -100;
        continue;
      }
      vel[i * 3 + 1] += this.gravity * dt;
      pos[i * 3] += vel[i * 3] * dt;
      pos[i * 3 + 1] += vel[i * 3 + 1] * dt;
      pos[i * 3 + 2] += vel[i * 3 + 2] * dt;
      const k = Math.max(0, this.life[i] / this.maxLife[i]);
      col[i * 3] *= 0.965;
      col[i * 3 + 1] *= 0.955;
      col[i * 3 + 2] *= 0.94;
      if (k < 0.25) {
        col[i * 3] *= 0.92;
        col[i * 3 + 1] *= 0.92;
        col[i * 3 + 2] *= 0.92;
      }
    }
    if (any) {
      this.points.geometry.attributes.position.needsUpdate = true;
      this.points.geometry.attributes.color.needsUpdate = true;
    }
  }
}

export class WeaponEffects {
  constructor({ scene, camera, weapon, audio }) {
    this.scene = scene;
    this.camera = camera;
    this.weapon = weapon;
    this.audio = audio;
    this.rand = mulberry32(4242);

    this.sparks = new ParticlePool(scene, { max: 120, size: 0.024, color: 0xffb04a, additive: true, gravity: -7.5 });
    this.dust = new ParticlePool(scene, { max: 90, size: 0.06, color: 0x9a9890, additive: false, gravity: -0.35, opacity: 0.34 });
    this.smoke = new ParticlePool(scene, { max: 64, size: 0.085, color: 0x8a8d92, additive: false, gravity: 0.22, opacity: 0.16 });

    /* ---------------- Muzzle flash ---------------- */
    this.flashGroup = new THREE.Group();
    this.flashGroup.position.copy(weapon.muzzle.position);
    weapon.root.add(this.flashGroup);

    const flashTex = createMuzzleFlashTexture(7);
    this.flashMatA = new THREE.SpriteMaterial({
      map: flashTex,
      color: 0xffe2b0,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      opacity: 1,
    });
    this.flashMatB = new THREE.SpriteMaterial({
      map: flashTex,
      color: 0xffb65e,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      opacity: 0.85,
      rotation: 0.7,
    });
    this.flashA = new THREE.Sprite(this.flashMatA);
    this.flashA.scale.set(0.17, 0.17, 1);
    this.flashA.renderOrder = 1000;
    this.flashGroup.add(this.flashA);

    this.flashB = new THREE.Sprite(this.flashMatB);
    this.flashB.scale.set(0.11, 0.11, 1);
    this.flashB.renderOrder = 999;
    this.flashGroup.add(this.flashB);

    // Forward flame cone (gives the flash real 3D direction)
    const coneGeo = new THREE.ConeGeometry(0.019, 0.11, 8, 1, true);
    coneGeo.rotateX(-Math.PI / 2);
    coneGeo.translate(0, 0, -0.052);
    this.flameMat = new THREE.MeshBasicMaterial({
      color: 0xffc070,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.flame = new THREE.Mesh(coneGeo, this.flameMat);
    this.flame.renderOrder = 998;
    this.flashGroup.add(this.flame);

    // Secondary side jets
    this.sideJets = [];
    for (let i = 0; i < 2; i++) {
      const g = new THREE.ConeGeometry(0.008, 0.065, 6, 1, true);
      g.rotateZ(i === 0 ? -Math.PI / 2 : Math.PI / 2);
      g.translate(i === 0 ? 0.028 : -0.028, 0, 0);
      const m = new THREE.Mesh(g, this.flameMat);
      m.renderOrder = 998;
      this.sideJets.push(m);
      this.flashGroup.add(m);
    }

    // Muzzle light
    this.flashLight = new THREE.PointLight(0xffb060, 0, 4.5, 2);
    this.flashLight.position.set(0, 0, -0.05);
    this.flashGroup.add(this.flashLight);

    this.flashTime = 0;
    this.flashDuration = 0.062;
    this.flashGroup.visible = false;

    /* ---------------- Casings ---------------- */
    this.casings = [];
    const caseGeo = new THREE.CylinderGeometry(0.0049, 0.0049, 0.0195, 10, 1);
    caseGeo.rotateZ(Math.PI / 2);
    const caseMat = new THREE.MeshStandardMaterial({
      color: 0xd0a34a,
      metalness: 0.95,
      roughness: 0.25,
      envMapIntensity: 1.5,
    });
    const rimGeo = new THREE.CylinderGeometry(0.0053, 0.0053, 0.0022, 10, 1);
    rimGeo.rotateZ(Math.PI / 2);
    for (let i = 0; i < 12; i++) {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(caseGeo, caseMat));
      const rim = new THREE.Mesh(rimGeo, caseMat);
      rim.position.x = -0.0095;
      g.add(rim);
      g.visible = false;
      g.frustumCulled = false;
      scene.add(g);
      this.casings.push({ group: g, active: false, life: 0, bounced: false, vel: new THREE.Vector3(), spin: new THREE.Vector3() });
    }
    this.casingCursor = 0;

    /* ---------------- Bullet decals ---------------- */
    this.decalMatBase = new THREE.MeshBasicMaterial({
      map: createBulletHoleTexture(),
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,
      opacity: 1,
    });
    const decalGeo = new THREE.PlaneGeometry(0.042, 0.042);
    this.decals = [];
    for (let i = 0; i < 42; i++) {
      const mat = this.decalMatBase.clone();
      const m = new THREE.Mesh(decalGeo, mat);
      m.visible = false;
      m.renderOrder = 4;
      scene.add(m);
      this.decals.push({ mesh: m, active: false, life: 0 });
    }
    this.decalCursor = 0;

    // Subtle lingering smoke sprite texture (reuse glow, tinted)
    this.smokeSpriteMat = new THREE.SpriteMaterial({
      map: createGlowTexture('rgba(200,200,195,0.5)', 'rgba(200,200,195,0)'),
      color: 0xbfc2c4,
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    this.smokeSprites = [];
    for (let i = 0; i < 6; i++) {
      const s = new THREE.Sprite(this.smokeSpriteMat.clone());
      s.visible = false;
      scene.add(s);
      this.smokeSprites.push({ sprite: s, life: 0, maxLife: 1, active: false, vel: new THREE.Vector3() });
    }
    this.smokeCursor = 0;
  }

  triggerMuzzleFlash() {
    const r = this.rand;
    this.flashTime = this.flashDuration;
    this.flashGroup.visible = true;
    const s = 0.82 + r() * 0.5;
    this.flashA.scale.set(0.18 * s, 0.18 * s, 1);
    this.flashB.scale.set(0.115 * s, 0.115 * s, 1);
    this.flashA.material.rotation = r() * Math.PI * 2;
    this.flashB.material.rotation = r() * Math.PI * 2;
    this.flame.scale.set(0.8 + r() * 0.5, 0.8 + r() * 0.5, 0.75 + r() * 0.65);
    this.flame.rotation.z = r() * Math.PI * 2;
    this.sideJets[0].rotation.z = (r() - 0.5) * 0.7;
    this.sideJets[1].rotation.z = (r() - 0.5) * 0.7;
    this.flashLight.intensity = 14;
  }

  emitMuzzleSmoke() {
    const muzzleWorld = new THREE.Vector3();
    this.weapon.muzzle.getWorldPosition(muzzleWorld);
    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.getWorldQuaternion(_q1));
    const r = this.rand;
    for (let i = 0; i < 3; i++) {
      _v1.copy(muzzleWorld).addScaledVector(forward, 0.05 + r() * 0.08);
      _v2.copy(forward).multiplyScalar(0.35 + r() * 0.5);
      _v2.x += (r() - 0.5) * 0.25;
      _v2.y += 0.12 + r() * 0.2;
      _v2.z += (r() - 0.5) * 0.25;
      this.smoke.spawn(_v1, _v2, 0.75 + r() * 0.6, new THREE.Color(0x8d9096), 0.6 + r() * 0.4);
    }
    // one larger translucent puff sprite
    const slot = this.smokeSprites[this.smokeCursor];
    this.smokeCursor = (this.smokeCursor + 1) % this.smokeSprites.length;
    slot.sprite.position.copy(muzzleWorld).addScaledVector(forward, 0.08);
    slot.sprite.scale.setScalar(0.14 + r() * 0.08);
    slot.sprite.material.opacity = 0.16;
    slot.sprite.visible = true;
    slot.life = 0;
    slot.maxLife = 0.9 + r() * 0.4;
    slot.active = true;
    slot.vel.copy(forward).multiplyScalar(0.18 + r() * 0.16);
    slot.vel.y += 0.16;
  }

  spawnCasing() {
    const slot = this.casings[this.casingCursor];
    this.casingCursor = (this.casingCursor + 1) % this.casings.length;
    const r = this.rand;
    const ejectWorld = new THREE.Vector3();
    this.weapon.eject.getWorldPosition(ejectWorld);

    const camQ = this.camera.getWorldQuaternion(new THREE.Quaternion());
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camQ);
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(camQ);
    const back = new THREE.Vector3(0, 0, 1).applyQuaternion(camQ);

    slot.group.position.copy(ejectWorld);
    slot.group.rotation.set(r() * Math.PI, r() * Math.PI, r() * Math.PI);
    slot.vel
      .copy(right)
      .multiplyScalar(1.75 + r() * 0.55)
      .addScaledVector(up, 1.25 + r() * 0.45)
      .addScaledVector(back, 0.35 + r() * 0.3);
    slot.spin.set((r() - 0.5) * 28, (r() - 0.5) * 24, (r() - 0.5) * 28);
    slot.active = true;
    slot.life = 2.6;
    slot.bounced = false;
    slot.group.visible = true;
  }

  spawnImpact(point, normal, { steel = false, paper = false } = {}) {
    const r = this.rand;
    const n = normal ? normal.clone().normalize() : new THREE.Vector3(0, 1, 0);
    const sparkCount = steel ? 12 : 6;
    for (let i = 0; i < sparkCount; i++) {
      _v1.copy(point).addScaledVector(n, 0.015);
      _v2.copy(n).multiplyScalar(0.8 + r() * 1.8);
      _v2.x += (r() - 0.5) * 2.8;
      _v2.y += (r() - 0.5) * 2.4 + 0.6;
      _v2.z += (r() - 0.5) * 2.8;
      const c = steel ? new THREE.Color().setHSL(0.09 + r() * 0.03, 1, 0.62) : new THREE.Color(0xbfc0ba);
      this.sparks.spawn(_v1, _v2, 0.22 + r() * 0.28, c, 1);
    }
    if (!steel) {
      for (let i = 0; i < 5; i++) {
        _v1.copy(point).addScaledVector(n, 0.03);
        _v2.copy(n).multiplyScalar(0.35 + r() * 0.6);
        _v2.x += (r() - 0.5) * 0.6;
        _v2.y += (r() - 0.5) * 0.5 + 0.15;
        _v2.z += (r() - 0.5) * 0.6;
        this.dust.spawn(_v1, _v2, 0.45 + r() * 0.45, new THREE.Color(paper ? 0xb9b3a2 : 0x9a9892), 0.7 + r() * 0.5);
      }
    }
  }

  addDecal(point, normal) {
    if (!point || !normal) return;
    const slot = this.decals[this.decalCursor];
    this.decalCursor = (this.decalCursor + 1) % this.decals.length;
    const r = this.rand;
    slot.mesh.position.copy(point).addScaledVector(normal, 0.004);
    slot.mesh.quaternion.setFromUnitVectors(Z_AXIS, normal);
    slot.mesh.rotateZ(r() * Math.PI * 2);
    const s = 0.65 + r() * 0.55;
    slot.mesh.scale.set(s, s, s);
    slot.mesh.material.opacity = 0.95;
    slot.mesh.visible = true;
    slot.active = true;
    slot.life = 26;
  }

  update(dt) {
    // Muzzle flash envelope
    if (this.flashTime > 0) {
      this.flashTime -= dt;
      const k = Math.max(0, this.flashTime / this.flashDuration);
      this.flashGroup.visible = true;
      this.flashMatA.opacity = Math.min(1, k * 1.7);
      this.flashMatB.opacity = Math.min(0.9, k * 1.3);
      this.flameMat.opacity = Math.min(0.9, k * 1.5);
      this.flashLight.intensity = 14 * k * k;
      this.flashGroup.scale.setScalar(0.8 + k * 0.35);
      if (this.flashTime <= 0) {
        this.flashGroup.visible = false;
        this.flashLight.intensity = 0;
      }
    }

    // Casings
    for (const c of this.casings) {
      if (!c.active) continue;
      c.life -= dt;
      if (c.life <= 0) {
        c.active = false;
        c.group.visible = false;
        continue;
      }
      c.vel.y -= 9.81 * dt;
      c.group.position.addScaledVector(c.vel, dt);
      c.group.rotation.x += c.spin.x * dt;
      c.group.rotation.y += c.spin.y * dt;
      c.group.rotation.z += c.spin.z * dt;

      const p = c.group.position;
      // bench top inside the stall
      const onBench = Math.abs(p.x) < 1.0 && p.z > 6.55 && p.z < 7.42;
      const groundY = onBench ? 1.035 : 0.02;
      if (p.y < groundY && c.vel.y < 0) {
        p.y = groundY;
        if (!c.bounced && this.audio) {
          this.audio.casingPing();
        }
        c.bounced = true;
        c.vel.y = -c.vel.y * 0.34;
        c.vel.x *= 0.55;
        c.vel.z *= 0.55;
        c.spin.multiplyScalar(0.55);
        if (Math.abs(c.vel.y) < 0.18) {
          c.vel.y = 0;
          c.vel.x = 0;
          c.vel.z = 0;
          c.spin.set(0, 0, 0);
        }
      }
      if (p.y > groundY - 0.005 && Math.abs(c.vel.y) < 0.01) {
        c.group.rotation.x = Math.round(c.group.rotation.x / (Math.PI / 2)) * (Math.PI / 2);
        c.group.rotation.z = Math.round(c.group.rotation.z / (Math.PI / 2)) * (Math.PI / 2);
      }
    }

    // Decals fade
    for (const d of this.decals) {
      if (!d.active) continue;
      d.life -= dt;
      if (d.life < 3) d.mesh.material.opacity = Math.max(0, d.life / 3) * 0.95;
      if (d.life <= 0) {
        d.active = false;
        d.mesh.visible = false;
      }
    }

    // Smoke sprites
    for (const s of this.smokeSprites) {
      if (!s.active) continue;
      s.life += dt;
      const k = s.life / s.maxLife;
      if (k >= 1) {
        s.active = false;
        s.sprite.visible = false;
        continue;
      }
      s.sprite.position.addScaledVector(s.vel, dt);
      s.sprite.scale.setScalar(0.14 + k * 0.26);
      s.sprite.material.opacity = 0.16 * (1 - k) * (1 - k);
    }

    this.sparks.update(dt);
    this.dust.update(dt);
    this.smoke.update(dt);
  }
}
