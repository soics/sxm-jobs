# Reference architecture, decision rules, budgets

## Folder tree (vanilla three.js + Vite)

```
project/
├─ AGENTS.md                 rules for any coding agent (CLAUDE.md contains only: @AGENTS.md)
├─ DESIGN.md                 the single design authority: concept, screenplay, tokens, motion curves, Security section
├─ LICENSES.md               every asset: source, author, licence, changes
├─ index.html                real HTML content first; <canvas> is an enhancement
├─ public/
│  ├─ poster/                AVIF/WebP stills (the LCP and the fallback)
│  ├─ models/                *.glb after optimisation only (sources live in assets-src/)
│  ├─ textures/              *.ktx2 / *.webp
│  ├─ audio/                 *.webm (Opus) + *.m4a (AAC) fallback, short loops
│  └─ decoders/              self-hosted draco/, basis/ (keeps CSP strict)
├─ assets-src/               .blend, PSD, raw WAV (git LFS or outside the repo)
├─ scripts/
│  ├─ compress.mjs           per-asset presets (gltf-transform, toktx, sharp)
│  └─ contact-sheet.mjs      headless camera path → screenshots → one image
├─ src/
│  ├─ main.js                feature gate → import('./experience/index.js') after first paint
│  ├─ gate.js                canRun3D(), tier pick, Save-Data, reduced motion
│  ├─ dom/                   HTML-side UI: overlay, skip, sound toggle, lite toggle
│  └─ experience/
│     ├─ index.js            create renderer, ticker, director; dispose on pagehide
│     ├─ Ticker.js           one loop, priorities, delta clamp, pause when hidden
│     ├─ Quality.js          start tier + frame-time controller with hysteresis
│     ├─ Director.js         scene segments: enter / scrub(p) / update(dt) / teardown
│     ├─ scenes/             one folder per segment
│     ├─ materials/          TSL or GLSL, one file per material
│     ├─ audio/              AudioContext graph, opt-in, scheduler
│     ├─ loaders.js          GLTF + KTX2 + Draco/Meshopt with self-hosted decoders
│     ├─ warmup.js           compileAsync / hidden render before first reveal
│     └─ debug/              Tweakpane, stats-gl; loaded only on #debug
└─ tests/
   ├─ e2e.spec.js            Playwright: no-JS, reduced motion, Save-Data, keyboard, 360px
   └─ a11y.spec.js           axe on every template
```

## Decision rules

| Question | Choose | Because |
|---|---|---|
| Vanilla three vs R3F vs OGL | **Vanilla three** when the site is otherwise vanilla or multi-page. **R3F** only when the DOM side is already React and the team knows it. **OGL** for 2D/2.5D image and shader work | R3F adds React to every page; OGL is about 30 KB but has no loaders, physics or post ecosystem |
| WebGPU vs WebGL | **Heavy scenes** (compute, many passes, TSL node graphs): `three/webgpu` (`WebGPURenderer`), which falls back to WebGL2 by itself; write materials in **TSL**. **A light hero under a tight JS budget:** plain `three` + `WebGLRenderer` + GLSL `ShaderMaterial` | Measured 14 Dec 2026 (three 0.187, esbuild, minified + gzip -9, minimal scene): WebGL path **129 KB**, WebGPU path **217 KB**; GSAP + ScrollTrigger + Lenis add **49 KB**. Test the WebGL2 fallback explicitly if you use WebGPU, since Safari and Firefox users often get it |
| Post-processing | WebGPU: `RenderPipeline` + TSL nodes. WebGL-only: `postprocessing` | `RenderPipeline` replaced `PostProcessing` in r183+ |
| Scroll | Native scroll + ScrollTrigger (+ Lenis for inertia) unless there's no document | Keeps keyboard, anchors and screen readers working |
| Physics | None, then Rapier (3D, many bodies), cannon-es (simple), Matter.js (2D) | Most scroll stories need springs, not physics |
| Audio | Raw Web Audio for a few loops and filters; Howler for many samples and sprites; Tone.js for music and synthesis | Smallest tool that does the job |
| Camera authoring | Named keyframes in code, or Theatre.js when there are many shots | Keyframes are diffable; Theatre is faster to tune by eye |
| Models | Blender (+ the Blender MCP for scripted work), CC0 sources, or licensed AI models (Meshy/Tripo) after cleanup | Licence must be recorded |
| Video instead of 3D | Scroll-scrubbed video (short GOP, `-g 8`) when the shot is fixed and nothing needs to react | Cheaper and more reliable than real-time; heavier to download |

## Budgets (default; tighten per project)

| Gate | Target |
|---|---|
| Before first interaction | ≤ 3 MB transferred (≤ 600 KB on phones for a hero that isn't the product) |
| Total streamed | ≤ 10 MB |
| JS for the experience | ≤ 300 KB gzip including three, GSAP and Lenis, loaded after first paint |
| Frame rate | 60 fps desktop; ≥ 50 fps mid Android with adaptive quality on |
| Long tasks after interactive | none > 100 ms |
| INP | ≤ 200 ms |
| LCP / CLS | ≤ 2.5 s / < 0.05, measured on the HTML poster, never the canvas |
| Accessibility | axe 0 violations on the DOM layer, keyboard reachable, reduced-motion path |
| SEO | Real HTML content and links; JSON-LD where relevant |
| Console | 0 errors, 0 CSP violations |
