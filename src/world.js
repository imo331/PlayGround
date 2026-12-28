import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import * as T from './textures.js';
import {
  ROAD_X, ROAD_Z, PIER_Z, PIER_START, PIER_END, COAST_X,
  LANDMARKS, districtAt, FREEWAY, DEALERSHIP,
} from './data.js';
import { mulberry32 } from './textures.js';
import { createTrafficCar } from './car.js';

const GROUND_Y = 0.13;
const DEG = Math.PI / 180;

// ------------------------------------------------------------ geometry helpers

function makeBoxGeo(w, h, d, tileW, tileH) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const nor = geo.attributes.normal;
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    const nx = Math.abs(nor.getX(i));
    const ny = Math.abs(nor.getY(i));
    let fw;
    let fh;
    if (ny > 0.5) {
      fw = w;
      fh = d;
    } else if (nx > 0.5) {
      fw = d;
      fh = h;
    } else {
      fw = w;
      fh = h;
    }
    uv.setXY(i, uv.getX(i) * (fw / tileW), uv.getY(i) * (fh / tileH));
  }
  geo.translate(0, h / 2, 0);
  return geo;
}

// Side profile (shape x = world z, shape y = world y) extruded across world X.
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
    curveSegments: 6,
  });
  geo.rotateY(-Math.PI / 2); // local x -> world z, local z -> world -x
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  geo.translate(-(bb.min.x + bb.max.x) / 2, 0, 0);
  return geo;
}

function cylinderFacadeMat(baseMat, radius, height) {
  const tileW = baseMat.userData.tileW || 13.6;
  const tileH = baseMat.userData.tileH || 14.4;
  const m = baseMat.clone();
  m.map = baseMat.map.clone();
  m.map.repeat.set((Math.PI * 2 * radius) / tileW, height / tileH);
  m.map.needsUpdate = true;
  m.emissiveMap = baseMat.emissiveMap.clone();
  m.emissiveMap.repeat.copy(m.map.repeat);
  m.emissiveMap.needsUpdate = true;
  return m;
}

function hillRaw(x, z) {
  const t = THREE.MathUtils.clamp((-z - 545) / 360, 0, 2.1);
  let h = 95 * Math.pow(t, 1.45);
  h += Math.sin(x * 0.0105 + 1.3) * 12 * t + Math.sin(x * 0.022 + z * 0.004) * 6 * t + Math.sin(x * 0.0042 + 0.4) * 17 * t;
  h += Math.sin(x * 0.032 + z * 0.021) * 3.2 * t;
  return h;
}

const OBS = { x: 55, z: -676, y: 29 };
function hillHeight(x, z) {
  let h = hillRaw(x, z);
  // flattened pad for Griffith Observatory
  const d = Math.hypot(x - OBS.x, (z - OBS.z) * 1.25);
  if (d < 46) {
    const k = THREE.MathUtils.smoothstep(d, 24, 46);
    h = THREE.MathUtils.lerp(OBS.y, h, k);
  }
  // flatten a little shelf under the Hollywood sign
  const ds = Math.hypot(x + 222, (z + 648) * 1.4);
  if (ds < 42) {
    const k = THREE.MathUtils.smoothstep(ds, 18, 42);
    const shelf = hillRaw(-222, -648) + 1.5;
    h = THREE.MathUtils.lerp(shelf, h, k);
  }
  return h;
}

// ------------------------------------------------------------ main builder

export function buildWorld(scene, renderer, quality = { shadow: 2048 }) {
  const rng = mulberry32(20260728);
  const colliders = [];
  const facadeMats = T.createFacadeLibrary();
  const storeMats = T.createStorefrontLibrary();
  const occluders = []; // reserved for future use

  const addCollider = (cx, cz, hx, hz) => {
    colliders.push({ minX: cx - hx, maxX: cx + hx, minZ: cz - hz, maxZ: cz + hz });
  };

  // ------------------------------------------------------------ sky & lighting
  const sky = new Sky();
  sky.scale.setScalar(450000);
  const skyU = sky.material.uniforms;
  skyU.rayleigh.value = 2.2;
  skyU.mieCoefficient.value = 0.012;
  skyU.mieDirectionalG.value = 0.86;
  const sunDir = new THREE.Vector3().setFromSphericalCoords(1, (90 - 6) * DEG, -74 * DEG);
  skyU.sunPosition.value.copy(sunDir);

  const skyScene = new THREE.Scene();
  const envSky = new Sky();
  envSky.scale.setScalar(450000);
  envSky.material.uniforms.rayleigh.value = skyU.rayleigh.value;
  envSky.material.uniforms.mieCoefficient.value = skyU.mieCoefficient.value;
  envSky.material.uniforms.mieDirectionalG.value = skyU.mieDirectionalG.value;
  envSky.material.uniforms.sunPosition.value.copy(sunDir);
  skyScene.add(envSky);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(skyScene);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.9;
  pmrem.dispose();

  scene.fog = new THREE.FogExp2(0xe7b386, 0.00062);
  scene.add(sky);

  const hemi = new THREE.HemisphereLight(0xa9c3ea, 0xc58a5d, 0.72);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xffc07a, 3.35);
  sun.castShadow = true;
  sun.shadow.mapSize.set(quality.shadow || 2048, quality.shadow || 2048);
  sun.shadow.camera.left = -105;
  sun.shadow.camera.right = 105;
  sun.shadow.camera.top = 105;
  sun.shadow.camera.bottom = -105;
  sun.shadow.camera.near = 20;
  sun.shadow.camera.far = 460;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.06;
  scene.add(sun);
  scene.add(sun.target);

  const fillLight = new THREE.DirectionalLight(0x8fa9d8, 0.55);
  fillLight.position.set(80, 120, -160);
  scene.add(fillLight);

  // soft sunset clouds
  const cloudMats = [];
  for (let i = 0; i < 12; i++) {
    const tex = T.cloudTexture(i + 1);
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0.42 + rng() * 0.2, depthWrite: false, fog: false });
    const s = new THREE.Sprite(mat);
    const ang = -140 * DEG + (rng() - 0.5) * 125 * DEG;
    const dist = 1300 + rng() * 900;
    s.position.set(Math.sin(ang) * dist - 100, 250 + rng() * 280, -Math.cos(ang) * dist * 0.75 - 200);
    s.scale.set(520 + rng() * 420, 140 + rng() * 90, 1);
    scene.add(s);
    cloudMats.push(s);
  }

  // ------------------------------------------------------------ base ground
  const asphaltTex = T.asphaltTexture();
  asphaltTex.repeat.set(60, 46);

  // beach sand strip
  const sandTex = T.sandTexture();
  sandTex.repeat.set(4, 36);
  const beach = new THREE.Mesh(
    new THREE.PlaneGeometry(122, 1500),
    new THREE.MeshStandardMaterial({ map: sandTex, roughness: 1, metalness: 0, color: 0xffffff }),
  );
  beach.rotation.x = -Math.PI / 2;
  beach.position.set(-499, 0.012, 0);
  beach.receiveShadow = true;
  scene.add(beach);
  // wet sand band at the waterline
  const wetSand = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 1500),
    new THREE.MeshStandardMaterial({ color: 0x8f7659, roughness: 0.55, metalness: 0.05, envMapIntensity: 0.5 }),
  );
  wetSand.rotation.x = -Math.PI / 2;
  wetSand.position.set(-555, 0.02, 0);
  scene.add(wetSand);

  // city base ground (east of the beach, extending out to the freeway ring)
  const groundTex = T.asphaltTexture();
  groundTex.repeat.set(64, 66);
  const baseGround = new THREE.Mesh(
    new THREE.PlaneGeometry(1320, 1350),
    new THREE.MeshStandardMaterial({ map: groundTex, roughness: 0.97, metalness: 0.02, color: 0x8a8580 }),
  );
  baseGround.rotation.x = -Math.PI / 2;
  baseGround.position.set(195, -0.03, 40);
  baseGround.receiveShadow = true;
  scene.add(baseGround);
  // dry scrub ground beyond the freeway edge so the horizon never shows a hard seam
  const outerGround = new THREE.Mesh(
    new THREE.PlaneGeometry(1500, 2600),
    new THREE.MeshStandardMaterial({ color: 0x776f62, roughness: 1 }),
  );
  outerGround.rotation.x = -Math.PI / 2;
  outerGround.position.set(700, -0.09, 100);
  outerGround.receiveShadow = true;
  scene.add(outerGround);

  // ------------------------------------------------------------ ocean shader
  const oceanGeo = new THREE.PlaneGeometry(1500, 1900, 110, 90);
  oceanGeo.rotateX(-Math.PI / 2);
  const oceanMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: sunDir.clone() },
      uSunColor: { value: new THREE.Color(0xffc27a) },
      uDeep: { value: new THREE.Color(0x12384b) },
      uShallow: { value: new THREE.Color(0x2e7a8c) },
      uHorizon: { value: new THREE.Color(0xf5b27d) },
      uZenith: { value: new THREE.Color(0x5a7fb5) },
      uFogColor: { value: new THREE.Color(0xe7b386) },
      uFogDensity: { value: 0.00062 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vWorld;
      void main() {
        vec3 p = position;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        float w = sin(wp.x * 0.055 + uTime * 0.65) * 0.24
                + sin(wp.z * 0.09 - uTime * 0.95) * 0.16
                + sin((wp.x + wp.z) * 0.031 + uTime * 0.4) * 0.28;
        wp.y += w;
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uDeep;
      uniform vec3 uShallow;
      uniform vec3 uHorizon;
      uniform vec3 uZenith;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      varying vec3 vWorld;
      void main() {
        vec2 p = vWorld.xz;
        float t = uTime;
        float nx = cos(p.x * 0.055 + t * 0.65) * 0.34 + cos((p.x + p.y) * 0.031 + t * 0.4) * 0.22 + cos(p.x * 0.21 + p.y * 0.07 + t * 1.7) * 0.08;
        float nz = cos(p.y * 0.09 - t * 0.95) * 0.38 + cos((p.x + p.y) * 0.031 + t * 0.4) * 0.22 + cos(p.y * 0.24 - p.x * 0.04 - t * 1.5) * 0.09;
        vec3 n = normalize(vec3(nx, 1.0, nz));
        vec3 V = normalize(cameraPosition - vWorld);
        float fres = pow(1.0 - max(dot(n, V), 0.0), 4.5);
        vec3 R = reflect(-V, n);
        vec3 skyCol = mix(uHorizon, uZenith, smoothstep(-0.05, 0.55, R.y));
        skyCol = mix(skyCol, vec3(1.0, 0.72, 0.48), pow(max(dot(R, uSunDir), 0.0), 8.0) * 0.7);
        vec3 col = mix(uDeep, uShallow, clamp(1.0 - fres, 0.0, 1.0) * 0.5);
        col = mix(col, skyCol, clamp(fres * 1.08, 0.0, 0.94));
        vec3 H = normalize(uSunDir + V);
        float nh = max(dot(n, H), 0.0);
        float spec = pow(nh, 260.0) * 4.2 + pow(nh, 36.0) * 0.45;
        col += uSunColor * spec;
        // rolling foam lines near the shore
        float shore = smoothstep(-640.0, -562.0, vWorld.x);
        float band = sin(vWorld.x * 0.42 + t * 1.3 + sin(vWorld.z * 0.07) * 2.2);
        float foam = pow(clamp(band * 0.5 + 0.5, 0.0, 1.0), 7.0) * shore * (0.55 + 0.45 * sin(vWorld.z * 0.21 + t * 0.7));
        col = mix(col, vec3(1.0, 0.93, 0.84), clamp(foam, 0.0, 0.8));
        float dist = length(cameraPosition - vWorld);
        float fogF = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
        col = mix(col, uFogColor, clamp(fogF, 0.0, 0.92));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const ocean = new THREE.Mesh(oceanGeo, oceanMat);
  ocean.position.set(-1310, -0.34, 0);
  scene.add(ocean);

  // ------------------------------------------------------------ roads
  const roadTex = T.roadTexture();
  const roadMat = new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.93, metalness: 0.04, envMapIntensity: 0.35 });
  const roadGeometry = (width, length) => {
    const g = new THREE.PlaneGeometry(width, length);
    g.rotateX(-Math.PI / 2);
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * (length / 18));
    return g;
  };
  const nsRoadGeo = roadGeometry(18, 1110);
  for (const x of ROAD_X) {
    const m = new THREE.Mesh(nsRoadGeo, roadMat);
    m.position.set(x, 0.03, 0);
    m.receiveShadow = true;
    scene.add(m);
  }
  const ewLen = 1066;
  const ewRoadGeo = roadGeometry(18, ewLen);
  ewRoadGeo.rotateY(Math.PI / 2);
  for (const z of ROAD_Z) {
    const m = new THREE.Mesh(ewRoadGeo, roadMat);
    m.position.set(84, 0.032, z);
    m.receiveShadow = true;
    scene.add(m);
  }
  // north-south connectors from the southern city streets to the freeway
  const nsConnectorGeo = roadGeometry(18, 68);
  for (const x of ROAD_X) {
    const m = new THREE.Mesh(nsConnectorGeo, roadMat);
    m.position.set(x, 0.031, 550);
    m.receiveShadow = true;
    scene.add(m);
  }

  const interTex = T.intersectionTexture();
  const interMat = new THREE.MeshStandardMaterial({ map: interTex, roughness: 0.93, metalness: 0.04, envMapIntensity: 0.35 });
  const interGeo = new THREE.PlaneGeometry(18, 18);
  interGeo.rotateX(-Math.PI / 2);
  const intersections = new THREE.InstancedMesh(interGeo, interMat, ROAD_X.length * ROAD_Z.length);
  intersections.receiveShadow = true;
  let ii = 0;
  const dummy = new THREE.Object3D();
  for (const x of ROAD_X) {
    for (const z of ROAD_Z) {
      dummy.position.set(x, 0.052, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      intersections.setMatrixAt(ii++, dummy.matrix);
    }
  }
  intersections.instanceMatrix.needsUpdate = true;
  scene.add(intersections);

  // ------------------------------------------------------------ freeway ring (I-110 / I-10 style)
  {
    const fwTex = T.freewayTexture();
    const fwMat = new THREE.MeshStandardMaterial({ map: fwTex, roughness: 0.9, metalness: 0.06, envMapIntensity: 0.4 });
    const stripGeo = (width, length) => {
      const g = new THREE.PlaneGeometry(width, length);
      g.rotateX(-Math.PI / 2);
      const uv = g.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * (length / width));
      return g;
    };
    const nsLen = FREEWAY.maxZ - FREEWAY.minZ;
    const nsGeo = stripGeo(FREEWAY.half * 2, nsLen);
    const nsMesh = new THREE.Mesh(nsGeo, fwMat);
    nsMesh.position.set(FREEWAY.nsX, 0.042, (FREEWAY.maxZ + FREEWAY.minZ) / 2);
    nsMesh.receiveShadow = true;
    scene.add(nsMesh);

    const ewLenFw = FREEWAY.maxX - FREEWAY.minX;
    const ewGeo = stripGeo(FREEWAY.half * 2, ewLenFw);
    ewGeo.rotateY(Math.PI / 2);
    const ewMesh = new THREE.Mesh(ewGeo, fwMat);
    ewMesh.position.set((FREEWAY.maxX + FREEWAY.minX) / 2, 0.044, FREEWAY.ewZ);
    ewMesh.receiveShadow = true;
    scene.add(ewMesh);

    // interchange deck (hides the seam where both freeways cross)
    const deckGeo = new THREE.PlaneGeometry(FREEWAY.half * 2 + 1, FREEWAY.half * 2 + 1);
    deckGeo.rotateX(-Math.PI / 2);
    const deck = new THREE.Mesh(deckGeo, roadMat);
    deck.position.set(FREEWAY.nsX, 0.046, FREEWAY.ewZ);
    deck.receiveShadow = true;
    scene.add(deck);

    // cloverleaf loop ramps
    const rampMat = new THREE.MeshStandardMaterial({ color: 0x3a3c40, roughness: 0.92, metalness: 0.04 });
    const rampTex = T.asphaltTexture();
    rampTex.repeat.set(4, 4);
    const rampMatTex = new THREE.MeshStandardMaterial({ map: rampTex, color: 0x9a9692, roughness: 0.92 });
    const addLoop = (cx, cz, r, thetaStart, thetaLength) => {
      const geo = new THREE.RingGeometry(r - 3.6, r + 3.6, 26, 1, thetaStart, thetaLength);
      geo.rotateX(-Math.PI / 2);
      const m = new THREE.Mesh(geo, rampMatTex);
      m.position.set(cx, 0.041, cz);
      m.receiveShadow = true;
      scene.add(m);
    };
    const R1 = 30;
    const R2 = 24;
    addLoop(FREEWAY.nsX - R1, FREEWAY.ewZ - R1, R1, -Math.PI / 2, Math.PI / 2); // NW loop
    addLoop(FREEWAY.nsX + FREEWAY.half + R1, FREEWAY.ewZ - R1, R1, Math.PI, Math.PI / 2); // NE loop
    addLoop(FREEWAY.nsX - R2, FREEWAY.ewZ + FREEWAY.half + R2, R2, 0, Math.PI / 2); // SW loop
    addLoop(FREEWAY.nsX + FREEWAY.half + R2, FREEWAY.ewZ + FREEWAY.half + R2, R2, -Math.PI / 2, Math.PI / 2); // SE loop

    // concrete jersey barriers along the outside edges (with gaps at street connectors)
    const barriers = [];
    const addBarrierRun = (x1, z1, x2, z2) => {
      if (Math.abs(x2 - x1) < 0.5 && Math.abs(z2 - z1) < 0.5) return;
      barriers.push({ x: (x1 + x2) / 2, z: (z1 + z2) / 2, len: Math.hypot(x2 - x1, z2 - z1), alongX: Math.abs(x2 - x1) > Math.abs(z2 - z1) });
    };
    // west edge of the N-S freeway (gaps at every east-west city street)
    let prev = FREEWAY.minZ + 2;
    for (const rz of ROAD_Z) {
      const gap = 10.6;
      addBarrierRun(FREEWAY.nsX - FREEWAY.half - 0.4, prev, FREEWAY.nsX - FREEWAY.half - 0.4, rz - gap);
      prev = rz + gap;
    }
    addBarrierRun(FREEWAY.nsX - FREEWAY.half - 0.4, prev, FREEWAY.nsX - FREEWAY.half - 0.4, FREEWAY.ewZ - FREEWAY.half - 0.5);
    // east edge of the N-S freeway
    addBarrierRun(FREEWAY.nsX + FREEWAY.half + 0.4, FREEWAY.minZ + 2, FREEWAY.nsX + FREEWAY.half + 0.4, FREEWAY.maxZ - 2);
    // north edge of the E-W freeway (gaps at every north-south city street connector)
    prev = FREEWAY.minX + 2;
    for (const rx of ROAD_X) {
      const gap = 10.6;
      addBarrierRun(prev, FREEWAY.ewZ - FREEWAY.half - 0.4, rx - gap, FREEWAY.ewZ - FREEWAY.half - 0.4);
      prev = rx + gap;
    }
    addBarrierRun(prev, FREEWAY.ewZ - FREEWAY.half - 0.4, FREEWAY.maxX - 2, FREEWAY.ewZ - FREEWAY.half - 0.4);
    // south edge of the E-W freeway + end caps
    addBarrierRun(FREEWAY.minX + 2, FREEWAY.ewZ + FREEWAY.half + 0.4, FREEWAY.maxX - 2, FREEWAY.ewZ + FREEWAY.half + 0.4);
    addBarrierRun(FREEWAY.minX - 0.4, FREEWAY.ewZ - FREEWAY.half, FREEWAY.minX - 0.4, FREEWAY.ewZ + FREEWAY.half);
    addBarrierRun(FREEWAY.nsX - FREEWAY.half, FREEWAY.minZ + 1, FREEWAY.nsX + FREEWAY.half, FREEWAY.minZ + 1);
    // barriers inside the four interchange corners
    addBarrierRun(FREEWAY.nsX - FREEWAY.half - 0.4, FREEWAY.ewZ + FREEWAY.half + 0.5, FREEWAY.nsX - FREEWAY.half - 0.4, FREEWAY.maxZ - 2);
    addBarrierRun(FREEWAY.nsX + FREEWAY.half + 0.4, FREEWAY.ewZ + FREEWAY.half + 0.5, FREEWAY.nsX + FREEWAY.half + 0.4, FREEWAY.maxZ - 2);
    addBarrierRun(FREEWAY.nsX + FREEWAY.half + 0.5, FREEWAY.ewZ - FREEWAY.half - 0.4, FREEWAY.maxX - 2, FREEWAY.ewZ - FREEWAY.half - 0.4);
    addBarrierRun(FREEWAY.nsX + FREEWAY.half + 0.5, FREEWAY.ewZ + FREEWAY.half + 0.4, FREEWAY.maxX - 2, FREEWAY.ewZ + FREEWAY.half + 0.4);

    const barrierGeo = new THREE.BoxGeometry(1, 1, 1);
    const barrierMat = new THREE.MeshStandardMaterial({ color: 0xa9a59c, roughness: 0.92 });
    const barrierMesh = new THREE.InstancedMesh(barrierGeo, barrierMat, barriers.length);
    barrierMesh.castShadow = true;
    barrierMesh.receiveShadow = true;
    barriers.forEach((b, i) => {
      dummy.position.set(b.x, 0.5, b.z);
      dummy.rotation.set(0, b.alongX ? 0 : Math.PI / 2, 0);
      dummy.scale.set(b.len, 1.0, 0.55);
      dummy.updateMatrix();
      barrierMesh.setMatrixAt(i, dummy.matrix);
    });
    barrierMesh.instanceMatrix.needsUpdate = true;
    scene.add(barrierMesh);
    // solid concrete barriers so the freeway edges feel real
    for (const b of barriers) {
      if (b.alongX) addCollider(b.x, b.z, b.len / 2, 0.3);
      else addCollider(b.x, b.z, 0.3, b.len / 2);
    }

    // overhead green freeway guide signs
    const addGantry = (x, z, axis, text, sub, width = 26) => {
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      const postH = 8.4;
      const span = FREEWAY.half * 2 + 3;
      const postMat = new THREE.MeshStandardMaterial({ color: 0x7c8086, roughness: 0.5, metalness: 0.6 });
      const signMat = new THREE.MeshBasicMaterial({
        map: T.signTexture({ text, sub, subColor: '#f2f4ee', w: 1024, h: 320, bg: '#0f6b3f', color: '#ffffff', border: '#f3f5ef', font: '900 128px "Arial Narrow", Impact, sans-serif' }),
        toneMapped: true,
      });
      const boardMat = new THREE.MeshStandardMaterial({ color: 0x1c1f22, roughness: 0.6, metalness: 0.4 });
      if (axis === 'z') {
        for (const sx of [-1, 1]) {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, postH, 10), postMat);
          post.position.set(sx * span / 2, postH / 2, 0);
          g.add(post);
        }
        const truss = new THREE.Mesh(new THREE.BoxGeometry(span + 1, 0.42, 0.5), postMat);
        truss.position.set(0, postH - 0.4, 0);
        g.add(truss);
        const board = new THREE.Mesh(new THREE.BoxGeometry(width + 0.5, width * 0.31 + 0.5, 0.22), boardMat);
        board.position.set(0, postH - 2.4, 0);
        g.add(board);
        for (const s of [1, -1]) {
          const face = new THREE.Mesh(new THREE.PlaneGeometry(width, width * 0.31), signMat);
          face.position.set(0, postH - 2.4, s * 0.13);
          if (s < 0) face.rotation.y = Math.PI;
          g.add(face);
        }
      } else {
        for (const sz of [-1, 1]) {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, postH, 10), postMat);
          post.position.set(0, postH / 2, sz * span / 2);
          g.add(post);
        }
        const truss = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.42, span + 1), postMat);
        truss.position.set(0, postH - 0.4, 0);
        g.add(truss);
        const board = new THREE.Mesh(new THREE.BoxGeometry(0.22, width * 0.31 + 0.5, width + 0.5), boardMat);
        board.position.set(0, postH - 2.4, 0);
        g.add(board);
        for (const s of [1, -1]) {
          const face = new THREE.Mesh(new THREE.PlaneGeometry(width, width * 0.31), signMat);
          face.position.set(s * 0.13, postH - 2.4, 0);
          face.rotation.y = s * Math.PI / 2;
          g.add(face);
        }
      }
      scene.add(g);
    };
    addGantry(FREEWAY.nsX, -220, 'z', 'I-110  HARBOR FWY', 'DOWNTOWN LA  ·  SOUTH BAY', 24);
    addGantry(FREEWAY.nsX, 260, 'z', 'I-110  NORTH', 'DOWNTOWN  ·  HOLLYWOOD', 23);
    addGantry(250, FREEWAY.ewZ, 'x', 'I-10  SANTA MONICA FWY', 'SANTA MONICA  ←  →  DOWNTOWN LA', 25);
    addGantry(-90, FREEWAY.ewZ, 'x', 'I-10  WEST', 'SANTA MONICA  ·  VENICE', 22);
    addGantry(FREEWAY.nsX + FREEWAY.half + 41, 594 - FREEWAY.half - 34, 'x', 'EXIT 14  ·  LA LIVE', 'CITY CENTER', 20);
    void rampMat;
  }

  // ------------------------------------------------------------ sidewalk blocks
  const sidewalkTex = T.sidewalkTexture();
  const sidewalkMat = new THREE.MeshStandardMaterial({ map: sidewalkTex, roughness: 0.9, metalness: 0.02, envMapIntensity: 0.3, color: 0xffffff });
  const blockGeo = makeBoxGeo(92, 0.26, 92, 4, 4);
  blockGeo.translate(0, -0.13, 0); // top surface at local y=0
  const lotGeo = new THREE.PlaneGeometry(82, 82);
  lotGeo.rotateX(-Math.PI / 2);

  const grassTex = T.grassTexture();
  grassTex.repeat.set(7, 7);
  const grassMat = new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.98, color: 0xffffff });
  const lotConcreteMat = new THREE.MeshStandardMaterial({ color: 0x7d7973, roughness: 0.95 });
  const lotAsphaltMat = new THREE.MeshStandardMaterial({ color: 0x3c3c40, roughness: 0.92 });

  const blockCenters = [];
  for (let ix = 0; ix < ROAD_X.length - 1; ix++) {
    for (let jz = 0; jz < ROAD_Z.length - 1; jz++) {
      const cx = (ROAD_X[ix] + ROAD_X[ix + 1]) / 2;
      const cz = (ROAD_Z[jz] + ROAD_Z[jz + 1]) / 2;
      blockCenters.push({ ix, jz, cx, cz });
    }
  }
  for (const b of blockCenters) {
    const slab = new THREE.Mesh(blockGeo, sidewalkMat);
    slab.position.set(b.cx, GROUND_Y, b.cz);
    slab.receiveShadow = true;
    scene.add(slab);
    const district = districtAt(b.cx, b.cz).id;
    const parkBlock = (b.ix + b.jz * 3) % 11 === 4 && district !== 'downtown';
    const lotMat = parkBlock || district === 'beverly-hills' || district === 'hollywood' || district === 'inglewood'
      ? grassMat
      : district === 'arts' || district === 'downtown' || district === 'culver'
        ? lotConcreteMat
        : lotAsphaltMat;
    const lot = new THREE.Mesh(lotGeo, lotMat);
    lot.position.set(b.cx, GROUND_Y + 0.006, b.cz);
    lot.receiveShadow = true;
    scene.add(lot);
    b.district = district;
    b.park = parkBlock && b.ix >= 1 && b.ix <= 7 && b.jz >= 1 && b.jz <= 7;
  }

  // ------------------------------------------------------------ buildings
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x3b3a3a, roughness: 0.9, metalness: 0.1 });
  const roofMatLight = new THREE.MeshStandardMaterial({ color: 0x8e8b85, roughness: 0.85, metalness: 0.15 });
  const roofDetailMat = new THREE.MeshStandardMaterial({ color: 0x6d6f71, roughness: 0.7, metalness: 0.35 });
  const metalDark = new THREE.MeshStandardMaterial({ color: 0x24282d, roughness: 0.45, metalness: 0.7 });
  const whitePaint = new THREE.MeshStandardMaterial({ color: 0xe9e4d8, roughness: 0.65, metalness: 0.05 });
  const billboardTextures = [0, 1, 2, 3, 4].map((k) => T.billboardTexture(k));
  let billboardCount = 0;

  const pickStyle = (district, rng2) => {
    const tables = {
      downtown: [['glass', 3], ['glassTeal', 3], ['glassDark', 2], ['modern', 2], ['concrete', 2], ['deco', 1]],
      hollywood: [['deco', 4], ['stuccoCream', 3], ['concrete', 2], ['brick', 2], ['stuccoPink', 2], ['modern', 1]],
      'beverly-hills': [['stuccoCream', 3], ['stuccoPink', 3], ['deco', 2], ['modern', 2], ['concrete', 1], ['stuccoMint', 1]],
      'santa-monica': [['stuccoBlue', 3], ['stuccoCream', 3], ['stuccoPink', 2], ['modern', 2], ['brick', 1], ['glassTeal', 1]],
      venice: [['stuccoMint', 3], ['stuccoPink', 3], ['stuccoBlue', 2], ['brick', 2], ['stuccoCream', 1]],
      koreatown: [['concrete', 3], ['modern', 3], ['deco', 2], ['glassTeal', 2], ['glass', 1], ['brick', 1]],
      arts: [['brick', 5], ['concrete', 2], ['modern', 2], ['glassDark', 1]],
      culver: [['modern', 3], ['glassTeal', 2], ['concrete', 2], ['stuccoCream', 2], ['brick', 1]],
      inglewood: [['stuccoCream', 3], ['concrete', 2], ['modern', 2], ['brick', 2], ['stuccoMint', 1]],
      la: [['stuccoCream', 2], ['concrete', 2]],
    };
    const table = tables[district] || tables.la;
    const total = table.reduce((s, [, w]) => s + w, 0);
    let r = rng2() * total;
    for (const [key, w] of table) {
      r -= w;
      if (r <= 0) return key;
    }
    return table[0][0];
  };

  const storefrontFor = (style, district, rng2) => {
    if (style.startsWith('glass')) return 'lobby';
    if (style === 'modern') return rng2() < 0.5 ? 'lobby' : district === 'santa-monica' || district === 'venice' ? 'beach' : 'retail';
    if (style === 'brick') return 'brick';
    if (style === 'deco') return rng2() < 0.55 ? 'luxury' : rng2() < 0.5 ? 'hotel' : 'retail';
    if (style === 'concrete') return rng2() < 0.4 ? 'lobby' : 'retail';
    if (style === 'stuccoPink' || style === 'stuccoBlue') return district === 'beverly-hills' || district === 'hollywood' ? 'hotel' : rng2() < 0.5 ? 'hotel' : 'beach';
    if (style === 'stuccoMint') return rng2() < 0.6 ? 'beach' : 'retail';
    return rng2() < 0.5 ? 'retail' : 'hotel';
  };

  const floorCountFor = (district, style, rng2) => {
    const r = rng2();
    if (district === 'downtown') {
      if (style.startsWith('glass')) return 14 + Math.floor(r * 26);
      if (style === 'modern') return 10 + Math.floor(r * 16);
      return 8 + Math.floor(r * 12);
    }
    if (district === 'koreatown') {
      if (style.startsWith('glass')) return 8 + Math.floor(r * 10);
      return 4 + Math.floor(r * 8);
    }
    if (district === 'hollywood') return 2 + Math.floor(r * (style === 'deco' ? 9 : 6));
    if (district === 'beverly-hills') return 2 + Math.floor(r * 5);
    if (district === 'santa-monica') return 2 + Math.floor(r * 6);
    if (district === 'venice') return 1 + Math.floor(r * 4);
    if (district === 'arts') return 1 + Math.floor(r * 4);
    if (district === 'culver') return 2 + Math.floor(r * 6);
    return 1 + Math.floor(r * 5);
  };

  const addBillboardToGroup = (group, info, kind, rotY = 0) => {
    const { w, d, topY } = info;
    const bw = Math.min(w * 0.82, 21);
    const bh = bw * 0.48;
    const bb = new THREE.Group();
    bb.position.set(0, topY + 1.6 + bh / 2, 0);
    bb.rotation.y = rotY;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.7, bh + 0.7, 0.34), metalDark);
    bb.add(frame);
    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(bw, bh),
      new THREE.MeshBasicMaterial({ map: billboardTextures[kind % billboardTextures.length], toneMapped: true }),
    );
    face.position.z = 0.18;
    bb.add(face);
    for (const sx of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.26, 2.4, 0.26), metalDark);
      leg.position.set(sx * bw * 0.3, -bh / 2 - 1.0, -0.1);
      bb.add(leg);
    }
    // soft back glow edge on the reverse
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(bw * 0.7, 0.16, 0.2), new THREE.MeshBasicMaterial({ color: 0xffd9a0 }));
    lamp.position.set(0, -bh / 2 - 0.4, 0.3);
    bb.add(lamp);
    group.add(bb);
  };

  const createBuilding = ({ cx, cz, w, d, floors, style, storefront, withRoof = true, baseH = 4.2 }) => {
    const group = new THREE.Group();
    group.position.set(cx, 0, cz);
    const fm = facadeMats[style] || facadeMats.concrete;
    const sm = storeMats[storefront] || storeMats.retail;
    const baseMesh = new THREE.Mesh(makeBoxGeo(w, baseH, d, sm.userData.tileW, sm.userData.tileH), sm);
    baseMesh.position.y = GROUND_Y;
    baseMesh.castShadow = true;
    baseMesh.receiveShadow = true;
    group.add(baseMesh);
    const upperH = floors * 3.6;
    const upper = new THREE.Mesh(makeBoxGeo(w, upperH, d, fm.userData.tileW, fm.userData.tileH), fm);
    upper.position.y = GROUND_Y + baseH;
    upper.castShadow = true;
    upper.receiveShadow = true;
    group.add(upper);
    const topY = GROUND_Y + baseH + upperH;
    if (withRoof) {
      const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 0.34, d + 0.5), style.startsWith('glass') || style === 'modern' ? roofMatLight : roofMat);
      roof.position.y = topY + 0.17;
      roof.castShadow = true;
      roof.receiveShadow = true;
      group.add(roof);
      // rooftop mechanical clutter
      if (floors <= 10 && w > 14 && d > 14) {
        const n = 1 + Math.floor(rng() * 3);
        for (let k = 0; k < n; k++) {
          const bw = 2 + rng() * 3.5;
          const bh = 0.9 + rng() * 1.8;
          const bd = 2 + rng() * 3;
          const box = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), roofDetailMat);
          box.position.set((rng() - 0.5) * (w - bw - 4), topY + 0.34 + bh / 2, (rng() - 0.5) * (d - bd - 4));
          box.castShadow = true;
          group.add(box);
        }
      }
    }
    scene.add(group);
    return { group, topY: topY + 0.34, w, d, floors, style };
  };

  const murals = [T.veniceMuralTexture(), T.billboardTexture(4)];

  // hero block keys
  const HERO = {
    '0,4': 'dealer',
    '4,1': 'capitol',
    '8,1': 'usbank',
    '7,2': 'wilshire',
    '6,2': 'aon',
    '8,4': 'arena',
    '4,8': 'sofi',
  };

  // ------------------------------------------------------------ block generation
  for (const b of blockCenters) {
    const key = `${b.ix},${b.jz}`;
    const hero = HERO[key];
    const district = b.district;
    const isRodeo = (b.ix === 3 || b.ix === 4) && b.jz >= 1 && b.jz <= 4;
    const isHollywoodBlvd = b.jz === 0 && b.ix >= 1 && b.ix <= 4;
    const isCoast = b.ix === 0;
    const blkRng = mulberry32(9000 + b.ix * 131 + b.jz * 37);

    if (hero) {
      buildHeroBlock(hero, b, blkRng);
      continue;
    }
    if (b.park) {
      // small neighbourhood park: trees, a lawn and a path
      continue;
    }

    // decide parcel layout within the 82 x 82 lot
    let layout = '1';
    const r = blkRng();
    if (isRodeo) layout = '2z';
    else if (district === 'downtown') layout = r < 0.45 ? '1' : r < 0.8 ? '2x' : '2z';
    else if (district === 'hollywood' || district === 'koreatown' || district === 'beverly-hills') layout = r < 0.22 ? '1' : r < 0.52 ? '2x' : r < 0.82 ? '2z' : '4';
    else layout = r < 0.2 ? '1' : r < 0.48 ? '2x' : r < 0.76 ? '2z' : '4';

    const gap = 3.2;
    let parcels = [];
    const A = 41;
    if (layout === '1') parcels = [[-A, A, -A, A]];
    else if (layout === '2x') {
      parcels = [[-A, -gap / 2, -A, A], [gap / 2, A, -A, A]];
    } else if (layout === '2z') {
      parcels = [[-A, A, -A, -gap / 2], [-A, A, gap / 2, A]];
    } else {
      parcels = [
        [-A, -gap / 2, -A, -gap / 2],
        [gap / 2, A, -A, -gap / 2],
        [-A, -gap / 2, gap / 2, A],
        [gap / 2, A, gap / 2, A],
      ];
    }
    if (parcels.length > 1 && blkRng() < 0.35) {
      // occasionally merge parcels for a bigger floorplate
      if (layout === '4') parcels = [[-A, -gap / 2, -A, A], [gap / 2, A, -A, gap / 2], [gap / 2, A, gap / 2, A]];
    }

    const buildings = [];
    for (const [x0, x1, z0, z1] of parcels) {
      const inset = 0.8 + blkRng() * 2.2;
      const pw = x1 - x0 - inset * 2;
      const pd = z1 - z0 - inset * 2;
      if (pw < 8 || pd < 8) continue;
      // keep buildings slightly clear of the park/plaza ambience on Rodeo
      let style;
      if (isRodeo) style = ['deco', 'stuccoCream', 'deco', 'modern', 'stuccoPink'][Math.floor(blkRng() * 5)];
      else style = pickStyle(district, blkRng);
      let floors = floorCountFor(district, style, blkRng);
      if (isRodeo) floors = 2 + Math.floor(blkRng() * 3);
      if (isHollywoodBlvd) floors = 2 + Math.floor(blkRng() * 5);
      let storefront = isRodeo ? 'luxury' : storefrontFor(style, district, blkRng);
      if (isCoast && blkRng() < 0.65) storefront = blkRng() < 0.6 ? 'beach' : 'hotel';
      if (isHollywoodBlvd && blkRng() < 0.45) storefront = 'luxury';
      const bcx = b.cx + (x0 + x1) / 2;
      const bcz = b.cz + (z0 + z1) / 2;
      // slim towers for skyscrapers
      const info = createBuilding({ cx: bcx, cz: bcz, w: pw, d: pd, floors, style, storefront });
      addCollider(bcx, bcz, pw / 2, pd / 2);
      buildings.push(info);

      // rooftop billboards
      if (billboardCount < 9 && floors <= 7 && pw > 15 && pd > 12 && blkRng() < 0.2 && !isRodeo) {
        const kind = billboardCount % 5;
        const rotY = blkRng() < 0.5 ? 0 : Math.PI / 2;
        addBillboardToGroup(info.group, info, kind, rotY);
        billboardCount++;
      }
    }

    // street-level mural walls along the lot edge in Venice / Arts District
    if ((district === 'venice' || district === 'arts') && blkRng() < 0.55 && buildings.length > 0) {
      const tex = murals[district === 'venice' ? 0 : 1];
      const mw = 16 + blkRng() * 6;
      const mh = 6.2;
      const side = blkRng() < 0.5 ? 1 : -1;
      const wall = new THREE.Mesh(
        new THREE.BoxGeometry(mw, mh, 0.5),
        [metalDark, metalDark, metalDark, metalDark, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 })],
      );
      const useZFace = blkRng() < 0.5;
      if (useZFace) {
        wall.position.set(b.cx + (blkRng() - 0.5) * 24, GROUND_Y + mh / 2, b.cz + side * 38.5);
        addCollider(wall.position.x, wall.position.z, mw / 2, 0.35);
      } else {
        wall.rotation.y = Math.PI / 2;
        wall.position.set(b.cx + side * 38.5, GROUND_Y + mh / 2, b.cz + (blkRng() - 0.5) * 24);
        addCollider(wall.position.x, wall.position.z, 0.35, mw / 2);
      }
      wall.castShadow = true;
      wall.receiveShadow = true;
      scene.add(wall);
    }
  }

  // ------------------------------------------------------------ hero buildings
  function buildHeroBlock(hero, b, brng) {
    const { cx, cz } = b;
    if (hero === 'capitol') {
      const base = createBuilding({ cx, cz, w: 30, d: 24, floors: 2, style: 'deco', storefront: 'luxury' });
      addCollider(cx, cz, 15, 12);
      const towerMat = cylinderFacadeMat(facadeMats.deco, 6.4, 52);
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(6.0, 6.7, 52, 24, 1, false), towerMat);
      tower.position.set(cx, 11.9 + 26, cz);
      tower.castShadow = true;
      tower.receiveShadow = true;
      scene.add(tower);
      const capMat = new THREE.MeshStandardMaterial({ color: 0xe6d7b8, roughness: 0.6, metalness: 0.15 });
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(7.1, 6.4, 1.1, 24), capMat);
      cap.position.set(cx, 11.9 + 52 + 0.4, cz);
      scene.add(cap);
      const cap2 = new THREE.Mesh(new THREE.CylinderGeometry(7.4, 7.4, 0.6, 24), capMat);
      cap2.position.set(cx, 11.9 + 53.4, cz);
      scene.add(cap2);
      // vertical fins / windows bands on tower
      for (let k = 0; k < 5; k++) {
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(6.72 - k * 0.045, 6.74 - k * 0.045, 0.28, 24), whitePaint);
        ring.position.set(cx, 16 + k * 10.4, cz);
        scene.add(ring);
      }
      // needle spire
      const needle = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.42, 22, 8), metalDark);
      needle.position.set(cx - 1.2, 11.9 + 53.4 + 11, cz);
      scene.add(needle);
      const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.55, 12, 10), new THREE.MeshBasicMaterial({ color: 0xff3b2f, toneMapped: false }));
      beacon.position.set(cx - 1.2, 11.9 + 53.4 + 22.2, cz);
      scene.add(beacon);
      // CAPITOL sign above entrance facing the boulevard
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(13, 2.4), new THREE.MeshBasicMaterial({ map: T.signTexture({ text: 'CAPITOL', w: 1024, h: 192, bg: '#191512', color: '#f2dfb4', border: '#b9964f', font: '900 132px "Arial Narrow", Impact, sans-serif' }), toneMapped: true }));
      sign.position.set(cx, 13.2, cz + 12.4);
      scene.add(sign);
      const lobby = new THREE.Mesh(new THREE.PlaneGeometry(12, 3.4), new THREE.MeshBasicMaterial({ color: 0xffd396 }));
      lobby.position.set(cx, GROUND_Y + 2.3, cz + 12.06);
      lobby.material.transparent = true;
      lobby.material.opacity = 0.0;
      scene.add(lobby);
      return;
    }

    if (hero === 'usbank') {
      const base = createBuilding({ cx, cz, w: 38, d: 36, floors: 3, style: 'glassTeal', storefront: 'lobby' });
      addCollider(cx, cz, 19, 18);
      const podiumTop = GROUND_Y + 4.2 + 3 * 3.6;
      const shaftH = 152;
      const shaftMat = cylinderFacadeMat(facadeMats.glassTeal, 17, shaftH);
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(15.6, 17.4, shaftH, 28, 1, true), shaftMat);
      shaft.position.set(cx, podiumTop + shaftH / 2, cz);
      shaft.castShadow = true;
      scene.add(shaft);
      const topMat = new THREE.MeshStandardMaterial({ color: 0xe8e2d5, roughness: 0.55, metalness: 0.3 });
      const tier2H = 24;
      const tier2Mat = cylinderFacadeMat(facadeMats.glass, 14.3, tier2H);
      const tier2 = new THREE.Mesh(new THREE.CylinderGeometry(13.8, 15.4, tier2H, 28, 1, true), tier2Mat);
      tier2.position.set(cx, podiumTop + shaftH + tier2H / 2, cz);
      tier2.castShadow = true;
      scene.add(tier2);
      const tier3H = 12;
      const tier3 = new THREE.Mesh(new THREE.CylinderGeometry(11.8, 13.7, tier3H, 28, 1, true), tier2Mat);
      tier3.position.set(cx, podiumTop + shaftH + tier2H + tier3H / 2, cz);
      tier3.castShadow = true;
      scene.add(tier3);
      const crownH = 10;
      const crownMat = cylinderFacadeMat(facadeMats.glass, 10.5, crownH);
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(9.2, 11.7, crownH, 28, 1, true), crownMat);
      crown.position.set(cx, podiumTop + shaftH + tier2H + tier3H + crownH / 2, cz);
      scene.add(crown);
      const topY = podiumTop + shaftH + tier2H + tier3H + crownH;
      const lip = new THREE.Mesh(new THREE.CylinderGeometry(11.9, 11.9, 0.8, 28), topMat);
      lip.position.set(cx, podiumTop + shaftH + tier2H + tier3H + 0.2, cz);
      scene.add(lip);
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 9.3, 2.2, 28), topMat);
      cup.position.set(cx, topY + 1.1, cz);
      scene.add(cup);
      // glowing crown band
      const band = new THREE.Mesh(new THREE.CylinderGeometry(15.55, 15.9, 0.8, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0xffd27a, toneMapped: false, side: THREE.DoubleSide }));
      band.position.set(cx, podiumTop + shaftH - 1.5, cz);
      scene.add(band);
      const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.5, 30, 8), topMat);
      spire.position.set(cx, topY + 2.2 + 15, cz);
      scene.add(spire);
      const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff4133, toneMapped: false }));
      beacon.position.set(cx, topY + 32.5, cz);
      scene.add(beacon);
      return;
    }

    if (hero === 'wilshire') {
      const base = createBuilding({ cx, cz, w: 37, d: 32, floors: 3, style: 'glass', storefront: 'lobby' });
      addCollider(cx, cz, 18.5, 16);
      const podiumTop = GROUND_Y + 4.2 + 3 * 3.6;
      const shaftH = 176;
      const shaft = new THREE.Mesh(makeBoxGeo(26, shaftH, 26, facadeMats.glass.userData.tileW, facadeMats.glass.userData.tileH), facadeMats.glass);
      shaft.position.set(cx, podiumTop, cz);
      shaft.castShadow = true;
      scene.add(shaft);
      // sloped glass sail on top
      const sailMat = new THREE.MeshStandardMaterial({ color: 0xd7e6ec, roughness: 0.18, metalness: 0.55, envMapIntensity: 1.3 });
      const sailGeo = extrudeProfileX([[-13.1, 0], [13.1, 0], [13.1, 10], [-13.1, 27], [-13.1, 0]], 26.4, 0.25, 2);
      const sail = new THREE.Mesh(sailGeo, sailMat);
      sail.position.set(cx, podiumTop + shaftH - 0.2, cz);
      sail.castShadow = true;
      scene.add(sail);
      const topFront = podiumTop + shaftH + 10;
      const topBack = podiumTop + shaftH + 27;
      const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.55, 44, 8), new THREE.MeshStandardMaterial({ color: 0xf1ede4, roughness: 0.3, metalness: 0.7 }));
      spire.position.set(cx, topBack + 21, cz - 8);
      scene.add(spire);
      const lightTip = new THREE.Mesh(new THREE.SphereGeometry(0.6, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff0c4, toneMapped: false }));
      lightTip.position.set(cx, topBack + 43.2, cz - 8);
      scene.add(lightTip);
      // vertical glowing fins along one edge
      for (let k = 0; k < 4; k++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.5, shaftH - 14, 0.9), new THREE.MeshBasicMaterial({ color: k % 2 ? 0xffd27a : 0xbfe8ff, toneMapped: false }));
        fin.position.set(cx + 13.2, podiumTop + shaftH / 2, cz - 11.5 + k * 1.6);
        fin.scale.y = 1;
        fin.material.transparent = true;
        fin.material.opacity = 0.55;
        scene.add(fin);
      }
      void topFront;
      return;
    }

    if (hero === 'aon') {
      const main = createBuilding({ cx, cz, w: 34, d: 30, floors: 46, style: 'glassDark', storefront: 'lobby' });
      addCollider(cx, cz, 17, 15);
      const tierMat = cylinderFacadeMat(facadeMats.glassDark, 11, 26);
      const tier = new THREE.Mesh(makeBoxGeo(20, 26, 18, 13.6, 14.4), facadeMats.glassDark);
      tier.position.set(cx, main.topY + 0.3, cz);
      tier.castShadow = true;
      scene.add(tier);
      const crown = new THREE.Mesh(new THREE.BoxGeometry(22, 0.9, 20), roofMatLight);
      crown.position.set(cx, main.topY + 26.8, cz);
      scene.add(crown);
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const fin = new THREE.Mesh(new THREE.BoxGeometry(0.5, 8, 0.5), metalDark);
          fin.position.set(cx + sx * 10.4, main.topY + 30.5, cz + sz * 9.4);
          scene.add(fin);
        }
      }
      const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff4133, toneMapped: false }));
      beacon.position.set(cx, main.topY + 35.2, cz);
      scene.add(beacon);
      void tierMat;
      return;
    }

    if (hero === 'arena') {
      // Crypto.com Arena-inspired drum
      const r = 27;
      const h = 25;
      const drumMat = new THREE.MeshStandardMaterial({ color: 0x2a2f37, roughness: 0.42, metalness: 0.65, envMapIntensity: 0.9 });
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(r - 1, r, h, 56, 1, true), drumMat);
      drum.position.set(cx, GROUND_Y + h / 2, cz);
      drum.castShadow = true;
      drum.receiveShadow = true;
      scene.add(drum);
      addCollider(cx, cz, r, r);
      // LED ribbon
      const tickerTex = T.ledTickerTexture();
      const ribbon = new THREE.Mesh(
        new THREE.CylinderGeometry(r + 0.15, r + 0.15, 5.4, 56, 1, true),
        new THREE.MeshBasicMaterial({ map: tickerTex, toneMapped: false, side: THREE.DoubleSide }),
      );
      ribbon.position.set(cx, GROUND_Y + 15.6, cz);
      ribbon.rotation.y = 0.4;
      scene.add(ribbon);
      // glass entry ring
      const glassRing = new THREE.Mesh(
        new THREE.CylinderGeometry(r + 0.05, r + 0.05, 6.5, 56, 1, true),
        new THREE.MeshStandardMaterial({ color: 0x3d6077, roughness: 0.15, metalness: 0.6, emissive: 0xffb060, emissiveIntensity: 0.45, envMapIntensity: 1.2 }),
      );
      glassRing.position.set(cx, GROUND_Y + 4.2, cz);
      scene.add(glassRing);
      // roof dome
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(r + 0.4, 40, 14, 0, Math.PI * 2, 0, Math.PI / 2),
        new THREE.MeshStandardMaterial({ color: 0xb9bfc5, roughness: 0.38, metalness: 0.55, envMapIntensity: 0.8 }),
      );
      dome.scale.y = 0.24;
      dome.position.set(cx, GROUND_Y + h, cz);
      dome.castShadow = true;
      scene.add(dome);
      // entrance canopy facing south (toward z=55)
      const canopy = new THREE.Mesh(new RoundedBoxGeometry(17, 2.2, 9, 3, 0.5), new THREE.MeshStandardMaterial({ color: 0x1e232a, roughness: 0.35, metalness: 0.6 }));
      canopy.position.set(cx, GROUND_Y + 7.6, cz + r + 2.2);
      canopy.castShadow = true;
      scene.add(canopy);
      const beam = new THREE.Mesh(new THREE.BoxGeometry(15, 0.25, 6), new THREE.MeshBasicMaterial({ color: 0xffc97a, toneMapped: false }));
      beam.position.set(cx, GROUND_Y + 6.35, cz + r + 2.5);
      scene.add(beam);
      for (const sx of [-7.2, 7.2]) {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, 7, 12), metalDark);
        col.position.set(cx + sx, GROUND_Y + 3.5, cz + r + 5.8);
        scene.add(col);
      }
      // LA LIVE pylon sign
      const pylon = new THREE.Group();
      pylon.position.set(cx + 20, 0, cz + 27);
      const pylonBody = new THREE.Mesh(new THREE.BoxGeometry(7.5, 17, 1.0), metalDark);
      pylonBody.position.y = GROUND_Y + 8.5;
      pylon.add(pylonBody);
      const signTex = T.ledBandTexture('LA LIVE  ·  CRYPTO.COM ARENA  ·  ');
      const face = new THREE.Mesh(new THREE.PlaneGeometry(7.0, 15.5), new THREE.MeshBasicMaterial({ map: signTex, toneMapped: false }));
      face.position.set(0, GROUND_Y + 8.6, 0.53);
      // rotate sign texture 90deg for vertical pylon
      face.material.map = T.signTexture({ text: 'LA LIVE', w: 512, h: 768, bg: '#0b0f16', color: '#f7f0d8', border: '#f1bf55', sub: 'DOWNTOWN', subColor: '#63e8ff', font: '900 190px "Arial Narrow", Impact, sans-serif' });
      pylon.add(face);
      const back = face.clone();
      back.rotation.y = Math.PI;
      back.position.z = -0.53;
      pylon.add(back);
      scene.add(pylon);
      return;
    }

    if (hero === 'sofi') {
      // SoFi Stadium-inspired oval bowl with translucent canopy ring
      const stadium = new THREE.Group();
      stadium.position.set(cx, 0, cz);
      const sx = 1.24;
      const sz = 0.9;
      const shellMat = new THREE.MeshStandardMaterial({ color: 0xb8bcc0, roughness: 0.45, metalness: 0.35, envMapIntensity: 0.8, side: THREE.DoubleSide });
      const col = new THREE.Group();
      col.scale.set(sx, 1, sz);
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(25, 29, 16, 56, 1, true), shellMat);
      bowl.position.y = GROUND_Y + 8;
      col.add(bowl);
      // outer vertical fins
      for (let k = 0; k < 36; k++) {
        const a = (k / 36) * Math.PI * 2;
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.55, 15, 1.1), whitePaint);
        fin.position.set(Math.sin(a) * 26.9, GROUND_Y + 7.8, Math.cos(a) * 26.9);
        fin.rotation.y = a;
        col.add(fin);
      }
      // dark glass interior ring
      const inner = new THREE.Mesh(
        new THREE.CylinderGeometry(24.2, 24.8, 15.5, 48, 1, true),
        new THREE.MeshStandardMaterial({ color: 0x1c2a34, roughness: 0.2, metalness: 0.5, emissive: 0xffa74e, emissiveIntensity: 0.18, side: THREE.BackSide }),
      );
      inner.position.y = GROUND_Y + 8;
      col.add(inner);
      stadium.add(col);
      // canopy ring
      const canopyMat = new THREE.MeshPhysicalMaterial({
        color: 0xf1f4f6, roughness: 0.25, metalness: 0.15, transparent: true, opacity: 0.7,
        side: THREE.DoubleSide, envMapIntensity: 1.0, clearcoat: 0.5,
      });
      const canopyGeo = new THREE.TorusGeometry(28.5, 3.6, 12, 72);
      canopyGeo.rotateX(Math.PI / 2);
      canopyGeo.scale(sx * 1.06, 0.34, sz * 1.06);
      const canopy = new THREE.Mesh(canopyGeo, canopyMat);
      canopy.position.y = GROUND_Y + 27.5;
      stadium.add(canopy);
      // inner roof membrane
      const membrane = new THREE.Mesh(
        new THREE.RingGeometry(22, 30.2, 64, 2),
        new THREE.MeshStandardMaterial({ color: 0xd9dde0, roughness: 0.4, metalness: 0.1, transparent: true, opacity: 0.62, side: THREE.DoubleSide }),
      );
      membrane.rotation.x = -Math.PI / 2;
      membrane.scale.set(sx * 1.04, sz * 1.04, 1);
      membrane.position.y = GROUND_Y + 29.2;
      stadium.add(membrane);
      // infinity screen hanging in the middle
      const boardTex = T.ledBandTexture('SOFI STADIUM  ·  LOS ANGELES  ·  ');
      const board = new THREE.Mesh(
        new THREE.CylinderGeometry(10.5, 10.5, 4.6, 40, 1, true),
        new THREE.MeshBasicMaterial({ map: boardTex, toneMapped: false, side: THREE.DoubleSide }),
      );
      board.scale.set(sx * 1.05, 1, sz * 1.05);
      board.position.y = GROUND_Y + 21;
      stadium.add(board);
      // stadium light masts
      for (const [mx, mz] of [[-38, -25], [38, -25], [-38, 25], [38, 25]]) {
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.55, 36, 8), metalDark);
        mast.position.set(mx, GROUND_Y + 18, mz);
        stadium.add(mast);
        const lamp = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.4, 0.8), new THREE.MeshBasicMaterial({ color: 0xfff0cf, toneMapped: false }));
        lamp.position.set(mx, GROUND_Y + 36, mz);
        lamp.lookAt(cx, GROUND_Y + 36, cz);
        stadium.add(lamp);
      }
      scene.add(stadium);
      addCollider(cx, cz, 36.5, 26.5);
      // SOFI STADIUM sign
      const sofiSign = new THREE.Mesh(
        new THREE.PlaneGeometry(30, 5.8),
        new THREE.MeshBasicMaterial({ map: T.signTexture({ text: 'SOFI STADIUM', w: 1024, h: 192, bg: '#0d131b', color: '#ffffff', border: '#5ec8f2', sub: 'INGLEWOOD · CALIFORNIA', subColor: '#8fd8f5', font: '900 118px "Arial Narrow", Impact, sans-serif' }), transparent: true, toneMapped: true }),
      );
      sofiSign.position.set(cx, GROUND_Y + 9.2, cz - 31.5);
      sofiSign.rotation.y = Math.PI;
      scene.add(sofiSign);
      const sofiSignFront = sofiSign.clone();
      sofiSignFront.position.set(cx, GROUND_Y + 9.2, cz + 31.5);
      sofiSignFront.rotation.y = 0;
      scene.add(sofiSignFront);
      void brng;
      return;
    }

    if (hero === 'dealer') {
      // Sunset Motors flagship showroom on Santa Monica Blvd — a glass
      // pavilion with lit turntables, forecourt stock and a rooftop sign.
      const sx = cx + 4;
      const sz = cz + 23;
      const show = new THREE.Group();
      show.position.set(sx, 0, sz);
      scene.add(show);
      const W = 58;
      const D = 18;
      const baseY = GROUND_Y + 0.36;
      const wallH = 7.8;
      const ceilingY = baseY + wallH;
      const floorTop = baseY;

      const showFloorMat = new THREE.MeshStandardMaterial({ color: 0xd9d3c6, roughness: 0.28, metalness: 0.3, envMapIntensity: 0.9 });
      const showWallMat = new THREE.MeshStandardMaterial({ color: 0x25282d, roughness: 0.55, metalness: 0.35 });
      const showWhiteMat = new THREE.MeshStandardMaterial({ color: 0xece7dc, roughness: 0.45, metalness: 0.2 });
      const showGlassMat = new THREE.MeshPhysicalMaterial({ color: 0x9ed2e2, roughness: 0.04, metalness: 0.2, clearcoat: 1, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.3 });
      const showLightMat = new THREE.MeshBasicMaterial({ color: 0xfff1d6, toneMapped: false });
      const showGoldMat = new THREE.MeshStandardMaterial({ color: 0xd9a545, roughness: 0.3, metalness: 0.85, envMapIntensity: 1.2 });
      const showTrimMat = new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.4, metalness: 0.6 });
      const showConcreteMat = new THREE.MeshStandardMaterial({ color: 0xb8b2a7, roughness: 0.9, metalness: 0.05 });

      // polished floor slab + forecourt apron
      const showFloor = new THREE.Mesh(new RoundedBoxGeometry(W, 0.36, D, 2, 0.08), showFloorMat);
      showFloor.position.set(0, GROUND_Y + 0.18, 0);
      showFloor.receiveShadow = true;
      show.add(showFloor);

      const apron = new THREE.Mesh(new RoundedBoxGeometry(W + 6, 0.12, 9.2, 2, 0.06), showConcreteMat);
      apron.position.set(0, GROUND_Y + 0.06, D / 2 + 4.7);
      apron.receiveShadow = true;
      show.add(apron);
      const apronLineMat = new THREE.MeshBasicMaterial({ color: 0xffcf7a, transparent: true, opacity: 0.55, toneMapped: true });
      for (const lx of [-27.2, 27.2]) {
        const stripe = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 8.6), apronLineMat);
        stripe.rotation.x = -Math.PI / 2;
        stripe.position.set(lx, GROUND_Y + 0.125, D / 2 + 4.7);
        show.add(stripe);
      }

      // back + side walls
      const backWall = new THREE.Mesh(new THREE.BoxGeometry(W, wallH, 0.5), showWallMat);
      backWall.position.set(0, baseY + wallH / 2, -D / 2 + 0.25);
      backWall.castShadow = true;
      backWall.receiveShadow = true;
      show.add(backWall);
      for (const side of [-1, 1]) {
        const wall = new THREE.Mesh(new THREE.BoxGeometry(0.5, wallH, D), showWallMat);
        wall.position.set(side * (W / 2 - 0.25), baseY + wallH / 2, 0);
        wall.castShadow = true;
        wall.receiveShadow = true;
        show.add(wall);
        // warm vertical accent strip on the side wall
        const accent = new THREE.Mesh(new THREE.BoxGeometry(0.1, wallH - 1.2, 0.22), showGoldMat);
        accent.position.set(side * (W / 2 - 0.02), baseY + wallH / 2, D / 2 - 0.8);
        show.add(accent);
      }

      // illuminated brand band across the back wall
      const ledTex = T.ledBandTexture('SUNSET MOTORS  ·  SPORTS  ·  LUXURY  ·  CLASSIC  ·  ELECTRIC  ·  EMERGENCY  ·  ');
      const ledBand = new THREE.Mesh(
        new THREE.PlaneGeometry(W - 8, 1.15),
        new THREE.MeshBasicMaterial({ map: ledTex, toneMapped: false }),
      );
      ledBand.position.set(0, baseY + wallH - 1.25, -D / 2 + 0.52);
      show.add(ledBand);

      // rear showcase panels with warm graphic panels
      for (let k = -2; k <= 2; k++) {
        const panel = new THREE.Mesh(
          new THREE.PlaneGeometry(5.2, 3.0),
          new THREE.MeshStandardMaterial({ color: k % 2 ? 0x1c2f42 : 0x3a2418, emissive: k % 2 ? 0x16314a : 0x4a2710, emissiveIntensity: 0.9, roughness: 0.5 }),
        );
        panel.position.set(k * 9.5, baseY + 3.4, -D / 2 + 0.52);
        show.add(panel);
        const frame = new THREE.Mesh(new THREE.BoxGeometry(5.5, 3.3, 0.08), showGoldMat);
        frame.position.set(k * 9.5, baseY + 3.4, -D / 2 + 0.47);
        show.add(frame);
      }

      // structural columns, ceiling light coffers and the roof slab
      for (const px of [-W / 2 + 2.2, -W / 6, W / 6, W / 2 - 2.2]) {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.9, wallH, 0.9), showWhiteMat);
        col.position.set(px, baseY + wallH / 2, -D / 2 + 2.0);
        col.castShadow = true;
        show.add(col);
      }
      for (let k = -3; k <= 3; k++) {
        const light = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.1, 1.1), showLightMat);
        light.position.set(k * 7.8, ceilingY - 0.12, 0.5);
        show.add(light);
        const halo = new THREE.Mesh(
          new THREE.BoxGeometry(6.2, 0.06, 1.9),
          new THREE.MeshBasicMaterial({ color: 0xffddb0, transparent: true, opacity: 0.18, depthWrite: false, toneMapped: false }),
        );
        halo.position.copy(light.position).setY(ceilingY - 0.02);
        show.add(halo);
      }
      // showroom fill lights
      for (const lx of [-19, 0, 19]) {
        const lamp = new THREE.PointLight(0xffe0b4, 26, 26, 1.8);
        lamp.position.set(lx, baseY + 6.2, 1.0);
        show.add(lamp);
      }

      const roofSlab = new THREE.Mesh(new RoundedBoxGeometry(W + 2.4, 0.8, D + 2.2, 2, 0.16), showWhiteMat);
      roofSlab.position.set(0, ceilingY + 0.4, 0.1);
      roofSlab.castShadow = true;
      roofSlab.receiveShadow = true;
      show.add(roofSlab);
      const cornice = new THREE.Mesh(new THREE.BoxGeometry(W + 2.6, 0.28, D + 2.4), showTrimMat);
      cornice.position.set(0, ceilingY + 0.84, 0.1);
      show.add(cornice);

      // full-height glass curtain wall with slim dark mullions + gold sill
      const curtain = new THREE.Mesh(new THREE.PlaneGeometry(W - 1.0, wallH - 0.5), showGlassMat);
      curtain.position.set(0, baseY + (wallH - 0.5) / 2 + 0.1, D / 2 - 0.02);
      show.add(curtain);
      const mullionCount = 11;
      for (let k = 0; k <= mullionCount; k++) {
        const mx = -W / 2 + 0.5 + (k / mullionCount) * (W - 1);
        const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.15, wallH, 0.24), showTrimMat);
        mullion.position.set(mx, baseY + wallH / 2, D / 2 - 0.02);
        show.add(mullion);
      }
      const transom = new THREE.Mesh(new THREE.BoxGeometry(W, 0.18, 0.26), showTrimMat);
      transom.position.set(0, baseY + 3.1, D / 2 - 0.02);
      show.add(transom);
      const sill = new THREE.Mesh(new THREE.BoxGeometry(W, 0.32, 0.34), showGoldMat);
      sill.position.set(0, baseY + 0.16, D / 2 - 0.02);
      show.add(sill);
      const headBeam = new THREE.Mesh(new THREE.BoxGeometry(W + 0.6, 0.42, 0.5), showTrimMat);
      headBeam.position.set(0, ceilingY - 0.2, D / 2 - 0.02);
      show.add(headBeam);

      // glass entrance doors in the middle
      const doorMat = new THREE.MeshStandardMaterial({ color: 0x14232e, roughness: 0.12, metalness: 0.6, envMapIntensity: 1.2 });
      for (const dx of [-0.78, 0.78]) {
        const door = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.75, 0.08), doorMat);
        door.position.set(dx, baseY + 1.4, D / 2 + 0.04);
        show.add(door);
        const handle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.7, 0.1), showGoldMat);
        handle.position.set(dx * 0.82, baseY + 1.35, D / 2 + 0.13);
        show.add(handle);
      }

      // rooftop marquee sign facing Santa Monica Blvd
      const marqueeY = ceilingY + 2.55;
      const marqueeFrame = new THREE.Mesh(new THREE.BoxGeometry(36.4, 4.2, 0.6), showTrimMat);
      marqueeFrame.position.set(0, marqueeY, D / 2 + 0.9);
      marqueeFrame.castShadow = true;
      show.add(marqueeFrame);
      const marqueeTex = T.signTexture({
        text: 'SUNSET MOTORS', sub: 'LOS ANGELES  ·  NEW & PRE-OWNED  ·  TEST DRIVES DAILY',
        w: 1536, h: 208, bg: '#0c0f14', color: '#fff7e8', border: '#ffb347', subColor: '#ffc45c',
        font: '900 124px "Arial Narrow", Impact, sans-serif',
      });
      const marqueeMat = new THREE.MeshBasicMaterial({ map: marqueeTex, toneMapped: true });
      for (const faceZ of [1, -1]) {
        const face = new THREE.Mesh(new THREE.PlaneGeometry(35.4, 3.5), marqueeMat);
        face.position.set(0, marqueeY, D / 2 + 0.9 + faceZ * 0.33);
        if (faceZ < 0) face.rotation.y = Math.PI;
        show.add(face);
      }
      for (const bx of [-14, -7, 0, 7, 14]) {
        const lamp = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.1, 0.22), new THREE.MeshBasicMaterial({ color: 0xffe3b0, toneMapped: false }));
        lamp.position.set(bx, marqueeY + 2.22, D / 2 + 1.5);
        show.add(lamp);
        const strut = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.2, 0.14), showTrimMat);
        strut.position.set(bx, ceilingY + 1.1, D / 2 + 1.45);
        show.add(strut);
      }

      // interior turntables + display cars
      const turntableMat = new THREE.MeshStandardMaterial({ color: 0x1f2329, roughness: 0.22, metalness: 0.65, envMapIntensity: 1.0 });
      const ringMat = new THREE.MeshBasicMaterial({ color: 0xffc465, toneMapped: false });
      const placeCar = (type, color, x, y, z, rotY) => {
        const car = createTrafficCar(type, color);
        car.root.position.set(x, y, z);
        car.root.rotation.y = rotY;
        show.add(car.root);
        return car;
      };
      const indoor = [
        { type: 'sports', color: '#e9e7e2', x: -19.2, rot: -0.55 },
        { type: 'luxury', color: '#c9a24b', x: 0, rot: 0.18 },
        { type: 'classic', color: '#2f5d46', x: 19.2, rot: 0.55 },
      ];
      for (const item of indoor) {
        const table = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 3.7, 0.22, 36), turntableMat);
        table.position.set(item.x, floorTop + 0.11, 1.6);
        table.receiveShadow = true;
        show.add(table);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(3.52, 0.06, 6, 46), ringMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(item.x, floorTop + 0.235, 1.6);
        show.add(ring);
        placeCar(item.type, item.color, item.x, floorTop + 0.23, 1.6, item.rot);
      }

      // forecourt stock parked nose-to-tail along the glass frontage
      const outdoor = [
        { type: 'suv', color: '#f2efe8', x: -23.8, rot: Math.PI / 2 },
        { type: 'pickup', color: '#1478ff', x: -16.7, rot: Math.PI / 2 },
        { type: 'taxi', color: '#f2b632', x: -9.7, rot: Math.PI / 2 },
        { type: 'police', color: '#14161b', x: -2.9, rot: Math.PI / 2 },
        { type: 'rickshaw', color: '#9ccf37', x: 2.6, rot: Math.PI / 2 },
        { type: 'bus', color: '#c92a22', x: 13.6, rot: Math.PI / 2 },
        { type: 'van', color: '#2f5d46', x: 23.2, rot: Math.PI / 2 },
      ];
      for (const item of outdoor) {
        placeCar(item.type, item.color, item.x, GROUND_Y + 0.12, D / 2 + 4.7, item.rot);
      }
      // glowing bollards along the forecourt edge
      for (const bx of [-27, -18, -9, 0, 9, 18, 27]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.95, 10), showTrimMat);
        post.position.set(bx, GROUND_Y + 0.48, D / 2 + 9.0);
        show.add(post);
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), ringMat);
        cap.position.set(bx, GROUND_Y + 1.0, D / 2 + 9.0);
        show.add(cap);
      }

      // roadside pylon sign
      const pylon = new THREE.Group();
      pylon.position.set(-W / 2 - 2.0, 0, D / 2 + 2.6);
      for (const px of [-1.1, 1.1]) {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 8.8, 10), showTrimMat);
        pole.position.set(px, 4.4, 0);
        pole.castShadow = true;
        pylon.add(pole);
      }
      const pylonBoard = new THREE.Mesh(new THREE.BoxGeometry(5.2, 3.0, 0.34), showTrimMat);
      pylonBoard.position.set(0, 8.1, 0);
      pylonBoard.castShadow = true;
      pylon.add(pylonBoard);
      const pylonFace = new THREE.Mesh(
        new THREE.PlaneGeometry(4.9, 2.7),
        new THREE.MeshBasicMaterial({
          map: T.signTexture({
            text: 'SUNSET', sub: 'MOTORS · LA', w: 512, h: 288, bg: '#0c0f14', color: '#ffc45c', border: '#ffb347', subColor: '#fff4de',
            font: '900 148px "Arial Narrow", Impact, sans-serif',
          }),
          toneMapped: true,
        }),
      );
      pylonFace.position.set(0, 8.1, 0.18);
      pylon.add(pylonFace);
      show.add(pylon);

      addCollider(sx, sz, W / 2, D / 2);
      addCollider(sx - W / 2 - 2.0, sz + D / 2 + 2.6, 2.4, 0.5);
      return;
    }
  }

  // ------------------------------------------------------------ hills + sign + observatory
  const hillTex = T.hillTexture();
  hillTex.repeat.set(16, 9);
  const hillW = 1900;
  const hillD = 760;
  const hillGeo = new THREE.PlaneGeometry(hillW, hillD, 110, 50);
  hillGeo.rotateX(-Math.PI / 2);
  const hillPos = hillGeo.attributes.position;
  const hillCenterX = -120;
  const hillCenterZ = -925;
  const tmpColor = new THREE.Color();
  const hillColors = new Float32Array(hillPos.count * 3);
  for (let i = 0; i < hillPos.count; i++) {
    const wx = hillPos.getX(i) + hillCenterX;
    const wz = hillPos.getZ(i) + hillCenterZ;
    const h = hillHeight(wx, wz);
    hillPos.setY(i, h);
    const n = 0.5 + 0.5 * Math.sin(wx * 0.03 + wz * 0.017) * Math.cos(wx * 0.011 - 0.7);
    tmpColor.setRGB(0.78 + n * 0.26, 0.84 + n * 0.16, 0.62 + n * 0.22);
    hillColors[i * 3] = tmpColor.r;
    hillColors[i * 3 + 1] = tmpColor.g;
    hillColors[i * 3 + 2] = tmpColor.b;
  }
  hillGeo.setAttribute('color', new THREE.BufferAttribute(hillColors, 3));
  hillGeo.computeVertexNormals();
  const hills = new THREE.Mesh(hillGeo, new THREE.MeshStandardMaterial({ map: hillTex, vertexColors: true, roughness: 1, metalness: 0, envMapIntensity: 0.35 }));
  hills.position.set(hillCenterX, 0, hillCenterZ);
  scene.add(hills);

  // Hollywood sign
  const signX = -222;
  const signZ = -650;
  const signY = hillHeight(signX, signZ) + 25;
  const hwSign = new THREE.Mesh(
    new THREE.PlaneGeometry(126, 31.5),
    new THREE.MeshBasicMaterial({ map: T.hollywoodSignTexture(), transparent: true, depthWrite: false, toneMapped: true, fog: true }),
  );
  hwSign.position.set(signX, signY, signZ);
  hwSign.rotation.x = -0.1;
  hwSign.rotation.y = 0.08;
  scene.add(hwSign);
  // support frame silhouette under letters
  for (let k = 0; k < 9; k++) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.8, 12, 0.8), whitePaint);
    post.position.set(signX - 52 + k * 13, signY - 19, signZ - 0.8);
    scene.add(post);
  }

  // Griffith Observatory
  const obs = new THREE.Group();
  obs.position.set(OBS.x, OBS.y + 0.2, OBS.z);
  const obsWall = new THREE.MeshStandardMaterial({ color: 0xe7dfce, roughness: 0.78, metalness: 0.02 });
  const obsDome = new THREE.MeshStandardMaterial({ color: 0x4c5a56, roughness: 0.5, metalness: 0.45, envMapIntensity: 0.8 });
  const obsPlaza = new THREE.Mesh(new THREE.CylinderGeometry(38, 40, 2.2, 40), new THREE.MeshStandardMaterial({ color: 0xb8ae9d, roughness: 0.9 }));
  obsPlaza.position.y = -0.9;
  obs.add(obsPlaza);
  const centerDrum = new THREE.Mesh(new THREE.CylinderGeometry(11.5, 12, 10, 28), obsWall);
  centerDrum.position.y = 5.2;
  obs.add(centerDrum);
  const centerDome = new THREE.Mesh(new THREE.SphereGeometry(11.5, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), obsDome);
  centerDome.position.y = 10.2;
  obs.add(centerDome);
  const domeFinial = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.7, 4, 8), obsDome);
  domeFinial.position.y = 23;
  obs.add(domeFinial);
  for (const sx of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(22, 8.2, 12), obsWall);
    wing.position.set(sx * 18, 4.3, 0);
    obs.add(wing);
    const sideDrum = new THREE.Mesh(new THREE.CylinderGeometry(5.4, 5.8, 6.5, 20), obsWall);
    sideDrum.position.set(sx * 21, 11.2, 0);
    obs.add(sideDrum);
    const sideDome = new THREE.Mesh(new THREE.SphereGeometry(5.4, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), obsDome);
    sideDome.position.set(sx * 21, 14.4, 0);
    obs.add(sideDome);
  }
  // front colonnade
  const portico = new THREE.Mesh(new THREE.BoxGeometry(17, 9.2, 3), obsWall);
  portico.position.set(0, 4.8, 9.5);
  obs.add(portico);
  for (let k = -3; k <= 3; k++) {
    const col2 = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.75, 8.6, 10), obsWall);
    col2.position.set(k * 2.5, 4.6, 11.2);
    col2.castShadow = true;
    obs.add(col2);
  }
  const steps = new THREE.Mesh(new THREE.BoxGeometry(24, 1.2, 6), obsWall);
  steps.position.set(0, 0.5, 14.5);
  obs.add(steps);
  const obsSign = new THREE.Mesh(
    new THREE.PlaneGeometry(21, 2.6),
    new THREE.MeshBasicMaterial({ map: T.signTexture({ text: 'GRIFFITH OBSERVATORY', w: 1024, h: 128, bg: '#e9e2d3', color: '#2f3338', font: '900 78px "Arial Narrow", Impact, sans-serif' }), toneMapped: true }),
  );
  obsSign.position.set(0, 9.4, 11.08);
  obs.add(obsSign);
  scene.add(obs);

  // hill trees (instanced low-poly)
  const treeGeo = new THREE.ConeGeometry(2.2, 6, 6);
  treeGeo.translate(0, 3, 0);
  const treeMat = new THREE.MeshStandardMaterial({ color: 0x4d5e3e, roughness: 1 });
  const treeCount = 130;
  const hillTrees = new THREE.InstancedMesh(treeGeo, treeMat, treeCount);
  const treeRng = mulberry32(777);
  let placedTrees = 0;
  for (let tries = 0; tries < 800 && placedTrees < treeCount; tries++) {
    const tx = -820 + treeRng() * 1500;
    const tz = -600 - treeRng() * 540;
    if (Math.hypot(tx - OBS.x, tz - OBS.z) < 52) continue;
    if (Math.abs(tx + 222) < 80 && Math.abs(tz + 650) < 30) continue;
    const ty = hillHeight(tx, tz);
    const s = 0.7 + treeRng() * 1.5;
    dummy.position.set(tx, ty - 0.4, tz);
    dummy.rotation.set(0, treeRng() * 6.28, 0);
    dummy.scale.set(s * (0.8 + treeRng() * 0.5), s, s * (0.8 + treeRng() * 0.5));
    dummy.updateMatrix();
    hillTrees.setMatrixAt(placedTrees++, dummy.matrix);
  }
  hillTrees.count = placedTrees;
  hillTrees.instanceMatrix.needsUpdate = true;
  scene.add(hillTrees);

  // ------------------------------------------------------------ pier
  const woodTex = T.woodTexture();
  const pierMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.86, metalness: 0.02, envMapIntensity: 0.3 });
  const makeDeck = (width, length, cx, cz, y) => {
    const g = new THREE.PlaneGeometry(width, length);
    g.rotateX(-Math.PI / 2);
    g.rotateY(Math.PI / 2);
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * width) / 8, (uv.getY(i) * length) / 8);
    const m = new THREE.Mesh(g, pierMat);
    m.position.set(cx, y, cz);
    m.receiveShadow = true;
    scene.add(m);
  };
  const pierLen = PIER_START - PIER_END; // 324
  makeDeck(26, pierLen, (PIER_START + PIER_END) / 2, PIER_Z, 0.085);
  makeDeck(76, 136, -712, 79, 0.072);
  // pier pilings
  for (let x = -760; x <= -455; x += 22) {
    for (const zz of [PIER_Z - 11, PIER_Z + 11]) {
      const pile = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 3.2, 8), metalDark);
      pile.position.set(x, -1.2, zz);
      scene.add(pile);
    }
  }
  // rails
  const railMat = new THREE.MeshStandardMaterial({ color: 0xdfe7e4, roughness: 0.5, metalness: 0.4 });
  const addRail = (x1, z1, x2, z2, y0 = 0.1, h = 1.15) => {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const ang = Math.atan2(x2 - x1, z2 - z1);
    const group = new THREE.Group();
    const top = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, len), railMat);
    top.position.y = y0 + h;
    group.add(top);
    const mid = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, len), railMat);
    mid.position.y = y0 + h * 0.55;
    group.add(mid);
    const posts = Math.max(2, Math.round(len / 7));
    for (let k = 0; k <= posts; k++) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.13, h + 0.1, 0.13), railMat);
      post.position.set(0, y0 + h / 2, -len / 2 + (k * len) / posts);
      group.add(post);
    }
    group.position.set((x1 + x2) / 2, 0, (z1 + z2) / 2);
    group.rotation.y = ang;
    scene.add(group);
  };
  // main pier corridor rails (gap at the widening)
  addRail(-452, 42, -648, 42);
  addRail(-452, 68, -648, 68);
  addRail(-772, 41, -648, 41);
  addRail(-772, 108, -650, 108);
  addRail(-772, 41, -772, 108);
  addRail(-650, 68, -650, 108);

  // Pier entrance sign arch
  addArchSign({
    axis: 'x', roadCenter: PIER_Z, along: -466, texture: T.santaMonicaSignTexture(),
    signW: 20, signH: 5.0, postH: 8.4, signY: 9.0, postColor: 0x1f6f85, frameColor: 0xe9e1cf,
  });

  // Ferris wheel
  const wheel = new THREE.Group();
  const wheelX = -708;
  const wheelZ = 89;
  const wheelY = 27;
  wheel.position.set(wheelX, 0, wheelZ);
  const wheelRadius = 20;
  const supportMat = new THREE.MeshStandardMaterial({ color: 0xe7ecec, roughness: 0.5, metalness: 0.45 });
  for (const sx of [-1.3, 1.3]) {
    for (const sz of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.46, 34, 8), supportMat);
      const topP = new THREE.Vector3(sx, wheelY + 2, 0);
      const botP = new THREE.Vector3(sx, 0.2, sz * 12);
      leg.position.copy(topP).add(botP).multiplyScalar(0.5);
      leg.lookAt(botP);
      leg.rotateX(Math.PI / 2);
      wheel.add(leg);
    }
  }
  const spin = new THREE.Group();
  spin.position.y = wheelY;
  wheel.add(spin);
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xf4f1e7, roughness: 0.4, metalness: 0.5 });
  for (const sx of [-1.05, 1.05]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(wheelRadius, 0.28, 8, 72), rimMat);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = sx;
    spin.add(ring);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(wheelRadius * 0.74, 0.16, 8, 56), rimMat);
    ring2.rotation.y = Math.PI / 2;
    ring2.position.x = sx;
    spin.add(ring2);
  }
  const spokeMat = new THREE.MeshStandardMaterial({ color: 0xf0ede4, roughness: 0.4, metalness: 0.5 });
  for (let k = 0; k < 16; k++) {
    const a = (k / 16) * Math.PI * 2;
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, wheelRadius, 6), spokeMat);
    spoke.position.set(0, Math.cos(a) * wheelRadius * 0.5, Math.sin(a) * wheelRadius * 0.5);
    spoke.rotation.x = a;
    spin.add(spoke);
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 8, 20), new THREE.MeshStandardMaterial({ color: 0xe58b5e, roughness: 0.45, metalness: 0.4 }));
  hub.rotation.z = Math.PI / 2;
  spin.add(hub);
  const bulbs = [];
  const bulbColors = [0xff5c7a, 0xffd166, 0x57e3ea, 0xff8c42, 0xffffff, 0xb388ff];
  for (let k = 0; k < 32; k++) {
    const a = (k / 32) * Math.PI * 2;
    for (const sx of [-1.33, 1.33]) {
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 6), new THREE.MeshBasicMaterial({ color: bulbColors[k % bulbColors.length], toneMapped: false }));
      bulb.position.set(sx, Math.cos(a) * wheelRadius, Math.sin(a) * wheelRadius);
      spin.add(bulb);
      bulbs.push(bulb);
    }
  }
  const gondolas = [];
  const gondolaColors = [0xe8564a, 0xf2b544, 0x2d9aa6, 0x8e5bb8, 0x3e8f6d, 0xe07a4b];
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    const arm = new THREE.Group();
    arm.position.set(0, Math.cos(a) * wheelRadius, Math.sin(a) * wheelRadius);
    const cabin = new THREE.Mesh(new RoundedBoxGeometry(2.3, 2.2, 2.4, 2, 0.35), new THREE.MeshStandardMaterial({ color: gondolaColors[k % gondolaColors.length], roughness: 0.45, metalness: 0.2 }));
    cabin.position.y = -1.7;
    arm.add(cabin);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.9, 0.8, 4), rimMat);
    roof.position.y = -0.35;
    roof.rotation.y = Math.PI / 4;
    arm.add(roof);
    arm.userData.baseAngle = a;
    spin.add(arm);
    gondolas.push(arm);
  }
  const pacificSign = new THREE.Mesh(
    new THREE.PlaneGeometry(17, 4.2),
    new THREE.MeshBasicMaterial({ map: T.signTexture({ text: 'PACIFIC PARK', w: 1024, h: 256, bg: '#102c3d', color: '#ffdc6e', border: '#54d7e4', sub: 'SANTA MONICA', subColor: '#ff8d8d', font: '900 132px "Arial Narrow", Impact, sans-serif' }), side: THREE.DoubleSide, toneMapped: true }),
  );
  pacificSign.position.set(wheelX + 2.2, 7.2, wheelZ);
  pacificSign.rotation.y = Math.PI / 2;
  wheel.add(pacificSign);
  scene.add(wheel);

  // Pier kiosks
  const kioskDefs = [
    { x: -484, z: 73.5, color: 0xe7a04f, label: 'TICKETS', w: 4.4, d: 3.2 },
    { x: -522, z: 73.5, color: 0x3f9aa6, label: 'ICE CREAM', w: 4.4, d: 3.2 },
    { x: -686, z: 99, color: 0xd85d5d, label: 'GIFTS', w: 5, d: 3.6 },
    { x: -730, z: 99, color: 0xf0c15a, label: 'SNACKS', w: 5, d: 3.6 },
  ];
  for (const k of kioskDefs) {
    const kg = new THREE.Group();
    kg.position.set(k.x, 0, k.z);
    const body = new THREE.Mesh(new THREE.BoxGeometry(k.w, 3.2, k.d), new THREE.MeshStandardMaterial({ color: k.color, roughness: 0.7 }));
    body.position.y = 0.1 + 1.6;
    body.castShadow = true;
    kg.add(body);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(k.w + 1, 0.28, k.d + 1), new THREE.MeshStandardMaterial({ color: 0xf4efe2, roughness: 0.6 }));
    roof.position.y = 3.55;
    kg.add(roof);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(k.w * 0.9, 1.1), new THREE.MeshBasicMaterial({ map: T.signTexture({ text: k.label, w: 512, h: 128, bg: '#1a1d20', color: '#ffe9bb', font: '900 86px "Arial Narrow", Impact, sans-serif' }) }));
    sign.position.set(0, 3.0, k.d / 2 + 0.01);
    kg.add(sign);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(k.w * 0.72, 1.5, 8, 1, true, 0, Math.PI), new THREE.MeshStandardMaterial({ color: 0xf7f1e3, roughness: 0.8, side: THREE.DoubleSide }));
    cone.position.set(0, 3.7, k.d / 2 + 0.5);
    cone.rotation.x = -0.12;
    kg.add(cone);
    scene.add(kg);
  }

  // ------------------------------------------------------------ Venice sign + lifeguard towers + beach umbrellas
  addArchSign({
    axis: 'z', roadCenter: COAST_X, along: 300, texture: T.veniceSignTexture(),
    signW: 19, signH: 4.7, postH: 8.2, signY: 8.9, postColor: 0x161a1d, frameColor: 0xf1eee4,
  });

  const addLifeguard = (x, z, color) => {
    const g = new THREE.Group();
    g.position.set(x, 0.02, z);
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x8f7a62, roughness: 0.85 });
    const hutMat = new THREE.MeshStandardMaterial({ color, roughness: 0.7 });
    for (const sx of [-1.3, 1.3]) for (const sz of [-1.3, 1.3]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 2.2, 6), woodMat);
      leg.position.set(sx, 1.1, sz);
      g.add(leg);
    }
    const deck = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.25, 4.6), woodMat);
    deck.position.set(0, 2.25, 0.4);
    g.add(deck);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(3.0, 2.4, 3.0), hutMat);
    cabin.position.set(0, 3.55, 0);
    cabin.castShadow = true;
    g.add(cabin);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.7, 1.1, 4), new THREE.MeshStandardMaterial({ color: 0xf1ece0, roughness: 0.7 }));
    roof.position.set(0, 5.3, 0);
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    g.add(roof);
    // ramp
    const ramp = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.16, 5.2), woodMat);
    ramp.position.set(0, 1.25, 4.2);
    ramp.rotation.x = 0.42;
    g.add(ramp);
    scene.add(g);
    addCollider(x, z, 2.2, 2.5);
  };
  addLifeguard(-497, 202, 0x53b8c2);
  addLifeguard(-492, 352, 0xee8c6a);
  addLifeguard(-502, 452, 0xf2c14e);

  // beach umbrellas + towels
  const umbCols = [0xe8564a, 0xf2b544, 0x2d9aa6, 0xf18ca4, 0x67b26f, 0x8e5bb8];
  const umbRng = mulberry32(919);
  for (let i = 0; i < 16; i++) {
    const ux = -486 - umbRng() * 30;
    const uz = 178 + umbRng() * 300;
    if (Math.abs(uz - 300) < 16) continue;
    const col = umbCols[i % umbCols.length];
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 2.7, 6), new THREE.MeshStandardMaterial({ color: 0xe6e2d8, roughness: 0.6 }));
    pole.position.set(ux, 1.3, uz);
    pole.rotation.z = (umbRng() - 0.5) * 0.25;
    scene.add(pole);
    const umbrella = new THREE.Mesh(new THREE.ConeGeometry(1.7, 0.65, 10), new THREE.MeshStandardMaterial({ color: col, roughness: 0.8 }));
    umbrella.position.set(ux, 2.6, uz);
    umbrella.rotation.z = pole.rotation.z;
    scene.add(umbrella);
    const towel = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.9), new THREE.MeshStandardMaterial({ color: i % 2 ? 0xf3e3c3 : 0x3d7f91, roughness: 0.95 }));
    towel.rotation.x = -Math.PI / 2;
    towel.rotation.z = umbRng() * 3;
    towel.position.set(ux + 1.2, 0.035, uz + 0.5);
    scene.add(towel);
  }

  // ------------------------------------------------------------ arches/signs
  function addArchSign({ axis, roadCenter, along, texture, signW, signH, postH, signY, postColor = 0x262a2e, frameColor = 0x262a2e }) {
    const group = new THREE.Group();
    const postMat = new THREE.MeshStandardMaterial({ color: postColor, roughness: 0.5, metalness: 0.45 });
    const frameMat = new THREE.MeshStandardMaterial({ color: frameColor, roughness: 0.5, metalness: 0.35 });
    const span = 21.6;
    if (axis === 'x') {
      // road runs along X; arch plane is YZ at x = along
      group.position.set(along, 0, roadCenter);
      for (const sz of [-1, 1]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.75, postH, 0.75), postMat);
        post.position.set(0, postH / 2, sz * (span / 2 - 0.6));
        post.castShadow = true;
        group.add(post);
        addCollider(along, roadCenter + sz * (span / 2 - 0.6), 0.4, 0.4);
      }
      const truss = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.45, span + 0.8), frameMat);
      truss.position.set(0, signY + signH / 2 + 0.35, 0);
      group.add(truss);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.28, signH + 0.35, signW + 0.35), frameMat);
      back.position.set(0.08, signY, 0);
      group.add(back);
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(signW, signH), new THREE.MeshBasicMaterial({ map: texture, side: THREE.FrontSide, toneMapped: true }));
      sign.rotation.y = Math.PI / 2;
      sign.position.set(0.24, signY, 0);
      group.add(sign);
      const sign2 = sign.clone();
      sign2.rotation.y = -Math.PI / 2;
      sign2.position.x = -0.08;
      group.add(sign2);
    } else {
      // road runs along Z; arch plane is XY at z = along
      group.position.set(roadCenter, 0, along);
      for (const sx of [-1, 1]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.75, postH, 0.75), postMat);
        post.position.set(sx * (span / 2 - 0.6), postH / 2, 0);
        post.castShadow = true;
        group.add(post);
        addCollider(roadCenter + sx * (span / 2 - 0.6), along, 0.4, 0.4);
      }
      const truss = new THREE.Mesh(new THREE.BoxGeometry(span + 0.8, 0.45, 0.9), frameMat);
      truss.position.set(0, signY + signH / 2 + 0.35, 0);
      group.add(truss);
      const back = new THREE.Mesh(new THREE.BoxGeometry(signW + 0.35, signH + 0.35, 0.28), frameMat);
      back.position.set(0, signY, 0);
      group.add(back);
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(signW, signH), new THREE.MeshBasicMaterial({ map: texture, side: THREE.FrontSide, toneMapped: true }));
      sign.position.set(0, signY, 0.22);
      group.add(sign);
    }
    scene.add(group);
  }

  // Rodeo Drive arch (road x=0 runs north-south; front faces south toward drivers coming from z>0)
  addArchSign({
    axis: 'z', roadCenter: 0, along: -38, texture: T.rodeoSignTexture(),
    signW: 18.5, signH: 4.6, postH: 8.0, signY: 8.8, postColor: 0x1b1815, frameColor: 0x2a241d,
  });
  // Hollywood & Vine arch (road z=-385 runs east-west)
  {
    const tex = T.signTexture({ text: 'HOLLYWOOD', w: 1024, h: 192, bg: '#17171d', color: '#ffd86b', border: '#e0564a', sub: 'WALK OF FAME', subColor: '#f5ecdc', font: '900 128px "Arial Narrow", Impact, sans-serif' });
    addArchSign({ axis: 'x', roadCenter: -385, along: -72, texture: tex, signW: 19, signH: 4.8, postH: 8.0, signY: 8.9, postColor: 0x1b1c22, frameColor: 0x282a31 });
  }
  // Koreatown neon arch (road z=165 runs east-west)
  {
    const tex = T.signTexture({ text: 'KOREATOWN', w: 1024, h: 192, bg: '#100d1a', color: '#ff7ac8', border: '#54e3ee', sub: 'WILSHIRE  ·  LOS ANGELES', subColor: '#ffe27a', font: '900 128px "Arial Narrow", Impact, sans-serif', glow: '#ff5cc0' });
    addArchSign({ axis: 'x', roadCenter: 165, along: 176, texture: tex, signW: 19, signH: 4.8, postH: 8.0, signY: 8.9, postColor: 0x14131c, frameColor: 0x20202c });
  }
  // Arts District arch (road x=220 runs north-south)
  {
    const tex = T.signTexture({ text: 'ARTS DISTRICT', w: 1024, h: 192, bg: '#1a1b1e', color: '#f6e6c4', border: '#e0a646', sub: 'BREWERIES · GALLERIES · MURALS', subColor: '#e0a646', font: '900 118px "Arial Narrow", Impact, sans-serif' });
    addArchSign({ axis: 'z', roadCenter: 220, along: 320, texture: tex, signW: 19, signH: 4.8, postH: 8.0, signY: 8.9, postColor: 0x22201e, frameColor: 0x3a322a });
  }

  // Walk of Fame star strips on Hollywood Blvd
  {
    const starTex = T.starTileTexture();
    const g1 = new THREE.PlaneGeometry(424, 4.4);
    g1.rotateX(-Math.PI / 2);
    const uv = g1.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * 424) / 4.4, uv.getY(i));
    const starMat = new THREE.MeshStandardMaterial({ map: starTex, roughness: 0.75, metalness: 0.1, envMapIntensity: 0.5 });
    for (const zz of [-385 + 11.9, -385 - 11.9]) {
      const strip = new THREE.Mesh(g1, starMat);
      strip.position.set(-112, GROUND_Y + 0.018, zz);
      strip.receiveShadow = true;
      scene.add(strip);
    }
  }

  // ------------------------------------------------------------ palms
  const palmPositions = [];
  const palmRng = mulberry32(4242);
  const addPalm = (x, z, s = 1) => {
    for (const p of palmPositions) {
      if (Math.abs(p.x - x) < 2 && Math.abs(p.z - z) < 2) return;
    }
    palmPositions.push({ x, z, s: s * (0.78 + palmRng() * 0.5), rot: palmRng() * Math.PI * 2, lean: (palmRng() - 0.5) * 0.12 });
  };
  // coast highway west and east sides
  for (let z = -470; z <= 480; z += 32) {
    if (Math.abs(z - PIER_Z) > 15) addPalm(COAST_X - 11.7, z, 1.06);
  }
  for (let z = -452; z <= 480; z += 38) {
    if (Math.abs(z - PIER_Z) > 15) addPalm(COAST_X + 11.8, z, 1.0);
  }
  // Santa Monica Blvd (z=55) palm rows – right by the spawn point
  for (let x = -300; x <= 90; x += 28) {
    addPalm(x, 55 - 11.9, 1.02);
    addPalm(x + 14, 55 + 11.9, 1.0);
  }
  // Hollywood Blvd
  for (let x = -320; x <= 100; x += 30) {
    addPalm(x, -385 - 12.2, 1.04);
    addPalm(x + 15, -385 + 12.2, 1.02);
  }
  // Rodeo Drive
  for (let z = -330; z <= -40; z += 25) {
    addPalm(-11.9, z, 1.04);
    addPalm(11.9, z + 12, 1.04);
  }
  // Beverly Hills / mid-city rows
  for (let z = -320; z <= 0; z += 44) {
    addPalm(-110 - 12, z, 1.0);
    addPalm(110 + 12, z + 18, 1.0);
  }
  for (let x = -300; x <= 60; x += 46) {
    addPalm(x, -165 - 11.9, 1.0);
    addPalm(x, 165 - 11.9, 1.0);
  }
  // Downtown boulevard (z=-55)
  for (let x = 130; x <= 530; x += 54) {
    addPalm(x, -55 + 11.8, 1.04);
    addPalm(x + 26, -55 - 11.8, 1.04);
  }
  // Koreatown / Arts / Culver scatter
  for (let z = 140; z <= 470; z += 58) {
    addPalm(220 - 11.9, z, 0.95);
    addPalm(110 + 11.9, z + 22, 0.95);
  }
  for (let x = -100; x <= 80; x += 46) {
    addPalm(x, 275 - 11.9, 0.95);
    addPalm(x + 20, 385 - 11.9, 0.95);
  }
  // beach / boardwalk palms
  for (let z = 178; z <= 490; z += 44) {
    addPalm(-474 - (z % 3) * 4, z + (z % 5) * 1.5, 1.08);
  }
  for (let x = 130; x <= 530; x += 62) {
    addPalm(x, 275 - 11.9, 0.95);
    addPalm(x + 24, 495 - 11.9, 0.98);
  }

  // build merged palm geometry (low-poly diamond fronds)
  function buildPalmGeometry() {
    const geos = [];
    const paint = (geo, colorFn) => {
      const pos = geo.attributes.position;
      const nor = geo.attributes.normal;
      const colors = new Float32Array(pos.count * 3);
      const c = new THREE.Color();
      for (let i = 0; i < pos.count; i++) {
        colorFn(i, c, pos, nor);
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      if (geo.attributes.uv) geo.deleteAttribute('uv');
      return geo;
    };
    const trunkH = 8.6;
    const trunk = new THREE.CylinderGeometry(0.16, 0.32, trunkH, 7, 10, false);
    trunk.translate(0, trunkH / 2, 0);
    paint(trunk, (i, c, pos) => {
      const y = pos.getY(i);
      const band = 0.5 + 0.5 * Math.sin(y * 7.0);
      c.setRGB(0.27 + band * 0.08, 0.2 + band * 0.05, 0.13 + band * 0.03);
    });
    geos.push(trunk);
    // crown bulge
    const crown = new THREE.IcosahedronGeometry(0.48, 0);
    crown.translate(0, trunkH - 0.1, 0);
    paint(crown, (i, c) => c.setRGB(0.24, 0.22, 0.12));
    geos.push(crown);

    const nFronds = 15;
    for (let f = 0; f < nFronds; f++) {
      const a = (f / nFronds) * Math.PI * 2 + palmRng() * 0.25;
      const len = 3.3 + palmRng() * 0.8;
      const lift = 0.9 + palmRng() * 0.7;
      const droop = 2.3 + palmRng() * 0.8;
      const dirX = Math.cos(a);
      const dirZ = Math.sin(a);
      const sideX = -dirZ;
      const sideZ = dirX;
      const segs = 12;
      const positions = [];
      const colors = [];
      const indices = [];
      const baseY = trunkH + 0.15;
      for (let s = 0; s <= segs; s++) {
        const t = s / segs;
        const cx0 = dirX * (0.3 + t * len);
        const cz0 = dirZ * (0.3 + t * len);
        const cy0 = baseY + lift * t - droop * t * t;
        // leaflet serration
        const env = Math.sin(Math.PI * Math.min(1, t * 1.06)) ** 0.55;
        const tooth = 0.55 + 0.45 * Math.abs(Math.sin(t * Math.PI * 6.5 + f));
        const hw = 0.56 * env * tooth;
        const fold = 0.12 * env;
        // 3 verts across: left, mid (lower), right
        positions.push(cx0 + sideX * hw, cy0 + fold, cz0 + sideZ * hw);
        positions.push(cx0, cy0, cz0);
        positions.push(cx0 - sideX * hw, cy0 + fold, cz0 - sideZ * hw);
        const gBase = 0.3 + t * 0.1;
        const dark = s % 2 === 0 ? 0.82 : 1.0;
        colors.push(0.11 * dark, gBase * 0.78 * dark, 0.085 * dark);
        colors.push(0.14, gBase * 0.88, 0.08);
        colors.push(0.11 * dark, gBase * 0.78 * dark, 0.085 * dark);
      }
      for (let s = 0; s < segs; s++) {
        const o = s * 3;
        indices.push(o, o + 1, o + 3, o + 1, o + 4, o + 3);
        indices.push(o + 1, o + 2, o + 4, o + 2, o + 5, o + 4);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      g.setIndex(indices);
      g.computeVertexNormals();
      geos.push(g);
    }
    // merge manually since attribute sets are now identical (position, normal, color)
    let totalVerts = 0;
    let totalIndices = 0;
    for (const g of geos) {
      totalVerts += g.attributes.position.count;
      totalIndices += g.index ? g.index.count : g.attributes.position.count;
    }
    const pos = new Float32Array(totalVerts * 3);
    const nor = new Float32Array(totalVerts * 3);
    const col = new Float32Array(totalVerts * 3);
    const idx = new Uint32Array(totalIndices);
    let vo = 0;
    let io = 0;
    for (const g of geos) {
      const gp = g.attributes.position;
      const gn = g.attributes.normal;
      const gc = g.attributes.color;
      pos.set(gp.array, vo * 3);
      nor.set(gn.array, vo * 3);
      col.set(gc.array, vo * 3);
      if (g.index) {
        for (let k = 0; k < g.index.count; k++) idx[io + k] = g.index.getX(k) + vo;
        io += g.index.count;
      } else {
        for (let k = 0; k < gp.count; k++) idx[io + k] = k + vo;
        io += gp.count;
      }
      vo += gp.count;
    }
    const merged = new THREE.BufferGeometry();
    merged.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    merged.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    merged.setAttribute('color', new THREE.BufferAttribute(col, 3));
    merged.setIndex(new THREE.BufferAttribute(idx, 1));
    merged.computeBoundingSphere();
    return merged;
  }

  const palmGeo = buildPalmGeometry();
  const palmMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0.02, side: THREE.DoubleSide, envMapIntensity: 0.35 });
  const palms = new THREE.InstancedMesh(palmGeo, palmMat, palmPositions.length);
  palms.castShadow = true;
  palms.receiveShadow = false;
  palmPositions.forEach((p, i) => {
    dummy.position.set(p.x, GROUND_Y + 0.005, p.z);
    dummy.rotation.set(p.lean, p.rot, p.lean * 0.6);
    dummy.scale.set(p.s, p.s, p.s);
    dummy.updateMatrix();
    palms.setMatrixAt(i, dummy.matrix);
    if (p.x > -535) addCollider(p.x, p.z, 0.34, 0.34);
  });
  palms.instanceMatrix.needsUpdate = true;
  scene.add(palms);

  // ------------------------------------------------------------ street lamps (instanced)
  function buildLampPoleGeo() {
    const parts = [];
    const pole = new THREE.CylinderGeometry(0.075, 0.11, 6.8, 7);
    pole.translate(0, 3.4, 0);
    parts.push(pole);
    const arm = new THREE.BoxGeometry(0.08, 0.08, 1.8);
    arm.translate(0, 6.95, 0.85);
    parts.push(arm);
    const brace = new THREE.BoxGeometry(0.06, 0.06, 1.15);
    brace.rotateX(-0.65);
    brace.translate(0, 6.6, 0.45);
    parts.push(brace);
    // merge by concatenating positions/normals through BufferGeometryUtils-free approach (non-indexed)
    const nonIndexed = parts.map((g) => (g.index ? g.toNonIndexed() : g));
    let count = 0;
    nonIndexed.forEach((g) => (count += g.attributes.position.count));
    const pos = new Float32Array(count * 3);
    const nor = new Float32Array(count * 3);
    let o = 0;
    for (const g of nonIndexed) {
      pos.set(g.attributes.position.array, o * 3);
      nor.set(g.attributes.normal.array, o * 3);
      o += g.attributes.position.count;
    }
    const out = new THREE.BufferGeometry();
    out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    return out;
  }
  const lampPositions = [];
  for (const x of ROAD_X) {
    for (const z of ROAD_Z) {
      lampPositions.push({ x: x + 10.6, z: z + 10.6, rot: -Math.PI * 0.75 });
      lampPositions.push({ x: x - 10.6, z: z - 10.6, rot: Math.PI * 0.25 });
    }
  }
  const lampPoles = new THREE.InstancedMesh(buildLampPoleGeo(), metalDark, lampPositions.length);
  const lampHeadGeo = new RoundedBoxGeometry(0.3, 0.14, 0.7, 2, 0.05);
  const lampHeads = new THREE.InstancedMesh(lampHeadGeo, new THREE.MeshBasicMaterial({ color: 0xffe1ae, toneMapped: false }), lampPositions.length);
  lampPositions.forEach((p, i) => {
    dummy.position.set(p.x, GROUND_Y, p.z);
    dummy.rotation.set(0, p.rot, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    lampPoles.setMatrixAt(i, dummy.matrix);
    const lx = p.x + Math.sin(p.rot) * 1.7;
    const lz = p.z + Math.cos(p.rot) * 1.7;
    dummy.position.set(lx, GROUND_Y + 6.86, lz);
    dummy.rotation.set(0, p.rot, 0);
    dummy.updateMatrix();
    lampHeads.setMatrixAt(i, dummy.matrix);
  });
  lampPoles.instanceMatrix.needsUpdate = true;
  lampHeads.instanceMatrix.needsUpdate = true;
  scene.add(lampPoles);
  scene.add(lampHeads);

  // ------------------------------------------------------------ landmark markers
  const landmarkGroups = [];
  const makeBadgeTexture = (lm) => {
    const W = 512;
    const H = 256;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const x = c.getContext('2d');
    // rounded dark glass card
    x.clearRect(0, 0, W, H);
    const r = 34;
    x.beginPath();
    x.moveTo(24 + r, 22);
    x.arcTo(W - 24, 22, W - 24, H - 22, r);
    x.arcTo(W - 24, H - 22, 24, H - 22, r);
    x.arcTo(24, H - 22, 24, 22, r);
    x.arcTo(24, 22, W - 24, 22, r);
    x.closePath();
    const bg = x.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, 'rgba(18,22,28,0.88)');
    bg.addColorStop(1, 'rgba(10,12,16,0.88)');
    x.fillStyle = bg;
    x.fill();
    x.strokeStyle = '#f6c866';
    x.lineWidth = 5;
    x.stroke();
    // star badge
    x.save();
    x.translate(92, 128);
    x.fillStyle = '#f6c866';
    x.beginPath();
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 ? 24 : 52;
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      x.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
    }
    x.closePath();
    x.fill();
    x.restore();
    x.textAlign = 'left';
    x.textBaseline = 'middle';
    x.fillStyle = '#f8ecd4';
    x.font = '700 22px Arial, sans-serif';
    x.fillStyle = '#f6c866';
    x.fillText(lm.tag.toUpperCase(), 165, 68);
    x.fillStyle = '#fff8ea';
    const words = lm.name.split(' ');
    let fs = words.length > 2 ? 58 : 64;
    x.font = `900 ${fs}px "Arial Narrow", Impact, sans-serif`;
    // wrap into max 2 lines
    const lines = [];
    let line = '';
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (x.measureText(test).width > 320 && line) {
        lines.push(line);
        line = w;
      } else line = test;
    }
    if (line) lines.push(line);
    const startY = lines.length > 1 ? 122 : 136;
    lines.forEach((l, i) => x.fillText(l, 165, startY + i * 58));
    x.fillStyle = '#c8d1dc';
    x.font = '600 22px Arial, sans-serif';
    x.fillText('DISCOVER  +$500', 165, 208);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  };

  for (const lm of LANDMARKS) {
    const group = new THREE.Group();
    group.position.set(lm.x, 0.06, lm.z);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xffc95a, toneMapped: false });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.2, 8, 52), ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.16;
    group.add(ring);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(4.6, 0.08, 6, 40), new THREE.MeshBasicMaterial({ color: 0xfff0c2, toneMapped: false }));
    ring2.rotation.x = Math.PI / 2;
    ring2.position.y = 0.16;
    group.add(ring2);
    // glow disc
    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(5.4, 40),
      new THREE.MeshBasicMaterial({ map: T.glowTexture('#ffb347'), transparent: true, opacity: 0.34, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }),
    );
    disc.rotation.x = -Math.PI / 2;
    disc.position.y = 0.1;
    group.add(disc);
    const badge = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeBadgeTexture(lm), transparent: true, depthWrite: false, depthTest: true, toneMapped: false }));
    badge.scale.set(10.5, 5.25, 1);
    badge.position.y = 6.6;
    group.add(badge);
    // light pillar
    const pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.5, 3.6, 15, 16, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xffc45a, transparent: true, opacity: 0.1, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false }),
    );
    pillar.position.y = 7.5;
    group.add(pillar);
    scene.add(group);
    landmarkGroups.push({ group, ring, ring2, badge, lm, collected: false });
  }

  // ------------------------------------------------------------ shared dummy for updates
  void occluders;
  void PIER_END;

  function update(dt, elapsed, playerPos) {
    oceanMat.uniforms.uTime.value = elapsed;
    spin.rotation.x = elapsed * 0.24;
    for (const g of gondolas) g.rotation.x = -spin.rotation.x;
    // gently pulse landmark markers
    for (let i = 0; i < landmarkGroups.length; i++) {
      const g = landmarkGroups[i];
      if (g.collected) continue;
      g.badge.position.y = 6.6 + Math.sin(elapsed * 2.2 + i) * 0.25;
      g.ring.rotation.z = elapsed * 0.5 + i;
      g.ring2.rotation.z = -elapsed * 0.8;
      const s = 1 + Math.sin(elapsed * 2.6 + i * 1.3) * 0.04;
      g.group.scale.set(s, 1, s);
    }
    cloudMats.forEach((s, i) => {
      s.position.x += dt * (0.7 + (i % 3) * 0.25);
      if (s.position.x > 1600) s.position.x = -1800;
    });
    if (playerPos) {
      sun.position.copy(playerPos).addScaledVector(sunDir, 230);
      sun.target.position.set(playerPos.x, 0, playerPos.z);
      sun.target.updateMatrixWorld();
    }
  }

  return {
    colliders,
    landmarkGroups,
    sun,
    sunDir,
    sky,
    oceanMat,
    mulberry32,
    update,
    heroBlocks: HERO,
    stats: {
      palms: palmPositions.length,
      buildings: undefined,
      lamps: lampPositions.length,
      billboards: billboardCount,
    },
  };
}
