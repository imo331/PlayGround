import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  createStippleTextures,
  createBrushedMetalTextures,
  createFabricTextures,
} from '../utils/textures.js';

/* ------------------------------------------------------------------ */
/* Geometry helpers                                                    */
/* ------------------------------------------------------------------ */

/**
 * Extrudes a side profile defined in (z, y) along the X axis, centred on x=0.
 * This is the core technique used to give the pistol a believable silhouette.
 */
function extrudeProfile(points, width, { bevel = 0.0022, bevelSize = 0.0018, holes = [], curveSegments = 10 } = {}) {
  const shape = new THREE.Shape();
  points.forEach(([z, y], i) => {
    if (i === 0) shape.moveTo(z, y);
    else shape.lineTo(z, y);
  });
  shape.closePath();
  for (const holePts of holes) {
    const path = new THREE.Path();
    holePts.forEach(([z, y], i) => {
      if (i === 0) path.moveTo(z, y);
      else path.lineTo(z, y);
    });
    path.closePath();
    shape.holes.push(path);
  }
  const depth = Math.max(0.0005, width - bevel * 2);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    steps: 1,
    curveSegments,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize,
    bevelSegments: 3,
  });
  geo.rotateY(-Math.PI / 2);
  geo.translate(depth / 2, 0, 0);
  geo.computeVertexNormals();
  return geo;
}

function mesh(geometry, material, { pos = [0, 0, 0], rot = [0, 0, 0], name = '' } = {}) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(pos[0], pos[1], pos[2]);
  m.rotation.set(rot[0], rot[1], rot[2]);
  if (name) m.name = name;
  return m;
}

function box(w, h, d, material, pos, opts = {}) {
  return mesh(new THREE.BoxGeometry(w, h, d), material, { pos, ...opts });
}

function rbox(w, h, d, radius, material, pos, opts = {}) {
  return mesh(new RoundedBoxGeometry(w, h, d, 4, radius), material, { pos, ...opts });
}

function makeMarkingTexture(text, sub = '') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 96;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);
  ctx.fillStyle = 'rgba(205, 205, 198, 0.9)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 46px "Arial Narrow", Arial, sans-serif';
  ctx.fillText(text, 256, sub ? 36 : 48);
  if (sub) {
    ctx.font = '600 20px "IBM Plex Mono", monospace';
    ctx.fillStyle = 'rgba(190, 190, 184, 0.72)';
    ctx.fillText(sub, 256, 76);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/* ------------------------------------------------------------------ */
/* Capsule chain (articulated fingers)                                 */
/* ------------------------------------------------------------------ */

const UP = new THREE.Vector3(0, 1, 0);
const _dir = new THREE.Vector3();
const _mid = new THREE.Vector3();
const _q = new THREE.Quaternion();

class CapsuleChain {
  constructor(radii, material, segments = 6) {
    this.radii = radii.slice();
    this.group = new THREE.Group();
    this.meshes = [];
    this.joints = [];
    const cylGeo = new THREE.CylinderGeometry(1, 1, 1, segments, 1, false);
    const sphGeo = new THREE.SphereGeometry(1, 12, 9);
    for (let i = 0; i < radii.length - 1; i++) {
      const m = new THREE.Mesh(cylGeo, material);
      m.userData.radius = radii[i];
      m.frustumCulled = false;
      this.meshes.push(m);
      this.group.add(m);
    }
    for (let i = 0; i < radii.length; i++) {
      const j = new THREE.Mesh(sphGeo, material);
      j.userData.radius = radii[i];
      j.frustumCulled = false;
      this.joints.push(j);
      this.group.add(j);
    }
  }

  setPoints(points) {
    for (let i = 0; i < this.meshes.length; i++) {
      const a = points[i];
      const b = points[i + 1];
      _dir.subVectors(b, a);
      const len = Math.max(0.001, _dir.length());
      const r = this.meshes[i].userData.radius;
      this.meshes[i].scale.set(r, len, r);
      _mid.addVectors(a, b).multiplyScalar(0.5);
      this.meshes[i].position.copy(_mid);
      _dir.normalize();
      _q.setFromUnitVectors(UP, _dir);
      this.meshes[i].quaternion.copy(_q);
    }
    for (let i = 0; i < this.joints.length; i++) {
      this.joints[i].position.copy(points[i]);
      const r = this.joints[i].userData.radius;
      this.joints[i].scale.set(r, r, r);
    }
  }

  setBlended(a, b, t) {
    const pts = a.map((p, i) => new THREE.Vector3().lerpVectors(p, b[i], t));
    this.setPoints(pts);
  }
}

/* ------------------------------------------------------------------ */
/* The Glock 17                                                        */
/* ------------------------------------------------------------------ */

export function createGlock17() {
  const root = new THREE.Group();
  root.name = 'Glock17';

  /* ---------- Materials ---------- */
  const brushed = createBrushedMetalTextures(256, 31);
  const stipple = createStippleTextures(256, 17);
  const fabric = createFabricTextures(256, 47, [3, 3]);

  const slideMat = new THREE.MeshPhysicalMaterial({
    color: 0x1b1d20,
    metalness: 0.92,
    roughness: 0.3,
    normalMap: brushed.normal,
    normalScale: new THREE.Vector2(0.22, 0.22),
    roughnessMap: brushed.rough,
    clearcoat: 0.22,
    clearcoatRoughness: 0.34,
    envMapIntensity: 1.35,
  });

  const slideDarkMat = new THREE.MeshStandardMaterial({
    color: 0x0c0d0f,
    metalness: 0.85,
    roughness: 0.42,
    envMapIntensity: 1.0,
  });

  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x1f2022,
    metalness: 0.08,
    roughness: 0.62,
    envMapIntensity: 0.9,
  });

  const gripMat = new THREE.MeshStandardMaterial({
    color: 0x191a1c,
    metalness: 0.04,
    roughness: 0.82,
    normalMap: stipple.normal,
    normalScale: new THREE.Vector2(1.25, 1.25),
    roughnessMap: stipple.rough,
    envMapIntensity: 0.7,
  });

  const barrelMat = new THREE.MeshPhysicalMaterial({
    color: 0x3b3d40,
    metalness: 0.97,
    roughness: 0.22,
    normalMap: brushed.normal,
    normalScale: new THREE.Vector2(0.16, 0.16),
    roughnessMap: brushed.rough,
    clearcoat: 0.15,
    envMapIntensity: 1.5,
  });

  const controlMat = new THREE.MeshStandardMaterial({
    color: 0x222427,
    metalness: 0.9,
    roughness: 0.36,
    envMapIntensity: 1.15,
  });

  const magMat = new THREE.MeshStandardMaterial({
    color: 0x161719,
    metalness: 0.85,
    roughness: 0.4,
    normalMap: brushed.normal,
    normalScale: new THREE.Vector2(0.2, 0.2),
    envMapIntensity: 1.0,
  });

  const polymerDarkMat = new THREE.MeshStandardMaterial({
    color: 0x131416,
    metalness: 0.03,
    roughness: 0.78,
    normalMap: stipple.normal,
    normalScale: new THREE.Vector2(0.7, 0.7),
    envMapIntensity: 0.6,
  });

  const portMat = new THREE.MeshStandardMaterial({
    color: 0x030304,
    metalness: 0.2,
    roughness: 0.9,
    envMapIntensity: 0.2,
  });

  const whiteSightMat = new THREE.MeshStandardMaterial({
    color: 0xf2efe4,
    emissive: 0xf2efe4,
    emissiveIntensity: 0.55,
    roughness: 0.45,
    metalness: 0,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xc49a4a,
    metalness: 0.95,
    roughness: 0.26,
    envMapIntensity: 1.4,
  });

  const copperMat = new THREE.MeshStandardMaterial({
    color: 0xa85a32,
    metalness: 0.9,
    roughness: 0.32,
    envMapIntensity: 1.3,
  });

  const gloveMat = new THREE.MeshStandardMaterial({
    color: 0x262a27,
    metalness: 0.02,
    roughness: 0.88,
    normalMap: fabric.normal,
    normalScale: new THREE.Vector2(0.9, 0.9),
    roughnessMap: fabric.rough,
    envMapIntensity: 0.55,
  });

  const glovePadMat = new THREE.MeshStandardMaterial({
    color: 0x111315,
    metalness: 0.06,
    roughness: 0.64,
    normalMap: fabric.normal,
    normalScale: new THREE.Vector2(0.35, 0.35),
    envMapIntensity: 0.75,
  });

  const gloveTrimMat = new THREE.MeshStandardMaterial({
    color: 0x3a3f38,
    metalness: 0.02,
    roughness: 0.8,
    normalMap: fabric.normal,
    normalScale: new THREE.Vector2(0.6, 0.6),
    envMapIntensity: 0.5,
  });

  const sleeveMat = new THREE.MeshStandardMaterial({
    color: 0x1c1f1d,
    metalness: 0.02,
    roughness: 0.92,
    normalMap: fabric.normal,
    normalScale: new THREE.Vector2(1.1, 1.1),
    envMapIntensity: 0.45,
  });

  /* ---------- Frame ---------- */
  const frame = new THREE.Group();
  frame.name = 'frame';
  root.add(frame);

  // Dust cover / front frame
  const dustCoverGeo = extrudeProfile(
    [
      [-0.176, 0.034],
      [-0.176, 0.049],
      [-0.15, 0.053],
      [-0.028, 0.053],
      [-0.022, 0.046],
      [-0.022, 0.031],
      [-0.094, 0.031],
      [-0.104, 0.034],
      [-0.168, 0.034],
    ],
    0.024,
    { bevel: 0.0022, bevelSize: 0.0018 }
  );
  frame.add(mesh(dustCoverGeo, frameMat, { name: 'dust-cover' }));

  // Accessory rail lugs
  for (let i = 0; i < 3; i++) {
    frame.add(box(0.021, 0.0065, 0.0105, frameMat, [0, 0.0285, -0.154 + i * 0.019]));
  }

  // Trigger guard with real cut-out
  const guardGeo = extrudeProfile(
    [
      [-0.068, 0.040],
      [-0.085, 0.035],
      [-0.093, 0.026],
      [-0.094, 0.012],
      [-0.090, -0.001],
      [-0.078, -0.004],
      [-0.038, -0.004],
      [-0.022, 0.000],
      [-0.015, 0.014],
      [-0.015, 0.034],
      [-0.028, 0.040],
    ],
    0.0225,
    {
      bevel: 0.0024,
      bevelSize: 0.0018,
      holes: [
        [
          [-0.074, 0.030],
          [-0.077, 0.024],
          [-0.078, 0.008],
          [-0.072, 0.003],
          [-0.042, 0.003],
          [-0.032, 0.007],
          [-0.030, 0.019],
          [-0.030, 0.030],
        ],
      ],
    }
  );
  frame.add(mesh(guardGeo, frameMat, { name: 'trigger-guard' }));

  // Grip
  const gripGeo = extrudeProfile(
    [
      [0.025, 0.053],
      [0.029, 0.012],
      [0.033, -0.022],
      [0.027, -0.041],
      [0.016, -0.047],
      [-0.004, -0.047],
      [-0.014, -0.041],
      [-0.018, -0.026],
      [-0.028, 0.006],
      [-0.038, 0.032],
      [-0.036, 0.047],
      [-0.030, 0.053],
    ],
    0.03,
    { bevel: 0.0045, bevelSize: 0.0038, curveSegments: 12 }
  );
  frame.add(mesh(gripGeo, frameMat, { name: 'grip-core' }));

  // Stippled side panels
  for (const side of [-1, 1]) {
    const panel = rbox(0.0026, 0.068, 0.037, 0.0012, gripMat, [side * 0.0152, -0.006, 0.004], {
      rot: [-0.1, 0, 0],
    });
    frame.add(panel);
    // subtle border strip on the stipple panel
    frame.add(box(0.0016, 0.070, 0.0022, frameMat, [side * 0.0162, -0.006, 0.0235], { rot: [-0.1, 0, 0] }));
    frame.add(box(0.0016, 0.070, 0.0022, frameMat, [side * 0.0162, -0.006, -0.0155], { rot: [-0.1, 0, 0] }));
  }

  // Textured front strap and backstrap
  frame.add(rbox(0.021, 0.064, 0.0045, 0.002, gripMat, [0, -0.014, -0.0255], { rot: [-0.115, 0, 0] }));
  frame.add(rbox(0.021, 0.062, 0.0045, 0.002, gripMat, [0, -0.012, 0.0295], { rot: [-0.065, 0, 0] }));

  // Magwell lip
  frame.add(rbox(0.0315, 0.008, 0.043, 0.003, frameMat, [0, -0.046, 0.0085], { rot: [-0.1, 0, 0] }));

  // Small beavertail under the slide
  frame.add(rbox(0.024, 0.011, 0.020, 0.004, frameMat, [0, 0.039, 0.029], { rot: [0.24, 0, 0] }));

  /* ---------- Fixed barrel & internals ---------- */
  const barrelGroup = new THREE.Group();
  barrelGroup.name = 'barrel';
  frame.add(barrelGroup);

  const barrelGeo = new THREE.CylinderGeometry(0.0072, 0.0072, 0.072, 24, 1);
  barrelGeo.rotateX(Math.PI / 2);
  barrelGroup.add(mesh(barrelGeo, barrelMat, { pos: [0, 0.07, -0.153] }));

  // Muzzle crown ring + bore
  const crown = new THREE.TorusGeometry(0.0057, 0.00145, 10, 28);
  barrelGroup.add(mesh(crown, barrelMat, { pos: [0, 0.07, -0.189] }));
  const bore = new THREE.CircleGeometry(0.0047, 24);
  barrelGroup.add(mesh(bore, portMat, { pos: [0, 0.07, -0.1894] }));

  // Recoil spring guide rod
  const guideGeo = new THREE.CylinderGeometry(0.0027, 0.0027, 0.078, 14, 1);
  guideGeo.rotateX(Math.PI / 2);
  barrelGroup.add(mesh(guideGeo, controlMat, { pos: [0, 0.058, -0.15] }));
  barrelGroup.add(mesh(new THREE.CircleGeometry(0.0024, 14), portMat, { pos: [0, 0.058, -0.1893] }));

  // Barrel chamber hood + chamber block (revealed when the slide locks back)
  const hoodGeo = new RoundedBoxGeometry(0.0118, 0.0042, 0.038, 3, 0.0016);
  barrelGroup.add(mesh(hoodGeo, barrelMat, { pos: [0.0042, 0.0871, -0.102] }));
  barrelGroup.add(box(0.0085, 0.0095, 0.036, barrelMat, [0.0072, 0.0785, -0.102]));

  /* ---------- Slide (animated group) ---------- */
  const slide = new THREE.Group();
  slide.name = 'slide';
  root.add(slide);

  const slideGeo = extrudeProfile(
    [
      [0.018, 0.055],
      [0.018, 0.084],
      [0.014, 0.088],
      [-0.171, 0.088],
      [-0.181, 0.084],
      [-0.186, 0.074],
      [-0.186, 0.059],
      [-0.180, 0.0535],
      [0.012, 0.0535],
      [0.018, 0.057],
    ],
    0.0256,
    { bevel: 0.0028, bevelSize: 0.0021, curveSegments: 10 }
  );
  slide.add(mesh(slideGeo, slideMat, { name: 'slide-body' }));

  // Slight top rib to catch highlights
  slide.add(box(0.0125, 0.0012, 0.142, slideMat, [0, 0.0882, -0.077]));

  // Front + rear cocking serrations (merged for efficiency)
  const serrationGeos = [];
  const serrGeo = new THREE.BoxGeometry(0.0014, 0.0235, 0.0022);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const g = serrGeo.clone();
      g.rotateX(0.24);
      g.translate(side * 0.0129, 0.071, -0.169 + i * 0.0034);
      serrationGeos.push(g);
    }
    for (let i = 0; i < 6; i++) {
      const g = serrGeo.clone();
      g.rotateX(0.24);
      g.translate(side * 0.0129, 0.071, 0.0005 + i * 0.0032);
      serrationGeos.push(g);
    }
  }
  const serrations = mesh(mergeGeometries(serrationGeos), slideDarkMat, { name: 'serrations' });
  slide.add(serrations);

  // Ejection port (top recess, travels with slide)
  slide.add(box(0.0122, 0.001, 0.041, portMat, [0.0042, 0.0886, -0.102]));
  slide.add(box(0.0009, 0.0135, 0.041, portMat, [0.0131, 0.0785, -0.102]));
  // Extractor
  slide.add(box(0.0011, 0.0046, 0.022, controlMat, [0.0134, 0.0818, -0.065]));
  slide.add(box(0.0015, 0.003, 0.005, slideDarkMat, [0.0136, 0.0818, -0.055]));

  // Slide rear plate + striker indicator
  slide.add(rbox(0.017, 0.021, 0.0024, 0.0008, slideDarkMat, [0, 0.070, 0.0184]));
  const indicator = mesh(new THREE.CylinderGeometry(0.0026, 0.0026, 0.0012, 16), controlMat, {
    pos: [0, 0.071, 0.0198],
    rot: [Math.PI / 2, 0, 0],
  });
  slide.add(indicator);

  // Slide markings (decals)
  const markLeftMat = new THREE.MeshBasicMaterial({
    map: makeMarkingTexture('GLOCK 17', '9×19 · GEN 5'),
    transparent: true,
    depthWrite: false,
    opacity: 0.68,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
  const markRightMat = new THREE.MeshBasicMaterial({
    map: makeMarkingTexture('GLOCK 17', 'AUSTRIA'),
    transparent: true,
    depthWrite: false,
    opacity: 0.62,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
  const markGeo = new THREE.PlaneGeometry(0.052, 0.0105);
  slide.add(mesh(markGeo, markLeftMat, { pos: [-0.01305, 0.0735, -0.108], rot: [0, -Math.PI / 2, 0] }));
  slide.add(mesh(markGeo, markRightMat, { pos: [0.01305, 0.0735, -0.108], rot: [0, Math.PI / 2, 0] }));

  // Rear sight: base, two posts and white U outline facing the shooter
  slide.add(rbox(0.0215, 0.0048, 0.0135, 0.0012, slideMat, [0, 0.0902, 0.002]));
  for (const side of [-1, 1]) {
    slide.add(rbox(0.0072, 0.0082, 0.011, 0.0012, slideMat, [side * 0.0068, 0.0964, 0.002]));
    slide.add(box(0.00135, 0.0056, 0.0007, whiteSightMat, [side * 0.00425, 0.0962, 0.0081]));
  }
  slide.add(box(0.0099, 0.0013, 0.0007, whiteSightMat, [0, 0.0934, 0.0081]));

  // Front sight: base, blade and white dot
  slide.add(rbox(0.0072, 0.0042, 0.013, 0.001, slideMat, [0, 0.0901, -0.175]));
  slide.add(rbox(0.0038, 0.0086, 0.0072, 0.0008, slideMat, [0, 0.0962, -0.175]));
  slide.add(mesh(new THREE.CircleGeometry(0.00175, 16), whiteSightMat, { pos: [0, 0.0976, -0.17125] }));

  /* ---------- Controls ---------- */
  const controls = new THREE.Group();
  controls.name = 'controls';
  frame.add(controls);

  // Slide stop lever (left side)
  controls.add(rbox(0.0018, 0.0052, 0.032, 0.0008, controlMat, [-0.0137, 0.044, -0.037]));
  controls.add(mesh(new THREE.CylinderGeometry(0.0042, 0.0042, 0.0018, 18), controlMat, {
    pos: [-0.0142, 0.0455, -0.024],
    rot: [0, 0, Math.PI / 2],
  }));
  controls.add(box(0.0022, 0.0034, 0.009, slideDarkMat, [-0.014, 0.042, -0.050]));
  // Takedown lever
  controls.add(rbox(0.0017, 0.005, 0.014, 0.0008, controlMat, [-0.0135, 0.0425, -0.072]));
  controls.add(mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.0018, 14), slideDarkMat, {
    pos: [-0.014, 0.0425, -0.072],
    rot: [0, 0, Math.PI / 2],
  }));
  // Magazine release button (left)
  controls.add(mesh(new THREE.CylinderGeometry(0.0052, 0.0052, 0.003, 20), polymerDarkMat, {
    pos: [-0.0158, 0.0105, -0.022],
    rot: [0, 0, Math.PI / 2],
  }));
  controls.add(box(0.0022, 0.0014, 0.006, frameMat, [-0.0172, 0.0105, -0.022]));

  // Trigger group (pivots at top)
  const triggerGroup = new THREE.Group();
  triggerGroup.name = 'trigger';
  triggerGroup.position.set(0, 0.032, -0.055);
  frame.add(triggerGroup);

  const triggerGeo = extrudeProfile(
    [
      [-0.003, 0.0],
      [0.004, 0.0],
      [0.006, -0.008],
      [0.0045, -0.020],
      [0.0005, -0.030],
      [-0.005, -0.031],
      [-0.003, -0.021],
      [-0.0025, -0.010],
    ],
    0.0065,
    { bevel: 0.0014, bevelSize: 0.0012 }
  );
  triggerGroup.add(mesh(triggerGeo, controlMat, { name: 'trigger-blade' }));
  // Trigger safety blade
  const safety = box(0.0026, 0.018, 0.0034, polymerDarkMat, [0, -0.018, -0.0015], { rot: [0.08, 0, 0] });
  triggerGroup.add(safety);

  /* ---------- Magazine (animated) ---------- */
  const mag = new THREE.Group();
  mag.name = 'magazine';
  root.add(mag);

  const magBody = rbox(0.0205, 0.086, 0.034, 0.0022, magMat, [0, -0.004, 0.0035], { rot: [-0.1, 0, 0] });
  mag.add(magBody);
  // Baseplate + front lip
  mag.add(rbox(0.032, 0.0095, 0.050, 0.003, polymerDarkMat, [0, -0.0525, 0.0085], { rot: [-0.1, 0, 0] }));
  mag.add(rbox(0.032, 0.004, 0.012, 0.0015, polymerDarkMat, [0, -0.056, -0.0175], { rot: [-0.1, 0, 0] }));
  // Witness holes on the side
  for (let i = 0; i < 5; i++) {
    mag.add(mesh(new THREE.CircleGeometry(0.0015, 8), portMat, {
      pos: [0.0104, -0.032 + i * 0.013, 0.0035 + (i * 0.013) * 0.1],
      rot: [0, Math.PI / 2, 0],
    }));
  }
  // Top cartridge (visible while the magazine is out)
  const caseGeo = new THREE.CylinderGeometry(0.0043, 0.0043, 0.013, 14);
  caseGeo.rotateZ(Math.PI / 2);
  const topRound = new THREE.Group();
  topRound.position.set(0.004, 0.039, -0.0025);
  topRound.add(mesh(caseGeo, brassMat));
  const bulletGeo = new THREE.CylinderGeometry(0.0006, 0.0042, 0.011, 14);
  bulletGeo.rotateX(-Math.PI / 2);
  topRound.add(mesh(bulletGeo, copperMat, { pos: [0, 0, -0.0115] }));
  topRound.rotation.x = -0.1;
  mag.add(topRound);

  /* ---------- Right hand & forearm (gloved) ---------- */
  const hand = new THREE.Group();
  hand.name = 'right-hand';
  root.add(hand);

  // Forearm — runs off-screen toward the lower right
  const wrist = new THREE.Vector3(0.044, -0.06, 0.038);
  const elbow = new THREE.Vector3(0.2, -0.31, 0.42);
  const armDir = new THREE.Vector3().subVectors(elbow, wrist);
  const armLen = armDir.length();
  const armGeo = new THREE.CylinderGeometry(0.056, 0.037, armLen, 20, 6);
  const arm = mesh(armGeo, sleeveMat, { name: 'forearm' });
  arm.position.copy(wrist).addScaledVector(armDir, 0.5);
  arm.quaternion.setFromUnitVectors(UP, armDir.clone().normalize());
  hand.add(arm);

  // Glove cuff + strap
  const cuffDir = armDir.clone().normalize();
  const cuff = mesh(new THREE.CylinderGeometry(0.0415, 0.0395, 0.05, 20, 3), glovePadMat, { name: 'glove-cuff' });
  cuff.position.copy(wrist).addScaledVector(cuffDir, 0.018);
  cuff.quaternion.copy(arm.quaternion);
  hand.add(cuff);
  const cuffTrim = mesh(new THREE.CylinderGeometry(0.0432, 0.0425, 0.012, 20, 1), gloveTrimMat, { name: 'cuff-trim' });
  cuffTrim.position.copy(wrist).addScaledVector(cuffDir, 0.004);
  cuffTrim.quaternion.copy(arm.quaternion);
  hand.add(cuffTrim);
  // Cuff tab
  const tab = rbox(0.022, 0.006, 0.03, 0.002, gloveTrimMat, [0.071, -0.052, 0.021], { rot: [-0.45, 0.2, 0.32] });
  hand.add(tab);

  // Palm / back of hand
  hand.add(rbox(0.03, 0.074, 0.06, 0.013, gloveMat, [0.031, -0.012, 0.006], { rot: [-0.1, -0.04, 0.03] }));
  // Hard knuckle guard plate on the back of the hand
  const backPad = rbox(0.009, 0.043, 0.044, 0.004, glovePadMat, [0.047, -0.008, -0.006], { rot: [-0.1, -0.05, 0.03] });
  hand.add(backPad);
  // Raised knuckle ridges
  for (let i = 0; i < 3; i++) {
    hand.add(rbox(0.0065, 0.0105, 0.0105, 0.0025, gloveTrimMat, [0.0505, 0.009 - i * 0.0125, -0.018], { rot: [-0.1, 0, 0] }));
  }
  // Back-of-hand seam
  hand.add(box(0.0012, 0.003, 0.05, glovePadMat, [0.0525, -0.028, 0.008], { rot: [-0.1, 0, 0.03] }));

  // Thumb wraps around the left side of the grip
  const thumbA = new CapsuleChain([0.0098, 0.009, 0.0085], gloveMat);
  thumbA.setPoints([
    new THREE.Vector3(0.021, 0.026, 0.031),
    new THREE.Vector3(-0.004, 0.034, 0.023),
    new THREE.Vector3(-0.023, 0.027, 0.006),
    new THREE.Vector3(-0.028, 0.017, -0.007),
  ]);
  hand.add(thumbA.group);
  const thumbPad = new CapsuleChain([0.0092, 0.0085], glovePadMat);
  thumbPad.setPoints([
    new THREE.Vector3(-0.027, 0.024, 0.003),
    new THREE.Vector3(-0.029, 0.017, -0.007),
  ]);
  hand.add(thumbPad.group);

  // Middle, ring and little fingers wrap around the front strap
  const fingerBases = [0.003, -0.013, -0.028];
  const fingerRadii = [0.0092, 0.0098, 0.0088, 0.0082, 0.0074];
  fingerBases.forEach((baseY, idx) => {
    const chain = new CapsuleChain(fingerRadii, gloveMat, 6);
    const r = 0.0092 - idx * 0.0006;
    chain.setPoints([
      new THREE.Vector3(0.04, baseY + 0.002, -0.018),
      new THREE.Vector3(0.033, baseY, -0.034),
      new THREE.Vector3(0.014, baseY - 0.002, -0.0425),
      new THREE.Vector3(-0.009, baseY - 0.002, -0.0405),
      new THREE.Vector3(-0.027, baseY, -0.0295),
    ]);
    chain.meshes[0].userData.radius = r;
    hand.add(chain.group);
    // fingertip reinforcement pad
    const tip = mesh(new THREE.SphereGeometry(r * 0.82, 12, 10), glovePadMat, {
      pos: [-0.028, baseY, -0.0285],
    });
    tip.scale.set(0.8, 1, 1.1);
    hand.add(tip);
    // knuckle pad on the outside
    hand.add(rbox(0.008, 0.0125, 0.012, 0.003, glovePadMat, [0.045, baseY + 0.002, -0.019], { rot: [-0.1, 0, 0] }));
  });

  // Index finger — articulated between "safe" (along frame) and "on trigger"
  const indexChain = new CapsuleChain([0.0092, 0.0086, 0.008, 0.0072], gloveMat, 6);
  const indexRest = [
    new THREE.Vector3(0.041, 0.018, -0.016),
    new THREE.Vector3(0.033, 0.024, -0.038),
    new THREE.Vector3(0.027, 0.026, -0.064),
    new THREE.Vector3(0.022, 0.023, -0.088),
  ];
  const indexFire = [
    new THREE.Vector3(0.041, 0.018, -0.016),
    new THREE.Vector3(0.035, 0.021, -0.033),
    new THREE.Vector3(0.03, 0.015, -0.047),
    new THREE.Vector3(0.012, 0.008, -0.052),
  ];
  indexChain.setPoints(indexRest);
  hand.add(indexChain.group);
  // index fingertip pad
  const indexTip = mesh(new THREE.SphereGeometry(0.0068, 12, 10), glovePadMat, {});
  hand.add(indexTip);

  /* ---------- Flash / effects anchors ---------- */
  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 0.07, -0.198);
  root.add(muzzle);

  const eject = new THREE.Object3D();
  eject.position.set(0.02, 0.082, -0.075);
  root.add(eject);

  const sightLine = new THREE.Object3D();
  sightLine.position.set(0, 0.0972, 0);
  root.add(sightLine);

  /* ---------- Runtime API ---------- */
  let indexBlend = 0;

  const api = {
    root,
    slide,
    slideHomeZ: 0,
    frame,
    barrelGroup,
    triggerGroup,
    mag,
    hand,
    muzzle,
    eject,
    sightLine,
    materials: { slideMat, frameMat, gripMat, barrelMat, whiteSightMat, gloveMat },
    setIndexTrigger(t) {
      indexBlend = THREE.MathUtils.clamp(t, 0, 1);
      indexChain.setBlended(indexRest, indexFire, indexBlend);
      const tip = new THREE.Vector3().lerpVectors(indexRest[3], indexFire[3], indexBlend);
      indexTip.position.copy(tip);
      indexTip.position.x += 0.001;
    },
    setTriggerPull(t) {
      triggerGroup.rotation.x = -0.34 * t;
      safety.rotation.x = 0.08 - 0.2 * t;
    },
  };

  api.setIndexTrigger(0);
  api.setTriggerPull(0);
  return api;
}
