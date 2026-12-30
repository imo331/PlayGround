import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import {
  createConcreteTexture,
  createRoundTargetTexture,
  createRectTargetTexture,
  createSilhouetteTargetTexture,
  createSignTexture,
  createFloorLabelTexture,
  createHazardStripeTexture,
  createWoodTexture,
  createPosterTexture,
  createGlowTexture,
  mulberry32,
} from '../utils/textures.js';

export const RANGE = {
  firingLineZ: 6.55,
  playerStart: new THREE.Vector3(0, 1.64, 8.08),
  bounds: { xMin: -0.56, xMax: 0.56, zMin: 7.58, zMax: 8.62 },
  ceilingY: 4.4,
  wallX: 6.3,
  backZ: -20.25,
  frontZ: 10.5,
  benchTopY: 1.02,
};

function mesh(geometry, material, { pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1], name = '', cast = false, receive = false } = {}) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(...pos);
  m.rotation.set(...rot);
  m.scale.set(...scale);
  if (name) m.name = name;
  m.castShadow = cast;
  m.receiveShadow = receive;
  return m;
}

function addBox(parent, w, h, d, material, pos, opts = {}) {
  const m = mesh(new THREE.BoxGeometry(w, h, d), material, { pos, ...opts });
  parent.add(m);
  return m;
}

function addRBox(parent, w, h, d, radius, material, pos, opts = {}) {
  const m = mesh(new RoundedBoxGeometry(w, h, d, 4, radius), material, { pos, ...opts });
  parent.add(m);
  return m;
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

export class ShootingRange {
  constructor(scene, renderer) {
    this.scene = scene;
    this.renderer = renderer;
    this.targets = [];
    this.paperTargets = [];
    this.hitMeshes = [];
    this.raycastTargets = [];
    this.time = 0;
    this.raycaster = new THREE.Raycaster();
    this.dustMotes = null;
    this.lightShafts = [];

    this._buildLighting();
    this._buildArchitecture();
    this._buildStalls();
    this._buildProps();
    this._buildSignage();
    this._buildSteelTargets();
    this._buildPaperTargets();
    this._buildAtmosphere();

    this.raycastTargets = [...this.hitMeshes];
  }

  /* ------------------------------------------------------------------ */
  /* Lighting                                                            */
  /* ------------------------------------------------------------------ */

  _buildLighting() {
    const scene = this.scene;
    scene.background = new THREE.Color(0x05080b);
    scene.fog = new THREE.FogExp2(0x0a0e13, 0.011);

    const hemi = new THREE.HemisphereLight(0xaebdd0, 0x2b2118, 0.55);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffe1bd, 1.65);
    key.position.set(4.5, 8.5, 5.5);
    key.target.position.set(-0.5, 0.8, -7.5);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.left = -9.5;
    key.shadow.camera.right = 9.5;
    key.shadow.camera.top = 11;
    key.shadow.camera.bottom = -9;
    key.shadow.camera.near = 0.5;
    key.shadow.camera.far = 36;
    key.shadow.bias = -0.0006;
    key.shadow.normalBias = 0.025;
    scene.add(key);
    scene.add(key.target);
    this.keyLight = key;

    // Warm overhead practicals down the centre of the range
    const rows = [3.6, -1.6, -6.8, -12.0, -17.2];
    this.rowLights = [];
    rows.forEach((z, i) => {
      const light = new THREE.PointLight(0xffd9b0, 24, 14, 1.75);
      light.position.set(0, 3.55, z);
      scene.add(light);
      this.rowLights.push(light);

      // Cooler rim fill on the sides for depth
      const side = new THREE.PointLight(0x9db8dc, 7, 11, 1.8);
      side.position.set(i % 2 ? 4.6 : -4.6, 2.9, z - 1.4);
      scene.add(side);
    });

    // Focused warm spot over the firing line and bench
    const stallSpot = new THREE.SpotLight(0xffd2a0, 38, 10, Math.PI / 4.2, 0.65, 1.5);
    stallSpot.position.set(0.3, 3.9, 7.7);
    stallSpot.target.position.set(0, 1.0, 7.2);
    scene.add(stallSpot);
    scene.add(stallSpot.target);

    // Far-end glow behind the bullet trap
    const farGlow = new THREE.PointLight(0xffb46a, 15, 12, 1.7);
    farGlow.position.set(0, 3.0, -18.8);
    scene.add(farGlow);
  }

  /* ------------------------------------------------------------------ */
  /* Architecture                                                        */
  /* ------------------------------------------------------------------ */

  _buildArchitecture() {
    const scene = this.scene;
    const world = new THREE.Group();
    world.name = 'range-architecture';
    scene.add(world);
    this.world = world;

    const floorTex = createConcreteTexture({ base: [82, 85, 88], variation: 15, seed: 5, cracks: 9, repeat: [4, 10] });
    const wallTex = createConcreteTexture({ base: [68, 72, 77], variation: 13, seed: 11, cracks: 6, repeat: [6, 2] });
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex.map,
      normalMap: floorTex.normal,
      normalScale: new THREE.Vector2(0.75, 0.75),
      roughness: 0.86,
      metalness: 0.04,
      envMapIntensity: 0.35,
    });
    const wallMat = new THREE.MeshStandardMaterial({
      map: wallTex.map,
      normalMap: wallTex.normal,
      normalScale: new THREE.Vector2(0.6, 0.6),
      roughness: 0.9,
      metalness: 0.02,
      envMapIntensity: 0.25,
    });

    this.mat = {
      floor: floorMat,
      wall: wallMat,
      darkMetal: new THREE.MeshStandardMaterial({ color: 0x191c20, metalness: 0.72, roughness: 0.48, envMapIntensity: 0.7 }),
      steel: new THREE.MeshStandardMaterial({ color: 0x343a41, metalness: 0.82, roughness: 0.38, envMapIntensity: 0.8 }),
      steelDark: new THREE.MeshStandardMaterial({ color: 0x20242a, metalness: 0.78, roughness: 0.44, envMapIntensity: 0.7 }),
      acoustic: new THREE.MeshStandardMaterial({ color: 0x1b2229, metalness: 0.05, roughness: 0.96, envMapIntensity: 0.2 }),
      acousticWarm: new THREE.MeshStandardMaterial({ color: 0x2a2622, metalness: 0.04, roughness: 0.95, envMapIntensity: 0.2 }),
      ceiling: new THREE.MeshStandardMaterial({ color: 0x121519, metalness: 0.15, roughness: 0.88, envMapIntensity: 0.2 }),
      black: new THREE.MeshStandardMaterial({ color: 0x0c0d0f, metalness: 0.1, roughness: 0.72, envMapIntensity: 0.3 }),
      rubber: new THREE.MeshStandardMaterial({ color: 0x101214, metalness: 0.0, roughness: 1.0, envMapIntensity: 0.15 }),
      yellow: new THREE.MeshStandardMaterial({ color: 0xd9a12b, metalness: 0.1, roughness: 0.6, envMapIntensity: 0.4 }),
      amberGlow: new THREE.MeshStandardMaterial({
        color: 0x2a1d0c,
        emissive: 0xffb345,
        emissiveIntensity: 2.2,
        roughness: 0.4,
      }),
    };

    const floorW = 12.6;
    const floorL = 31.0;
    const floorCenterZ = (RANGE.backZ - 0.15 + RANGE.frontZ) / 2;
    const floor = mesh(new THREE.PlaneGeometry(floorW, floorL), floorMat, {
      pos: [0, 0, floorCenterZ],
      rot: [-Math.PI / 2, 0, 0],
      receive: true,
      name: 'floor',
    });
    world.add(floor);
    this.hitMeshes.push(floor);

    const ceiling = mesh(new THREE.PlaneGeometry(floorW, floorL), this.mat.ceiling, {
      pos: [0, RANGE.ceilingY, floorCenterZ],
      rot: [Math.PI / 2, 0, 0],
      name: 'ceiling',
    });
    world.add(ceiling);
    this.hitMeshes.push(ceiling);

    const leftWall = mesh(new THREE.PlaneGeometry(floorL, RANGE.ceilingY), wallMat, {
      pos: [-RANGE.wallX, RANGE.ceilingY / 2, floorCenterZ],
      rot: [0, Math.PI / 2, 0],
      receive: true,
      name: 'left-wall',
    });
    const rightWall = mesh(new THREE.PlaneGeometry(floorL, RANGE.ceilingY), wallMat, {
      pos: [RANGE.wallX, RANGE.ceilingY / 2, floorCenterZ],
      rot: [0, -Math.PI / 2, 0],
      receive: true,
      name: 'right-wall',
    });
    const backWall = mesh(new THREE.PlaneGeometry(floorW, RANGE.ceilingY), wallMat, {
      pos: [0, RANGE.ceilingY / 2, RANGE.backZ],
      receive: true,
      name: 'back-wall',
    });
    const frontWall = mesh(new THREE.PlaneGeometry(floorW, RANGE.ceilingY), wallMat, {
      pos: [0, RANGE.ceilingY / 2, RANGE.frontZ],
      rot: [0, Math.PI, 0],
      name: 'front-wall',
    });
    world.add(leftWall, rightWall, backWall, frontWall);
    this.hitMeshes.push(leftWall, rightWall, backWall, frontWall);

    // Skirting + lower wall protection band
    for (const side of [-1, 1]) {
      addBox(world, 0.07, 0.28, floorL, this.mat.darkMetal, [side * (RANGE.wallX - 0.035), 0.14, floorCenterZ]);
      addBox(world, 0.05, 0.10, floorL, this.mat.steelDark, [side * (RANGE.wallX - 0.06), 1.12, floorCenterZ]);
    }

    // Acoustic panels along upper side walls
    const panelGeo = new RoundedBoxGeometry(0.08, 0.95, 1.55, 3, 0.025);
    for (const side of [-1, 1]) {
      for (let i = 0; i < 9; i++) {
        const z = 3.9 - i * 2.7;
        const p = mesh(panelGeo, i % 3 === 1 ? this.mat.acousticWarm : this.mat.acoustic, {
          pos: [side * (RANGE.wallX - 0.055), 3.12, z],
          receive: true,
        });
        world.add(p);
      }
      // upper conduit pipe
      const pipe = mesh(new THREE.CylinderGeometry(0.055, 0.055, floorL - 1, 10), this.mat.steelDark, {
        pos: [side * (RANGE.wallX - 0.12), 3.92, floorCenterZ],
        rot: [Math.PI / 2, 0, 0],
      });
      world.add(pipe);
    }

    // Structural columns
    for (const side of [-1, 1]) {
      for (const z of [4.1, -0.9, -5.9, -10.9, -15.9]) {
        addBox(world, 0.24, RANGE.ceilingY, 0.3, this.mat.steelDark, [side * (RANGE.wallX - 0.13), RANGE.ceilingY / 2, z], { cast: true, receive: true });
        addBox(world, 0.26, 0.18, 0.34, this.mat.yellow, [side * (RANGE.wallX - 0.13), 0.9, z]);
      }
    }

    // Ceiling cross beams
    for (const z of [4.1, -0.9, -5.9, -10.9, -15.9]) {
      addBox(world, floorW, 0.24, 0.28, this.mat.darkMetal, [0, RANGE.ceilingY - 0.14, z], { cast: true });
    }
    // Longitudinal ducts
    for (const x of [-4.7, 4.7]) {
      const duct = mesh(new THREE.CylinderGeometry(0.19, 0.19, floorL - 2, 16, 1), this.mat.steelDark, {
        pos: [x, RANGE.ceilingY - 0.42, floorCenterZ],
        rot: [Math.PI / 2, 0, 0],
      });
      world.add(duct);
      for (let z = 2.5; z > -18; z -= 3.6) {
        addBox(world, 0.08, 0.36, 0.08, this.mat.darkMetal, [x, RANGE.ceilingY - 0.24, z]);
      }
    }

    // Hanging light fixtures + light shafts
    const rows = [3.6, -1.6, -6.8, -12.0, -17.2];
    const emissiveMat = new THREE.MeshBasicMaterial({ color: 0xffe8c8, toneMapped: false });
    this.fixtureMats = [];
    rows.forEach((z, rowIdx) => {
      for (const x of [-3.05, 0, 3.05]) {
        const y = 4.02 - (x === 0 ? 0.0 : 0.03);
        const housing = addBox(world, 2.25, 0.11, 0.52, this.mat.darkMetal, [x, y + 0.07, z]);
        housing.castShadow = false;
        for (const dx of [-0.8, 0.8]) {
          addBox(world, 0.025, 0.3, 0.025, this.mat.darkMetal, [x + dx, y + 0.26, z]);
        }
        const panelMat = new THREE.MeshBasicMaterial({ color: 0xffe6c2, toneMapped: false });
        panelMat.color.setRGB(1.0, 0.86, 0.68);
        const panel = mesh(new THREE.PlaneGeometry(2.06, 0.38), panelMat, {
          pos: [x, y - 0.01, z],
          rot: [Math.PI / 2, 0, 0],
        });
        world.add(panel);
        this.fixtureMats.push(panelMat);
      }
    });

    // Soft volumetric cones under the centre fixtures
    const shaftMat = new THREE.MeshBasicMaterial({
      color: 0xffd2a0,
      transparent: true,
      opacity: 0.022,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    for (const z of rows) {
      const cone = mesh(new THREE.ConeGeometry(2.1, 3.7, 20, 1, true), shaftMat, {
        pos: [0, 2.1, z],
        renderOrder: 2,
      });
      world.add(cone);
      this.lightShafts.push(cone);
    }

    // Bullet trap / rubber berm at the far end
    const berm = new THREE.Group();
    world.add(berm);
    const bermMat = new THREE.MeshStandardMaterial({
      color: 0x141618,
      metalness: 0.12,
      roughness: 0.96,
      normalMap: wallTex.normal,
      normalScale: new THREE.Vector2(0.8, 0.8),
      envMapIntensity: 0.2,
    });
    for (let i = 0; i < 8; i++) {
      const y = 0.17 + i * 0.3;
      const log = mesh(new THREE.CylinderGeometry(0.155, 0.155, 12.35, 12, 1), bermMat, {
        pos: [0, y, -20.02 + (i % 2) * 0.035],
        rot: [0, 0, Math.PI / 2],
        receive: true,
        cast: true,
      });
      berm.add(log);
    }
    addBox(berm, 12.5, 0.24, 0.36, this.mat.darkMetal, [0, 2.52, -20.05]);
    // hazard strip above the berm
    const hazard = createHazardStripeTexture([10, 1]);
    const hazardMat = new THREE.MeshStandardMaterial({ map: hazard, roughness: 0.62, metalness: 0.15 });
    const strip = mesh(new THREE.PlaneGeometry(12.4, 0.22), hazardMat, { pos: [0, 2.75, -20.11] });
    world.add(strip);

    // Lane stripes on the floor
    const laneMat = new THREE.MeshStandardMaterial({ color: 0xc79a35, roughness: 0.72, metalness: 0.05, transparent: true, opacity: 0.55 });
    for (const x of [-5, -3, -1.0, 1.0, 3, 5]) {
      const stripe = mesh(new THREE.PlaneGeometry(0.055, 26.2), laneMat, {
        pos: [x, 0.006, -6.4],
        rot: [-Math.PI / 2, 0, 0],
      });
      world.add(stripe);
    }
    // Firing line
    const hazardFloor = createHazardStripeTexture([16, 1]);
    const firingStripe = mesh(new THREE.PlaneGeometry(12.4, 0.15), new THREE.MeshStandardMaterial({ map: hazardFloor, roughness: 0.7, metalness: 0.1 }), {
      pos: [0, 0.007, RANGE.firingLineZ],
      rot: [-Math.PI / 2, 0, 0],
    });
    world.add(firingStripe);

    // Distance markings
    const marks = [
      ['5 M', 1.55],
      ['10 M', -3.45],
      ['15 M', -8.45],
      ['20 M', -13.45],
      ['25 M', -18.45],
    ];
    marks.forEach(([label, z]) => {
      const tex = createFloorLabelTexture(label);
      const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.74, depthWrite: false, toneMapped: false });
      const m = mesh(new THREE.PlaneGeometry(1.55, 0.5), mat, {
        pos: [-0.42, 0.009, z],
        rot: [-Math.PI / 2, 0, 0],
      });
      m.renderOrder = 1;
      world.add(m);
    });

    // Floor scuff / brass hint strips near firing line
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xb28c43, metalness: 0.9, roughness: 0.3 });
    const rand = mulberry32(88);
    for (let i = 0; i < 14; i++) {
      const g = new THREE.CylinderGeometry(0.005, 0.005, 0.02, 8);
      g.rotateZ(Math.PI / 2);
      const m = mesh(g, brassMat, {
        pos: [(rand() - 0.5) * 3.6, 0.012, 6.1 + rand() * 0.3],
        rot: [rand() * 0.4, rand() * Math.PI * 2, 0],
      });
      world.add(m);
    }
  }

  /* ------------------------------------------------------------------ */
  /* Shooting stall                                                      */
  /* ------------------------------------------------------------------ */

  _buildStalls() {
    const world = this.world;
    const wood = createWoodTexture([2, 1]);
    const woodMat = new THREE.MeshStandardMaterial({
      map: wood,
      roughness: 0.62,
      metalness: 0.05,
      envMapIntensity: 0.4,
    });
    this.mat.wood = woodMat;

    // Bench top
    addRBox(world, 2.08, 0.075, 0.88, 0.018, woodMat, [0, RANGE.benchTopY - 0.0375, 6.99], {
      cast: true,
      receive: true,
      name: 'bench-top',
    });
    // Bench front + frame
    addBox(world, 2.02, 0.16, 0.05, this.mat.darkMetal, [0, RANGE.benchTopY - 0.13, 6.58], { cast: true });
    addBox(world, 0.07, 0.96, 0.07, this.mat.darkMetal, [-0.97, 0.5, 6.64], { cast: true });
    addBox(world, 0.07, 0.96, 0.07, this.mat.darkMetal, [0.97, 0.5, 6.64], { cast: true });
    addBox(world, 0.07, 0.96, 0.07, this.mat.darkMetal, [-0.97, 0.5, 7.34], { cast: true });
    addBox(world, 0.07, 0.96, 0.07, this.mat.darkMetal, [0.97, 0.5, 7.34], { cast: true });
    // Lower shelf
    addBox(world, 1.92, 0.055, 0.7, woodMat, [0, 0.36, 6.99], { cast: true, receive: true });
    addBox(world, 1.9, 0.05, 0.05, this.mat.darkMetal, [0, 0.47, 6.66]);

    // Stall dividers (perpendicular to firing line, flanking the player)
    const dividerGeo = new RoundedBoxGeometry(0.085, 1.12, 1.95, 4, 0.025);
    const trimMat = this.mat.steel;
    for (const side of [-1, 1]) {
      const x = side * 1.12;
      const panel = mesh(dividerGeo, this.mat.acoustic, {
        pos: [x, 1.58, 7.52],
        cast: true,
        receive: true,
        name: 'stall-divider',
      });
      world.add(panel);
      this.hitMeshes.push(panel);
      // steel frame posts
      addBox(world, 0.11, 1.24, 0.11, this.mat.darkMetal, [x, 1.58, 6.56], { cast: true });
      addBox(world, 0.11, 1.24, 0.11, this.mat.darkMetal, [x, 1.58, 8.48], { cast: true });
      addBox(world, 0.11, 0.1, 2.0, this.mat.darkMetal, [x, 2.19, 7.52], { cast: true });
      addBox(world, 0.06, 0.035, 1.82, trimMat, [x - side * 0.048, 1.78, 7.52]);
      // vertical amber inlay strip on the player-facing side
      addBox(world, 0.012, 0.58, 0.035, this.mat.amberGlow, [x - side * 0.052, 1.55, 7.12]);
      // Lane number plate facing the player
      const signTex = createSignTexture({
        width: 256,
        height: 128,
        background: '#0b0f13',
        border: '#f5b642',
        title: side < 0 ? '07' : '07',
        subtitle: '',
        titleSize: 76,
        titleColor: '#f5b642',
      });
      const signMat = new THREE.MeshBasicMaterial({ map: signTex, toneMapped: false });
      const sign = mesh(new THREE.PlaneGeometry(0.36, 0.18), signMat, {
        pos: [x - side * 0.055, 2.03, 6.85],
        rot: [0, side < 0 ? Math.PI / 2 : -Math.PI / 2, 0],
      });
      world.add(sign);
    }

    // Overhead lane sign
    const laneSignTex = createSignTexture({
      width: 768,
      height: 192,
      background: '#0b0f13',
      border: '#f5b642',
      title: 'LANE 07',
      subtitle: 'GLOCK 17 · STARTER QUALIFICATION',
      titleSize: 86,
      subtitleSize: 22,
      stripes: true,
    });
    const laneSign = mesh(new THREE.PlaneGeometry(1.42, 0.355), new THREE.MeshBasicMaterial({ map: laneSignTex, toneMapped: false }), {
      pos: [0, 2.58, 6.5],
      rot: [0.05, 0, 0],
    });
    world.add(laneSign);
    const signBack = addBox(world, 1.48, 0.4, 0.035, this.mat.darkMetal, [0, 2.58, 6.52], { rot: [0.05, 0, 0] });
    signBack.castShadow = true;
    for (const x of [-0.55, 0.55]) {
      addBox(world, 0.018, 1.8, 0.018, this.mat.darkMetal, [x, 3.55, 6.57]);
    }

    // Front barrier wall beside the lane (far left/right bays)
    for (const side of [-1, 1]) {
      addRBox(world, 3.1, 1.05, 0.1, 0.025, this.mat.acousticWarm, [side * 3.35, 0.525, 6.55], { cast: true, receive: true });
      addBox(world, 3.15, 0.07, 0.16, this.mat.darkMetal, [side * 3.35, 1.08, 6.55], { cast: true });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Bench props                                                         */
  /* ------------------------------------------------------------------ */

  _buildProps() {
    const world = this.world;
    const y = RANGE.benchTopY;

    // Ammo box (left)
    const ammoBox = new THREE.Group();
    ammoBox.position.set(-0.62, y + 0.045, 7.03);
    ammoBox.rotation.y = 0.18;
    const boxMat = new THREE.MeshStandardMaterial({ color: 0x4d4a35, roughness: 0.8, metalness: 0.1 });
    addRBox(ammoBox, 0.25, 0.09, 0.15, 0.008, boxMat, [0, 0, 0], { cast: true });
    const labelTex = createSignTexture({
      width: 512,
      height: 256,
      background: '#4d4a35',
      border: '#d6b25a',
      title: '9×19',
      subtitle: '50 RDS · FMJ · RANGE',
      titleSize: 110,
      subtitleSize: 24,
      titleColor: '#f0d68a',
      subtitleColor: '#d6b25a',
    });
    const label = mesh(new THREE.PlaneGeometry(0.22, 0.11), new THREE.MeshStandardMaterial({ map: labelTex, roughness: 0.8 }), {
      pos: [0, 0.0455, 0.01],
      rot: [-Math.PI / 2, 0, 0],
    });
    ammoBox.add(label);
    world.add(ammoBox);

    // Spare magazines lying on the bench
    const magMat = new THREE.MeshStandardMaterial({ color: 0x1b1d20, metalness: 0.82, roughness: 0.4, envMapIntensity: 0.9 });
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x0e0f11, metalness: 0.05, roughness: 0.75 });
    for (let i = 0; i < 3; i++) {
      const g = new THREE.Group();
      g.position.set(-0.3 + i * 0.075, y + 0.018, 6.86 + (i % 2) * 0.055);
      g.rotation.y = 0.28 + i * 0.11;
      addRBox(g, 0.03, 0.025, 0.115, 0.004, magMat, [0, 0, 0], { cast: true });
      addRBox(g, 0.036, 0.012, 0.05, 0.003, baseMat, [0, 0.002, 0.07], { cast: true });
      // top round peeking out
      const round = mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.06, 8), new THREE.MeshStandardMaterial({ color: 0xc09a52, metalness: 0.9, roughness: 0.3 }), {
        pos: [0, 0.016, -0.004],
        rot: [Math.PI / 2, 0, 0],
      });
      g.add(round);
      world.add(g);
    }

    // Ear protection (right)
    const ear = new THREE.Group();
    ear.position.set(0.62, y + 0.06, 7.04);
    ear.rotation.y = -0.35;
    const cupMat = new THREE.MeshStandardMaterial({ color: 0x17191c, roughness: 0.58, metalness: 0.12 });
    const cupGeo = new THREE.CylinderGeometry(0.06, 0.065, 0.045, 24, 1);
    cupGeo.rotateZ(Math.PI / 2);
    for (const side of [-1, 1]) {
      const cup = mesh(cupGeo, cupMat, { pos: [side * 0.085, 0.0, 0], cast: true });
      ear.add(cup);
      const ring = mesh(new THREE.TorusGeometry(0.057, 0.009, 8, 24), this.mat.black, { pos: [side * 0.112, 0, 0], rot: [0, Math.PI / 2, 0] });
      ear.add(ring);
    }
    const band = mesh(new THREE.TorusGeometry(0.095, 0.009, 8, 24, Math.PI), this.mat.black, { pos: [0, 0.045, 0], rot: [0, 0, 0] });
    ear.add(band);
    world.add(ear);

    // Paper target sheet on the bench (right of center)
    const sheetTex = createSilhouetteTargetTexture({ seed: 27, label: 'B-27', variant: 1 });
    const sheet = mesh(new THREE.PlaneGeometry(0.24, 0.42), new THREE.MeshStandardMaterial({ map: sheetTex, roughness: 0.92 }), {
      pos: [0.26, y + 0.008, 6.94],
      rot: [-Math.PI / 2, 0, 0.22],
      receive: true,
    });
    world.add(sheet);

    // Scattered spent brass on the bench
    const brass = new THREE.MeshStandardMaterial({ color: 0xc59c4d, metalness: 0.92, roughness: 0.28, envMapIntensity: 1.2 });
    const rand = mulberry32(302);
    const casingGeo = new THREE.CylinderGeometry(0.0055, 0.0055, 0.022, 8);
    casingGeo.rotateZ(Math.PI / 2);
    for (let i = 0; i < 16; i++) {
      const m = mesh(casingGeo, brass, {
        pos: [-0.12 + rand() * 0.44, y + 0.006, 6.78 + rand() * 0.42],
        rot: [rand() * 0.3, rand() * Math.PI * 2, 0],
      });
      world.add(m);
    }

    // Folding range instructions card on the bench
    const cardTex = createSignTexture({
      width: 512,
      height: 256,
      background: '#d9d3c3',
      border: null,
      title: 'RANGE 07',
      subtitle: 'EYES & EARS ON · MUZZLE DOWNRANGE',
      titleSize: 72,
      subtitleSize: 16,
      titleColor: '#1a1d20',
      subtitleColor: '#7a2a1a',
    });
    const card = mesh(new THREE.PlaneGeometry(0.28, 0.14), new THREE.MeshStandardMaterial({ map: cardTex, roughness: 0.88 }), {
      pos: [-0.18, y + 0.006, 7.22],
      rot: [-Math.PI / 2, 0, -0.06],
    });
    world.add(card);
  }

  /* ------------------------------------------------------------------ */
  /* Signage & posters                                                   */
  /* ------------------------------------------------------------------ */

  _buildSignage() {
    const world = this.world;

    // Poster on left wall near the stall
    const posterTex = createPosterTexture({
      kicker: 'RANGE 07 // MARKSMANSHIP',
      title: 'FUNDAMENTALS',
      lines: ['FRONT SIGHT', 'PRESS', 'RESET'],
    });
    const poster = mesh(new THREE.PlaneGeometry(1.42, 2.0), new THREE.MeshStandardMaterial({ map: posterTex, roughness: 0.85 }), {
      pos: [-RANGE.wallX + 0.075, 2.25, 4.35],
      rot: [0, Math.PI / 2, 0],
      receive: true,
    });
    world.add(poster);
    addBox(world, 0.045, 2.1, 1.52, this.mat.darkMetal, [-RANGE.wallX + 0.04, 2.25, 4.35]);

    // Big safety sign on the right wall
    const safetyTex = createSignTexture({
      width: 768,
      height: 384,
      background: '#0d1115',
      border: '#f5b642',
      title: 'LIVE FIRE',
      subtitle: 'EYES & EARS ON · KEEP MUZZLE DOWNRANGE',
      titleSize: 124,
      subtitleSize: 24,
      titleColor: '#ece8dd',
      subtitleColor: '#f5b642',
      stripes: true,
    });
    const safety = mesh(new THREE.PlaneGeometry(2.3, 1.15), new THREE.MeshStandardMaterial({ map: safetyTex, roughness: 0.8 }), {
      pos: [RANGE.wallX - 0.075, 2.35, 3.0],
      rot: [0, -Math.PI / 2, 0],
      receive: true,
    });
    world.add(safety);
    addBox(world, 0.045, 1.24, 2.4, this.mat.darkMetal, [RANGE.wallX - 0.04, 2.35, 3.0]);

    // Distance signs on both side walls
    const distances = [
      ['10 M', -3.45],
      ['15 M', -8.45],
      ['20 M', -13.45],
    ];
    distances.forEach(([label, z]) => {
      const tex = createSignTexture({
        width: 384,
        height: 192,
        background: '#0c1014',
        border: '#d9a12b',
        title: label,
        titleSize: 100,
        titleColor: '#ece8dd',
      });
      const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75, metalness: 0.1 });
      for (const side of [-1, 1]) {
        const m = mesh(new THREE.PlaneGeometry(0.92, 0.46), mat, {
          pos: [side * (RANGE.wallX - 0.08), 2.35, z],
          rot: [0, side < 0 ? Math.PI / 2 : -Math.PI / 2, 0],
        });
        world.add(m);
      }
    });

    // Back wall sign above the berm
    const backTex = createSignTexture({
      width: 1024,
      height: 256,
      background: '#0b0e12',
      border: '#f5b642',
      title: '25 M · RANGE 07',
      subtitle: 'DOWNRANGE · LIVE FIRE QUALIFICATION',
      titleSize: 112,
      subtitleSize: 26,
      titleColor: '#ece8dd',
      subtitleColor: '#f5b642',
      stripes: true,
    });
    const backSign = mesh(new THREE.PlaneGeometry(5.6, 1.3), new THREE.MeshBasicMaterial({ map: backTex, toneMapped: false }), {
      pos: [0, 3.55, RANGE.backZ + 0.03],
    });
    world.add(backSign);
  }

  /* ------------------------------------------------------------------ */
  /* Reactive steel targets                                              */
  /* ------------------------------------------------------------------ */

  _makeSteelTarget(cfg) {
    const { id, label, x, y, z, shape = 'circle', radius = 0.28, width = 0.5, height = 0.55, move = null, points = 100 } = cfg;
    const root = new THREE.Group();
    root.name = `target-${id}`;
    root.position.set(x, 0, z);
    this.world.add(root);

    const halfH = shape === 'circle' ? radius : height / 2;
    const hingeY = y + halfH + 0.085;
    const offset = -(halfH + 0.085);

    // Stand: base, wheels, upright post (set slightly behind the plate), top arm and hinge
    addRBox(root, 0.66, 0.075, 0.48, 0.02, this.mat.steelDark, [0, 0.055, 0.1], { cast: true, receive: true });
    const wheelGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.045, 16);
    wheelGeo.rotateZ(Math.PI / 2);
    for (const wx of [-0.27, 0.27]) {
      for (const wz of [0.24, -0.04]) {
        const wheel = mesh(wheelGeo, this.mat.rubber, { pos: [wx, 0.05, wz], cast: true });
        root.add(wheel);
      }
    }
    addBox(root, 0.055, hingeY - 0.08, 0.055, this.mat.steelDark, [0, 0.08 + (hingeY - 0.08) / 2, 0.18], { cast: true });
    addBox(root, 0.055, 0.055, 0.22, this.mat.steelDark, [0, hingeY, 0.09], { cast: true });
    // Gusset
    addBox(root, 0.045, 0.24, 0.045, this.mat.steelDark, [0, hingeY - 0.1, 0.15], { rot: [0.62, 0, 0], cast: true });
    // Hinge barrel
    const hingeGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.15, 16);
    hingeGeo.rotateZ(Math.PI / 2);
    const hinge = mesh(hingeGeo, this.mat.steel, { pos: [0, hingeY, 0], cast: true });
    root.add(hinge);
    for (const hx of [-0.1, 0.1]) {
      addBox(root, 0.02, 0.09, 0.045, this.mat.steelDark, [hx, hingeY, 0.0]);
    }

    const swing = new THREE.Group();
    swing.position.set(0, hingeY, 0);
    root.add(swing);

    const plateGroup = new THREE.Group();
    plateGroup.position.set(0, offset, 0);
    swing.add(plateGroup);

    let faceMat;
    let faceMesh;
    let localRadius = radius;
    let localW = width;
    let localH = height;

    if (shape === 'circle') {
      const tex = createRoundTargetTexture({ seed: 3 + id });
      faceMat = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.56,
        metalness: 0.3,
        emissive: 0x3a1a08,
        emissiveIntensity: 0.2,
        envMapIntensity: 0.5,
      });
      const backGeo = new THREE.CylinderGeometry(radius, radius, 0.03, 40, 1);
      backGeo.rotateX(Math.PI / 2);
      const back = mesh(backGeo, this.mat.steelDark, { pos: [0, 0, -0.016], cast: true });
      plateGroup.add(back);
      // rim highlight ring
      const rim = mesh(new THREE.TorusGeometry(radius - 0.004, 0.012, 8, 40), this.mat.steel, { pos: [0, 0, 0.001] });
      plateGroup.add(rim);
      faceMesh = mesh(new THREE.CircleGeometry(radius - 0.006, 48), faceMat, { pos: [0, 0, 0.0015] });
      faceMesh.castShadow = true;
      plateGroup.add(faceMesh);
      localRadius = radius - 0.006;
    } else {
      const tex = createRectTargetTexture({ seed: 9 + id });
      faceMat = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.56,
        metalness: 0.3,
        emissive: 0x3a1a08,
        emissiveIntensity: 0.2,
        envMapIntensity: 0.5,
      });
      addRBox(plateGroup, width, height, 0.034, 0.012, this.mat.steelDark, [0, 0, -0.018], { cast: true });
      faceMesh = mesh(new THREE.PlaneGeometry(width - 0.018, height - 0.018), faceMat, { pos: [0, 0, 0.0015] });
      faceMesh.castShadow = true;
      plateGroup.add(faceMesh);
      localW = width - 0.018;
      localH = height - 0.018;
    }

    // White target number plate on the post
    const tagTex = createSignTexture({
      width: 192,
      height: 128,
      background: '#11161b',
      border: '#f5b642',
      title: label,
      titleSize: 76,
      titleColor: '#f5b642',
    });
    const tag = mesh(new THREE.PlaneGeometry(0.2, 0.13), new THREE.MeshBasicMaterial({ map: tagTex, toneMapped: false }), {
      pos: [0, Math.min(hingeY - 0.35, 1.2), 0.209],
    });
    root.add(tag);

    const target = {
      kind: 'steel',
      id,
      label,
      shape,
      root,
      swing,
      plateGroup,
      faceMesh,
      faceMat,
      hingeY,
      offset,
      radius: localRadius,
      width: localW,
      height: localH,
      baseX: x,
      baseY: y,
      baseZ: z,
      move,
      points,
      down: false,
      downT: 0,
      respawn: 0,
      hitFlash: 0,
      wobble: 0,
    };
    faceMesh.userData.target = target;
    this.hitMeshes.push(faceMesh);
    this.targets.push(target);
    return target;
  }

  _buildSteelTargets() {
    // Centre plate is exactly on the default sight line: first shot lands on the 15 m steel.
    this._makeSteelTarget({ id: 'B', label: 'B', x: 0, y: 1.6, z: -8.45, shape: 'circle', radius: 0.31, points: 100 });
    this._makeSteelTarget({ id: 'A', label: 'A', x: -1.95, y: 1.38, z: -0.1, shape: 'circle', radius: 0.26, points: 100 });
    this._makeSteelTarget({ id: 'E', label: 'E', x: 2.08, y: 1.32, z: -4.1, shape: 'rect', width: 0.48, height: 0.56, points: 100 });
    this._makeSteelTarget({
      id: 'C',
      label: 'C',
      x: 1.72,
      y: 1.72,
      z: -13.45,
      shape: 'circle',
      radius: 0.225,
      points: 150,
      move: { amp: 1.05, speed: 0.62, phase: 0.0, baseX: 1.72 },
    });
    this._makeSteelTarget({ id: 'D', label: 'D', x: -1.85, y: 1.52, z: -17.95, shape: 'circle', radius: 0.185, points: 200 });
  }

  /* ------------------------------------------------------------------ */
  /* Paper silhouette targets                                            */
  /* ------------------------------------------------------------------ */

  _buildPaperTargets() {
    const defs = [
      { id: 'P1', x: -3.45, y: 1.72, z: -11.6, seed: 13, label: 'B-27', variant: 0 },
      { id: 'P2', x: 3.55, y: 1.72, z: -8.0, seed: 17, label: 'B-27', variant: 1 },
      { id: 'P3', x: -3.25, y: 1.72, z: -17.2, seed: 21, label: 'B-27', variant: 0 },
    ];
    const w = 0.76;
    const h = 1.34;
    const railY = 4.12;
    defs.forEach((d) => {
      const tex = createSilhouetteTargetTexture({ seed: d.seed, label: d.label, variant: d.variant });
      const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, metalness: 0.02, envMapIntensity: 0.3 });
      const face = mesh(new THREE.PlaneGeometry(w, h), mat, { pos: [d.x, d.y, d.z + 0.008], cast: false, receive: true, name: `paper-${d.id}` });
      face.userData.paper = { id: d.id, points: 50 };
      this.world.add(face);
      this.hitMeshes.push(face);
      this.paperTargets.push(face);

      const back = mesh(new RoundedBoxGeometry(w + 0.08, h + 0.08, 0.028, 3, 0.01), this.mat.acousticWarm, {
        pos: [d.x, d.y, d.z - 0.012],
        cast: true,
      });
      this.world.add(back);
      this.hitMeshes.push(back);
      // hanger rods + clips
      for (const dx of [-0.24, 0.24]) {
        addBox(this.world, 0.018, railY - (d.y + h / 2), 0.018, this.mat.steel, [d.x + dx, (railY + d.y + h / 2) / 2, d.z - 0.02]);
        addBox(this.world, 0.06, 0.035, 0.04, this.mat.steel, [d.x + dx, d.y + h / 2 + 0.005, d.z - 0.005]);
      }
    });

    // Overhead trolley rails
    for (const x of [-3.5, 0, 3.5]) {
      addBox(this.world, 0.075, 0.09, 24.5, this.mat.steelDark, [x, railY + 0.03, -8.0]);
      for (let z = 2.6; z > -19; z -= 3.6) {
        addBox(this.world, 0.02, 0.24, 0.02, this.mat.steelDark, [x, railY + 0.18, z]);
      }
    }
  }

  /* ------------------------------------------------------------------ */
  /* Atmosphere                                                          */
  /* ------------------------------------------------------------------ */

  _buildAtmosphere() {
    const count = 190;
    const rand = mulberry32(202);
    const positions = new Float32Array(count * 3);
    this.moteData = [];
    for (let i = 0; i < count; i++) {
      const x = (rand() - 0.5) * 11.2;
      const y = 0.35 + rand() * 3.4;
      const z = 6.2 - rand() * 25;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      this.moteData.push({ x, y, z, phase: rand() * Math.PI * 2, speed: 0.1 + rand() * 0.2, amp: 0.15 + rand() * 0.3 });
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      map: createGlowTexture('rgba(255,225,180,0.95)', 'rgba(255,200,130,0)'),
      color: 0xffdcae,
      size: 0.032,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    this.dustMotes = new THREE.Points(geo, mat);
    this.dustMotes.frustumCulled = false;
    this.dustMotes.renderOrder = 3;
    this.scene.add(this.dustMotes);
  }

  /* ------------------------------------------------------------------ */
  /* Shooting / hit resolution                                           */
  /* ------------------------------------------------------------------ */

  /**
   * Raycast from the camera through the crosshair (with optional spread).
   * Returns a structured hit result for the weapon controller / HUD.
   */
  castShot(origin, direction) {
    this.raycaster.set(origin, direction);
    this.raycaster.far = 60;
    const hits = this.raycaster.intersectObjects(this.raycastTargets, false);
    if (!hits.length) return { hit: false };

    const hit = hits[0];
    const obj = hit.object;
    const normal = hit.face ? hit.face.normal.clone().transformDirection(obj.matrixWorld).normalize() : new THREE.Vector3(0, 1, 0);

    // Reactive steel
    if (obj.userData.target) {
      const target = obj.userData.target;
      if (target.down || target.downT > 0.12) {
        return { hit: true, kind: 'steel-down', point: hit.point, normal, object: obj };
      }
      const local = obj.worldToLocal(hit.point.clone());
      let bullseye = false;
      if (target.shape === 'circle') {
        bullseye = Math.hypot(local.x, local.y) < target.radius * 0.36;
      } else {
        bullseye = Math.abs(local.x) < target.width * 0.16 && Math.abs(local.y) < target.height * 0.16;
      }
      return {
        hit: true,
        kind: 'steel',
        target,
        bullseye,
        point: hit.point,
        normal,
        object: obj,
        basePoints: target.points,
      };
    }

    // Paper silhouette
    if (obj.userData.paper) {
      return {
        hit: true,
        kind: 'paper',
        paper: obj.userData.paper,
        point: hit.point,
        normal,
        object: obj,
        basePoints: obj.userData.paper.points,
      };
    }

    return { hit: true, kind: 'world', point: hit.point, normal, object: obj, distance: hit.distance };
  }

  registerSteelHit(target, bullseye) {
    target.down = true;
    target.downT = 0;
    target.respawn = 2.15;
    target.hitFlash = 1;
    target.wobble = 1;
    return {
      bullseye,
      points: target.points + (bullseye ? 50 : 0),
      label: target.label,
    };
  }

  /* ------------------------------------------------------------------ */
  /* Per-frame update                                                    */
  /* ------------------------------------------------------------------ */

  update(dt, time) {
    this.time = time;

    // Steel targets
    for (const t of this.targets) {
      if (t.move) {
        const mx = t.move.baseX + Math.sin(time * t.move.speed + t.move.phase) * t.move.amp;
        t.root.position.x = mx;
      }
      if (t.down) {
        t.downT = Math.min(1, t.downT + dt / 0.34);
        t.respawn -= dt;
        if (t.respawn <= 0) {
          t.down = false;
          t.wobble = 0.8;
        }
      } else if (t.downT > 0) {
        t.downT = Math.max(0, t.downT - dt / 0.46);
      }
      // easeOutBack-like snap for the knock-down
      const eased = t.downT <= 0 ? 0 : 1 - Math.pow(1 - t.downT, 3);
      const wob = t.downT > 0 && t.downT < 1 ? Math.sin(t.downT * Math.PI * 2) * 0.06 * (1 - t.downT) : 0;
      t.swing.rotation.x = eased * 1.46 + wob;
      t.swing.rotation.z = Math.sin(time * 3.2 + t.id.charCodeAt(0)) * 0.006 * (t.down ? 1 - t.downT : t.downT);
      if (t.hitFlash > 0) {
        t.hitFlash = Math.max(0, t.hitFlash - dt * 4.2);
      }
      t.faceMat.emissiveIntensity = 0.18 + t.hitFlash * 2.4;
      // Hide the face once folded up, so respawn reads cleanly
      const active = t.downT < 0.82;
      t.faceMesh.visible = active;
    }

    // Slow flicker on a couple of practicals for a lived-in feel
    if (this.rowLights.length) {
      for (let i = 0; i < this.rowLights.length; i++) {
        const l = this.rowLights[i];
        const base = 24;
        const f = 1 + Math.sin(time * (1.3 + i * 0.31) + i * 1.7) * 0.025 + Math.sin(time * 7.1 + i) * 0.008;
        l.intensity = base * f;
      }
    }

    // Dust motes drift
    if (this.dustMotes) {
      const pos = this.dustMotes.geometry.attributes.position;
      for (let i = 0; i < this.moteData.length; i++) {
        const m = this.moteData[i];
        pos.array[i * 3] = m.x + Math.sin(time * m.speed + m.phase) * m.amp;
        pos.array[i * 3 + 1] = m.y + Math.sin(time * m.speed * 0.7 + m.phase * 1.3) * 0.22;
        pos.array[i * 3 + 2] = m.z + Math.cos(time * m.speed * 0.6 + m.phase) * m.amp * 0.7;
      }
      pos.needsUpdate = true;
    }
  }
}
