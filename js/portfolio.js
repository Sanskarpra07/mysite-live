/* =====================================================================
   Sanskar Man Pradhan — Editorial 2D Portfolio Interactions
   Includes Project Quick-Preview Modal, Filters, Checklists & Formspree
   ===================================================================== */

(function () {
  'use strict';

  function track(eventName, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params || {});
    }
  }

  // Dynamic copyright year
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Live Nepal time (UTC+5:45)
  var timeEl = document.getElementById('local-time');
  function updateNepalTime() {
    if (!timeEl) return;
    try {
      var fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kathmandu',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
      timeEl.textContent = 'NPT · ' + fmt.format(new Date());
    } catch (_) {
      timeEl.textContent = 'LALITPUR · NP';
    }
  }
  updateNepalTime();
  setInterval(updateNepalTime, 30000);

  // Sticky header elevation + hairline scroll progress bar
  var header = document.querySelector('.site-header');
  var progressBar = document.getElementById('scroll-progress');
  function onScrollHeader() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle('is-scrolled', y > 12);
    if (progressBar) {
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0;
      progressBar.style.width = pct.toFixed(2) + '%';
    }
  }
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  // Mobile menu
  var navToggle = document.getElementById('nav-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  function closeMobileMenu() {
    if (!navToggle || !mobileMenu) return;
    navToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('is-open');
    mobileMenu.hidden = true;
  }
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', function () {
      var open = navToggle.getAttribute('aria-expanded') === 'true';
      if (open) {
        closeMobileMenu();
      } else {
        navToggle.setAttribute('aria-expanded', 'true');
        mobileMenu.hidden = false;
        mobileMenu.classList.add('is-open');
      }
    });
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  // Scroll-spy active navigation
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link[href^="#"]'));
  var sections = navLinks
    .map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.id;
          navLinks.forEach(function (a) {
            a.classList.toggle('is-active', a.getAttribute('href') === '#' + id);
          });
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.01 }
    );
    sections.forEach(function (sec) { spy.observe(sec); });
  }

  // Subtle reveal animations
  var reveals = document.querySelectorAll('.reveal');
  var showcaseRows = document.querySelectorAll('.showcase-row');
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
    showcaseRows.forEach(function (row) { row.classList.add('is-revealed'); });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.05 }
    );
    reveals.forEach(function (el) { revealObserver.observe(el); });

    var showcaseObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -60px 0px', threshold: 0.14 }
    );
    showcaseRows.forEach(function (row) { showcaseObserver.observe(row); });
  }

  // Project category filter pills
  var projectFilterBtns = document.querySelectorAll('[data-project-filter]');
  projectFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-project-filter');
      projectFilterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      showcaseRows.forEach(function (row) {
        var show = cat === 'all' || row.getAttribute('data-project-cat') === cat;
        row.hidden = !show;
        if (show) row.classList.add('is-revealed');
      });
    });
  });

  // Live iframe viewport scaling (crisp 1280×800 scaled down to card width)
  var liveViewports = document.querySelectorAll('.browser-viewport.has-live-iframe');
  function scaleLiveFrame(vp) {
    var frame = vp.querySelector('.live-iframe');
    if (!frame) return;
    var w = vp.clientWidth;
    var h = vp.clientHeight;
    if (!w || !h) return;
    var baseW = 1280;
    var scale = w / baseW;
    frame.style.width = baseW + 'px';
    frame.style.height = Math.ceil(h / scale) + 'px';
    frame.style.transform = 'scale(' + scale.toFixed(4) + ')';
  }
  if (liveViewports.length) {
    liveViewports.forEach(function (vp) {
      var frame = vp.querySelector('.live-iframe');
      if (frame) {
        frame.addEventListener('load', function () {
          frame.classList.add('is-loaded');
        });
      }
      scaleLiveFrame(vp);
    });
    if ('ResizeObserver' in window) {
      var frameRO = new ResizeObserver(function (entries) {
        entries.forEach(function (entry) {
          scaleLiveFrame(entry.target);
        });
      });
      liveViewports.forEach(function (vp) { frameRO.observe(vp); });
    } else {
      window.addEventListener('resize', function () {
        liveViewports.forEach(scaleLiveFrame);
      }, { passive: true });
    }
  }

  // Project Quick Preview Modal
  var PROJECT_DATA = {
    portfolio: {
      kicker: '01 · 2026 · Interactive Web Experience',
      title: '3D Desk Portfolio',
      desc: 'An immersive, tactile alternative to the traditional portfolio—built as a sunlit interactive workstation in Lalitpur, complete with six clickable service stations, dynamic lighting, Patan valley scenery, and a visitor guestbook.',
      highlights: [
        'Vanilla Three.js & modular WebGL scene architecture',
        'Camera presets, orbit controls & mobile quick-nav',
        'Interactive checklists, email previewer & guestbook',
        'Accessible fallback grid when WebGL is unavailable',
      ],
      mediaHtml: '<img src="assets/og-cover.jpg?v=7" alt="Preview of the Interactive 3D Desk Portfolio" />',
      links: [
        { label: 'Launch 3D Desk ↗', url: '/3d-desk/', primary: true, internal: true },
        { label: 'View Source', url: 'https://github.com/Sanskarpra07/mysite-live' },
      ],
    },
    shoe: {
      kicker: '02 · 2025 · E-Commerce Storefront',
      title: 'MegaFoot Shoe Store',
      desc: 'A complete footwear e-commerce experience pairing refined product browsing with practical retail workflows: category filtering, cart and wishlist states, order tracking, customer accounts, and an administrative dashboard.',
      highlights: [
        'Product catalog with live filters & quick detail views',
        'Cart, wishlist, checkout & order tracking flows',
        'PHP & MySQL backend with account management',
        'Responsive storefront tailored for mobile shopping',
      ],
      mediaHtml: '<img src="shoe-store/assets/img/megafoot.jpg" alt="Preview of MegaFoot Shoe Store" />',
      links: [
        { label: 'Open Live Demo ↗', url: 'shoe-store/', primary: true, internal: true },
        { label: 'View Source', url: 'https://github.com/Sanskarpra07/shoe_store' },
      ],
    },
    medical: {
      kicker: '03 · 2025 · Operations & Inventory System',
      title: 'Medical IMS',
      desc: 'A disciplined medical inventory management platform engineered for clarity under pressure. Brings together stock dashboards, SKU categorization, movement logs, low-stock alerts, and role-aware authentication.',
      highlights: [
        'Centralized stock dashboard with real-time alerts',
        'Product, batch & category administration',
        'Audit-ready stock-in / stock-out movement logs',
        'Authenticated user sessions on PHP & MySQL',
      ],
      mediaHtml: document.getElementById('tpl-medical-preview') ? document.getElementById('tpl-medical-preview').innerHTML : '',
      links: [
        { label: 'View Source on GitHub ↗', url: 'https://github.com/Sanskarpra07/Medical-IMS', primary: true },
      ],
    },
    daura: {
      kicker: '04 · 2025 · Brand & Apparel Storefront',
      title: 'Daura & Co.',
      desc: 'A contemporary digital flagship for a Nepali menswear label. Designed to honour heritage craftsmanship while delivering the crisp typography, editorial rhythm, and frictionless cart experience expected of modern fashion retail.',
      highlights: [
        'Mobile-first editorial storefront layout',
        'Curated heritage & contemporary menswear collections',
        'Lightweight HTML, CSS, JavaScript & Bootstrap build',
        'Streamlined category navigation and shopping cart',
      ],
      mediaHtml: document.getElementById('tpl-daura-preview') ? document.getElementById('tpl-daura-preview').innerHTML : '',
      links: [
        { label: 'Visit Live Site ↗', url: 'https://dauraandco.vercel.app', primary: true },
        { label: 'View Source', url: 'https://github.com/Sanskarpra07/clothes-store' },
      ],
    },
  };

  var modal = document.getElementById('project-modal');
  var modalKicker = document.getElementById('modal-kicker');
  var modalTitle = document.getElementById('modal-title');
  var modalPreview = document.getElementById('modal-preview-frame');
  var modalDesc = document.getElementById('modal-desc');
  var modalHighlights = document.getElementById('modal-highlights');
  var modalActions = document.getElementById('modal-actions');
  var modalClose = document.getElementById('modal-close');
  var lastFocused = null;

  function openProjectModal(key) {
    var data = PROJECT_DATA[key];
    if (!data || !modal) return;
    lastFocused = document.activeElement;

    modalKicker.textContent = data.kicker;
    modalTitle.textContent = data.title;
    modalPreview.innerHTML = data.mediaHtml;
    modalDesc.textContent = data.desc;
    modalHighlights.innerHTML = data.highlights
      .map(function (item) { return '<li>' + item + '</li>'; })
      .join('');
    modalActions.innerHTML = data.links
      .map(function (lnk) {
        var cls = lnk.primary ? 'btn btn-champagne btn-sm' : 'btn btn-outline-light btn-sm';
        var attrs = lnk.internal ? '' : ' target="_blank" rel="noopener noreferrer"';
        return '<a class="' + cls + '" href="' + lnk.url + '"' + attrs + '>' + lnk.label + '</a>';
      })
      .join('');

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
    track('project_preview_open', { project: key });
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  document.querySelectorAll('[data-preview]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      openProjectModal(trigger.getAttribute('data-preview'));
    });
    trigger.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(trigger.getAttribute('data-preview'));
      }
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeProjectModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeProjectModal();
      closeMobileMenu();
    }
  });

  // Service checklists
  document.querySelectorAll('.checklist-box').forEach(function (box) {
    var toggle = box.querySelector('.checklist-toggle');
    var panel = box.querySelector('.checklist-panel');
    var countEl = box.querySelector('.checklist-count');
    var checks = box.querySelectorAll('input[type="checkbox"]');

    function updateCount() {
      var done = 0;
      checks.forEach(function (cb) { if (cb.checked) done++; });
      if (countEl) countEl.textContent = done + '/' + checks.length;
    }

    if (toggle && panel) {
      toggle.addEventListener('click', function () {
        var open = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!open));
        panel.hidden = open;
      });
    }
    checks.forEach(function (cb) { cb.addEventListener('change', updateCount); });
    updateCount();
  });

  // Service inquiry topic pre-selection
  var topicSelect = document.getElementById('contact-topic');
  var messageInput = document.getElementById('contact-message');
  document.querySelectorAll('[data-select-topic]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var topic = btn.getAttribute('data-select-topic');
      if (topicSelect && topic) topicSelect.value = topic;
      if (messageInput && !messageInput.value.trim()) {
        messageInput.focus({ preventScroll: true });
      }
      track('service_inquiry_click', { topic: topic });
    });
  });

  // Skill filters
  var filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  var skillCards = document.querySelectorAll('.skill-card[data-cat]');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      skillCards.forEach(function (card) {
        var cat = card.getAttribute('data-cat');
        var show = filter === 'all' || cat === filter || (filter === 'cms-design' && (cat === 'CMS' || cat === 'Design'));
        card.hidden = !show;
      });
    });
  });

  // Copy email
  var copyBtn = document.getElementById('btn-copy-email');
  var emailText = 'pradhansanskar86@gmail.com';
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      function showCopied() {
        var orig = copyBtn.textContent;
        copyBtn.textContent = 'Copied';
        copyBtn.disabled = true;
        setTimeout(function () {
          copyBtn.textContent = orig;
          copyBtn.disabled = false;
        }, 1800);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(emailText).then(showCopied).catch(function () {
          fallbackCopy(emailText, showCopied);
        });
      } else {
        fallbackCopy(emailText, showCopied);
      }
      track('copy_email', { location: 'contact_section' });
    });
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (_) {}
    document.body.removeChild(ta);
  }

  // Async Formspree form
  var form = document.getElementById('contact-form');
  var statusEl = document.getElementById('form-status');
  var submitBtn = document.getElementById('contact-submit');

  if (form && statusEl && submitBtn) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var hp = form.querySelector('input[name="_gotcha"]');
      if (hp && hp.value) return;

      statusEl.hidden = true;
      statusEl.className = 'form-status';
      submitBtn.disabled = true;
      var origLabel = submitBtn.textContent;
      submitBtn.textContent = 'Sending\u2026';

      var data = new FormData(form);
      fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
        .then(function (res) {
          if (res.ok) {
            form.reset();
            statusEl.textContent = 'Thank you. Your inquiry has been received, and I will respond shortly.';
            statusEl.classList.add('is-success');
            statusEl.hidden = false;
            track('contact_form_submit', { topic: data.get('topic') || 'general' });
          } else {
            throw new Error('Request failed');
          }
        })
        .catch(function () {
          statusEl.textContent = 'Unable to send right now. Please write directly to pradhansanskar86@gmail.com.';
          statusEl.classList.add('is-error');
          statusEl.hidden = false;
          track('contact_form_error');
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = origLabel;
        });
    });
  }

  // Event tracking
  document.querySelectorAll('[data-track]').forEach(function (el) {
    el.addEventListener('click', function () {
      track(el.getAttribute('data-track'), {
        label: el.getAttribute('data-track-label') || el.textContent.trim(),
      });
    });
  });
})();
