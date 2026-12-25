import {
  PROFILE,
  STATIONS,
  PROJECTS,
  FACTSHEET_PIPELINE,
  PRELAUNCH_CHECKLIST,
  EXPERIENCE,
  SKILLS,
  RESUME_HIGHLIGHTS,
} from './data.js?v=20261224g';
import { SoundEngine } from './sound.js?v=20261224g';
import { HubScene } from './scene.js?v=20261224g';

const sound = new SoundEngine();

const $ = (sel) => document.querySelector(sel);

const trackEvent = (name, params = {}) => {
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, params);
  }
};

// Track outbound/contact/conversion clicks (covers HUD footer, drawer links, and project links).
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a) return;
  const href = a.getAttribute('href') || '';

  if (href.startsWith('mailto:')) {
    trackEvent('generate_lead', {
      event_category: 'contact',
      event_label: a.dataset.trackLabel || 'mailto_click',
      method: 'mailto',
      value: 1,
      link_url: href,
    });
    return;
  }

  if (a.classList.contains('js-track-cv') || href.endsWith('.pdf')) {
    trackEvent('file_download', {
      event_category: 'engagement',
      event_label: a.dataset.trackLabel || 'cv_download',
      file_name: href.split('/').pop() || 'download',
      link_url: href,
    });
    return;
  }

  if (a.target === '_blank' && /^https?:/i.test(href)) {
    try {
      const host = new URL(href, window.location.href).hostname;
      if (host === window.location.hostname) return;
    } catch {
      // ignore URL parse errors
    }
    trackEvent('click', {
      event_category: 'outbound',
      event_label: a.dataset.trackLabel || href,
      link_url: href,
      link_text: (a.textContent || '').trim().slice(0, 80),
      outbound: true,
    });
  }
});
const bootOverlay = $('#boot-overlay');
const bootBarFill = $('#boot-bar-fill');
const bootMeta = $('#boot-meta');
const canvas = $('#hub-canvas');
const labelsLayer = $('#labels-layer');
const fallback = $('#webgl-fallback');
const fallbackGrid = $('#fallback-grid');
const fpsValue = $('#fps-value');
const missionsCount = $('#missions-count');
const hudHint = $('#hud-hint');
const mobileNav = $('#mobile-nav');
const toast = $('#toast');
const toastKicker = $('#toast-kicker');
const toastTitle = $('#toast-title');
const drawer = $('#drawer');
const drawerBackdrop = $('#drawer-backdrop');
const drawerKicker = $('#drawer-kicker');
const drawerTitle = $('#drawer-title');
const drawerBody = $('#drawer-body');
const drawerClock = $('#drawer-foot-clock');
const hudClockText = $('#hud-clock-text');
const cmdBackdrop = $('#cmd-backdrop');
const cmdModal = $('#cmd-modal');
const cmdInput = $('#cmd-input');
const cmdList = $('#cmd-list');
const cmdOutput = $('#cmd-output');
const toggleQuality = $('#toggle-quality');
const toggleSound = $('#toggle-sound');
const btnSoundIcon = $('#btn-sound-icon');
const toggleTheme = $('#toggle-theme');
const themeLabel = $('#theme-label');
const metaThemeColor = $('#meta-theme-color');
const cursorRing = $('#cursor-ring');
const yearEl = $('#year');

if (yearEl) yearEl.textContent = String(new Date().getFullYear());

let scene = null;
let activeId = null;
const visited = new Set();
const activeSkills = new Set(SKILLS.map((s) => s.id));
const checkedLaunch = new Set(['domain', 'ssl']);
let toastTimer = null;
let pipelineStep = 0;
let cmdOpen = false;
let cmdIndex = 0;
let cmdFiltered = [];

// =========================================================
//  BOOT INTRO (auto-completes cleanly, no skip button needed)
// =========================================================
let bootDone = false;
const finishBoot = () => {
  if (bootDone) return;
  bootDone = true;
  if (bootBarFill) bootBarFill.style.width = '100%';
  if (bootMeta) bootMeta.textContent = 'SYSTEM ONLINE · 100%';
  setTimeout(() => {
    bootOverlay?.classList.add('is-done');
  }, 180);
};

(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    finishBoot();
    return;
  }
  const steps = [
    [28, 'MOUNTING CIRCUIT NODES'],
    [62, 'CALIBRATING ISOMETRIC RIG'],
    [88, 'LINKING STATION DOSSIERS'],
    [100, 'SYSTEM ONLINE'],
  ];
  let idx = 0;
  const tick = () => {
    if (bootDone) return;
    if (idx >= steps.length) {
      finishBoot();
      return;
    }
    const [pct, msg] = steps[idx++];
    if (bootBarFill) bootBarFill.style.width = `${pct}%`;
    if (bootMeta) bootMeta.textContent = `${msg} · ${pct}%`;
    setTimeout(tick, idx === steps.length ? 180 : 230);
  };
  setTimeout(tick, 90);
  setTimeout(finishBoot, 1600);
})();

// =========================================================
//  LIVE LALITPUR CLOCK (UTC+5:45)
// =========================================================
const updateClock = () => {
  try {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kathmandu',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
    if (drawerClock) drawerClock.textContent = `LALITPUR · ${fmt} NPT`;
    if (hudClockText) hudClockText.textContent = `NPT ${fmt}`;
  } catch {
    if (drawerClock) drawerClock.textContent = 'LALITPUR · UTC+5:45';
    if (hudClockText) hudClockText.textContent = 'UTC+5:45';
  }
};
updateClock();
setInterval(updateClock, 20000);

// =========================================================
//  TOAST / MISSIONS TRACKER
// =========================================================
const showToast = (kicker, title) => {
  if (!toast) return;
  clearTimeout(toastTimer);
  toastKicker.textContent = kicker;
  toastTitle.textContent = title;
  toast.classList.add('is-show');
  toastTimer = setTimeout(() => toast.classList.remove('is-show'), 2800);
};

const recordVisit = (station) => {
  if (visited.has(station.id)) return;
  visited.add(station.id);
  scene?.markVisited(station.id);
  if (missionsCount) missionsCount.textContent = `${visited.size}/${STATIONS.length}`;
  if (visited.size === STATIONS.length) {
    sound.achievement();
    showToast('ALL NODES EXPLORED', `${STATIONS.length}/${STATIONS.length} · FULL CIRCUIT COMPLETE`);
  } else {
    showToast('NODE UNLOCKED', `${visited.size}/${STATIONS.length} · ${station.label}`);
  }
};

// =========================================================
//  STATION DOSSIER RENDERERS
// =========================================================
const escapeHtml = (str) =>
  String(str).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[ch]));

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(PROFILE.email);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = PROFILE.email;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch { /* ignore */ }
    ta.remove();
  }
  trackEvent('copy_email', {
    event_category: 'contact',
    event_label: PROFILE.email,
    page_location: window.location.href,
  });
  sound.copy();
  showToast('COPIED TO CLIPBOARD', PROFILE.email);
};

const renderProjectPreview = (kind) => {
  if (kind === 'circuit') {
    return `
      <div class="d-preview d-preview--circuit" aria-hidden="true">
        <span class="pv-ring"></span>
        <span class="pv-core"></span>
        <span class="pv-label">3D · WEBGL HUB</span>
      </div>`;
  }
  if (kind === 'shoe') {
    return `
      <div class="d-preview d-preview--shoe" aria-hidden="true">
        <span class="pv-pill">STOREFRONT · LIVE</span>
        <span class="pv-mono">MEGAFOOT</span>
      </div>`;
  }
  if (kind === 'medical') {
    return `
      <div class="d-preview d-preview--medical" aria-hidden="true">
        <div class="pv-bars">
          <i style="height:40%"></i><i style="height:68%"></i><i style="height:52%"></i>
          <i class="hi" style="height:90%"></i><i style="height:60%"></i><i class="hi" style="height:82%"></i>
        </div>
        <span class="pv-pill">INVENTORY · PHP</span>
      </div>`;
  }
  return `
    <div class="d-preview d-preview--daura" aria-hidden="true">
      <span class="pv-serif">D &amp; C</span>
      <span class="pv-label">NEPALI MENSWEAR</span>
    </div>`;
};

const renderDomains = () => {
  const stage = FACTSHEET_PIPELINE[pipelineStep];
  const pct = Math.round((checkedLaunch.size / PRELAUNCH_CHECKLIST.length) * 100);
  return `
    <p class="d-lead">I help websites get online and stay accessible by assisting with website launches, DNS configuration, business email setup, backups, and technical troubleshooting.</p>
    <p class="d-text">When a website is ready to go live, I assist with the technical steps required to connect its domain, including configuring the necessary DNS records and checking that everything is working correctly.</p>
    <p class="d-text">I also help configure Microsoft Outlook and webmail accounts, troubleshoot email-related problems, and resolve common issues with sending, receiving, and accessing emails.</p>
    <p class="d-text">For existing websites, I provide basic troubleshooting and fixes, create website backups when needed, and assist with technical issues. When problems are related to hosting or server infrastructure, I coordinate with the hosting provider&#39;s support team to help find a resolution. I also use AI tools when useful to research problems and support troubleshooting.</p>

    <div>
      <p class="d-section-label">INTERACTIVE · SUPPORT SERVICES</p>
      <div class="pipeline">
        <div class="pipeline-tabs" role="tablist">
          ${FACTSHEET_PIPELINE.map((s, idx) => `
            <button type="button" class="pipeline-tab ${idx === pipelineStep ? 'is-active' : ''}" data-pipe="${idx}" role="tab" aria-selected="${idx === pipelineStep}">
              ${escapeHtml(s.tab)}
            </button>
          `).join('')}
        </div>
        <div class="pipeline-view">
          <p class="pipeline-view-title">${escapeHtml(stage.title)}</p>
          <ul class="pipeline-items">
            ${stage.rows.map(([k, v]) => `<li><span>${escapeHtml(k)}</span><strong>${escapeHtml(v)}</strong></li>`).join('')}
          </ul>
        </div>
      </div>
    </div>

    <div>
      <div class="checklist-head">
        <p class="d-section-label" style="margin-bottom:0;">INTERACTIVE · PRE-LAUNCH CHECKLIST</p>
        <div class="skill-actions">
          <button type="button" class="mini-btn" id="launch-check-all">${checkedLaunch.size === PRELAUNCH_CHECKLIST.length ? 'Uncheck all' : 'Check all'}</button>
        </div>
      </div>
      <div class="checklist-box">
        <div class="checklist-progress-row">
          <span id="launch-pct-label">${checkedLaunch.size} / ${PRELAUNCH_CHECKLIST.length} READY (${pct}%)</span>
          <div class="checklist-track"><span class="checklist-fill" id="launch-fill" style="width:${pct}%"></span></div>
        </div>
        <div class="checklist-items">
          ${PRELAUNCH_CHECKLIST.map((item) => {
            const on = checkedLaunch.has(item.id);
            return `
              <button type="button" class="check-row ${on ? 'is-on' : ''}" data-launch="${item.id}" aria-pressed="${on}">
                <span class="check-mark" aria-hidden="true">${on ? '✓' : ''}</span>
                <span>${escapeHtml(item.label)}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    </div>

    <div class="meta-grid">
      <div class="meta-tile"><span class="meta-k">Launch &amp; Email</span><span class="meta-v">Domain connection, DNS &amp; Outlook / webmail</span></div>
      <div class="meta-tile"><span class="meta-k">Technical Support</span><span class="meta-v">Backups, fixes &amp; hosting support coordination</span></div>
    </div>
  `;
};

const renderWorks = () => `
  <p class="d-text">A focused selection of interactive websites, storefronts, and management systems.</p>
  <div class="d-card-list">
    ${PROJECTS.map((p) => `
      <article class="d-card">
        ${renderProjectPreview(p.preview)}
        <div class="d-card-top">
          <span class="d-card-index">PROJECT ${p.index}</span>
          <span class="d-card-year">${p.year}</span>
        </div>
        <h3 class="d-card-title">${escapeHtml(p.title)}</h3>
        <p class="d-card-desc">${escapeHtml(p.desc)}</p>
        <div class="d-card-foot">
          <div class="d-tags">${p.tags.map((t) => `<span class="d-tag">${escapeHtml(t)}</span>`).join('')}</div>
          <div style="display:flex;gap:14px;">
            ${p.links.map((l) => `<a class="d-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} &nearr;</a>`).join('')}
          </div>
        </div>
      </article>
    `).join('')}
  </div>
`;

const renderExperience = () => `
  <p class="d-text">Where technical website administration meets structured content and ongoing study.</p>
  <div class="d-card-list">
    ${EXPERIENCE.map((e) => `
      <article class="d-card">
        <div class="d-card-top">
          <span class="d-card-index">${e.index} · ${escapeHtml(e.period)}</span>
        </div>
        <h3 class="d-card-title">${escapeHtml(e.title)}</h3>
        <p class="d-section-label" style="margin-bottom:8px;color:var(--text-muted);">${escapeHtml(e.role)}</p>
        <p class="d-card-desc">${escapeHtml(e.desc)}</p>
        <div class="d-tags">${e.tags.map((t) => `<span class="d-tag">${escapeHtml(t)}</span>`).join('')}</div>
      </article>
    `).join('')}
  </div>
`;

const renderSkills = () => `
  <p class="d-text">Click any node to toggle it in your stack preview, or reset the full loadout below.</p>
  <div class="skill-hud">
    <span>ACTIVE: <strong id="skills-active-count">${activeSkills.size}</strong> / ${SKILLS.length}</span>
    <div class="skill-actions">
      <button type="button" class="mini-btn" id="skills-load-all">Load all</button>
      <button type="button" class="mini-btn" id="skills-clear">Clear</button>
    </div>
  </div>
  <div class="skill-grid">
    ${SKILLS.map((s) => {
      const on = activeSkills.has(s.id);
      return `
        <button type="button" class="skill-node ${on ? 'is-on' : ''}" data-skill="${s.id}">
          <div class="skill-node-top">
            <span class="skill-node-name">${escapeHtml(s.name)}</span>
            <span class="skill-node-cat">${escapeHtml(s.cat)}</span>
          </div>
          <div class="skill-bar"><span class="skill-bar-fill" style="width:${on ? s.level : 0}%"></span></div>
        </button>
      `;
    }).join('')}
  </div>
`;

const renderResume = () => `
  <p class="d-lead">Website Support &amp; Content Management — assisting with website launches, DNS and business email setup, content updates, backups, and technical troubleshooting.</p>
  <div class="meta-grid">
    ${RESUME_HIGHLIGHTS.map(([k, v]) => `
      <div class="meta-tile">
        <span class="meta-k">${escapeHtml(k)}</span>
        <span class="meta-v">${escapeHtml(v)}</span>
      </div>
    `).join('')}
  </div>
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px;">
    <a class="btn-cyber js-track-cv" href="${PROFILE.cvUrl}" target="_blank" rel="noopener noreferrer" data-track-label="cv_download">Download CV (PDF) &nearr;</a>
    <a class="btn-ghost-cyber js-track-outbound" href="${PROFILE.linkedin}" target="_blank" rel="noopener noreferrer" data-track-label="linkedin_resume">View LinkedIn</a>
  </div>
`;

const renderAbout = () => `
  <div class="about-hero-row">
    <img class="about-avatar" src="${PROFILE.avatarUrl}" alt="Portrait of ${escapeHtml(PROFILE.name)}" width="640" height="800" />
    <div>
      <p class="d-section-label">${escapeHtml(PROFILE.role)}</p>
      <h3 class="d-card-title" style="font-size:1.25rem;margin-bottom:6px;">${escapeHtml(PROFILE.name)}</h3>
      <p class="d-text">${escapeHtml(PROFILE.location)} &middot; ${escapeHtml(PROFILE.coords)}</p>
    </div>
  </div>
  <p class="d-lead">${escapeHtml(PROFILE.bioLead)}</p>
  ${PROFILE.bioParagraphs.map((p) => `<p class="d-text">${escapeHtml(p)}</p>`).join('')}
  <div style="display:flex;gap:10px;flex-wrap:wrap;">
    <a class="btn-ghost-cyber js-track-outbound" href="${PROFILE.github}" target="_blank" rel="noopener noreferrer" data-track-label="github_about">GitHub</a>
    <a class="btn-ghost-cyber js-track-outbound" href="${PROFILE.linkedin}" target="_blank" rel="noopener noreferrer" data-track-label="linkedin_about">LinkedIn</a>
    <a class="btn-ghost-cyber js-track-outbound" href="${PROFILE.instagram}" target="_blank" rel="noopener noreferrer" data-track-label="instagram_about">Instagram</a>
  </div>
`;

const renderContact = () => `
  <p class="d-text">Need help with a website launch, DNS or business email setup, content updates, or a static web project? Send a direct message below.</p>
  <div class="meta-grid">
    <div class="meta-tile">
      <span class="meta-k">Direct Email</span>
      <a class="meta-v js-track-email" href="mailto:${PROFILE.email}" data-track-label="contact_email" style="font-size:0.78rem;word-break:break-all;display:block;margin-bottom:8px;">${escapeHtml(PROFILE.email)}</a>
      <button type="button" class="mini-btn" id="drawer-copy-email">Copy email</button>
    </div>
    <div class="meta-tile">
      <span class="meta-k">Location</span>
      <span class="meta-v" style="font-size:0.86rem;">${escapeHtml(PROFILE.location)}</span>
    </div>
  </div>
  <form class="c-form" id="contact-form" action="${PROFILE.formspree}" method="POST">
    <input type="hidden" name="_subject" value="New inquiry from interactive portfolio" />
    <input type="text" name="_gotcha" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true" />
    <div class="c-row">
      <label class="c-field">
        <span class="c-label">Name</span>
        <input class="c-input" name="name" type="text" placeholder="Your name" required />
      </label>
      <label class="c-field">
        <span class="c-label">Email</span>
        <input class="c-input" name="email" type="email" placeholder="you@example.com" required />
      </label>
    </div>
    <label class="c-field">
      <span class="c-label">Subject</span>
      <input class="c-input" name="subject" type="text" placeholder="Website support / launch / content" />
    </label>
    <label class="c-field">
      <span class="c-label">Message</span>
      <textarea class="c-input c-textarea" name="message" placeholder="Tell me what you're working on..." required></textarea>
    </label>
    <button type="submit" class="btn-cyber">Transmit message &rarr;</button>
    <p class="c-status" id="c-status" role="status" aria-live="polite"></p>
  </form>
`;

const RENDERERS = {
  domains: renderDomains,
  works: renderWorks,
  contact: renderContact,
  experience: renderExperience,
  skills: renderSkills,
  resume: renderResume,
  about: renderAbout,
};

const bindDrawerInteractions = (id) => {
  if (id === 'domains') {
    drawerBody.querySelectorAll('[data-pipe]').forEach((btn) => {
      btn.addEventListener('click', () => {
        pipelineStep = Number(btn.dataset.pipe);
        sound.click();
        drawerBody.innerHTML = renderDomains();
        bindDrawerInteractions('domains');
      });
    });

    const refreshChecklist = () => {
      const allChecked = checkedLaunch.size === PRELAUNCH_CHECKLIST.length;
      const pct = Math.round((checkedLaunch.size / PRELAUNCH_CHECKLIST.length) * 100);
      const label = $('#launch-pct-label');
      const fill = $('#launch-fill');
      const toggleBtn = $('#launch-check-all');
      if (label) label.textContent = `${checkedLaunch.size} / ${PRELAUNCH_CHECKLIST.length} READY (${pct}%)`;
      if (fill) fill.style.width = `${pct}%`;
      if (toggleBtn) toggleBtn.textContent = allChecked ? 'Uncheck all' : 'Check all';
      if (allChecked) {
        sound.achievement();
        showToast('CHECKLIST COMPLETE', 'READY TO GO LIVE · 6/6');
      }
    };

    drawerBody.querySelectorAll('[data-launch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lid = btn.dataset.launch;
        if (checkedLaunch.has(lid)) checkedLaunch.delete(lid);
        else checkedLaunch.add(lid);
        const on = checkedLaunch.has(lid);
        btn.classList.toggle('is-on', on);
        btn.setAttribute('aria-pressed', String(on));
        const mark = btn.querySelector('.check-mark');
        if (mark) mark.textContent = on ? '✓' : '';
        sound.toggle();
        refreshChecklist();
      });
    });
    $('#launch-check-all')?.addEventListener('click', () => {
      const allChecked = checkedLaunch.size === PRELAUNCH_CHECKLIST.length;
      if (allChecked) {
        checkedLaunch.clear();
        sound.toggle();
      } else {
        PRELAUNCH_CHECKLIST.forEach((item) => checkedLaunch.add(item.id));
        sound.achievement();
        showToast('CHECKLIST COMPLETE', 'READY TO GO LIVE · 6/6');
      }
      drawerBody.innerHTML = renderDomains();
      bindDrawerInteractions('domains');
    });
  }

  if (id === 'skills') {
    const syncCount = () => {
      const el = $('#skills-active-count');
      if (el) el.textContent = String(activeSkills.size);
    };
    drawerBody.querySelectorAll('[data-skill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sid = btn.dataset.skill;
        const skill = SKILLS.find((s) => s.id === sid);
        if (!skill) return;
        if (activeSkills.has(sid)) activeSkills.delete(sid);
        else activeSkills.add(sid);
        const on = activeSkills.has(sid);
        btn.classList.toggle('is-on', on);
        const fill = btn.querySelector('.skill-bar-fill');
        if (fill) fill.style.width = `${on ? skill.level : 0}%`;
        syncCount();
        sound.toggle();
      });
    });
    $('#skills-load-all')?.addEventListener('click', () => {
      SKILLS.forEach((s) => activeSkills.add(s.id));
      sound.click();
      drawerBody.innerHTML = renderSkills();
      bindDrawerInteractions('skills');
    });
    $('#skills-clear')?.addEventListener('click', () => {
      activeSkills.clear();
      sound.toggle();
      drawerBody.innerHTML = renderSkills();
      bindDrawerInteractions('skills');
    });
  }

  if (id === 'contact') {
    $('#drawer-copy-email')?.addEventListener('click', copyEmail);
    const form = $('#contact-form');
    const status = $('#c-status');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!status) return;
      const trap = form.querySelector('input[name="_gotcha"]');
      if (trap && trap.value) {
        status.className = 'c-status ok';
        status.textContent = '✓ Message received. Thank you.';
        form.reset();
        return;
      }
      const btn = form.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;
      status.className = 'c-status';
      status.textContent = 'Transmitting...';

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
        .then(async (res) => {
          if (res.ok) {
            trackEvent('generate_lead', {
              event_category: 'contact',
              event_label: 'contact_form',
              method: 'formspree',
              value: 1,
            });
            sound.achievement();
            status.className = 'c-status ok';
            status.textContent = '✓ Transmission sent! I will reply soon.';
            form.reset();
            return;
          }
          let detail = 'Could not send — please email directly.';
          try {
            const data = await res.json();
            if (data?.error === 'Form not found') {
              detail = 'Form endpoint unavailable (404). Please email directly.';
            } else if (Array.isArray(data?.errors) && data.errors.length) {
              detail = data.errors.map((err) => err.message).join(', ');
            }
          } catch { /* ignore JSON parse failure */ }
          status.className = 'c-status err';
          status.textContent = `✗ ${detail}`;
          trackEvent('contact_form_error', {
            event_category: 'contact',
            event_label: detail,
          });
        })
        .catch(() => {
          status.className = 'c-status err';
          status.textContent = '✗ Network error — please try again.';
          trackEvent('contact_form_error', {
            event_category: 'contact',
            event_label: 'network_error',
          });
        })
        .finally(() => {
          if (btn) btn.disabled = false;
        });
    });
  }
};

// =========================================================
//  OPEN / CLOSE / CYCLE STATIONS
// =========================================================
const syncMobileNav = () => {
  mobileNav?.querySelectorAll('.mobile-nav-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.station === activeId);
  });
};

const openStation = (id) => {
  const station = STATIONS.find((s) => s.id === id);
  if (!station) return;
  activeId = id;
  hudHint?.classList.add('is-hidden');
  sound.open(id);

  drawerKicker.textContent = station.kicker;
  drawerTitle.textContent = station.label;
  drawerBody.innerHTML = RENDERERS[id]();
  bindDrawerInteractions(id);

  drawer.hidden = false;
  drawerBackdrop.hidden = false;
  requestAnimationFrame(() => {
    drawer.classList.add('is-open');
    drawerBackdrop.classList.add('is-open');
  });

  scene?.focusStation(id);
  recordVisit(station);
  syncMobileNav();
};

const closeDrawer = () => {
  if (!activeId) return;
  activeId = null;
  sound.close();
  drawer.classList.remove('is-open');
  drawerBackdrop.classList.remove('is-open');
  setTimeout(() => {
    if (!activeId) {
      drawer.hidden = true;
      drawerBackdrop.hidden = true;
    }
  }, 320);
  scene?.resetView();
  syncMobileNav();
};

const cycleStation = (dir) => {
  if (!activeId) return openStation(STATIONS[0].id);
  const idx = STATIONS.findIndex((s) => s.id === activeId);
  const next = STATIONS[(idx + dir + STATIONS.length) % STATIONS.length];
  openStation(next.id);
};

// Build mobile quick-nav & fallback grid
STATIONS.forEach((s) => {
  if (mobileNav) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'mobile-nav-btn';
    b.dataset.station = s.id;
    b.textContent = `${s.key} · ${s.label}`;
    b.addEventListener('click', () => openStation(s.id));
    mobileNav.appendChild(b);
  }
  if (fallbackGrid) {
    const fb = document.createElement('button');
    fb.type = 'button';
    fb.className = 'fallback-btn';
    fb.textContent = `${s.key} · ${s.label}`;
    fb.addEventListener('click', () => openStation(s.id));
    fallbackGrid.appendChild(fb);
  }
});

// =========================================================
//  HUD CONTROLS
// =========================================================
const syncSoundUI = () => {
  toggleSound?.classList.toggle('is-on', sound.enabled);
  toggleSound?.setAttribute('aria-pressed', String(sound.enabled));
  btnSoundIcon?.classList.toggle('is-on', sound.enabled);
  btnSoundIcon?.setAttribute('aria-pressed', String(sound.enabled));
};

const toggleAudio = () => {
  sound.setEnabled(!sound.enabled);
  syncSoundUI();
};

toggleSound?.addEventListener('click', toggleAudio);
btnSoundIcon?.addEventListener('click', toggleAudio);

toggleQuality?.addEventListener('click', () => {
  const next = !toggleQuality.classList.contains('is-on');
  toggleQuality.classList.toggle('is-on', next);
  toggleQuality.setAttribute('aria-pressed', String(next));
  scene?.setHighQuality(next);
  sound.toggle();
});

const applyTheme = (theme) => {
  const light = theme === 'light';
  document.documentElement.setAttribute('data-theme', light ? 'light' : 'dark');
  toggleTheme?.classList.toggle('is-on', light);
  toggleTheme?.setAttribute('aria-pressed', String(light));
  if (themeLabel) themeLabel.textContent = light ? 'DARK MODE' : 'LIGHT MODE';
  if (metaThemeColor) metaThemeColor.setAttribute('content', light ? '#eef2f5' : '#070a0e');
  scene?.setTheme(light ? 'light' : 'dark');
};

// =========================================================
//  INTERACTIVE TERMINAL COMMAND PALETTE (Cmd+K / /)
// =========================================================
const CMD_ITEMS = [
  ...STATIONS.map((s) => ({
    cmd: s.label.toLowerCase(),
    hint: `Open station ${s.key}`,
    keys: `${s.key} ${s.id} ${s.label} ${s.kicker}`.toLowerCase(),
    run: () => openStation(s.id),
  })),
  { cmd: 'copy email', hint: PROFILE.email, keys: 'email mail copy address', run: () => copyEmail() },
  { cmd: 'toggle theme', hint: 'Switch Dark / Light mode', keys: 'theme dark light mode', run: () => toggleTheme?.click() },
  { cmd: 'toggle sound', hint: 'Mute / unmute audio & ambient hum', keys: 'sound audio mute ambient', run: () => toggleAudio() },
  { cmd: 'toggle quality', hint: 'Switch High / Performance rendering', keys: 'quality fps particles performance', run: () => toggleQuality?.click() },
  { cmd: 'reset view', hint: 'Return camera to isometric home', keys: 'reset camera home orbit', run: () => { closeDrawer(); scene?.resetView(); sound.click(); } },
  {
    cmd: 'whoami',
    hint: 'Print quick system profile',
    keys: 'whoami bio info about sanskar',
    keepOpen: true,
    run: () => `${PROFILE.name} — ${PROFILE.role} · ${PROFILE.location} (${PROFILE.coords})`,
  },
  {
    cmd: 'help',
    hint: 'Show keyboard shortcuts',
    keys: 'help shortcuts keys ?',
    keepOpen: true,
    run: () => 'Keys: 1–7 jump stations · ←/→ cycle · R reset camera · Esc close · ⌘K or / terminal',
  },
];

const renderCmdList = () => {
  if (!cmdList) return;
  if (!cmdFiltered.length) {
    cmdList.innerHTML = `<div class="cmd-empty">No matching command. Try "help", "support", or "copy email".</div>`;
    return;
  }
  cmdList.innerHTML = cmdFiltered.map((item, idx) => `
    <button type="button" class="cmd-item ${idx === cmdIndex ? 'is-selected' : ''}" data-cmd-idx="${idx}" role="option" aria-selected="${idx === cmdIndex}">
      <span class="cmd-item-name">${escapeHtml(item.cmd)}</span>
      <span class="cmd-item-hint">${escapeHtml(item.hint)}</span>
    </button>
  `).join('');
  cmdList.querySelectorAll('[data-cmd-idx]').forEach((btn) => {
    btn.addEventListener('click', () => executeCmd(cmdFiltered[Number(btn.dataset.cmdIdx)]));
  });
};

const filterCmds = (q) => {
  const needle = q.trim().toLowerCase();
  cmdFiltered = needle
    ? CMD_ITEMS.filter((i) => i.cmd.includes(needle) || i.keys.includes(needle))
    : CMD_ITEMS;
  cmdIndex = 0;
  if (cmdOutput) cmdOutput.hidden = true;
  renderCmdList();
};

const openCmd = () => {
  if (!cmdModal || !cmdBackdrop) return;
  cmdOpen = true;
  sound.terminal();
  hudHint?.classList.add('is-hidden');
  cmdModal.hidden = false;
  cmdBackdrop.hidden = false;
  if (cmdInput) cmdInput.value = '';
  filterCmds('');
  requestAnimationFrame(() => {
    cmdModal.classList.add('is-open');
    cmdBackdrop.classList.add('is-open');
    cmdInput?.focus();
  });
};

const closeCmd = () => {
  if (!cmdOpen) return;
  cmdOpen = false;
  cmdModal?.classList.remove('is-open');
  cmdBackdrop?.classList.remove('is-open');
  setTimeout(() => {
    if (!cmdOpen) {
      if (cmdModal) cmdModal.hidden = true;
      if (cmdBackdrop) cmdBackdrop.hidden = true;
    }
  }, 220);
};

const executeCmd = (item) => {
  if (!item) return;
  const result = item.run();
  if (item.keepOpen && typeof result === 'string' && cmdOutput) {
    sound.click();
    cmdOutput.textContent = result;
    cmdOutput.hidden = false;
    return;
  }
  closeCmd();
};

$('#btn-open-cmd')?.addEventListener('click', openCmd);
$('#cmd-close')?.addEventListener('click', closeCmd);
cmdBackdrop?.addEventListener('click', closeCmd);
$('#btn-copy-email-hud')?.addEventListener('click', copyEmail);

cmdInput?.addEventListener('input', () => filterCmds(cmdInput.value));
cmdInput?.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (cmdFiltered.length) {
      cmdIndex = (cmdIndex + 1) % cmdFiltered.length;
      renderCmdList();
    }
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (cmdFiltered.length) {
      cmdIndex = (cmdIndex - 1 + cmdFiltered.length) % cmdFiltered.length;
      renderCmdList();
    }
  } else if (e.key === 'Enter') {
    e.preventDefault();
    executeCmd(cmdFiltered[cmdIndex]);
  } else if (e.key === 'Escape') {
    e.preventDefault();
    closeCmd();
  }
});

toggleTheme?.addEventListener('click', () => {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  applyTheme(isLight ? 'dark' : 'light');
  sound.toggle();
});

$('#btn-reset-view')?.addEventListener('click', () => {
  closeDrawer();
  scene?.resetView();
  sound.click();
});
$('#btn-open-contact')?.addEventListener('click', () => openStation('contact'));
$('#drawer-close')?.addEventListener('click', closeDrawer);
drawerBackdrop?.addEventListener('click', closeDrawer);
$('#drawer-prev')?.addEventListener('click', () => cycleStation(-1));
$('#drawer-next')?.addEventListener('click', () => cycleStation(1));

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (cmdOpen) closeCmd();
    else openCmd();
    return;
  }
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA') {
    if (e.key === 'Escape') {
      if (cmdOpen) closeCmd();
      else closeDrawer();
    }
    return;
  }
  if (e.key === '/') {
    e.preventDefault();
    openCmd();
    return;
  }
  if (e.key === 'Escape') {
    if (cmdOpen) closeCmd();
    else closeDrawer();
  } else if (e.key === 'r' || e.key === 'R') {
    closeDrawer();
    scene?.resetView();
  } else if (e.key === 'ArrowRight' && activeId) cycleStation(1);
  else if (e.key === 'ArrowLeft' && activeId) cycleStation(-1);
  else if (/^[1-7]$/.test(e.key)) {
    const target = STATIONS[Number(e.key) - 1];
    if (target) openStation(target.id);
  }
});

// =========================================================
//  CUSTOM CURSOR RING
// =========================================================
if (cursorRing && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  window.addEventListener('pointermove', (e) => {
    cursorRing.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
    cursorRing.classList.add('is-visible');
    const overInteractive = Boolean(e.target.closest('button, a, input, textarea'));
    cursorRing.classList.toggle('is-hover', overInteractive);
  }, { passive: true });
  document.addEventListener('mouseleave', () => cursorRing.classList.remove('is-visible'));
}

// =========================================================
//  INITIALIZE THREE.JS SCENE (WITH FALLBACK)
// =========================================================
const startScene = () => {
  if (!window.THREE || !canvas) {
    if (fallback) fallback.hidden = false;
    return;
  }
  try {
    scene = new HubScene({
      canvas,
      labelsLayer,
      onSelect: (id) => openStation(id),
      onHover: (id) => sound.hover(id),
      onFps: (fps) => {
        if (fpsValue) fpsValue.textContent = String(fps);
      },
    });
  } catch (err) {
    console.warn('WebGL scene unavailable, using 2D fallback:', err);
    if (fallback) fallback.hidden = false;
  }
};

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', startScene);
} else {
  startScene();
}
