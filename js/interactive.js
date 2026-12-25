/* Interactive desk widgets: Bell greeting, Email preview, Toolbox fixer, Projects before/after sliders, Phone chat flow */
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
        '<span class="ix-badge">Example</span>' +
      '</div>' +
      '<label class="ix-label" for="ix-biz-input">Your business or hotel name</label>' +
      '<input id="ix-biz-input" class="field-input ix-input" type="text" placeholder="e.g. Himalaya Lodge" autocomplete="off" />' +
      '<div class="ix-email-list" id="ix-email-list">' +
        '<div class="ix-email-row"><span class="ix-email-tag">General</span><code class="ix-addr" data-prefix="info">info@theirhotel.com</code></div>' +
        '<div class="ix-email-row"><span class="ix-email-tag">Bookings</span><code class="ix-addr" data-prefix="bookings">bookings@theirhotel.com</code></div>' +
        '<div class="ix-email-row"><span class="ix-email-tag">Support</span><code class="ix-addr" data-prefix="support">support@theirhotel.com</code></div>' +
      '</div>' +
      '<p class="ix-note">Example preview only — I set up real accounts on your domain in Outlook or webmail.</p>';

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

  /* ── 4. Projects: Fanned Cards with Before / After Sliders ── */
  function buildBeforeAfterDeck() {
    var box = document.createElement('section');
    box.className = 'ix-card ix-deck';
    var slides = [
      {
        title: 'Hotel Homepage Refresh',
        beforeLabel: 'Before',
        afterLabel: 'After',
        beforeHTML: '<div class="ba-mock ba-bad"><div class="ba-bad-nav">home | ROOMS | ??? | click</div><div class="ba-bad-hero">WELCOME TO HOTEL<br><small>best price call now!!!</small></div><div class="ba-bad-btn">Broken Link</div></div>',
        afterHTML: '<div class="ba-mock ba-good"><div class="ba-good-nav"><b>Vista Stay</b><span>Rooms &middot; Book</span></div><div class="ba-good-hero">Calm stays in Lalitpur<br><small>Direct booking &middot; Fast mobile load</small></div><div class="ba-good-btn">Book Direct &rarr;</div></div>'
      },
      {
        title: 'Mobile Layout Fix',
        beforeLabel: 'Before',
        afterLabel: 'After',
        beforeHTML: '<div class="ba-mock ba-bad ba-mob"><div class="ba-bad-hero">TEXTCUTOFFONSMALLSCREENS</div><div class="ba-bad-box">Image missing</div></div>',
        afterHTML: '<div class="ba-mock ba-good ba-mob"><div class="ba-good-hero">Crisp mobile cards<br><small>Readable on every phone</small></div><div class="ba-good-box">Photo &amp; CTA aligned &#10003;</div></div>'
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

  /* ── 5. Phone: Chat-Style Contact Flow ── */
  function buildChatContact() {
    var box = document.createElement('section');
    box.className = 'ix-card ix-chat';
    box.innerHTML =
      '<div class="ix-head">' +
        '<span class="ix-title">Quick chat</span>' +
        '<span class="ix-badge">Direct reply</span>' +
      '</div>' +
      '<div class="ix-chat-thread" id="ix-chat-thread">' +
        '<div class="ix-bubble ix-bubble-bot">Namaste! What do you need help with?</div>' +
      '</div>' +
      '<div class="ix-chips" id="ix-chips">' +
        '<button type="button" class="ix-chip" data-topic="Website launch & DNS">Website launch</button>' +
        '<button type="button" class="ix-chip" data-topic="Business email setup">Business email</button>' +
        '<button type="button" class="ix-chip" data-topic="Website fix or update">Fix / update site</button>' +
        '<button type="button" class="ix-chip" data-topic="Hotel website support">Hotel website</button>' +
      '</div>' +
      '<div class="ix-chat-send" id="ix-chat-send" hidden>' +
        '<input type="text" class="field-input ix-input" id="ix-chat-note" placeholder="Add a short detail (optional)..." />' +
        '<div class="ix-chat-actions">' +
          '<a class="btn-primary ix-btn-sm" id="ix-send-email" href="mailto:' + EMAIL_TO + '">Send via Email</a>' +
          '<a class="btn-secondary ix-btn-sm" id="ix-send-wa" href="https://wa.me/" target="_blank" rel="noopener noreferrer">Send via WhatsApp</a>' +
        '</div>' +
      '</div>';

    var thread = box.querySelector('#ix-chat-thread');
    var sendWrap = box.querySelector('#ix-chat-send');
    var noteInput = box.querySelector('#ix-chat-note');
    var emailLink = box.querySelector('#ix-send-email');
    var waLink = box.querySelector('#ix-send-wa');
    var selectedTopic = '';

    function updateLinks() {
      var extra = noteInput.value.trim();
      var body = 'Hi Sanskar,\n\nI need help with: ' + selectedTopic + (extra ? '\nDetails: ' + extra : '') + '\n\nThanks!';
      emailLink.href = 'mailto:' + EMAIL_TO + '?subject=' + encodeURIComponent(selectedTopic) + '&body=' + encodeURIComponent(body);
      var waBase = WHATSAPP_NUMBER ? 'https://wa.me/' + WHATSAPP_NUMBER : 'https://wa.me/';
      waLink.href = waBase + '?text=' + encodeURIComponent(body);
    }

    box.querySelectorAll('.ix-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        selectedTopic = chip.getAttribute('data-topic');
        box.querySelectorAll('.ix-chip').forEach(function (c) { c.classList.remove('is-selected'); });
        chip.classList.add('is-selected');

        var oldUser = thread.querySelector('.ix-bubble-user');
        if (oldUser) oldUser.remove();
        var oldReply = thread.querySelector('.ix-bubble-reply');
        if (oldReply) oldReply.remove();

        var userMsg = document.createElement('div');
        userMsg.className = 'ix-bubble ix-bubble-user';
        userMsg.textContent = selectedTopic;
        thread.appendChild(userMsg);

        var botMsg = document.createElement('div');
        botMsg.className = 'ix-bubble ix-bubble-bot ix-bubble-reply';
        botMsg.textContent = 'Great! Share a quick detail below and send it on WhatsApp or email.';
        thread.appendChild(botMsg);

        sendWrap.hidden = false;
        updateLinks();
      });
    });

    noteInput.addEventListener('input', updateLinks);
    return box;
  }

  /* ── Mount widgets when matching station panel opens ── */
  function injectForTitle(title) {
    var body = document.getElementById('panel-body');
    if (!body) return;
    var existing = body.querySelector('.ix-card');
    if (existing) existing.remove();

    var t = (title || '').trim();
    var widget = null;
    if (t === 'Email Setup') widget = buildEmailPreview();
    else if (t === 'Content & Care') widget = buildSiteFixer();
    else if (t === 'Projects') widget = buildBeforeAfterDeck();
    else if (t === 'Contact') widget = buildChatContact();

    if (widget) {
      body.insertBefore(widget, body.firstChild);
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
  });
})();
