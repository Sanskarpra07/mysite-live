# Sanskar Man Pradhan — Interactive 3D Portfolio

Live at [www.sanskarmanpradhan.com.np](https://www.sanskarmanpradhan.com.np/).

An interactive isometric 3D circuit-board portfolio built with vanilla **Three.js**, **ES Modules**, and synthesized **Web Audio API** sound cues — zero build step required for instant GitHub Pages deployment.

## Stations
1. **Website Support** — Website launch & technical support + interactive Website Go-Live, Email Configuration, and Backup & Technical Support tabs.
2. **Works** — Selected projects including MegaFoot Shoe Store, Medical IMS, and Daura & Co.
3. **Contact** — Direct channels and validated Formspree contact form.
4. **Experience** — Longtail e-Media, Mega College (BCA), and independent web work.
5. **Skills** — Interactive toggleable capabilities loadout.
6. **Resume** — Highlights and direct CV PDF download.
7. **About Me** — Profile, coordinates, and live Lalitpur clock (UTC+5:45).

## Controls
- **Click** any 3D monument or corner-bracket label to inspect its dossier.
- **Drag** to orbit · **Scroll** to zoom.
- **Keys** `1–7` jump to stations · `←`/`→` cycle · `Esc` close · `R` reset camera.
- Toggle **High Quality**, **Sound Effects**, and **Light / Dark Mode** from the HUD.

## Structure
- `index.html` — Shell, HUD, boot intro, drawer dialog, and fallback view
- `styles.css` — Dark/light theme tokens, corner-bracket labels, and responsive layout
- `js/scene.js` — Three.js isometric circuit board, 7 monuments, traces, and pulses
- `js/app.js` — Dossier rendering, exploration tracker, controls, and form handling
- `js/data.js` — Portfolio content and station definitions
- `js/sound.js` — Synthesized Web Audio API interface cues
- `assets/vendor/three.min.js` — Self-hosted Three.js library
- `shoe-store/` — Live MegaFoot storefront demo
