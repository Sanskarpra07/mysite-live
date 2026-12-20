(function () {
  const section = document.getElementById('experience');
  const stage = document.getElementById('tower-stage');
  const bar = document.getElementById('tower-bar-fill');
  const hint = document.getElementById('tower-hint');
  const role = document.getElementById('tower-role');
  const org = document.getElementById('tower-org');
  const bullets = document.getElementById('tower-bullets');
  const tabs = Array.from(document.querySelectorAll('.tower-tabs button'));
  if (!section || !stage || !bar || !hint || !role || !org || !bullets || !tabs.length) return;

  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const compactHeightQuery = window.matchMedia('(max-height: 520px), (max-width: 720px) and (max-height: 600px)');
  let reduce = reduceQuery.matches;
  let compactHeight = compactHeightQuery.matches;
  const floors = [
    {
      title: 'Foundation',
      org: 'Mega College · 2021 – present',
      bullets: ['Higher Secondary (+2), 2021 – 2023.', 'Bachelor in Computer Applications, 2023 – present.'],
    },
    {
      title: 'Receptionist',
      org: 'Swornim Multipurpose Co-operative · Aug – Nov 2023',
      bullets: ['Managed front-desk service and daily visitor communication.', 'Kept office operations running smoothly behind the scenes.'],
    },
    {
      title: 'Content Writer',
      org: 'Longtail E-Media · Aug 2024 – Present',
      bullets: ['Write and manage website content, including copy for hotel brands.', 'Support CMS workflows and content delivery.', 'Assist with server-side and technical publishing tasks.'],
    },
    {
      title: 'Open to work',
      org: 'Freelance and full-time · Now',
      bullets: ['Content writing and content handling.', 'Static web design and WordPress sites.'],
    },
  ];
  const jumpAt = [0.21, 0.51, 0.81, 1];
  let current = -1;
  let failed = false;

  const clamp = (value) => Math.min(1, Math.max(0, value));
  const easeOut = (value) => 1 - Math.pow(1 - value, 3);

  const fill = (index) => {
    const floor = floors[index];
    role.textContent = floor.title;
    org.textContent = floor.org;
    bullets.replaceChildren(...floor.bullets.map((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      return li;
    }));
    tabs.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  };

  const jump = (index) => {
    const total = Math.max(1, section.offsetHeight - window.innerHeight);
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + total * jumpAt[index], behavior: reduce ? 'auto' : 'smooth' });
  };

  tabs.forEach((button, index) => {
    button.addEventListener('click', () => jump(index));
    button.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const next = (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      jump(next);
      tabs[next].focus();
    });
  });

  const fallback = () => {
    if (failed) return;
    failed = true;
    section.classList.add('no3d');
    section.classList.remove('animation-in-view');
    section.removeAttribute('data-tower-ready');
    tabs.forEach((button) => { button.disabled = true; });
  };

  if (!window.THREE) {
    fallback();
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (error) {
    fallback();
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  stage.appendChild(renderer.domElement);
  renderer.domElement.addEventListener('webglcontextlost', fallback);
  section.setAttribute('data-tower-ready', '');
  fill(0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0.4, 9.5);
  camera.lookAt(0, 0.2, 0);
  scene.add(new THREE.AmbientLight(0xffffff, 0.8));
  const keyLight = new THREE.DirectionalLight(0xffffff, 0.9);
  keyLight.position.set(3, 5, 6);
  scene.add(keyLight);
  const tower = new THREE.Group();
  tower.position.set(-0.35, -1.7, 0);
  scene.add(tower);

  const root = document.documentElement;
  const css = (name) => getComputedStyle(root).getPropertyValue(name).trim();
  const materials = [];
  const lineMaterial = new THREE.LineBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35 });
  const material = (token, options) => {
    const value = new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.55, metalness: 0.08 }, options || {}));
    materials.push([value, token]);
    return value;
  };

  const roundedRect = (ctx, x, y, width, height, radius) => {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + width, y, x + width, y + height, radius);
    ctx.arcTo(x + width, y + height, x, y + height, radius);
    ctx.arcTo(x, y + height, x, y, radius);
    ctx.arcTo(x, y, x + width, y, radius);
    ctx.closePath();
  };

  const textures = [];
  const signTexture = (lineOne, lineTwo, lineThree) => {
    const canvas = document.createElement('canvas');
    canvas.width = 576;
    canvas.height = 288;
    const texture = new THREE.CanvasTexture(canvas);
    texture.anisotropy = 4;
    const draw = () => {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = css('--surface');
      roundedRect(ctx, 0, 0, canvas.width, canvas.height, 26);
      ctx.fill();
      ctx.fillStyle = css('--ink');
      ctx.font = '400 60px ' + css('--serif');
      ctx.fillText(lineOne, 32, 92);
      ctx.fillStyle = css('--muted');
      ctx.font = '500 27px ' + css('--sans');
      ctx.fillText(lineTwo, 32, 160);
      ctx.fillStyle = css('--accent');
      ctx.font = '600 30px ' + css('--sans');
      ctx.fillText(lineThree, 32, 222);
      texture.needsUpdate = true;
    };
    textures.push(draw);
    draw();
    return texture;
  };

  const applyTheme = () => {
    materials.forEach(([value, token]) => value.color.set(css('--' + token)));
    lineMaterial.color.set(css('--rule'));
    textures.forEach((draw) => draw());
  };
  document.addEventListener('smp:theme-change', applyTheme);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(applyTheme);

  const edged = (geometry, value) => {
    const mesh = new THREE.Mesh(geometry, value);
    mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geometry), lineMaterial));
    return mesh;
  };

  const addSign = (parent, x, y, index) => {
    const group = new THREE.Group();
    group.position.set(x, y, 0.1);
    parent.add(group);
    const floor = floors[index];
    const shortOrg = floor.org.length > 26 ? floor.org.slice(0, 24) + '…' : floor.org;
    const date = floor.org.split(' · ').pop();
    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(1.8, 0.9),
      new THREE.MeshBasicMaterial({ map: signTexture(floor.title, shortOrg, date), transparent: true })
    );
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.96, 0.05), material('accent-wash'));
    back.position.z = -0.03;
    group.add(back, face);
    const connector = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.05, 0.05), material('ink'));
    connector.position.set(0.85, y, 0.07);
    parent.add(connector);
    group.scale.setScalar(0.001);
    connector.scale.x = 0.001;
    return { group, connector };
  };

  const picks = [];
  const ground = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.4, 0.06, 48), material('paper-2'));
  ground.position.y = -0.03;
  tower.add(ground);

  const foundation = new THREE.Group();
  tower.add(foundation);
  const slab = edged(new THREE.BoxGeometry(2.6, 0.25, 1.8), material('accent'));
  slab.userData.i = 0;
  picks.push(slab);
  foundation.add(slab);
  const foundationSign = addSign(tower, 2.25, 0.4, 0);

  const random = (seed) => {
    const value = Math.sin(seed * 127.1) * 43758.5453;
    return value - Math.floor(value);
  };

  const buildFloor = (index, base) => {
    const group = new THREE.Group();
    group.position.y = base;
    tower.add(group);
    const core = edged(new THREE.BoxGeometry(2, 1, 1.3), material('paper-2'));
    core.userData.i = index;
    picks.push(core);
    group.add(core);
    const windows = [];
    for (let row = 0; row < 2; row += 1) {
      for (let column = 0; column < 3; column += 1) {
        const seed = row * 3 + column;
        const window = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, 0.04), material('accent-soft'));
        window.userData = {
          tx: -0.6 + column * 0.6,
          ty: 0.3 + row * 0.35,
          tz: 0.67,
          sx: (random(seed + index * 9) - 0.5) * 7,
          sy: 3 + random(seed + index * 5 + 2) * 3,
          sz: 2 + random(seed + index * 3 + 4) * 3,
          rx: random(seed + 1) * 6,
          ry: random(seed + 2) * 6,
          delay: seed * 0.07,
        };
        group.add(window);
        windows.push(window);
      }
    }
    return { group, core, windows, sign: addSign(group, 2.25, 0.5, index) };
  };

  const reception = buildFloor(1, 0.25);
  const writer = buildFloor(2, 1.3);

  const roof = edged(new THREE.BoxGeometry(2.2, 0.1, 1.5), material('accent'));
  roof.userData.i = 3;
  picks.push(roof);
  tower.add(roof);
  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 8), material('ink'));
  tower.add(antenna);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.12, 18, 18), material('accent'));
  beacon.userData.i = 3;
  picks.push(beacon);
  tower.add(beacon);
  const roofSign = addSign(tower, 2.25, 2.85, 3);

  const crane = new THREE.Group();
  crane.position.set(-1.9, 0, -0.2);
  tower.add(crane);
  const mast = new THREE.Mesh(new THREE.BoxGeometry(0.1, 4, 0.1), material('ink'));
  mast.position.y = 2;
  crane.add(mast);
  const jib = new THREE.Group();
  jib.position.y = 4;
  crane.add(jib);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.08, 0.08), material('ink'));
  arm.position.x = 0.9;
  jib.add(arm);
  const counterweight = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.2, 0.2), material('accent'));
  counterweight.position.x = -0.3;
  jib.add(counterweight);
  const hook = new THREE.Group();
  hook.position.x = 1.9;
  jib.add(hook);
  const rope = new THREE.Mesh(new THREE.BoxGeometry(0.02, 1, 0.02), material('ink'));
  hook.add(rope);
  const load = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.26, 0.26), material('accent-soft'));
  hook.add(load);

  const resize = () => {
    const width = stage.clientWidth || 1;
    const height = stage.clientHeight || 1;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  window.addEventListener('resize', resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(stage);
  resize();

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let down = null;
  let moved = 0;
  let drag = 0;
  let hovered = -1;

  const setPointer = (event) => {
    const bounds = stage.getBoundingClientRect();
    pointer.set(
      ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      -(((event.clientY - bounds.top) / bounds.height) * 2 - 1)
    );
  };
  const pick = () => {
    scene.updateMatrixWorld(true);
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(picks)[0];
    return hit ? hit.object.userData.i : -1;
  };
  stage.addEventListener('pointerdown', (event) => {
    down = { x: event.clientX, drag };
    moved = 0;
    stage.setPointerCapture(event.pointerId);
    stage.classList.add('drag');
  });
  stage.addEventListener('pointermove', (event) => {
    setPointer(event);
    if (down) {
      moved = Math.max(moved, Math.abs(event.clientX - down.x));
      drag = Math.max(-0.9, Math.min(0.9, down.drag + (event.clientX - down.x) * 0.006));
    }
    hovered = pick();
    stage.classList.toggle('hit', hovered > -1 && !down);
  });
  stage.addEventListener('pointerup', (event) => {
    stage.classList.remove('drag');
    setPointer(event);
    if (down && moved < 6) {
      const index = pick();
      if (index > -1) jump(index);
    }
    down = null;
  });
  stage.addEventListener('pointercancel', () => {
    stage.classList.remove('drag', 'hit');
    down = null;
  });
  stage.addEventListener('pointerleave', () => {
    hovered = -1;
    stage.classList.remove('hit');
  });

  const stageOf = (progress) => (progress < 0.22 ? 0 : progress < 0.52 ? 1 : progress < 0.82 ? 2 : 3);
  const setStage = (index) => {
    if (index !== current) {
      current = index;
      fill(index);
    }
  };

  const animateFloor = (floor, progress) => {
    const scale = easeOut(clamp(progress / 0.5));
    floor.core.scale.y = Math.max(scale, 0.001);
    floor.core.position.y = 0.5 * scale;
    floor.core.visible = progress > 0;
    floor.windows.forEach((window) => {
      const data = window.userData;
      const reveal = easeOut(clamp((progress - 0.25 - data.delay) / 0.4));
      window.visible = reveal > 0;
      window.position.set(
        data.sx * (1 - reveal) + data.tx,
        data.sy * (1 - reveal) + data.ty,
        data.sz * (1 - reveal) + data.tz
      );
      window.rotation.set(data.rx * (1 - reveal), data.ry * (1 - reveal), 0);
    });
    const sign = easeOut(clamp((progress - 0.75) / 0.25));
    floor.sign.group.scale.setScalar(Math.max(sign, 0.001));
    floor.sign.connector.scale.x = Math.max(sign, 0.001);
    floor.sign.group.visible = sign > 0.01;
    floor.sign.connector.visible = sign > 0.01;
  };

  const revealSign = (sign, progress) => {
    const scale = easeOut(clamp((progress - 0.6) / 0.4));
    sign.group.scale.setScalar(Math.max(scale, 0.001));
    sign.connector.scale.x = Math.max(scale, 0.001);
    sign.group.visible = scale > 0.01;
    sign.connector.visible = scale > 0.01;
  };

  const clock = new THREE.Clock();
  let smoothed = 0;
  let rotation = 0;
  let running = false;
  let visible = true;
  let pageHidden = Boolean(document.hidden);

  const frame = () => {
    if (!running) return;
    const delta = clock.getDelta();
    const follow = reduce ? 1 : 1 - Math.exp(-delta * 10);
    const bounds = section.getBoundingClientRect();
    const total = Math.max(1, section.offsetHeight - window.innerHeight);
    const progress = clamp(-bounds.top / total);
    smoothed += (progress - smoothed) * follow;
    setStage(stageOf(progress));
    bar.style.width = (smoothed * 100).toFixed(2) + '%';
    hint.style.opacity = progress < 0.03 ? '1' : '0.45';

    const foundationProgress = clamp(smoothed / 0.22);
    const receptionProgress = clamp((smoothed - 0.22) / 0.3);
    const writerProgress = clamp((smoothed - 0.52) / 0.3);
    const roofProgress = clamp((smoothed - 0.82) / 0.18);

    slab.position.y = 0.125 + (1 - easeOut(foundationProgress)) * 5;
    slab.visible = smoothed > 0.002;
    revealSign(foundationSign, foundationProgress);
    animateFloor(reception, receptionProgress);
    animateFloor(writer, writerProgress);

    const roofReveal = easeOut(roofProgress);
    roof.position.y = 2.35 + (1 - roofReveal) * 4;
    roof.visible = roofProgress > 0;
    antenna.scale.y = Math.max(roofReveal, 0.001);
    antenna.position.y = 2.4 + roofReveal * 0.5;
    antenna.visible = roofReveal > 0.05;
    const beaconReveal = easeOut(clamp((roofProgress - 0.5) / 0.5));
    beacon.position.y = 3.5;
    beacon.scale.setScalar(Math.max(beaconReveal, 0.001));
    beacon.visible = beaconReveal > 0.01;
    const roofSignReveal = easeOut(clamp((roofProgress - 0.7) / 0.3));
    roofSign.group.scale.setScalar(Math.max(roofSignReveal, 0.001));
    roofSign.connector.scale.x = Math.max(roofSignReveal, 0.001);
    roofSign.group.visible = roofSignReveal > 0.01;
    roofSign.connector.visible = roofSignReveal > 0.01;

    const top = 0.3 + (receptionProgress + writerProgress) * 1.05;
    const loadY = top + 1.1;
    const ropeLength = Math.max(0.3, 4 - loadY);
    rope.scale.y = ropeLength;
    rope.position.y = -ropeLength / 2;
    load.position.y = -ropeLength - 0.1;

    const targetRotation = -0.5 + drag;
    rotation += (targetRotation - rotation) * follow;
    if (!down && !reduce) drag *= Math.exp(-delta * 0.7);
    tower.rotation.y = rotation;

    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  };

  const syncRunning = () => {
    section.classList.toggle('animation-in-view', visible && !pageHidden && !compactHeight);
    const shouldRun = visible && !pageHidden && !compactHeight && !failed;
    if (shouldRun === running) return;
    running = shouldRun;
    if (running) {
      clock.getDelta();
      requestAnimationFrame(frame);
    }
  };

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncRunning();
    }, { threshold: 0 }).observe(section);
  }
  document.addEventListener('visibilitychange', () => {
    pageHidden = Boolean(document.hidden);
    syncRunning();
  });
  if (reduceQuery.addEventListener) {
    reduceQuery.addEventListener('change', (event) => {
      reduce = event.matches;
      if (reduce) drag = 0;
    });
  }
  if (compactHeightQuery.addEventListener) {
    compactHeightQuery.addEventListener('change', (event) => {
      compactHeight = event.matches;
      syncRunning();
    });
  } else if (compactHeightQuery.addListener) {
    compactHeightQuery.addListener((event) => {
      compactHeight = event.matches;
      syncRunning();
    });
  }

  applyTheme();
  syncRunning();
})();
