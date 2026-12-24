// Interactive isometric 3D circuit-board hub built with classic Three.js APIs.
import { STATIONS } from './data.js?v=20261224f';

const THEMES = {
  dark: {
    bg: 0x070a0e,
    fog: 0x070a0e,
    floorBase: '#070a0e',
    gridLine: 'rgba(125, 249, 255, 0.085)',
    gridCross: 'rgba(200, 240, 245, 0.28)',
    bodyMat: 0x161c24,
    metalMat: 0x26313d,
    trimMat: 0x3b4958,
    accent: 0x7df9ff,
    accentHex: '#7df9ff',
    traceBase: 0x29525e,
    traceActive: 0x7df9ff,
    ambient: 0x6f8fa0,
    ambientInt: 0.72,
    keyColor: 0xdff6ff,
    keyInt: 1.05,
    rimColor: 0x38bdf8,
    rimInt: 0.55,
    particleOpacity: 0.55,
  },
  light: {
    bg: 0xeef2f5,
    fog: 0xeef2f5,
    floorBase: '#eef2f5',
    gridLine: 'rgba(15, 23, 42, 0.08)',
    gridCross: 'rgba(14, 116, 144, 0.34)',
    bodyMat: 0xdce4ea,
    metalMat: 0x94a3b8,
    trimMat: 0x64748b,
    accent: 0x0e7490,
    accentHex: '#0e7490',
    traceBase: 0x94b8c4,
    traceActive: 0x0e7490,
    ambient: 0xffffff,
    ambientInt: 0.95,
    keyColor: 0xffffff,
    keyInt: 0.9,
    rimColor: 0x0891b2,
    rimInt: 0.35,
    particleOpacity: 0.35,
  },
};

function makeGridTexture(theme) {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  ctx.fillStyle = theme.floorBase;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = theme.gridLine;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(size, 0);
  ctx.moveTo(0, 0); ctx.lineTo(0, size);
  ctx.stroke();

  // Subtle '+' crosshair at tile corner (signature reference detail)
  ctx.strokeStyle = theme.gridCross;
  ctx.lineWidth = 2;
  const arm = 8;
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(arm, 0);
  ctx.moveTo(size - arm, 0); ctx.lineTo(size, 0);
  ctx.moveTo(0, 0); ctx.lineTo(0, arm);
  ctx.moveTo(0, size - arm); ctx.lineTo(0, size);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(22, 22);
  tex.anisotropy = 4;
  return tex;
}

function makeWorldMapTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#071318';
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = 'rgba(125,249,255,0.65)';
  const blobs = [
    [28, 30, 38, 22], [50, 56, 22, 26], [70, 82, 18, 28],
    [118, 28, 42, 20], [118, 56, 30, 36], [160, 30, 54, 28],
    [194, 62, 24, 16], [210, 88, 28, 16],
  ];
  blobs.forEach(([x, y, w, h]) => ctx.fillRect(x, y, w, h));
  // Subtle Nepal marker dot
  ctx.fillStyle = '#4ade80';
  ctx.beginPath();
  ctx.arc(178, 49, 4, 0, Math.PI * 2);
  ctx.fill();
  return new THREE.CanvasTexture(c);
}

export class HubScene {
  constructor({ canvas, labelsLayer, onSelect, onHover, onFps }) {
    this.canvas = canvas;
    this.labelsLayer = labelsLayer;
    this.onSelect = onSelect;
    this.onHover = onHover;
    this.onFps = onFps;

    this.themeName = 'dark';
    this.highQuality = true;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.hoveredId = null;
    this.activeId = null;
    this.visited = new Set();

    // Camera rig state (isometric perspective orbit + fly-to)
    this.defaultSpherical = { theta: 0.72, phi: 0.96, radius: 26.5 };
    this.targetSpherical = { ...this.defaultSpherical };
    this.currentSpherical = { ...this.defaultSpherical };
    this.defaultLook = new THREE.Vector3(0, 0.2, 0.3);
    this.targetLook = this.defaultLook.clone();
    this.currentLook = this.defaultLook.clone();

    this.isDragging = false;
    this.dragMoved = false;
    this.lastPointer = { x: 0, y: 0 };
    this.pointerNDC = new THREE.Vector2(-10, -10);
    this.raycaster = new THREE.Raycaster();
    this.tempVec = new THREE.Vector3();

    this.stationMeshes = new Map(); // id -> { group, hitTargets, labelEl, animRefs, traceMat, pulses }
    this.ledMeshes = [];
    this.bodyMaterials = [];
    this.metalMaterials = [];
    this.trimMaterials = [];
    this.glowMaterials = [];
    this.traceMaterials = new Map();
    this.pulseBeads = [];

    this.clock = new THREE.Clock();
    this.fpsFrames = 0;
    this.fpsTime = 0;
    this.rafId = 0;
    this.destroyed = false;

    this.init();
  }

  init() {
    const t = THEMES[this.themeName];

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setClearColor(t.bg, 1);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(t.bg);
    this.scene.fog = new THREE.FogExp2(t.fog, 0.017);

    this.camera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.5, 120);
    this.updateCameraTransform();

    // Lighting
    this.ambientLight = new THREE.AmbientLight(t.ambient, t.ambientInt);
    this.scene.add(this.ambientLight);

    this.keyLight = new THREE.DirectionalLight(t.keyColor, t.keyInt);
    this.keyLight.position.set(16, 26, 14);
    this.scene.add(this.keyLight);

    this.rimLight = new THREE.DirectionalLight(t.rimColor, t.rimInt);
    this.rimLight.position.set(-18, 12, -16);
    this.scene.add(this.rimLight);

    this.coreLight = new THREE.PointLight(t.accent, 2.6, 18, 1.5);
    this.coreLight.position.set(0, 2.2, 0);
    this.scene.add(this.coreLight);

    // Build shared materials
    this.matBody = this.trackMat(this.bodyMaterials, new THREE.MeshStandardMaterial({ color: t.bodyMat, roughness: 0.62, metalness: 0.45 }));
    this.matMetal = this.trackMat(this.metalMaterials, new THREE.MeshStandardMaterial({ color: t.metalMat, roughness: 0.35, metalness: 0.78 }));
    this.matTrim = this.trackMat(this.trimMaterials, new THREE.MeshStandardMaterial({ color: t.trimMat, roughness: 0.45, metalness: 0.65 }));
    this.matGlow = this.trackMat(this.glowMaterials, new THREE.MeshBasicMaterial({ color: t.accent }));
    this.matGlowSoft = this.trackMat(this.glowMaterials, new THREE.MeshBasicMaterial({ color: t.accent, transparent: true, opacity: 0.28 }));

    this.buildFloor(t);
    this.buildCoreProcessor();
    this.buildStations();
    this.buildHoverSpotlight(t);
    this.buildParticles(t);
    this.bindEvents();

    this.resize();
    this.animate();
  }

  trackMat(list, mat) {
    list.push(mat);
    return mat;
  }

  buildFloor(t) {
    this.floorTex = makeGridTexture(t);
    const geo = new THREE.PlaneGeometry(76, 76);
    this.floorMat = new THREE.MeshStandardMaterial({
      map: this.floorTex,
      roughness: 0.92,
      metalness: 0.08,
    });
    const floor = new THREE.Mesh(geo, this.floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    this.scene.add(floor);
  }

  buildCoreProcessor() {
    const core = new THREE.Group();

    // Base plinth
    const base = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.22, 3.2), this.matBody);
    base.position.y = 0.11;
    core.add(base);

    // Metallic contact pins on all 4 sides
    const pinGeo = new THREE.BoxGeometry(0.11, 0.14, 0.38);
    for (let i = -5; i <= 5; i++) {
      const offset = i * 0.24;
      const p1 = new THREE.Mesh(pinGeo, this.matTrim);
      p1.position.set(offset, 0.07, 1.72);
      core.add(p1);
      const p2 = p1.clone(); p2.position.z = -1.72; core.add(p2);
      const p3 = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.14, 0.11), this.matTrim);
      p3.position.set(1.72, 0.07, offset);
      core.add(p3);
      const p4 = p3.clone(); p4.position.x = -1.72; core.add(p4);
    }

    // Glowing collar
    const collar = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.16, 2.55), this.matGlow);
    collar.position.y = 0.28;
    core.add(collar);

    // Upper chip die
    const die = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.26, 2.05), this.matMetal);
    die.position.y = 0.44;
    core.add(die);

    // Inner glowing square
    const inset = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.05, 1.18), this.matGlow);
    inset.position.y = 0.59;
    core.add(inset);

    // Floating holographic halo plane
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.4), this.matGlowSoft);
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = 0.02;
    core.add(halo);
    this.coreHalo = halo;

    // Rotating subtle orbit ring
    this.coreRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.2, 0.025, 8, 48),
      this.matGlowSoft
    );
    this.coreRing.rotation.x = Math.PI / 2;
    this.coreRing.position.y = 0.85;
    core.add(this.coreRing);

    this.scene.add(core);
  }

  buildTrace(station) {
    const t = THEMES[this.themeName];
    const mat = new THREE.MeshBasicMaterial({ color: t.traceBase, transparent: true, opacity: 0.9 });
    this.traceMaterials.set(station.id, mat);

    const pts = station.route.map(([x, y, z]) => new THREE.Vector3(x, y + 0.015, z));
    let totalLen = 0;
    const segments = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const len = Math.hypot(dx, dz);
      totalLen += len;
      segments.push({ a, b, len });

      const strip = new THREE.Mesh(new THREE.BoxGeometry(len + 0.07, 0.02, 0.075), mat);
      strip.position.set((a.x + b.x) / 2, 0.012, (a.z + b.z) / 2);
      strip.rotation.y = -Math.atan2(dz, dx);
      this.scene.add(strip);
    }

    // Animated pulse beads gliding along the circuit path
    for (let p = 0; p < 2; p++) {
      const bead = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.05, 0.18),
        this.matGlow
      );
      this.scene.add(bead);
      this.pulseBeads.push({
        id: station.id,
        mesh: bead,
        segments,
        totalLen,
        phase: p * 0.5 + Math.random() * 0.15,
        speed: 0.16 + Math.random() * 0.06,
      });
    }
  }

  buildStations() {
    STATIONS.forEach((station) => {
      this.buildTrace(station);

      const group = new THREE.Group();
      group.position.set(station.pos[0], 0, station.pos[2]);

      // Circular/square pad
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.78, 0.12, 24), this.matBody);
      pad.position.y = 0.06;
      group.add(pad);

      const animRefs = {};
      if (station.id === 'domains') this.populateDomainsPortal(group, animRefs);
      else if (station.id === 'works') this.populateServerRacks(group, animRefs);
      else if (station.id === 'contact') this.populateRadarDish(group, animRefs);
      else if (station.id === 'experience') this.populateWorldConsole(group, animRefs);
      else if (station.id === 'skills') this.populateRobotArm(group, animRefs);
      else if (station.id === 'resume') this.populateArchiveKiosk(group, animRefs);
      else if (station.id === 'about') this.populateCommandDesk(group, animRefs);

      // Invisible generous hit cylinder for effortless hovering/clicking
      const hitMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(1.9, 1.9, 3.2, 12),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitMesh.position.y = 1.5;
      hitMesh.userData.stationId = station.id;
      group.add(hitMesh);

      this.scene.add(group);

      // Projected HTML label button
      const labelEl = document.createElement('button');
      labelEl.type = 'button';
      labelEl.className = 'node-label';
      labelEl.dataset.station = station.id;
      labelEl.innerHTML = `<span class="node-key">${station.key}</span><span>${station.label}</span><span class="node-check" aria-hidden="true"></span>`;
      labelEl.addEventListener('pointerenter', () => this.setHover(station.id, true));
      labelEl.addEventListener('pointerleave', () => this.setHover(null, false));
      labelEl.addEventListener('click', (e) => {
        e.stopPropagation();
        this.onSelect(station.id);
      });
      this.labelsLayer.appendChild(labelEl);

      this.stationMeshes.set(station.id, {
        station,
        group,
        hitMesh,
        labelEl,
        animRefs,
        labelWorldPos: new THREE.Vector3(
          station.pos[0] + station.labelOffset[0],
          station.labelOffset[1],
          station.pos[2] + station.labelOffset[2]
        ),
      });
    });
  }

  populateDomainsPortal(group, animRefs) {
    // Sleek architectural gateway arch (echoing the reference's Backstage portal)
    const pillarGeo = new THREE.BoxGeometry(0.55, 2.75, 0.9);
    const left = new THREE.Mesh(pillarGeo, this.matBody);
    left.position.set(-0.98, 1.4, 0);
    const right = left.clone();
    right.position.x = 0.98;
    const cap = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.52, 0.96), this.matMetal);
    cap.position.y = 2.78;
    group.add(left, right, cap);

    // Inner glowing energy membrane
    const membrane = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.3), this.matGlowSoft);
    membrane.position.y = 1.38;
    group.add(membrane);
    animRefs.membrane = membrane;

    // Vertical LED status bars
    [-1.27, 1.27].forEach((x) => {
      [0.7, 1.25, 1.8].forEach((y) => {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.36, 0.08), this.matGlow);
        bar.position.set(x, y, 0.36);
        group.add(bar);
        this.ledMeshes.push(bar);
      });
    });
  }

  populateServerRacks(group) {
    const layout = [
      [-1.1, -0.7, 2.1], [0, -0.85, 2.55], [1.1, -0.7, 2.0],
      [-0.95, 0.35, 1.85], [0.15, 0.45, 2.3], [1.15, 0.35, 1.65],
    ];
    layout.forEach(([x, z, h], idx) => {
      const rack = new THREE.Mesh(new THREE.BoxGeometry(0.68, h, 0.72), this.matBody);
      rack.position.set(x, h / 2 + 0.1, z);
      group.add(rack);

      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.08, 0.76), this.matMetal);
      cap.position.set(x, h + 0.12, z);
      group.add(cap);

      // Glowing server blade strips
      for (let b = 0; b < 3; b++) {
        const led = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.055, 0.04), this.matGlow);
        led.position.set(x, 0.55 + b * 0.48, z + 0.37);
        led.userData.phase = idx * 0.9 + b * 0.7;
        group.add(led);
        this.ledMeshes.push(led);
      }
    });
  }

  populateRadarDish(group, animRefs) {
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.44, 1.25, 12), this.matMetal);
    stem.position.y = 0.72;
    group.add(stem);

    const turret = new THREE.Group();
    turret.position.y = 1.48;
    const dish = new THREE.Mesh(
      new THREE.CylinderGeometry(1.18, 0.35, 0.58, 22, 1, true),
      this.matBody
    );
    dish.rotation.x = Math.PI * 0.32;
    turret.add(dish);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.16, 0.045, 8, 28), this.matGlow);
    rim.position.set(0, 0.17, 0.24);
    rim.rotation.x = -Math.PI * 0.18;
    turret.add(rim);

    const needle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.9, 8), this.matTrim);
    needle.position.set(0, 0.32, 0.52);
    needle.rotation.x = Math.PI * 0.32;
    turret.add(needle);

    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), this.matGlow);
    tip.position.set(0, 0.58, 0.9);
    turret.add(tip);

    group.add(turret);
    animRefs.turret = turret;

    // Expanding signal ring
    const sigRing = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.03, 8, 32), this.matGlowSoft);
    sigRing.rotation.x = Math.PI / 2;
    sigRing.position.y = 0.25;
    group.add(sigRing);
    animRefs.sigRing = sigRing;
  }

  populateWorldConsole(group) {
    const desk = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.78, 0.92), this.matBody);
    desk.position.set(0, 0.5, 0);
    group.add(desk);

    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.9, 0.18), this.matMetal);
    stand.position.set(0, 1.05, -0.2);
    group.add(stand);

    const mapTex = makeWorldMapTexture();
    const screenMat = new THREE.MeshBasicMaterial({ map: mapTex });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.05, 1.05), screenMat);
    screen.position.set(0, 1.65, -0.05);
    screen.rotation.x = -0.18;
    group.add(screen);

    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.18, 1.18, 0.08), this.matMetal);
    frame.position.set(0, 1.65, -0.1);
    frame.rotation.x = -0.18;
    group.add(frame);
  }

  populateRobotArm(group, animRefs) {
    const turntable = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.05, 0.25, 20), this.matMetal);
    turntable.position.set(-0.35, 0.22, 0);
    group.add(turntable);

    const armPivot = new THREE.Group();
    armPivot.position.set(-0.35, 0.35, 0);

    const boom1 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.45, 0.32), this.matTrim);
    boom1.position.set(0, 0.65, 0);
    boom1.rotation.z = -0.32;
    armPivot.add(boom1);

    const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 14), this.matMetal);
    elbow.position.set(0.24, 1.28, 0);
    armPivot.add(elbow);

    const boom2 = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.22, 0.22), this.matTrim);
    boom2.position.set(0.76, 1.24, 0);
    boom2.rotation.z = -0.18;
    armPivot.add(boom2);

    group.add(armPivot);
    animRefs.armPivot = armPivot;

    // Floating glowing data cube
    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.72, 0.72), this.matGlow);
    cube.position.set(0.95, 0.85, 0.2);
    group.add(cube);
    animRefs.cube = cube;
  }

  populateArchiveKiosk(group) {
    const tower = new THREE.Mesh(new THREE.BoxGeometry(1.35, 2.35, 0.82), this.matBody);
    tower.position.set(0, 1.28, 0);
    group.add(tower);

    const sideFin = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.1, 0.96), this.matMetal);
    sideFin.position.set(-0.72, 1.25, 0);
    group.add(sideFin);
    const sideFin2 = sideFin.clone();
    sideFin2.position.x = 0.72;
    group.add(sideFin2);

    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.28), this.matGlowSoft);
    screen.position.set(0, 1.52, 0.43);
    group.add(screen);

    for (let i = 0; i < 4; i++) {
      const line = new THREE.Mesh(new THREE.BoxGeometry(0.68 - (i === 3 ? 0.25 : 0), 0.05, 0.03), this.matGlow);
      line.position.set(i === 3 ? -0.12 : 0, 1.88 - i * 0.22, 0.44);
      group.add(line);
    }
  }

  populateCommandDesk(group) {
    const table = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.14, 1.1), this.matMetal);
    table.position.set(0, 0.88, -0.15);
    group.add(table);

    [-0.88, 0.88].forEach((x) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.8, 0.9), this.matBody);
      leg.position.set(x, 0.45, -0.15);
      group.add(leg);
    });

    // Dual glowing monitors
    [-0.48, 0.48].forEach((x, idx) => {
      const mon = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.56, 0.06), this.matBody);
      mon.position.set(x, 1.32, -0.4);
      mon.rotation.y = idx === 0 ? 0.18 : -0.18;
      group.add(mon);

      const face = new THREE.Mesh(new THREE.PlaneGeometry(0.74, 0.44), this.matGlowSoft);
      face.position.set(x + (idx === 0 ? 0.01 : -0.01), 1.32, -0.365);
      face.rotation.y = idx === 0 ? 0.18 : -0.18;
      group.add(face);
    });

    // Minimalist operator chair
    const chair = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.62, 0.55), this.matBody);
    chair.position.set(0, 0.42, 0.68);
    group.add(chair);
  }

  buildHoverSpotlight(t) {
    this.spotlightGroup = new THREE.Group();
    this.spotlightRingMat = new THREE.MeshBasicMaterial({
      color: t.accent,
      transparent: true,
      opacity: 0,
    });
    this.spotlightRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.045, 10, 48),
      this.spotlightRingMat
    );
    this.spotlightRing.rotation.x = Math.PI / 2;
    this.spotlightRing.position.y = 0.09;
    this.spotlightGroup.add(this.spotlightRing);

    this.spotlightBeamMat = new THREE.MeshBasicMaterial({
      color: t.accent,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.spotlightBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(1.9, 1.9, 3.6, 32, 1, true),
      this.spotlightBeamMat
    );
    this.spotlightBeam.position.y = 1.82;
    this.spotlightGroup.add(this.spotlightBeam);

    this.spotlightLight = new THREE.PointLight(t.accent, 0, 10, 1.6);
    this.spotlightLight.position.set(0, 2.5, 0);
    this.spotlightGroup.add(this.spotlightLight);

    this.spotlightOpacity = 0;
    this.scene.add(this.spotlightGroup);
  }

  buildParticles(t) {
    const count = 160;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 34;
      positions[i * 3 + 1] = 0.4 + Math.random() * 8.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 34;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.particleMat = new THREE.PointsMaterial({
      color: t.accent,
      size: 0.085,
      transparent: true,
      opacity: t.particleOpacity,
    });
    this.particles = new THREE.Points(geo, this.particleMat);
    this.scene.add(this.particles);
  }

  bindEvents() {
    this.onResize = () => this.resize();
    this.onPointerDown = (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      this.isDragging = true;
      this.dragMoved = false;
      this.lastPointer.x = e.clientX;
      this.lastPointer.y = e.clientY;
    };
    this.onPointerMove = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (this.isDragging) {
        const dx = e.clientX - this.lastPointer.x;
        const dy = e.clientY - this.lastPointer.y;
        if (Math.hypot(dx, dy) > 3) this.dragMoved = true;
        this.targetSpherical.theta -= dx * 0.0052;
        this.targetSpherical.phi = Math.max(0.55, Math.min(1.22, this.targetSpherical.phi - dy * 0.004));
        this.lastPointer.x = e.clientX;
        this.lastPointer.y = e.clientY;
      }
    };
    this.onPointerUp = () => {
      if (this.isDragging && !this.dragMoved && this.hoveredId) {
        this.onSelect(this.hoveredId);
      }
      this.isDragging = false;
    };
    this.onWheel = (e) => {
      if (this.activeId) return;
      e.preventDefault();
      this.targetSpherical.radius = Math.max(15, Math.min(36, this.targetSpherical.radius + e.deltaY * 0.012));
    };

    window.addEventListener('resize', this.onResize);
    this.canvas.addEventListener('pointerdown', this.onPointerDown);
    window.addEventListener('pointermove', this.onPointerMove, { passive: true });
    window.addEventListener('pointerup', this.onPointerUp);
    this.canvas.addEventListener('wheel', this.onWheel, { passive: false });
  }

  resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    // Slight pull-back on narrow viewports so all nodes remain easy to tap
    if (w < 700 && !this.activeId) {
      this.defaultSpherical.radius = 33;
      this.targetSpherical.radius = Math.max(this.targetSpherical.radius, 31);
    } else if (!this.activeId) {
      this.defaultSpherical.radius = 26.5;
    }
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(this.highQuality ? Math.min(window.devicePixelRatio || 1, 2) : 1);
  }

  setHover(id, fromLabel = false) {
    if (this.hoveredId === id) return;
    this.hoveredId = id;
    this.canvas.classList.toggle('is-pointing', Boolean(id));
    if (id && !fromLabel && this.onHover) this.onHover(id);
    if (id && fromLabel && this.onHover) this.onHover(id);
  }

  focusStation(id) {
    this.activeId = id;
    if (!id) {
      this.targetLook.copy(this.defaultLook);
      this.targetSpherical = { ...this.defaultSpherical };
      return;
    }
    const entry = this.stationMeshes.get(id);
    if (!entry) return;
    const p = entry.station.pos;
    // Offset slightly right-of-center so the docked right drawer doesn't hide the monument
    this.targetLook.set(p[0] + 1.8, 0.9, p[2]);
    this.targetSpherical.radius = 15.5;
    this.targetSpherical.phi = 0.98;
  }

  resetView() {
    this.focusStation(null);
  }

  markVisited(id) {
    this.visited.add(id);
    const entry = this.stationMeshes.get(id);
    if (entry) entry.labelEl.classList.add('is-visited');
  }

  setTheme(name) {
    this.themeName = name === 'light' ? 'light' : 'dark';
    const t = THEMES[this.themeName];

    this.scene.background.setHex(t.bg);
    this.scene.fog.color.setHex(t.fog);
    this.renderer.setClearColor(t.bg, 1);

    this.ambientLight.color.setHex(t.ambient);
    this.ambientLight.intensity = t.ambientInt;
    this.keyLight.color.setHex(t.keyColor);
    this.keyLight.intensity = t.keyInt;
    this.rimLight.color.setHex(t.rimColor);
    this.rimLight.intensity = t.rimInt;
    this.coreLight.color.setHex(t.accent);

    this.bodyMaterials.forEach((m) => m.color.setHex(t.bodyMat));
    this.metalMaterials.forEach((m) => m.color.setHex(t.metalMat));
    this.trimMaterials.forEach((m) => m.color.setHex(t.trimMat));
    this.glowMaterials.forEach((m) => m.color.setHex(t.accent));
    this.particleMat.color.setHex(t.accent);
    this.particleMat.opacity = t.particleOpacity;
    if (this.spotlightRingMat) this.spotlightRingMat.color.setHex(t.accent);
    if (this.spotlightBeamMat) this.spotlightBeamMat.color.setHex(t.accent);
    if (this.spotlightLight) this.spotlightLight.color.setHex(t.accent);

    if (this.floorTex) this.floorTex.dispose();
    this.floorTex = makeGridTexture(t);
    this.floorMat.map = this.floorTex;
    this.floorMat.needsUpdate = true;
  }

  setHighQuality(on) {
    this.highQuality = Boolean(on);
    this.renderer.setPixelRatio(this.highQuality ? Math.min(window.devicePixelRatio || 1, 2) : 1);
    this.particles.visible = this.highQuality;
  }

  updateCameraTransform() {
    const { theta, phi, radius } = this.currentSpherical;
    const x = this.currentLook.x + radius * Math.sin(phi) * Math.sin(theta);
    const y = this.currentLook.y + radius * Math.cos(phi);
    const z = this.currentLook.z + radius * Math.sin(phi) * Math.cos(theta);
    this.camera.position.set(x, y, z);
    this.camera.lookAt(this.currentLook);
  }

  updateLabels() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.stationMeshes.forEach((entry, id) => {
      this.tempVec.copy(entry.labelWorldPos).project(this.camera);
      const visible = this.tempVec.z < 1 && this.tempVec.x > -1.15 && this.tempVec.x < 1.15 && this.tempVec.y > -1.15 && this.tempVec.y < 1.15;
      if (!visible) {
        entry.labelEl.style.opacity = '0';
        return;
      }
      const sx = (this.tempVec.x * 0.5 + 0.5) * w;
      const sy = (-this.tempVec.y * 0.5 + 0.5) * h;
      entry.labelEl.style.opacity = '1';
      entry.labelEl.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
      entry.labelEl.classList.toggle('is-active', id === this.hoveredId || id === this.activeId);
    });
  }

  raycastStations() {
    if (this.isDragging || this.activeId) return;
    const hits = [];
    this.stationMeshes.forEach((e) => hits.push(e.hitMesh));
    this.raycaster.setFromCamera(this.pointerNDC, this.camera);
    const found = this.raycaster.intersectObjects(hits, false);
    const id = found.length ? found[0].object.userData.stationId : null;
    if (id !== this.hoveredId) this.setHover(id, false);
  }

  animate() {
    if (this.destroyed) return;
    this.rafId = requestAnimationFrame(() => this.animate());

    const dt = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;
    const t = THEMES[this.themeName];

    // FPS tracking
    this.fpsFrames++;
    this.fpsTime += dt;
    if (this.fpsTime >= 0.45) {
      const fps = Math.round(this.fpsFrames / this.fpsTime);
      this.fpsFrames = 0;
      this.fpsTime = 0;
      if (this.onFps) this.onFps(Math.min(240, fps));
    }

    // Smooth camera damping
    const damp = this.reducedMotion ? 1 : Math.min(1, dt * 6.5);
    this.currentSpherical.theta += (this.targetSpherical.theta - this.currentSpherical.theta) * damp;
    this.currentSpherical.phi += (this.targetSpherical.phi - this.currentSpherical.phi) * damp;
    this.currentSpherical.radius += (this.targetSpherical.radius - this.currentSpherical.radius) * damp;
    this.currentLook.lerp(this.targetLook, damp);
    this.updateCameraTransform();

    // Subtle idle animations
    if (!this.reducedMotion) {
      this.coreRing.rotation.z = elapsed * 0.28;
      this.coreHalo.scale.setScalar(1 + Math.sin(elapsed * 2.1) * 0.05);
      this.particles.rotation.y = elapsed * 0.015;

      const domains = this.stationMeshes.get('domains');
      if (domains?.animRefs.membrane) {
        domains.animRefs.membrane.material.opacity = 0.2 + Math.sin(elapsed * 2.6) * 0.08;
      }

      const contact = this.stationMeshes.get('contact');
      if (contact?.animRefs.turret) {
        contact.animRefs.turret.rotation.y = elapsed * 0.42;
        const wave = (elapsed * 0.65) % 1;
        contact.animRefs.sigRing.scale.setScalar(0.8 + wave * 1.4);
      }

      const skills = this.stationMeshes.get('skills');
      if (skills?.animRefs.armPivot && skills?.animRefs.cube) {
        skills.animRefs.armPivot.rotation.y = Math.sin(elapsed * 0.85) * 0.42;
        skills.animRefs.cube.rotation.y = elapsed * 0.7;
        skills.animRefs.cube.position.y = 0.85 + Math.sin(elapsed * 2.2) * 0.14;
      }

      // Pulse beads moving along every circuit trace
      this.pulseBeads.forEach((b) => {
        const isHot = b.id === this.hoveredId || b.id === this.activeId;
        b.phase = (b.phase + dt * b.speed * (isHot ? 2.4 : 1)) % 1;
        let dist = b.phase * b.totalLen;
        for (const seg of b.segments) {
          if (dist <= seg.len) {
            const frac = seg.len > 0 ? dist / seg.len : 0;
            b.mesh.position.set(
              seg.a.x + (seg.b.x - seg.a.x) * frac,
              0.045,
              seg.a.z + (seg.b.z - seg.a.z) * frac
            );
            b.mesh.scale.setScalar(isHot ? 1.4 : 0.95);
            break;
          }
          dist -= seg.len;
        }
      });
    }

    // Highlight active/hovered trace lines
    this.traceMaterials.forEach((mat, id) => {
      const hot = id === this.hoveredId || id === this.activeId;
      mat.color.setHex(hot ? t.traceActive : t.traceBase);
    });

    // Smooth hover / focus spotlight beam + floor ring
    if (this.spotlightGroup) {
      const focusId = this.activeId || this.hoveredId;
      const focusEntry = focusId ? this.stationMeshes.get(focusId) : null;
      const targetOpacity = focusEntry ? (this.activeId ? 1.0 : 0.78) : 0;
      this.spotlightOpacity += (targetOpacity - this.spotlightOpacity) * Math.min(1, dt * 8.5);
      if (focusEntry) {
        const fp = focusEntry.station.pos;
        this.spotlightGroup.position.x += (fp[0] - this.spotlightGroup.position.x) * Math.min(1, dt * 11);
        this.spotlightGroup.position.z += (fp[2] - this.spotlightGroup.position.z) * Math.min(1, dt * 11);
      }
      const pulse = this.reducedMotion ? 1 : 1 + Math.sin(elapsed * 4.2) * 0.04;
      this.spotlightRing.scale.setScalar(pulse);
      this.spotlightRingMat.opacity = this.spotlightOpacity * 0.85;
      this.spotlightBeamMat.opacity = this.spotlightOpacity * (this.themeName === 'light' ? 0.065 : 0.09);
      this.spotlightLight.intensity = this.spotlightOpacity * 1.9;
    }

    this.raycastStations();
    this.renderer.render(this.scene, this.camera);
    this.updateLabels();
  }
}
