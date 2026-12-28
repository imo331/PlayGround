import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { licensePlateTexture, wheelFaceTexture, signTexture } from './textures.js';

function extrudeProfileX(points, width, bevel = 0.05, bevelSegments = 3) {
  const shape = new THREE.Shape();
  points.forEach(([z, y], i) => {
    if (i === 0) shape.moveTo(z, y);
    else shape.lineTo(z, y);
  });
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: width - bevel * 2,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments,
    curveSegments: 8,
  });
  geo.rotateY(-Math.PI / 2);
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  geo.translate(-(bb.min.x + bb.max.x) / 2, 0, 0);
  return geo;
}

// Build a closed body profile that includes two wheel-arch cutouts.
function bodyWithArches(topPts, { frontAxle, rearAxle, wheelR, archR, floorY = 0.22 }) {
  const pts = topPts.map((p) => [p[0], p[1]]);
  const last = pts[pts.length - 1]; // front bottom
  const addArch = (axle, fromFront) => {
    // front of car is +z. We travel along the underside from +z to -z.
    const startA = 0;
    const endA = Math.PI;
    const n = 12;
    if (fromFront) {
      pts.push([axle + archR + 0.07, floorY]);
      for (let i = 0; i <= n; i++) {
        const a = startA + ((endA - startA) * i) / n;
        pts.push([axle + Math.cos(a) * archR, wheelR + Math.sin(a) * archR]);
      }
      pts.push([axle - archR - 0.02, floorY]);
    } else {
      pts.push([axle + archR, wheelR]);
      for (let i = 0; i <= n; i++) {
        const a = startA + ((endA - startA) * i) / n;
        pts.push([axle + Math.cos(a) * archR, wheelR + Math.sin(a) * archR]);
      }
      pts.push([axle - archR - 0.07, floorY]);
    }
  };
  // connect front bottom to underside
  pts.push([last[0] - 0.12, floorY + 0.02]);
  addArch(frontAxle, true);
  addArch(rearAxle, false);
  return pts;
}

const glassBase = new THREE.MeshPhysicalMaterial({
  color: 0x0a1017, roughness: 0.05, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.55,
});

// ============================================================ HERO CAR

export function createHeroCar(paintHex = '#ff5a1f') {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const paint = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(paintHex), metalness: 0.66, roughness: 0.24, clearcoat: 1, clearcoatRoughness: 0.045,
    envMapIntensity: 1.35,
  });
  const paintDark = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(paintHex).multiplyScalar(0.55), metalness: 0.6, roughness: 0.32, clearcoat: 0.8, envMapIntensity: 1.1,
  });
  const carbon = new THREE.MeshStandardMaterial({ color: 0x101215, roughness: 0.36, metalness: 0.55, envMapIntensity: 0.9 });
  const blackPlastic = new THREE.MeshStandardMaterial({ color: 0x08090b, roughness: 0.62, metalness: 0.15 });
  const glass = glassBase.clone();
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x0c0c0e, roughness: 0.9, metalness: 0.02 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xd0d4da, roughness: 0.18, metalness: 0.96, envMapIntensity: 1.5 });
  const rimDark = new THREE.MeshStandardMaterial({ color: 0x33373d, roughness: 0.35, metalness: 0.85 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xd7dbe0, roughness: 0.12, metalness: 1, envMapIntensity: 1.5 });
  const caliperMat = new THREE.MeshStandardMaterial({ color: 0xe23a1c, roughness: 0.35, metalness: 0.4 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x320303, emissive: 0xff1a10, emissiveIntensity: 2.1, roughness: 0.28, metalness: 0.1 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff0d1, emissiveIntensity: 2.0, roughness: 0.2 });
  const plateMat = new THREE.MeshStandardMaterial({ map: licensePlateTexture('SUNSET'), roughness: 0.55, metalness: 0.1 });
  const badgeMat = new THREE.MeshStandardMaterial({ color: 0xf2c260, roughness: 0.25, metalness: 0.9 });

  const WHEEL_R = 0.40;
  const FRONT_AXLE = 1.36;
  const REAR_AXLE = -1.36;
  const ARCH_R = 0.54;

  // ---- body shell
  const belt = [
    [-2.10, 0.27], [-2.21, 0.42], [-2.20, 0.64], [-2.11, 0.82], [-1.88, 0.91], [-1.40, 0.935],
    [-0.70, 0.925], [0.0, 0.905], [0.72, 0.875], [1.42, 0.825], [2.02, 0.715], [2.19, 0.56],
    [2.19, 0.38], [2.06, 0.25],
  ];
  const shellPts = bodyWithArches(belt, { frontAxle: FRONT_AXLE, rearAxle: REAR_AXLE, wheelR: WHEEL_R, archR: ARCH_R, floorY: 0.225 });
  const shellGeo = extrudeProfileX(shellPts, 1.88, 0.07, 4);
  const shell = new THREE.Mesh(shellGeo, paint);
  shell.castShadow = true;
  shell.receiveShadow = true;
  body.add(shell);

  // ---- greenhouse
  const cabinPts = [
    [-1.34, 0.90], [-0.80, 1.28], [-0.56, 1.345], [0.08, 1.345], [0.30, 1.30], [0.98, 0.88], [-1.34, 0.88],
  ];
  const cabin = new THREE.Mesh(extrudeProfileX(cabinPts, 1.44, 0.045, 3), glass);
  cabin.castShadow = true;
  body.add(cabin);
  // painted roof
  const roof = new THREE.Mesh(new RoundedBoxGeometry(1.32, 0.065, 0.84, 3, 0.032), paint);
  roof.position.set(0, 1.395, -0.235);
  roof.castShadow = true;
  body.add(roof);
  // A-pillars
  for (const sx of [-1, 1]) {
    const ap = new THREE.Mesh(new RoundedBoxGeometry(0.075, 0.065, 0.76, 2, 0.025), paint);
    ap.position.set(sx * 0.695, 1.135, 0.64);
    ap.rotation.x = 0.6;
    body.add(ap);
    // roof rail
    const rail = new THREE.Mesh(new RoundedBoxGeometry(0.07, 0.06, 1.0, 2, 0.025), paint);
    rail.position.set(sx * 0.70, 1.318, -0.25);
    rail.rotation.x = 0.035;
    body.add(rail);
  }
  // dark window trim / rear louvres on engine deck
  const deck = new THREE.Mesh(new RoundedBoxGeometry(0.98, 0.035, 0.46, 2, 0.015), carbon);
  deck.position.set(0, 0.978, -1.46);
  deck.rotation.x = -0.055;
  body.add(deck);
  for (let i = 0; i < 4; i++) {
    const louvre = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.018, 0.045), paintDark);
    louvre.position.set(0, 1.01 - i * 0.011, -1.30 - i * 0.1);
    louvre.rotation.x = -0.055;
    body.add(louvre);
  }

  // ---- side skirts, intakes, mirrors
  for (const sx of [-1, 1]) {
    const skirt = new THREE.Mesh(new RoundedBoxGeometry(0.11, 0.13, 2.55, 2, 0.04), carbon);
    skirt.position.set(sx * 0.925, 0.225, 0.0);
    skirt.castShadow = true;
    body.add(skirt);
    const intake = new THREE.Mesh(new RoundedBoxGeometry(0.07, 0.22, 0.5, 2, 0.035), carbon);
    intake.position.set(sx * 0.942, 0.65, -0.42);
    intake.rotation.x = -0.1;
    body.add(intake);
    const intakeFin = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.035, 0.42), paint);
    intakeFin.position.set(sx * 0.952, 0.68, -0.42);
    body.add(intakeFin);
    // door seam
    const seam = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.46, 0.018), blackPlastic);
    seam.position.set(sx * 0.945, 0.66, 0.58);
    body.add(seam);
    // mirror
    const mirrorArm = new THREE.Mesh(new RoundedBoxGeometry(0.15, 0.045, 0.07, 2, 0.018), carbon);
    mirrorArm.position.set(sx * 0.965, 0.955, 0.7);
    body.add(mirrorArm);
    const mirror = new THREE.Mesh(new RoundedBoxGeometry(0.21, 0.095, 0.16, 3, 0.042), paint);
    mirror.position.set(sx * 1.04, 0.995, 0.67);
    mirror.rotation.y = sx * -0.16;
    mirror.castShadow = true;
    body.add(mirror);
    const mirrorGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.062), chrome);
    mirrorGlass.position.set(sx * 1.04, 0.998, 0.586);
    mirrorGlass.rotation.y = Math.PI;
    body.add(mirrorGlass);
  }

  // ---- front end
  const splitter = new THREE.Mesh(new RoundedBoxGeometry(1.84, 0.055, 0.36, 2, 0.025), carbon);
  splitter.position.set(0, 0.185, 2.12);
  splitter.castShadow = true;
  body.add(splitter);
  for (const sx of [-1, 1]) {
    const canard = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.035, 0.24, 2, 0.015), carbon);
    canard.position.set(sx * 0.82, 0.26, 2.1);
    canard.rotation.y = sx * 0.25;
    body.add(canard);
    // headlight recess + LED blade
    const housing = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.11, 0.1, 2, 0.035), carbon);
    housing.position.set(sx * 0.61, 0.68, 2.20);
    housing.rotation.y = sx * 0.2;
    housing.rotation.x = -0.22;
    body.add(housing);
    const led = new THREE.Mesh(new RoundedBoxGeometry(0.43, 0.05, 0.045, 2, 0.02), headMat);
    led.position.set(sx * 0.61, 0.685, 2.26);
    led.rotation.y = sx * 0.2;
    led.rotation.x = -0.22;
    body.add(led);
    const drl = new THREE.Mesh(new RoundedBoxGeometry(0.035, 0.11, 0.04, 2, 0.015), headMat);
    drl.position.set(sx * 0.835, 0.605, 2.20);
    drl.rotation.y = sx * 0.2;
    body.add(drl);
    // front intake
    const intake = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.17, 0.08, 2, 0.035), carbon);
    intake.position.set(sx * 0.68, 0.42, 2.235);
    intake.rotation.y = sx * 0.22;
    body.add(intake);
  }
  const grille = new THREE.Mesh(new RoundedBoxGeometry(1.02, 0.15, 0.09, 2, 0.035), carbon);
  grille.position.set(0, 0.415, 2.265);
  body.add(grille);
  const noseBadge = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.025, 16), badgeMat);
  noseBadge.rotation.x = Math.PI / 2;
  noseBadge.position.set(0, 0.61, 2.30);
  body.add(noseBadge);

  // ---- rear end
  const rearPanel = new THREE.Mesh(new RoundedBoxGeometry(1.62, 0.24, 0.07, 2, 0.03), carbon);
  rearPanel.position.set(0, 0.545, 2.27 * -1);
  body.add(rearPanel);
  const taillightHousing = new THREE.Mesh(new RoundedBoxGeometry(1.76, 0.165, 0.075, 2, 0.035), blackPlastic);
  taillightHousing.position.set(0, 0.76, -2.275);
  body.add(taillightHousing);
  const tailBar = new THREE.Mesh(new RoundedBoxGeometry(1.62, 0.058, 0.035, 2, 0.02), tailMat);
  tailBar.position.set(0, 0.79, -2.32);
  body.add(tailBar);
  for (const sx of [-1, 1]) {
    const tailDrop = new THREE.Mesh(new RoundedBoxGeometry(0.065, 0.22, 0.035, 2, 0.02), tailMat);
    tailDrop.position.set(sx * 0.77, 0.70, -2.32);
    tailDrop.rotation.z = sx * 0.2;
    body.add(tailDrop);
    const innerLight = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.035, 0.035, 2, 0.015), tailMat);
    innerLight.position.set(sx * 0.3, 0.74, -2.318);
    body.add(innerLight);
  }
  // license plate + frame
  const plateFrame = new THREE.Mesh(new RoundedBoxGeometry(0.55, 0.22, 0.035, 2, 0.02), carbon);
  plateFrame.position.set(0, 0.545, -2.315);
  body.add(plateFrame);
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.155), plateMat);
  plate.position.set(0, 0.548, -2.336);
  plate.rotation.y = Math.PI;
  body.add(plate);
  // diffuser
  const diffuser = new THREE.Mesh(new RoundedBoxGeometry(1.68, 0.19, 0.3, 2, 0.04), carbon);
  diffuser.position.set(0, 0.24, -2.17);
  body.add(diffuser);
  for (const fx of [-0.58, -0.3, 0.3, 0.58]) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.21, 0.42), carbon);
    fin.position.set(fx, 0.22, -2.27);
    body.add(fin);
  }
  // quad exhaust
  for (const ex of [-0.53, -0.4, 0.4, 0.53]) {
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.058, 0.16, 14, 1, true), chrome);
    tip.rotation.x = Math.PI / 2;
    tip.position.set(ex, 0.33, -2.33);
    body.add(tip);
    const soot = new THREE.Mesh(new THREE.CircleGeometry(0.048, 14), blackPlastic);
    soot.rotation.y = Math.PI;
    soot.position.set(ex, 0.33, -2.395);
    body.add(soot);
  }
  // rear wing
  const wing = new THREE.Mesh(new RoundedBoxGeometry(1.84, 0.065, 0.44, 3, 0.028), paint);
  wing.position.set(0, 1.165, -2.02);
  wing.rotation.x = 0.11;
  wing.castShadow = true;
  body.add(wing);
  const wingGurney = new THREE.Mesh(new RoundedBoxGeometry(1.8, 0.03, 0.05, 2, 0.012), carbon);
  wingGurney.position.set(0, 1.2, -2.235);
  body.add(wingGurney);
  for (const sx of [-1, 1]) {
    const endplate = new THREE.Mesh(new RoundedBoxGeometry(0.055, 0.22, 0.54, 2, 0.022), carbon);
    endplate.position.set(sx * 0.93, 1.145, -2.03);
    body.add(endplate);
    const strut = new THREE.Mesh(new RoundedBoxGeometry(0.075, 0.25, 0.22, 2, 0.025), carbon);
    strut.position.set(sx * 0.57, 1.03, -2.0);
    strut.rotation.x = -0.12;
    body.add(strut);
  }
  // side marker / badge
  const sideBadge = new THREE.Mesh(new RoundedBoxGeometry(0.02, 0.07, 0.26, 2, 0.01), badgeMat);
  sideBadge.position.set(-0.947, 0.81, 0.75);
  body.add(sideBadge);
  const sideBadge2 = sideBadge.clone();
  sideBadge2.position.x = 0.947;
  body.add(sideBadge2);

  // ---- wheels
  const wheels = [];
  const makeHeroWheel = (side, isFront, axleZ, width) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.88, WHEEL_R, axleZ);
    const steer = new THREE.Group();
    pivot.add(steer);
    const spin = new THREE.Group();
    steer.add(spin);

    const tireGeo = new THREE.TorusGeometry(WHEEL_R * 0.79, WHEEL_R * 0.21, 14, 32);
    tireGeo.rotateY(Math.PI / 2);
    tireGeo.scale(width / (WHEEL_R * 0.42), 1, 1);
    const tire = new THREE.Mesh(tireGeo, tireMat);
    tire.castShadow = true;
    spin.add(tire);

    // rim barrel + brake disc
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, width * 0.62, 24, 1, true), rimDark);
    barrel.rotation.z = Math.PI / 2;
    spin.add(barrel);
    const outerX = side * (width / 2 - 0.035);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.255, 0.255, 0.03, 24), new THREE.MeshStandardMaterial({ color: 0x8e9299, roughness: 0.35, metalness: 0.9 }));
    disc.rotation.z = Math.PI / 2;
    disc.position.x = side * (width / 2 - 0.12);
    spin.add(disc);
    const caliper = new THREE.Mesh(new RoundedBoxGeometry(0.07, 0.17, 0.1, 2, 0.025), caliperMat);
    caliper.position.set(side * (width / 2 - 0.105), 0.13, -0.1);
    spin.add(caliper);

    // rim lip
    const lip = new THREE.Mesh(new THREE.TorusGeometry(0.292, 0.02, 8, 32), rimMat);
    lip.rotation.y = Math.PI / 2;
    lip.position.x = outerX;
    spin.add(lip);
    // 7 twin spokes
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const holder = new THREE.Group();
      holder.rotation.x = a;
      for (const off of [-0.017, 0.017]) {
        const spoke = new THREE.Mesh(new RoundedBoxGeometry(0.034, 0.265, 0.036, 2, 0.012), rimMat);
        spoke.position.set(outerX, 0.155, off);
        holder.add(spoke);
      }
      spin.add(holder);
    }
    // hub
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.06, 18), rimMat);
    hub.rotation.z = Math.PI / 2;
    hub.position.x = outerX + side * 0.012;
    spin.add(hub);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.02, 14), badgeMat);
    cap.rotation.z = Math.PI / 2;
    cap.position.x = outerX + side * 0.045;
    spin.add(cap);

    root.add(pivot);
    wheels.push({ pivot, steer, spin, isFront });
  };
  makeHeroWheel(-1, true, FRONT_AXLE, 0.32);
  makeHeroWheel(1, true, FRONT_AXLE, 0.32);
  makeHeroWheel(-1, false, REAR_AXLE, 0.37);
  makeHeroWheel(1, false, REAR_AXLE, 0.37);

  const brakeTargets = { tailMat, headMat };
  const baseTail = 2.1;

  return {
    root,
    body,
    wheels,
    paintMaterial: paint,
    paintDarkMaterial: paintDark,
    brakeTargets,
    setPaint(hex) {
      paint.color.set(hex);
      paintDark.color.set(hex).multiplyScalar(0.55);
    },
    setBraking(on) {
      tailMat.emissiveIntensity = on ? 5.2 : baseTail;
    },
    updateVisual({ speed = 0, steer = 0, roll = 0, pitch = 0, braking = false, dt = 1 / 60 } = {}) {
      for (const w of wheels) {
        if (w.isFront) w.steer.rotation.y = steer * 0.48;
        w.spin.rotation.x += (speed / WHEEL_R) * dt;
      }
      body.rotation.z = THREE.MathUtils.lerp(body.rotation.z, roll, 0.12);
      body.rotation.x = THREE.MathUtils.lerp(body.rotation.x, pitch, 0.1);
      body.position.y = THREE.MathUtils.lerp(body.position.y, pitch === 0 && roll === 0 ? 0 : 0.012, 0.1);
      tailMat.emissiveIntensity = THREE.MathUtils.lerp(tailMat.emissiveIntensity, braking ? 5.4 : baseTail, 0.25);
    },
  };
}

// ============================================================ TRAFFIC / DRIVABLE VEHICLES

const TRAFFIC_DEFS = {
  sedan: {
    len: 4.55, width: 1.84, wheelR: 0.34, frontAxle: 1.4, rearAxle: -1.38, track: 0.82, archR: 0.48,
    belt: [[-2.12, 0.27], [-2.26, 0.44], [-2.25, 0.78], [-2.1, 0.9], [-1.5, 0.93], [-0.7, 0.925], [0.15, 0.91], [0.95, 0.88], [1.65, 0.8], [2.14, 0.7], [2.28, 0.54], [2.23, 0.34], [2.1, 0.24]],
    cabin: [[-1.48, 0.915], [-0.98, 1.29], [-0.72, 1.4], [0.22, 1.4], [0.44, 1.35], [1.02, 0.895], [-1.48, 0.875]],
    roof: { w: 1.24, y: 1.44, z: -0.26, len: 0.92 },
    glassW: 1.48, bevel: 0.055, headY: 0.7, tailY: 0.82, seat: null,
  },
  suv: {
    len: 4.85, width: 1.96, wheelR: 0.39, frontAxle: 1.48, rearAxle: -1.46, track: 0.88, archR: 0.56,
    belt: [[-2.2, 0.32], [-2.36, 0.52], [-2.36, 0.98], [-2.2, 1.08], [-1.2, 1.08], [0.4, 1.06], [1.35, 1.0], [2.05, 0.9], [2.3, 0.72], [2.34, 0.48], [2.2, 0.3], [2.1, 0.26]],
    cabin: [[-2.14, 1.06], [-2.02, 1.66], [-1.82, 1.79], [0.52, 1.79], [0.7, 1.72], [1.34, 1.05], [-2.14, 1.02]],
    roof: { w: 1.54, y: 1.83, z: -0.58, len: 2.28 },
    glassW: 1.62, bevel: 0.06, headY: 0.9, tailY: 1.0, seat: null, roofRails: true,
  },
  taxi: {
    len: 4.55, width: 1.84, wheelR: 0.34, frontAxle: 1.4, rearAxle: -1.38, track: 0.82, archR: 0.48, taxi: true,
    belt: [[-2.12, 0.27], [-2.26, 0.44], [-2.25, 0.78], [-2.1, 0.9], [-1.5, 0.93], [-0.7, 0.925], [0.15, 0.91], [0.95, 0.88], [1.65, 0.8], [2.14, 0.7], [2.28, 0.54], [2.23, 0.34], [2.1, 0.24]],
    cabin: [[-1.48, 0.915], [-0.98, 1.29], [-0.72, 1.4], [0.22, 1.4], [0.44, 1.35], [1.02, 0.895], [-1.48, 0.875]],
    roof: { w: 1.24, y: 1.44, z: -0.26, len: 0.92 },
    glassW: 1.48, bevel: 0.055, headY: 0.7, tailY: 0.82, seat: null,
  },
  van: {
    len: 5.15, width: 2.0, wheelR: 0.38, frontAxle: 1.6, rearAxle: -1.55, track: 0.9, archR: 0.55,
    belt: [[-2.38, 0.32], [-2.55, 0.5], [-2.55, 1.05], [-2.42, 1.12], [-1.2, 1.12], [0.6, 1.1], [1.5, 1.03], [2.2, 0.94], [2.42, 0.74], [2.46, 0.48], [2.32, 0.3], [2.2, 0.26]],
    cabin: [[-2.42, 1.1], [-2.38, 1.98], [-2.22, 2.08], [1.05, 2.02], [1.2, 1.94], [1.52, 1.08], [-2.42, 1.06]],
    roof: { w: 1.7, y: 2.11, z: -0.9, len: 3.0 },
    glassW: 1.72, bevel: 0.06, headY: 0.92, tailY: 1.0, seat: null, sidePanel: true,
  },
  classic: {
    len: 5.05, width: 1.94, wheelR: 0.355, frontAxle: 1.62, rearAxle: -1.5, track: 0.86, archR: 0.5, classic: true,
    belt: [[-2.42, 0.27], [-2.56, 0.44], [-2.55, 0.72], [-2.38, 0.84], [-1.6, 0.88], [-0.7, 0.88], [0.1, 0.87], [0.95, 0.84], [1.75, 0.79], [2.32, 0.68], [2.48, 0.52], [2.4, 0.32], [2.25, 0.23]],
    cabin: [[-1.5, 0.865], [-1.08, 1.24], [-0.86, 1.35], [0.16, 1.35], [0.34, 1.3], [0.96, 0.85], [-1.5, 0.83]],
    roof: { w: 1.34, y: 1.39, z: -0.36, len: 1.02 },
    glassW: 1.52, bevel: 0.055, headY: 0.67, tailY: 0.76, seat: null, whiteWall: true, chromeBumpers: true,
  },
  sports: {
    len: 4.5, width: 1.95, wheelR: 0.35, frontAxle: 1.4, rearAxle: -1.36, track: 0.86, archR: 0.5,
    belt: [[-2.08, 0.22], [-2.22, 0.36], [-2.22, 0.6], [-2.06, 0.72], [-1.3, 0.8], [-0.4, 0.82], [0.5, 0.79], [1.2, 0.71], [1.95, 0.58], [2.18, 0.46], [2.18, 0.31], [2.05, 0.21]],
    cabin: [[-1.25, 0.8], [-0.66, 1.11], [-0.36, 1.17], [0.24, 1.15], [0.48, 1.08], [1.1, 0.76], [-1.25, 0.76]],
    roof: { w: 1.2, y: 1.21, z: -0.2, len: 0.78 },
    glassW: 1.42, bevel: 0.065, headY: 0.58, tailY: 0.66, seat: null, sportsTrim: true,
  },
  luxury: {
    len: 5.15, width: 1.97, wheelR: 0.36, frontAxle: 1.62, rearAxle: -1.58, track: 0.87, archR: 0.5,
    belt: [[-2.42, 0.28], [-2.58, 0.45], [-2.57, 0.76], [-2.42, 0.88], [-1.7, 0.92], [-0.7, 0.93], [0.3, 0.92], [1.15, 0.88], [1.9, 0.8], [2.42, 0.68], [2.58, 0.5], [2.5, 0.32], [2.36, 0.24]],
    cabin: [[-1.72, 0.9], [-1.05, 1.3], [-0.75, 1.4], [0.35, 1.4], [0.6, 1.34], [1.2, 0.88], [-1.72, 0.86]],
    roof: { w: 1.34, y: 1.44, z: -0.2, len: 1.1 },
    glassW: 1.56, bevel: 0.055, headY: 0.68, tailY: 0.82, seat: null, luxuryTrim: true,
  },
  pickup: {
    len: 5.3, width: 2.0, wheelR: 0.4, frontAxle: 1.68, rearAxle: -1.6, track: 0.9, archR: 0.56, pickup: true,
    belt: [[-2.55, 0.36], [-2.68, 0.55], [-2.68, 1.02], [-2.5, 1.12], [-1.2, 1.12], [0.45, 1.1], [1.25, 1.04], [2.0, 0.95], [2.44, 0.8], [2.6, 0.6], [2.52, 0.38], [2.36, 0.3]],
    cabin: [[-1.28, 1.1], [-1.18, 1.78], [-0.95, 1.88], [0.5, 1.88], [0.72, 1.8], [1.35, 1.08], [-1.28, 1.06]],
    roof: { w: 1.6, y: 1.92, z: -0.25, len: 1.45 },
    glassW: 1.66, bevel: 0.06, headY: 0.95, tailY: 0.92, seat: null,
  },
  police: {
    len: 4.85, width: 1.9, wheelR: 0.35, frontAxle: 1.48, rearAxle: -1.46, track: 0.85, archR: 0.5, police: true, siren: true, roofWhite: true,
    belt: [[-2.25, 0.27], [-2.4, 0.45], [-2.39, 0.8], [-2.24, 0.92], [-1.55, 0.95], [-0.7, 0.95], [0.2, 0.93], [1.0, 0.9], [1.72, 0.82], [2.26, 0.71], [2.4, 0.54], [2.34, 0.34], [2.2, 0.24]],
    cabin: [[-1.56, 0.935], [-1.04, 1.31], [-0.76, 1.42], [0.24, 1.42], [0.48, 1.36], [1.08, 0.91], [-1.56, 0.895]],
    roof: { w: 1.3, y: 1.46, z: -0.27, len: 0.96 },
    glassW: 1.52, bevel: 0.055, headY: 0.72, tailY: 0.84, seat: null,
  },
};

// Custom vehicles: bus, semi, fire engine, ambulance, rickshaw
TRAFFIC_DEFS.bus = { len: 11.3, width: 2.55, wheelR: 0.5, track: 1.08, custom: 'bus', collRadius: 4.4 };
TRAFFIC_DEFS.semi = { len: 15.2, width: 2.55, wheelR: 0.52, track: 1.1, custom: 'semi', collRadius: 4.8 };
TRAFFIC_DEFS.fire = { len: 9.4, width: 2.5, wheelR: 0.5, track: 1.08, custom: 'fire', collRadius: 3.8, siren: true };
TRAFFIC_DEFS.ambulance = { len: 7.4, width: 2.4, wheelR: 0.44, track: 1.02, custom: 'ambulance', collRadius: 3.2, siren: true };
TRAFFIC_DEFS.rickshaw = { len: 2.8, width: 1.36, wheelR: 0.3, track: 0.62, custom: 'rickshaw', collRadius: 1.7 };

const trafficTireMat = new THREE.MeshStandardMaterial({ color: 0x0d0d0f, roughness: 0.92 });
const trafficGlassMat = new THREE.MeshPhysicalMaterial({ color: 0x0b1219, roughness: 0.06, metalness: 0.4, clearcoat: 1, envMapIntensity: 1.4 });
const whiteWallMat = new THREE.MeshStandardMaterial({ color: 0xf1efe8, roughness: 0.8 });
const trafficBlack = new THREE.MeshStandardMaterial({ color: 0x0e0f11, roughness: 0.65, metalness: 0.15 });
const trafficChrome = new THREE.MeshStandardMaterial({ color: 0xd5d9de, roughness: 0.14, metalness: 1, envMapIntensity: 1.4 });
const trafficHeadMat = new THREE.MeshStandardMaterial({ color: 0xfff6e0, emissive: 0xffedc8, emissiveIntensity: 1.5, roughness: 0.3 });
const trafficTailMat = new THREE.MeshStandardMaterial({ color: 0x3d0505, emissive: 0xff1d12, emissiveIntensity: 1.7, roughness: 0.35 });
const wheelFaceMat = new THREE.MeshStandardMaterial({ map: wheelFaceTexture(), roughness: 0.42, metalness: 0.55 });
const silverMat = new THREE.MeshStandardMaterial({ color: 0xb9bec4, roughness: 0.32, metalness: 0.8, envMapIntensity: 1.1 });
const rubberMat = new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.85 });
const taxiSignTex = signTexture({ text: 'TAXI', w: 256, h: 128, bg: '#ffe27a', color: '#151515', font: '900 92px "Arial Narrow", Impact, sans-serif' });
const metroSignTex = signTexture({ text: 'METRO  ·  K9 ELECTRIC', w: 512, h: 128, bg: '#0d1014', color: '#ffb347', font: '900 56px "Arial Narrow", Impact, sans-serif' });
const lfdSignTex = signTexture({ text: 'LAFD 27', w: 256, h: 128, bg: '#a5170f', color: '#fff4d9', border: '#f2c35a', font: '900 68px "Arial Narrow", Impact, sans-serif' });
const lapdSignTex = signTexture({ text: 'LAPD', w: 256, h: 128, bg: '#f4f4f0', color: '#141414', font: '900 84px "Arial Narrow", Impact, sans-serif' });
const ambulanceSignTex = signTexture({ text: 'AMBULANCE', w: 512, h: 128, bg: '#f2f0ea', color: '#b6211a', font: '900 72px "Arial Narrow", Impact, sans-serif' });

let cachedWheel = {};
function getTrafficWheelGeo(width, wheelR) {
  const key = `${width.toFixed(2)}_${wheelR.toFixed(2)}`;
  if (!cachedWheel[key]) {
    const tireGeo = new THREE.TorusGeometry(wheelR * 0.8, wheelR * 0.2, 10, 22);
    tireGeo.rotateY(Math.PI / 2);
    tireGeo.scale(width / (wheelR * 0.4), 1, 1);
    cachedWheel[key] = tireGeo;
  }
  return cachedWheel[key];
}

function addVehicleWheels(root, def, { tireWidth = 0.24, axles, whiteWall = false } = {}) {
  const wheels = [];
  const rimGeo = new THREE.CylinderGeometry(def.wheelR * 0.98, def.wheelR * 0.98, 0.045, 20);
  rimGeo.rotateZ(Math.PI / 2);
  const list = axles || [
    { z: def.frontAxle, steer: true },
    { z: def.rearAxle, steer: false },
  ];
  for (const axle of list) {
    // An axle can be a single off-centre wheel (e.g. the rickshaw's front wheel)
    // or a normal pair mirrored about the centreline.
    const wheelXs = axle.single ? [axle.x ?? 0] : [-1, 1];
    for (const wx of wheelXs) {
      const side = axle.single ? 1 : wx;
      const tw = axle.dual ? tireWidth * 2.1 : tireWidth;
      const wheelGeo = getTrafficWheelGeo(tw, def.wheelR);
      const pivot = new THREE.Group();
      pivot.position.set(axle.single ? wx : wx * (axle.x ?? def.track), def.wheelR, axle.z);
      const steer = new THREE.Group();
      pivot.add(steer);
      const spin = new THREE.Group();
      steer.add(spin);
      const tire = new THREE.Mesh(wheelGeo, trafficTireMat);
      tire.castShadow = true;
      spin.add(tire);
      const rim = new THREE.Mesh(rimGeo, [trafficChrome, def.hubDark ? trafficBlack : wheelFaceMat, def.hubDark ? trafficBlack : wheelFaceMat]);
      rim.position.x = side * (tw * 0.14);
      spin.add(rim);
      if (whiteWall) {
        const ww = new THREE.Mesh(new THREE.TorusGeometry(def.wheelR * 0.72, 0.035, 8, 24), whiteWallMat);
        ww.rotation.y = Math.PI / 2;
        ww.position.x = side * (tw * 0.42);
        spin.add(ww);
      }
      root.add(pivot);
      wheels.push({ spin, steer, isFront: Boolean(axle.steer) });
    }
  }
  return wheels;
}

function makeBox(parent, w, h, d, mat, x, y, z, r = 0.06, castShadow = true) {
  const mesh = new THREE.Mesh(r > 0 ? new RoundedBoxGeometry(w, h, d, Math.max(2, Math.min(4, Math.round(r * 12))), Math.min(r, w / 2.2, h / 2.2, d / 2.2)) : new THREE.BoxGeometry(w, h, d), mat);
  mesh.position.set(x, y, z);
  if (castShadow) mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}

function addSirenBar(parent, y, z, length, mats, { width = 1.35 } = {}) {
  const barBase = makeBox(parent, width, 0.1, 0.34, trafficBlack, 0, y, z, 0.04);
  void barBase;
  const half = width * 0.4;
  const redMat = new THREE.MeshBasicMaterial({ color: 0xff2418, toneMapped: false });
  const blueMat = new THREE.MeshBasicMaterial({ color: 0x2a6bff, toneMapped: false });
  const red = makeBox(parent, half, 0.15, 0.28, redMat, -width * 0.22, y + 0.11, z, 0.045, false);
  const blue = makeBox(parent, half, 0.15, 0.28, blueMat, width * 0.22, y + 0.11, z, 0.045, false);
  void length;
  mats.push({ mat: redMat, bright: 0xff3a26, dim: 0x3a0805, group: 0 });
  mats.push({ mat: blueMat, bright: 0x3f82ff, dim: 0x061233, group: 1 });
  return { red, blue };
}

function finishVehicle(root, body, def, paint, tailMat, headMat, wheels, sirenMats, extra = {}) {
  const tailBase = 1.75;
  const state = { phase: 0 };
  return {
    root,
    type: extra.type,
    def,
    wheels,
    paintMaterial: paint,
    _state: state,
    setPaint(hex) {
      if (paint) {
        paint.color.set(hex);
        if (extra.paintDark) extra.paintDark.color.set(hex).multiplyScalar(0.55);
      }
    },
    setBraking(on) {
      tailMat.emissiveIntensity = on ? 5 : tailBase;
    },
    updateVisual({ speed = 0, steer = 0, dt = 1 / 60, braking = false, roll = 0, pitch = 0, elapsed = 0 } = {}) {
      for (const w of wheels) {
        if (w.isFront) w.steer.rotation.y = steer * 0.4;
        w.spin.rotation.x += (speed / def.wheelR) * dt;
      }
      if (body) {
        body.rotation.z = THREE.MathUtils.lerp(body.rotation.z, roll, 0.12);
        body.rotation.x = THREE.MathUtils.lerp(body.rotation.x, pitch, 0.1);
      }
      tailMat.emissiveIntensity = THREE.MathUtils.lerp(tailMat.emissiveIntensity, braking ? 4.9 : tailBase, 0.25);
      if (sirenMats && sirenMats.length) {
        const step = Math.floor(elapsed * 7 + state.phase) % 4;
        const redOn = step === 0 || step === 2;
        const blueOn = step === 1 || step === 3;
        for (const s of sirenMats) {
          const on = s.group === 0 ? redOn : blueOn;
          s.mat.color.setHex(on ? s.bright : s.dim);
        }
      }
    },
  };
}

function buildProfileVehicle(type, colorHex, def) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const paint = new THREE.MeshPhysicalMaterial({ color: colorHex, metalness: 0.58, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.07, envMapIntensity: 1.2 });
  const tailMat = trafficTailMat.clone();
  const headMat = trafficHeadMat.clone();
  const trimMat = def.chromeBumpers || def.luxuryTrim ? trafficChrome : trafficBlack;
  const sirenMats = [];

  const pts = bodyWithArches(def.belt, { frontAxle: def.frontAxle, rearAxle: def.rearAxle, wheelR: def.wheelR, archR: def.archR, floorY: 0.22 });
  const shell = new THREE.Mesh(extrudeProfileX(pts, def.width - def.bevel * 2, def.bevel, 3), paint);
  shell.castShadow = true;
  shell.receiveShadow = true;
  body.add(shell);

  // greenhouse
  const cabin = new THREE.Mesh(extrudeProfileX(def.cabin, def.glassW, 0.04, 2), trafficGlassMat);
  cabin.castShadow = true;
  body.add(cabin);
  const r = def.roof;
  const roofMat = def.roofWhite ? new THREE.MeshStandardMaterial({ color: 0xf1f0ea, roughness: 0.35, metalness: 0.2 }) : paint;
  const roof = new THREE.Mesh(new RoundedBoxGeometry(r.w, 0.07, r.len, 2, 0.035), roofMat);
  roof.position.set(0, r.y, r.z);
  roof.castShadow = true;
  body.add(roof);
  if (def.roofRails) {
    for (const sx of [-1, 1]) {
      const rail = new THREE.Mesh(new RoundedBoxGeometry(0.06, 0.06, r.len * 0.86, 2, 0.025), trafficBlack);
      rail.position.set(sx * (r.w / 2 - 0.1), r.y + 0.065, r.z);
      body.add(rail);
    }
  }
  if (def.sidePanel) {
    for (const sx of [-1, 1]) {
      const seam = new THREE.Mesh(new THREE.BoxGeometry(0.02, 1.15, 0.035), trafficBlack);
      seam.position.set(sx * (def.width / 2 + 0.002), 1.15, 0.25);
      body.add(seam);
      const seam2 = seam.clone();
      seam2.position.z = -0.85;
      body.add(seam2);
      const handle = new THREE.Mesh(new RoundedBoxGeometry(0.035, 0.05, 0.24, 2, 0.02), trafficChrome);
      handle.position.set(sx * (def.width / 2 + 0.02), 1.18, 0.0);
      body.add(handle);
      // faded surf stripe
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.16, 4.6), new THREE.MeshStandardMaterial({ color: 0xe0a13a, roughness: 0.6 }));
      stripe.position.set(sx * (def.width / 2 + 0.004), 0.86, -0.05);
      body.add(stripe);
    }
  }
  // bumpers
  const frontZ = def.len / 2 - 0.01;
  const rearZ = -def.len / 2 + 0.01;
  const bumperMat = def.sportsTrim ? trafficBlack : trimMat;
  const frontBumper = new THREE.Mesh(new RoundedBoxGeometry(def.width * 0.93, def.chromeBumpers ? 0.16 : 0.2, def.sportsTrim ? 0.3 : 0.24, 2, 0.06), bumperMat);
  frontBumper.position.set(0, def.sportsTrim ? 0.25 : def.chromeBumpers ? 0.46 : 0.36, frontZ - 0.04);
  body.add(frontBumper);
  const rearBumper = new THREE.Mesh(new RoundedBoxGeometry(def.width * 0.93, def.chromeBumpers ? 0.16 : 0.2, 0.22, 2, 0.06), bumperMat);
  rearBumper.position.set(0, def.chromeBumpers ? 0.46 : def.sportsTrim ? 0.3 : 0.36, rearZ + 0.02);
  body.add(rearBumper);
  const grille = new THREE.Mesh(new RoundedBoxGeometry(def.width * (def.luxuryTrim ? 0.5 : 0.42), def.luxuryTrim ? 0.24 : 0.17, 0.06, 2, 0.03), def.luxuryTrim ? trafficChrome : trafficBlack);
  grille.position.set(0, def.headY - 0.12, frontZ + 0.035);
  body.add(grille);
  if (def.luxuryTrim) {
    for (let k = -2; k <= 2; k++) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.21, 0.075), trafficBlack);
      bar.position.set(k * def.width * 0.055, def.headY - 0.12, frontZ + 0.045);
      body.add(bar);
    }
    for (const sx of [-1, 1]) {
      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.035, 2.9), trafficChrome);
      trim.position.set(sx * (def.width / 2 + 0.004), r.y - 0.09, 0.0);
      body.add(trim);
    }
  }

  // lights
  for (const sx of [-1, 1]) {
    const hl = new THREE.Mesh(new RoundedBoxGeometry(def.sportsTrim ? 0.42 : 0.4, def.sportsTrim ? 0.075 : 0.11, 0.07, 2, 0.03), def.classic ? trafficChrome : headMat);
    hl.position.set(sx * def.width * 0.31, def.headY, frontZ + 0.035);
    body.add(hl);
    if (def.classic) {
      const lens = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.07, 0.03, 2, 0.02), headMat);
      lens.position.set(sx * def.width * 0.31, def.headY, frontZ + 0.08);
      body.add(lens);
    }
    const tl = new THREE.Mesh(new RoundedBoxGeometry(def.classic ? 0.46 : 0.4, def.classic ? 0.1 : 0.14, 0.06, 2, 0.03), tailMat);
    tl.position.set(sx * def.width * 0.3, def.tailY, rearZ - 0.02);
    body.add(tl);
  }
  // license plate
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.14), new THREE.MeshStandardMaterial({ map: licensePlateTexture(type === 'taxi' ? 'LA TAXI' : type === 'police' ? 'LAPD 1' : 'CALIFORNIA'), roughness: 0.6 }));
  plate.position.set(0, def.classic ? 0.47 : 0.5, rearZ - 0.135);
  plate.rotation.y = Math.PI;
  body.add(plate);

  // taxi roof sign
  if (def.taxi) {
    const box = new THREE.Mesh(new RoundedBoxGeometry(0.62, 0.2, 0.26, 2, 0.06), new THREE.MeshStandardMaterial({ color: 0xffe07a, emissive: 0xffd166, emissiveIntensity: 0.6, roughness: 0.4 }));
    box.position.set(0, 1.57, -0.15);
    body.add(box);
    for (const s of [1, -1]) {
      const f = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.18), new THREE.MeshBasicMaterial({ map: taxiSignTex, toneMapped: true }));
      f.position.set(0, 1.57, -0.15 + s * 0.135);
      if (s < 0) f.rotation.y = Math.PI;
      body.add(f);
    }
    for (const sx of [-1, 1]) {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.14, 2.4), trafficBlack);
      stripe.position.set(sx * (def.width / 2 + 0.002), 0.7, 0);
      body.add(stripe);
    }
  }

  if (def.sportsTrim) {
    // rear wing + splitter + side skirts + quad pipes
    for (const sx of [-1, 1]) {
      const skirt = new THREE.Mesh(new RoundedBoxGeometry(0.09, 0.12, 2.2, 2, 0.035), trafficBlack);
      skirt.position.set(sx * (def.width / 2 - 0.02), 0.2, 0);
      body.add(skirt);
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 0.14), trafficBlack);
      strut.position.set(sx * 0.55, 0.92, -1.92);
      body.add(strut);
      const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.16, 12), trafficChrome);
      tip.rotation.x = Math.PI / 2;
      tip.position.set(sx * 0.45, 0.3, rearZ - 0.08);
      body.add(tip);
    }
    const wing = new THREE.Mesh(new RoundedBoxGeometry(1.7, 0.055, 0.36, 3, 0.024), paint);
    wing.position.set(0, 1.04, -1.94);
    wing.rotation.x = 0.12;
    wing.castShadow = true;
    body.add(wing);
    const splitter = new THREE.Mesh(new RoundedBoxGeometry(def.width * 0.95, 0.045, 0.36, 2, 0.02), trafficBlack);
    splitter.position.set(0, 0.17, frontZ - 0.04);
    body.add(splitter);
  }

  if (def.pickup) {
    // open cargo bed with dark liner, tailgate cap and roll bar
    const bed = new THREE.Mesh(new RoundedBoxGeometry(def.width * 0.78, 0.08, 2.5, 2, 0.03), trafficBlack);
    bed.position.set(0, 1.165, -1.82);
    body.add(bed);
    for (const sx of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 2.5), trafficChrome);
      rail.position.set(sx * def.width * 0.4, 1.19, -1.82);
      body.add(rail);
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.85, 8), trafficChrome);
      bar.position.set(sx * def.width * 0.36, 1.55, -1.05);
      body.add(bar);
    }
    const rollBar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, def.width * 0.76, 8), trafficChrome);
    rollBar.rotation.z = Math.PI / 2;
    rollBar.position.set(0, 1.96, -1.05);
    body.add(rollBar);
    for (const sx of [-1, 1]) {
      const flare = new THREE.Mesh(new RoundedBoxGeometry(0.13, 0.1, 1.1, 2, 0.04), trafficBlack);
      flare.position.set(sx * (def.width / 2 + 0.02), def.wheelR + def.archR + 0.05, def.frontAxle);
      body.add(flare);
      const flare2 = flare.clone();
      flare2.position.z = def.rearAxle;
      body.add(flare2);
    }
  }

  if (def.police) {
    // black & white LAPD livery + light bar + push bumper
    for (const sx of [-1, 1]) {
      const whiteDoor = new THREE.Mesh(new RoundedBoxGeometry(0.03, 0.56, 2.15, 2, 0.012), new THREE.MeshStandardMaterial({ color: 0xf1f0ea, roughness: 0.32, metalness: 0.25 }));
      whiteDoor.position.set(sx * (def.width / 2 + 0.012), 0.67, 0.0);
      body.add(whiteDoor);
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.3), new THREE.MeshBasicMaterial({ map: lapdSignTex, transparent: true }));
      sign.position.set(sx * (def.width / 2 + 0.033), 0.74, 0.15);
      sign.rotation.y = sx * Math.PI / 2;
      body.add(sign);
      const spotlight = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.14, 10), trafficChrome);
      spotlight.rotation.x = Math.PI / 2;
      spotlight.position.set(sx * 0.72, 0.96, 0.76);
      body.add(spotlight);
    }
    const push = new THREE.Mesh(new RoundedBoxGeometry(1.45, 0.08, 0.08, 2, 0.025), trafficBlack);
    push.position.set(0, 0.48, frontZ + 0.2);
    body.add(push);
    for (const sx of [-0.55, 0.55]) {
      const upright = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.34, 0.08), trafficBlack);
      upright.position.set(sx, 0.52, frontZ + 0.18);
      body.add(upright);
    }
    addSirenBar(body, r.y + 0.11, r.z, 1.1, sirenMats, { width: 1.36 });
  }

  // exhaust pipe
  if (!def.sportsTrim) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.18, 8), trafficBlack);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(-def.width * 0.28, 0.22, rearZ - 0.03);
    body.add(pipe);
  }

  const tireWidth = type === 'suv' || type === 'van' || type === 'pickup' ? 0.26 : 0.23;
  const wheels = addVehicleWheels(root, def, { tireWidth, whiteWall: def.whiteWall });
  const vehicle = finishVehicle(root, body, def, paint, tailMat, headMat, wheels, sirenMats, { type });
  vehicle.paintDark = null;
  return vehicle;
}

// ------------------------------------------------------------ custom models

function buildBus(colorHex) {
  const def = TRAFFIC_DEFS.bus;
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const paint = new THREE.MeshPhysicalMaterial({ color: colorHex, metalness: 0.45, roughness: 0.32, clearcoat: 0.8, envMapIntensity: 1.05 });
  const white = new THREE.MeshStandardMaterial({ color: 0xe9e8e3, roughness: 0.4, metalness: 0.25 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x14181d, roughness: 0.4, metalness: 0.3 });
  const tailMat = trafficTailMat.clone();
  const headMat = trafficHeadMat.clone();
  const glass = trafficGlassMat;
  // main shell: lower painted / upper windows / white roof
  makeBox(body, 2.5, 1.42, 11.1, paint, 0, 1.26, 0, 0.26);
  makeBox(body, 2.52, 0.98, 10.9, glass, 0, 2.3, 0, 0.16);
  // window pillars
  for (let k = -6; k <= 6; k++) {
    for (const sx of [-1, 1]) {
      makeBox(body, 0.06, 1.0, 0.16, dark, sx * 1.265, 2.3, k * 0.82, 0.02, false);
    }
  }
  makeBox(body, 2.46, 0.84, 11.08, paint, 0, 3.06, 0, 0.2);
  makeBox(body, 2.3, 0.26, 10.4, white, 0, 3.56, -0.1, 0.15);
  // roof battery pods
  makeBox(body, 1.7, 0.22, 4.8, white, 0, 3.76, -0.6, 0.1);
  makeBox(body, 1.4, 0.2, 2.2, white, 0, 3.76, 2.9, 0.1);
  // windshield + destination board + rear window
  makeBox(body, 2.3, 1.3, 0.12, glass, 0, 2.42, 5.56, 0.08);
  makeBox(body, 2.0, 0.3, 0.1, meshMat(dark, 0x000000), 0, 3.26, 5.57, 0.04, false);
  const dest = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.3), new THREE.MeshBasicMaterial({ map: metroSignTex, toneMapped: false }));
  dest.position.set(0, 3.26, 5.63);
  body.add(dest);
  makeBox(body, 2.2, 0.95, 0.1, glass, 0, 2.42, -5.56, 0.08);
  // doors on right side (x = +1.27)
  for (const dz of [4.2, -0.4]) {
    makeBox(body, 0.05, 2.2, 1.24, dark, 1.268, 1.9, dz, 0.03, false);
    makeBox(body, 0.06, 1.05, 0.92, glass, 1.28, 2.35, dz, 0.03, false);
    makeBox(body, 0.05, 1.05, 0.92, glass, 1.28, 1.6, dz, 0.03, false);
  }
  // front & rear bumpers, lights, mirrors
  const fb = makeBox(body, 2.5, 0.34, 0.26, dark, 0, 0.62, 5.62, 0.1);
  void fb;
  makeBox(body, 2.5, 0.3, 0.24, dark, 0, 0.62, -5.6, 0.1);
  for (const sx of [-1, 1]) {
    makeBox(body, 0.5, 0.18, 0.08, headMat, sx * 0.85, 0.95, 5.64, 0.04, false);
    makeBox(body, 0.22, 0.42, 0.08, tailMat, sx * 1.02, 1.08, -5.63, 0.04, false);
    makeBox(body, 0.16, 0.34, 0.7, dark, sx * 1.38, 2.55, 5.35, 0.06);
    makeBox(body, 0.2, 0.12, 0.08, headMat, sx * 0.85, 0.66, 5.66, 0.03, false);
  }
  // AC units on roof
  for (const dz of [-3.2, 1.2]) makeBox(body, 1.8, 0.26, 1.5, white, 0, 3.9, dz, 0.08);
  const wheels = addVehicleWheels(root, def, {
    tireWidth: 0.3,
    axles: [{ z: 3.55, steer: true }, { z: -3.15, steer: false }],
  });
  const v = finishVehicle(root, body, def, paint, tailMat, headMat, wheels, [], { type: 'bus' });
  v.paintDark = null;
  return v;
}

function meshMat(base, hex) {
  const m = base.clone();
  m.color.setHex(hex);
  return m;
}

function buildSemi(colorHex) {
  const def = TRAFFIC_DEFS.semi;
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const paint = new THREE.MeshPhysicalMaterial({ color: colorHex, metalness: 0.5, roughness: 0.3, clearcoat: 0.9, envMapIntensity: 1.15 });
  const trailerMat = new THREE.MeshStandardMaterial({ color: 0xe9e8e3, roughness: 0.5, metalness: 0.25, envMapIntensity: 0.8 });
  const trailerDark = new THREE.MeshStandardMaterial({ color: 0x9a9c9f, roughness: 0.6, metalness: 0.3 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x141619, roughness: 0.55, metalness: 0.4 });
  const glass = trafficGlassMat;
  const tailMat = trafficTailMat.clone();
  const headMat = trafficHeadMat.clone();
  // chassis rail
  makeBox(body, 1.2, 0.34, 13.4, dark, 0, 0.86, 0.0, 0.08);
  // cab (front) z 4.0..6.9
  makeBox(body, 2.42, 2.35, 2.85, paint, 0, 2.12, 5.45, 0.22);
  makeBox(body, 2.46, 0.22, 2.6, paint, 0, 3.42, 5.3, 0.14);
  makeBox(body, 2.1, 0.75, 0.12, glass, 0, 2.82, 6.84, 0.08);
  for (const sx of [-1, 1]) {
    makeBox(body, 0.1, 0.72, 1.35, glass, sx * 1.2, 2.8, 6.05, 0.06);
    makeBox(body, 0.16, 0.38, 0.5, dark, sx * 1.38, 2.92, 6.6, 0.06);
    const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 3.0, 10), trafficChrome);
    stack.position.set(sx * 1.14, 2.55, 3.86);
    body.add(stack);
    makeBox(body, 0.42, 0.5, 1.8, trafficChrome, sx * 1.05, 0.78, 4.7, 0.14);
  }
  // grille + bumper + lights
  makeBox(body, 1.7, 0.85, 0.1, trafficChrome, 0, 1.75, 6.87, 0.07);
  makeBox(body, 2.46, 0.36, 0.26, dark, 0, 0.85, 6.9, 0.1);
  for (const sx of [-1, 1]) {
    makeBox(body, 0.46, 0.2, 0.08, headMat, sx * 0.88, 1.2, 6.89, 0.04, false);
    makeBox(body, 0.3, 0.16, 0.08, headMat, sx * 0.86, 3.0, 6.9, 0.04, false);
  }
  // roof fairing
  makeBox(body, 2.3, 0.62, 1.5, paint, 0, 3.78, 5.0, 0.2);
  // trailer (z -7.8 .. 2.9)
  makeBox(body, 2.56, 2.9, 10.7, trailerMat, 0, 2.95, -2.45, 0.06);
  // side ribs
  for (let k = 0; k < 12; k++) {
    for (const sx of [-1, 1]) {
      makeBox(body, 0.03, 2.78, 0.07, trailerDark, sx * 1.288, 2.95, -7.5 + k * 0.92, 0.01, false);
    }
  }
  makeBox(body, 2.5, 0.14, 10.5, silverMat, 0, 4.44, -2.45, 0.04);
  makeBox(body, 2.56, 0.22, 10.6, paint, 0, 1.42, -2.45, 0.04);
  // rear doors + mud flaps + tail lights
  makeBox(body, 2.48, 2.72, 0.1, trailerMat, 0, 2.95, -7.83, 0.04);
  for (const sx of [-1, 1]) {
    makeBox(body, 0.2, 0.2, 0.08, tailMat, sx * 1.0, 1.32, -7.9, 0.04, false);
    makeBox(body, 0.5, 0.55, 0.06, rubberMat, sx * 0.92, 0.6, -7.0, 0.02);
  }
  makeBox(body, 0.06, 2.6, 0.06, trailerDark, 0, 2.95, -7.9, 0.01, false);
  const wheels = addVehicleWheels(root, def, {
    tireWidth: 0.32,
    axles: [
      { z: 5.75, steer: true },
      { z: 3.65, steer: false, dual: true },
      { z: -5.35, steer: false, dual: true },
      { z: -6.55, steer: false, dual: true },
    ],
  });
  const v = finishVehicle(root, body, def, paint, tailMat, headMat, wheels, [], { type: 'semi' });
  v.paintDark = null;
  return v;
}

function buildFire(colorHex) {
  const def = TRAFFIC_DEFS.fire;
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const paint = new THREE.MeshPhysicalMaterial({ color: colorHex, metalness: 0.4, roughness: 0.3, clearcoat: 0.85, envMapIntensity: 1.1 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.6, metalness: 0.3 });
  const glass = trafficGlassMat;
  const tailMat = trafficTailMat.clone();
  const headMat = trafficHeadMat.clone();
  const sirenMats = [];
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0xf3e7c8, roughness: 0.5, metalness: 0.25 });
  // cab z 2.6..4.7
  makeBox(body, 2.44, 2.25, 2.05, paint, 0, 2.0, 3.65, 0.22);
  makeBox(body, 2.3, 0.82, 0.12, glass, 0, 2.55, 4.65, 0.08);
  for (const sx of [-1, 1]) makeBox(body, 0.1, 0.72, 1.0, glass, sx * 1.21, 2.55, 3.85, 0.06);
  // rear body z -4.7..2.6
  makeBox(body, 2.46, 2.55, 7.25, paint, 0, 2.08, -1.075, 0.16);
  makeBox(body, 2.5, 0.28, 7.2, silverMat, 0, 3.46, -1.1, 0.08);
  // roll-up compartment doors
  for (const sx of [-1, 1]) {
    for (let k = 0; k < 4; k++) {
      makeBox(body, 0.04, 1.15, 1.42, silverMat, sx * 1.245, 1.6, 0.75 - k * 1.55, 0.05, false);
      makeBox(body, 0.05, 0.1, 1.3, dark, sx * 1.25, 2.24, 0.75 - k * 1.55, 0.02, false);
    }
    makeBox(body, 0.03, 2.3, 9.1, stripeMat, sx * 1.252, 1.95, -0.3, 0.01, false);
    makeBox(body, 0.035, 2.3, 0.28, stripeMat, sx * 1.255, 1.95, 2.3, 0.01, false);
    makeBox(body, 0.035, 2.3, 0.28, stripeMat, sx * 1.255, 1.95, 0.78, 0.01, false);
    makeBox(body, 0.035, 2.3, 0.28, stripeMat, sx * 1.255, 1.95, -0.76, 0.01, false);
    makeBox(body, 0.035, 2.3, 0.28, stripeMat, sx * 1.255, 1.95, -2.3, 0.01, false);
    makeBox(body, 0.035, 2.3, 0.28, stripeMat, sx * 1.255, 1.95, -3.84, 0.01, false);
    // LAFD door sign
    const sgn = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.62), new THREE.MeshBasicMaterial({ map: lfdSignTex, transparent: true }));
    sgn.position.set(sx * 1.27, 2.92, 3.7);
    sgn.rotation.y = sx * Math.PI / 2;
    body.add(sgn);
    makeBox(body, 0.16, 0.4, 0.5, dark, sx * 1.38, 2.72, 4.42, 0.06);
    makeBox(body, 0.44, 0.2, 0.08, headMat, sx * 0.86, 1.28, 4.7, 0.04, false);
    makeBox(body, 0.24, 0.42, 0.08, tailMat, sx * 1.02, 1.2, -4.72, 0.04, false);
  }
  // chrome front bumper, grille, rear step
  makeBox(body, 2.5, 0.38, 0.28, trafficChrome, 0, 0.84, 4.78, 0.1);
  makeBox(body, 1.7, 0.55, 0.1, trafficChrome, 0, 1.55, 4.69, 0.06);
  makeBox(body, 2.44, 0.3, 0.34, silverMat, 0, 0.72, -4.74, 0.08);
  // rear chevrons
  for (const sx of [-0.7, 0, 0.7]) makeBox(body, 0.42, 0.3, 0.05, new THREE.MeshBasicMaterial({ color: 0xf2c33a }), sx, 1.15, -4.73, 0.03, false);
  // roof ladder
  for (const sx of [-0.42, 0.42]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.1, 8.2), silverMat);
    rail.position.set(sx, 3.82, -0.3);
    rail.castShadow = true;
    body.add(rail);
  }
  for (let k = 0; k < 22; k++) makeBox(body, 0.86, 0.06, 0.07, silverMat, 0, 3.82, -4.15 + k * 0.36, 0.02, false);
  for (const dz of [-3.8, -0.4, 3.0]) {
    makeBox(body, 0.15, 0.42, 0.2, dark, -0.42, 3.58, dz, 0.03);
    makeBox(body, 0.15, 0.42, 0.2, dark, 0.42, 3.58, dz, 0.03);
  }
  // hose bed & tarps
  makeBox(body, 1.7, 0.32, 2.2, dark, 0, 3.64, -3.4, 0.08);
  makeBox(body, 0.9, 0.2, 1.6, new THREE.MeshStandardMaterial({ color: 0xe0d3b4, roughness: 0.9 }), 0.2, 3.84, -3.4, 0.08);
  // light bar
  addSirenBar(body, 3.2, 3.75, 1.3, sirenMats, { width: 1.6 });
  for (const sx of [-1, 1]) {
    const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff3a26, toneMapped: false });
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), beaconMat);
    beacon.position.set(sx * 1.05, 3.72, -4.3);
    body.add(beacon);
    sirenMats.push({ mat: beaconMat, bright: 0xff3a26, dim: 0x3a0805, group: 0 });
  }
  const wheels = addVehicleWheels(root, def, {
    tireWidth: 0.32,
    axles: [{ z: 3.55, steer: true }, { z: -2.5, steer: false, dual: true }],
  });
  const v = finishVehicle(root, body, def, paint, tailMat, headMat, wheels, sirenMats, { type: 'fire' });
  v.paintDark = null;
  return v;
}

function buildAmbulance(colorHex) {
  const def = TRAFFIC_DEFS.ambulance;
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const paint = new THREE.MeshPhysicalMaterial({ color: colorHex, metalness: 0.3, roughness: 0.35, clearcoat: 0.7, envMapIntensity: 1.0 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x16181b, roughness: 0.55, metalness: 0.3 });
  const glass = trafficGlassMat;
  const tailMat = trafficTailMat.clone();
  const headMat = trafficHeadMat.clone();
  const sirenMats = [];
  const redStripe = new THREE.MeshStandardMaterial({ color: 0xc21f18, roughness: 0.45, metalness: 0.2 });
  const orangeStripe = new THREE.MeshStandardMaterial({ color: 0xe8962e, roughness: 0.45, metalness: 0.2 });
  // cab z 1.5..3.65
  makeBox(body, 2.3, 2.05, 2.15, paint, 0, 1.72, 2.58, 0.22);
  makeBox(body, 2.14, 0.8, 0.12, glass, 0, 2.25, 3.63, 0.08);
  makeBox(body, 2.16, 0.34, 2.0, paint, 0, 2.92, 2.45, 0.16);
  for (const sx of [-1, 1]) {
    makeBox(body, 0.1, 0.66, 0.95, glass, sx * 1.14, 2.24, 2.72, 0.06);
    makeBox(body, 0.16, 0.36, 0.46, dark, sx * 1.3, 2.32, 3.38, 0.06);
    makeBox(body, 0.38, 0.18, 0.08, headMat, sx * 0.8, 1.02, 3.65, 0.04, false);
    makeBox(body, 0.22, 0.4, 0.08, tailMat, sx * 0.95, 1.2, -3.72, 0.04, false);
  }
  makeBox(body, 2.34, 0.34, 0.24, dark, 0, 0.66, 3.7, 0.09);
  makeBox(body, 1.5, 0.34, 0.08, trafficChrome, 0, 1.2, 3.64, 0.05);
  // box module z -3.65..1.45
  makeBox(body, 2.42, 2.5, 5.1, paint, 0, 2.12, -1.1, 0.16);
  makeBox(body, 2.5, 0.2, 5.15, trafficChrome, 0, 3.42, -1.1, 0.07);
  for (const sx of [-1, 1]) {
    makeBox(body, 0.04, 0.42, 5.0, redStripe, sx * 1.225, 1.72, -1.1, 0.01, false);
    makeBox(body, 0.04, 0.16, 5.0, orangeStripe, sx * 1.225, 2.02, -1.1, 0.01, false);
    makeBox(body, 0.05, 0.72, 1.0, glass, sx * 1.228, 2.72, 0.55, 0.05, false);
    const sgn = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.5), new THREE.MeshBasicMaterial({ map: ambulanceSignTex, transparent: true }));
    sgn.position.set(sx * 1.248, 2.72, -1.35);
    sgn.rotation.y = sx * Math.PI / 2;
    body.add(sgn);
  }
  // rear doors
  makeBox(body, 2.34, 2.36, 0.1, paint, 0, 2.12, -3.68, 0.05);
  for (const sx of [-1, 1]) {
    makeBox(body, 0.92, 0.8, 0.06, glass, sx * 0.56, 2.68, -3.72, 0.05, false);
    makeBox(body, 0.9, 0.2, 0.05, redStripe, sx * 0.56, 1.72, -3.74, 0.01, false);
    makeBox(body, 0.15, 0.15, 0.06, tailMat, sx * 1.02, 1.15, -3.72, 0.03, false);
  }
  // roof light bar + corner strobes
  addSirenBar(body, 3.05, 2.5, 1.2, sirenMats, { width: 1.5 });
  addSirenBar(body, 3.55, -3.2, 1.0, sirenMats, { width: 1.3 });
  for (const sx of [-1, 1]) {
    const sideMat = new THREE.MeshBasicMaterial({ color: 0xff3a26, toneMapped: false });
    for (const dz of [-2.8, -1.1, 0.6]) {
      makeBox(body, 0.05, 0.14, 0.3, sideMat, sx * 1.26, 3.32, dz, 0.03, false);
    }
    sirenMats.push({ mat: sideMat, bright: 0xff3a26, dim: 0x3a0805, group: sx > 0 ? 0 : 1 });
  }
  const wheels = addVehicleWheels(root, def, {
    tireWidth: 0.28,
    axles: [{ z: 2.48, steer: true }, { z: -1.75, steer: false }],
  });
  const v = finishVehicle(root, body, def, paint, tailMat, headMat, wheels, sirenMats, { type: 'ambulance' });
  v.paintDark = null;
  return v;
}

function buildRickshaw(colorHex) {
  const def = TRAFFIC_DEFS.rickshaw;
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const paint = new THREE.MeshPhysicalMaterial({ color: colorHex, metalness: 0.25, roughness: 0.45, clearcoat: 0.6 });
  const yellow = new THREE.MeshStandardMaterial({ color: 0xf2c230, roughness: 0.5, metalness: 0.2 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x16171a, roughness: 0.65, metalness: 0.3 });
  const seatMat = new THREE.MeshStandardMaterial({ color: 0x3a2216, roughness: 0.8 });
  const tailMat = trafficTailMat.clone();
  const headMat = trafficHeadMat.clone();
  // floor + nose
  makeBox(body, 1.22, 0.16, 2.1, paint, 0, 0.48, 0.0, 0.08);
  makeBox(body, 0.86, 0.86, 0.72, paint, 0, 0.95, 1.0, 0.2);
  makeBox(body, 0.6, 0.36, 0.1, yellow, 0, 0.98, 1.38, 0.1);
  // single front wheel fender
  makeBox(body, 0.32, 0.16, 0.72, paint, 0, 0.66, 1.06, 0.08);
  // headlight + handlebar
  const hl = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), headMat);
  hl.position.set(0, 1.15, 1.4);
  body.add(hl);
  const column = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.76, 8), dark);
  column.position.set(0, 1.38, 1.12);
  column.rotation.x = -0.3;
  body.add(column);
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.86, 8), dark);
  bar.rotation.z = Math.PI / 2;
  bar.position.set(0, 1.66, 1.0);
  body.add(bar);
  for (const sx of [-1, 1]) {
    const mirror = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), trafficChrome);
    mirror.position.set(sx * 0.5, 1.82, 1.0);
    body.add(mirror);
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.22, 6), dark);
    stalk.position.set(sx * 0.48, 1.73, 1.0);
    body.add(stalk);
  }
  // front apron
  const apron = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.6, 14, 1, true, -1.2, 2.4), paint);
  apron.rotation.z = Math.PI / 2;
  apron.rotation.y = Math.PI / 2;
  apron.position.set(0, 0.98, 0.96);
  apron.scale.set(1, 1, 1.15);
  body.add(apron);
  // rear bench seat
  makeBox(body, 1.14, 0.24, 0.72, seatMat, 0, 0.86, -0.42, 0.08);
  const backRest = makeBox(body, 1.14, 0.7, 0.2, seatMat, 0, 1.24, -0.82, 0.08);
  backRest.rotation.x = -0.12;
  // canopy posts + roof
  for (const sx of [-0.56, 0.56]) {
    for (const z of [0.34, -0.86]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.5, 8), yellow);
      post.position.set(sx, 1.62, z);
      body.add(post);
    }
    makeBox(body, 0.06, 0.72, 1.2, paint, sx * 0.58, 1.34, -0.26, 0.04);
  }
  const roof = new THREE.Mesh(new RoundedBoxGeometry(1.32, 0.14, 1.5, 3, 0.07), yellow);
  roof.position.set(0, 2.38, -0.26);
  roof.castShadow = true;
  body.add(roof);
  makeBox(body, 1.2, 0.16, 0.08, paint, 0, 2.3, 0.44, 0.04);
  // rear lights + plate
  for (const sx of [-1, 1]) makeBox(body, 0.2, 0.12, 0.06, tailMat, sx * 0.45, 0.68, -1.06, 0.03, false);
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.12), new THREE.MeshStandardMaterial({ map: licensePlateTexture('RICKSHAW'), roughness: 0.6 }));
  plate.position.set(0, 0.6, -1.085);
  plate.rotation.y = Math.PI;
  body.add(plate);
  const wheels = addVehicleWheels(root, def, {
    tireWidth: 0.14,
    axles: [
      { x: 0, z: 1.08, steer: true, single: true },
      { x: 0.68, z: -0.78, steer: false, single: true },
      { x: -0.68, z: -0.78, steer: false, single: true },
    ],
  });
  // for the single front wheel keep the x overridden via axle.x (track ignored)
  const v = finishVehicle(root, body, def, paint, tailMat, headMat, wheels, [], { type: 'rickshaw' });
  v.paintDark = null;
  return v;
}

export function createTrafficCar(type = 'sedan', colorHex = '#d9d9d9', opts = {}) {
  const def = TRAFFIC_DEFS[type] || TRAFFIC_DEFS.sedan;
  let vehicle;
  if (def.custom === 'bus') vehicle = buildBus(colorHex);
  else if (def.custom === 'semi') vehicle = buildSemi(colorHex);
  else if (def.custom === 'fire') vehicle = buildFire(colorHex);
  else if (def.custom === 'ambulance') vehicle = buildAmbulance(colorHex);
  else if (def.custom === 'rickshaw') vehicle = buildRickshaw(colorHex);
  else vehicle = buildProfileVehicle(type, colorHex, def);
  if (vehicle._state) vehicle._state.phase = opts.phase ?? (type.length * 1.7) % 4;
  return vehicle;
}

export { TRAFFIC_DEFS };
