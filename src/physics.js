import * as THREE from 'three';
import { PIER_Z, PIER_START, BEACH_MIN_X, WORLD } from './data.js';
import { createTrafficCar } from './car.js';

const clamp = THREE.MathUtils.clamp;
const lerp = THREE.MathUtils.lerp;

export const CAR = {
  wheelbase: 2.72,
  maxSpeed: 68, // m/s ~ 152 mph
  reverseMax: 13,
  engineAccel: 16.5,
  brakeDecel: 30,
  reverseAccel: 9,
  aeroDrag: 0.00085,
  halfWidth: 1.02,
  halfLength: 2.3,
};

export class CarPhysics {
  constructor(spawn) {
    this.spawn = { ...spawn };
    this.reset();
  }

  reset(spawn = this.spawn) {
    this.x = spawn.x;
    this.z = spawn.z;
    this.heading = spawn.heading;
    this.vx = 0;
    this.vz = 0;
    this.steer = 0; // smoothed input, +1 = left
    this.steerTarget = 0;
    this.throttle = 0;
    this.brake = 0;
    this.handbrake = false;
    this.braking = false;
    this.vLong = 0;
    this.vLat = 0;
    this.yawRate = 0;
    this.speedMs = 0;
    this.speedMph = 0;
    this.driftAngle = 0;
    this.isDrifting = false;
    this.accelLong = 0;
    this.wheelSpin = 0;
    this.impact = 0;
    this.collided = false;
    this._lastLong = 0;
  }

  forward() {
    return { x: Math.sin(this.heading), z: Math.cos(this.heading) };
  }

  right() {
    return { x: -Math.cos(this.heading), z: Math.sin(this.heading) };
  }

  // input: { throttle, brake, steer, handbrake } all 0..1 except handbrake bool; steer +1 = left
  step(dt, input, colliders) {
    dt = Math.min(dt, 1 / 30);
    const targetSteer = clamp(input.steer || 0, -1, 1);
    // quick response; slightly faster return-to-centre
    const steerRate = targetSteer === 0 || Math.sign(targetSteer) !== Math.sign(this.steerTarget) ? 9.5 : 7.0;
    const maxDelta = steerRate * dt;
    this.steer += clamp(targetSteer - this.steer, -maxDelta, maxDelta);
    this.steerTarget = targetSteer;
    const throttle = clamp(input.throttle || 0, 0, 1);
    const brake = clamp(input.brake || 0, 0, 1);
    const handbrake = Boolean(input.handbrake);
    this.throttle = throttle;
    this.brake = brake;
    this.handbrake = handbrake;

    let fx = Math.sin(this.heading);
    let fz = Math.cos(this.heading);
    let rx = -Math.cos(this.heading);
    let rz = Math.sin(this.heading);
    let vLong = this.vx * fx + this.vz * fz;
    let vLat = this.vx * rx + this.vz * rz;
    const startLong = vLong;

    // ---- longitudinal forces
    let accel = 0;
    if (brake > 0.02) {
      if (vLong > 0.6) {
        accel -= brake * CAR.brakeDecel;
      } else if (vLong > -CAR.reverseMax) {
        accel -= brake * CAR.reverseAccel * (1 - clamp(-vLong / CAR.reverseMax, 0, 1) * 0.8);
      }
    }
    if (throttle > 0.02) {
      if (vLong < -0.6) {
        accel += throttle * CAR.brakeDecel * 0.8;
      } else {
        const ratio = clamp(vLong / CAR.maxSpeed, 0, 1);
        accel += throttle * CAR.engineAccel * (1 - ratio * ratio) * (handbrake ? 0.78 : 1);
      }
    }
    // engine braking / rolling resistance
    if (throttle < 0.02 && brake < 0.02) {
      accel -= Math.sign(vLong) * Math.min(Math.abs(vLong) / dt, 1.4 + Math.abs(vLong) * 0.045);
    }
    if (handbrake) {
      // handbrake slows the car slightly but keeps momentum for drifting
      accel -= Math.sign(vLong) * Math.min(Math.abs(vLong) / dt, 4.6);
    }
    // aerodynamic drag
    accel -= Math.sign(vLong) * vLong * vLong * CAR.aeroDrag;
    vLong += accel * dt;
    // clamp tiny numerical noise around zero when coasting/braking
    if (Math.abs(vLong) < 0.06 && throttle < 0.02) vLong = 0;
    if (vLong > CAR.maxSpeed) vLong = CAR.maxSpeed;
    if (vLong < -CAR.reverseMax) vLong = -CAR.reverseMax;
    this.braking = (brake > 0.05 && startLong > 0.4) || handbrake;

    // ---- steering / yaw
    const speed = Math.abs(vLong);
    const speedFactor = clamp(speed / 55, 0, 1);
    let maxSteerAngle = lerp(0.52, 0.09, Math.pow(speedFactor, 0.8));
    if (handbrake) maxSteerAngle *= 1.12;
    let targetYaw = ((vLong / CAR.wheelbase) * Math.tan(this.steer * maxSteerAngle));
    const latLimitBase = 23 + 5 * (1 - speedFactor);
    const latLimit = handbrake ? 46 : latLimitBase;
    const yawCap = latLimit / Math.max(speed, 1.8);
    targetYaw = clamp(targetYaw, -yawCap, yawCap);
    if (handbrake) targetYaw *= 1.16;
    // when at a standstill, no yaw; when reversing, yaw flips naturally with vLong
    const yawResponse = 1 - Math.exp(-dt * (handbrake ? 8.5 : 11));
    this.yawRate += (targetYaw - this.yawRate) * yawResponse;
    // limit yaw at very low speed
    const lowSpeedFade = clamp(speed / 1.2, 0, 1);
    this.yawRate *= lowSpeedFade > 0 ? 1 : 0;
    this.heading += this.yawRate * dt * lowSpeedFade;
    if (this.heading > Math.PI) this.heading -= Math.PI * 2;
    if (this.heading < -Math.PI) this.heading += Math.PI * 2;

    // ---- recompute basis, rotate velocity into new frame (preserves world momentum -> slip)
    fx = Math.sin(this.heading);
    fz = Math.cos(this.heading);
    rx = -Math.cos(this.heading);
    rz = Math.sin(this.heading);
    // vLong/vLat were in old frame; transform world vector using new basis by rotating old components
    // old world velocity from old basis is not stored, so rotate (vLong, vLat) by -deltaYaw
    const dYaw = this.yawRate * dt * lowSpeedFade;
    const cosD = Math.cos(dYaw);
    const sinD = Math.sin(dYaw);
    // old forward axis relative to new forward: rotating the frame by +dYaw means components rotate by -dYaw
    let vLongNew = vLong * cosD - vLat * sinD;
    const vLatNew0 = vLong * sinD + vLat * cosD;

    // ---- lateral grip
    const normalGrip = lerp(10.5, 6.4, speedFactor);
    const grip = handbrake ? 1.1 : normalGrip;
    const vLatNew = vLatNew0 * Math.exp(-grip * dt);
    // small extra stabilising drag while sliding hard without handbrake
    vLongNew *= 1 - Math.min(0.4, Math.abs(vLatNew0) * 0.008 * dt * 60);

    this.vx = fx * vLongNew + rx * vLatNew;
    this.vz = fz * vLongNew + rz * vLatNew;
    this.vLong = vLongNew;
    this.vLat = vLatNew;
    this.accelLong = (vLongNew - startLong) / dt;

    // integrate position
    this.x += this.vx * dt;
    this.z += this.vz * dt;

    // ---- collisions with static boxes
    this.impact = 0;
    this.collided = false;
    this.resolveStaticCollisions(colliders);
    this.resolveWorldBounds();

    // recompute speed values
    const f2x = Math.sin(this.heading);
    const f2z = Math.cos(this.heading);
    this.vLong = this.vx * f2x + this.vz * f2z;
    this.vLat = this.vx * (-Math.cos(this.heading)) + this.vz * Math.sin(this.heading);
    this.speedMs = Math.hypot(this.vx, this.vz);
    this.speedMph = this.speedMs * 2.236936;
    this.driftAngle = Math.atan2(this.vLat, Math.max(Math.abs(this.vLong), 0.4));
    this.isDrifting = this.speedMs > 7.5 && Math.abs(this.driftAngle) > 0.17 && (handbrake || Math.abs(this.driftAngle) > 0.24);
    this.wheelSpin += (this.vLong / 0.4) * dt;
  }

  resolveStaticCollisions(colliders) {
    const radius = 0.84;
    const offsets = [1.42, 0, -1.42];
    for (let pass = 0; pass < 2; pass++) {
      let any = false;
      const fx = Math.sin(this.heading);
      const fz = Math.cos(this.heading);
      for (const off of offsets) {
        const cx = this.x + fx * off;
        const cz = this.z + fz * off;
        for (const b of colliders) {
          if (cx < b.minX - radius || cx > b.maxX + radius || cz < b.minZ - radius || cz > b.maxZ + radius) continue;
          const nearX = clamp(cx, b.minX, b.maxX);
          const nearZ = clamp(cz, b.minZ, b.maxZ);
          let nx = cx - nearX;
          let nz = cz - nearZ;
          let dist = Math.hypot(nx, nz);
          let pen = radius - dist;
          if (pen <= 0) continue;
          if (dist < 1e-5) {
            // centre is inside the box; push out through the nearest face
            const dl = cx - b.minX;
            const dr = b.maxX - cx;
            const dt = cz - b.minZ;
            const db = b.maxZ - cz;
            const m = Math.min(dl, dr, dt, db);
            if (m === dl) { nx = -1; nz = 0; pen = dl + radius; }
            else if (m === dr) { nx = 1; nz = 0; pen = dr + radius; }
            else if (m === dt) { nx = 0; nz = -1; pen = dt + radius; }
            else { nx = 0; nz = 1; pen = db + radius; }
          } else {
            nx /= dist;
            nz /= dist;
          }
          this.x += nx * pen;
          this.z += nz * pen;
          const vn = this.vx * nx + this.vz * nz;
          if (vn < 0) {
            const impact = -vn;
            const restitution = 0.12;
            const tx = this.vx - vn * nx;
            const tz = this.vz - vn * nz;
            // scrub tangential speed slightly on wall contact
            const scrub = 1 - Math.min(0.35, impact * 0.03);
            this.vx = tx * scrub + nx * (-vn * restitution);
            this.vz = tz * scrub + nz * (-vn * restitution);
            if (impact > this.impact) this.impact = impact;
            this.vx *= 0.86;
            this.vz *= 0.86;
            // a little yaw torque so the car deflects along the wall instead of sticking
            const rx = fx * off;
            const rz = fz * off;
            const torque = rx * nz - rz * nx;
            this.heading += clamp(torque * impact * 0.012, -0.09, 0.09) * -1;
            this.yawRate *= 0.55;
            this.collided = true;
            any = true;
          }
        }
      }
      if (!any) break;
    }
  }

  resolveWorldBounds() {
    const killX = (sign) => {
      if (this.vx * sign > 0) this.vx = 0;
    };
    const killZ = (sign) => {
      if (this.vz * sign > 0) this.vz = 0;
    };
    // outer city edges
    if (this.x > WORLD.maxX) { this.x = WORLD.maxX; killX(1); }
    if (this.z > WORLD.maxZ) { this.z = WORLD.maxZ; killZ(1); }
    if (this.z < WORLD.minZ) { this.z = WORLD.minZ; killZ(-1); }

    if (this.x < PIER_START) {
      const dz = this.z - PIER_Z;
      const corridorHalf = 10;
      if (Math.abs(dz) <= corridorHalf + 0.35) {
        // inside the pier corridor: fence it in and stop at the end of the pier
        if (dz > corridorHalf) { this.z = PIER_Z + corridorHalf; killZ(1); }
        if (dz < -corridorHalf) { this.z = PIER_Z - corridorHalf; killZ(-1); }
        if (this.x < -760) { this.x = -760; killX(-1); }
      } else if (this.x < BEACH_MIN_X) {
        // water's edge
        this.x = BEACH_MIN_X;
        killX(-1);
      }
    }
  }
}

// ============================================================ AI TRAFFIC

const LANE_DEFS = [
  { type: 'taxi', axis: 'x', road: 55, dir: -1, offset: -6.4, start: -132, speed: 10.2, color: '#f4c430' },
  { type: 'sedan', axis: 'x', road: 55, dir: 1, offset: 6.4, start: -640, speed: 9.4, color: '#e7e4dc' },
  { type: 'sedan', axis: 'x', road: 55, dir: 1, offset: 2.3, start: -180, speed: 11.4, color: '#2b4d6f' },
  { type: 'suv', axis: 'x', road: -55, dir: -1, offset: -2.3, start: 310, speed: 11.0, color: '#23262b' },
  { type: 'van', axis: 'x', road: -55, dir: 1, offset: 2.3, start: -280, speed: 9.8, color: '#e8e3d8' },
  { type: 'classic', axis: 'x', road: 165, dir: -1, offset: -6.4, start: 110, speed: 8.8, color: '#6e2c8f' },
  { type: 'sedan', axis: 'x', road: -165, dir: 1, offset: 2.3, start: -310, speed: 12.0, color: '#b7342a' },
  { type: 'taxi', axis: 'x', road: -385, dir: 1, offset: 6.4, start: -230, speed: 10.0, color: '#f4c430' },
  { type: 'suv', axis: 'z', road: 0, dir: -1, offset: 2.3, start: 44, speed: 9.2, color: '#e9e7e2' },
  { type: 'classic', axis: 'z', road: 0, dir: -1, offset: 6.4, start: 20, speed: 8.2, color: '#1c7a86' },
  { type: 'sedan', axis: 'z', road: -440, dir: 1, offset: -2.3, start: -250, speed: 10.4, color: '#c9ccd1' },
  { type: 'suv', axis: 'z', road: -440, dir: -1, offset: 2.3, start: 205, speed: 9.6, color: '#3e5c46' },
  { type: 'sedan', axis: 'z', road: 330, dir: 1, offset: -6.4, start: -340, speed: 11.6, color: '#d8d5cf' },
  { type: 'taxi', axis: 'x', road: 275, dir: -1, offset: -2.3, start: 380, speed: 11.8, color: '#f4c430' },
  { type: 'van', axis: 'x', road: 385, dir: 1, offset: 6.4, start: 180, speed: 10.0, color: '#c7d1dc' },
  { type: 'sedan', axis: 'z', road: 110, dir: -1, offset: 6.4, start: 280, speed: 12.2, color: '#7a2f2a' },
];

export class TrafficSystem {
  constructor(scene) {
    this.scene = scene;
    this.cars = [];
    for (const def of LANE_DEFS) {
      const car = createTrafficCar(def.type, def.color);
      const isX = def.axis === 'x';
      const laneCoord = isX ? def.road + def.offset : def.road + def.offset;
      let heading;
      if (isX) heading = def.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      else heading = def.dir > 0 ? 0 : Math.PI;
      const min = isX ? (def.road === 55 ? -748 : -512) : -516;
      const max = isX ? 566 : 524;
      const ai = {
        ...def,
        car,
        laneCoord,
        heading,
        pos: def.start,
        min,
        max,
        curSpeed: def.speed,
        pause: 0,
        x: 0,
        z: 0,
        fx: 0,
        fz: 0,
      };
      this.computePos(ai);
      car.root.position.set(ai.x, 0.036, ai.z);
      car.root.rotation.y = heading;
      scene.add(car.root);
      this.cars.push(ai);
    }
  }

  computePos(ai) {
    if (ai.axis === 'x') {
      ai.x = ai.pos;
      ai.z = ai.laneCoord;
      ai.fx = Math.sign(ai.dir);
      ai.fz = 0;
    } else {
      ai.x = ai.laneCoord;
      ai.z = ai.pos;
      ai.fx = 0;
      ai.fz = Math.sign(ai.dir);
    }
  }

  update(dt, playerPos, playerSpeed = 0) {
    for (let i = 0; i < this.cars.length; i++) {
      const ai = this.cars[i];
      if (ai.pause > 0) {
        ai.pause -= dt;
        ai.curSpeed = THREE.MathUtils.lerp(ai.curSpeed, 0, 0.2);
      } else {
        // slow down for the player when they are in front of the car
        const dx = playerPos.x - ai.x;
        const dz = playerPos.z - ai.z;
        const ahead = dx * ai.fx + dz * ai.fz;
        const lateral = Math.abs(dx * -ai.fz + dz * ai.fx);
        let target = ai.speed;
        if (ahead > 0 && ahead < 12 && lateral < 2.8) target = 0.6;
        // slow for other cars ahead in same lane
        for (let j = 0; j < this.cars.length; j++) {
          if (i === j) continue;
          const o = this.cars[j];
          if (o.axis !== ai.axis) continue;
          if (Math.abs(o.laneCoord - ai.laneCoord) > 1.0) continue;
          const d = (o.x - ai.x) * ai.fx + (o.z - ai.z) * ai.fz;
          if (d > 0 && d < 14) target = Math.min(target, o.curSpeed * 0.82);
        }
        ai.curSpeed += (target - ai.curSpeed) * Math.min(1, dt * 2.4);
        ai.pos += ai.dir * ai.curSpeed * dt;
        // wrap around, but don't teleport in front of the player's eyes
        if (ai.pos > ai.max) {
          const wrapPos = ai.min;
          const wx = ai.axis === 'x' ? wrapPos : ai.laneCoord;
          const wz = ai.axis === 'x' ? ai.laneCoord : wrapPos;
          if (Math.hypot(playerPos.x - wx, playerPos.z - wz) > 75) ai.pos = wrapPos;
          else ai.pos = ai.max;
        } else if (ai.pos < ai.min) {
          const wrapPos = ai.max;
          const wx = ai.axis === 'x' ? wrapPos : ai.laneCoord;
          const wz = ai.axis === 'x' ? ai.laneCoord : wrapPos;
          if (Math.hypot(playerPos.x - wx, playerPos.z - wz) > 75) ai.pos = wrapPos;
          else ai.pos = ai.min;
        }
        void playerSpeed;
      }
      this.computePos(ai);
      ai.car.root.position.set(ai.x, 0.036, ai.z);
      ai.car.root.rotation.y = ai.heading;
      ai.car.updateVisual({ speed: ai.curSpeed, steer: 0, dt });
    }
  }

  // returns the strongest collision impact against the player for this frame
  collidePlayer(physics) {
    let hit = 0;
    const px = physics.x;
    const pz = physics.z;
    for (const ai of this.cars) {
      const dx = px - ai.x;
      const dz = pz - ai.z;
      const dist = Math.hypot(dx, dz);
      const minDist = 2.45;
      if (dist >= minDist) continue;
      let nx = dx / (dist || 1);
      let nz = dz / (dist || 1);
      if (dist < 1e-4) { nx = 1; nz = 0; }
      const pen = minDist - dist;
      physics.x += nx * pen;
      physics.z += nz * pen;
      // AI velocity along its heading
      const avx = ai.fx * ai.curSpeed;
      const avz = ai.fz * ai.curSpeed;
      const rvx = physics.vx - avx;
      const rvz = physics.vz - avz;
      const vn = rvx * nx + rvz * nz;
      if (vn < 0) {
        const imp = -vn;
        physics.vx -= 1.25 * vn * nx;
        physics.vz -= 1.25 * vn * nz;
        physics.vx *= 0.7;
        physics.vz *= 0.7;
        if (imp > physics.impact) physics.impact = imp;
        physics.collided = true;
        physics.yawRate += (Math.random() - 0.5) * Math.min(1.2, imp * 0.08);
        hit = Math.max(hit, imp);
      }
      ai.pause = Math.max(ai.pause, 1.6);
      ai.curSpeed *= 0.5;
    }
    return hit;
  }
}
