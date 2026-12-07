#!/usr/bin/env bash
# Regenerate the minified CSS/JS assets.
# After running, bump the ?v= query strings in the HTML references.
set -euo pipefail
cd "$(dirname "$0")/.."

ESBUILD=(npx --yes esbuild@0.28.2)

js() {
  "${ESBUILD[@]}" "$1" --minify --target=es2018 --outfile="$2" --log-level=warning
}

css() {
  "${ESBUILD[@]}" "$1" --minify --outfile="$2" --log-level=warning
}

css css/home-editorial.css css/home-editorial.min.css
css css/site-editorial.css css/site-editorial.min.css
js js/main.js js/main.min.js
js js/analytics.js js/analytics.min.js
js js/mini-projects.js js/mini-projects.min.js
css shoe-store/assets/css/frontend.css shoe-store/assets/css/frontend.min.css
js shoe-store/assets/js/notify.js shoe-store/assets/js/notify.min.js

echo "Minified assets rebuilt."
