// =====================================================
//  EDITORIAL MOTION — TUNABLE CONSTANTS
// =====================================================
const EDITORIAL_MOTION = {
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
  document.dispatchEvent(new CustomEvent('smp:theme-change', { detail: { theme } }));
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
const MOBILE_NAV_MAX_WIDTH = 1100;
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
    link.addEventListener('click', closeMenu);
  });
  document.addEventListener('click', (e) => {
    if (mobileMenuOpen && !hamburger.contains(e.target) && !navLinks.contains(e.target)) closeMenu();
  });
}

window.addEventListener('resize', () => {
  if (window.innerWidth > MOBILE_NAV_MAX_WIDTH) closeMenu();
});

// Close the mobile menu with Escape.
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !mobileMenuOpen || !hamburger) return;
  closeMenu();
  hamburger.focus();
});

// =====================================================
//  SMOOTH SCROLL (accounting for sticky header)
// =====================================================
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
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
    document.querySelectorAll('.hero__eyebrow').forEach(el => el.classList.add('is-animated'));
    document.querySelectorAll('[data-hero-anim]').forEach((el, i) => {
      if (el.classList.contains('hero__line')) {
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
  const targets = hero ? [hero] : [];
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
//  SVG DRAW-ON-SCROLL DECOR
// =====================================================
(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = Array.from(document.querySelectorAll('.process, .hero-scene__decor, [data-draw]'));
  if (!targets.length) return;
  if (reduced) { targets.forEach(t => t.classList.add('is-drawn')); return; }

  const draw = (el) => el.classList.add('is-drawn');
  const heroDecor = document.querySelector('.hero-scene__decor');
  if (heroDecor) {
    // Draw hero decor with the hero entrance.
    const play = () => draw(heroDecor);
    if (document.documentElement.classList.contains('intro-pending')) {
      document.addEventListener('smp:intro-done', play, { once: true });
      window.setTimeout(play, 3500);
    } else {
      play();
    }
  }

  const rest = targets.filter(t => !t.classList.contains('hero-scene__decor'));
  if (!rest.length || !('IntersectionObserver' in window)) { rest.forEach(draw); return; }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      draw(entry.target);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.2 });
  rest.forEach(t => obs.observe(t));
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

  document.querySelectorAll('#profile, #skills').forEach(el => skillObserver.observe(el));
} else {
  document.querySelectorAll('#profile, #skills').forEach(animate);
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
  el.style.transform = `scaleX(${Math.min(1, Math.max(0, pct / 100)).toFixed(4)})`;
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
    fillEl.style.transform = `scaleX(${Math.min(1, Math.max(0, pct / 100)).toFixed(4)})`;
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
    const item = document.createElement('li');
    item.appendChild(row);
    list.appendChild(item);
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
//  BUTTON HOVER FX — ink spill, rolling labels, magnet
// =====================================================
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  // Wrap button text so the label can roll on hover without editing markup.
  const wrapButtonLabels = () => {
    document.querySelectorAll('.btn').forEach((btn) => {
      if (btn.dataset.rollReady === 'true') return;
      const walker = document.createTreeWalker(btn, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          if (!node.textContent.trim()) return NodeFilter.FILTER_REJECT;
          if (node.parentElement && node.parentElement.closest('.btn__label')) return NodeFilter.FILTER_REJECT;
          if (node.parentElement && node.parentElement.closest('[aria-hidden="true"]')) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        },
      });
      const textNodes = [];
      while (walker.nextNode()) textNodes.push(walker.currentNode);
      textNodes.forEach((node) => {
        const text = node.textContent.replace(/\s+/g, ' ').trim();
        if (!text) return;
        const label = document.createElement('span');
        label.className = 'btn__label';
        const main = document.createElement('span');
        main.className = 'btn__label-main';
        main.textContent = text;
        const clone = document.createElement('span');
        clone.className = 'btn__label-clone';
        clone.setAttribute('aria-hidden', 'true');
        clone.textContent = text;
        label.append(main, clone);
        node.replaceWith(label);
      });
      btn.dataset.rollReady = 'true';
    });
  };

  // Ink spill starts wherever the pointer first touches the button.
  const setSpillOrigin = (btn, event) => {
    const rect = btn.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    btn.style.setProperty('--mx', `${((event.clientX - rect.left) / rect.width) * 100}%`);
    btn.style.setProperty('--my', `${((event.clientY - rect.top) / rect.height) * 100}%`);
  };

  const bindInkSpill = (btn) => {
    // Only the entry point matters; updating it on every move repaints the
    // fill for no visual gain and makes the hover feel heavier than it is.
    btn.addEventListener('pointerenter', (event) => setSpillOrigin(btn, event), { passive: true });
    btn.addEventListener('pointerdown', (event) => setSpillOrigin(btn, event), { passive: true });
  };

  // Primary CTAs lean toward the cursor. The movement is eased in rAF instead
  // of via a CSS transition, so it tracks the pointer without lagging behind.
  const bindMagnet = (btn) => {
    let frame = 0;
    let hovering = false;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const clear = () => {
      btn.style.removeProperty('--mag-x');
      btn.style.removeProperty('--mag-y');
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.35;
      currentY += (targetY - currentY) * 0.35;
      const settled = Math.abs(targetX - currentX) < 0.08 && Math.abs(targetY - currentY) < 0.08;
      if (settled) {
        currentX = targetX;
        currentY = targetY;
      }
      btn.style.setProperty('--mag-x', `${currentX.toFixed(2)}px`);
      btn.style.setProperty('--mag-y', `${currentY.toFixed(2)}px`);
      if (!settled) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
        if (!hovering) clear();
      }
    };

    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    btn.addEventListener('pointerenter', () => {
      hovering = true;
    }, { passive: true });

    btn.addEventListener('pointermove', (event) => {
      if (reduceMotion.matches || !finePointer.matches) return;
      hovering = true;
      const rect = btn.getBoundingClientRect();
      targetX = clamp((event.clientX - (rect.left + rect.width / 2)) * 0.16, -5, 5);
      targetY = clamp((event.clientY - (rect.top + rect.height / 2)) * 0.22, -4, 4);
      start();
    }, { passive: true });

    const reset = () => {
      hovering = false;
      if (reduceMotion.matches) {
        currentX = 0;
        currentY = 0;
        clear();
        return;
      }
      targetX = 0;
      targetY = 0;
      start();
    };
    btn.addEventListener('pointerleave', reset, { passive: true });
    btn.addEventListener('blur', reset);
  };

  wrapButtonLabels();
  document.querySelectorAll('.btn').forEach((btn) => {
    bindInkSpill(btn);
    if (btn.classList.contains('primary')) bindMagnet(btn);
  });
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
