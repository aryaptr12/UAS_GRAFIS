// ============================================================
// Museum Alam Digital Indonesia – main.js
// Three.js First-Person Interactive Wildlife Museum
// ============================================================
import * as THREE from 'three';
import { PointerLockControls } from 'three/examples/jsm/controls/PointerLockControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

// ─── GLTF MODEL PATHS ────────────────────────────────────────
// Taruh file .glb di assets/models/animals/
// Kalau file tidak ada, otomatis pakai model prosedural
const ANIMAL_MODELS = {
  0: './assets/models/animals/komodo.glb',
  1: './assets/models/animals/tiger.glb',
  2: './assets/models/animals/rhino.glb',
  3: './assets/models/animals/orangutan.glb',
  4: './assets/models/animals/eagle.glb',
  5: './assets/models/animals/anoa.glb',
};

// Scale penyesuaian per model (setelah load GLB, perlu disesuaikan)
const ANIMAL_MODEL_SCALE = {
  0: 1.0,   // komodo
  1: 0.015, // tiger – biasanya sketchfab besar
  2: 0.012, // rhino
  3: 0.012, // orangutan
  4: 0.01,  // eagle
  5: 0.012, // anoa
};

const gltfLoader = new GLTFLoader();

// ─── ANIMAL DATA ────────────────────────────────────────────
const ANIMALS = [
  {
    id: 0, zone: 'Zona 1', name: 'Komodo', scientific: 'Varanus komodoensis',
    statusClass: 'status-vu', statusText: 'Rentan (VU)',
    habitat: 'Savana kering, hutan tropis dataran rendah, pantai berpasir',
    sebaran: 'Pulau Komodo, Rinca, Flores, Gili Motang – NTT',
    makanan: 'Rusa, babi hutan, kerbau, bangkai hewan',
    umur: '30 tahun di alam liar',
    ciriKhas: 'Kadal terbesar di dunia, panjang hingga 3 meter, berat hingga 70 kg. Memiliki racun yang mencegah pembekuan darah mangsa.',
    ancaman: ['Hilang habitat', 'Perburuan liar', 'Pariwisata tak terkendali', 'Perubahan iklim'],
    pelestarian: ['Taman Nasional Komodo (UNESCO)', 'Pemantauan populasi', 'Larangan perburuan'],
    fakta: 'Komodo menggunakan lidah bercabangnya untuk mencium bau mangsa dari jarak 9,5 km!',
    color: 0x8B7355, position: new THREE.Vector3(-60, 0, -60)
  },
  {
    id: 1, zone: 'Zona 2', name: 'Harimau Sumatra', scientific: 'Panthera tigris sumatrae',
    statusClass: 'status-cr', statusText: 'Kritis (CR)',
    habitat: 'Hutan hujan tropis dataran rendah hingga pegunungan',
    sebaran: 'Pulau Sumatra – tersisa di hutan-hutan yang terfragmentasi',
    makanan: 'Rusa sambar, babi hutan, tapir, monyet',
    umur: '15–20 tahun di alam liar',
    ciriKhas: 'Harimau terkecil dan paling gelap. Garis hitam lebih rapat dibanding subspesies lain. Jantan dewasa mencapai 140 kg.',
    ancaman: ['Deforestasi perkebunan sawit', 'Perburuan ilegal', 'Konflik manusia-harimau', 'Perdagangan satwa liar'],
    pelestarian: ['Patroli anti-perburuan', 'Koridor hutan', 'Program breeding konservasi', 'SMART Patrol'],
    fakta: 'Populasi harimau sumatra hanya tersisa sekitar 400–600 ekor di alam liar – lebih sedikit dari penonton di bioskop kecil.',
    color: 0xFF8C00, position: new THREE.Vector3(60, 0, -60)
  },
  {
    id: 2, zone: 'Zona 3', name: 'Badak Jawa', scientific: 'Rhinoceros sondaicus',
    statusClass: 'status-cr', statusText: 'Kritis (CR)',
    habitat: 'Hutan hujan tropis dataran rendah dengan kubangan lumpur',
    sebaran: 'Hanya di Taman Nasional Ujung Kulon, Banten, Jawa Barat',
    makanan: 'Tunas pohon, buah-buahan, daun muda, rebung bambu',
    umur: '35–45 tahun',
    ciriKhas: 'Badak bercula satu dengan kulit berlipat seperti baju zirah. Merupakan mamalia darat paling langka di dunia.',
    ancaman: ['Letusan Gunung Krakatau', 'Spesies invasif Arenga palm', 'Perburuan cula', 'Penyakit'],
    pelestarian: ['TN Ujung Kulon (UNESCO)', 'Camera trap monitoring', 'Eradikasi tanaman invasif', 'Rencana second habitat'],
    fakta: 'Hanya sekitar 72 ekor Badak Jawa yang masih hidup – semua tinggal di satu tempat, menjadikannya sangat rentan kepunahan massal.',
    color: 0x696969, position: new THREE.Vector3(-60, 0, 60)
  },
  {
    id: 3, zone: 'Zona 4', name: 'Orangutan Sumatra', scientific: 'Pongo abelii',
    statusClass: 'status-cr', statusText: 'Kritis (CR)',
    habitat: 'Hutan hujan tropis primer dan sekunder',
    sebaran: 'Bagian utara Pulau Sumatra, terutama Provinsi Aceh',
    makanan: 'Buah-buahan (60%), daun, kulit kayu, serangga, telur burung',
    umur: '45–50 tahun di alam liar',
    ciriKhas: 'Primata arboreal terbesar di dunia. Jantan dewasa memiliki pipi lebar (flange) dan kantong suara. Sangat cerdas – menggunakan alat.',
    ancaman: ['Kebakaran & pembukaan hutan', 'Perkebunan sawit', 'Perburuan untuk peliharaan', 'Fragmentasi habitat'],
    pelestarian: ['Pusat rehabilitasi (Bukit Lawang)', 'Moratorium sawit', 'Patroli hutan', 'Edukasi masyarakat'],
    fakta: 'Orangutan berbagi 96,9% DNA dengan manusia. Betina hanya melahirkan setiap 7–9 tahun – reproduksi paling lambat di antara mamalia darat.',
    color: 0xCC4400, position: new THREE.Vector3(60, 0, 60)
  },
  {
    id: 4, zone: 'Zona 5', name: 'Elang Jawa', scientific: 'Nisaetus bartelsi',
    statusClass: 'status-en', statusText: 'Terancam (EN)',
    habitat: 'Hutan hujan tropis pegunungan, ketinggian 500–3000 mdpl',
    sebaran: 'Pulau Jawa – Gunung Salak, Halimun, Gede-Pangrango, Raung',
    makanan: 'Reptil, tikus, burung lain, kelelawar',
    umur: 'Hingga 30 tahun',
    ciriKhas: 'Burung lambang negara Indonesia (inspirasi Garuda). Jambul tegak yang khas, bentang sayap hingga 130 cm.',
    ancaman: ['Kehilangan hutan', 'Perburuan & perdagangan', 'Berkurangnya mangsa'],
    pelestarian: ['Kawasan konservasi Jawa Barat', 'Breeding program EJA', 'Kampanye anti-perburuan'],
    fakta: 'Elang Jawa diyakini menginspirasi lambang negara Garuda Pancasila. Pasangan elang ini setia seumur hidup kepada satu pasangan.',
    color: 0x8B4513, position: new THREE.Vector3(0, 0, -100)
  },
  {
    id: 5, zone: 'Zona 6', name: 'Anoa Dataran Rendah', scientific: 'Bubalus depressicornis',
    statusClass: 'status-en', statusText: 'Terancam (EN)',
    habitat: 'Hutan hujan tropis dataran rendah, dekat sumber air',
    sebaran: 'Endemik Sulawesi dan Pulau Buton',
    makanan: 'Rumput, pakis, buah hutan, ganggang',
    umur: '20–25 tahun',
    ciriKhas: 'Kerbau terkecil di dunia, tinggi hanya 60–100 cm. Tanduk lurus seperti belati. Sangat pemalu dan sulit ditemukan.',
    ancaman: ['Perburuan daging', 'Perusakan habitat', 'Konversi lahan'],
    pelestarian: ['Taman Nasional Bogani Nani Wartabone', 'Pemantauan populasi', 'Hukum perlindungan satwa'],
    fakta: 'Anoa sering disebut "kerbau kerdil". Bayi anoa memiliki bulu kekuningan yang akan berubah coklat gelap saat dewasa.',
    color: 0x4A3728, position: new THREE.Vector3(0, 0, 100)
  }
];

// ─── SCENE GLOBALS ──────────────────────────────────────────
let scene, camera, renderer, controls;
let clock = new THREE.Timer();
let keys = {};
let isPointerLocked = false;
let infoOpen = false;
let currentAnimal = null;

// Navigation state
let velocity = new THREE.Vector3();
const WALK_SPEED = 8;
const RUN_SPEED  = 18;
const PLAYER_HEIGHT = 1.7;

// Interaction
let nearbyAnimal = null;
let infoModeOrbit = false;
let orbitAngle  = 0;
let orbitRadius = 6;
let orbitTarget = new THREE.Vector3();

// Collision
const collidables = [];

// Environment objects for animation
const treeLeaves  = [];
const clouds      = [];
const birds       = [];
const particles   = [];
let   waterfall   = null;
let   waterParticles = null;

// Animal animation rigs
const animalRigs = [];
// GLTF animation mixers
const animalMixers = [];

// Raycaster for E interaction
const raycasterE = new THREE.Raycaster();
const INTERACT_DIST = 10;

// DOM refs
const loadingScreen = document.getElementById('loading-screen');
const loadingBar    = document.getElementById('loading-bar');
const loadingText   = document.getElementById('loading-text');
const startScreen   = document.getElementById('start-screen');
const pauseOverlay  = document.getElementById('pause-overlay');
const crosshair     = document.getElementById('crosshair');
const ePrompt       = document.getElementById('e-prompt');
const zoneLabel     = document.getElementById('zone-label');
const infoPanel     = document.getElementById('info-panel');
const hud           = document.getElementById('hud');
const btnStart      = document.getElementById('btn-start');
const btnClose      = document.getElementById('btn-close-panel');
const compass       = document.getElementById('compass');
const compassNeedle = document.getElementById('compass-needle');
const compassLabel  = document.getElementById('compass-label');
const minimapWrap   = document.getElementById('minimap-wrap');
const minimapEl     = document.getElementById('minimap');
const mmPlayer      = document.getElementById('mm-player');
const mmPlayerDir   = document.getElementById('mm-player-dir');
const speedIndicator= document.getElementById('speed-indicator');
const btnFullscreen = document.getElementById('btn-fullscreen');
const btnAudio      = document.getElementById('btn-audio');

// ─── INIT ────────────────────────────────────────────────────
init();

async function init() {
  fakeLoadingProgress();
}

function fakeLoadingProgress() {
  let p = 0;
  const steps = [
    [20, 'Menyiapkan hutan...'],
    [45, 'Menanam pohon...'],
    [65, 'Menempatkan hewan...'],
    [80, 'Mengatur cahaya...'],
    [95, 'Menyelesaikan dunia...'],
    [100, 'Siap!']
  ];
  let si = 0;
  const iv = setInterval(() => {
    if (si >= steps.length) { clearInterval(iv); return; }
    p = steps[si][0];
    loadingBar.style.width = p + '%';
    loadingText.textContent = steps[si][1];
    si++;
    if (p >= 100) {
      clearInterval(iv);
      setTimeout(() => {
        loadingScreen.classList.add('hidden');
        buildScene();
        startScreen.classList.remove('hidden');
      }, 600);
    }
  }, 320);
}

// ─── BUILD SCENE ─────────────────────────────────────────────
function buildScene() {
  // Renderer
  const canvas = document.querySelector('#bg');
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;

  // Scene
  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x88bb66, 0.012);
  scene.background = new THREE.Color(0x87ceeb);

  // Camera
  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 800);
  camera.position.set(0, PLAYER_HEIGHT, 20);

  // Controls – Three.js r152+ PointerLockControls menambahkan camera langsung ke scene
  controls = new PointerLockControls(camera, renderer.domElement);
  scene.add(camera);

  controls.addEventListener('lock',   () => { isPointerLocked = true;  pauseOverlay.classList.remove('visible'); });
  controls.addEventListener('unlock', () => {
    isPointerLocked = false;
    if (!infoOpen) pauseOverlay.classList.add('visible');
  });

  buildLighting();
  buildSkybox();
  buildTerrain();
  buildPaths();
  buildTrees();
  buildRocks();
  buildLake();
  buildWaterfall();
  buildClouds();
  buildBirds();
  buildLeafParticles();
  buildAnimalZones();
  buildBoundary();
  buildZoneSpotlights();
  buildZoneVegetation();
  initMinimap();

  animate();
}

// ─── LIGHTING ────────────────────────────────────────────────
function buildLighting() {
  const ambient = new THREE.AmbientLight(0x90c890, 0.6);
  scene.add(ambient);

  const sun = new THREE.DirectionalLight(0xfff5cc, 2.2);
  sun.position.set(80, 120, 60);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 0.5;
  sun.shadow.camera.far  = 400;
  sun.shadow.camera.left   = -140;
  sun.shadow.camera.right  =  140;
  sun.shadow.camera.top    =  140;
  sun.shadow.camera.bottom = -140;
  sun.shadow.bias = -0.0003;
  scene.add(sun);

  const fill = new THREE.DirectionalLight(0x6699ff, 0.35);
  fill.position.set(-60, 40, -80);
  scene.add(fill);

  const hemi = new THREE.HemisphereLight(0x7ec850, 0x3d6b20, 0.5);
  scene.add(hemi);
}

// ─── SKYBOX ──────────────────────────────────────────────────
function buildSkybox() {
  const loader = new THREE.TextureLoader();
  const path = './assets/textures/skybox/';
  const faces = ['px','nx','py','ny','pz','nz'];
  const mats = faces.map(f =>
    new THREE.MeshBasicMaterial({ map: loader.load(`${path}${f}.png`), side: THREE.BackSide })
  );
  const sky = new THREE.Mesh(new THREE.BoxGeometry(700, 700, 700), mats);
  scene.add(sky);
}

// ─── TERRAIN ─────────────────────────────────────────────────
function buildTerrain() {
  const loader = new THREE.TextureLoader();
  const grassTex = loader.load('./assets/textures/rock.jpg');
  grassTex.wrapS = grassTex.wrapT = THREE.RepeatWrapping;
  grassTex.repeat.set(40, 40);

  // Main ground plane
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(600, 600, 80, 80),
    new THREE.MeshStandardMaterial({
      map: grassTex,
      color: 0x5a8a3a,
      roughness: 0.95,
      metalness: 0.0
    })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  ground.name = 'ground';
  scene.add(ground);

  // Random gentle bumps via vertex displacement
  const pos = ground.geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const d = Math.sqrt(x*x + z*z);
    if (d > 20) {
      const bump = (Math.sin(x * 0.18) * Math.cos(z * 0.22) +
                    Math.sin(x * 0.07 + 1.3) * Math.sin(z * 0.09)) * 1.2;
      pos.setZ(i, pos.getZ(i) + bump);
    }
  }
  pos.needsUpdate = true;
  ground.geometry.computeVertexNormals();
}

// ─── PATHS ───────────────────────────────────────────────────
function buildPaths() {
  const loader = new THREE.TextureLoader();
  const pathTex = loader.load('./assets/textures/mud.jpg');
  pathTex.wrapS = pathTex.wrapT = THREE.RepeatWrapping;

  const pathMat = new THREE.MeshStandardMaterial({
    map: pathTex, color: 0xb8926a, roughness: 0.9
  });

  // Define path segments connecting zones
  const pathDefs = [
    { x: 0,    z: 0,   w: 4, l: 50,  ry: 0 },
    { x: -30,  z: -30, w: 4, l: 50,  ry: Math.PI/4 },
    { x:  30,  z: -30, w: 4, l: 50,  ry: -Math.PI/4 },
    { x: -30,  z:  30, w: 4, l: 50,  ry: -Math.PI/4 },
    { x:  30,  z:  30, w: 4, l: 50,  ry: Math.PI/4 },
    { x:  0,   z: -55, w: 4, l: 40,  ry: Math.PI/2 },
    { x:  0,   z:  55, w: 4, l: 40,  ry: Math.PI/2 },
  ];

  pathDefs.forEach(p => {
    pathTex.repeat.set(1, p.l / 4);
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(p.w, p.l),
      pathMat.clone()
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.rotation.z = p.ry;
    mesh.position.set(p.x, 0.05, p.z);
    mesh.receiveShadow = true;
    scene.add(mesh);
  });
}

// ─── TREES ───────────────────────────────────────────────────
function buildTrees() {
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c3a1e, roughness: 0.95 });
  const positions = [];

  // Scatter many trees avoiding center and zones
  const rng = seededRng(42);
  for (let i = 0; i < 220; i++) {
    const angle  = rng() * Math.PI * 2;
    const radius = 18 + rng() * 220;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;

    // Skip near animal zones
    let skip = false;
    for (const a of ANIMALS) {
      if (new THREE.Vector3(x, 0, z).distanceTo(a.position) < 14) { skip = true; break; }
    }
    if (Math.sqrt(x*x + z*z) < 14) skip = true;
    if (skip) continue;
    positions.push({ x, z, scale: 0.8 + rng() * 0.7, type: rng() > 0.4 ? 'palm' : 'broad' });
  }

  positions.forEach(p => buildSingleTree(p.x, p.z, p.scale, p.type, trunkMat));
}

function buildSingleTree(x, z, scale, type, trunkMat) {
  const g = new THREE.Group();
  const rng = seededRng(Math.floor(x * 137 + z * 31 + 999));

  // ── Warna kanopi acak tropis
  const leafColors = [0x2d6a2d, 0x3a7a2e, 0x1e5c1e, 0x4a8c38, 0x245c1e, 0x3d8b2a, 0x558b2f];
  const leafColor  = leafColors[Math.floor(rng() * leafColors.length)];
  const leafColor2 = leafColors[Math.floor(rng() * leafColors.length)];
  const leafMat  = new THREE.MeshStandardMaterial({ color: leafColor,  roughness: 0.85, metalness: 0 });
  const leafMat2 = new THREE.MeshStandardMaterial({ color: leafColor2, roughness: 0.8,  metalness: 0 });

  if (type === 'palm') {
    // ── POHON PALEM TROPIS ── batang melengkung tipis, pelepah drooping
    const trunkH = (5.5 + rng() * 3.5) * scale;
    // Batang terdiri dari 5 segmen melengkung
    let segY = 0;
    const segCount = 6;
    for (let s = 0; s < segCount; s++) {
      const r0 = (0.2 - s * 0.02) * scale;
      const r1 = (0.22 - s * 0.018) * scale;
      const segH = (trunkH / segCount);
      const seg = new THREE.Mesh(
        new THREE.CylinderGeometry(Math.max(r0, 0.05), Math.max(r1, 0.06), segH, 8),
        trunkMat
      );
      // Slight lean per segment for natural curve
      seg.position.set(s * 0.05 * scale, segY + segH / 2, s * 0.02 * scale);
      seg.rotation.z = s * 0.015;
      seg.castShadow = true;
      g.add(seg);
      if (s === 0) collidables.push(seg);
      segY += segH;
    }
    // Pelepah (fronds) – 8 buah, drooping melengkung
    const frondCount = 8;
    for (let i = 0; i < frondCount; i++) {
      const ang = (i / frondCount) * Math.PI * 2;
      const frondPivot = new THREE.Group();
      frondPivot.position.set(
        (segCount - 1) * 0.05 * scale,
        segY - 0.2,
        (segCount - 1) * 0.02 * scale
      );
      g.add(frondPivot);
      // 3 segmen per frond
      const frondSegs = 3;
      let fx = 0;
      for (let fs = 0; fs < frondSegs; fs++) {
        const fw = (1.6 - fs * 0.38) * scale;
        const fl = (1.1 - fs * 0.15) * scale;
        const fp = new THREE.Mesh(new THREE.BoxGeometry(fl, 0.04 * scale, fw), leafMat);
        fp.position.set(
          Math.cos(ang) * (fx + fl / 2),
          -fs * 0.35 * scale,
          Math.sin(ang) * (fx + fl / 2)
        );
        fp.rotation.y = ang;
        fp.rotation.z = -(0.35 + fs * 0.3);
        fp.castShadow = true;
        frondPivot.add(fp);
        fx += fl;
      }
      treeLeaves.push({ mesh: frondPivot, baseY: frondPivot.position.y, phase: ang + x * 0.04 });
    }
    // Coconut clusters
    for (let c = 0; c < 3; c++) {
      const nut = new THREE.Mesh(new THREE.SphereGeometry(0.12 * scale, 6, 5),
        new THREE.MeshStandardMaterial({ color: 0x5c3a0a, roughness: 0.9 }));
      nut.position.set(
        (segCount - 1) * 0.05 * scale + (rng() - 0.5) * 0.4 * scale,
        segY - 0.4,
        (segCount - 1) * 0.02 * scale + (rng() - 0.5) * 0.4 * scale
      );
      g.add(nut);
    }

  } else {
    // ── POHON TROPIS BERDAUN LEBAR ── batang bercabang, kanopi multi-sphere
    const trunkH = (3.2 + rng() * 2.8) * scale;
    // Batang utama dengan slight taper
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15 * scale, 0.32 * scale, trunkH, 9),
      trunkMat
    );
    trunk.position.y = trunkH / 2;
    trunk.rotation.z = (rng() - 0.5) * 0.06;
    trunk.castShadow = true;
    g.add(trunk);
    collidables.push(trunk);

    // Akar papan (buttress roots) di pangkal
    const rootCount = 4 + Math.floor(rng() * 3);
    for (let r = 0; r < rootCount; r++) {
      const ra = (r / rootCount) * Math.PI * 2;
      const root = new THREE.Mesh(
        new THREE.BoxGeometry(0.08 * scale, 0.7 * scale, 0.5 * scale),
        trunkMat
      );
      root.position.set(Math.cos(ra) * 0.32 * scale, 0.35 * scale, Math.sin(ra) * 0.32 * scale);
      root.rotation.y = ra;
      root.rotation.z = 0.55;
      g.add(root);
    }

    // Cabang utama (2–4 cabang)
    const branchCount = 2 + Math.floor(rng() * 3);
    const branches = [];
    for (let b = 0; b < branchCount; b++) {
      const ba  = (b / branchCount) * Math.PI * 2 + rng() * 0.4;
      const bh  = trunkH * (0.55 + rng() * 0.3);
      const bl  = (0.8 + rng() * 0.9) * scale;
      const br  = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05 * scale, 0.11 * scale, bl, 6),
        trunkMat
      );
      br.position.set(
        Math.cos(ba) * bl * 0.42,
        bh + bl * 0.28,
        Math.sin(ba) * bl * 0.42
      );
      br.rotation.z = Math.cos(ba) * 0.65;
      br.rotation.x = Math.sin(ba) * 0.65;
      br.castShadow = true;
      g.add(br);
      branches.push({ x: Math.cos(ba) * bl * 0.82, y: bh + bl * 0.55, z: Math.sin(ba) * bl * 0.82 });
    }

    // Kanopi: sphere clusters – satu di atas, satu per cabang
    const kanopiDefs = [
      { x: 0, y: trunkH + 0.9 * scale, z: 0, r: (1.8 + rng() * 0.6) * scale, mat: leafMat },
      { x: 0, y: trunkH + 0.2 * scale, z: 0, r: (1.4 + rng() * 0.5) * scale, mat: leafMat2 },
    ];
    branches.forEach(b => {
      kanopiDefs.push({ x: b.x, y: b.y + 0.3 * scale, z: b.z, r: (1.0 + rng() * 0.5) * scale, mat: leafMat });
    });
    kanopiDefs.forEach((k, i) => {
      // Setiap cluster = 3–5 sphere kecil mengelompok
      const clusterCount = 3 + Math.floor(rng() * 3);
      for (let c = 0; c < clusterCount; c++) {
        const cx = k.x + (rng() - 0.5) * k.r * 0.9;
        const cy = k.y + (rng() - 0.5) * k.r * 0.6;
        const cz = k.z + (rng() - 0.5) * k.r * 0.9;
        const cr = k.r * (0.5 + rng() * 0.55);
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(cr, 7, 6), k.mat);
        leaf.position.set(cx, cy, cz);
        leaf.castShadow = true;
        g.add(leaf);
        treeLeaves.push({ mesh: leaf, baseY: cy, phase: i * 1.3 + c * 0.7 + x * 0.04 });
      }
    });
  }

  g.position.set(x, 0, z);
  scene.add(g);
}

// ─── ROCKS ───────────────────────────────────────────────────
function buildRocks() {
  const loader = new THREE.TextureLoader();
  const stoneTex = loader.load('./assets/textures/batu.png');
  const rockMat = new THREE.MeshStandardMaterial({ map: stoneTex, color: 0x888888, roughness: 0.95 });
  const rng = seededRng(77);
  for (let i = 0; i < 60; i++) {
    const angle = rng() * Math.PI * 2;
    const r     = 12 + rng() * 180;
    const x = Math.cos(angle) * r;
    const z = Math.sin(angle) * r;
    const s = 0.3 + rng() * 1.5;
    const rock = new THREE.Mesh(
      new THREE.DodecahedronGeometry(s, 1),
      rockMat
    );
    rock.position.set(x, s * 0.3, z);
    rock.rotation.set(rng() * 2, rng() * 6, rng() * 2);
    rock.castShadow = rock.receiveShadow = true;
    scene.add(rock);
    if (s > 0.8) collidables.push(rock);
  }
}

// ─── LAKE ────────────────────────────────────────────────────
function buildLake() {
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x1a6b9a, roughness: 0.05, metalness: 0.2,
    transparent: true, opacity: 0.82
  });
  const lake = new THREE.Mesh(new THREE.CircleGeometry(18, 40), waterMat);
  lake.rotation.x = -Math.PI / 2;
  lake.position.set(30, 0.12, 0);
  lake.receiveShadow = true;
  scene.add(lake);

  // Shoreline rocks
  const shoreMat = new THREE.MeshStandardMaterial({ color: 0x777060, roughness: 0.9 });
  const rng = seededRng(12);
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2;
    const rv  = 17 + rng() * 2.5;
    const s   = 0.2 + rng() * 0.5;
    const sr  = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 1), shoreMat);
    sr.position.set(30 + Math.cos(ang) * rv, s * 0.2, Math.sin(ang) * rv);
    scene.add(sr);
  }
}

// ─── WATERFALL ───────────────────────────────────────────────
function buildWaterfall() {
  // Rock cliff behind waterfall
  const cliffMat = new THREE.MeshStandardMaterial({ color: 0x665544, roughness: 0.95 });
  const cliff = new THREE.Mesh(new THREE.BoxGeometry(8, 10, 4), cliffMat);
  cliff.position.set(-50, 5, -50);
  cliff.castShadow = true;
  scene.add(cliff);
  collidables.push(cliff);

  // Water stream (flat plane slightly angled)
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x88ccff, transparent: true, opacity: 0.7, roughness: 0.1
  });
  waterfall = new THREE.Mesh(new THREE.PlaneGeometry(3, 10), waterMat);
  waterfall.position.set(-50, 0.5, -47);
  waterfall.rotation.x = -0.15;
  scene.add(waterfall);

  // Mist particles at waterfall base
  const geo = new THREE.BufferGeometry();
  const count = 200;
  const pos = new Float32Array(count * 3);
  const rng = seededRng(55);
  for (let i = 0; i < count; i++) {
    pos[i*3]   = -50 + (rng() - 0.5) * 5;
    pos[i*3+1] = rng() * 2;
    pos[i*3+2] = -44 + (rng() - 0.5) * 3;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mistMat = new THREE.PointsMaterial({ color: 0xaaddff, size: 0.3, transparent: true, opacity: 0.5 });
  waterParticles = new THREE.Points(geo, mistMat);
  scene.add(waterParticles);
}

// ─── CLOUDS ──────────────────────────────────────────────────
function buildClouds() {
  const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, transparent: true, opacity: 0.88 });
  const rng = seededRng(9);
  for (let i = 0; i < 18; i++) {
    const g = new THREE.Group();
    const clumps = 3 + Math.floor(rng() * 3);
    for (let j = 0; j < clumps; j++) {
      const s = 4 + rng() * 5;
      const c = new THREE.Mesh(new THREE.SphereGeometry(s, 7, 5), cloudMat);
      c.position.set((rng()-0.5)*s*1.5, (rng()-0.5)*2, (rng()-0.5)*s*0.8);
      g.add(c);
    }
    g.position.set((rng()-0.5)*500, 90 + rng()*40, (rng()-0.5)*500);
    scene.add(g);
    clouds.push({ group: g, speed: 0.8 + rng() * 1.2 });
  }
}

// ─── BIRDS ───────────────────────────────────────────────────
function buildBirds() {
  const birdMat = new THREE.MeshStandardMaterial({ color: 0x222222 });
  const rng = seededRng(33);
  for (let i = 0; i < 12; i++) {
    const g = new THREE.Group();
    // Body
    const body = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.5, 4), birdMat);
    body.rotation.z = Math.PI / 2;
    g.add(body);
    // Wings
    const wingL = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.05, 0.25), birdMat);
    wingL.position.set(0, 0.05, 0.25);
    g.add(wingL);
    const wingR = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.05, 0.25), birdMat);
    wingR.position.set(0, 0.05, -0.25);
    g.add(wingR);

    const radius = 30 + rng() * 80;
    const angle  = rng() * Math.PI * 2;
    g.position.set(Math.cos(angle)*radius, 35 + rng()*30, Math.sin(angle)*radius);
    scene.add(g);
    birds.push({
      group: g,
      radius,
      speed: 0.15 + rng() * 0.2,
      angle,
      height: g.position.y,
      wingL, wingR
    });
  }
}

// ─── LEAF PARTICLES ──────────────────────────────────────────
function buildLeafParticles() {
  const geo = new THREE.BufferGeometry();
  const count = 300;
  const pos = new Float32Array(count * 3);
  const rng = seededRng(21);
  for (let i = 0; i < count; i++) {
    pos[i*3]   = (rng()-0.5)*200;
    pos[i*3+1] = 1 + rng()*18;
    pos[i*3+2] = (rng()-0.5)*200;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({
    color: 0x77bb44, size: 0.18,
    transparent: true, opacity: 0.75
  });
  const pts = new THREE.Points(geo, mat);
  scene.add(pts);
  particles.push({ points: pts, count });
}

// ─── ANIMAL ZONES ────────────────────────────────────────────
const zoneGroups = [];

function buildAnimalZones() {
  const loader = new THREE.TextureLoader();
  ANIMALS.forEach(animal => {
    const grp = new THREE.Group();
    grp.position.copy(animal.position);
    grp.userData = { animal, type: 'zone' };

    // Platform / pedestal
    const platMat = new THREE.MeshStandardMaterial({ color: 0x8b7355, roughness: 0.8 });
    const platform = new THREE.Mesh(new THREE.CylinderGeometry(5, 5.4, 0.5, 16), platMat);
    platform.position.y = 0.25;
    platform.receiveShadow = true;
    grp.add(platform);

    // Placeholder – ganti dengan GLB kalau berhasil load
    const placeholder = buildAnimalModel(animal);
    placeholder.position.y = 0.5;
    placeholder.userData = { isAnimalModel: true };
    const scaleMap = [2.2, 1.8, 2.0, 1.6, 1.5, 1.4];
    placeholder.scale.setScalar(scaleMap[animal.id] || 1.5);
    grp.add(placeholder);

    // Coba load GLB – kalau berhasil, replace placeholder
    const modelPath = ANIMAL_MODELS[animal.id];
    if (modelPath) {
      gltfLoader.load(
        modelPath,
        (gltf) => {
          // Sukses load GLB
          const model = gltf.scene;

          // Shadow untuk semua mesh
          model.traverse(n => {
            if (n.isMesh) {
              n.castShadow = true;
              n.receiveShadow = true;
              // Improve material quality
              if (n.material) {
                n.material.envMapIntensity = 1.2;
              }
            }
          });

          // Scale penyesuaian
          const s = ANIMAL_MODEL_SCALE[animal.id] ?? 0.01;
          model.scale.setScalar(s);

          // Posisi – angkat sedikit di atas platform
          model.position.y = 0.5;
          model.userData = { isAnimalModel: true, isGLTF: true };

          // Hapus placeholder prosedural
          grp.remove(placeholder);
          grp.add(model);

          // Simpan mixer animasi kalau ada
          if (gltf.animations && gltf.animations.length > 0) {
            const mixer = new THREE.AnimationMixer(model);
            // Mainkan animasi pertama (biasanya idle)
            const action = mixer.clipAction(gltf.animations[0]);
            action.play();
            animalMixers.push({ mixer, id: animal.id });
          }

          console.log(`✅ Model GLB loaded: ${animal.name}`);
        },
        undefined,
        (err) => {
          // Gagal load – placeholder prosedural tetap tampil
          console.warn(`⚠️ GLB tidak ditemukan untuk ${animal.name}, pakai model prosedural`);
        }
      );
    }

    // Info signboard
    const sign = buildSignboard(animal, loader);
    sign.position.set(4, 0, 0);
    grp.add(sign);

    // Zone ring glow
    const ringGeo = new THREE.RingGeometry(5.6, 6.1, 32);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x7ec850, side: THREE.DoubleSide, transparent: true, opacity: 0.5 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.06;
    ring.userData = { isRing: true };
    grp.add(ring);

    // Zone number billboard
    const numBill = buildZoneNumber(animal.zone, animal.id);
    numBill.position.set(-4.5, 3.5, 0);
    grp.add(numBill);

    scene.add(grp);
    zoneGroups.push({ group: grp, animal });
  });
}

function buildAnimalModel(animal) {
  const g = new THREE.Group();
  const M = animal.color;
  const mat     = new THREE.MeshStandardMaterial({ color: M, roughness: 0.75, metalness: 0.05 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 });
  const rig = { id: animal.id, root: g, parts: {} };

  if (animal.id === 0) {
    // ── KOMODO ── detail lizard dengan kaki tersegmentasi & ekor panjang
    const bodyPivot = new THREE.Group(); bodyPivot.position.set(0, 0.62, 0); g.add(bodyPivot);
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.52, 2.4, 10, 16), mat);
    body.rotation.z = Math.PI/2; body.castShadow = true; bodyPivot.add(body);

    // Neck + head pivot
    const neckPivot = new THREE.Group(); neckPivot.position.set(1.5, 0.18, 0); bodyPivot.add(neckPivot);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.28,0.55,8), mat);
    neck.rotation.z = Math.PI/2; neckPivot.add(neck);
    const headPivot = new THREE.Group(); headPivot.position.set(0.45,0.08,0); neckPivot.add(headPivot);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.72,0.38,0.44), mat);
    head.castShadow = true; headPivot.add(head);
    // Nostrils
    const nostMat = new THREE.MeshStandardMaterial({color:0x333222});
    [-0.12,0.12].forEach(z=>{ const n=new THREE.Mesh(new THREE.SphereGeometry(0.04,4,4),nostMat); n.position.set(0.36,0.06,z); headPivot.add(n); });
    // Forked tongue
    const tongueMat = new THREE.MeshStandardMaterial({color:0xff2222});
    const tongue = new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.015,0.38,4), tongueMat);
    tongue.rotation.z = Math.PI/2; tongue.position.set(0.54,-0.06,0); headPivot.add(tongue);
    const tf1=new THREE.Mesh(new THREE.CylinderGeometry(0.01,0.01,0.14,4),tongueMat);
    tf1.rotation.set(0,0,Math.PI/2-0.4); tf1.position.set(0.73,-0.07,0.05); headPivot.add(tf1);
    const tf2=new THREE.Mesh(new THREE.CylinderGeometry(0.01,0.01,0.14,4),tongueMat);
    tf2.rotation.set(0,0,Math.PI/2+0.4); tf2.position.set(0.73,-0.07,-0.05); headPivot.add(tf2);

    // Tail – 4 segments tapering
    const tailPivot = new THREE.Group(); tailPivot.position.set(-1.55, -0.05, 0); bodyPivot.add(tailPivot);
    const segs = [[0.28,0.9],[0.18,0.75],[0.1,0.6],[0.04,0.45]];
    let tx = 0;
    segs.forEach(([r,l],i)=>{
      const sp = new THREE.Group(); sp.position.x = tx - l*0.5; tailPivot.add(sp);
      const ts = new THREE.Mesh(new THREE.CylinderGeometry(r*0.7,r,l,7), mat);
      ts.rotation.z = Math.PI/2; sp.add(ts);
      tx -= l; if(i===0) rig.parts.tailPivot = sp;
    });

    // 4 legs with upper+lower segments
    const legDefs = [{x:0.85,z:0.5,phase:0},{x:0.85,z:-0.5,phase:Math.PI},{x:-0.55,z:0.5,phase:Math.PI},{x:-0.55,z:-0.5,phase:0}];
    rig.parts.legs = [];
    legDefs.forEach(({x,z,phase})=>{
      const hip = new THREE.Group(); hip.position.set(x,-0.22,z); bodyPivot.add(hip);
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.085,0.45,6), mat);
      upper.position.y = -0.22; upper.castShadow = true; hip.add(upper);
      const knee = new THREE.Group(); knee.position.y = -0.44; hip.add(knee);
      const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.06,0.42,6), mat);
      lower.position.y = -0.21; lower.castShadow = true; knee.add(lower);
      rig.parts.legs.push({hip, knee, phase});
    });
  } else if (animal.id === 1) {
    // ── HARIMAU SUMATRA ── dengan belang nyata, kaki tersegmentasi, ekor melengkung
    const bodyPivot = new THREE.Group(); bodyPivot.position.set(0, 1.25, 0); g.add(bodyPivot);
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.62, 2.0, 10, 16), mat);
    body.rotation.z = Math.PI/2; body.castShadow = true; bodyPivot.add(body);
    // Belly lighter
    const bellyMat = new THREE.MeshStandardMaterial({color:0xffe0a0, roughness:0.8});
    const belly = new THREE.Mesh(new THREE.CapsuleGeometry(0.44,1.5,8,12), bellyMat);
    belly.rotation.z = Math.PI/2; belly.position.y = -0.22; bodyPivot.add(belly);
    // Stripes (dark boxes angled across body)
    const stripeMat = new THREE.MeshStandardMaterial({color:0x1a0a00, roughness:0.9});
    for(let i=0;i<6;i++){
      const s=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.75,1.35),stripeMat);
      s.position.set(-0.75+i*0.3, 0.1, 0); s.rotation.x=0.15*(i%2?1:-1); bodyPivot.add(s);
    }
    // Neck + head
    const neckPivot = new THREE.Group(); neckPivot.position.set(1.2,0.22,0); bodyPivot.add(neckPivot);
    const neck=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.38,0.6,8),mat);
    neck.rotation.z=Math.PI/2; neckPivot.add(neck);
    const headPivot=new THREE.Group(); headPivot.position.set(0.5,0.12,0); neckPivot.add(headPivot);
    const head=new THREE.Mesh(new THREE.SphereGeometry(0.52,10,8),mat); head.scale.set(1.15,0.9,1); head.castShadow=true; headPivot.add(head);
    // Ears
    [0.22,-0.22].forEach(z=>{const e=new THREE.Mesh(new THREE.ConeGeometry(0.12,0.22,6),mat);e.position.set(0.05,0.52,z);headPivot.add(e);});
    // Eyes
    const eyeMat=new THREE.MeshStandardMaterial({color:0xffaa00,emissive:0xffaa00,emissiveIntensity:0.3});
    [0.19,-0.19].forEach(z=>{const e=new THREE.Mesh(new THREE.SphereGeometry(0.075,6,6),eyeMat);e.position.set(0.4,0.12,z);headPivot.add(e);});
    // Tail with curve segments
    const tailRoot=new THREE.Group(); tailRoot.position.set(-1.4,-0.05,0); bodyPivot.add(tailRoot);
    rig.parts.tailPivot=tailRoot;
    [[0.08,0.6,0],[0.06,0.55,-0.15],[0.05,0.5,0.15],[0.035,0.4,0]].forEach(([r,l],i)=>{
      const sp=new THREE.Group(); sp.position.x=-(i*0.55); tailRoot.add(sp);
      const ts=new THREE.Mesh(new THREE.CylinderGeometry(r,r+0.01,l,6),mat);
      ts.rotation.z=Math.PI/2; sp.add(ts);
    });
    // Legs
    const lDefs=[{x:0.75,z:0.55,phase:0},{x:0.75,z:-0.55,phase:Math.PI},{x:-0.7,z:0.55,phase:Math.PI},{x:-0.7,z:-0.55,phase:0}];
    rig.parts.legs=[];
    lDefs.forEach(({x,z,phase})=>{
      const hip=new THREE.Group(); hip.position.set(x,-0.55,z); bodyPivot.add(hip);
      const ul=new THREE.Mesh(new THREE.CylinderGeometry(0.14,0.11,0.58,7),mat); ul.position.y=-0.29; ul.castShadow=true; hip.add(ul);
      const knee=new THREE.Group(); knee.position.y=-0.6; hip.add(knee);
      const ll=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.08,0.52,7),mat); ll.position.y=-0.26; ll.castShadow=true; knee.add(ll);
      const paw=new THREE.Mesh(new THREE.SphereGeometry(0.1,6,5),mat); paw.position.y=-0.55; paw.scale.set(1.3,0.6,1.5); knee.add(paw);
      rig.parts.legs.push({hip,knee,phase});
    });
  } else if (animal.id === 2) {
    // ── BADAK JAWA ── tubuh masif, kulit berlipat, cula tunggal
    const bodyPivot=new THREE.Group(); bodyPivot.position.set(0,1.22,0); g.add(bodyPivot);
    const body=new THREE.Mesh(new THREE.CapsuleGeometry(0.88,2.2,10,16),mat);
    body.rotation.z=Math.PI/2; body.castShadow=true; bodyPivot.add(body);
    // Skin fold ridges
    const foldMat=new THREE.MeshStandardMaterial({color:0x555555,roughness:0.98});
    [-0.4,0.05,0.55].forEach(x=>{
      const fold=new THREE.Mesh(new THREE.TorusGeometry(0.88,0.07,6,16,Math.PI),foldMat);
      fold.rotation.x=Math.PI/2; fold.position.set(x,0,0); bodyPivot.add(fold);
    });
    // Head + cula
    const headPivot=new THREE.Group(); headPivot.position.set(1.55,0.18,0); bodyPivot.add(headPivot);
    const head=new THREE.Mesh(new THREE.BoxGeometry(0.88,0.68,0.72),mat); head.castShadow=true; headPivot.add(head);
    const cula=new THREE.Mesh(new THREE.ConeGeometry(0.09,0.78,8),darkMat);
    cula.position.set(0.38,0.42,0); cula.rotation.z=-0.25; headPivot.add(cula);
    const neckMesh=new THREE.Mesh(new THREE.CylinderGeometry(0.38,0.5,0.65,10),mat);
    neckMesh.rotation.z=Math.PI/2; neckMesh.position.x=-0.5; headPivot.add(neckMesh);
    rig.parts.headPivot=headPivot;
    // Ears
    [0.27,-0.27].forEach(z=>{const e=new THREE.Mesh(new THREE.ConeGeometry(0.1,0.22,6),mat);e.position.set(-0.22,0.42,z);headPivot.add(e);});
    // Tail stub
    const tStub=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.05,0.38,6),mat);
    tStub.rotation.z=-0.4; tStub.position.set(-1.45,0.1,0); bodyPivot.add(tStub);
    // Legs – 4 thick pillars
    const lDefs=[{x:0.72,z:0.65},{x:0.72,z:-0.65},{x:-0.72,z:0.65},{x:-0.72,z:-0.65}];
    rig.parts.legs=[];
    lDefs.forEach(({x,z},i)=>{
      const hip=new THREE.Group(); hip.position.set(x,-0.78,z); bodyPivot.add(hip);
      const ul=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.17,0.6,8),mat); ul.position.y=-0.3; ul.castShadow=true; hip.add(ul);
      const knee=new THREE.Group(); knee.position.y=-0.65; hip.add(knee);
      const ll=new THREE.Mesh(new THREE.CylinderGeometry(0.17,0.15,0.55,8),mat); ll.position.y=-0.28; ll.castShadow=true; knee.add(ll);
      const hoof=new THREE.Mesh(new THREE.CylinderGeometry(0.19,0.19,0.12,8),darkMat); hoof.position.y=-0.62; knee.add(hoof);
      rig.parts.legs.push({hip,knee,phase:i%2===0?0:Math.PI});
    });
  } else if (animal.id === 3) {
    // ── ORANGUTAN SUMATRA ── berdiri, lengan sangat panjang, pipi lebar jantan
    const bodyPivot=new THREE.Group(); bodyPivot.position.set(0,1.4,0); g.add(bodyPivot);
    // Torso
    const torso=new THREE.Mesh(new THREE.CapsuleGeometry(0.54,1.05,10,14),mat); torso.castShadow=true; bodyPivot.add(torso);
    // Hips wider
    const hip=new THREE.Mesh(new THREE.SphereGeometry(0.5,8,6),mat); hip.scale.set(1,0.55,0.95); hip.position.y=-0.55; bodyPivot.add(hip);
    // Head
    const headPivot=new THREE.Group(); headPivot.position.set(0,0.72,0); bodyPivot.add(headPivot);
    const head=new THREE.Mesh(new THREE.SphereGeometry(0.46,10,8),mat); head.castShadow=true; headPivot.add(head);
    const cheekMat=new THREE.MeshStandardMaterial({color:0xaa3300,roughness:0.8});
    [-0.44,0.44].forEach(z=>{
      const cp=new THREE.Mesh(new THREE.SphereGeometry(0.24,8,6),cheekMat); cp.scale.set(0.7,0.9,0.6); cp.position.set(0.12,0,z); headPivot.add(cp);
    });
    const faceMat=new THREE.MeshStandardMaterial({color:0x3a1f0a,roughness:0.9});
    const face=new THREE.Mesh(new THREE.SphereGeometry(0.3,8,6),faceMat); face.scale.set(0.6,0.7,0.5); face.position.set(0.28,0,0); headPivot.add(face);
    const eyeMat=new THREE.MeshStandardMaterial({color:0x220800});
    [0.2,-0.2].forEach(z=>{const e=new THREE.Mesh(new THREE.SphereGeometry(0.055,6,5),eyeMat);e.position.set(0.36,0.1,z);headPivot.add(e);});
    rig.parts.headPivot=headPivot;
    // Long arms as 2 segments each
    rig.parts.arms=[];
    [{z:0.58,side:1},{z:-0.58,side:-1}].forEach(({z,side})=>{
      const shoulder=new THREE.Group(); shoulder.position.set(0.12,0.42,z); bodyPivot.add(shoulder);
      const upper=new THREE.Mesh(new THREE.CapsuleGeometry(0.115,0.88,8,10),mat); upper.rotation.z=side*0.55; upper.position.set(side*0.44,-0.3,0); shoulder.add(upper);
      const elbow=new THREE.Group(); elbow.position.set(side*0.88,-0.62,0); shoulder.add(elbow);
      const lower=new THREE.Mesh(new THREE.CapsuleGeometry(0.09,0.82,8,10),mat); lower.rotation.z=side*0.3; lower.position.set(side*0.38,-0.28,0); elbow.add(lower);
      const hand=new THREE.Mesh(new THREE.SphereGeometry(0.1,6,5),mat); hand.position.set(side*0.8,-0.62,0); elbow.add(hand);
      rig.parts.arms.push({shoulder,elbow,side});
    });
    // Legs
    rig.parts.legs=[];
    [{z:0.3,phase:0},{z:-0.3,phase:Math.PI}].forEach(({z,phase})=>{
      const thigh=new THREE.Group(); thigh.position.set(0,-0.58,z); bodyPivot.add(thigh);
      const ul=new THREE.Mesh(new THREE.CapsuleGeometry(0.14,0.62,8,10),mat); ul.position.y=-0.35; ul.castShadow=true; thigh.add(ul);
      const knee=new THREE.Group(); knee.position.y=-0.72; thigh.add(knee);
      const ll=new THREE.Mesh(new THREE.CapsuleGeometry(0.1,0.5,8,10),mat); ll.position.y=-0.28; knee.add(ll);
      const foot=new THREE.Mesh(new THREE.SphereGeometry(0.1,6,5),mat); foot.scale.set(1.5,0.55,1.8); foot.position.y=-0.55; knee.add(foot);
      rig.parts.legs.push({hip:thigh,knee,phase});
    });
  } else if (animal.id === 4) {
    // ── ELANG JAWA ── bertengger di dahan, sayap dapat mengembang, jambul
    const bodyPivot=new THREE.Group(); bodyPivot.position.set(0,2.2,0); g.add(bodyPivot);
    // Perch branch
    const branchMat=new THREE.MeshStandardMaterial({color:0x5c3a1e,roughness:0.95});
    const branch=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.08,2.2,7),branchMat);
    branch.rotation.z=Math.PI/2; branch.position.y=-1.05; bodyPivot.add(branch);
    // Talons grip
    const talonMat=new THREE.MeshStandardMaterial({color:0xffcc00,roughness:0.5});
    for(let t=0;t<3;t++){
      const talon=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.005,0.22,4),talonMat);
      talon.position.set(Math.cos(t*1.2-0.6)*0.12,-0.96,Math.sin(t*1.2-0.6)*0.12);
      talon.rotation.x=0.8; bodyPivot.add(talon);
    }
    // Body
    const body=new THREE.Mesh(new THREE.CapsuleGeometry(0.34,0.88,10,14),mat); body.castShadow=true; bodyPivot.add(body);
    // Belly lighter
    const bellyM=new THREE.MeshStandardMaterial({color:0xf0e8c8,roughness:0.8});
    const belly=new THREE.Mesh(new THREE.CapsuleGeometry(0.24,0.7,8,10),bellyM); belly.position.z=0.12; bodyPivot.add(belly);
    // Head pivot
    const headPivot=new THREE.Group(); headPivot.position.set(0,0.56,0); bodyPivot.add(headPivot);
    const head=new THREE.Mesh(new THREE.SphereGeometry(0.27,10,8),mat); headPivot.add(head);
    // Crest feathers
    const crestMat=new THREE.MeshStandardMaterial({color:0x2a1a0a,roughness:0.9});
    for(let c=0;c<4;c++){
      const cf=new THREE.Mesh(new THREE.ConeGeometry(0.03,0.22,4),crestMat);
      cf.position.set(-0.04+c*0.03,0.3,-0.04+c*0.02); cf.rotation.z=0.2*c-0.3; headPivot.add(cf);
    }
    // Beak
    const beakMat=new THREE.MeshStandardMaterial({color:0x222200,roughness:0.6});
    const beak=new THREE.Mesh(new THREE.ConeGeometry(0.055,0.28,5),beakMat);
    beak.rotation.z=-Math.PI/2; beak.position.set(0.26,0.02,0); headPivot.add(beak);
    const beakLow=new THREE.Mesh(new THREE.ConeGeometry(0.04,0.2,5),beakMat);
    beakLow.rotation.z=-Math.PI/2; beakLow.position.set(0.24,-0.06,0); headPivot.add(beakLow);
    // Eye with iris
    const eyeWhite=new THREE.MeshStandardMaterial({color:0xffee88});
    [0.15,-0.15].forEach(z=>{
      const ew=new THREE.Mesh(new THREE.SphereGeometry(0.07,6,5),eyeWhite); ew.position.set(0.22,0.08,z); headPivot.add(ew);
      const ep=new THREE.Mesh(new THREE.SphereGeometry(0.04,5,5),darkMat); ep.position.set(0.25,0.08,z); headPivot.add(ep);
    });
    rig.parts.headPivot=headPivot;
    // Wings – 3 segments each with feather detail
    const wingMat=new THREE.MeshStandardMaterial({color:0x3a2208,roughness:0.85});
    const lightWingMat=new THREE.MeshStandardMaterial({color:0x8b6030,roughness:0.8});
    rig.parts.wings=[];
    [{side:1,z:0.38},{side:-1,z:-0.38}].forEach(({side,z})=>{
      const wRoot=new THREE.Group(); wRoot.position.set(0,0.1,z); bodyPivot.add(wRoot);
      // Primary
      const primary=new THREE.Mesh(new THREE.BoxGeometry(1.3,0.06,0.42),wingMat);
      primary.position.set(side*0.65,0,0); wRoot.add(primary);
      // Secondary (lighter)
      const secondary=new THREE.Mesh(new THREE.BoxGeometry(0.8,0.06,0.32),lightWingMat);
      secondary.position.set(side*0.35,-0.04,0.12); wRoot.add(secondary);
      // Feather tips
      for(let f=0;f<5;f++){
        const ft=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.04,0.18),wingMat);
        ft.position.set(side*(0.7+f*0.0), -0.05, -0.14+f*0.04); wRoot.add(ft);
      }
      rig.parts.wings.push({root:wRoot,side});
    });
  } else {
    // ── ANOA DATARAN RENDAH ── kerbau kecil, bertanduk lurus, ekor pendek
    const bodyPivot=new THREE.Group(); bodyPivot.position.set(0,0.98,0); g.add(bodyPivot);
    const body=new THREE.Mesh(new THREE.CapsuleGeometry(0.48,1.55,10,16),mat);
    body.rotation.z=Math.PI/2; body.castShadow=true; bodyPivot.add(body);
    // Shoulder hump
    const hump=new THREE.Mesh(new THREE.SphereGeometry(0.42,8,6),mat); hump.scale.set(0.5,0.6,0.8); hump.position.set(0.62,0.3,0); bodyPivot.add(hump);
    // Head
    const headPivot=new THREE.Group(); headPivot.position.set(1.08,0.12,0); bodyPivot.add(headPivot);
    const head=new THREE.Mesh(new THREE.BoxGeometry(0.58,0.5,0.5),mat); head.castShadow=true; headPivot.add(head);
    const snout=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.35,0.42),mat); snout.position.set(0.4,-0.06,0); headPivot.add(snout);
    const noseMat=new THREE.MeshStandardMaterial({color:0x222222,roughness:0.9});
    const nose=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.1,0.28),noseMat); nose.position.set(0.56,0.06,0); headPivot.add(nose);
    // Ears
    [0.22,-0.22].forEach(z=>{const e=new THREE.Mesh(new THREE.SphereGeometry(0.1,6,5),mat);e.scale.set(0.5,0.9,0.3);e.position.set(0,0.32,z);headPivot.add(e);});
    // Eyes
    const eyeM=new THREE.MeshStandardMaterial({color:0x110600});
    [0.18,-0.18].forEach(z=>{const e=new THREE.Mesh(new THREE.SphereGeometry(0.055,5,5),eyeM);e.position.set(0.22,0.1,z);headPivot.add(e);});
    // Horns – straight, belati-like
    const hornM=new THREE.MeshStandardMaterial({color:0x1a1208,roughness:0.7});
    [0.18,-0.18].forEach(z=>{
      const horn=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.02,0.65,6),hornM);
      horn.position.set(-0.05,0.42,z); horn.rotation.z=-0.1; headPivot.add(horn);
    });
    rig.parts.headPivot=headPivot;
    // Short tail
    const tail=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.025,0.32,5),mat);
    tail.rotation.z=-0.6; tail.position.set(-1.05,0.18,0); bodyPivot.add(tail);
    rig.parts.tailPivot=tail;
    // Legs – 4 short stocky
    const lDefs2=[{x:0.55,z:0.45,phase:0},{x:0.55,z:-0.45,phase:Math.PI},{x:-0.55,z:0.45,phase:Math.PI},{x:-0.55,z:-0.45,phase:0}];
    rig.parts.legs=[];
    lDefs2.forEach(({x,z,phase})=>{
      const hip=new THREE.Group(); hip.position.set(x,-0.45,z); bodyPivot.add(hip);
      const ul=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.09,0.5,7),mat); ul.position.y=-0.25; ul.castShadow=true; hip.add(ul);
      const knee=new THREE.Group(); knee.position.y=-0.55; hip.add(knee);
      const ll=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.08,0.44,7),mat); ll.position.y=-0.22; knee.add(ll);
      const hoof=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.1,0.1,8),hornM); hoof.position.y=-0.48; knee.add(hoof);
      rig.parts.legs.push({hip,knee,phase});
    });
  }

  // Simpan rig ke array global
  animalRigs.push(rig);
  return g;
}

// ─── ANIMATE ANIMALS ─────────────────────────────────────────
function animateAnimals(elapsed) {
  animalRigs.forEach(rig => {
    const t = elapsed;

    // Walking cycle – kaki
    if (rig.parts.legs) {
      rig.parts.legs.forEach(({hip, knee, phase}) => {
        const swing = Math.sin(t * 1.8 + phase) * 0.38;
        const bend  = Math.max(0, Math.sin(t * 1.8 + phase + 0.6)) * 0.45;
        hip.rotation.x  = swing;
        knee.rotation.x = bend;
      });
    }

    // Kepala menoleh & angguk
    if (rig.parts.headPivot) {
      rig.parts.headPivot.rotation.y = Math.sin(t * 0.55 + rig.id) * 0.18;
      rig.parts.headPivot.rotation.x = Math.sin(t * 0.38 + rig.id * 1.3) * 0.08;
    }

    // Ekor bergoyang
    if (rig.parts.tailPivot) {
      rig.parts.tailPivot.rotation.y = Math.sin(t * 1.4 + rig.id * 0.8) * 0.35;
      rig.parts.tailPivot.rotation.z = Math.cos(t * 1.1 + rig.id) * 0.12;
    }

    // Elang – sayap mengepak pelan saat bertengger
    if (rig.parts.wings) {
      rig.parts.wings.forEach(({root, side}) => {
        root.rotation.z = side * (0.22 + Math.sin(t * 0.9 + rig.id) * 0.1);
        root.rotation.x = Math.sin(t * 0.7) * 0.06;
      });
    }

    // Orangutan – ayun lengan
    if (rig.parts.arms) {
      rig.parts.arms.forEach(({shoulder, elbow, side}) => {
        shoulder.rotation.x = Math.sin(t * 0.7 + side * 1.5) * 0.25;
        elbow.rotation.z    = side * (0.3 + Math.sin(t * 0.5 + side) * 0.15);
      });
    }

    // Nafas – naik turun torso seluruh hewan
    if (rig.root) {
      rig.root.position.y = Math.sin(t * 1.2 + rig.id * 0.6) * 0.025;
    }
  });
}

function buildSignboard(animal, loader) {
  const g = new THREE.Group();
  const postMat = new THREE.MeshStandardMaterial({ color: 0x6b4c2a, roughness: 0.9 });

  // Dua tiang
  [-0.9, 0.9].forEach(ox => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 4.2, 7), postMat);
    post.position.set(ox, 2.1, 0);
    post.castShadow = true;
    g.add(post);
  });

  // Papan kayu utama
  const boardMat = new THREE.MeshStandardMaterial({ color: 0xd4aa60, roughness: 0.85 });
  const board = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.0, 0.14), boardMat);
  board.position.y = 3.6;
  board.castShadow = true;
  g.add(board);

  // Pinggiran papan (frame)
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x5c3a1e, roughness: 0.9 });
  [[2.84, 0.1, 0.16, 0, 3.6, 0], [0.1, 2.04, 0.16, -1.35, 3.6, 0], [0.1, 2.04, 0.16, 1.35, 3.6, 0]].forEach(([w, h, d, x, y, z]) => {
    const f = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), frameMat);
    f.position.set(x, y, z);
    g.add(f);
  });

  // Stripe warna zona di atas papan
  const stripeMat = new THREE.MeshStandardMaterial({ color: animal.color, emissive: animal.color, emissiveIntensity: 0.2 });
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.4, 0.16), stripeMat);
  stripe.position.y = 4.8;
  g.add(stripe);

  // Canvas texture untuk nama hewan
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Background transparan
  ctx.clearRect(0, 0, 512, 256);

  // Zona label
  ctx.fillStyle = '#7ec850';
  ctx.font = 'bold 28px Arial';
  ctx.textAlign = 'center';
  ctx.fillText(animal.zone.toUpperCase(), 256, 44);

  // Nama Indonesia
  ctx.fillStyle = '#1a0a00';
  ctx.font = 'bold 52px Arial';
  ctx.fillText(animal.name, 256, 110);

  // Nama ilmiah
  ctx.fillStyle = '#5c3a1e';
  ctx.font = 'italic 30px Arial';
  ctx.fillText(animal.scientific, 256, 152);

  // Status konservasi
  const statusColors = { 'status-cr': '#c0392b', 'status-en': '#e67e22', 'status-vu': '#f39c12' };
  ctx.fillStyle = statusColors[animal.statusClass] || '#666';
  ctx.font = 'bold 26px Arial';
  ctx.fillText('● ' + animal.statusText, 256, 195);

  const texture = new THREE.CanvasTexture(canvas);
  const textMat = new THREE.MeshBasicMaterial({ map: texture, transparent: true });
  const textMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.8), textMat);
  textMesh.position.set(0, 3.58, 0.09);
  g.add(textMesh);

  return g;
}

function buildZoneNumber(zoneName, id) {
  const g = new THREE.Group();
  const zoneColors = [0x27ae60, 0xe74c3c, 0xe67e22, 0x8e44ad, 0x2980b9, 0xd35400];
  const col = zoneColors[id % zoneColors.length];

  // Sphere bercahaya
  const mat = new THREE.MeshStandardMaterial({
    color: col, emissive: col, emissiveIntensity: 0.4, roughness: 0.4
  });
  const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.6, 12, 8), mat);
  g.add(sphere);

  // Ring di sekitar sphere
  const ringMat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.6 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.04, 6, 24), ringMat);
  ring.rotation.x = Math.PI / 2;
  g.add(ring);

  // Canvas texture angka zona
  const canvas = document.createElement('canvas');
  canvas.width = 128; canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 72px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(id + 1), 64, 64);
  const texture = new THREE.CanvasTexture(canvas);
  const numMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.7, 0.7),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true })
  );
  numMesh.position.z = 0.62;
  g.add(numMesh);
  // Back face
  const numMesh2 = numMesh.clone();
  numMesh2.position.z = -0.62;
  numMesh2.rotation.y = Math.PI;
  g.add(numMesh2);

  return g;
}

// ─── BOUNDARY ────────────────────────────────────────────────
function buildBoundary() {
  const mat = new THREE.MeshStandardMaterial({ color: 0x3a5c28, roughness: 0.95 });
  const halfSz = 148;
  const wallH  = 8;
  const walls  = [
    { pos: [0, wallH/2, -halfSz], geo: [halfSz*2, wallH, 2] },
    { pos: [0, wallH/2,  halfSz], geo: [halfSz*2, wallH, 2] },
    { pos: [-halfSz, wallH/2, 0], geo: [2, wallH, halfSz*2] },
    { pos: [ halfSz, wallH/2, 0], geo: [2, wallH, halfSz*2] },
  ];
  walls.forEach(w => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(...w.geo), mat);
    m.position.set(...w.pos);
    m.castShadow = true;
    scene.add(m);
    collidables.push(m);
  });
}

// ─── ZONE SPOTLIGHTS ─────────────────────────────────────────
const zoneSpotlights = [];
function buildZoneSpotlights() {
  ANIMALS.forEach((animal, i) => {
    const colors = [0xffeebb, 0xff8844, 0xaaddff, 0xffaa44, 0xffffff, 0xaaffaa];
    const spot = new THREE.SpotLight(colors[i % colors.length], 0, 30, Math.PI * 0.22, 0.4, 1.5);
    spot.position.set(animal.position.x, 18, animal.position.z);
    spot.target.position.set(animal.position.x, 0, animal.position.z);
    spot.castShadow = false; // perf – main sun already has shadow
    scene.add(spot);
    scene.add(spot.target);

    // Halo ring above animal
    const haloGeo = new THREE.RingGeometry(1.4, 2.0, 32);
    const haloMat = new THREE.MeshBasicMaterial({
      color: colors[i % colors.length],
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.rotation.x = -Math.PI / 2;
    halo.position.set(animal.position.x, 4.5, animal.position.z);
    scene.add(halo);

    zoneSpotlights.push({ spot, halo, baseColor: colors[i % colors.length], animal });
  });
}

// ─── ZONE VEGETATION ─────────────────────────────────────────
// Tumbuhan dekoratif di sekitar tiap zona hewan
const zoneVegetation = []; // untuk animasi angin

function buildZoneVegetation() {
  ANIMALS.forEach((animal, ai) => {
    const rng = seededRng(ai * 997 + 123);
    const cx  = animal.position.x;
    const cz  = animal.position.z;

    // ── 8–12 Pakis (fern) melingkar di luar platform
    const fernCount = 8 + Math.floor(rng() * 5);
    for (let i = 0; i < fernCount; i++) {
      const ang  = (i / fernCount) * Math.PI * 2 + rng() * 0.3;
      const rad  = 6.5 + rng() * 4;
      const fx   = cx + Math.cos(ang) * rad;
      const fz   = cz + Math.sin(ang) * rad;
      buildFern(fx, fz, 0.6 + rng() * 0.6, rng() * Math.PI * 2);
    }

    // ── 6–10 Semak bulat kecil
    const bushCount = 6 + Math.floor(rng() * 5);
    for (let i = 0; i < bushCount; i++) {
      const ang = rng() * Math.PI * 2;
      const rad = 7 + rng() * 5;
      buildBush(cx + Math.cos(ang) * rad, cz + Math.sin(ang) * rad, 0.4 + rng() * 0.5);
    }

    // ── 4–6 Bunga liar berwarna
    const flowerColors = [
      [0xffffff, 0xffee00], // putih-kuning
      [0xff6688, 0xffee00], // pink-kuning
      [0xff4400, 0x222200], // oranye-gelap
      [0x9955ff, 0xffee00], // ungu-kuning
    ];
    const flowerCount = 4 + Math.floor(rng() * 3);
    for (let i = 0; i < flowerCount; i++) {
      const ang    = rng() * Math.PI * 2;
      const rad    = 5.5 + rng() * 6;
      const cPair  = flowerColors[Math.floor(rng() * flowerColors.length)];
      buildFlower(cx + Math.cos(ang) * rad, cz + Math.sin(ang) * rad, 0.5 + rng() * 0.4, cPair[0], cPair[1]);
    }

    // ── 2–3 Pohon kecil di dekat zona (lebih kecil dari pohon hutan)
    const smallTreeCount = 2 + Math.floor(rng() * 2);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c3a1e, roughness: 0.95 });
    for (let i = 0; i < smallTreeCount; i++) {
      const ang = rng() * Math.PI * 2;
      const rad = 9 + rng() * 4;
      buildSingleTree(
        cx + Math.cos(ang) * rad,
        cz + Math.sin(ang) * rad,
        0.5 + rng() * 0.35,
        rng() > 0.5 ? 'palm' : 'broad',
        trunkMat
      );
    }

    // ── Rumput panjang – point cloud sekitar zona
    buildTallGrass(cx, cz, 14, ai);
  });
}

function buildFern(x, z, scale, rotY) {
  const g      = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rotY;

  const stemMat  = new THREE.MeshStandardMaterial({ color: 0x2d5a1e, roughness: 0.9 });
  const leafColors = [0x3a8c2e, 0x4aaa30, 0x2d7020, 0x558b35];
  const rng      = seededRng(Math.floor(x * 73 + z * 41));
  const leafMat  = new THREE.MeshStandardMaterial({
    color: leafColors[Math.floor(rng() * leafColors.length)],
    roughness: 0.85, side: THREE.DoubleSide
  });

  // Stem
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.025 * scale, 0.04 * scale, 0.7 * scale, 5), stemMat);
  stem.position.y = 0.35 * scale;
  g.add(stem);

  // Fronds – 6 pelepah menyebar
  for (let i = 0; i < 7; i++) {
    const fa  = (i / 7) * Math.PI * 2;
    const fPivot = new THREE.Group();
    fPivot.position.y = 0.5 * scale;
    fPivot.rotation.y = fa;
    g.add(fPivot);

    // 4 anak daun per pelepah
    for (let j = 0; j < 4; j++) {
      const fw = (0.22 - j * 0.04) * scale;
      const fl = (0.35 - j * 0.05) * scale;
      const leaf = new THREE.Mesh(new THREE.BoxGeometry(fl, 0.012 * scale, fw), leafMat);
      leaf.position.set((j + 1) * 0.16 * scale, -j * 0.08 * scale, 0);
      leaf.rotation.z = -0.3 - j * 0.12;
      fPivot.add(leaf);
    }
    zoneVegetation.push({ mesh: fPivot, phase: fa + x * 0.05, type: 'fern' });
  }

  scene.add(g);
}

function buildBush(x, z, scale) {
  const rng     = seededRng(Math.floor(x * 51 + z * 83));
  const colors  = [0x2d6a1e, 0x3a7a2a, 0x1e5a18, 0x4a8c35];
  const bMat    = new THREE.MeshStandardMaterial({
    color: colors[Math.floor(rng() * colors.length)],
    roughness: 0.88
  });
  const g = new THREE.Group();
  g.position.set(x, 0, z);

  const clumpN = 3 + Math.floor(rng() * 4);
  for (let i = 0; i < clumpN; i++) {
    const r  = scale * (0.35 + rng() * 0.3);
    const ox = (rng() - 0.5) * scale * 0.8;
    const oz = (rng() - 0.5) * scale * 0.8;
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, 7, 5), bMat);
    mesh.position.set(ox, r * 0.7, oz);
    mesh.castShadow = true;
    g.add(mesh);
    zoneVegetation.push({ mesh, phase: ox + z * 0.07, type: 'bush' });
  }
  scene.add(g);
}

function buildFlower(x, z, scale, petalColor, centerColor) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);

  // Tangkai
  const stemMat = new THREE.MeshStandardMaterial({ color: 0x2d6a1e, roughness: 0.9 });
  const stem    = new THREE.Mesh(new THREE.CylinderGeometry(0.02 * scale, 0.03 * scale, 0.55 * scale, 5), stemMat);
  stem.position.y = 0.275 * scale;
  g.add(stem);

  // Daun kecil di tengah tangkai
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x3a7a2e, roughness: 0.85, side: THREE.DoubleSide });
  const smallLeaf = new THREE.Mesh(new THREE.BoxGeometry(0.2 * scale, 0.01, 0.1 * scale), leafMat);
  smallLeaf.position.set(0.1 * scale, 0.25 * scale, 0);
  smallLeaf.rotation.z = 0.5;
  g.add(smallLeaf);

  // Kelopak bunga
  const petalMat = new THREE.MeshStandardMaterial({ color: petalColor, roughness: 0.7 });
  const centerMat = new THREE.MeshStandardMaterial({ color: centerColor, roughness: 0.5, emissive: centerColor, emissiveIntensity: 0.15 });
  const flowerHead = new THREE.Group();
  flowerHead.position.y = 0.58 * scale;
  g.add(flowerHead);

  const petalCount = 5 + Math.floor(Math.random() * 3);
  for (let p = 0; p < petalCount; p++) {
    const pa   = (p / petalCount) * Math.PI * 2;
    const petal = new THREE.Mesh(new THREE.SphereGeometry(0.1 * scale, 5, 4), petalMat);
    petal.scale.set(0.5, 0.25, 1.0);
    petal.position.set(Math.cos(pa) * 0.13 * scale, 0, Math.sin(pa) * 0.13 * scale);
    flowerHead.add(petal);
  }
  // Putik tengah
  const center = new THREE.Mesh(new THREE.SphereGeometry(0.09 * scale, 6, 5), centerMat);
  flowerHead.add(center);

  zoneVegetation.push({ mesh: flowerHead, phase: x * 0.08 + z * 0.05, type: 'flower' });
  scene.add(g);
}

function buildTallGrass(cx, cz, radius, seed) {
  const geo  = new THREE.BufferGeometry();
  const rng  = seededRng(seed * 1337 + 7);
  const N    = 120;
  const pos  = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const ang = rng() * Math.PI * 2;
    const r   = (radius * 0.55 + rng() * radius * 0.5);
    pos[i*3]   = cx + Math.cos(ang) * r;
    pos[i*3+1] = 0.3 + rng() * 0.55;
    pos[i*3+2] = cz + Math.sin(ang) * r;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat  = new THREE.PointsMaterial({
    color: 0x5aaa40, size: 0.22,
    transparent: true, opacity: 0.8
  });
  const pts  = new THREE.Points(geo, mat);
  scene.add(pts);
  // Masuk ke treeLeaves untuk animasi angin
  treeLeaves.push({ mesh: pts, baseY: 0, phase: seed * 0.88 });
}

// ─── MINIMAP INIT ─────────────────────────────────────────────
function initMinimap() {
  if (mmInitialized) return;
  mmInitialized = true;

  // Lake blob
  const lakeEl = document.createElement('div');
  lakeEl.className = 'mm-lake';
  lakeEl.style.width  = '20px';
  lakeEl.style.height = '20px';
  const lakePos = worldToMM(30, 0);
  lakeEl.style.left = lakePos.x + 'px';
  lakeEl.style.top  = lakePos.y + 'px';
  minimapEl.insertBefore(lakeEl, mmPlayer);

  // Zone dots
  ANIMALS.forEach((a, i) => {
    const zColors = ['#27ae60','#e74c3c','#e67e22','#8e44ad','#2980b9','#d35400'];
    const dot = document.createElement('div');
    dot.className = 'mm-zone';
    dot.style.background = zColors[i % zColors.length];
    const p = worldToMM(a.position.x, a.position.z);
    dot.style.left = p.x + 'px';
    dot.style.top  = p.y + 'px';
    dot.title = a.name;
    minimapEl.insertBefore(dot, mmPlayer);

    const lbl = document.createElement('div');
    lbl.className = 'mm-zone-label';
    lbl.textContent = (i + 1).toString();
    lbl.style.left = p.x + 'px';
    lbl.style.top  = p.y + 'px';
    minimapEl.insertBefore(lbl, mmPlayer);
  });
}

function worldToMM(wx, wz) {
  // Map world [-MM_WORLD, MM_WORLD] to [0, MM_SIZE]
  const x = ((wx + MM_WORLD) / (MM_WORLD * 2)) * MM_SIZE;
  const y = ((wz + MM_WORLD) / (MM_WORLD * 2)) * MM_SIZE;
  return { x, y };
}

function updateMinimap() {
  if (!camera) return;
  const p = worldToMM(camera.position.x, camera.position.z);
  mmPlayer.style.left = p.x + 'px';
  mmPlayer.style.top  = p.y + 'px';
  mmPlayerDir.style.left = p.x + 'px';
  mmPlayerDir.style.top  = p.y + 'px';

  // Player direction arrow
  const dir = new THREE.Vector3();
  camera.getWorldDirection(dir);
  const angleDeg = Math.atan2(dir.x, dir.z) * (180 / Math.PI);
  mmPlayerDir.style.transform = `translate(-50%, -100%) rotate(${angleDeg}deg)`;
}

// ─── COMPASS UPDATE ──────────────────────────────────────────
function updateCompass() {
  if (!camera || !compassNeedle) return;
  const dir = new THREE.Vector3();
  camera.getWorldDirection(dir);
  // Angle from north (negative Z)
  const angleDeg = Math.atan2(dir.x, -dir.z) * (180 / Math.PI);
  const normalized = ((angleDeg % 360) + 360) % 360;
  compassNeedle.style.transform = `translate(-50%, -100%) rotate(${angleDeg}deg)`;
  compassLabel.textContent = Math.round(normalized) + '°';
}

// ─── SPEED INDICATOR UPDATE ───────────────────────────────────
function updateSpeedDots(isMoving, isRunning) {
  const d1 = document.getElementById('sd1');
  const d2 = document.getElementById('sd2');
  const d3 = document.getElementById('sd3');
  if (!d1) return;
  d1.classList.toggle('active', isMoving);
  d2.classList.toggle('active', isMoving);
  d3.classList.toggle('active', isRunning);
}

// ─── CAMERA BOBBING ──────────────────────────────────────────
function processBobbing(dt, isMoving, isRunning) {
  if (infoOpen || !isPointerLocked) {
    // Smoothly return to base height
    camera.position.y += (PLAYER_HEIGHT - camera.position.y) * Math.min(dt * 8, 1);
    bobTime = 0;
    return;
  }

  if (isMoving) {
    const freq = isRunning ? BOB_FREQ_RUN : BOB_FREQ_WALK;
    const amp  = isRunning ? BOB_AMP_RUN  : BOB_AMP_WALK;
    bobTime += dt * freq * Math.PI * 2;

    const bobY    = Math.sin(bobTime) * amp;

    camera.position.y = PLAYER_HEIGHT + bobY;
  } else {
    // Breathing idle
    const breathe = Math.sin(Date.now() * 0.001) * 0.008;
    camera.position.y += (PLAYER_HEIGHT + breathe - camera.position.y) * Math.min(dt * 4, 1);
    bobTime *= 0.85; // decay
  }
}

// ─── AMBIENT AUDIO ───────────────────────────────────────────
function startAmbientAudio() {
  if (audioStarted) return;
  audioStarted = true;

  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();

    // Master gain
    const masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.35;
    masterGain.connect(audioCtx.destination);

    // Forest wind — filtered noise
    forestGainNode = audioCtx.createGain();
    forestGainNode.gain.value = 1;
    forestGainNode.connect(masterGain);
    buildWindNoise(forestGainNode);

    // Water stream — low rumble
    waterGainNode = audioCtx.createGain();
    waterGainNode.gain.value = 0;
    waterGainNode.connect(masterGain);
    buildWaterSound(waterGainNode);

    // Bird chirps — periodic random beeps
    scheduleBirdChirps(masterGain);
  } catch (e) {
    console.warn('Web Audio not supported:', e);
  }
}

function buildWindNoise(destination) {
  const bufSize = audioCtx.sampleRate * 2;
  const buf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;

  const src = audioCtx.createBufferSource();
  src.buffer = buf;
  src.loop = true;

  // Band-pass filter for rustling leaves sound
  const bpf = audioCtx.createBiquadFilter();
  bpf.type = 'bandpass';
  bpf.frequency.value = 600;
  bpf.Q.value = 0.5;

  const lpf = audioCtx.createBiquadFilter();
  lpf.type = 'lowpass';
  lpf.frequency.value = 1200;

  const gain = audioCtx.createGain();
  gain.gain.value = 0.12;

  src.connect(bpf);
  bpf.connect(lpf);
  lpf.connect(gain);
  gain.connect(destination);
  src.start();
}

function buildWaterSound(destination) {
  const bufSize = audioCtx.sampleRate * 3;
  const buf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;

  const src = audioCtx.createBufferSource();
  src.buffer = buf;
  src.loop = true;

  const lpf = audioCtx.createBiquadFilter();
  lpf.type = 'lowpass';
  lpf.frequency.value = 400;

  const gain = audioCtx.createGain();
  gain.gain.value = 0.25;

  src.connect(lpf);
  lpf.connect(gain);
  gain.connect(destination);
  src.start();
}

function scheduleBirdChirps(destination) {
  const chirp = () => {
    if (!audioCtx || audioMuted) {
      setTimeout(chirp, 2000 + Math.random() * 4000);
      return;
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(destination);

    // Random bird pitch
    const baseFreq = 800 + Math.random() * 1200;
    osc.frequency.setValueAtTime(baseFreq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.5, audioCtx.currentTime + 0.08);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.8, audioCtx.currentTime + 0.18);

    gain.gain.setValueAtTime(0, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.06, audioCtx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.22);

    osc.start(audioCtx.currentTime);
    osc.stop(audioCtx.currentTime + 0.25);

    // Sometimes double-chirp
    if (Math.random() > 0.5) {
      setTimeout(() => {
        if (!audioCtx || audioMuted) return;
        const o2 = audioCtx.createOscillator();
        const g2 = audioCtx.createGain();
        o2.connect(g2); g2.connect(destination);
        o2.frequency.value = baseFreq * 1.2;
        g2.gain.setValueAtTime(0, audioCtx.currentTime);
        g2.gain.linearRampToValueAtTime(0.05, audioCtx.currentTime + 0.02);
        g2.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
        o2.start(audioCtx.currentTime);
        o2.stop(audioCtx.currentTime + 0.22);
      }, 250 + Math.random() * 150);
    }

    setTimeout(chirp, 1800 + Math.random() * 5000);
  };
  setTimeout(chirp, 500);
}

function updateAudioProximity() {
  if (!audioCtx || !waterGainNode || !camera) return;
  // Water sound proximity to waterfall at (-50, 0, -50)
  const dx = camera.position.x - (-50);
  const dz = camera.position.z - (-50);
  const dist = Math.sqrt(dx * dx + dz * dz);
  const vol = Math.max(0, 1 - dist / 35);
  waterGainNode.gain.setTargetAtTime(vol, audioCtx.currentTime, 0.3);
}

// ─── UTILITY ─────────────────────────────────────────────────
function seededRng(seed) {
  let s = seed;
  return function() {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

// ─── INTERACTION SYSTEM ──────────────────────────────────────
function checkProximity() {
  if (infoOpen) return;
  let closest = null;
  let closestDist = INTERACT_DIST;

  zoneGroups.forEach(z => {
    const d = camera.position.distanceTo(z.group.position);
    if (d < closestDist) {
      closestDist = d;
      closest = z;
    }
  });

  if (closest !== nearbyAnimal) {
    nearbyAnimal = closest;
    if (nearbyAnimal) {
      ePrompt.style.display = 'block';
      zoneLabel.textContent = nearbyAnimal.animal.zone + ' – ' + nearbyAnimal.animal.name;
      zoneLabel.style.display = 'block';
      // Flash effect on new zone
      zoneLabel.classList.remove('flash');
      void zoneLabel.offsetWidth; // reflow
      zoneLabel.classList.add('flash');
    } else {
      ePrompt.style.display = 'none';
      zoneLabel.style.display = 'none';
    }
  }
}

function openInfoPanel(animal) {
  infoOpen = true;
  currentAnimal = animal;
  controls.unlock();

  // Lock out pause overlay when info is open
  pauseOverlay.classList.remove('visible');
  ePrompt.style.display = 'none';
  crosshair.style.display = 'none';
  hud.style.display = 'none';
  compass.style.display = 'none';
  minimapWrap.style.display = 'none';
  speedIndicator.style.display = 'none';

  // Populate panel
  document.getElementById('panel-zone').textContent      = animal.zone;
  document.getElementById('panel-name').textContent      = animal.name;
  document.getElementById('panel-scientific').textContent = animal.scientific;
  const statusEl = document.getElementById('panel-status');
  statusEl.textContent  = animal.statusText;
  statusEl.className    = 'panel-status ' + animal.statusClass;

  const body = document.getElementById('panel-body');
  body.innerHTML = `
    <div class="info-row">
      <div class="info-icon">🏔️</div>
      <div><div class="info-label">Habitat</div><div class="info-value">${animal.habitat}</div></div>
    </div>
    <div class="info-row">
      <div class="info-icon">🗺️</div>
      <div><div class="info-label">Persebaran</div><div class="info-value">${animal.sebaran}</div></div>
    </div>
    <div class="info-divider"></div>
    <div class="info-row">
      <div class="info-icon">🍃</div>
      <div><div class="info-label">Makanan</div><div class="info-value">${animal.makanan}</div></div>
    </div>
    <div class="info-row">
      <div class="info-icon">📅</div>
      <div><div class="info-label">Umur</div><div class="info-value">${animal.umur}</div></div>
    </div>
    <div class="info-row">
      <div class="info-icon">🔍</div>
      <div><div class="info-label">Ciri Khas</div><div class="info-value">${animal.ciriKhas}</div></div>
    </div>
    <div class="info-divider"></div>
    <div class="info-row">
      <div class="info-icon">⚠️</div>
      <div>
        <div class="info-label">Ancaman</div>
        <div class="threat-tags">${animal.ancaman.map(t=>`<span class="threat-tag">${t}</span>`).join('')}</div>
      </div>
    </div>
    <div class="info-row">
      <div class="info-icon">🛡️</div>
      <div>
        <div class="info-label">Cara Pelestarian</div>
        <div class="conservation-tags">${animal.pelestarian.map(t=>`<span class="conservation-tag">${t}</span>`).join('')}</div>
      </div>
    </div>
    <div class="info-divider"></div>
    <div class="fact-box">
      <div class="fact-title">💡 Fakta Unik</div>
      <p>${animal.fakta}</p>
    </div>
    <div style="height:1rem"></div>
  `;

  infoPanel.style.display = 'flex';
  requestAnimationFrame(() => infoPanel.classList.add('open'));

  // Camera zoom animation toward animal
  startZoomToAnimal(animal);

  // Start orbit mode
  infoModeOrbit  = true;
  orbitTarget    = animal.position.clone().add(new THREE.Vector3(0, 1.5, 0));
  orbitRadius    = 9;
  orbitAngle     = 0;
}

function closeInfoPanel() {
  if (!infoOpen) return;
  infoOpen      = false;
  infoModeOrbit = false;
  currentAnimal = null;

  infoPanel.classList.remove('open');
  setTimeout(() => { infoPanel.style.display = 'none'; }, 420);

  ePrompt.style.display = 'none';
  zoneLabel.style.display = 'none';
  nearbyAnimal = null;

  // Restore HUD
  crosshair.style.display = 'block';
  hud.style.display = 'flex';
  compass.style.display = 'block';
  minimapWrap.style.display = 'flex';
  speedIndicator.style.display = 'flex';

  // Resume – re-lock pointer
  setTimeout(() => {
    controls.lock();
  }, 500);
}

// Camera zoom animation
let zoomTween = null;

// ─── BOBBING STATE ───────────────────────────────────────────
let bobTime       = 0;
let bobActive     = false;
let lastBobY      = PLAYER_HEIGHT;
const BOB_FREQ_WALK = 2.2;
const BOB_FREQ_RUN  = 3.8;
const BOB_AMP_WALK  = 0.055;
const BOB_AMP_RUN   = 0.10;
const BOB_SIDE_MULT = 0.4;

// ─── AUDIO STATE ─────────────────────────────────────────────
let audioCtx         = null;
let audioMuted       = false;
let forestGainNode   = null;
let waterGainNode    = null;
let footstepTimeout  = null;
let audioStarted     = false;

// ─── MINIMAP STATE ───────────────────────────────────────────
const MM_WORLD = 300;   // half world size shown on map
const MM_SIZE  = 130;   // px
let mmInitialized = false;
function startZoomToAnimal(animal) {
  const target = animal.position.clone().add(new THREE.Vector3(0, 1.8, 0));
  const dir    = camera.position.clone().sub(target).normalize();
  const dest   = target.clone().add(dir.multiplyScalar(orbitRadius));

  // Simple lerp over ~1 second (handled in animate)
  zoomTween = { start: camera.position.clone(), end: dest, t: 0, duration: 1.0, target };
}

// ─── MOVEMENT ────────────────────────────────────────────────
const _dir     = new THREE.Vector3();
const _side    = new THREE.Vector3();
const _camPos  = new THREE.Vector3();

function processMovement(dt) {
  if (infoOpen || !isPointerLocked) {
    processBobbing(dt, false, false);
    updateSpeedDots(false, false);
    return;
  }

  const isRunning = keys['ShiftLeft'] || keys['ShiftRight'];
  const speed  = isRunning ? RUN_SPEED : WALK_SPEED;

  camera.getWorldDirection(_dir);
  _dir.y = 0;
  _dir.normalize();
  _side.crossVectors(camera.up, _dir).normalize();

  let mx = 0, mz = 0;
  if (keys['KeyW']) { mx +=  _dir.x; mz +=  _dir.z; }
  if (keys['KeyS']) { mx += -_dir.x; mz += -_dir.z; }
  if (keys['KeyA']) { mx +=  _side.x; mz +=  _side.z; }
  if (keys['KeyD']) { mx += -_side.x; mz += -_side.z; }

  const isMoving = (mx !== 0 || mz !== 0);

  if (isMoving) {
    const len = Math.sqrt(mx*mx + mz*mz);
    mx /= len; mz /= len;

    const newX = camera.position.x + mx * speed * dt;
    const newZ = camera.position.z + mz * speed * dt;

    if (!checkCollisionAt(newX, camera.position.z)) camera.position.x = newX;
    if (!checkCollisionAt(camera.position.x, newZ)) camera.position.z = newZ;
  }

  processBobbing(dt, isMoving, isRunning);
  updateSpeedDots(isMoving, isRunning);
}

function checkCollisionAt(x, z) {
  _camPos.set(x, PLAYER_HEIGHT, z);
  for (const obj of collidables) {
    if (!obj.geometry) continue;
    obj.geometry.computeBoundingBox();
    const box = new THREE.Box3().setFromObject(obj);
    // Shrink slightly so we can walk close
    box.expandByScalar(-0.3);
    const sphere = new THREE.Sphere(_camPos, 0.5);
    if (box.intersectsSphere(sphere)) return true;
  }
  return false;
}

// ─── ORBIT (info mode) ───────────────────────────────────────
function processOrbit(dt) {
  if (!infoModeOrbit) return;

  // Mouse drag: left button
  orbitAngle += dt * 0.4; // auto-slow rotate; mouse delta applied via events

  const x = orbitTarget.x + Math.cos(orbitAngle) * orbitRadius;
  const z = orbitTarget.z + Math.sin(orbitAngle) * orbitRadius;
  camera.position.set(x, orbitTarget.y + 0.8, z);
  camera.lookAt(orbitTarget);
}

// Mouse drag for orbit
let isOrbitDragging = false;
let lastMouseX = 0;
document.addEventListener('mousedown', e => {
  if (infoModeOrbit && e.button === 0) { isOrbitDragging = true; lastMouseX = e.clientX; }
});
document.addEventListener('mouseup', () => { isOrbitDragging = false; });
document.addEventListener('mousemove', e => {
  if (isOrbitDragging && infoModeOrbit) {
    const dx = e.clientX - lastMouseX;
    orbitAngle -= dx * 0.005;
    lastMouseX = e.clientX;
  }
});

// Scroll zoom in info mode
document.addEventListener('wheel', e => {
  if (infoModeOrbit) {
    orbitRadius = Math.max(3, Math.min(18, orbitRadius + e.deltaY * 0.02));
    e.preventDefault();
  }
}, { passive: false });

// ─── ANIMATE LOOP ────────────────────────────────────────────
function animate(timestamp) {
  requestAnimationFrame(animate);
  clock.update(timestamp);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.getElapsed();

  // Movement (first-person)
  processMovement(dt);

  // Zoom tween (when opening info panel)
  if (zoomTween) {
    zoomTween.t += dt / zoomTween.duration;
    if (zoomTween.t >= 1) {
      zoomTween.t = 1;
      zoomTween = null;
    } else {
      const t = easeInOut(zoomTween.t);
      camera.position.lerpVectors(zoomTween.start, zoomTween.end, t);
      camera.lookAt(zoomTween.target);
    }
  }

  // Orbit mode (info panel open)
  if (infoModeOrbit && !zoomTween) {
    processOrbit(dt);
  }

  // Animate cloud movement
  clouds.forEach(c => {
    c.group.position.x += c.speed * dt;
    if (c.group.position.x > 300) c.group.position.x = -300;
  });

  // Animate birds
  birds.forEach(b => {
    b.angle += b.speed * dt;
    b.group.position.x = Math.cos(b.angle) * b.radius;
    b.group.position.z = Math.sin(b.angle) * b.radius;
    b.group.position.y = b.height + Math.sin(elapsed * 0.6 + b.angle) * 1.5;
    b.group.rotation.y = -b.angle + Math.PI / 2;
    // Wing flap
    const flap = Math.sin(elapsed * 4 + b.angle * 2) * 0.35;
    b.wingL.rotation.x =  flap;
    b.wingR.rotation.x = -flap;
  });

  // Animate leaf particles (wind sway)
  particles.forEach(p => {
    const pos = p.points.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let y = pos.getY(i);
      y -= 0.8 * dt;
      if (y < 0.1) y = 1 + Math.random() * 18;
      pos.setY(i, y);
      // Side drift
      pos.setX(i, pos.getX(i) + Math.sin(elapsed * 0.5 + i * 0.3) * 0.015);
    }
    pos.needsUpdate = true;
  });

  // Animate tree leaves (wind)
  const windStrength = 0.012;
  treeLeaves.forEach(l => {
    l.mesh.rotation.z = Math.sin(elapsed * 1.3 + l.phase) * windStrength * 3;
    l.mesh.rotation.x = Math.cos(elapsed * 0.9 + l.phase) * windStrength * 2;
  });

  // Animate zone vegetation (pakis, semak, bunga)
  zoneVegetation.forEach(v => {
    if (v.type === 'fern') {
      v.mesh.rotation.z = Math.sin(elapsed * 1.1 + v.phase) * 0.06;
      v.mesh.rotation.x = Math.cos(elapsed * 0.8 + v.phase) * 0.04;
    } else if (v.type === 'bush') {
      v.mesh.position.y += Math.sin(elapsed * 1.4 + v.phase) * 0.0008;
    } else if (v.type === 'flower') {
      v.mesh.rotation.y  = Math.sin(elapsed * 0.6 + v.phase) * 0.12;
      v.mesh.rotation.z  = Math.cos(elapsed * 0.9 + v.phase) * 0.08;
    }
  });

  // Animate waterfall UV scroll
  if (waterfall) {
    waterfall.position.y = 0.5 + Math.sin(elapsed * 2) * 0.05;
    if (waterfall.material.map) {
      waterfall.material.map.offset.y -= dt * 1.5;
    }
  }

  // Animate waterfall mist particles
  if (waterParticles) {
    const wpos = waterParticles.geometry.attributes.position;
    for (let i = 0; i < wpos.count; i++) {
      let y = wpos.getY(i);
      y -= dt * 0.5;
      if (y < 0) y = 2 + Math.random();
      wpos.setY(i, y);
      wpos.setX(i, wpos.getX(i) + (Math.random() - 0.5) * 0.04);
    }
    wpos.needsUpdate = true;
  }

  // Pulse zone rings + zone number rotation
  zoneGroups.forEach((z, i) => {
    z.group.children.forEach(child => {
      if (child.userData && child.userData.isRing) {
        child.material.opacity = 0.3 + Math.sin(elapsed * 2.5 + i) * 0.2;
        child.rotation.z += dt * 0.3;
      }
    });
    // Zone number billboard berputar pelan
    const numBill = z.group.children.find(c => c.children && c.children.length > 1 && !c.userData.isAnimalModel && !c.userData.isRing);
    if (numBill) numBill.rotation.y = elapsed * 0.5 + i;
  });

  // Animate zone spotlights
  zoneSpotlights.forEach((zs, i) => {
    const isNearby = nearbyAnimal && nearbyAnimal.animal.id === zs.animal.id;
    const targetIntensity = isNearby ? 6 : 1.8;
    zs.spot.intensity += (targetIntensity - zs.spot.intensity) * Math.min(dt * 3, 1);
    // Halo ring
    const targetOpacity = isNearby ? 0.6 : 0.18 + Math.sin(elapsed * 1.5 + i) * 0.08;
    zs.halo.material.opacity += (targetOpacity - zs.halo.material.opacity) * Math.min(dt * 3, 1);
    zs.halo.rotation.z += dt * (isNearby ? 0.8 : 0.2);
    zs.halo.position.y = 4.5 + Math.sin(elapsed * 1.2 + i) * 0.3;
  });

  // Update compass
  updateCompass();

  // Update minimap
  updateMinimap();

  // Update audio proximity
  updateAudioProximity();

  // Update GLTF animation mixers
  animalMixers.forEach(({ mixer }) => mixer.update(dt));

  // Animate animals (skeleton rig prosedural)
  animateAnimals(elapsed);

  // Proximity check
  checkProximity();

  renderer.render(scene, camera);
}

// ─── EASING ──────────────────────────────────────────────────
function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

// ─── INPUT EVENTS ────────────────────────────────────────────
document.addEventListener('keydown', e => {
  keys[e.code] = true;

  // E key – open info panel
  if (e.code === 'KeyE' && nearbyAnimal && !infoOpen && isPointerLocked) {
    openInfoPanel(nearbyAnimal.animal);
  }

  // ESC – handled by PointerLockControls natively (unlocks)
  // Additional: close info panel on ESC
  if (e.code === 'Escape' && infoOpen) {
    closeInfoPanel();
  }

  // F key – fullscreen
  if (e.code === 'KeyF') {
    toggleFullscreen();
  }

  // M key – mute/unmute
  if (e.code === 'KeyM') {
    toggleAudio();
  }
});

document.addEventListener('keyup', e => {
  keys[e.code] = false;
});

// ─── BUTTONS ─────────────────────────────────────────────────
btnStart.addEventListener('click', () => {
  startScreen.classList.add('hidden');
  setTimeout(() => {
    controls.lock();
    crosshair.style.display = 'block';
    hud.style.display = 'flex';
    compass.style.display = 'block';
    minimapWrap.style.display = 'flex';
    speedIndicator.style.display = 'flex';
    btnFullscreen.style.display = 'flex';
    btnAudio.style.display = 'flex';
    startAmbientAudio();
  }, 300);
});

btnClose.addEventListener('click', () => {
  closeInfoPanel();
});

// Click on pause overlay to resume
pauseOverlay.addEventListener('click', () => {
  if (!infoOpen) {
    controls.lock();
  }
});

// ─── FULLSCREEN ──────────────────────────────────────────────
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
    btnFullscreen.textContent = '⛶';
    btnFullscreen.title = 'Keluar Fullscreen (F)';
  } else {
    document.exitFullscreen();
    btnFullscreen.textContent = '⛶';
    btnFullscreen.title = 'Fullscreen (F)';
  }
}

btnFullscreen.addEventListener('click', () => toggleFullscreen());

// ─── AUDIO TOGGLE ────────────────────────────────────────────
function toggleAudio() {
  audioMuted = !audioMuted;
  if (audioCtx) {
    if (audioMuted) {
      audioCtx.suspend();
      btnAudio.textContent = '🔇';
      btnAudio.classList.add('muted');
    } else {
      audioCtx.resume();
      btnAudio.textContent = '🔊';
      btnAudio.classList.remove('muted');
    }
  }
}

btnAudio.addEventListener('click', () => {
  if (!audioStarted) {
    startAmbientAudio();
  }
  toggleAudio();
});

// ─── RESIZE ──────────────────────────────────────────────────
window.addEventListener('resize', () => {
  if (!renderer || !camera) return;
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});
