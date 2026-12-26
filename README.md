# Sanskar Man Pradhan — Website Support & Content Management

Live site: [www.sanskarmanpradhan.com.np](https://www.sanskarmanpradhan.com.np/)

A personal portfolio website for **Sanskar Man Pradhan** (Lalitpur, Nepal), presented as an interactive 3D **Website Support Desk**. The site showcases website launch, business email setup, content/care services, selected projects, background, and contact options in a warm, editorial visual style.

## Website Features

### Interactive 3D Desk Experience
- **3D workspace scene** built with **Three.js** (WebGL) on a `<canvas>` desk environment.
- **6 clickable desk stations** with custom 3D objects, color accents, labels, and camera focus on selection:
  1. **Website Launch** — Domain connection, DNS configuration, SSL/access checks, and go-live support.
  2. **Email Setup** — Microsoft Outlook/webmail setup, mail DNS guidance, and delivery/login troubleshooting.
  3. **Content & Care** — Content/image updates, backups, fixes, and hosting-provider coordination.
  4. **Projects** — Selected work with descriptions, tags, and external/live/source links.
  5. **About & Resume** — Bio, experience/education timeline, skills, resume highlights, and CV download.
  6. **Contact** — Direct email, LinkedIn, quick-copy email, and inquiry form.
- **Orbit & zoom controls**: drag to look around, scroll to zoom, and **Reset view** to return to the default diorama.
- **Station labels/pills** in the scene and a **mobile quick-nav** for touch devices.
- **Animated/detail panel** that opens per station with previous/next navigation and close action.
- **Station exploration tracking** with a `0/6 explored` progress pill and a **6/6 reward card** (thank-you note + CV download + contact action).
- **Clickable notebook & bell** on the desk as secondary props (they do not affect the `0/6 explored` station progress). Clicking the notebook lifts its cover and wiggles the pen, then opens the **Guestbook & Desk Notes** panel.
- **Guestbook / desk notes**: short desk notes from Sanskar plus a visitor note form saved in browser `localStorage` (up to 12 notes, with remove/clear controls). Any note can be pre-filled into the contact form via **Send to Sanskar**.
- **WebGL fallback**: if 3D is unavailable, a clean service grid (with a notebook button) is shown so content remains accessible.

### Navigation & Controls
- Click/tap desk objects or station pills to open details; ring the bell for a greeting or click the notebook to sign the guestbook.
- Keyboard shortcuts: `1–6` jump to stations, `N` opens the notebook guestbook, `←` / `→` cycle panels, `Esc` closes the panel.
- Top bar actions: home/brand reset, “Let’s talk” contact CTA, and reset view.
- Intro hero card with CTAs: **Explore how I can help** and **See my work**.

### Service & Content Features
- **Go-live / setup / care checklists** with interactive checkboxes and progress bars (launch, email, care).
- **Project showcase cards** with preview visuals, year/index, tech tags, and links (live demo/source where available).
- **About section** with profile photo, role/location, bio, experience timeline, skills grid, and resume-at-a-glance details.
- **CV download** (PDF) with tracked download event.
- **Contact form** powered by **Formspree** (`https://formspree.io/f/xvzedvlq`) with:
  - Name, email, topic selector, and message fields.
  - Topic pre-selection from service CTAs.
  - Honeypot spam field.
  - Submit/success/error status messaging.
- **Quick contact actions**: mailto links, copy-email button, LinkedIn/GitHub links, and optional WhatsApp quick-link support in the interactive contact widget.

### Interactive UI Touches
- **3-second warm loading screen** with progress/status text (skips/reduces motion for `prefers-reduced-motion` users).
- **Live Nepal time (NPT)** display in the top bar.
- **Bell greeting toast** (“Namaste, how can I help?”) support.
- **Interactive panel widgets** (`js/interactive.js`):
  - Business email preview generator (try a business name to preview email addresses).
  - “Fix the broken website” mini interaction.
  - Before/after project sliders.
  - Quick topic selector that pre-fills the contact form.
- **Local Lalitpur touches**: Patan silhouette, prayer flags, and seasonal Dashain/Tihar badge (Oct–Nov, NPT-based).
- **Time-of-day desk ambience** based on Nepal time (morning/day/evening/night) with a desk-lamp visual state.
- **Pre-flight check UI element** in the page markup for launch-themed feedback.

### Accessibility & UX
- Semantic layout with labeled sections, dialog/panel ARIA attributes, and live status regions (`aria-live`).
- Keyboard-accessible panel/navigation controls.
- `prefers-reduced-motion` handling for loading animation.
- Responsive layout for desktop and mobile (including mobile station nav and touch hint).
- Branded custom **404 page** with “Back to home” action.

### SEO, Analytics & Metadata
- SEO meta tags (title, description, author, robots, canonical).
- Open Graph and Twitter/X card metadata.
- **JSON-LD structured data** (`WebPage` + `ProfilePage`/`Person`).
- `robots.txt`, `sitemap.xml` (includes image metadata), and `ads.txt`.
- Google Analytics (`gtag`, GA4 ID: `G-1VE7BB62MY`).
- Event tracking for outbound links, mailto clicks, CV downloads, email copy, guestbook signs, contact form submissions/errors, and AI-referral UTM detection.

### PWA / Site Assets
- Web app manifest (`site.webmanifest`) with standalone display settings and icons.
- Favicons/app icons (SVG/PNG/ICO) and Apple touch icon.
- Theme color metadata for browser UI.

## Tech Stack / Tools Used

- **HTML5** — page structure, metadata, accessibility semantics.
- **CSS** — custom styling (production file: `styles.min.css`).
- **Vanilla JavaScript (ES modules in source)** — app logic, UI interactions, panel rendering.
- **Three.js** — 3D scene/rendering (`assets/vendor/three.min.js`).
- **Formspree** — contact form backend.
- **Google Analytics (GA4 / gtag.js)** — analytics and event tracking.
- **Google Fonts** — DM Sans and Fraunces.
- **GitHub Pages** — static hosting (with `CNAME` for custom domain).

## Project Structure

```text
.
├── index.html                 # Main site (metadata, hero, 3D scene shell, panel, footer)
├── 404.html                   # Custom not-found page
├── styles.min.css             # Minified production stylesheet
├── js/
│   ├── bundle.min.js          # Bundled/minified/obfuscated app + 3D scene
│   └── interactive.js         # Readable interactive UI widgets/effects
├── assets/
│   ├── icons/                 # Favicons and app icons
│   ├── vendor/three.min.js    # Self-hosted Three.js
│   ├── og-cover.jpg           # Social preview image
│   ├── sanskar-man-pradhan-profile-640.webp
│   └── Sanskar-Man-Pradhan-CV.pdf
├── shoe-store/                # MegaFoot Shoe Store demo project (separate pages/assets)
├── site.webmanifest           # Web app manifest
├── robots.txt                 # Crawl rules + sitemap reference
├── sitemap.xml                # Sitemap (main site + shoe-store demo)
├── ads.txt                    # Ads declaration file
├── CNAME                      # Custom domain for GitHub Pages
└── src/                       # Local source (gitignored in this repo)
    ├── js/app.js              # UI/app logic
    ├── js/scene.js            # Three.js desk scene
    ├── js/data.js             # Profile, stations, services, projects, skills data
    ├── styles.css             # Source stylesheet
    └── build.sh               # Local build script
```

## Content Included

- Personal/profile information (name, role, location, contact links).
- Service descriptions for website launch, email setup, and website care.
- Project portfolio entries:
  - Interactive Portfolio (this site)
  - MegaFoot Shoe Store
  - Medical IMS
  - Daura & Co.
- Experience/education timeline and skills/tool list.
- Downloadable CV PDF.
- Embedded demo project: `shoe-store/`.

## Local Development / Notes

- This is a **static website** (no backend server required). You can serve it locally with any static file server.
- Production assets are committed (`styles.min.css`, `js/bundle.min.js`) for GitHub Pages deployment.
- Readable source files and build script are kept in local `src/` (gitignored) so the public repo serves production assets.
