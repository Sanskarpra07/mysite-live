<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sm="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <xsl:output method="html" encoding="UTF-8" indent="yes" doctype-system="about:legacy-compat" />

  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="noindex" />
        <meta name="theme-color" content="#f7f4ed" />
        <link rel="icon" type="image/svg+xml" href="/assets/icons/favicon.svg" />
        <link rel="icon" type="image/png" sizes="32x32" href="/assets/icons/favicon-32x32.png" />
        <title>Sitemap | Sanskar Man Pradhan</title>
        <style>
          :root {
            --paper: #f7f4ed;
            --paper-2: #efeae0;
            --ink: #1c1a17;
            --ink-soft: #48443d;
            --muted: #6b645a;
            --rule: #d9d3c7;
            --accent: #a34b2c;
            --accent-wash: #f0e2d8;
            --surface: #ffffff;
            --serif: 'Iowan Old Style', 'Palatino Linotype', 'Book Antiqua', Georgia, serif;
            --sans: Inter, 'Inter Fallback', system-ui, -apple-system, sans-serif;
            --mono: 'JetBrains Mono', 'JetBrains Mono Fallback', ui-monospace, Menlo, monospace;
            --container: 1100px;
          }
          @media (prefers-color-scheme: dark) {
            :root {
              --paper: #171613; --paper-2: #201e1a; --ink: #f2ede3; --ink-soft: #cfc8bb;
              --muted: #9a9285; --rule: #35322c; --accent: #d97a51; --accent-wash: #2b211b; --surface: #1c1a17;
            }
          }
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body {
            font-family: var(--sans); background: var(--paper); color: var(--ink);
            line-height: 1.6; min-height: 100vh; -webkit-font-smoothing: antialiased;
          }
          a { color: inherit; text-decoration: none; }
          .wrap { max-width: var(--container); margin: 0 auto; padding: 0 clamp(18px, 4vw, 32px); }

          .site-header { border-bottom: 1px solid var(--rule); background: var(--paper); }
          .mast { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; padding: 18px 0; flex-wrap: wrap; }
          .brand { display: flex; align-items: baseline; gap: 14px; }
          .brand-mark { font-family: var(--mono); font-size: 0.72rem; font-weight: 600; letter-spacing: 0.18em; color: var(--accent); }
          .brand-name { font-family: var(--serif); font-size: 1.1rem; color: var(--ink); letter-spacing: -0.01em; }
          .mast-nav { display: flex; gap: 18px; font-family: var(--mono); font-size: 0.72rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); }
          .mast-nav a:hover { color: var(--accent); }
          .mast-nav .active { color: var(--ink); }

          main { padding: clamp(40px, 6vw, 80px) 0 64px; }
          .eyebrow { font-family: var(--mono); font-size: 0.72rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--accent); margin-bottom: 14px; display: flex; align-items: center; gap: 12px; }
          .eyebrow::before { content: ""; width: 28px; height: 1px; background: var(--accent); flex: 0 0 auto; }
          h1 { font-family: var(--serif); font-size: clamp(2rem, 5vw, 3.4rem); font-weight: 400; line-height: 1.1; letter-spacing: -0.02em; color: var(--ink); margin-bottom: 14px; }
          .lede { font-size: 1rem; color: var(--ink-soft); max-width: 640px; margin-bottom: 32px; }
          .lede code { font-family: var(--mono); font-size: 0.88em; color: var(--muted); }

          .table-card { border: 1px solid var(--rule); background: var(--surface); overflow-x: auto; }
          table { width: 100%; border-collapse: collapse; min-width: 620px; }
          th {
            text-align: left; font-family: var(--mono); font-size: 0.68rem; font-weight: 600;
            letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted);
            padding: 14px 18px; border-bottom: 1px solid var(--rule); background: var(--paper-2);
          }
          td { padding: 14px 18px; font-size: 0.9rem; border-bottom: 1px solid var(--rule); vertical-align: top; }
          tr:last-child td { border-bottom: none; }
          tbody tr:hover { background: var(--paper); }
          .loc a { font-family: var(--mono); font-size: 0.8rem; color: var(--ink-soft); word-break: break-word; text-decoration: underline; text-decoration-color: var(--rule); text-underline-offset: 3px; }
          .loc a:hover { color: var(--accent); text-decoration-color: var(--accent); }
          .meta { font-family: var(--mono); font-size: 0.78rem; color: var(--muted); white-space: nowrap; }
          .tag { display: inline-block; font-family: var(--mono); font-size: 0.68rem; letter-spacing: 0.04em; color: var(--accent); background: var(--accent-wash); padding: 3px 10px; border-radius: 2px; }
          .images { font-family: var(--mono); font-size: 0.75rem; color: var(--muted); }

          .foot { margin-top: 22px; padding-top: 18px; border-top: 1px solid var(--rule); display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; font-family: var(--mono); font-size: 0.72rem; color: var(--muted); }
          .foot a { color: var(--ink-soft); text-decoration: underline; text-decoration-color: var(--rule); text-underline-offset: 3px; }
          .foot a:hover { color: var(--accent); }
          @media (max-width: 700px) { .mast-nav { width: 100%; } .hide-sm { display: none; } }
        </style>
      </head>
      <body>
        <header class="site-header">
          <div class="wrap mast">
            <a class="brand" href="/" aria-label="Homepage">
              <span class="brand-mark">SMP</span>
              <span class="brand-name">Sanskar Man Pradhan</span>
            </a>
            <nav class="mast-nav" aria-label="Sitemap navigation">
              <a href="/">Home</a>
              <a href="/blog/index.html">Journal</a>
              <a class="active" href="/sitemap.xml">Sitemap</a>
            </nav>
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
                          <xsl:otherwise><span class="meta">-</span></xsl:otherwise>
                        </xsl:choose>
                      </td>
                    </tr>
                  </xsl:for-each>
                </tbody>
              </table>
            </div>

            <div class="foot">
              <span>Machine-readable: <a href="/sitemap.xml">/sitemap.xml</a></span>
              <span>Declared in <a href="/robots.txt">/robots.txt</a></span>
            </div>
          </div>
        </main>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
