<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sm="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <xsl:output method="html" encoding="UTF-8" indent="yes" doctype-system="about:legacy-compat" />

  <xsl:template match="/">
    <html lang="en" data-theme="light">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="robots" content="noindex" />
        <meta name="theme-color" content="#f7f7f4" />
        <link rel="icon" type="image/svg+xml" href="/assets/icons/favicon.svg?v=3" />
        <link rel="icon" type="image/png" sizes="32x32" href="/assets/icons/favicon-32x32.png?v=2" />
        <title>Sitemap — Sanskar Man Pradhan</title>
        <script><![CDATA[try{if(localStorage.getItem('theme')==='dark'){document.documentElement.setAttribute('data-theme','dark');var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content','#111110');}}catch(e){}]]></script>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&amp;family=Outfit:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet" />
        <style><![CDATA[
          *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
          :root {
            --bg: #f7f7f4;
            --bg-soft: #efefea;
            --bg-card: #ffffff;
            --text: #161616;
            --text-muted: #575751;
            --text-faint: #73736c;
            --line: #dcdcd6;
            --line-strong: #c4c4bd;
            --accent: #2d5a4f;
            --accent-ink: #ffffff;
            --accent-soft: #e6eeeb;
            --shadow-sm: 0 1px 2px rgba(22, 22, 22, 0.04);
            --container: 1200px;
            --header-h: 72px;
            --mono: 'DM Mono', ui-monospace, SFMono-Regular, monospace;
          }
          html[data-theme="dark"] {
            --bg: #111110;
            --bg-soft: #171715;
            --bg-card: #1b1b19;
            --text: #f2f2ee;
            --text-muted: #aba9a2;
            --text-faint: #84827b;
            --line: #292926;
            --line-strong: #3b3b36;
            --accent: #8ec1b3;
            --accent-ink: #111110;
            --accent-soft: #1b2824;
            --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.25);
          }
          html {
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
            text-rendering: optimizeLegibility;
            overflow-x: clip;
          }
          body {
            font-family: 'Outfit', system-ui, -apple-system, sans-serif;
            background: var(--bg);
            color: var(--text);
            line-height: 1.6;
            min-height: 100svh;
            display: flex;
            flex-direction: column;
            overflow-x: clip;
          }
          a { color: inherit; text-decoration: none; }
          button { font: inherit; color: inherit; background: none; border: none; cursor: pointer; }
          .wrap { width: min(calc(100% - 48px), var(--container)); margin-inline: auto; }

          .site-header {
            position: sticky;
            top: 0;
            z-index: 100;
            background: rgba(247, 247, 244, 0.86);
            backdrop-filter: blur(16px) saturate(140%);
            -webkit-backdrop-filter: blur(16px) saturate(140%);
            border-bottom: 1px solid var(--line);
          }
          html[data-theme="dark"] .site-header { background: rgba(17, 17, 16, 0.84); }
          .nav {
            min-height: var(--header-h);
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
          }
          .brand {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            min-height: 40px;
            font-weight: 700;
            font-size: 1.05rem;
            letter-spacing: -0.025em;
          }
          .brand-dot {
            width: 9px;
            height: 9px;
            border-radius: 50%;
            background: var(--accent);
            display: inline-block;
          }
          .nav-right {
            display: flex;
            align-items: center;
            gap: 24px;
            flex-wrap: wrap;
          }
          .mast-nav {
            display: flex;
            align-items: center;
            gap: 22px;
            font-size: 0.9rem;
            font-weight: 500;
            color: var(--text-muted);
          }
          .mast-nav a { position: relative; padding: 4px 0; transition: color 0.2s ease; }
          .mast-nav a:hover, .mast-nav a.active { color: var(--text); }
          .mast-nav a.active::after {
            content: '';
            position: absolute;
            left: 0; right: 0; bottom: -2px;
            height: 1.5px;
            background: var(--accent);
          }
          .theme-toggle {
            width: 40px;
            height: 40px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            border: 1px solid var(--line);
            border-radius: 50%;
            background: var(--bg-card);
            color: var(--text-muted);
            transition: color 0.2s ease, border-color 0.2s ease;
          }
          .theme-toggle:hover { color: var(--text); border-color: var(--line-strong); }
          .theme-toggle svg { width: 18px; height: 18px; }

          main { flex: 1 0 auto; padding: clamp(40px, 6vw, 76px) 0 clamp(56px, 7vw, 88px); }
          .eyebrow {
            display: inline-flex;
            align-items: center;
            gap: 12px;
            font-family: var(--mono);
            font-size: 0.72rem;
            letter-spacing: 0.11em;
            text-transform: uppercase;
            color: var(--text-muted);
            margin-bottom: 20px;
          }
          .eyebrow::before { content: ''; width: 26px; height: 1px; background: var(--accent); flex-shrink: 0; }
          h1 {
            font-size: clamp(2.1rem, 4.8vw, 3.6rem);
            font-weight: 700;
            line-height: 1.05;
            letter-spacing: -0.04em;
            margin-bottom: 16px;
          }
          .lede {
            font-size: 1.02rem;
            line-height: 1.75;
            color: var(--text-muted);
            max-width: 58ch;
            margin-bottom: 34px;
          }
          .lede code {
            font-family: var(--mono);
            font-size: 0.86em;
            color: var(--text);
            background: var(--bg-soft);
            border: 1px solid var(--line);
            padding: 2px 6px;
            border-radius: 4px;
          }

          .table-card {
            border: 1px solid var(--line);
            border-radius: 10px;
            background: var(--bg-card);
            box-shadow: var(--shadow-sm);
            overflow-x: auto;
          }
          table { width: 100%; border-collapse: collapse; min-width: 580px; }
          th {
            text-align: left;
            font-family: var(--mono);
            font-size: 0.67rem;
            font-weight: 500;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            color: var(--text-faint);
            padding: 14px 20px;
            border-bottom: 1px solid var(--line);
            background: var(--bg-soft);
          }
          td {
            padding: 16px 20px;
            font-size: 0.9rem;
            border-bottom: 1px solid var(--line);
            vertical-align: middle;
          }
          tr:last-child td { border-bottom: none; }
          tbody tr { transition: background 0.18s ease; }
          tbody tr:hover { background: var(--bg); }
          .loc a {
            font-family: var(--mono);
            font-size: 0.8rem;
            color: var(--text);
            word-break: break-word;
            text-decoration: underline;
            text-decoration-color: var(--line-strong);
            text-underline-offset: 3px;
            transition: color 0.2s ease, text-decoration-color 0.2s ease;
          }
          .loc a:hover { color: var(--accent); text-decoration-color: var(--accent); }
          .meta {
            font-family: var(--mono);
            font-size: 0.78rem;
            color: var(--text-muted);
            white-space: nowrap;
          }
          .tag {
            display: inline-flex;
            align-items: center;
            font-family: var(--mono);
            font-size: 0.64rem;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            color: var(--accent);
            background: var(--accent-soft);
            padding: 4px 10px;
            border-radius: 999px;
          }
          .images { font-family: var(--mono); font-size: 0.78rem; color: var(--text-muted); }

          .foot-meta {
            margin-top: 22px;
            display: flex;
            justify-content: space-between;
            gap: 14px;
            flex-wrap: wrap;
            font-family: var(--mono);
            font-size: 0.74rem;
            color: var(--text-faint);
          }
          .foot-meta a {
            color: var(--text-muted);
            text-decoration: underline;
            text-decoration-color: var(--line-strong);
            text-underline-offset: 3px;
          }
          .foot-meta a:hover { color: var(--accent); text-decoration-color: var(--accent); }

          .site-footer {
            padding: 26px 0;
            border-top: 1px solid var(--line);
            background: var(--bg);
          }
          .footer-inner {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 18px;
            flex-wrap: wrap;
          }
          .footer-left { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
          .footer-brand { font-weight: 600; font-size: 0.92rem; letter-spacing: -0.015em; }
          .footer-copy { font-size: 0.82rem; color: var(--text-faint); }
          .footer-right { display: flex; align-items: center; gap: 22px; flex-wrap: wrap; }
          .footer-right a { font-size: 0.85rem; color: var(--text-muted); transition: color 0.2s ease; }
          .footer-right a:hover { color: var(--accent); }

          @media (max-width: 720px) {
            .wrap { width: min(calc(100% - 32px), var(--container)); }
            .mast-nav { gap: 14px; font-size: 0.84rem; }
            .hide-sm { display: none; }
            table { min-width: 0; }
            th, td { padding: 13px 14px; }
          }
          @media (max-width: 520px) {
            .nav { flex-wrap: wrap; padding: 10px 0; gap: 10px; }
            .nav-right { width: 100%; justify-content: space-between; }
            .footer-inner { flex-direction: column; align-items: flex-start; gap: 12px; }
          }
        ]]></style>
      </head>
      <body>
        <header class="site-header">
          <div class="wrap nav">
            <a class="brand" href="/" aria-label="Sanskar Man Pradhan home">
              <span class="brand-dot" aria-hidden="true"></span>
              <span>Sanskar</span>
            </a>
            <div class="nav-right">
              <nav class="mast-nav" aria-label="Sitemap navigation">
                <a href="/">Home</a>
                <a href="/blog/index.html">Journal</a>
                <a class="active" href="/sitemap.xml">Sitemap</a>
              </nav>
              <button id="theme-toggle" class="theme-toggle" type="button" aria-label="Toggle colour theme" aria-pressed="false" title="Toggle theme">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2.5M12 19.5V22M4.22 4.22l1.77 1.77M17.01 17.01l1.77 1.77M2 12h2.5M19.5 12H22M4.22 19.78l1.77-1.77M17.01 6.99l1.77-1.77" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        <main>
          <div class="wrap">
            <p class="eyebrow">Index</p>
            <h1>Sitemap</h1>
            <p class="lede">
              <xsl:value-of select="count(sm:urlset/sm:url)" /> pages indexed for <code>sanskarmanpradhan.com.np</code>. This is the human-readable view of <code>/sitemap.xml</code>.
            </p>

            <div class="table-card">
              <table>
                <thead>
                  <tr>
                    <th>URL</th>
                    <th class="hide-sm">Last modified</th>
                    <th class="hide-sm">Change freq.</th>
                    <th>Priority</th>
                    <th class="hide-sm">Images</th>
                  </tr>
                </thead>
                <tbody>
                  <xsl:for-each select="sm:urlset/sm:url">
                    <xsl:sort select="sm:priority" order="descending" data-type="number" />
                    <tr>
                      <td class="loc"><a href="{sm:loc}"><xsl:value-of select="sm:loc" /></a></td>
                      <td class="meta hide-sm"><xsl:value-of select="sm:lastmod" /></td>
                      <td class="hide-sm"><span class="tag"><xsl:value-of select="sm:changefreq" /></span></td>
                      <td class="meta"><xsl:value-of select="sm:priority" /></td>
                      <td class="images hide-sm">
                        <xsl:choose>
                          <xsl:when test="count(image:image) &gt; 0">
                            <xsl:value-of select="count(image:image)" />
                          </xsl:when>
                          <xsl:otherwise><span class="meta">&#8212;</span></xsl:otherwise>
                        </xsl:choose>
                      </td>
                    </tr>
                  </xsl:for-each>
                </tbody>
              </table>
            </div>

            <div class="foot-meta">
              <span>Machine-readable: <a href="/sitemap.xml">/sitemap.xml</a></span>
              <span>Declared in <a href="/robots.txt">/robots.txt</a></span>
            </div>
          </div>
        </main>

        <footer class="site-footer">
          <div class="wrap footer-inner">
            <div class="footer-left">
              <span class="footer-brand">Sanskar Man Pradhan</span>
              <span class="footer-copy">&#169; 2026 &#183; Lalitpur, Nepal</span>
            </div>
            <div class="footer-right">
              <a href="/blog/index.html">Journal</a>
              <a href="https://github.com/Sanskarpra07" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/in/sanskar-pradhan-246622282/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="mailto:pradhansanskar86@gmail.com">Email</a>
            </div>
          </div>
        </footer>

        <script><![CDATA[
          (function(){
            var btn = document.getElementById('theme-toggle');
            var root = document.documentElement;
            var meta = document.querySelector('meta[name="theme-color"]');
            var svg = btn ? btn.querySelector('svg') : null;
            var sun = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M4.22 4.22l1.77 1.77M17.01 17.01l1.77 1.77M2 12h2.5M19.5 12H22M4.22 19.78l1.77-1.77M17.01 6.99l1.77-1.77"/>';
            var moon = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
            function apply(t){
              root.setAttribute('data-theme', t);
              if (meta) meta.setAttribute('content', t === 'dark' ? '#111110' : '#f7f7f4');
              if (btn) btn.setAttribute('aria-pressed', String(t === 'dark'));
              if (svg) svg.innerHTML = t === 'dark' ? moon : sun;
            }
            apply(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
            if (btn) btn.addEventListener('click', function(){
              var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
              apply(next);
              try { localStorage.setItem('theme', next); } catch (e) {}
            });
          })();
        ]]></script>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
