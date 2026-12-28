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

// ============================================================ TRAFFIC CARS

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
};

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

const wheelFaceMat = new THREE.MeshStandardMaterial({ map: wheelFaceTexture(), roughness: 0.42, metalness: 0.55 });
const trafficTireMat = new THREE.MeshStandardMaterial({ color: 0x0d0d0f, roughness: 0.92 });
const trafficGlassMat = new THREE.MeshPhysicalMaterial({ color: 0x0b1219, roughness: 0.06, metalness: 0.4, clearcoat: 1, envMapIntensity: 1.4 });
const trafficBlack = new THREE.MeshStandardMaterial({ color: 0x0e0f11, roughness: 0.65, metalness: 0.15 });
const trafficChrome = new THREE.MeshStandardMaterial({ color: 0xd5d9de, roughness: 0.14, metalness: 1, envMapIntensity: 1.4 });
const trafficHeadMat = new THREE.MeshStandardMaterial({ color: 0xfff6e0, emissive: 0xffedc8, emissiveIntensity: 1.3, roughness: 0.3 });
const trafficTailMat = new THREE.MeshStandardMaterial({ color: 0x3d0505, emissive: 0xff1d12, emissiveIntensity: 1.7, roughness: 0.35 });
const taxiSignTex = signTexture({ text: 'TAXI', w: 256, h: 128, bg: '#ffe27a', color: '#151515', font: '900 92px "Arial Narrow", Impact, sans-serif' });

export function createTrafficCar(type = 'sedan', colorHex = '#d9d9d9') {
  const def = TRAFFIC_DEFS[type] || TRAFFIC_DEFS.sedan;
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const paint = new THREE.MeshPhysicalMaterial({ color: colorHex, metalness: 0.55, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.15 });
  const trimMat = def.chromeBumpers ? trafficChrome : trafficBlack;

  const pts = bodyWithArches(def.belt, { frontAxle: def.frontAxle, rearAxle: def.rearAxle, wheelR: def.wheelR, archR: def.archR, floorY: 0.24 });
  const shell = new THREE.Mesh(extrudeProfileX(pts, def.width - def.bevel * 2, def.bevel, 3), paint);
  shell.castShadow = true;
  shell.receiveShadow = true;
  body.add(shell);

  // greenhouse
  const cabin = new THREE.Mesh(extrudeProfileX(def.cabin, def.glassW, 0.04, 2), trafficGlassMat);
  cabin.castShadow = true;
  body.add(cabin);
  const r = def.roof;
  const roof = new THREE.Mesh(new RoundedBoxGeometry(r.w, 0.07, r.len, 2, 0.035), paint);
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
    // van side panel / sliding door seam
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
    }
  }
  // bumpers
  const frontZ = def.len / 2 - 0.01;
  const rearZ = -def.len / 2 + 0.01;
  const frontBumper = new THREE.Mesh(new RoundedBoxGeometry(def.width * 0.93, def.chromeBumpers ? 0.16 : 0.2, 0.24, 2, 0.06), trimMat);
  frontBumper.position.set(0, def.chromeBumpers ? 0.46 : 0.36, frontZ - 0.04);
  body.add(frontBumper);
  const rearBumper = new THREE.Mesh(new RoundedBoxGeometry(def.width * 0.93, def.chromeBumpers ? 0.16 : 0.2, 0.22, 2, 0.06), trimMat);
  rearBumper.position.set(0, def.chromeBumpers ? 0.46 : 0.36, rearZ + 0.02);
  body.add(rearBumper);
  const grille = new THREE.Mesh(new RoundedBoxGeometry(def.width * 0.42, 0.17, 0.06, 2, 0.03), trafficBlack);
  grille.position.set(0, def.headY - 0.12, frontZ + 0.035);
  body.add(grille);

  // lights
  for (const sx of [-1, 1]) {
    const hl = new THREE.Mesh(new RoundedBoxGeometry(0.4, 0.11, 0.07, 2, 0.03), def.classic ? trafficChrome : trafficHeadMat);
    hl.position.set(sx * def.width * 0.31, def.headY, frontZ + 0.035);
    body.add(hl);
    if (def.classic) {
      const lens = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.07, 0.03, 2, 0.02), trafficHeadMat);
      lens.position.set(sx * def.width * 0.31, def.headY, frontZ + 0.08);
      body.add(lens);
    }
    const tl = new THREE.Mesh(new RoundedBoxGeometry(def.classic ? 0.46 : 0.4, def.classic ? 0.1 : 0.14, 0.06, 2, 0.03), trafficTailMat);
    tl.position.set(sx * def.width * 0.3, def.tailY, rearZ - 0.02);
    body.add(tl);
  }
  // license plate
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.14), new THREE.MeshStandardMaterial({ map: licensePlateTexture(type === 'taxi' ? 'LA TAXI' : 'CALIFORNIA'), roughness: 0.6 }));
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
  // exhaust pipe
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.18, 8), trafficBlack);
  pipe.rotation.x = Math.PI / 2;
  pipe.position.set(-def.width * 0.28, 0.22, rearZ - 0.03);
  body.add(pipe);

  // wheels
  const tireWidth = type === 'suv' || type === 'van' ? 0.26 : 0.23;
  const wheelGeo = getTrafficWheelGeo(tireWidth, def.wheelR);
  const wheels = [];
  const rimGeo = new THREE.CylinderGeometry(def.wheelR * 0.98, def.wheelR * 0.98, 0.045, 20);
  rimGeo.rotateZ(Math.PI / 2);
  const axleList = [[def.frontAxle, true], [def.rearAxle, false]];
  for (const [axleZ, isFront] of axleList) {
    for (const side of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(side * def.track, def.wheelR, axleZ);
      const steer = new THREE.Group();
      pivot.add(steer);
      const spin = new THREE.Group();
      steer.add(spin);
      const tire = new THREE.Mesh(wheelGeo, trafficTireMat);
      tire.castShadow = true;
      spin.add(tire);
      const rim = new THREE.Mesh(rimGeo, [trafficChrome, wheelFaceMat, wheelFaceMat]);
      rim.position.x = side * (tireWidth * 0.14);
      spin.add(rim);
      if (def.whiteWall) {
        const ww = new THREE.Mesh(new THREE.TorusGeometry(def.wheelR * 0.72, 0.035, 8, 24), new THREE.MeshStandardMaterial({ color: 0xf1efe8, roughness: 0.8 }));
        ww.rotation.y = Math.PI / 2;
        ww.position.x = side * (tireWidth * 0.42);
        spin.add(ww);
      }
      root.add(pivot);
      wheels.push({ spin, steer, isFront });
    }
  }

  return {
    root,
    type,
    def,
    wheels,
    setBraking() {},
    updateVisual({ speed = 0, steer = 0, dt = 1 / 60 } = {}) {
      for (const w of wheels) {
        if (w.isFront) w.steer.rotation.y = steer * 0.4;
        w.spin.rotation.x += (speed / def.wheelR) * dt;
      }
    },
  };
}

export { TRAFFIC_DEFS };
