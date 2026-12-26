/* Interactive desk widgets: Bell greeting, Tabbed panel demos, Launch replay, and Unified Contact flow */
(function () {
  'use strict';

  var EMAIL_TO = 'pradhansanskar86@gmail.com';
  // Optional: set your WhatsApp number in international format without + (e.g. '97798XXXXXXXX')
  var WHATSAPP_NUMBER = '';

  function slugify(name) {
    return (name || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '')
      .slice(0, 28) || 'theirhotel';
  }

  /* ── 1. Reception Bell Greeting Toast ── */
  var bellTimer = null;
  window.__showBellGreeting = function () {
    var el = document.getElementById('bell-greeting');
    if (!el) {
      el = document.createElement('div');
      el.id = 'bell-greeting';
      el.className = 'bell-greeting';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      el.innerHTML =
        '<span class="bell-greeting-icon" aria-hidden="true">&#128276;</span>' +
        '<span><strong>Namaste</strong>, how can I help?</span>';
      document.body.appendChild(el);
    }
    el.classList.remove('is-show');
    void el.offsetWidth;
    el.classList.add('is-show');
    clearTimeout(bellTimer);
    bellTimer = setTimeout(function () {
      el.classList.remove('is-show');
    }, 3200);
  };

  /* ── 2. Mailbox: Live Business Email Preview ── */
  function buildEmailPreview() {
    var box = document.createElement('section');
    box.className = 'ix-card ix-email';
    box.innerHTML =
      '<div class="ix-head">' +
        '<span class="ix-title">Try your business email</span>' +
        '<span class="ix-badge">Interactive</span>' +
      '</div>' +
      '<label class="ix-label" for="ix-biz-input">Your business or hotel name</label>' +
      '<input id="ix-biz-input" class="field-input ix-input" type="text" placeholder="e.g. Himalaya Lodge" autocomplete="off" />' +
      '<div class="ix-email-list" id="ix-email-list">' +
        '<div class="ix-email-row"><span class="ix-email-tag">General</span><code class="ix-addr" data-prefix="info">info@theirhotel.com</code></div>' +
        '<div class="ix-email-row"><span class="ix-email-tag">Bookings</span><code class="ix-addr" data-prefix="bookings">bookings@theirhotel.com</code></div>' +
        '<div class="ix-email-row"><span class="ix-email-tag">Support</span><code class="ix-addr" data-prefix="support">support@theirhotel.com</code></div>' +
      '</div>' +
      '<p class="ix-note">Preview only — I set up real accounts on your domain in Outlook or webmail.</p>';

    var input = box.querySelector('#ix-biz-input');
    var addrs = box.querySelectorAll('.ix-addr');
    input.addEventListener('input', function () {
      var slug = slugify(input.value);
      addrs.forEach(function (el) {
        el.textContent = el.getAttribute('data-prefix') + '@' + slug + '.com';
      });
    });
    return box;
  }

  /* ── 3. Toolbox: Interactive Broken Website Fixer ── */
  function buildSiteFixer() {
    var box = document.createElement('section');
    box.className = 'ix-card ix-fixer';
    box.innerHTML =
      '<div class="ix-head">' +
        '<span class="ix-title">Fix the broken website</span>' +
        '<span class="ix-badge ix-fixer-count" id="ix-fixer-count">0/3 fixed</span>' +
      '</div>' +
      '<p class="ix-sub">Tap each red problem below to fix it:</p>' +
      '<div class="ix-browser" id="ix-browser">' +
        '<div class="ix-browser-bar"><span></span><span></span><span></span><small>yourhotel.com</small></div>' +
        '<div class="ix-browser-body">' +
          '<button type="button" class="ix-bug ix-bug-img" data-bug="img">' +
            '<span class="ix-bug-tag">Tap to fix: Missing image</span>' +
            '<span class="ix-img-broken">&#9888; broken-hero.jpg</span>' +
            '<span class="ix-img-fixed">Mountain View Suite &#10003;</span>' +
          '</button>' +
          '<button type="button" class="ix-bug ix-bug-layout" data-bug="layout">' +
            '<span class="ix-bug-tag">Tap to fix: Bad mobile layout</span>' +
            '<span class="ix-layout-txt">WelcomeToOurHotelRooms&amp;RatesOverflowing</span>' +
            '<span class="ix-layout-fixed"><strong>Welcome to our hotel</strong><small>Rooms &amp; rates aligned cleanly</small></span>' +
          '</button>' +
          '<button type="button" class="ix-bug ix-bug-link" data-bug="link">' +
            '<span class="ix-bug-tag">Tap to fix: Dead link</span>' +
            '<span class="ix-link-broken">Book Now &rarr; 404 Not Found</span>' +
            '<span class="ix-link-fixed">Book Now &rarr; /booking &#10003;</span>' +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div class="ix-fixer-foot">' +
        '<span class="ix-fixer-msg" id="ix-fixer-msg">3 issues found on page</span>' +
        '<button type="button" class="ix-reset" id="ix-fixer-reset">Break again</button>' +
      '</div>';

    var countEl = box.querySelector('#ix-fixer-count');
    var msgEl = box.querySelector('#ix-fixer-msg');
    var bugs = box.querySelectorAll('.ix-bug');

    function sync() {
      var fixed = box.querySelectorAll('.ix-bug.is-fixed').length;
      countEl.textContent = fixed + '/3 fixed';
      if (fixed === 3) {
        countEl.classList.add('is-healthy');
        msgEl.textContent = 'Website is healthy again!';
      } else {
        countEl.classList.remove('is-healthy');
        msgEl.textContent = (3 - fixed) + ' issue' + (3 - fixed === 1 ? '' : 's') + ' left to fix';
      }
    }

    bugs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        btn.classList.add('is-fixed');
        sync();
      });
    });
    box.querySelector('#ix-fixer-reset').addEventListener('click', function () {
      bugs.forEach(function (btn) { btn.classList.remove('is-fixed'); });
      sync();
    });
    return box;
  }

  /* ── 4. Projects: Before / After Sliders ── */
  function buildBeforeAfterDeck() {
    var box = document.createElement('section');
    box.className = 'ix-card ix-deck';
    var slides = [
      {
        title: 'Hotel Homepage Refresh',
        beforeLabel: 'Before',
        afterLabel: 'After',
        beforeHTML:
          '<div class="ba-mock ba-bad">' +
            '<div class="ba-bad-nav">home | rooms | ???</div>' +
            '<div class="ba-bad-hero">HOTEL SITE<br><small>call now!!!</small></div>' +
            '<div class="ba-bad-btn">Broken link</div>' +
          '</div>',
        afterHTML:
          '<div class="ba-mock ba-good">' +
            '<div class="ba-good-nav"><b>Vista Stay</b></div>' +
            '<div class="ba-good-hero">Calm stays<br><small>Fast mobile booking</small></div>' +
            '<div class="ba-good-btn">Book Direct &rarr;</div>' +
          '</div>'
      },
      {
        title: 'Mobile Layout Fix',
        beforeLabel: 'Before',
        afterLabel: 'After',
        beforeHTML:
          '<div class="ba-mock ba-bad ba-mob">' +
            '<div class="ba-bad-hero">TEXTCUTOFF<br><small>tiny buttons</small></div>' +
            '<div class="ba-bad-box">Missing photo</div>' +
          '</div>',
        afterHTML:
          '<div class="ba-mock ba-good ba-mob">' +
            '<div class="ba-good-hero">Crisp cards<br><small>Readable on mobile</small></div>' +
            '<div class="ba-good-box">Aligned &#10003;</div>' +
          '</div>'
      }
    ];

    var html =
      '<div class="ix-head">' +
        '<span class="ix-title">Before &amp; after snapshots</span>' +
        '<span class="ix-badge">Drag slider</span>' +
      '</div>' +
      '<div class="ix-fan">';

    slides.forEach(function (s, i) {
      html +=
        '<div class="ix-fan-card" style="--fan-delay:' + (i * 80) + 'ms">' +
          '<div class="ix-fan-title">' + s.title + '</div>' +
          '<div class="ba-wrap" style="--pos:50%">' +
            '<div class="ba-layer ba-before">' + s.beforeHTML + '<span class="ba-pill ba-pill-l">' + s.beforeLabel + '</span></div>' +
            '<div class="ba-layer ba-after">' + s.afterHTML + '<span class="ba-pill ba-pill-r">' + s.afterLabel + '</span></div>' +
            '<div class="ba-line" aria-hidden="true"><span>&#8596;</span></div>' +
            '<input class="ba-range" type="range" min="0" max="100" value="50" aria-label="Before and after comparison for ' + s.title + '" />' +
          '</div>' +
        '</div>';
    });

    html += '</div>';
    box.innerHTML = html;

    box.querySelectorAll('.ba-wrap').forEach(function (wrap) {
      var range = wrap.querySelector('.ba-range');
      range.addEventListener('input', function () {
        wrap.style.setProperty('--pos', range.value + '%');
      });
    });

    requestAnimationFrame(function () {
      box.classList.add('is-fanned');
    });
    return box;
  }

  /* ── 5. Phone: Unified Quick Topic Selector + Form Sync ── */
  function mountContactQuickSelect(body) {
    var form = body.querySelector('#contact-form');
    var select = form ? form.querySelector('select[name="subject"]') : null;
    var messageInput = form ? form.querySelector('textarea[name="message"]') : null;

    var topics = [
      { label: 'Website launch', formValue: 'Website launch / DNS', topic: 'Website launch & DNS' },
      { label: 'Business email', formValue: 'Business email setup', topic: 'Business email setup' },
      { label: 'Fix / update site', formValue: 'Content update / website care', topic: 'Website fix or update' },
      { label: 'Hotel website', formValue: 'Something else', topic: 'Hotel website support' },
      { label: 'Free mini check-up', formValue: 'Content update / website care', topic: 'Free mini check-up (send your website URL for 3 improvement tips)' }
    ];

    var box = document.createElement('section');
    box.className = 'ix-card ix-chat';
    box.innerHTML =
      '<div class="ix-head">' +
        '<span class="ix-title">Quick topic</span>' +
        '<span class="ix-badge">Pre-fills form</span>' +
      '</div>' +
      '<div class="ix-chat-thread" id="ix-chat-thread">' +
        '<div class="ix-bubble ix-bubble-bot">Namaste! Pick a topic below to pre-fill your message:</div>' +
      '</div>' +
      '<div class="ix-chips" id="ix-chips">' +
        topics.map(function (t, idx) {
          return '<button type="button" class="ix-chip" data-idx="' + idx + '">' + t.label + '</button>';
        }).join('') +
      '</div>' +
      (WHATSAPP_NUMBER
        ? '<div class="ix-chat-actions" id="ix-chat-wa-wrap" hidden>' +
            '<a class="btn-secondary ix-btn-sm" id="ix-send-wa" href="https://wa.me/' + WHATSAPP_NUMBER + '" target="_blank" rel="noopener noreferrer">Or message on WhatsApp</a>' +
          '</div>'
        : '');

    var thread = box.querySelector('#ix-chat-thread');
    var waWrap = box.querySelector('#ix-chat-wa-wrap');
    var waLink = box.querySelector('#ix-send-wa');

    box.querySelectorAll('.ix-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        var item = topics[Number(chip.getAttribute('data-idx'))];
        if (!item) return;

        box.querySelectorAll('.ix-chip').forEach(function (c) { c.classList.remove('is-selected'); });
        chip.classList.add('is-selected');

        var oldReply = thread.querySelector('.ix-bubble-reply');
        if (oldReply) oldReply.remove();

        var botMsg = document.createElement('div');
        botMsg.className = 'ix-bubble ix-bubble-bot ix-bubble-reply';
        botMsg.textContent = 'Selected "' + item.label + '" — just add your details in the form below.';
        thread.appendChild(botMsg);

        if (select) {
          select.value = item.formValue;
        }
        if (messageInput && !messageInput.value.trim()) {
          messageInput.placeholder = 'Tell me a bit about your ' + item.label.toLowerCase() + ' needs...';
        }
        if (waWrap && waLink && WHATSAPP_NUMBER) {
          var bodyText = 'Hi Sanskar,\n\nI need help with: ' + item.topic + '\n\nThanks!';
          waLink.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(bodyText);
          waWrap.hidden = false;
        }
      });
    });

    // Place Quick Topic right above the contact form so Email/Location cards stay visible first
    if (form) {
      body.insertBefore(box, form);
    } else {
      body.insertBefore(box, body.firstChild);
    }
  }

  /* ── 6. Tabbed Wrapper for Overview + Interactive Demo ── */
  function mountTabbedDemo(body, overviewLabel, demoLabel, buildWidgetFn) {
    var existingNodes = Array.prototype.slice.call(body.childNodes);

    var tabBar = document.createElement('div');
    tabBar.className = 'ix-tabs';
    tabBar.setAttribute('role', 'tablist');
    tabBar.innerHTML =
      '<button type="button" class="ix-tab is-active" role="tab" aria-selected="true" data-tab="overview">' + overviewLabel + '</button>' +
      '<button type="button" class="ix-tab" role="tab" aria-selected="false" data-tab="demo">' + demoLabel + '</button>';

    var overviewPane = document.createElement('div');
    overviewPane.className = 'ix-pane is-active';
    existingNodes.forEach(function (node) {
      overviewPane.appendChild(node);
    });

    var demoPane = document.createElement('div');
    demoPane.className = 'ix-pane';
    demoPane.hidden = true;
    demoPane.appendChild(buildWidgetFn());

    body.innerHTML = '';
    body.appendChild(tabBar);
    body.appendChild(overviewPane);
    body.appendChild(demoPane);

    var tabs = tabBar.querySelectorAll('.ix-tab');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = tab.getAttribute('data-tab');
        tabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        var showDemo = target === 'demo';
        overviewPane.hidden = showDemo;
        overviewPane.classList.toggle('is-active', !showDemo);
        demoPane.hidden = !showDemo;
        demoPane.classList.toggle('is-active', showDemo);
        body.scrollTop = 0;
      });
    });
  }

  /* ── 7. Website Launch: Replay Rocket Button ── */
  function mountLaunchReplay(body) {
    var actions = body.querySelector('.panel-actions');
    if (!actions || actions.querySelector('.ix-replay-btn')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-secondary ix-replay-btn';
    btn.textContent = 'Replay launch';
    btn.addEventListener('click', function () {
      if (typeof window.__runLaunchChecklist === 'function') {
        window.__runLaunchChecklist();
      }
    });
    actions.appendChild(btn);
  }

  /* ── Mount widgets when matching station panel opens ── */
  function injectForTitle(title) {
    var body = document.getElementById('panel-body');
    if (!body) return;

    var t = (title || '').trim();
    if (typeof window.__triggerStationAnim === 'function') {
      var animMap = {
        'Email Setup': 'email',
        'Content & Care': 'care',
        'Projects': 'work',
        'About & Resume': 'about',
        'Contact': 'contact'
      };
      if (animMap[t]) window.__triggerStationAnim(animMap[t]);
    }
    if (t === 'Website Launch') {
      mountLaunchReplay(body);
    } else if (t === 'Email Setup') {
      mountTabbedDemo(body, 'Overview & Checklist', 'Try Email Preview', buildEmailPreview);
    } else if (t === 'Content & Care') {
      mountTabbedDemo(body, 'Overview & Checklist', 'Try Site Fixer', buildSiteFixer);
    } else if (t === 'Projects') {
      mountTabbedDemo(body, 'Projects', 'Before & After', buildBeforeAfterDeck);
    } else if (t === 'Contact') {
      mountContactQuickSelect(body);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var panel = document.getElementById('panel');
    var pTitle = document.getElementById('panel-title');
    if (!panel || !pTitle) return;

    var lastKey = '';
    function check() {
      var isOpen = panel.classList.contains('is-open');
      var key = isOpen ? pTitle.textContent.trim() : '';
      if (key && key !== lastKey) {
        injectForTitle(key);
      }
      lastKey = key;
    }

    new MutationObserver(check).observe(panel, { attributes: true, attributeFilter: ['class'] });
    new MutationObserver(check).observe(pTitle, { childList: true, characterData: true, subtree: true });

    initNepalTimeDesk();
    initLocalTouches();
    initExploredReward();
  });

  /* ── 1. Service-specific <1s animations (Email envelope, Content & Care toolbox) ── */
  window.__triggerStationAnim = function (type) {
    if (type !== 'email' && type !== 'care') return;
    var existing = document.getElementById('ix-station-fx');
    if (existing) existing.remove();

    var fx = document.createElement('div');
    fx.id = 'ix-station-fx';
    fx.className = 'ix-station-fx ix-fx-' + type;
    fx.setAttribute('aria-hidden', 'true');
    if (type === 'email') {
      fx.innerHTML = '<span class="ix-fx-icon">&#9993;</span><span class="ix-fx-label">Sending&hellip;</span>';
    } else {
      fx.innerHTML = '<span class="ix-fx-icon">&#129520;</span><span class="ix-fx-label">Toolbox ready</span>';
    }
    document.body.appendChild(fx);
    requestAnimationFrame(function () { fx.classList.add('is-active'); });
    if (typeof window.__sceneTriggerStationFx === 'function') {
      window.__sceneTriggerStationFx(type);
    }
    setTimeout(function () {
      fx.classList.remove('is-active');
      setTimeout(function () { if (fx.parentNode) fx.remove(); }, 220);
    }, 750);
  };

  /* ── 2. Match desk lighting to Nepal Time (NPT, UTC+5:45) ── */
  function initNepalTimeDesk() {
    function applyNptPhase() {
      var now = new Date();
      var utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
      var npt = new Date(utcMs + 345 * 60000); // +5h 45m
      var h = npt.getHours() + npt.getMinutes() / 60;
      var phase = 'day';
      if (h >= 5.5 && h < 9.5) phase = 'morning';
      else if (h >= 9.5 && h < 17.5) phase = 'day';
      else if (h >= 17.5 && h < 20.5) phase = 'evening';
      else phase = 'night';

      document.body.setAttribute('data-npt-phase', phase);
      var isLampOn = phase === 'evening' || phase === 'night';
      document.body.classList.toggle('npt-lamp-on', isLampOn);

      var lamp = document.getElementById('npt-desk-lamp');
      if (!lamp) {
        lamp = document.createElement('div');
        lamp.id = 'npt-desk-lamp';
        lamp.className = 'npt-desk-lamp';
        lamp.setAttribute('aria-hidden', 'true');
        document.body.appendChild(lamp);
      }
      lamp.classList.toggle('is-on', isLampOn);
      if (typeof window.__setScenePhase === 'function') {
        window.__setScenePhase(phase);
      }
    }
    applyNptPhase();
    setInterval(applyNptPhase, 60000);
  }

  /* ── 3. Local Lalitpur touches (Patan silhouette, prayer flags, Dashain/Tihar) ── */
  function initLocalTouches() {
    var wrap = document.getElementById('scene-wrap');
    if (!wrap || document.getElementById('lalitpur-touch')) return;

    var now = new Date();
    var utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    var npt = new Date(utcMs + 345 * 60000);
    var month = npt.getMonth() + 1; // 1-12
    var isFestival = month === 10 || month === 11; // Dashain / Tihar season

    var el = document.createElement('div');
    el.id = 'lalitpur-touch';
    el.className = 'lalitpur-touch' + (isFestival ? ' is-festival' : '');
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML =
      '<svg class="prayer-flags-svg" viewBox="0 0 220 44" width="220" height="44" fill="none">' +
        '<path d="M4 6 Q110 34 216 6" stroke="rgba(36,50,61,0.22)" stroke-width="1.4" stroke-linecap="round"/>' +
        '<polygon points="24,12 40,15 30,29" fill="#2563eb" opacity="0.72"/>' +
        '<polygon points="56,18 72,20 63,34" fill="#f8fafc" stroke="rgba(36,50,61,0.18)" stroke-width="0.8"/>' +
        '<polygon points="90,22 106,23 98,37" fill="#dc2626" opacity="0.72"/>' +
        '<polygon points="124,22 140,21 132,35" fill="#16a34a" opacity="0.72"/>' +
        '<polygon points="158,18 174,16 167,30" fill="#eab308" opacity="0.75"/>' +
        '<polygon points="188,12 204,9 197,23" fill="#2563eb" opacity="0.72"/>' +
      '</svg>' +
      '<svg class="patan-silhouette" viewBox="0 0 120 72" width="180" height="108" fill="currentColor">' +
        '<path d="M10 68h100v4H10zM24 60h72v8H24zM32 48h56v12H32zM40 35h40v13H40zM48 23h24v12H48zM54 13h12v10H54zM58 4h4v9h-4zM56 2h8v2h-8z"/>' +
      '</svg>' +
      (isFestival ? '<span class="festival-badge" title="Dashain &amp; Tihar greetings from Lalitpur">&#129684; Shubha Dashain &amp; Tihar</span>' : '');
    wrap.appendChild(el);
  }

  /* ── 4. Reward 6/6 explored: Thank-you note + CV download + Contact ── */
  function initExploredReward() {
    var pill = document.getElementById('explored-pill');
    if (!pill) return;
    var shown = false;

    function checkSix() {
      if (shown) return;
      if ((pill.textContent || '').trim().indexOf('6/6') === 0) {
        shown = true;
        var card = document.createElement('div');
        card.id = 'reward-6-6';
        card.className = 'reward-6-6';
        card.setAttribute('role', 'status');
        card.innerHTML =
          '<button type="button" class="reward-close" aria-label="Dismiss">&times;</button>' +
          '<p class="reward-kicker">6/6 Stations Explored</p>' +
          '<p class="reward-msg">Thanks for exploring my desk! Grab my CV or send a quick message.</p>' +
          '<div class="reward-actions">' +
            '<a class="btn-primary" href="assets/Sanskar-Man-Pradhan-CV.pdf" target="_blank" rel="noopener noreferrer">Download CV</a>' +
            '<button type="button" class="btn-secondary" id="reward-contact-btn">Contact me</button>' +
          '</div>';
        document.body.appendChild(card);
        requestAnimationFrame(function () { card.classList.add('is-show'); });
        card.querySelector('.reward-close').addEventListener('click', function () {
          card.classList.remove('is-show');
          setTimeout(function () { if (card.parentNode) card.remove(); }, 260);
        });
        card.querySelector('#reward-contact-btn').addEventListener('click', function () {
          card.classList.remove('is-show');
          var topContact = document.getElementById('btn-top-contact');
          if (topContact) topContact.click();
        });
      }
    }

    new MutationObserver(checkSix).observe(pill, { childList: true, characterData: true, subtree: true });
    checkSix();
  }
})();
