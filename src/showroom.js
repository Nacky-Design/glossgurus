import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const MODEL = '/assets/3d/gg-suv-prototype.glb';
const vector = (xyz) => new THREE.Vector3(...xyz);
const clamp = THREE.MathUtils.clamp;

const desktopPath = [
  [0, 0.87, 11.4, 2.5, 2.03],
  [.06, 0.85, 10.7, 2.38, 1.88],
  [.23, 0.77, 7.1, 2.14, .98],
  [.29, 0.50, 6.4, 2.18, .97],
  [.43, 0.46, 6.34, 2.19, .97],
  [.55, 1.40, 6.2, 1.72, .95],
  [.65, 1.47, 6.13, 1.68, .94],
  [.75, 1.04, 6.1, 3.15, 1.16],
  [.87, 1.02, 6.03, 3.17, 1.16],
  [1, 0.86, 7.1, 2.63, 1.02],
];

const mobilePath = [
  [0, 0.86, 11.4, 2.5, 2.5],
  [.2, 0.89, 10.8, 2.4, 2.1],
  [.54, 0.78, 9.0, 2.15, 1.1],
  [.78, 0.61, 8.7, 2.2, 1.04],
  [1, 0.57, 8.7, 2.34, 1.04],
];

function samplePath(path, progress) {
  const end = path.findIndex(([stop]) => stop >= progress);
  if (end < 1) return path[0].slice(1);
  const [from, startAngle, startDistance, startHeight, startTarget] = path[end - 1];
  const [to, endAngle, endDistance, endHeight, endTarget] = path[end];
  const t = THREE.MathUtils.smoothstep(progress, from, to);
  return [
    THREE.MathUtils.lerp(startAngle, endAngle, t),
    THREE.MathUtils.lerp(startDistance, endDistance, t),
    THREE.MathUtils.lerp(startHeight, endHeight, t),
    THREE.MathUtils.lerp(startTarget, endTarget, t),
  ];
}

function lightbox(scene, size, position, rotation, intensity) {
  const source = new THREE.Mesh(
    new THREE.PlaneGeometry(...size),
    new THREE.MeshBasicMaterial({ color: new THREE.Color().setScalar(intensity), side: THREE.DoubleSide }),
  );
  source.position.set(...position);
  source.rotation.set(...rotation);
  scene.add(source);
}

function studioReflections(renderer) {
  const lights = new THREE.Scene();
  lights.background = new THREE.Color('#909bad');
  lightbox(lights, [14, 3.5], [0, 6, 0], [Math.PI / 2, 0, 0], 4);
  lightbox(lights, [11, .55], [0, 5, -4], [Math.PI / 2, 0, 0], 5);
  lightbox(lights, [11, 1], [0, 5, 4], [Math.PI / 2, 0, 0], 3.1);
  lightbox(lights, [9, 2.6], [-5, 2.8, 0], [0, Math.PI / 2, 0], 2.7);
  lightbox(lights, [8, 1.6], [6, 2.7, 0], [0, Math.PI / 2, 0], 2);
  lightbox(lights, [5, .7], [0, 1.4, 6], [0, 0, 0], 1.9);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const reflections = pmrem.fromScene(lights, .032, .1, 40);
  pmrem.dispose();
  lights.traverse((object) => {
    object.geometry?.dispose();
    object.material?.dispose();
  });
  return reflections;
}

function addArchitecture(scene) {
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(70, 70),
    new THREE.MeshStandardMaterial({ color: '#9faab7', roughness: .38, metalness: .23, envMapIntensity: .63 }),
  );
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  const wall = new THREE.MeshStandardMaterial({ color: '#e3e8ef', roughness: .94, envMapIntensity: .6 });
  const panel = new THREE.MeshStandardMaterial({ color: '#e7ebf0', roughness: .95, envMapIntensity: .62 });
  const seam = new THREE.MeshBasicMaterial({ color: '#aeb8c3' });

  function slab(size, position, material) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
    mesh.position.set(...position);
    scene.add(mesh);
  }

  for (let index = -4; index <= 4; index++) {
    const span = index * 3.4;
    slab([3.376, 7.1, .24], [span, 3.55, -11], index % 2 ? wall : panel);
    slab([.24, 7.1, 3.376], [-13.8, 3.55, span], index % 2 ? panel : wall);
    slab([.24, 7.1, 3.376], [13.8, 3.55, span], index % 2 ? wall : panel);
    slab([.011, .003, 27], [span, .002, 0], seam);
    slab([27, .003, .011], [0, .002, span], seam);
  }
  slab([27.5, .4, 27], [0, 7.25, 0], wall);
  slab([27.4, .1, .12], [0, 3.18, -10.83], seam);
  slab([.12, .1, 27.4], [-13.65, 3.18, 0], seam);
  slab([.12, .1, 27.4], [13.65, 3.18, 0], seam);
  for (const z of [-7.5, -2.5, 2.5, 7.5]) {
    slab([12, .075, .105], [0, 6.58, z], seam);
    lightbox(scene, [11.9, .085], [0, 6.536, z], [Math.PI / 2, 0, 0], 3.4);
    for (const x of [-5.96, 5.96]) {
      slab([.105, .075, 2.7], [x, 6.58, z + 1.35], seam);
      lightbox(scene, [.085, 2.7], [x, 6.536, z + 1.35], [Math.PI / 2, 0, 0], 3.4);
    }
  }
  lightbox(scene, [26, .055], [0, 3.18, -10.74], [0, 0, 0], 2.4);
  lightbox(scene, [26, .055], [-13.54, 3.18, 0], [0, Math.PI / 2, 0], 2.4);
  lightbox(scene, [26, .055], [13.54, 3.18, 0], [0, Math.PI / 2, 0], 2.4);
}

function addDetailingEquipment(scene) {
  const paint = (color, roughness = .6, metalness = .12) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness, envMapIntensity: .55 });
  const graphite = paint('#343d48');
  const black = paint('#151c24');
  const handles = paint('#aab5c2', .35, .66);
  const glass = paint('#a1b0bf', .34, .24);
  const bottles = ['#e0e8eb', '#8ba0a7', '#a68d76', '#d0d9e0'].map((color) => paint(color));
  const bottle = new THREE.CylinderGeometry(.085, .102, .25, 10);
  const cap = new THREE.CylinderGeometry(.039, .039, .065, 8);
  const tire = new THREE.CylinderGeometry(.083, .083, .054, 12);
  const box = new THREE.BoxGeometry(1, 1, 1);

  function block(parent, material, size, position) {
    const mesh = new THREE.Mesh(box, material);
    mesh.scale.set(...size);
    mesh.position.set(...position);
    parent.add(mesh);
  }
  function place(parent, geometry, material, position) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...position);
    parent.add(mesh);
    return mesh;
  }
  function supply(parent, x, y, z, index) {
    place(parent, bottle, bottles[index % bottles.length], [x, y + .125, z]);
    place(parent, cap, black, [x, y + .279, z]);
    block(parent, black, [.084, .086, .012], [x, y + .123, z + .087]);
  }

  const bench = new THREE.Group();
  bench.position.set(1.2, 0, -8.2);
  scene.add(bench);
  for (const x of [-2, -.68, .64, 1.96]) {
    block(bench, graphite, [1.26, 1.03, .7], [x, .58, 0]);
    block(bench, black, [1.17, .078, .63], [x, .039, 0]);
    for (let row = 0; row < 3; row++) {
      const y = .25 + row * .295;
      block(bench, black, [1.21, .257, .04], [x, y, .37]);
      block(bench, handles, [.32, .024, .035], [x, y + .045, .402]);
    }
  }
  block(bench, graphite, [5.38, .095, .88], [0, 1.13, 0]);
  block(bench, black, [5.33, 1.28, .12], [0, 1.92, -.55]);
  for (const y of [1.44, 1.99]) {
    block(bench, graphite, [2.65, .055, .3], [1.25, y, -.36]);
    for (let i = 0; i < 9; i++) supply(bench, .13 + i * .268, y + .028, -.34, i);
  }
  for (let i = 0; i < 4; i++) {
    const x = -2.1 + i * .49;
    block(bench, graphite, [.14, .45, .15], [x, 1.88, -.43]);
    const pad = place(bench, tire, bottles[i], [x, 2.11, -.32]);
    pad.scale.setScalar(1.65);
    pad.rotation.x = Math.PI / 2;
  }

  const partition = new THREE.Group();
  partition.position.set(-5.05, 0, -7.93);
  scene.add(partition);
  for (let i = -1; i <= 1; i++) {
    block(partition, glass, [1.31, 2.84, .073], [i * 1.38, 1.5, 0]);
    block(partition, handles, [.045, 2.98, .119], [i * 1.38 - .69, 1.5, .02]);
  }
  block(partition, handles, [.05, 2.98, .119], [2.07, 1.5, .02]);
  for (const y of [.04, 1.07, 2.98]) block(partition, handles, [4.19, .05, .11], [0, y, .025]);

  const trolley = new THREE.Group();
  trolley.position.set(-5.5, 0, -1.45);
  trolley.rotation.y = -.20;
  scene.add(trolley);
  for (const x of [-.52, .52]) {
    for (const z of [-.27, .27]) {
      block(trolley, graphite, [.044, 1.01, .044], [x, .57, z]);
      place(trolley, tire, black, [x, .085, z]).rotation.x = Math.PI / 2;
    }
  }
  for (const y of [.24, .62, 1.0]) block(trolley, graphite, [1.11, .05, .62], [0, y, 0]);
  for (let i = 0; i < 4; i++) supply(trolley, -.38 + i * .245, 1.025, -.03, i);
  for (let i = 0; i < 3; i++) block(trolley, bottles[3], [.4, .034, .27], [-.23, .666 + i * .033, 0]);

  for (const x of [-8, -2.7, 5.05, 8]) {
    lightbox(scene, [.075, 3.02], [x, 1.86, -8.47], [0, 0, 0], 2.9);
  }
}

function addContactShadow(scene) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(64, 64, 8, 64, 64, 63);
  gradient.addColorStop(0, 'rgba(22,27,34,0.72)');
  gradient.addColorStop(.45, 'rgba(22,27,34,0.52)');
  gradient.addColorStop(.78, 'rgba(22,27,34,0.18)');
  gradient.addColorStop(1, 'rgba(22,27,34,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(4.1, 6.4),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = .012;
  scene.add(shadow);
}

function refineMaterials(car) {
  const updated = new Map();
  car.traverse((node) => {
    if (!node.isMesh) return;
    const original = node.material;
    if (node.geometry.index && !node.geometry.hasAttribute('normal')) {
      node.geometry.computeVertexNormals();
      original.flatShading = false;
    }
    if (node.name.startsWith('Front_Grille_Bar')) {
      node.visible = false;
      return;
    }
    if (!updated.has(original)) {
      let material = original;
      if (original.name === 'GraphitePearlPaint') {
        material = new THREE.MeshPhysicalMaterial({
          color: '#43546a', metalness: .47, roughness: .33,
          clearcoat: .43, clearcoatRoughness: .34, envMapIntensity: .69, side: THREE.DoubleSide,
        });
      }
      if (original.name === 'BlueGraphiteGlass') {
        material = new THREE.MeshPhysicalMaterial({
          color: '#182433', roughness: .27, metalness: .19,
          clearcoat: .15, envMapIntensity: .52, side: THREE.DoubleSide,
        });
      }
      if (original.name === 'PirelliGenericNoBrandRubber') {
        material.color.set('#161b22');
        material.envMapIntensity = .54;
      }
      if (original.name === 'GlossBlackTrim' || original.name === 'AirIntakeGrille') {
        material.color.set('#111820');
        material.roughness = .52;
      }
      if (original.name === 'BrushedSilverAlloy' || original.name === 'Chrome') {
        material.color.set('#a6adba');
        material.roughness = .35;
        material.envMapIntensity = .82;
      }
      if (original.name === 'HeadlampWhite') {
        material.emissive.set('#d7eaff');
        material.emissiveIntensity = .55;
      }
      updated.set(original, material);
    }
    node.material = updated.get(original);
  });
}

export async function createShowroom(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'low-power' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  const gl = renderer.getContext();
  const debug = gl.getExtension('WEBGL_debug_renderer_info');
  const software = debug && /SwiftShader|llvmpipe/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL));
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#dce2ea');
  scene.fog = new THREE.FogExp2('#e4e9f0', .025);
  scene.environment = studioReflections(renderer).texture;
  scene.environmentIntensity = .88;
  scene.add(new THREE.HemisphereLight('#f1f5ff', '#919caa', 1.55));
  const key = new THREE.DirectionalLight('#fafcff', 2);
  key.position.set(1.2, 6, 3.2);
  scene.add(key);
  const accent = new THREE.PointLight('#e1eeff', 0, 5);
  scene.add(accent);
  addArchitecture(scene);
  addDetailingEquipment(scene);
  addContactShadow(scene);

  let car;
  try {
    car = (await new GLTFLoader().loadAsync(MODEL)).scene;
  } catch (error) {
    renderer.dispose();
    throw error;
  }
  refineMaterials(car);
  scene.add(car);

  const camera = new THREE.PerspectiveCamera(38, 1, .08, 75);
  const target = new THREE.Vector3();
  const destination = new THREE.Vector3();
  const aim = new THREE.Vector3();
  const work = new THREE.Vector3();
  const point = new THREE.Vector3();
  let idleAngle = 0;
  let firstFrame = true;
  let focused = null;
  let focusWeight = 0;

  function render({ width, height, compact, progress, dt, idle, focus }) {
    const density = Math.min(window.devicePixelRatio || 1, software ? .76 : compact ? 1.35 : 1.4);
    const pixelWidth = Math.round(width * density);
    const pixelHeight = Math.round(height * density);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      renderer.setSize(pixelWidth, pixelHeight, false);
    }
    camera.aspect = width / height;
    camera.fov = compact ? 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(37) / 2) / Math.min(camera.aspect, .85)) * 180 / Math.PI : 36;
    camera.updateProjectionMatrix();

    const [baseAngle, distance, elevation, aimY] = samplePath(compact ? mobilePath : desktopPath, progress);
    if (idle) idleAngle += dt * .32;
    const idleOffset = Math.sin(idleAngle) * .20 * (1 - THREE.MathUtils.smoothstep(progress, 0, .23));
    const angle = baseAngle + idleOffset;
    destination.set(Math.sin(angle) * distance, elevation, Math.cos(angle) * distance);
    aim.set(0, aimY, 0);

    if (focus) focused = focus;
    focusWeight = THREE.MathUtils.damp(focusWeight, focus ? 1 : 0, 8, dt);
    if (focused && focusWeight > .001) {
      destination.lerp(focused.position, focusWeight);
      aim.lerp(focused.anchor, focusWeight);
      accent.position.copy(focused.position);
    }
    accent.intensity = 7 * focusWeight;
    const damping = firstFrame ? 1 : 1 - Math.exp(-13 * dt);
    camera.position.lerp(destination, damping);
    target.lerp(aim, damping);
    camera.lookAt(target);
    camera.updateMatrixWorld();
    renderer.render(scene, camera);
    firstFrame = false;
  }

  function project(detail) {
    const world = detail.anchor;
    const frontFacing = work.subVectors(camera.position, world).normalize().dot(detail.normal) > .07;
    point.copy(world).project(camera);
    return { x: (point.x + 1) / 2, y: (1 - point.y) / 2, visible: frontFacing && point.z < 1 };
  }

  return { render, project, vector };
}
