# Assets and licences

All runtime files are served locally. The site makes no font or image requests to third parties.

| Asset | Origin and changes | Licence |
|---|---|---|
| Unbounded (variable, wght 200 to 900) | The Unbounded Project Authors (github.com/googlefonts/unbounded), WOFF2. Wordmark and display type. | SIL OFL 1.1 in web/fonts/OFL-Unbounded.txt. |
| Geist (variable, wght 100 to 900) | The Geist Project Authors (github.com/vercel/geist-font), WOFF2. Body and interface text. | SIL OFL 1.1 in web/fonts/OFL-Geist.txt. |
| Category icons | Original drawings made for this site (round 2, 14 Dec 2026). | Ours. Any remaining Lucide icons keep the ISC and MIT notices in web/icons/LICENSE. |
| Shore, save, check and arrow icons; footer panorama (web/panorama.svg) | Original SVG paths for SXM Jobs. | Original project artwork. |
| three 0.187.0 | three.js authors, bundled into web/hero by Vite (only the classes the hero imports). | MIT. |
| GSAP 3.15.1 with ScrollTrigger | GreenSock (Webflow), bundled into web/hero. | GSAP Standard "no charge" licence (https://gsap.com/standard-license), free for commercial use. |
| Lenis 1.3.30 | darkroom.engineering, bundled into web/hero. | MIT. |
| Tweakpane 4.0.5 | Hiroki Kokubun, loaded only with #debug. | MIT. |
| Hero scene and poster | Original: the jet and the Maho diorama are modelled in Blender by our own scripts (tools/hero/airliner.py, maho.py, shadow.py, flight.py) and shaded in src/hero/scene.js. The poster is a render of that scene (tools/hero/poster.mjs). | Original project artwork. |
| St. Martin ridge lines | Elevation profiles in tools/hero/maho-ridges.json are derived from USGS SRTM data via Mapzen terrain tiles (https://github.com/tilezen/joerd/blob/master/docs/attribution.md#srtm), compressed and smoothed for the miniature. | SRTM is public domain (USGS). |
| Landing sound | Synthesised in the browser by src/hero/story.js (Web Audio noise and filters); no recordings. | Original. |
| glTF Transform 4.5.1 | Don McCurdy, used only at build time by tools/hero/pack.mjs. | MIT. |
