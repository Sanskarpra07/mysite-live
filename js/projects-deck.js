(() => {
  const section = document.getElementById('projects');
  const stage = document.getElementById('projects-stage');
  const bar = document.getElementById('projects-bar-fill');
  const hint = document.getElementById('projects-hint');
  const title = document.getElementById('projects-title');
  const meta = document.getElementById('projects-meta');
  const details = document.getElementById('projects-details');
  const links = document.getElementById('projects-links');
  const tabs = Array.from(document.querySelectorAll('.projects-tabs button'));
  const compactHeightQuery = window.matchMedia('(max-height: 520px), (max-width: 720px) and (max-height: 600px)');

  function fallback() {
    if (!section) return;
    section.classList.add('no3d');
    section.classList.remove('animation-in-view');
    tabs.forEach(button => { button.disabled = true; });
  }

  if (!section || !stage || !bar || !hint || !title || !meta || !details || !links || typeof THREE === 'undefined') {
    fallback();
    return;
  }

  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = reducedQuery.matches;
  const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
  const sans = '"Inter", system-ui, sans-serif';
  const serif = 'Georgia, "Times New Roman", serif';

  const text = (ctx, value, x, y, font, color) => {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.fillText(value, x, y);
  };

  const round = (ctx, x, y, width, height, radius, color) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + width, y, x + width, y + height, radius);
    ctx.arcTo(x + width, y + height, x, y + height, radius);
    ctx.arcTo(x, y + height, x, y, radius);
    ctx.arcTo(x, y, x + width, y, radius);
    ctx.closePath();
    ctx.fill();
  };

  function paintPortfolio(ctx) {
    ctx.fillStyle = '#f6f3ec';
    ctx.fillRect(0, 0, 1024, 640);
    text(ctx, 'SMP', 48, 64, `700 26px ${sans}`, '#1c1a17');
    ['About', 'Work', 'Contact'].forEach((item, i) => text(ctx, item, 690 + i * 100, 64, `500 22px ${sans}`, '#6b6660'));
    text(ctx, 'Clear words,', 48, 250, `88px ${serif}`, '#1c1a17');
    text(ctx, 'considered pages.', 48, 340, `88px ${serif}`, '#a34b2c');
    round(ctx, 48, 392, 520, 14, 7, '#d6d0c1');
    round(ctx, 48, 422, 430, 14, 7, '#d6d0c1');
    round(ctx, 48, 486, 190, 54, 27, '#3a3f9e');
    text(ctx, 'Say hello', 86, 521, `600 22px ${sans}`, '#ffffff');
    ctx.fillStyle = '#e0a21b';
    ctx.beginPath();
    ctx.arc(810, 340, 150, 0, 7);
    ctx.fill();
    ctx.strokeStyle = '#3a3f9e';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(810, 340, 100, 0, 5);
    ctx.stroke();
  }

  function paintMedical(ctx) {
    ctx.fillStyle = '#eaf2f4';
    ctx.fillRect(0, 0, 1024, 640);
    ctx.fillStyle = '#0f4c5c';
    ctx.fillRect(0, 0, 200, 640);
    text(ctx, 'Medical-IMS', 28, 60, `700 24px ${sans}`, '#ffffff');
    for (let i = 0; i < 6; i += 1) round(ctx, 28, 110 + i * 56, 140, 22, 11, i === 1 ? '#4fb3bf' : '#2a6a7a');
    text(ctx, 'Inventory', 236, 70, `700 40px ${sans}`, '#0f2b33');
    [['1,284', 'Items in stock'], ['38', 'Low stock'], ['12', 'Expiring soon']].forEach((item, i) => {
      round(ctx, 236 + i * 250, 110, 226, 116, 14, '#ffffff');
      text(ctx, item[0], 258 + i * 250, 170, `700 44px ${sans}`, i === 1 ? '#d9822b' : '#0f4c5c');
      text(ctx, item[1], 258 + i * 250, 206, `500 20px ${sans}`, '#5b7a82');
    });
    round(ctx, 236, 256, 560, 330, 14, '#ffffff');
    for (let row = 0; row < 6; row += 1) {
      round(ctx, 258, 284 + row * 50, 120, 14, 7, '#c9dce0');
      round(ctx, 420, 284 + row * 50, 200, 14, 7, '#dfeaec');
      round(ctx, 680, 284 + row * 50, 90, 14, 7, row % 3 === 1 ? '#f1c9a0' : '#bfe3d0');
    }
    round(ctx, 820, 256, 168, 330, 14, '#ffffff');
    [90, 140, 60, 180, 120, 200].forEach((height, i) => round(ctx, 834 + i * 24, 560 - height, 16, height, 4, i === 5 ? '#4fb3bf' : '#a9d3da'));
  }

  function paintShoe(ctx) {
    ctx.fillStyle = '#14151a';
    ctx.fillRect(0, 0, 1024, 640);
    text(ctx, 'MEGAFOOT', 48, 64, `700 24px ${sans}`, '#ffffff');
    ctx.strokeStyle = '#ff6a2b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(960, 56, 16, 0, 7);
    ctx.stroke();
    text(ctx, 'Run bold.', 48, 250, `700 92px ${sans}`, '#ffffff');
    round(ctx, 48, 290, 380, 14, 7, '#34363f');
    round(ctx, 48, 320, 300, 14, 7, '#34363f');
    round(ctx, 48, 372, 200, 56, 28, '#ff6a2b');
    text(ctx, 'Shop now', 88, 408, `700 22px ${sans}`, '#14151a');
    ctx.save();
    ctx.translate(720, 290);
    ctx.rotate(-0.18);
    ctx.fillStyle = '#ff6a2b';
    ctx.beginPath();
    ctx.moveTo(-230, 40);
    ctx.bezierCurveTo(-230, -70, -120, -120, -40, -96);
    ctx.bezierCurveTo(30, -76, 50, -24, 150, -14);
    ctx.bezierCurveTo(240, -4, 262, 26, 262, 44);
    ctx.lineTo(-230, 44);
    ctx.closePath();
    ctx.fill();
    round(ctx, -240, 44, 512, 40, 20, '#f2f2f2');
    ctx.strokeStyle = '#14151a';
    ctx.lineWidth = 7;
    for (let i = 0; i < 4; i += 1) {
      ctx.beginPath();
      ctx.moveTo(-20 + i * 34, -70 + i * 14);
      ctx.lineTo(14 + i * 34, -48 + i * 14);
      ctx.stroke();
    }
    ctx.restore();
    [0, 1, 2].forEach(i => {
      round(ctx, 48 + i * 310, 480, 290, 120, 14, '#1f2128');
      round(ctx, 66 + i * 310, 498, 84, 84, 10, '#ff6a2b');
      text(ctx, `Rs. ${['4,999', '5,499', '3,799'][i]}`, 168 + i * 310, 548, `700 26px ${sans}`, '#ffffff');
    });
  }

  function paintDaura(ctx) {
    ctx.fillStyle = '#ece6d6';
    ctx.fillRect(0, 0, 1024, 640);
    text(ctx, 'Daura & Co.', 56, 250, `72px ${serif}`, '#2f3a1c');
    text(ctx, 'Clothing, made for small screens.', 56, 300, `500 24px ${sans}`, '#5b6b3a');
    round(ctx, 56, 352, 230, 56, 28, '#5b6b3a');
    text(ctx, 'Shop the collection', 82, 388, `600 20px ${sans}`, '#f7f3e8');
    [[560, 90], [790, 180]].forEach((point, index) => {
      round(ctx, point[0], point[1], 210, 440, 30, '#1c1d1a');
      round(ctx, point[0] + 10, point[1] + 10, 190, 420, 22, '#f7f3e8');
      round(ctx, point[0] + 22, point[1] + 30, 166, 170, 12, index ? '#b9a77c' : '#8a9a5b');
      round(ctx, point[0] + 22, point[1] + 216, 110, 14, 7, '#cfc7b0');
      round(ctx, point[0] + 22, point[1] + 244, 70, 14, 7, '#5b6b3a');
      round(ctx, point[0] + 22, point[1] + 290, 76, 90, 10, '#d9cfb4');
      round(ctx, point[0] + 112, point[1] + 290, 76, 90, 10, '#c9d1a8');
    });
  }

  const projects = [
    {
      title: 'This portfolio',
      meta: 'HTML · CSS · JavaScript',
      details: ['A calm, editorial site for content and web work.', 'Light and dark themes, built without a framework.'],
      links: [['Live', 'https://www.sanskarmanpradhan.com.np/'], ['GitHub', 'https://github.com/Sanskarpra07']],
      paint: paintPortfolio
    },
    {
      title: 'Medical-IMS',
      meta: 'PHP · MySQL',
      details: ['An inventory management system.', 'Built with PHP and MySQL.'],
      links: [['GitHub', 'https://github.com/Sanskarpra07/Medical-IMS']],
      paint: paintMedical
    },
    {
      title: 'MegaFoot',
      meta: 'PHP · MySQL · E-commerce',
      details: ['A shoe store with a cart and OTP-based accounts.', 'Admin panel, plus eSewa and Khalti sandbox checkout.'],
      links: [['Demo', 'https://www.sanskarmanpradhan.com.np/shoe-store/'], ['GitHub', 'https://github.com/Sanskarpra07/shoe_store']],
      paint: paintShoe
    },
    {
      title: 'Daura & Co.',
      meta: 'HTML · CSS · JS · Bootstrap 5',
      details: ['A clothing storefront.', 'Built around small screens first.'],
      links: [['Live', 'https://dauraandco.vercel.app'], ['GitHub', 'https://github.com/Sanskarpra07/clothes-store']],
      paint: paintDaura
    }
  ];

  let current = -1;
  let renderer = null;
  let scene = null;
  let camera = null;
  let deck = null;
  let visible = !('IntersectionObserver' in window);
  let pageHidden = Boolean(document.hidden);
  let compactHeight = compactHeightQuery.matches;
  let running = false;
  let frameId = 0;
  let smoothed = 0;
  let lastFrameTime = 0;
  let hoverIndex = -1;
  let down = null;
  const redraw = [];
  const ndc = new THREE.Vector2();
  const raycaster = new THREE.Raycaster();

  function renderPanel(index) {
    const project = projects[index];
    title.textContent = project.title;
    meta.textContent = project.meta;
    details.replaceChildren();
    project.details.forEach(item => {
      const line = document.createElement('li');
      line.textContent = item;
      details.appendChild(line);
    });
    links.replaceChildren();
    project.links.forEach(([label, href], i) => {
      const anchor = document.createElement('a');
      anchor.className = i === 0 ? 'btn small primary' : 'btn small ghost';
      anchor.href = href;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.textContent = label;
      links.appendChild(anchor);
    });
    tabs.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  }

  function setStage(index) {
    if (index !== current) {
      current = index;
      renderPanel(index);
    }
  }

  function jump(index) {
    const total = Math.max(1, section.offsetHeight - window.innerHeight);
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + total * (index / 3), behavior: reduced ? 'auto' : 'smooth' });
  }

  const vertexShader = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
  const fragmentShader = 'uniform sampler2D map;uniform float uAlpha,uDim;varying vec2 vUv;' +
    'float rbox(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}' +
    'void main(){float dist=rbox((vUv-.5)*vec2(1.6,1.),vec2(.8,.5),.04);' +
    'vec4 color=texture2D(map,vUv);color.rgb*=1.-uDim*.28;' +
    'color.a*=(1.-smoothstep(-.004,.004,dist))*uAlpha;gl_FragColor=color;}';

  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch (error) {
    fallback();
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  stage.appendChild(renderer.domElement);
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0, 8.5);
  deck = new THREE.Group();
  deck.position.x = -0.5;
  scene.add(deck);

  const cards = projects.map(project => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 640;
    const texture = new THREE.CanvasTexture(canvas);
    texture.anisotropy = 4;
    const repaint = () => {
      project.paint(canvas.getContext('2d'));
      texture.needsUpdate = true;
    };
    redraw.push(repaint);
    repaint();

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      uniforms: {
        map: { value: texture },
        uAlpha: { value: 1 },
        uDim: { value: 0 }
      }
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.875), material);
    deck.add(mesh);
    return { mesh, material, hover: 0 };
  });

  function resize() {
    const width = Math.max(1, stage.clientWidth);
    const height = Math.max(1, stage.clientHeight);
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  function setPointer(event) {
    const rect = stage.getBoundingClientRect();
    ndc.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -(((event.clientY - rect.top) / rect.height) * 2 - 1));
  }

  function hitTest() {
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(cards.filter(card => card.mesh.visible).map(card => card.mesh));
    if (!hits.length) return null;
    const mesh = hits[0].object;
    return cards.findIndex(card => card.mesh === mesh);
  }

  function bindEvents() {
    tabs.forEach((button, index) => {
      button.addEventListener('click', () => jump(index));
      button.addEventListener('keydown', event => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
        const next = (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        jump(next);
        tabs[next].focus();
      });
    });

    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(stage);
    else window.addEventListener('resize', resize);

    stage.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch') return;
      setPointer(event);
      hoverIndex = hitTest();
      stage.classList.toggle('hit', hoverIndex > -1);
    });

    stage.addEventListener('pointerdown', event => {
      down = { x: event.clientX, y: event.clientY };
    });

    stage.addEventListener('pointerup', event => {
      setPointer(event);
      if (down && Math.abs(event.clientX - down.x) + Math.abs(event.clientY - down.y) < 8) {
        const hit = hitTest();
        if (hit !== null && hit !== current) jump(hit);
      }
      down = null;
    });

    stage.addEventListener('pointerleave', () => {
      hoverIndex = -1;
      down = null;
      stage.classList.remove('hit');
    });

    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => redraw.forEach(repaint => repaint()));
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        visible = entries[0].isIntersecting;
        syncRunning();
      }, { threshold: 0 });
      observer.observe(section);
    }
    document.addEventListener('visibilitychange', () => {
      pageHidden = Boolean(document.hidden);
      syncRunning();
    });
    if (compactHeightQuery.addEventListener) compactHeightQuery.addEventListener('change', event => {
      compactHeight = event.matches;
      syncRunning();
    });
    else if (compactHeightQuery.addListener) compactHeightQuery.addListener(event => {
      compactHeight = event.matches;
      syncRunning();
    });
    if (reducedQuery.addEventListener) reducedQuery.addEventListener('change', event => { reduced = event.matches; });
    else if (reducedQuery.addListener) reducedQuery.addListener(event => { reduced = event.matches; });
  }

  function frame() {
    frameId = 0;
    if (!running || !visible || pageHidden) return;

    const now = performance.now();
    const delta = lastFrameTime ? Math.min((now - lastFrameTime) / 1000, 0.05) : 1 / 60;
    lastFrameTime = now;
    const follow = reduced ? 1 : 1 - Math.exp(-delta * 10);

    const rect = section.getBoundingClientRect();
    const total = Math.max(1, section.offsetHeight - window.innerHeight);
    const progress = clamp(-rect.top / total);
    const active = progress * 3;
    smoothed += (active - smoothed) * follow;

    setStage(Math.round(clamp(active, 0, 3)));
    bar.style.transform = `scaleX(${progress.toFixed(3)})`;
    hint.style.opacity = progress < 0.03 ? '1' : '0.45';

    cards.forEach((card, index) => {
      const relative = index - smoothed;
      const away = clamp(-relative);
      const uniforms = card.material.uniforms;
      const front = Math.abs(relative) < 0.5;
      card.hover += (((hoverIndex === index && front) ? 1 : 0) - card.hover) * follow;

      if (relative < 0) {
        card.mesh.position.set(-away * 4, away * 0.5, away * 0.3);
        card.mesh.rotation.set(0, away * 0.6, 0);
        card.mesh.scale.setScalar(1);
        uniforms.uAlpha.value = 1 - away;
        uniforms.uDim.value = 0;
      } else {
        card.mesh.position.set(relative * 0.45, relative * 0.26, -relative * 0.9);
        card.mesh.rotation.set(0, -relative * 0.1, 0);
        card.mesh.scale.setScalar(1 - 0.05 * relative);
        uniforms.uAlpha.value = 1;
        uniforms.uDim.value = Math.min(relative, 1.5) / 1.5;
      }

      card.mesh.position.y += card.hover * 0.045;
      card.mesh.scale.multiplyScalar(1 + card.hover * 0.015);

      card.mesh.visible = uniforms.uAlpha.value > 0.01;
    });

    renderer.render(scene, camera);
    frameId = requestAnimationFrame(frame);
  }

  function syncRunning() {
    section.classList.toggle('animation-in-view', visible && !pageHidden && !compactHeight);
    const shouldRun = visible && !pageHidden && !compactHeight;
    if (shouldRun === running) return;
    running = shouldRun;
    if (running) {
      frameId = requestAnimationFrame(frame);
    } else if (frameId) {
      cancelAnimationFrame(frameId);
      frameId = 0;
    }
  }

  section.setAttribute('data-projects-ready', '');
  resize();
  setStage(0);
  bindEvents();
  syncRunning();
})();
