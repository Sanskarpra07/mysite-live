# Sanskar Man Pradhan — Portfolio

My personal portfolio site. I'm a content writer, content handler, and static web
designer based in Lalitpur, Nepal. The site is built with plain HTML, CSS, and
JavaScript — no frameworks, no build tools. Every file is served exactly as it
is written.

Live at [www.sanskarmanpradhan.com.np](https://www.sanskarmanpradhan.com.np/).

---

## What's on the site

| Page | What it does |
| --- | --- |
| `index.html` | The main portfolio. Hero, About, Experience, Skills, Projects, FAQ, and Contact on one page. |
| `mini-projects.html` | Seven small interactive tools I built to practise JavaScript. Kept in the repo for local access only — not linked from any page and excluded from the sitemap and search engines. |
| `music.html` | A small player for my recorded songs. Local only — git-ignored, so not deployed or listed in the sitemap. |
| `blog/index.html` | The blog, listing every post. |
| `blog/why-content-handling-matters.html` | Why content structure and upkeep matter more than design. |
| `blog/static-web-design-basics.html` | Why a plain static page is the right call for most small projects. |
| `shoe-store/` | Static demo of MegaFoot, my PHP + MySQL shoe store (linked from the projects section). |
| `404.html` | A custom editorial "page not found" page. |

### The mini projects (local only, unlinked)

These are kept in the repo for local access only. No page links to `mini-projects.html`, it is not in `sitemap.xml`, and `robots.txt` plus a `noindex` meta tag keep it out of search results.

Each one is a single self-contained demo on `mini-projects.html`:

- **Pomodoro timer** — a work timer with short and long break modes.
- **To-do list** — add, complete, and delete tasks. Saved in the browser, so it survives a refresh.
- **Calculator** — four functions, with a hand-written expression parser instead of `eval`.
- **Password generator** — random passwords with a live strength meter.
- **MD5 cracker** — recover weak hashes from a dictionary, a wordlist, or numeric PINs, entirely in the browser.
- **Dice roller** — roll two dice, with a history of recent rolls.
- **Word counter** — live word, character, sentence, and reading-time counts. Useful for writing.

---

## Design and features

- **Editorial minimal identity** — a warm paper canvas, ink text, burnt-sienna
  accent, large serif headings, hairline rules, and generous whitespace. The
  former terminal theme (grid background, green accent, cursor spotlight, `~/`
  prompts) has been removed across the whole site.
- **Dark and light themes** — light is the default; dark is applied from a saved
  choice before first paint, so there is no flash of the wrong colours. The
  toggle lives in the nav bar on every page.
- **Intro on every load** — the homepage opens with a short paper-coloured card
  (initials, hairline rule, name, role) that fades into the hero. It replays on
  every page load and refresh, has a Skip control, and is controlled by a small
  inline script so a later script error cannot trap the page. Add `?intro=0` to
  the homepage URL to skip it for testing.
- **Motion, where it helps** — staggered hero entrances, scroll-triggered
  reveals, drawn section rules, portrait wipes, a slow homepage ticker,
  availability pulse, button sweeps, card lifts, an animated FAQ open, a
  header that settles on scroll, a rotating note card, a scroll-built experience
  tower with floor jump tabs and drag rotation, and a study illustration with
  active milestones. The music player's equaliser animates only while playing.
- **Reduced-motion and no-JS friendly** — all motion is skipped when
  `prefers-reduced-motion: reduce` is set, and nothing is hidden by CSS before
  JavaScript runs, so the pages stay readable without scripts. The intro is
  added only by JavaScript and has a five-second safety unlock.
- **"On the desk" card** — the old scripted chat widget was removed. In the
  homepage hero it now shows a short Writing / Building / Learning snapshot,
  a rotating set of notes with dot controls, and a direct Journal link.
- **Footer** — the homepage closes with an oversized editorial invitation,
  direct contact links, live Nepal local time, and a compact utility row. The
  structure takes cues from Dennis Snellenberg's footer, but the words, layout
  and styling are written for this site.
- **FAQ section** — visible question-and-answer section on the homepage, with
  matching `FAQPage` JSON-LD for search engines.
- **Fully responsive** — hamburger menu on mobile, fluid type and grids, and
  breakpoints at 980px, 720px, and 420px.
- **Search engine basics** — structured data (JSON-LD), social preview tags,
  canonical URLs, `robots.txt`, `ads.txt`, and an XML sitemap.
- **Readable sitemap** — open `sitemap.xml` in a browser and it renders as a
  styled table instead of raw XML.
- **Accessible markup** — skip-to-content link, `aria-label`s on interactive
  elements, labelled form fields, `aria-live` where content updates, and
  `autocomplete` hints so browsers can fill the contact form.
- **Downloadable CV** and real photographs rather than stock images.

---

## How it's put together

There is no build step. Each interior page keeps a small inline critical-CSS
block for layout stability; the editorial stylesheets load after it and remap
its CSS variables to the new palette. `css/style.css` and
`css/mini-projects.css` are retained for reference but are **no longer loaded**
by the main site.

- `css/home-editorial.css` is the design system: tokens, typography, header,
  buttons, homepage sections, motion, and responsive rules.
- `css/site-editorial.css` extends it to the interior pages. It remaps the
  older inline variables (`--bg`, `--surface`, `--accent`, and so on) to the
  editorial palette and styles the mini-project cards, blog cards, article
  typography, music player, and 404 page.

Fonts are self-hosted: Inter (body copy) and JetBrains Mono (small labels and
code-like text) live in `assets/fonts/`. Headlines use a system serif stack, so
no extra font file is needed. Icons are inline SVGs injected per page as a
hidden symbol sprite, so there are no icon font files. Three.js r128 is
vendored in `assets/vendor/` for the homepage tower and projects deck, with its
MIT licence alongside it; no CDN is required at runtime.

`js/main.js` is loaded with `defer`, which means the browser downloads it while
still reading the page and runs it once the HTML is parsed. Every page repeats
one short inline script in its `<head>` to apply the saved theme before first
paint — that inline copy is deliberate, and it is what prevents the theme flash.

The contact form posts to [Formspree](https://formspree.io/), a hosted form
service. Hidden decoy fields catch automated spam submissions. Visits are counted
with Google Analytics and GoatCounter; the shoe-store demo also loads Bootstrap
and SweetAlert2 from a CDN.

---

## Files

```
index.html              Main portfolio page (hero, sections, FAQ, contact)
mini-projects.html      The seven demos
music.html              Recorded songs + audio player (local only, git-ignored)
404.html                Custom not-found page
blog/                   Blog index and posts

css/home-editorial.css  Editorial design system + homepage styling
css/site-editorial.css  Editorial styling for interior pages
css/style.css           Legacy stylesheet (kept, not loaded by main pages)
css/mini-projects.css   Legacy mini-project stylesheet (kept, not loaded)

js/main.js              Theme, menu, scroll motion, reveals, note rotator, player
js/experience-tower.js  Three.js experience tower on the homepage
js/projects-deck.js     Three.js projects deck on the homepage
js/mini-projects.js     Logic for the seven demos
js/analytics.js         Analytics configuration

assets/icons.svg        SVG icon sprite (symbols injected into pages)
assets/                 Photos, fonts, CV (PDF), audio tracks, OG image
sitemap.xml             Every page listed for search engines
sitemap.xsl             Makes that sitemap render as a styled table
robots.txt              Points crawlers to the sitemap
ads.txt                 Declares that no ad sellers are authorized
favicon.png / .svg      Site icons
CNAME                   Custom domain setting for GitHub Pages
deploy-handoff.md       Shoe-store deployment notes (separate project)
```

Colours and fonts are defined once as CSS variables in the `:root` block at
the top of `css/home-editorial.css`, with dark overrides in `[data-theme='dark']`.
`css/site-editorial.css` contains a small matching token map for the older
inline CSS variables used by the interior pages.

---

## Running it locally

There's no build step, so any static file server works. From the project folder:

```bash
npx serve .
# or
python3 -m http.server 5500
```

Then open the address it prints. Opening `index.html` directly from the file
system mostly works, but a real server is closer to how the site is hosted.
Because stylesheets and scripts carry version query strings for cache busting,
do a hard refresh (Cmd/Ctrl + Shift + R) after editing them.

---

## Common changes

**Update the copy or sections** — edit `index.html`. Each section has an HTML
comment marking where it starts and ends.

**Change the first impression** — the hero `h1` in `#home` is your name; the
paragraph below it says what you do. Keep both visible without scrolling. The
numbers and skill-bar widths in `#about` and `#skills` are written as final
values in the HTML, so they stay correct without JavaScript; `js/main.js` only
animates them when motion is allowed.

**Change the experience tower** — edit the `floors` array in
`js/experience-tower.js` and keep the matching `.tower-fallback-entry` articles
in `#experience` in the same order. The four tabs, sign text, and floor order
all come from that array. With WebGL unavailable, reduced motion, or no
JavaScript, the fallback list stays readable as a simple vertical stack.

**Change the intro card** — edit `#intro` at the top of `index.html` and the
`.intro-*` rules in `css/home-editorial.css`. Its timing lives in the inline
script beside the markup; `1900` is how long the card stays before fading.
It replays on every load; add `?intro=0` to the homepage URL to skip it for
testing.

**Change the featured projects** — edit the `projects` array in
`js/projects-deck.js` and keep the matching `.projects-fallback-entry` articles
in `#projects` in the same order. Each entry supplies the panel title, meta line,
details, links, and a `paint` function that draws the placeholder screen on a
1024×640 canvas. The tab labels live in `.projects-tabs` in `index.html`. With
WebGL unavailable or no JavaScript, the fallback list stays readable as a
simple two-column grid.

**Change the colours** — edit `:root` and `[data-theme='dark']` in
`css/home-editorial.css`, then keep the token values at the top of
`css/site-editorial.css` in sync so the interior pages match.

**Change the homepage side card** — edit `#now-card` in `index.html`. The three
note lines are the `[data-note]` paragraphs; the first one is what appears
without JavaScript.

**Write a blog post** — copy an existing file in `blog/`, rename it, and update
the `<title>`, meta description, canonical URL, and Open Graph tags. Then add a
card to the grid in `blog/index.html` and a new entry in `sitemap.xml`.

**Add a reveal animation** — put `data-reveal` on an element (and optionally
`data-reveal-delay="90"` for a stagger). `js/main.js` observes it automatically.

---

## Last self-audit (2026-11-28)

Checked locally before handoff:

- All 4 JavaScript files pass `node --check`; HTML parses; all 7 CSS files have
  balanced braces and resolvable `url()` references.
- All local links, stylesheets, scripts, images, fonts, audio, and the CV resolve.
  The only unresolved references are `add_to_cart.php` and
  `process_customer_login.php` inside the static `shoe-store/` demo — those are
  intentional pointers to the separate PHP backend.
- `sitemap.xml` lists every public page; JSON-LD blocks
  parse as valid JSON; no duplicate element IDs.
- Reduced-motion rules exist in both editorial stylesheets, and no reveal rule
  hides content before JavaScript runs. The intro is JavaScript-gated, replays
  on every load, is skippable, and has a five-second safety unlock.

The live site had not been updated at the time of this audit — changes were
uncommitted locally.

---

## Security and privacy follow-up

Latest review 2026-11-21 (previous review 2026-10-26). The site is static GitHub
Pages content, with no site-side login or database. Fixed in the earlier review:
the shoe-store notification helper now displays message content as text instead
of injecting it as HTML, preventing markup-based script injection through
notification messages. The 2026-11 design work added no new third-party scripts
or services.

- [ ] **Add a privacy notice.** Explain that contact form submissions (name,
  email, subject, and message) are sent to Formspree, and that visits are counted
  by Google Analytics and GoatCounter. Link to each provider's privacy
  information. No notice was found in the site pages.
- [ ] **Review public personal information.** Check the downloadable CV for
  details and PDF metadata that should not be public. Review the published email,
  photographs, and social links as well. This review has not been documented.
- [ ] **Reduce third-party requests (partly done).** Fonts are self-hosted and
  icons are inline SVGs (no icon font files). Remaining external requests are
  Google Analytics, GoatCounter, Formspree, and Bootstrap 5.3.3 / SweetAlert2 /
  Bootstrap Icons in the shoe-store demo. SweetAlert uses the floating `@11`
  version, and the demo's CDN scripts have no Subresource Integrity attributes.
- [ ] **Plan a Content Security Policy.** The pages contain inline scripts and
  load assets from several external providers, so inventory those dependencies
  and move inline scripts into files before enforcing a restrictive policy.
  No CSP or documented CSP plan was found. Start with a report-only policy if
  the hosting setup allows it.
- [x] **Check deployment security settings.** Verified on the live site on
  2026-11-21: HTTP redirects to HTTPS, the apex domain redirects to `www`, and
  `strict-transport-security: max-age=31536000` is served. No CSP,
  `X-Content-Type-Options`, `Referrer-Policy`, or `Permissions-Policy` headers are
  set; Cloudflare sits in front of GitHub Pages and is the place to add them.
  GitHub Pages itself does not use `.htaccess`, and its "Enforce HTTPS" toggle
  cannot be confirmed from the repository.
- [x] **Use the `www` hostname consistently.** `CNAME`, canonical URLs, Open
  Graph URLs, structured data, the sitemap, and other absolute links all use
  `https://www.sanskarmanpradhan.com.np/`. The apex redirect was verified live.
- [ ] **Verify analytics are recording.** The Google Analytics loader is async
  in `<head>`, while `js/analytics.js` (which calls `gtag('config', ...)`) is
  deferred at the end of the body. Confirm pageviews still arrive in both the
  Google Analytics and GoatCounter dashboards.

Cloudflare also prepends a managed block to the live `robots.txt`: search
indexing is allowed (`search=yes`) while AI training is disallowed
(`ai-train=no`, `use=reference`). That block is added at the edge, so it is not
present in the repository copy of `robots.txt`.

---

## Hosting

The site is hosted on GitHub Pages with a custom domain. Pushing to the
deployed branch publishes the changes automatically — there is no build step and
no deployment pipeline to maintain.
