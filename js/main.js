// =====================================================
//  EDITORIAL MOTION — TUNABLE CONSTANTS
// =====================================================
const EDITORIAL_MOTION = {
  FOCUS_BAND_RATIO: 0.42,
  FOCUS_RECALC_DELAY: 120,
  TIMELINE_CLASS: 'has-career-timeline',
  SECTIONS: {
    study: {
      phaseAttr: 'data-study-phase',
      timelineClass: 'has-study-timeline',
      artSelector: '.career-art--study',
      phases: [
        { test: /higher secondary/i, value: 'plus-two' },
        { test: /bachelor in computer applications/i, value: 'bachelor' },
      ],
    },
    work: {
      phaseAttr: 'data-work-phase',
      timelineClass: 'has-work-timeline',
      artSelector: '.career-art--work',
      phases: [
        { test: /receptionist/i, value: 'reception' },
        { test: /content writer/i, value: 'writer' },
      ],
    },
  },
  PARALLAX: {
    study: {
      tiltVar: '--study-hover-tilt',
      distanceVar: '--study-parallax-distance',
      fallbackTilt: 5,
      fallbackDistance: 8,
      properties: ['person', 'book', 'icons', 'cup', 'code', 'laptop'],
      depth: { person: 0.45, book: 0.25, icons: -0.55, cup: 0.6, code: -0.7, laptop: 0.35 },
    },
    work: {
      tiltVar: '--work-hover-tilt',
      distanceVar: '--work-parallax-distance',
      fallbackTilt: 4,
      fallbackDistance: 6,
      properties: ['sheet', 'pen', 'cursor', 'tab', 'clock', 'mail'],
      depth: { sheet: 0.2, pen: 0.5, cursor: -0.5, tab: 0.6, clock: -0.4, mail: 0.35 },
    },
  },
  HERO: {
    lineDurationVar: '--hero-line-duration',
    lineStaggerVar: '--hero-line-stagger',
    lineDistanceVar: '--hero-line-distance',
    portraitDurationVar: '--hero-portrait-duration',
    portraitDelayVar: '--hero-portrait-delay',
    fallbackLineDuration: 900,
    fallbackLineStagger: 110,
    fallbackLineDistance: 36,
    fallbackPortraitDuration: 1050,
    fallbackPortraitDelay: 260,
  },
  ON_DESK: {
    enterDurationVar: '--desk-note-enter-duration',
    exitDurationVar: '--desk-note-exit-duration',
    intervalVar: '--desk-note-interval',
    fallbackEnterDuration: 380,
    fallbackExitDuration: 240,
    fallbackInterval: 5200,
  },
  ABOUT: {
    countDurationVar: '--about-count-duration',
    fallbackCountDuration: 1400,
  },
  SKILLS: {
    fillDurationVar: '--skill-fill-duration',
    fillStaggerVar: '--skill-fill-stagger',
    fallbackFillDuration: 1100,
    fallbackFillStagger: 90,
  },
  CAROUSEL: {
    autoplayVar: '--carousel-autoplay',
    fallbackAutoplay: 4000,
  },
  LOCAL_TIME: {
    intervalVar: '--local-time-interval',
    fallbackInterval: 30000,
  },
};

// =====================================================
//  THEME TOGGLE (data-theme on <html>)
// =====================================================
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle ? themeToggle.querySelector('.icon, i') : null;
const themeMeta = document.querySelector('meta[name="theme-color"]');
const root = document.documentElement;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const scrollBehavior = () => (prefersReducedMotion.matches ? 'auto' : 'smooth');
const motionValue = (name, fallback) => {
  const value = parseFloat(getComputedStyle(root).getPropertyValue(name));
  return Number.isFinite(value) ? value : fallback;
};

const applyTheme = (theme) => {
  root.setAttribute('data-theme', theme);
  if (themeMeta) themeMeta.setAttribute('content', theme === 'dark' ? '#171613' : '#f7f4ed');
  if (themeToggle) themeToggle.setAttribute('aria-pressed', String(theme === 'light'));
  if (themeIcon) {
    const use = themeIcon.querySelector('use');
    if (use) {
      use.setAttribute('href', '#i-solid-' + (theme === 'light' ? 'sun' : 'moon'));
    }
  }
};

const readStoredValue = (key) => {
  try { return localStorage.getItem(key); } catch (e) { return null; }
};
const writeStoredValue = (key, value) => {
  try { localStorage.setItem(key, value); } catch (e) { /* storage may be unavailable */ }
};

const savedTheme = readStoredValue('theme');
if (savedTheme === 'light' || savedTheme === 'dark') applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
    writeStoredValue('theme', next);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    root.classList.add('theme-fading');
    setTimeout(() => root.classList.remove('theme-fading'), 350);
  });
}

// =====================================================
//  HAMBURGER MOBILE MENU
// =====================================================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
let mobileMenuOpen = false;

const closeMenu = () => {
  mobileMenuOpen = false;
  if (hamburger) {
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open menu');
  }
  if (navLinks) { navLinks.classList.remove('nav-mobile-open'); navLinks.style.display = ''; }
  document.querySelectorAll('.nav-drop.open').forEach(dd => {
    dd.classList.remove('open');
    const t = dd.querySelector('.nav-drop-toggle');
    if (t) t.setAttribute('aria-expanded', 'false');
  });
};

if (hamburger && navLinks) {
  if (navLinks.id) hamburger.setAttribute('aria-controls', navLinks.id);
  hamburger.addEventListener('click', () => {
    mobileMenuOpen = !mobileMenuOpen;
    hamburger.setAttribute('aria-expanded', String(mobileMenuOpen));
    hamburger.setAttribute('aria-label', mobileMenuOpen ? 'Close menu' : 'Open menu');
    if (mobileMenuOpen) {
      navLinks.classList.add('nav-mobile-open');
      navLinks.style.display = 'flex';
    } else {
      navLinks.classList.remove('nav-mobile-open');
      navLinks.style.display = '';
    }
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', (e) => {
      // Mobile dropdown toggles expand their submenu instead of closing the menu.
      if (link.classList.contains('nav-drop-toggle') && window.innerWidth <= 980) return;
      closeMenu();
    });
  });
  document.addEventListener('click', (e) => {
    if (mobileMenuOpen && !hamburger.contains(e.target) && !navLinks.contains(e.target)) closeMenu();
  });
}

window.addEventListener('resize', () => {
  if (window.innerWidth > 980) closeMenu();
});

// =====================================================
//  NAV DROPDOWN SUBMENUS ("Projects ▾")
// =====================================================
document.querySelectorAll('.nav-drop').forEach((drop, i) => {
  const toggle = drop.querySelector('.nav-drop-toggle');
  if (!toggle) return;
  const menu = drop.querySelector('.nav-drop-menu');
  if (menu) {
    if (!menu.id) menu.id = `projects-submenu-${i + 1}`;
    toggle.setAttribute('aria-controls', menu.id);
  }
  toggle.addEventListener('click', (e) => {
    // On mobile/tablet the submenu opens as an accordion instead of scrolling.
    if (window.innerWidth <= 980) {
      e.preventDefault();
      const open = drop.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    }
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (mobileMenuOpen && hamburger) {
    closeMenu();
    hamburger.focus();
    return;
  }
  document.querySelectorAll('.nav-drop.open').forEach((drop) => {
    const toggle = drop.querySelector('.nav-drop-toggle');
    drop.classList.remove('open');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });
});

// =====================================================
//  SMOOTH SCROLL (accounting for sticky header)
// =====================================================
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (a.classList.contains('nav-drop-toggle') && window.innerWidth <= 980) return;
    if (href && href.startsWith('#') && href.length > 1) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        closeMenu();
        const offset = 68;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: scrollBehavior() });
      }
    }
  });
});

// =====================================================
//  ACTIVE NAV LINK ON SCROLL
// =====================================================
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links > li > a');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navItems.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

sections.forEach(s => navObserver.observe(s));

// =====================================================
//  EDITORIAL MOTION (hero + scroll reveals)
// =====================================================
(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (typeof Element.prototype.animate !== 'function') return;

  const ease = 'cubic-bezier(.22,.7,.2,1)';
  const rise = (el, delay, distance) => el.animate(
    [
      { opacity: 0, transform: `translateY(${distance}px)` },
      { opacity: 1, transform: 'translateY(0)' },
    ],
    { duration: 780, delay, easing: ease, fill: 'backwards' }
  );

  // If the load intro is running, let it hand off to the hero reveal.
  const hero = EDITORIAL_MOTION.HERO;
  const lineDuration = motionValue(hero.lineDurationVar, hero.fallbackLineDuration);
  const lineStagger = motionValue(hero.lineStaggerVar, hero.fallbackLineStagger);
  const lineDistance = motionValue(hero.lineDistanceVar, hero.fallbackLineDistance);
  const portraitDuration = motionValue(hero.portraitDurationVar, hero.fallbackPortraitDuration);
  const portraitDelay = motionValue(hero.portraitDelayVar, hero.fallbackPortraitDelay);
  const introActive = document.documentElement.classList.contains('intro-pending');
  let heroPlayed = false;
  const playHero = () => {
    if (heroPlayed) return;
    heroPlayed = true;
    document.querySelectorAll('[data-hero-anim]').forEach((el, i) => {
      if (el.classList.contains('hero-title__line')) {
        el.animate(
          [
            { opacity: 0, clipPath: 'inset(0 0 100% 0)', transform: `translateY(${lineDistance}px)` },
            { opacity: 1, clipPath: 'inset(0 0 0 0)', transform: 'translateY(0)' },
          ],
          { duration: lineDuration, delay: i * lineStagger, easing: ease, fill: 'backwards' }
        );
        return;
      }
      rise(el, i * lineStagger, lineDistance);
    });
    document.querySelectorAll('#home [data-portrait]').forEach((el, i) => el.animate(
      [
        { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
        { opacity: 1, clipPath: 'inset(0 0 0 0)' },
      ],
      { duration: portraitDuration, delay: portraitDelay + i * lineStagger, easing: ease, fill: 'backwards' }
    ));
  };

  if (introActive) {
    document.addEventListener('smp:intro-done', playHero, { once: true });
    window.setTimeout(playHero, 3500);
  } else {
    playHero();
  }

  const reveal = (el) => {
    el.classList.add('in-view');
    const delay = Number(el.dataset.revealDelay || 0);
    if (el.dataset.revealDirection === 'horizontal') {
      const styles = getComputedStyle(root);
      const duration = parseFloat(styles.getPropertyValue('--study-entry-duration')) || 700;
      const distance = parseFloat(styles.getPropertyValue('--study-entry-distance')) || 24;
      const stagger = parseFloat(styles.getPropertyValue('--study-entry-stagger')) || 120;
      const index = Array.from(el.parentElement.children).indexOf(el);
      el.animate(
        [
          { opacity: 0, transform: `translateX(${distance}px)` },
          { opacity: 1, transform: 'translateX(0)' },
        ],
        { duration, delay: delay + index * stagger, easing: ease, fill: 'backwards' }
      );
      return;
    }
    if (el.hasAttribute('data-portrait')) {
      el.animate(
        [
          { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
          { opacity: 1, clipPath: 'inset(0 0 0 0)' },
        ],
        { duration: 1050, delay, easing: ease, fill: 'backwards' }
      );
    } else {
      rise(el, delay, 22);
    }
  };

  // Skip only elements already animated by the hero intro handoff. Everything
  // else (including sections on the homepage) still reveals on scroll.
  const items = Array.from(document.querySelectorAll('[data-reveal], [data-portrait]'))
    .filter(el => !el.closest('[data-hero-anim]'));
  if (!items.length) return;
  if (!('IntersectionObserver' in window)) {
    items.forEach(reveal);
    return;
  }
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      reveal(entry.target);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  items.forEach(el => observer.observe(el));
})();

// =====================================================
//  AMBIENT LOOPS — PAUSE OFF-SCREEN OR WHEN THE TAB IS HIDDEN
// =====================================================
(() => {
  const hero = document.getElementById('home');
  const ticker = document.querySelector('.ticker');
  const learning = document.querySelector('.learning');
  const targets = [hero, ticker, learning].filter(Boolean);
  if (!targets.length) return;

  const state = new Map(targets.map(target => [target, { inView: true }]));
  let pageHidden = Boolean(document.hidden);
  const sync = () => targets.forEach(target => {
    const item = state.get(target);
    target.classList.toggle('is-paused', !item.inView || pageHidden);
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const item = state.get(entry.target);
        if (item) item.inView = entry.isIntersecting;
      });
      sync();
    }, { threshold: 0 });
    targets.forEach(target => observer.observe(target));
  }

  document.addEventListener('visibilitychange', () => {
    pageHidden = Boolean(document.hidden);
    sync();
  });
  sync();
})();

// =====================================================
//  CAREER TIMELINE FOCUS + ILLUSTRATION RESPONSE
// =====================================================
(() => {
  const setupSection = (sectionId) => {
    const config = EDITORIAL_MOTION.SECTIONS[sectionId];
    const section = document.getElementById(sectionId);
    const art = section && section.querySelector(config.artSelector);
    const list = section && section.querySelector('.career-list');
    const entries = section ? Array.from(section.querySelectorAll('.career-entry')) : [];
    if (!section || !art || !list || !entries.length) return;

    const phaseOf = (entry) => {
      const text = entry.textContent || '';
      const match = config.phases.find(phase => phase.test.test(text));
      return match ? match.value : '';
    };
    const recognized = entries.some(entry => phaseOf(entry));
    art.classList.toggle(EDITORIAL_MOTION.TIMELINE_CLASS, recognized);
    art.classList.toggle(config.timelineClass, recognized);

    let inView = true;
    let pageHidden = Boolean(document.hidden);
    let observer;
    let pauseObserver;
    let resizeTimer;
    const focusedEntries = new Set();
    const syncPaused = () => art.classList.toggle('is-paused', !inView || pageHidden);

    const updateFocus = () => {
      const center = window.innerHeight / 2;
      const active = Array.from(focusedEntries)
        .sort((a, b) => {
          const aRect = a.getBoundingClientRect();
          const bRect = b.getBoundingClientRect();
          return Math.abs((aRect.top + aRect.bottom) / 2 - center)
            - Math.abs((bRect.top + bRect.bottom) / 2 - center);
        })[0];
      entries.forEach(entry => entry.classList.toggle('is-current', entry === active));
      art.classList.toggle('is-reacting', Boolean(active));

      const phase = active ? phaseOf(active) : '';
      if (phase) art.setAttribute(config.phaseAttr, phase);
      else art.removeAttribute(config.phaseAttr);

      const index = entries.indexOf(active);
      const progress = index < 0 ? 0 : (index + 1) / entries.length;
      list.classList.toggle('has-current', Boolean(active));
      list.style.setProperty('--career-progress', progress.toFixed(3));
    };

    const observeFocusBand = () => {
      if (observer) observer.disconnect();
      focusedEntries.clear();
      updateFocus();
      if (!('IntersectionObserver' in window)) return;
      const inset = Math.round(window.innerHeight * EDITORIAL_MOTION.FOCUS_BAND_RATIO);
      observer = new IntersectionObserver((records) => {
        records.forEach(record => {
          if (record.isIntersecting) focusedEntries.add(record.target);
          else focusedEntries.delete(record.target);
        });
        updateFocus();
      }, { rootMargin: `-${inset}px 0px -${inset}px 0px`, threshold: 0 });
      entries.forEach(entry => observer.observe(entry));
    };

    const observeArtVisibility = () => {
      if (!('IntersectionObserver' in window)) {
        inView = true;
        syncPaused();
        return;
      }
      if (pauseObserver) pauseObserver.disconnect();
      pauseObserver = new IntersectionObserver(([record]) => {
        inView = record.isIntersecting;
        syncPaused();
      }, { threshold: 0 });
      pauseObserver.observe(art);
    };

    const reobserve = () => {
      observeFocusBand();
      observeArtVisibility();
    };

    document.addEventListener('visibilitychange', () => {
      pageHidden = Boolean(document.hidden);
      syncPaused();
    });

    reobserve();
    syncPaused();
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(reobserve, EDITORIAL_MOTION.FOCUS_RECALC_DELAY);
    });
  };

  Object.keys(EDITORIAL_MOTION.SECTIONS).forEach(setupSection);
})();

// =====================================================
//  CAREER ARTWORK POINTER PARALLAX
// =====================================================
(() => {
  if (prefersReducedMotion.matches || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const setupArt = (sectionId) => {
    const config = EDITORIAL_MOTION.PARALLAX[sectionId];
    const art = document.querySelector(`#${sectionId} ${EDITORIAL_MOTION.SECTIONS[sectionId].artSelector}`);
    if (!art) return;

    const styles = getComputedStyle(root);
    const maxTilt = parseFloat(styles.getPropertyValue(config.tiltVar)) || config.fallbackTilt;
    const maxParallax = parseFloat(styles.getPropertyValue(config.distanceVar)) || config.fallbackDistance;
    const properties = [`--${sectionId}-tilt-x`, `--${sectionId}-tilt-y`];
    config.properties.forEach(name => {
      properties.push(`--${sectionId}-${name}-x`, `--${sectionId}-${name}-y`);
    });
    let pointerBounds;
    let latestPointer;
    let frame = 0;

    const reset = () => {
      pointerBounds = null;
      latestPointer = null;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      art.classList.remove('is-tilting');
      properties.forEach(property => art.style.removeProperty(property));
    };
    const capturePointerBounds = () => {
      const bounds = art.getBoundingClientRect();
      pointerBounds = {
        left: bounds.left + window.scrollX,
        top: bounds.top + window.scrollY,
        right: bounds.right + window.scrollX,
        bottom: bounds.bottom + window.scrollY,
        width: bounds.width,
        height: bounds.height,
      };
    };
    const update = () => {
      frame = 0;
      if (!pointerBounds || !latestPointer || prefersReducedMotion.matches) return reset();

      const x = Math.max(-1, Math.min(1, ((latestPointer.x - pointerBounds.left) / pointerBounds.width - 0.5) * 2));
      const y = Math.max(-1, Math.min(1, ((latestPointer.y - pointerBounds.top) / pointerBounds.height - 0.5) * 2));
      const magnitude = Math.hypot(x, y) || 1;
      const scale = Math.min(1, 1 / magnitude);
      const parallaxX = x * maxParallax;
      const parallaxY = y * maxParallax;

      const setParallax = (name, offsetX, offsetY) => {
        art.style.setProperty(`--${sectionId}-${name}-x`, `${offsetX.toFixed(2)}px`);
        art.style.setProperty(`--${sectionId}-${name}-y`, `${offsetY.toFixed(2)}px`);
      };
      art.style.setProperty(`--${sectionId}-tilt-x`, `${(-y * maxTilt * scale).toFixed(2)}deg`);
      art.style.setProperty(`--${sectionId}-tilt-y`, `${(x * maxTilt * scale).toFixed(2)}deg`);
      config.properties.forEach(name => {
        setParallax(name, parallaxX * config.depth[name], parallaxY * config.depth[name]);
      });
      art.classList.add('is-tilting');
    };
    const onPointerMove = (event) => {
      if (!pointerBounds) {
        if (!art.contains(event.target)) return;
        capturePointerBounds();
      }
      const x = event.clientX + window.scrollX;
      const y = event.clientY + window.scrollY;
      if (x < pointerBounds.left || x > pointerBounds.right || y < pointerBounds.top || y > pointerBounds.bottom) {
        reset();
        return;
      }
      latestPointer = { x, y };
      if (!frame) frame = requestAnimationFrame(update);
    };

    art.addEventListener('pointerenter', capturePointerBounds);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', reset);
    window.addEventListener('blur', reset);
    prefersReducedMotion.addEventListener?.('change', () => {
      if (prefersReducedMotion.matches) reset();
    });
  };

  Object.keys(EDITORIAL_MOTION.PARALLAX).forEach(setupArt);
})();

// =====================================================
//  INTERSECTION OBSERVER — COUNTERS + SKILL BARS
// =====================================================
// The HTML already contains the final numbers and bar scales, so visitors
// without JS (or with reduced motion) see the right values immediately.
const motionOK = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const aboutConfig = EDITORIAL_MOTION.ABOUT;
const skillsConfig = EDITORIAL_MOTION.SKILLS;
const countDuration = motionValue(aboutConfig.countDurationVar, aboutConfig.fallbackCountDuration);
const fillDuration = motionValue(skillsConfig.fillDurationVar, skillsConfig.fallbackFillDuration);
const fillStagger = motionValue(skillsConfig.fillStaggerVar, skillsConfig.fallbackFillStagger);

const animate = (target) => {
  if (!motionOK) return;

  target.querySelectorAll('.count').forEach(el => {
    if (el.dataset.started) return;
    el.dataset.started = '1';
    const goal = +el.dataset.target;
    const duration = countDuration;
    let start = null;
    const tick = (now) => {
      if (start === null) start = now;
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(goal * eased);
      el.textContent = goal >= 100 ? value.toLocaleString() : value;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

  // Drive the bar scale and its number from the same value so they stay in
  // sync. JS adds the pre-animation state; without JS the HTML's final values show.
  target.querySelectorAll('.skill-bar').forEach((bar, i) => {
    const fill = bar.querySelector('.skill-fill');
    if (!fill || fill.dataset.started) return;
    fill.dataset.started = '1';
    const goal = +fill.dataset.percent;
    const pct = bar.closest('li')?.querySelector('.pct');
    const delay = i * fillStagger;
    fill.style.transition = 'none';
    fill.style.transform = 'scaleX(0)';
    requestAnimationFrame(() => {
      fill.style.transition = `transform ${fillDuration}ms var(--ease-out) ${delay}ms`;
      fill.style.transform = `scaleX(${goal / 100})`;
    });
    let start = null;
    const step = (now) => {
      if (start === null) start = now;
      const progress = Math.min(Math.max(now - start - delay, 0) / fillDuration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      if (pct) pct.textContent = Math.round(goal * eased) + '%';
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
};

if ('IntersectionObserver' in window) {
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animate(entry.target);
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('#about, #skills').forEach(el => skillObserver.observe(el));
} else {
  document.querySelectorAll('#about, #skills').forEach(animate);
}

// =====================================================
//  PROJECTS CAROUSEL (infinite loop + autoplay)
// =====================================================
const projectsCarousel = document.querySelector('.projects-carousel');
const projectsTrack = document.querySelector('[data-projects-track]');
const carouselPrev = document.querySelector('[data-carousel-prev]');
const carouselNext = document.querySelector('[data-carousel-next]');
const carouselStatus = document.querySelector('[data-carousel-status]');

if (projectsCarousel && projectsTrack && carouselPrev && carouselNext) {
  const originalCards = Array.from(projectsTrack.querySelectorAll('.project-card'));
  const count = originalCards.length;

  if (count < 2) {
    const toolbar = projectsCarousel.previousElementSibling;
    if (toolbar && toolbar.classList.contains('projects-toolbar')) toolbar.hidden = true;
    projectsCarousel.removeAttribute('tabindex');
  } else {
    // Three copies: [wrap-before][originals][wrap-after] so there is always a card in either direction.
    const cloneSet = () => {
      const fragment = document.createDocumentFragment();
      originalCards.forEach((card) => {
        const clone = card.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        clone.querySelectorAll('a, button, input').forEach((el) => el.setAttribute('tabindex', '-1'));
        fragment.appendChild(clone);
      });
      return fragment;
    };
    projectsTrack.prepend(cloneSet());
    projectsTrack.append(cloneSet());

    const mod = (n, m) => ((n % m) + m) % m;
    const reduceMotion = prefersReducedMotion;
    const autoplayMs = motionValue(EDITORIAL_MOTION.CAROUSEL.autoplayVar, EDITORIAL_MOTION.CAROUSEL.fallbackAutoplay);

    let step = 0;
    let setWidth = 0;
    let targetLeft = 0;
    let index = 0;
    let hoverPaused = false;
    let focusPaused = false;
    let inView = true;
    let autoplayTimer = null;
    let settleTimer;
    let resizeTimer;

    let isPointerDown = false;
    let isSwiping = false;
    let suppressClick = false;
    let startX = 0;
    let startY = 0;
    let startScrollLeft = 0;

    const measure = () => {
      const card = originalCards[0];
      const gap = parseFloat(getComputedStyle(projectsTrack).columnGap) || 0;
      step = card.getBoundingClientRect().width + gap;
      setWidth = step * count;
    };

    const setScroll = (left, instant = false) => {
      const previous = projectsCarousel.style.scrollBehavior;
      projectsCarousel.style.scrollBehavior = instant ? 'auto' : 'smooth';
      projectsCarousel.scrollLeft = left;
      projectsCarousel.style.scrollBehavior = previous;
    };

    const renderStatus = () => {
      if (carouselStatus) {
        carouselStatus.textContent = `${String(index + 1).padStart(2, '0')} / ${String(count).padStart(2, '0')}`;
      }
    };

    const syncIndex = () => {
      const next = mod(Math.round((projectsCarousel.scrollLeft - setWidth) / step), count);
      if (next !== index) {
        index = next;
        renderStatus();
      }
    };

    const wrapIfNeeded = () => {
      const left = projectsCarousel.scrollLeft;
      const set = Math.floor((left + 1) / setWidth);
      if (set === 1) return;
      const nextLeft = left - set * setWidth + setWidth;
      targetLeft = Math.round(nextLeft / step) * step;
      setScroll(targetLeft, true);
    };

    const goTo = (direction) => {
      targetLeft += direction * step;
      projectsCarousel.scrollTo({ left: targetLeft, behavior: scrollBehavior() });
    };

    const shouldAutoplay = () => !reduceMotion.matches && !hoverPaused && !focusPaused && inView && !document.hidden;

    const stopAutoplay = () => {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    };

    const startAutoplay = () => {
      stopAutoplay();
      if (shouldAutoplay()) autoplayTimer = setInterval(() => goTo(1), autoplayMs);
    };

    const move = (direction) => {
      goTo(direction);
      startAutoplay();
    };

    carouselPrev.addEventListener('click', () => move(-1));
    carouselNext.addEventListener('click', () => move(1));

    projectsCarousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); move(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
    });

    // Swipe / drag support
    projectsCarousel.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      isPointerDown = true;
      isSwiping = false;
      suppressClick = false;
      startX = e.clientX;
      startY = e.clientY;
      startScrollLeft = projectsCarousel.scrollLeft;
      projectsCarousel.style.scrollBehavior = 'auto';
    });

    projectsCarousel.addEventListener('pointermove', (e) => {
      if (!isPointerDown) return;
      const deltaX = e.clientX - startX;
      const deltaY = e.clientY - startY;
      if (!isSwiping) {
        if (Math.abs(deltaX) < 8 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
        isSwiping = true;
        projectsCarousel.classList.add('dragging');
        if (projectsCarousel.setPointerCapture) {
          projectsCarousel.setPointerCapture(e.pointerId);
        }
      }
      e.preventDefault();
      projectsCarousel.scrollLeft = startScrollLeft - deltaX;
    });

    const endPointer = () => {
      if (!isPointerDown) return;
      isPointerDown = false;
      projectsCarousel.style.scrollBehavior = scrollBehavior();
      projectsCarousel.classList.remove('dragging');
      if (!isSwiping) return;
      isSwiping = false;
      suppressClick = true;
      targetLeft = Math.round(projectsCarousel.scrollLeft / step) * step;
      projectsCarousel.scrollTo({ left: targetLeft, behavior: scrollBehavior() });
      startAutoplay();
    };

    projectsCarousel.addEventListener('pointerup', endPointer);
    projectsCarousel.addEventListener('pointercancel', endPointer);
    projectsCarousel.addEventListener('click', (e) => {
      if (!suppressClick) return;
      e.preventDefault();
      e.stopPropagation();
      suppressClick = false;
    }, true);

    const onScrollSettled = () => {
      clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        if (isPointerDown) return;
        wrapIfNeeded();
        syncIndex();
      }, 90);
    };

    projectsCarousel.addEventListener('scroll', onScrollSettled, { passive: true });

    projectsCarousel.addEventListener('mouseenter', () => { hoverPaused = true; startAutoplay(); });
    projectsCarousel.addEventListener('mouseleave', () => { hoverPaused = false; startAutoplay(); });
    projectsCarousel.addEventListener('focusin', () => { focusPaused = true; startAutoplay(); });
    projectsCarousel.addEventListener('focusout', () => { focusPaused = false; startAutoplay(); });

    document.addEventListener('visibilitychange', startAutoplay);

    if ('IntersectionObserver' in window) {
      const carouselObserver = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        startAutoplay();
      }, { threshold: 0.15 });
      carouselObserver.observe(projectsCarousel);
    }

    if (reduceMotion.addEventListener) {
      reduceMotion.addEventListener('change', startAutoplay);
    }

    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        measure();
        targetLeft = setWidth + index * step;
        setScroll(targetLeft, true);
      }, 120);
    });

    measure();
    targetLeft = setWidth;
    setScroll(targetLeft, true);
    renderStatus();
    startAutoplay();
  }
}

// =====================================================
//  CONTACT FORM WITH VALIDATION (Formspree)
// =====================================================
const form = document.getElementById('contact-form');
if (form) {
  let successTimeout;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const status = document.getElementById('form-status');
    clearTimeout(successTimeout);
    const showSuccess = (message) => {
      status.textContent = message;
      status.style.color = 'var(--accent)';
      successTimeout = setTimeout(() => {
        status.textContent = '';
        status.style.color = '';
      }, 5000);
    };
    const setErr = (msg) => {
      status.textContent = '✗ ' + msg;
      status.style.color = '#ff6b6b';
    };

    const trap = form.querySelector('input[name="_gotcha"]');
    const trap2 = form.querySelector('input[name="website"]');
    if ((trap && trap.value) || (trap2 && trap2.value)) {
      showSuccess('✓ message sent! thank you.');
      return;
    }

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    status.textContent = '';
    status.style.color = '';

    if (!name || name.length < 2) return setErr('name is required (min 2 characters).');
    if (name.length > 50) return setErr('name must be under 50 characters.');
    if (!email) return setErr('email is required.');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return setErr('please enter a valid email address.');
    if (!message || message.length < 5) return setErr('message is required (min 5 characters).');
    if (message.length > 2000) return setErr('message must be under 2000 characters.');
    if (subject && subject.length > 100) return setErr('subject must be under 100 characters.');

    const btn = form.querySelector('button[type="submit"]');
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<svg class="icon icon-spin" aria-hidden="true" focusable="false"><use href="#i-solid-spinner"></use></svg> sending...';
    }

    const formData = new FormData(form);
    fetch(form.action, {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    })
      .then(response => {
        if (response.ok) {
          showSuccess('✓ message sent! thank you, ' + name + '.');
          form.reset();
        } else {
          return response.json().then(data => {
            const msg = (data && data.errors)
              ? data.errors.map(x => x.message).join(', ')
              : 'something went wrong — try again.';
            setErr(msg);
          });
        }
      })
      .catch(() => setErr('network error — check your connection and try again.'))
      .finally(() => {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = '<svg class="icon" aria-hidden="true" focusable="false"><use href="#i-solid-paper-plane"></use></svg> send message';
        }
      });
  });
}

// =====================================================
//  HEADER SETTLE ON SCROLL
// =====================================================
(() => {
  const header = document.getElementById('site-header');
  if (!header) return;
  const update = () => header.classList.toggle('is-scrolled', window.scrollY > 60);
  update();
  window.addEventListener('scroll', update, { passive: true });
})();

// =====================================================
//  BACK TO TOP + SCROLL PROGRESS
// =====================================================
const backBtn = document.getElementById('back-to-top');
if (backBtn) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const BACK_TOP_SHOW_AT = 400;
  let backTopVisible = null;

  const renderBackTop = () => {
    const show = window.scrollY > BACK_TOP_SHOW_AT;
    if (show === backTopVisible) return;
    backTopVisible = show;
    backBtn.classList.toggle('is-visible', show);
    // Keep the hidden control out of the tab order and off screen readers.
    backBtn.setAttribute('aria-hidden', String(!show));
    backBtn.tabIndex = show ? 0 : -1;
  };

  backBtn.classList.remove('is-visible');
  backBtn.setAttribute('aria-hidden', 'true');
  backBtn.tabIndex = -1;

  backBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  });

  // Re-evaluate on resize too: a short page can stop being scrollable.
  window.addEventListener('scroll', renderBackTop, { passive: true });
  window.addEventListener('resize', renderBackTop, { passive: true });
  renderBackTop();
}

window.addEventListener('scroll', () => {
  const el = document.getElementById('scroll-progress');
  if (!el) return;
  const max = document.body.scrollHeight - window.innerHeight;
  const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
  el.style.width = Math.min(100, Math.max(0, pct)) + '%';
}, { passive: true });

// =====================================================
//  FOOTER YEAR
// =====================================================
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const localTimeEl = document.getElementById('local-time');
if (localTimeEl) {
  const timeFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kathmandu', hour: '2-digit', minute: '2-digit', hour12: false
  });
  const tickLocalTime = () => { localTimeEl.textContent = timeFormatter.format(new Date()) + ' NPT'; };
  const localTimeConfig = EDITORIAL_MOTION.LOCAL_TIME;
  const localTimeInterval = motionValue(localTimeConfig.intervalVar, localTimeConfig.fallbackInterval);
  let inView = true;
  let timer;
  const syncTimer = () => {
    clearInterval(timer);
    if (inView && !document.hidden) timer = window.setInterval(tickLocalTime, localTimeInterval);
  };
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncTimer();
    }, { threshold: 0 }).observe(localTimeEl);
  }
  document.addEventListener('visibilitychange', syncTimer);
  tickLocalTime();
  syncTimer();
}

// =====================================================
//  ON THE DESK — small rotating note
// =====================================================
(() => {
  const card = document.getElementById('now-card');
  const notes = card ? Array.from(card.querySelectorAll('[data-note]')) : [];
  const dotsWrap = document.getElementById('note-dots');
  if (!card || notes.length < 2 || !dotsWrap) return;

  const config = EDITORIAL_MOTION.ON_DESK;
  const enterDuration = motionValue(config.enterDurationVar, config.fallbackEnterDuration);
  const exitDuration = motionValue(config.exitDurationVar, config.fallbackExitDuration);
  const interval = motionValue(config.intervalVar, config.fallbackInterval);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canAnimate = !reduced && typeof Element.prototype.animate === 'function';
  let current = Math.max(0, notes.findIndex(n => !n.hidden));
  let busy = false;
  let timer;
  let inView = true;
  let pageHidden = Boolean(document.hidden);
  let hoverPaused = false;
  let focusPaused = false;

  const show = (next) => {
    if (next === current || busy) return;
    busy = true;
    const outgoing = notes[current];
    const incoming = notes[next];
    current = next;

    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === next);
      dot.setAttribute('aria-pressed', String(i === next));
    });

    const swap = () => {
      if (typeof outgoing.getAnimations === 'function') {
        outgoing.getAnimations().forEach(a => a.cancel());
      }
      outgoing.hidden = true;
      incoming.hidden = false;
      if (canAnimate) {
        incoming.animate(
          [
            { opacity: 0, transform: 'translateY(8px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: enterDuration, easing: 'cubic-bezier(.22,.7,.2,1)', fill: 'backwards' }
        );
      }
      busy = false;
    };

    if (canAnimate) {
      outgoing.animate(
        [
          { opacity: 1, transform: 'translateY(0)' },
          { opacity: 0, transform: 'translateY(-8px)' },
        ],
        { duration: exitDuration, easing: 'ease-in', fill: 'forwards' }
      );
      setTimeout(swap, exitDuration);
    } else {
      swap();
    }
  };

  const dots = notes.map((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'note-dot' + (i === current ? ' is-active' : '');
    dot.setAttribute('aria-label', `Show note ${i + 1} of ${notes.length}`);
    dot.setAttribute('aria-pressed', String(i === current));
    dot.addEventListener('click', () => { show(i); syncTimer(); });
    dotsWrap.appendChild(dot);
    return dot;
  });

  const syncTimer = () => {
    clearInterval(timer);
    if (!reduced && inView && !pageHidden && !hoverPaused && !focusPaused) {
      timer = setInterval(() => show((current + 1) % notes.length), interval);
    }
  };
  const setHoverPaused = (paused) => { hoverPaused = paused; syncTimer(); };
  const setFocusPaused = (paused) => { focusPaused = paused; syncTimer(); };

  card.addEventListener('mouseenter', () => setHoverPaused(true));
  card.addEventListener('mouseleave', () => setHoverPaused(false));
  card.addEventListener('focusin', () => setFocusPaused(true));
  card.addEventListener('focusout', () => setFocusPaused(false));
  document.addEventListener('visibilitychange', () => {
    pageHidden = Boolean(document.hidden);
    syncTimer();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncTimer();
    }, { threshold: 0.12 }).observe(card);
  }
  syncTimer();
})();

// =====================================================
//  MUSIC PLAYER
//  Track data is supplied by the page via window.MUSIC_TRACKS.
// =====================================================
const musicTracks = Array.isArray(window.MUSIC_TRACKS) ? window.MUSIC_TRACKS : [];

(function () {
  const shell = document.getElementById('music-shell');
  const empty = document.getElementById('music-empty');
  const audio = document.getElementById('music-audio');
  const list = document.getElementById('music-list');
  if (!shell || !empty || !audio || !list) return;

  if (!musicTracks.length) {
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  shell.hidden = false;

  const toggle = document.getElementById('player-toggle');
  const prevBtn = document.getElementById('player-prev');
  const nextBtn = document.getElementById('player-next');
  const repeatBtn = document.getElementById('player-repeat');
  const shuffleBtn = document.getElementById('player-shuffle');
  const muteBtn = document.getElementById('player-mute');
  const volumeEl = document.getElementById('player-volume');
  const statusEl = document.getElementById('music-status');
  const titleEl = document.getElementById('player-title');
  const currentEl = document.getElementById('player-current');
  const durationEl = document.getElementById('player-duration');
  const fillEl = document.getElementById('player-progress-fill');
  const progress = document.getElementById('player-progress');

  let current = -1;
  let repeatMode = 'off'; // 'off' | 'all' | 'one'
  let shuffle = false;
  const durationCache = new Array(musicTracks.length).fill(0);

  const fmt = (s) => {
    if (!isFinite(s) || s < 0) return '0:00';
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return m + ':' + String(sec).padStart(2, '0');
  };

  const setStatus = (msg) => {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.hidden = false;
    clearTimeout(setStatus._t);
    setStatus._t = setTimeout(() => { statusEl.hidden = true; }, 3400);
  };

  const setPlaying = (playing) => {
    const icon = toggle.querySelector('.icon, i');
    if (icon) {
      const use = icon.querySelector('use');
      if (use) use.setAttribute('href', '#i-solid-' + (playing ? 'pause' : 'play'));
    }
    toggle.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    const box = toggle.closest('.music-player');
    if (box) box.classList.toggle('playing', playing);
  };

  const updateProgress = () => {
    const dur = durationCache[current] || audio.duration || 0;
    const pct = dur ? (audio.currentTime / dur) * 100 : 0;
    fillEl.style.width = pct + '%';
    currentEl.textContent = fmt(audio.currentTime);
    if (progress) {
      progress.setAttribute('aria-valuenow', String(Math.round(pct)));
      progress.setAttribute('aria-valuetext', fmt(audio.currentTime) + ' of ' + fmt(dur));
    }
  };

  const setRowDuration = (i, seconds) => {
    const rows = list.querySelectorAll('.music-row-dur');
    if (rows[i]) rows[i].textContent = fmt(seconds);
  };

  const syncControls = () => {
    if (!repeatBtn) return;
    repeatBtn.classList.toggle('active', repeatMode === 'all');
    repeatBtn.classList.toggle('is-one', repeatMode === 'one');
    repeatBtn.classList.toggle('active-off', repeatMode === 'off');
    repeatBtn.setAttribute('aria-label', repeatMode === 'one' ? 'Repeat: one' : repeatMode === 'all' ? 'Repeat: all' : 'Repeat: off');
    if (shuffleBtn) {
      shuffleBtn.classList.toggle('active', shuffle);
      shuffleBtn.setAttribute('aria-label', shuffle ? 'Shuffle on' : 'Shuffle off');
    }
  };

  const pickIndex = (dir) => {
    const n = musicTracks.length;
    if (!n) return -1;
    if (shuffle) {
      const others = [];
      for (let i = 0; i < n; i++) if (i !== current) others.push(i);
      if (!others.length) return current;
      return others[Math.floor(Math.random() * others.length)];
    }
    const base = current === -1 ? (dir === 1 ? 0 : n - 1) : current;
    let next = base + dir;
    if (next < 0) next = repeatMode === 'all' ? n - 1 : -1;
    if (next >= n) next = repeatMode === 'all' ? 0 : -1;
    return next;
  };

  const select = (i, autoplay) => {
    if (i < 0 || i >= musicTracks.length) return;
    current = i;
    audio.src = musicTracks[i].file;
    audio.load();
    titleEl.textContent = musicTracks[i].title || musicTracks[i].file;
    const dur = durationCache[i] || 0;
    durationEl.textContent = dur ? fmt(dur) : '--:--';
    if (dur) setRowDuration(i, dur);
    list.querySelectorAll('.music-row').forEach((row, idx) => row.classList.toggle('active', idx === i));
    if (autoplay) audio.play().catch(() => setStatus('// play blocked — click play to start'));
    try { localStorage.setItem('music-track', String(i)); } catch (e) {}
  };

  const seek = (t) => {
    if (!audio.duration) { if (current === -1) select(0); return; }
    audio.currentTime = Math.min(Math.max(t, 0), audio.duration);
    updateProgress();
  };

  const go = (dir) => {
    if (current === -1) { select(dir === 1 ? 0 : musicTracks.length - 1, true); return; }
    const nxt = pickIndex(dir);
    if (nxt === -1) {
      setStatus(dir === 1 ? '// end of playlist' : '// start of playlist');
      if (dir === 1 && repeatMode === 'off') { setPlaying(false); audio.currentTime = 0; }
      return;
    }
    select(nxt, true);
  };

  // Preload durations so the list shows every track's length up front
  musicTracks.forEach((track, i) => {
    const probe = new Audio();
    probe.preload = 'metadata';
    probe.addEventListener('loadedmetadata', () => {
      durationCache[i] = probe.duration;
      setRowDuration(i, probe.duration);
      if (i === current) durationEl.textContent = fmt(probe.duration);
    }, { once: true });
    probe.src = track.file;
  });

  list.textContent = '';
  musicTracks.forEach((track, i) => {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'music-row';
    row.setAttribute('aria-label', 'Play ' + track.title);

    const play = document.createElement('span');
    play.className = 'music-row-play';
    play.innerHTML = '<svg class="icon" aria-hidden="true" focusable="false"><use href="#i-solid-play"></use></svg>';

    const num = document.createElement('span');
    num.className = 'music-row-num';
    num.textContent = String(i + 1).padStart(2, '0');

    const title = document.createElement('span');
    title.className = 'music-row-title';
    title.textContent = track.title;

    const dur = document.createElement('span');
    dur.className = 'music-row-dur';
    dur.textContent = '--:--';

    row.append(play, num, title, dur);
    row.addEventListener('click', () => {
      if (current === i) {
        if (audio.paused) audio.play().catch(() => {});
        else audio.pause();
      } else {
        select(i, true);
      }
    });
    list.appendChild(row);
  });

  toggle.addEventListener('click', () => {
    if (current === -1) { select(0, true); return; }
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  });

  if (nextBtn) nextBtn.addEventListener('click', () => go(1));
  if (prevBtn) prevBtn.addEventListener('click', () => {
    if (current !== -1 && audio.currentTime > 3) { seek(0); return; }
    go(-1);
  });

  if (repeatBtn) repeatBtn.addEventListener('click', () => {
    repeatMode = repeatMode === 'off' ? 'all' : repeatMode === 'all' ? 'one' : 'off';
    syncControls();
    setStatus('// repeat: ' + repeatMode);
  });

  if (shuffleBtn) shuffleBtn.addEventListener('click', () => {
    shuffle = !shuffle;
    syncControls();
    setStatus(shuffle ? '// shuffle on' : '// shuffle off');
  });

  if (volumeEl && muteBtn) {
    let lastVol = 0.8;
    const syncVolume = () => {
      const v = audio.muted ? 0 : audio.volume;
      volumeEl.value = String(Math.round(v * 100));
      const icon = muteBtn.querySelector('.icon, i');
      if (icon) {
        const name = v === 0 ? 'volume-xmark' : v < 0.5 ? 'volume-low' : 'volume-high';
        const use = icon.querySelector('use');
        if (use) use.setAttribute('href', '#i-solid-' + name);
      }
      muteBtn.setAttribute('aria-label', v === 0 ? 'Unmute' : 'Mute');
    };
    let vol = parseFloat(readStoredValue('music-volume'));
    audio.volume = vol >= 0 && vol <= 1 ? vol : 0.8;
    volumeEl.addEventListener('input', () => {
      audio.volume = volumeEl.value / 100;
      audio.muted = audio.volume === 0;
      lastVol = audio.volume || lastVol;
      writeStoredValue('music-volume', String(audio.volume));
      syncVolume();
    });
    muteBtn.addEventListener('click', () => {
      if (audio.muted || audio.volume === 0) {
        audio.volume = lastVol || 0.8;
        audio.muted = false;
      } else {
        lastVol = audio.volume;
        audio.muted = true;
      }
      syncVolume();
    });
    syncVolume();
  }

  audio.addEventListener('play', () => setPlaying(true));
  audio.addEventListener('pause', () => setPlaying(false));
  audio.addEventListener('ended', () => {
    if (repeatMode === 'one') { audio.currentTime = 0; audio.play().catch(() => {}); return; }
    const nxt = pickIndex(1);
    if (nxt === -1) {
      setPlaying(false);
      audio.currentTime = 0;
      setStatus('// end of playlist — press play or repeat to loop');
      return;
    }
    select(nxt, true);
  });
  audio.addEventListener('loadedmetadata', () => {
    if (current < 0) return;
    durationCache[current] = audio.duration;
    durationEl.textContent = fmt(audio.duration);
    setRowDuration(current, audio.duration);
    updateProgress();
  });

  audio.addEventListener('error', () => {
    const name = current >= 0 ? musicTracks[current].title : 'this track';
    setStatus('// could not load "' + name + '" — skipping');
    const nxt = pickIndex(1);
    if (nxt !== -1 && nxt !== current) setTimeout(() => select(nxt, true), 500);
    else setPlaying(false);
  });

  audio.addEventListener('timeupdate', updateProgress);

  progress.addEventListener('click', (e) => {
    if (!audio.duration) { if (current === -1) select(0, true); return; }
    const rect = progress.getBoundingClientRect();
    const pct = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    seek(pct * audio.duration);
  });

  progress.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') seek(audio.currentTime + 5);
    else if (e.key === 'ArrowLeft') seek(audio.currentTime - 5);
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    // Run shortcuts only when focus is on the page itself. Native keyboard
    // behavior remains available to links, buttons, and other controls.
    if (e.target !== document.body && e.target !== document.documentElement) return;
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === ' ' && tag === 'BUTTON') return;
    switch (e.key) {
      case ' ':
        e.preventDefault();
        if (current === -1) select(0, true);
        else if (audio.paused) audio.play().catch(() => {});
        else audio.pause();
        break;
      case 'ArrowRight':
        if (progress === document.activeElement) return;
        seek(audio.currentTime + 5);
        break;
      case 'ArrowLeft':
        if (progress === document.activeElement) return;
        seek(audio.currentTime - 5);
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (volumeEl) { volumeEl.value = Math.min(100, +volumeEl.value + 5); volumeEl.dispatchEvent(new Event('input')); }
        break;
      case 'ArrowDown':
        e.preventDefault();
        if (volumeEl) { volumeEl.value = Math.max(0, +volumeEl.value - 5); volumeEl.dispatchEvent(new Event('input')); }
        break;
      case 'r': case 'R': if (repeatBtn) repeatBtn.click(); break;
      case 's': case 'S': if (shuffleBtn) shuffleBtn.click(); break;
      case 'm': case 'M': if (muteBtn) muteBtn.click(); break;
      case 'n': case 'N': if (nextBtn) nextBtn.click(); break;
      case 'p': case 'P': if (prevBtn) prevBtn.click(); break;
    }
  });

  // Restore the last-played track (highlighted, without autoplay)
  try {
    const saved = parseInt(readStoredValue('music-track'), 10);
    if (saved >= 0 && saved < musicTracks.length) select(saved, false);
  } catch (e) {}

  syncControls();
})();

// =====================================================
//  KEYBOARD FOCUS STYLES
// =====================================================
let usingMouse = false;
window.addEventListener('mousedown', () => usingMouse = true, { passive: true });
window.addEventListener('keydown', () => usingMouse = false, { passive: true });
document.addEventListener('focusin', e => { if (!usingMouse) e.target.classList.add('focus-visible'); });
document.addEventListener('focusout', e => e.target.classList.remove('focus-visible'));

// end of file
