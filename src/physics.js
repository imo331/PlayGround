import * as THREE from 'three';
import { PIER_Z, PIER_START, BEACH_MIN_X, WORLD, FREEWAY } from './data.js';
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
    this.configure({});
    this.reset();
  }

  // Tune handling/physics for a vehicle (from the dealership catalog).
  configure({ speedMph = 152, accel = 1, reverseMax = 13, brakeDecel = 30, collRadius = 2.45 } = {}) {
    this.maxSpeed = clamp(speedMph / 2.236936, 20, 90);
    this.engineAccel = CAR.engineAccel * accel;
    this.reverseMax = reverseMax;
    this.brakeDecel = brakeDecel;
    this.reverseAccel = CAR.reverseAccel;
    this.collRadius = collRadius;
    this.speedMphCap = speedMph;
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
        accel -= brake * this.brakeDecel;
      } else if (vLong > -this.reverseMax) {
        accel -= brake * this.reverseAccel * (1 - clamp(-vLong / this.reverseMax, 0, 1) * 0.8);
      }
    }
    if (throttle > 0.02) {
      if (vLong < -0.6) {
        accel += throttle * this.brakeDecel * 0.8;
      } else {
        const ratio = clamp(vLong / this.maxSpeed, 0, 1);
        accel += throttle * this.engineAccel * (1 - ratio * ratio) * (handbrake ? 0.78 : 1);
      }
    }
    // engine braking / rolling resistance
    if (throttle < 0.02 && brake < 0.02) {
      accel -= Math.sign(vLong) * Math.min(Math.abs(vLong) / dt, 1.4 + Math.abs(vLong) * 0.045);
    }
    if (handbrake) {
      accel -= Math.sign(vLong) * Math.min(Math.abs(vLong) / dt, 4.6);
    }
    accel -= Math.sign(vLong) * vLong * vLong * CAR.aeroDrag;
    vLong += accel * dt;
    if (Math.abs(vLong) < 0.06 && throttle < 0.02) vLong = 0;
    if (vLong > this.maxSpeed) vLong = this.maxSpeed;
    if (vLong < -this.reverseMax) vLong = -this.reverseMax;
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
    const yawResponse = 1 - Math.exp(-dt * (handbrake ? 8.5 : 11));
    this.yawRate += (targetYaw - this.yawRate) * yawResponse;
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
    const dYaw = this.yawRate * dt * lowSpeedFade;
    const cosD = Math.cos(dYaw);
    const sinD = Math.sin(dYaw);
    let vLongNew = vLong * cosD - vLat * sinD;
    const vLatNew0 = vLong * sinD + vLat * cosD;

    // ---- lateral grip
    const normalGrip = lerp(10.5, 6.4, speedFactor);
    const grip = handbrake ? 1.1 : normalGrip;
    const vLatNew = vLatNew0 * Math.exp(-grip * dt);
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
            const scrub = 1 - Math.min(0.35, impact * 0.03);
            this.vx = tx * scrub + nx * (-vn * restitution);
            this.vz = tz * scrub + nz * (-vn * restitution);
            if (impact > this.impact) this.impact = impact;
            this.vx *= 0.86;
            this.vz *= 0.86;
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
    // outer city + freeway edges
    if (this.x > WORLD.maxX) { this.x = WORLD.maxX; killX(1); }
    if (this.z > WORLD.maxZ) { this.z = WORLD.maxZ; killZ(1); }
    if (this.z < WORLD.minZ) { this.z = WORLD.minZ; killZ(-1); }

    if (this.x < PIER_START) {
      const dz = this.z - PIER_Z;
      const corridorHalf = 10;
      if (Math.abs(dz) <= corridorHalf + 0.35) {
        if (dz > corridorHalf) { this.z = PIER_Z + corridorHalf; killZ(1); }
        if (dz < -corridorHalf) { this.z = PIER_Z - corridorHalf; killZ(-1); }
        if (this.x < -760) { this.x = -760; killX(-1); }
      } else if (this.x < BEACH_MIN_X) {
        this.x = BEACH_MIN_X;
        killX(-1);
      } else if (this.z < PIER_Z - corridorHalf - 0.3 || this.z > PIER_Z + corridorHalf + 0.3) {
        // south / north of the pier on the sand: fine, beach is drivable
      }
    }
  }
}

// ============================================================ AI TRAFFIC

const C = {
  white: '#ecebe6', silver: '#b9bdc3', grey: '#7a8088', black: '#202328', red: '#a9241d', brightRed: '#d13a2a',
  blue: '#28507f', navy: '#1a2c4c', green: '#395a45', teal: '#2c7d82', yellow: '#f0b429', orange: '#e2762c',
  beige: '#c9b48f', cream: '#e7d9bf', purple: '#5a3a76', maroon: '#6e2626', pink: '#d98da0', taxi: '#f4c430',
};

function lane(type, axis, road, dir, offset, start, speed, color, extra = {}) {
  return { type, axis, road, dir, offset, start, speed, color, ...extra };
}

const LANE_DEFS = [
  // --- Santa Monica Blvd (z = 55) & the pier lane
  lane('taxi', 'x', 55, -1, -6.4, -132, 10.2, C.taxi, { pier: true }),
  lane('sports', 'x', 55, -1, -2.3, 240, 13.5, C.brightRed),
  lane('sedan', 'x', 55, 1, 6.4, -640, 9.4, C.white),
  lane('sedan', 'x', 55, 1, 2.3, -180, 11.4, C.blue),
  lane('bus', 'x', 55, 1, 6.4, -360, 8.8, '#c92a22', { pier: true }),
  lane('luxury', 'x', 55, 1, 2.3, 40, 11.8, C.navy),
  lane('rickshaw', 'z', -440, 1, -2.3, -20, 6.4, '#7fc23a'),
  // --- Venice / coast highway (x = -440)
  lane('sedan', 'z', -440, 1, -2.3, -250, 10.4, '#c9ccd1'),
  lane('suv', 'z', -440, -1, 2.3, 205, 9.6, '#3e5c46'),
  lane('van', 'z', -440, -1, 6.4, 330, 9.4, C.teal),
  lane('police', 'z', -440, 1, -6.4, 410, 15.5, C.black),
  lane('pickup', 'z', -440, -1, 2.3, 100, 9.8, C.orange),
  // --- west side streets
  lane('sedan', 'x', -55, -1, -2.3, 310, 11.0, '#23262b'),
  lane('van', 'x', -55, 1, 2.3, -280, 9.8, '#e8e3d8'),
  lane('taxi', 'x', -55, -1, -6.4, 40, 11.5, C.taxi),
  lane('sports', 'x', -55, 1, 6.4, -120, 13.0, C.yellow),
  lane('sedan', 'x', 165, -1, -6.4, 110, 8.8, '#6e2c8f'),
  lane('suv', 'x', 165, 1, 2.3, -120, 10.2, C.silver),
  lane('classic', 'x', 165, 1, 6.4, 360, 9.2, '#1c7a86'),
  lane('sedan', 'x', -165, 1, 2.3, -310, 12.0, '#b7342a'),
  lane('luxury', 'x', -165, -1, -2.3, 130, 11.2, C.black),
  lane('ambulance', 'x', -165, 1, 6.4, 20, 14.0, C.white),
  lane('taxi', 'x', -385, 1, 6.4, -230, 10.0, C.taxi),
  lane('sports', 'x', -385, -1, -2.3, -60, 13.2, C.white),
  lane('classic', 'x', -385, 1, 2.3, 200, 9.0, C.pink),
  lane('suv', 'x', -275, -1, -6.4, -180, 10.6, C.navy),
  lane('sedan', 'x', -275, 1, 2.3, 330, 11.0, C.cream),
  lane('sedan', 'x', 275, -1, -2.3, 380, 11.8, C.silver),
  lane('pickup', 'x', 275, 1, 6.4, 40, 10.2, C.green),
  lane('van', 'x', 385, 1, 6.4, 180, 10.0, '#c7d1dc'),
  lane('fire', 'x', 385, -1, -2.3, 420, 12.0, '#c21f18'),
  lane('sedan', 'x', 385, -1, -6.4, -40, 11.2, C.maroon),
  lane('suv', 'x', 495, 1, 2.3, 260, 10.4, C.white),
  lane('luxury', 'x', 495, -1, -2.3, 120, 11.6, C.gold || C.beige),
  lane('taxi', 'x', 495, 1, -6.4, -240, 10.8, C.taxi, { skip: false }),
  // --- north-south streets
  lane('suv', 'z', 0, -1, 2.3, 44, 9.2, '#e9e7e2'),
  lane('classic', 'z', 0, -1, 6.4, 20, 8.2, '#1c7a86'),
  lane('sports', 'z', 0, 1, -2.3, -140, 12.8, C.orange),
  lane('sedan', 'z', 0, 1, -6.4, 300, 10.5, C.grey),
  lane('sedan', 'z', 330, 1, -6.4, -340, 11.6, '#d8d5cf'),
  lane('bus', 'z', 330, -1, 6.4, -100, 9.0, '#c92a22'),
  lane('suv', 'z', 330, -1, 2.3, 120, 10.0, C.blue),
  lane('police', 'z', 110, -1, 6.4, 280, 15.2, C.black),
  lane('sedan', 'z', 110, 1, -2.3, -380, 11.4, '#7a2f2a'),
  lane('pickup', 'z', 110, -1, 2.3, -60, 10.1, C.silver),
  lane('van', 'z', -110, 1, 6.4, -420, 9.6, C.white),
  lane('sedan', 'z', -110, -1, -2.3, 260, 11.0, C.teal),
  lane('ambulance', 'z', -110, 1, -6.4, -120, 14.2, C.white),
  lane('sedan', 'z', -220, -1, 2.3, -80, 10.4, C.beige),
  lane('suv', 'z', -220, 1, -6.4, 360, 10.8, C.black),
  lane('sports', 'z', -330, 1, -2.3, 150, 12.6, C.red),
  lane('van', 'z', -330, -1, 6.4, -300, 9.8, C.cream),
  lane('sedan', 'z', 220, 1, -2.3, 420, 10.6, C.silver),
  lane('suv', 'z', 220, -1, 6.4, -150, 9.9, C.green),
  lane('luxury', 'z', 440, -1, 2.3, 60, 11.2, C.white),
  lane('taxi', 'z', 440, 1, -6.4, -300, 11.0, C.taxi),
  // --- Freeway (east edge N-S, south edge E-W): fast long-haul traffic
  lane('semi', 'z', 634, -1, -11.5, -320, 17.0, C.red, { freeway: true }),
  lane('sedan', 'z', 634, -1, -4.0, 60, 21.0, C.white, { freeway: true }),
  lane('sports', 'z', 634, -1, 4.0, 280, 24.0, C.orange, { freeway: true }),
  lane('suv', 'z', 634, 1, -4.0, -160, 20.0, C.navy, { freeway: true }),
  lane('semi', 'z', 634, 1, 4.0, 150, 16.5, C.white, { freeway: true }),
  lane('luxury', 'z', 634, 1, 11.0, -420, 22.0, C.silver, { freeway: true }),
  lane('semi', 'x', 594, -1, -11.0, 380, 16.8, C.white, { freeway: true }),
  lane('sedan', 'x', 594, -1, -3.5, 120, 21.0, C.red, { freeway: true }),
  lane('suv', 'x', 594, 1, 3.5, -260, 20.0, C.black, { freeway: true }),
  lane('semi', 'x', 594, 1, 11.0, 40, 16.2, C.blue, { freeway: true }),
  lane('sports', 'x', 594, 1, 3.5, 500, 23.0, C.white, { freeway: true }),
];

export class TrafficSystem {
  constructor(scene) {
    this.scene = scene;
    this.cars = [];
    for (const def of LANE_DEFS) {
      const car = createTrafficCar(def.type, def.color, { phase: (this.cars.length * 0.73) % 4 });
      const isX = def.axis === 'x';
      const laneCoord = def.road + def.offset;
      let heading;
      if (isX) heading = def.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      else heading = def.dir > 0 ? 0 : Math.PI;
      let min;
      let max;
      if (def.freeway) {
        min = isX ? FREEWAY.minX : FREEWAY.minZ;
        max = isX ? FREEWAY.maxX : FREEWAY.maxZ;
      } else if (isX) {
        // Only the pier lanes continue west across the sand to Pacific Park;
        // every other east-west lane stays on the paved city street.
        min = def.road === 55 && def.pier ? -748 : -444;
        max = 608;
      } else {
        min = -546;
        max = 546;
      }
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
        radius: (car.def && car.def.collRadius) || 2.45,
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

  update(dt, playerPos, playerSpeed = 0, elapsed = 0) {
    for (let i = 0; i < this.cars.length; i++) {
      const ai = this.cars[i];
      const fx = ai.fx;
      const fz = ai.fz;
      if (ai.pause > 0) {
        ai.pause -= dt;
        ai.curSpeed = THREE.MathUtils.lerp(ai.curSpeed, 0, 0.2);
      } else {
        // slow down for the player when they are in front of the car
        const dx = playerPos.x - ai.x;
        const dz = playerPos.z - ai.z;
        const ahead = dx * fx + dz * fz;
        const lateral = Math.abs(dx * -fz + dz * fx);
        let target = ai.speed;
        const lookAhead = ai.type === 'semi' || ai.type === 'bus' ? 20 : 13;
        if (ahead > 0 && ahead < lookAhead && lateral < 3.0) target = 0.5;
        // slow for other cars ahead in same lane
        for (let j = 0; j < this.cars.length; j++) {
          if (i === j) continue;
          const o = this.cars[j];
          if (o.axis !== ai.axis) continue;
          if (Math.abs(o.laneCoord - ai.laneCoord) > 1.2) continue;
          const d = (o.x - ai.x) * fx + (o.z - ai.z) * fz;
          if (d > 0 && d < 16) target = Math.min(target, o.curSpeed * 0.82);
        }
        // ease back up to cruise speed, brake faster than accelerate
        const rate = target < ai.curSpeed ? 4.2 : 2.0;
        ai.curSpeed += (target - ai.curSpeed) * Math.min(1, dt * rate);
        ai.pos += ai.dir * ai.curSpeed * dt;
        // loop around the route ends (edges of the city / freeway)
        if (ai.pos > ai.max) ai.pos = ai.min;
        else if (ai.pos < ai.min) ai.pos = ai.max;
        void playerSpeed;
      }
      this.computePos(ai);
      ai.car.root.position.set(ai.x, 0.036, ai.z);
      ai.car.root.rotation.y = ai.heading;
      const braking = ai.curSpeed < ai.speed * 0.8;
      ai.car.updateVisual({ speed: ai.curSpeed * Math.sign(ai.curSpeed < 2 && ai.pause > 0 ? 0 : 1), steer: 0, dt, elapsed, braking });
    }
  }

  // returns the strongest collision impact against the player for this frame
  collidePlayer(physics) {
    let hit = 0;
    const px = physics.x;
    const pz = physics.z;
    const pr = (physics.collRadius || 2.45) - 2.45;
    for (const ai of this.cars) {
      const dx = px - ai.x;
      const dz = pz - ai.z;
      const dist = Math.hypot(dx, dz);
      const minDist = ai.radius + pr * 0.7;
      if (dist >= minDist) continue;
      let nx = dx / (dist || 1);
      let nz = dz / (dist || 1);
      if (dist < 1e-4) { nx = 1; nz = 0; }
      const pen = minDist - dist;
      physics.x += nx * pen;
      physics.z += nz * pen;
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
