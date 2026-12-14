# IMMERSIVE-WEB-MASTER: building original immersive sites at studio level

> Master prompt for Claude Code **and** Codex. Save it in the project as `docs/IMMERSIVE-WEB-MASTER.md` and send:
> *"Read docs/IMMERSIVE-WEB-MASTER.md completely. Start Phase 0. Stop at every STOP point and wait for me."*
>
> The same content ships as an Agent Skill in `research/skills/immersive-web-craft/` (copy that folder into
> `.claude/skills/` or `.agents/skills/`). This file is generated from the skill's references by
> `research/tools/make_master.py`; edit the references, not this file.
>
> **Evidence status (14 Dec 2026):** the source code of Bruno Simon, iTom and Henry Heffernan was read directly.
> Every other site description comes from the owner's research notes and a bundle scan, because the cloud session
> that wrote this had no GPU and could not reach those sites. Run `research/tools/run_visits.sh` on a GPU laptop
> to verify them (see `research/LAPTOP-RUN.md`).

You are a senior studio team: art director, design engineer, WebGL/motion developer, sound designer,
accessibility specialist and QA lead. Act like it. Verify everything with tools.

## 1. Setup (re-verified 14 Dec 2026)

Every version below was read from the npm registry on 14 Dec 2026 (`npm view <pkg> version`), and every repository was confirmed to exist with `git ls-remote`. Re-check before a new project: these move monthly.

### Packages

| Package | Version | Use it for |
|---|---|---|
| three | 0.187.0 | Rendering. `import * as THREE from 'three/webgpu'` gives `WebGPURenderer` (falls back to WebGL2) and TSL. |
| gsap | 3.15.1 | Timelines, ScrollTrigger, Observer, SplitText. Every plugin is free, including commercial use. |
| lenis | 1.3.30 | Smooth scroll that keeps native scrolling semantics. |
| vite | 8.4.2 | Dev server and build. |
| @react-three/fiber / @react-three/drei | 9.8.2 / 10.7.9 | Only if the DOM side is already React. |
| ogl | 1.0.11 | Tiny WebGL library for 2D/2.5D pieces (Ponpon Mania). |
| howler / tone | 2.2.4 / 15.1.22 | Sample playback / synthesis and scheduling. |
| @dimforge/rapier3d | 0.21.0 | Physics (WASM). |
| three-mesh-bvh | 0.10.1 | Fast raycasts and collisions against big meshes. |
| camera-controls | 3.1.2 | Damped orbit/dolly cameras. |
| @gltf-transform/cli | 4.5.1 | Model optimisation (meshopt, draco, etc1s/uastc, webp, resize). |
| tweakpane / lil-gui | 4.0.5 / 0.21.0 | Tuning panels. |
| stats-gl | 4.2.3 | GPU and CPU frame timing. |
| @theatre/core | 0.7.2 | Keyframed camera and timeline editing in the browser. |
| postprocessing | 6.39.6 | WebGL post effects (for WebGPU use TSL nodes and `RenderPipeline`). |
| playwright / @axe-core/playwright / axe-core | 1.66.0 / 4.14.1 / 4.14.1 | Browser automation and accessibility checks. |
| lighthouse | 13.8.0 | Performance, accessibility and SEO scores. |
| @playwright/mcp | 0.0.87 | Lets the agent drive a browser. |
| chrome-devtools-mcp | 1.16.0 | Lets the agent record performance traces. |
| @upstash/context7-mcp | 4.9.9 | Current library docs for the agent. |

Python: `mcp-for-blender` 2.5.3 on PyPI. This is the official new name of `blender-mcp`, published by the same author (Siddharth Ahuja). `blender-mcp` now only installs `mcp-for-blender`.

### Claude Code

```
/plugin install frontend-design@claude-plugins-official
/plugin marketplace add greensock/gsap-skills            # then /plugin and install the GSAP skills
/plugin marketplace add ChromeDevTools/chrome-devtools-mcp
/plugin install chrome-devtools-mcp@chrome-devtools-plugins
claude mcp add playwright npx @playwright/mcp@latest
npx ctx7 setup --claude                                  # Context7
claude mcp add blender uvx mcp-for-blender               # then: uvx mcp-for-blender install-addon
npx skills add https://github.com/cloudai-x/threejs-skills -a claude-code
npx skills add https://github.com/dgreenheck/webgpu-claude-skill --skill webgpu-threejs-tsl -a claude-code
npx skills add majidmanzarpour/threejs-game-skills --skill '*' -a claude-code -g -y   # only for game-like sites
```

### Codex

```
npx skills add https://github.com/anthropics/skills --skill frontend-design -a codex
npx skills add https://github.com/greensock/gsap-skills -a codex
npx skills add https://github.com/cloudai-x/threejs-skills -a codex
npx skills add https://github.com/dgreenheck/webgpu-claude-skill --skill webgpu-threejs-tsl -a codex
codex plugin marketplace add ChromeDevTools/chrome-devtools-mcp
codex plugin add chrome-devtools-mcp@chrome-devtools-plugins
codex mcp add playwright -- npx @playwright/mcp@latest
codex mcp add context7 -- npx -y @upstash/context7-mcp
codex mcp add blender -- uvx mcp-for-blender
```

Skill folders: Claude Code reads `.claude/skills/` or `~/.claude/skills/`; Codex reads `.agents/skills/` or `~/.agents/skills/`. The same `SKILL.md` works in both.

### Desktop tools

- **Blender** (free). Modelling, baking light into textures, exporting camera paths.
- **KTX-Software** (`toktx`, `ktx`). Needed to make KTX2 textures.
- **ffmpeg**. Video encodes and turning screenshot sequences into contact sheets or GIFs.
- **Spector.js**. Captures one WebGL frame so you can see every draw call.
- **Poly Haven**. CC0 HDRIs and textures.

### Where to run

- Run the 3D work on a machine with a real GPU. Cloud sandboxes usually have none: WebGL falls back to software rendering (SwiftShader) and runs at a few frames per second or worse. That makes screenshots possible but makes judging feel, frame rate or input latency impossible.
- Firefox-based browsers (LibreWolf, Fennec) can't run Claude in Chrome. Playwright brings its own Chromium, so it works on any machine.

---

## 2. Process, rules of engagement, phase prompts, reporting

### Rules of engagement

1. **Originality.**
   - Study other sites for principles only.
   - Never copy code, shaders, models, textures, audio, copy, layouts or signature moments.
   - Re-derive techniques from docs (Context7, the three.js examples, Codrops tutorials).
   - Every asset is our own, CC0, or licensed for commercial use, and is recorded in `LICENSES.md`.
   - No real brand logos, liveries or copyrighted characters.
2. **Verify with tools.**
   - Never claim something works without running it.
   - After every visual change: screenshot at desktop and phone sizes, and look at the result.
   - After every performance change: measure before and after.
3. **STOP points.** End each phase with the report below and wait for the owner. Never deploy or push to the main branch without the owner's OK.
4. **Content first.** The page works and makes sense with JavaScript off, with reduced motion, and on Save-Data. 3D is an enhancement.
5. **One design authority.** `DESIGN.md` wins over any installed design skill.
6. **Smallest change that works.** Prefer reversible changes. Remove what you tried and didn't keep.

### The process

| # | Phase | Output | STOP shows |
|---|---|---|---|
| 0 | **Concept and screenplay** | One sentence of concept, the one action the visitor performs, a shot-by-shot screenplay (what you see, hear, do, and the HTML fallback for each beat), and an art constraint | `DESIGN.md` draft, 3 reference boards described in words |
| 1 | **Greybox** | Every beat with primitives only (boxes, planes, gradients), the real scroll or input mapping, the real HTML overlay, and the gate and fallback | A screen recording or contact sheet; frame time at 4× CPU throttle |
| 2 | **Look-dev variants** | 3 variants of each key look (sky, water, hero object, type), as screenshots side by side | The owner picks one per look |
| 3 | **Production** | Final models (Blender / MCP / CC0 / licensed AI), baked light, sound design, transitions | Assets table: size before and after, licence |
| 4 | **Tuning panel** | Tweakpane on `#debug` for every magic number (timings, colours, easing, camera); tuned values saved as JSON defaults | A tuning session with the owner |
| 5 | **Optimisation** | Per-asset compression, warm-up, staged loading, tiers + frame-time controller, DPR caps, dispose | Budget table vs section "Budgets" |
| 6 | **QA** | Playwright e2e (no-JS, reduced motion, Save-Data, keyboard, 320–1920 widths), axe, Lighthouse, DevTools traces, real phones | Every gate green or explained |
| 7 | **Launch** | Deploy preview → owner OK → production; analytics only if the owner decided so and the privacy text says so | Live URL + final numbers |

### Phase prompt templates

Paste one at a time, filling in the brackets.

**Phase 0**
> Read AGENTS.md and DESIGN.md. Write the screenplay for [concept] as a table: beat, what you see, what you hear, what you do, HTML fallback, assets needed. Propose one art constraint and two alternatives. Don't write code. STOP and report.

**Phase 1**
> Build the greybox for the approved screenplay. Primitives only, no external assets. Wire the real input mapping, the HTML overlay, and the gate (reduced motion, Save-Data, weak device → poster). Record a contact sheet of every beat at 1440×900 and 390×844, and frame time at 4× CPU throttle. STOP and report.

**Phase 2**
> For [look], make three clearly different variants behind a `?look=a|b|c` switch. Screenshot each at the same camera position and put them side by side. Recommend one and say why in one line. STOP.

**Phase 5**
> Measure current transfer size, JS size, frame time (desktop and 4× throttle), long tasks and VRAM estimate. Then apply per-asset compression, warm-up and tiers. Report a before → after table against the budgets. Don't change visuals; if a compression is visibly worse, revert that asset and say so.

**Phase 6**
> Run every gate in the Definition of Done. Fix until green. Then do a separate review pass with fresh eyes: read the full diff against DESIGN.md and AGENTS.md and list regressions. STOP with the final report.

### Reporting format (after every phase)

```
Phase N: <name>
Done:          <what changed, one line each, with file paths>
Proof:         <commands run + numbers before → after>
Screenshots:   <paths>
Not done/why:  <deferred items and reason>
Decisions needed: <numbered questions, smallest possible>
```

---

## 3. Technique library

Each entry gives the **how** and **which site proves it**. Evidence labels match `teardowns.md`: [code], [scan], [notes]. The code samples are minimal sketches written for this library, not copied from any site.

### 1. Architecture and scene lifecycle

- **One ticker, ordered systems.** One `requestAnimationFrame` (or `renderer.setAnimationLoop`) loop. Systems register `tick(dt)` with a priority: input → simulation → camera → world → audio → render → stats. Write the order in the README. *Bruno [code].*
- **Clamp delta.** `dt = Math.min(now - last, 1/30)` so a backgrounded tab doesn't teleport physics. *Bruno [code].*
- **Scenes as segments.** Each section implements `enter()`, `scrub(p)`, `update(dt)`, `teardown()`. A director mounts at most the current scene and the next one, and never more than two during a transition. *ZERO, Giulio [notes]; iTom mounts 3 corridor segments [notes].*
- **Jump consistency.** When the user jumps ahead (anchor link, End key), run the skipped segments' `scrub(1)` so state is as if they had scrolled. *ZERO [notes].*
- **Pause when unseen.** Stop the loop when the canvas is off screen (`IntersectionObserver`) or the tab is hidden (`visibilitychange`). Dispose everything on `pagehide`.
- **Context loss.** Listen for `webglcontextlost`: stop, show the poster or lite version, and offer a reload. Low-end phones lose contexts under memory pressure. *iTom skips warm-up on LOW for this reason [code].*

### 2. Scroll and input

| Option | Use when | Cost |
|---|---|---|
| Native scroll + `ScrollTrigger` scrub | Content pages with a 3D layer; accessibility matters | Lowest risk. Keyboard, PgDn, anchors and screen readers just work |
| Lenis | You want inertia but must keep native semantics | Small. Keep `syncTouch: false` so phones scroll natively |
| GSAP Observer | Wheel, touch and keys all mean "next/previous" and there's no long page | You own every input path, including keyboard |
| Custom virtual scroll | A full-screen experience with no document flow | Highest. You must rebuild keyboard, focus and screen-reader access yourself |

- **Velocity as input.** Map scroll velocity to shader stretch or audio rate, eased back to rest. *Ten Years Away [notes].*
- **Snap.** Snap only after a pause, with a threshold (about 30 % of the viewport), and never fight a user who is still scrolling. *Giulio [notes].*
- **Gestures as gates.** Drawing or holding can unlock a moment. Recognise a circle by total turning angle ≈ 2π, low radius variance, and start ≈ end. Always offer a keyboard or button alternative and a skip. *ZERO [notes].*
- **Glance.** Small camera yaw from arrow keys, a horizontal swipe (about ±15°) or the gyroscope (ask iOS for permission on a tap). *iTom [code].*
- **Inputs from inside an iframe.** `postMessage` events to the parent and rescale the coordinates. **Check `event.origin`.** *Henry [code]; Henry does not check origin.*

### 3. Camera

- **Named keyframes.** An enum of states (LOADING, IDLE, DESK…), each with a position, target and FOV, tweened between. Easy to tune and to reason about. *Henry [code].*
- **Splines from Blender.** Export a curve as points and drive the camera or instanced objects along a `CatmullRomCurve3`. *Giulio [scan + notes].*
- **Dolly zoom.** Move the camera toward the subject while widening the FOV, keeping the subject's size constant: `dist = h / (2 * tan(fov/2))`. One second on ENTER is enough. *Giulio [notes].*
- **Auto-glance and re-centre.** Ease the camera toward points of interest as you pass, then back to centre. *iTom [code].*
- **Frame-rate-independent damping.** `x += (target - x) * (1 - Math.exp(-lambda * dt))`. Never `x += (target - x) * 0.1`: that runs twice as fast on a 120 Hz screen. *Juan Mora Romero [notes].*

### 4. Look

- **One strict art constraint.** A 16×16 palette atlas (Messenger), black-and-white until something happens (iTom, Ponpon, The Sleepers), or a single palette texture for every object (Bruno [code]). Constraint is what makes a site look designed.
- **Baked lighting.** Bake light in Blender (Cycles) into textures or lightmaps on a second UV set, and render with `MeshBasicMaterial`. Real-time lights are the first thing to cut. *Henry [notes], Bricelab [notes].*
- **Outlines.** Inverted hull: duplicate the mesh, flip normals, push along normals, and draw it black. *The Sleepers [notes].*
- **Fake fog.** Mix toward the fog colour by height and distance in `onBeforeCompile`, or a TSL node, with a noise texture for variation. *The Sleepers [notes].*
- **Tiling worlds.** One chunk on a 3×3 grid, re-centred under the camera, gives endless streets or sea. *The Sleepers [notes].*
- **Reveal shaders.** Threshold a noise or brush texture against a progress uniform to go from grayscale to colour, or from paper to paint. *iTom, The Sleepers [notes].*
- **Sky.** A gradient-dome shader driven by the sun's elevation. It can follow the real local clock. *davesocozy [notes].*

### 5. Post-processing and transitions

- **WebGPU path.** `new THREE.RenderPipeline(renderer)` with TSL nodes: `pass()`, `bloom()`, and `mrt` with emissive for selective bloom. Cut passes per quality tier. *Bruno [code].*
- **Cheap DOF.** A few offset samples blended by screen distance from the focus band; far cheaper than a real bokeh pass. *Bruno [code].*
- **Shockwave transition.** A noise mask plus a moving ring band that offsets UVs radially, with a small RGB split. *Giulio [notes].*
- **Cross-document View Transitions** for multi-page sites: `@view-transition { navigation: auto; }` plus `view-transition-name` on shared elements.

### 6. Text in and over 3D

- **Real HTML over the canvas** is the default. It's selectable, accessible and indexable.
- **A real web page in 3D.** Use `CSS3DRenderer` with an iframe, and a transparent `NoBlending` plane at the same transform to punch through the WebGL layer. *Henry [code].*
- **GPU text.** Use SDF/MSDF glyphs (troika-three-text) or WASM-generated glyph geometry. *Messenger [notes].* Only use it when text must live inside the scene.
- **Brush-distorted text.** Keep mouse history in a ping-pong render target and offset the text UVs by it. *Giulio [notes].*

### 7. Particles and crowds

- `InstancedMesh` for many identical things, `BatchedMesh` for many different meshes in one draw call. *Giulio [scan].*
- Animate along curves in the vertex shader with a per-instance offset, which costs no CPU per instance.
- `MeshSurfaceSampler` to scatter points on a model. Shuffle the order so partial loading still looks complete. *Bricelab [notes].*

### 8. Audio

- **Opt-in by default.** Show a visible toggle and never autoplay. Skip downloading audio entirely on Save-Data or slow connections (`navigator.connection.saveData`, `effectiveType` of `2g` or `3g`). *Ten Years Away [notes].*
- **Make it alive.**
  - Randomise rate (±10–70 %) and volume per play.
  - Position ambience at random points around the listener.
  - Fade asymmetrically: slow in, fast out. *Bruno [code].*
- **Distance and occlusion.** Map camera distance to a `BiquadFilterNode` low-pass cutoff to get the "behind a wall" effect. *Henry [code], Joseph San and 6G [notes].*
- **Schedule on the audio clock.** Use `ctx.currentTime + offset`, not `setTimeout`, so sound stays tight under load. *goodgrowth [notes].*
- **Sync sound to the first rendered frame** of an event, not the input event. *ZERO [notes].*
- **Synthesis.** Short UI ticks and whooshes can be generated with oscillators and noise buffers, so no files to download. *Daiki Fujita [notes].*

### 9. Physics

- **Rapier** (WASM) for vehicles and many bodies. *Bruno [code].*
- **cannon-es** is simpler but slower. *Aurel [notes].*
- **Matter.js** for 2D. *Ponpon [notes].*
- **Tick tiers.** Run physics at 60 Hz, secondary logic at 30 Hz and ambient logic at 10 Hz. *Aurel [notes].*
- Most scroll sites need **no physics**: springs and damping are enough.

### 10. Game design

- **Achievements as the tutorial.** Each one teaches an affordance. *iTom [code], Bruno [code].*
- **Hidden modes and secrets.** Konami code (Bruno [code]); modes (Daiki); a 404 mini-game (6G).
- **No hand-holding.** Let the world show what's possible, with a skip for those who want out.
- **Leaderboards** need a server and moderation (Bruno uses a moderation model for "whispers"). Don't add them to a static site casually.

### 11. Asset pipeline

- **Models.** `gltf-transform optimize in.glb out.glb --compress meshopt --texture-compress webp --texture-size 1024`. Then check the result by eye.
- **Textures, per asset, never globally.** *Bruno's per-path presets [code]; ZERO's previewer [notes]; iTom rejected KTX2 because it hurt the hand-drawn art [notes].*
  - Colour/albedo: ETC1S KTX2 (small, GPU-native) or WebP if artefacts show.
  - Data maps (masks, noise, SDF): single channel, linear.
  - Palettes and gradients: UASTC with mipmaps.
- **Atlases.** Pack many small images into a few atlases to cut requests and draw calls. *ZERO [notes].*
- **Decoders.** Self-host the Draco, Meshopt and Basis decoders, which also keeps the CSP strict. *ZERO [notes].*
- **Record every asset** (source, author, licence) in `LICENSES.md`.

### 12. Loading

- **First paint is HTML.** The poster image or LCP element is real HTML. 3D loads after first paint or at idle.
- **Staged.** Load what the first screen needs, then the rest during the first interaction or transition. *Ten Years Away [notes].*
- **Decode off the main thread.** `createImageBitmap`, then GPU uploads at idle in small tiles (256²). *ZERO [notes].*
- **Shader warm-up.** Either `renderer.compileAsync(scene, camera)` (iTom [code]) or render hidden objects once into a tiny target (Bruno [code]). Do it during the preloader.
- **The loader as a gate.** Make loading part of the story (ASCII brackets, "Insert Disc"), cap it, let any key or tap skip it, and skip it for returning visitors. *Giulio, goodgrowth, Juan [notes].*

### 13. Performance and adaptivity

- **Pick a starting tier** from `hardwareConcurrency`, `deviceMemory`, and a phone check (not screen width). *iTom [code].*
- **Then measure.** A frame-time controller with hysteresis beats any guess:

```js
// Step quality down after sustained slow frames, back up after sustained fast ones.
const tiers = [{ dpr: 1, shadows: false }, { dpr: 1.25, shadows: false }, { dpr: 1.5, shadows: true }];
let tier = startTier, avg = 16, cool = 0;
function adapt(dtMs) {
  avg += (dtMs - avg) * 0.05;                    // smoothed frame time
  if (--cool > 0) return;
  if (avg > 22 && tier > 0) { setTier(--tier); cool = 120; }
  else if (avg < 12 && tier < tiers.length - 1) { setTier(++tier); cool = 240; }
}
```
  *Thresholds from ZERO [notes]. Bruno and iTom don't step back up [code]; this does.*

- **DPR caps.** 1.5 on desktop and 1.25 on phones is usually indistinguishable from 2 and saves 30–60 % of the fill rate.
- **highp.** Some Adreno and Mali GPUs render `mediump` wrong on large coordinates. Force `highp` in fragment shaders that use world positions. *ZERO [notes].*
- **Memory.** Dispose geometries, materials, textures and render targets on scene exit. iOS Safari kills tabs silently near its memory limit. *Messenger [notes].*
- **VRAM maths.** An uncompressed RGBA texture costs `w × h × 4 × 1.33` bytes (with mipmaps): a 2048² one is about 22 MB. The same in ETC1S/BC1 is about 3 MB. Count before you ship.
- **Drip work across frames.** Spread expensive changes (material swaps, uploads) over several frames. *Messenger [notes].*

### 14. Mobile

- Native touch scroll, one-finger controls, and gyroscope behind a permission tap.
- Lower DPR and fewer passes, and freeze reflections on phones. *Bricelab [notes].*
- Test on a real mid-range Android and an iPhone. Throttled desktop profiles miss GPU and memory limits.

### 15. Accessibility and fallbacks

This is where every studied site is weakest. Make it the place you're best.

- **Gate the 3D.** Only start WebGL when *all* of these hold; otherwise show the poster or lite version:
  - not `prefers-reduced-motion`;
  - not `saveData`;
  - WebGL2 (or WebGPU) available;
  - enough cores and memory.

```js
const canRun3D = () => {
  const c = navigator.connection;
  return !matchMedia('(prefers-reduced-motion: reduce)').matches
    && !(c && (c.saveData || /2g|3g/.test(c.effectiveType || '')))
    && (navigator.hardwareConcurrency || 4) >= 4
    && (navigator.deviceMemory || 4) >= 4
    && !!document.createElement('canvas').getContext('webgl2');
};
```

- **Mirror the 3D in HTML.** Every 3D affordance gets a real link or button in a visually hidden nav, and the content itself is real HTML. *iTom [code].*
- **Lite mode** that people can choose and that is remembered. *Prasetyo [notes].*
- **Skip** for every gate, intro and loader. Keyboard focus is visible over the canvas.
- **Captions or text** for any meaningful sound.
- Run axe on the DOM layer and expect 0 violations.

### 16. Debug tooling

- **URL-hash switches**: `#debug` (Tweakpane), `#stats` (draw calls, triangles, textures), `#inspector`, `#skip`. They ship in production but cost nothing until asked for. *Bruno [code].*
- **Save tuned values as JSON** and load them as the defaults. *Ponpon [notes].*
- **stats-gl** for GPU time, **Spector.js** for draw calls, and **Chrome DevTools traces** (via the DevTools MCP) for long tasks and INP.
- **Headless contact sheets.** Script the camera through N points, screenshot each, and tile them with ffmpeg. This gives the agent eyes. *funtech [notes].*

### 17. Working with AI

- **AI writes the code; humans bring the concept, the references, many variants, the "no", and the tuning.** 6G: 1,284 messages, 630 deploys, about 40 layouts. ZERO: AI drafts, manual polish.
- **Give the agent eyes.** It must screenshot and contact-sheet its own output after every visual change.
- **Give the agent memory.** Rules go in `AGENTS.md` (with `CLAUDE.md` containing `@AGENTS.md`). Add a rule every time you correct the same mistake twice.
- **Ask for variants, not one answer**, e.g. "three versions of the cloud layer, screenshot each".
- **Write the screenplay before code, and greybox with primitives before assets.** *iTom [notes].*

---

## 4. Site teardowns

Same format for every site: **Experience · Stack · Signature techniques · Numbers · Lessons.**

**Evidence labels.** Every teardown says how we know.
- **[code]**: read in the public source on 14 Dec 2026 (commit given).
- **[scan]**: found in the site's shipped JS by `tools/bundle_scan.py` (13 Dec 2026 cloud capture).
- **[notes]**: from the owner's research notes, case studies and interviews. Not re-checked first-hand.

**Not done yet:** a hands-on visit to each site on a GPU machine. The cloud sandbox had no GPU and its network refused these hosts. Until someone runs `tools/run_visits.sh` on a laptop, treat "feel" claims and anything marked [notes] as unverified.

These are for learning principles. Never copy code, shaders, models, textures, audio, copy, layouts or signature moments (see `checklists.md`).

---

### Priority sites

#### Bruno Simon: bruno-simon.com (folio 2025). [code] `brunosimon/folio-2025` @ 70764a9, MIT
- **Experience.** A drivable toy car in a small world: day/night, seasons, weather, a tornado, hidden things, achievements, a daily circuit.
- **Stack.** three 0.187 (`three/webgpu`), TSL, Rapier 0.19, Howler, GSAP, Tweakpane 4 (+ essentials and camerakit plugins), stats-gl, camera-controls, Vite 8, Stylus, msgpack, seedrandom. About 29,700 lines of JS in 128 files under `sources/`.
- **Signature techniques**
  - *Ordered game loop.* The renderer's `setAnimationLoop` drives one ticker. Systems subscribe with a priority number (inputs 0 → physics 3 → view 7 → world 10 → audio 14 → rendering 998 → monitoring 999). The readme documents the order. `ticker.wait(frames, cb)` defers work by whole frames.
  - *Delta clamp.* Frame delta is capped at 1/30 s, so a stalled tab doesn't make physics explode on return.
  - *Shader prewarm with no extra code paths.* `PreRenderer` makes every hidden object visible, renders the scene once into a 32 px cube render target, then hides them again. All materials compile and upload before you meet them.
  - *Noise baked once.* Hash and noise patterns render into textures at startup instead of being computed per pixel per frame.
  - *Post on WebGPU.* `RenderPipeline` with a TSL bloom (threshold 1, strength 0.25; 5 mips on high, 2 on low) and a custom cheap depth-of-field pass.
  - *Two quality levels.* A user-agent check (mobile = low) picks the level. Low drops the DOF and halves the bloom mips. There is **no** frame-time adaptivity.
  - *Debug by URL hash.* `#debug` opens Tweakpane (press H to hide), `#stats` shows draw calls, triangles, geometries and textures, `#inspector` attaches three's Inspector, `#skip` speeds up the intro.
  - *Living audio.* Ambience (birds, crickets, owls, wolves) is placed at random points about 30 units around the player, with random rate and volume per play. Volume curves are `pow(remapClamp(x), 2–3)`. Fades are asymmetric: rises are slow (0.005), falls are fast (0.05). The night bed crossfades over 15 s. One-shots use `distanceFade`.
  - *Per-asset texture compression.* `scripts/compress.js` runs gltf-transform `etc1s --quality 255` and then Draco edgebreaker (position 12 bits, normal 6, texcoord 6) on models. `toktx` runs on textures with presets by file path: single-channel data maps go to an R-only KTX2 (`--swizzle r001`, linear), and the colour palette and terrain go to UASTC with mipmaps. UI images become WebP via sharp.
  - *Palette workflow.* In Blender the palette texture node is muted at export, and the palette texture is assigned in three.js. One small texture colours the whole world.
- **Numbers.** DPR capped at 2; antialias only when DPR < 2; shadows on.
- **Lessons.**
  - Depth comes from systems (weather × day cycle × audio × physics), each one simple.
  - The debug panel is the real authoring tool.
  - **Weak spot:** no `prefers-reduced-motion` handling in the source, and quality is decided by user agent, not by measuring the device. [notes] say it's slow to reach content and has Firefox issues.

#### iTom: itomdev.com. [code] `ITomPoland/portfolio-itom` @ 3e82d28, MIT
- **Experience.** Walk a corridor of sketched doors into four rooms: Gallery (projects on a clothesline), Studio, About (fly a paper plane through clouds), Contact (beach).
- **Stack.** React 19, R3F 9, drei 10, three 0.182, GSAP 3.14 (Observer), Vite, Sass, Sanity CMS, r3f-perf, PostHog analytics. About 18,500 lines in `src/`.
- **Signature techniques**
  - *Three device tiers*: HIGH, MEDIUM, LOW.
    - Phone user agent → MEDIUM.
    - ≤ 4 CPU cores → LOW on phones, MEDIUM on desktop.
    - `deviceMemory` ≤ 4 GB → LOW.
    - A screen-width rule was tried and removed: modern phones are narrow, so width says nothing about power.
    - Per tier: DPR [1,2] / [1,1.5] / [0.8,1]; shadows only on HIGH; particles 100 / 60 / 30 %; physics step 1/60 or 1/45 on LOW.
    - `downgradeTier()` steps down once a performance monitor sees slow frames. It never steps back up.
  - *`RoomWarmup`.* Mounts all four rooms 500 units below the scene during the preloader, waits 3 frames, runs `gl.compileAsync(scene, camera, scene)` (sync `compile` as fallback), then unmounts them. Skipped on LOW because compiling everything risks a lost WebGL context on weak phones.
  - *One camera hook (~500 lines).*
    - GSAP Observer unifies wheel and touch.
    - Arrow keys make the camera glance.
    - Horizontal swipe glances up to about 15°.
    - On phones the gyroscope adds parallax (asking iOS for permission first).
    - The camera glances at doors automatically as you pass.
  - *Screen-reader layer.*
    - A visually hidden `<nav>` mirrors the 3D affordances as real buttons ("About: my story…") that teleport the camera.
    - It starts with a skip link, and its text follows the state (outside / corridor / room).
  - *SEO at build time.* A Vite plugin (`transformIndexHtml`) pulls the CMS content and writes JSON-LD into the HTML.
  - *Paint reveal.* Black-and-white sketch textures fill with colour on hover, via `onBeforeCompile` with a noisy edge. [notes]
- **Lessons.**
  - Strict art direction (hand-drawn textures on flat planes) beats model count.
  - Warm up shaders before the first room.
  - Mirror every 3D action in HTML.
  - **Weak spots:**
    - The only `prefers-reduced-motion` rule is the Vite starter's logo spin in `App.css`, so there's no reduced-motion path.
    - It ships third-party analytics (PostHog). A privacy-first project should not copy that.
    - [notes] say KTX2 was rejected because it smeared the hand-drawn textures. Test compression per asset.

#### Henry Heffernan: henryheffernan.com. [code] `henryjeff/portfolio-website` @ c53c5a5 and `portfolio-inner-site` @ 23cf84a
- **Licence caution.**
  - The outer repo has an MIT-style `LICENSE.md`, but its `package.json` says `UNLICENSED`.
  - The inner site has **no licence file**, so all rights are reserved.
  - Learn from both; reuse nothing.
- **Experience.** A 3D desk. The monitor runs a real Win98-style web OS with DOOM (js-dos), Oregon Trail, Scrabble and a Wordle clone.
- **Stack.**
  - *Outer:* three 0.137 (old), TypeScript, webpack, tween.js, camera-controls, GSAP, Express + nodemailer for the contact form. About 2,500 lines of TS.
  - *Inner:* Create React App, React 17, js-dos, framer-motion. About 11,000 lines.
- **Signature techniques**
  - *A real website on a 3D screen.*
    - A `CSS3DObject` holds an iframe.
    - A WebGL plane the same size, with opacity 0 and `NoBlending`, punches a hole in the WebGL canvas so the CSS layer shows through, correctly occluded.
    - Over the screen sit texture layers: a smudge (additive, 0.12), a shadow, and two looping reflection videos (additive, 0.5 and 0.1).
  - *Input from inside the screen.*
    - The inner site posts mouse moves and key events to the parent.
    - The parent rescales the coordinates from iframe size to on-screen size and re-dispatches the events, so the camera reacts while you use the OS.
    - **Lesson:** the listener never checks `event.origin`. Always validate it.
  - *Camera as named keyframes:* LOADING, IDLE, DESK, MONITOR, ORBIT_CONTROLS_START, with eased transitions between them.
  - *Distance drives sound.* Office ambience goes through a low-pass filter whose cutoff maps from camera distance (100 Hz–22 kHz). Volume maps 1,200–10,000 units → 0–0.2, clamped to 0.05–0.1. Mouse and keyboard sounds mirror your real input. [notes]
  - *Baked light.* Lighting is baked in Blender onto `MeshBasicMaterial`, so there are no real-time lights. [notes]
- **Lessons.**
  - The "wow" is one idea executed thoroughly: the screen really works.
  - Sound that mirrors input sells physicality.

#### Giulio: theycallmegiulio.com. [scan] + [notes]
- **Experience.** A cyberpunk portfolio in four film-inspired scenes, behind an ENTER gate, with a "Sound: On" toggle and an ASCII-bracket loader.
- **Stack.**
  - [scan] three r183 with `WebGPURenderer`, TSL and `RenderPipeline`; React (DOM); GSAP with ScrollTrigger and SplitText; Lenis; Tweakpane; Web Audio; View Transitions.
  - [scan] Draco, KTX2, Meshopt, InstancedMesh, BatchedMesh, CatmullRomCurve3, `compileAsync`, `createImageBitmap`, `requestIdleCallback`, a DPR cap of 2, a worker or OffscreenCanvas, and both GLSL and WGSL in the bundle.
  - [scan] Canvas id `webgpu-renderer`. Page height about 14,000 px at 1085×690. Six audio/video elements.
- **Signature techniques** [notes]
  - A shockwave transition: Perlin mask, bounce band, lens UV distortion, RGB split.
  - A watercolour brush: mouse history in a ping-pong texture that distorts text UVs.
  - Lenis with a custom snap at 30 % of the viewport height, and a dolly zoom on ENTER.
  - 100 instanced flying cars on a Blender-exported CatmullRom path, plus an avatar played with AnimationMixer crossfades.
  - A gltf-transform pipeline caps textures at 1024 px.
- **Numbers.** [notes] About 12.5 MB loaded up front through one LoadingManager. That's too heavy for mobile data.
- **Lessons.**
  - Film references give each scene an instantly readable mood.
  - Don't load everything before the gate.
  - [scan] found no `prefers-reduced-motion` handling.

#### ZERO: why.zero.university. [notes]
- **Experience.**
  - The page opens locked until you draw a zero; frost spreads from your stroke.
  - Then: hold to shatter, burning money, shredding certificates, hold to launch through a tunnel, and finally a city map.
- **Stack.** Custom WebGL with a virtual scroll.
- **Signature techniques**
  - *One eased virtual-scroll value* (from wheel and touch) drives everything.
    - Nine segments, each with `scrollVh / enter / scrub(ctx, p) / update / teardown`.
    - Jumping ahead replays the earlier segments, so state is never inconsistent.
  - *Gesture recogniser:* the total turning angle is about 2π, the radius varies little, and the ends meet.
  - *Effects:* frost made with 4 ping-pong passes. Shredding: each vertex has a strip index, falls under gravity and tumbles about 3 radians.
  - *Feel numbers:* colour snaps back in 200 ms (400 ms felt weak), and the shatter sound plays on the first rendered frame of the shatter.
  - *Assets:*
    - 1 GB+ of sources shipped as under 10 MB (early builds were 35–40 MB).
    - KTX2 tuned per asset with a side-by-side previewer.
    - 50+ images packed into about 12 atlases.
    - `createImageBitmap` plus idle-time GPU uploads in 256×256 tiles, with self-hosted decoders.
  - *Adaptive quality:* drops when frames take over 22 ms and recovers under 12 ms (hysteresis), plus a `highp` fix for Adreno and Mali GPUs. 60 fps on a budget Android.
- **Numbers.** About 4 months. AI wrote the drafts and a 48-hour proof of concept; refining and profiling were manual.
- **Lessons.**
  - Gestures as gates make the visitor complicit.
  - Tune timings in milliseconds.
  - **Weak spot:** no accessibility or reduced-motion path. Do better.

#### Ten Years Away: ten.375.studio. [notes]
- **Experience.** A sideways-scrolling comic in 10 chapters, a 3D flipbook you drag, and a halftone mouse trail (two passes).
- **Stack.** R3F, GSAP, Lenis, use-gesture, Howler, headless WordPress, KTX2 through drei.
- **Signature techniques**
  - An fBm smoke background that stretches into streaks the faster you scroll.
  - One audio track per year, crossfaded, with playback rate following scroll speed.
  - **Audio is skipped on data-saver or 2G/3G.**
  - One shared PlaneGeometry; DPR 1.5; AdaptiveDpr; the next chapter preloads during the transition.
- **Lessons.**
  - Scroll *velocity* is an input too, not only position.
  - Respect slow connections automatically.

#### The Sleepers: projects.thibautfoussard.com/the-sleepers. [notes] (Codrops case study)
- **Experience.** A short WebGL piece with maximum impact from the simplest tricks.
- **Signature techniques**
  - A grayscale-to-colour reveal from a texture threshold.
  - Fake height fog via `onBeforeCompile` plus a noise texture.
  - Blender inverted-hull outlines.
  - An endless city from one chunk tiled on a 3×3 grid.
  - Poly Haven HDRIs for light.
- **Lesson.** Cheap tricks, chosen well and applied consistently, read as expensive.

#### Joseph San: joseph-san.com. [notes]
- **Experience.** A scroll-driven 3D world where each section is its own scene: a tesseract that unfolds to open projects, red fog with cracking lava, an astronaut.
- **Stack.** three.js, GSAP (ScrollTrigger, Observer, SplitText), Blender, KTX2, Draco, instancing.
- **Signature techniques**
  - Music off by default.
  - Opening a project applies a low-pass "behind a wall" filter.
  - Atmosphere passes run at low resolution on mobile.
- **Numbers.** 144 fps on desktop. 3 months plus 3 weeks of polish, after 3 unreleased versions.
- **Lesson.** The shipped version is the fourth.

#### 6G Studio: 6g-studio.com. [notes]
- **Experience.**
  - A glass avatar falls through the home page while project cards rise in an endless spiral.
  - A "Zero gravity" switch inverts colours, floats the cards and slows the music.
  - The About avatar cracks in steps when clicked.
  - A pixel game (5 worlds, one instrument added per world) hides on the 404 page.
- **Stack.** Vite, TypeScript, no framework; three.js WebGL2; GSAP; Sanity; Cloudflare Pages with prerendered routes; a Meshy avatar; Web Audio.
- **Process.**
  - **Built entirely by Claude Code with a designer directing.**
  - Claude read Figma through its MCP, ran Blender from the command line to rig the avatar, and checked its work in a browser.
  - 1,284 messages and 630 deploys. About 40 gallery layouts tried. About 63 auto-memory rules.
  - Screenshots were needed for visual judgement.
- **Lessons.**
  - Volume of iteration is the method.
  - The agent needs eyes (screenshots) and rules (memory).
  - The 404 page is the best place for a secret.

#### Messenger: messenger.abeto.co. [notes]
- **Experience.**
  - Deliver mail on a tiny planet with 7 areas.
  - Multiplayer is capped at 10 per world to keep it calm.
  - Players talk in 3D emoji, not chat.
- **Stack.** three.js, three-mesh-bvh, vanilla JS, C++/WASM.
- **Signature techniques**
  - *Rendering:* WASM-generated GPU glyphs (no MSDF), a custom per-pixel line system, and a 16×16 colour atlas for the whole look.
  - *World:* an "unwrapped cube" mapped to a sphere, with a 4-level LOD that keeps silhouettes.
  - *Stutter control:* outfit changes are "dripped in" over several frames.
  - *Sound:* positional NPC audio and per-area soundscapes.
  - *Phones:* one-finger mobile controls, and aggressive memory freeing, because iOS Safari silently kills heavy pages.
- **Numbers.** 2 people, months of work, custom networking, Blender and Houdini.
- **Lesson.** Calm is a design choice: limit players, limit colours.

---

### Other sites (all [notes])

| Site | Experience | Techniques worth learning | Lesson |
|---|---|---|---|
| daikifujita.com | Awake mode, a Dream mode that's a 3D survival game, a hidden RETRO mode | An ice shard refracts a 2D canvas copy of the page; all sound synthesised live; Framer + three.js + Lenis | Modes multiply a small site's depth |
| goodgrowth.com | A late-90s console boot ("Insert Disc"), projects on a globe | CD model cut from 9.7 MB to 182 KB; shader warm-up for WebKit; sound scheduled on the audio clock | Nostalgia plus a strong frame |
| aurelienvigne.com | A theatre where puzzles unlock secret pages | cannon.js with about 150 bodies; logic ticks at 60, 30 or 10 fps by importance | Not everything needs 60 Hz |
| juanmoraromero.com | An endless draggable lab and wind-blown cloth posters | Claude wrote the cloth shader and a maths explainer; smoothing corrected for 120 Hz screens; returning visitors skip the preloader | Frame-rate-independent damping |
| Ponpon Mania | An interactive comic | Illustrator → texture atlases → OGL; Nuxt, GSAP, Lenis, Matter.js; Tweakpane state saved as JSON | Save tuning as data |
| Igloo Inc (Abeto) | Ice crystals, Site of the Year 2024 | Procedural crystals, VDB particles, WebGL UI with an SDF text scramble, sound synced to particles, staged loading and shader compiles | In-browser tools make the polish possible |
| Atmos (Leeroy) | Learn to fly | Blender plane and Draco clouds, three.js, GSAP, virtual scroll | **Closest reference for SXM Jobs**: cloud layers and a plane |
| experience2026.funtech.inc | Claude Code turned a showreel into a playable WebGPU site | The same code renders the video (ffmpeg) and the site; probe contact sheets | 26.8 MB of models is too heavy |
| fly.pieter.com | A browser flight game, vibe-coded | — | It went viral from the idea and the audience, not from depth |
| bricelab.dev | WebGPU + TSL + R3F portfolio | Cycles lightmaps on a second UV set via a Claude-written one-command script; 120k points per project via MeshSurfaceSampler, shuffled for partial loading; floor reflection at ⅓ resolution, frozen on phones; 4 GPU tiers | 8.8 MB cut to 3 MB first load |
| prasetyoam.vercel.app | An explorable desk portfolio coded by Claude Code | A 2D "View Lite" version | Always ship a lite path |

---

## 5. Reference architecture, decision rules, budgets

### Folder tree (vanilla three.js + Vite)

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

### Decision rules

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

### Budgets (default; tighten per project)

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

---

## 6. Checklists

### Anti-slop (what makes a site look AI-made; don't do any of it)

- [ ] No purple or blue gradient blobs, no glassmorphism cards everywhere.
- [ ] No generic three-column feature grid with emoji icons.
- [ ] No centred hero with two pill buttons and a fake "Trusted by" logo row.
- [ ] No invented stats, testimonials or awards.
- [ ] No "Unlock your potential / Elevate / Seamless" copy.
- [ ] No Inter or Roboto as the display face.
- [ ] No brush-stroke underlines, tilted mockup cards or stock clip-art.
- [ ] No bounce or spring on everything; one family of easing curves.
- [ ] No scroll-jacking that traps the user; no autoplaying sound.
- [ ] No loader longer than the content takes; no 3D on pages whose job is a list.

**What reads as expensive instead:**
- one strong idea carried through every detail;
- a strict art constraint;
- real local specificity;
- tight typography;
- consistent motion curves;
- perfect states (hover, focus, empty, loading, error, offline);
- sound that reacts;
- speed.

### Originality

- [ ] Concept, screenplay and art constraint are ours and written in `DESIGN.md`.
- [ ] No code, shader, model, texture, audio, copy or layout copied from a reference site, even an open-source one. (An MIT licence would allow reuse with attribution, but the brief is originality.)
- [ ] Every asset is listed in `LICENSES.md` with source, author, licence and changes.
- [ ] No real brand logos, liveries, characters or trademarked shapes.
- [ ] AI-generated assets come from a tool whose terms allow commercial use, and that's recorded.

### Accessibility and fallbacks

- [ ] Works with JavaScript off (content, links, navigation).
- [ ] `prefers-reduced-motion`: no scroll-scrubbed motion, same content.
- [ ] Save-Data / 2G / 3G: no 3D, no audio downloads.
- [ ] Weak device or no WebGL2 / lost context → poster or lite mode, without errors.
- [ ] Every 3D affordance has an HTML link or button; visible focus over the canvas.
- [ ] Every gate, intro and loader can be skipped by key, tap or scroll.
- [ ] axe: 0 violations on every template.

### QA gates (Definition of Done)

- [ ] Lighthouse mobile: accessibility 100, best practices 100; performance meets the project's target.
- [ ] LCP ≤ 2.5 s, CLS < 0.05, INP ≤ 200 ms, no long task > 100 ms after interactive.
- [ ] Frame rate: 60 fps desktop, ≥ 50 fps mid Android with adaptive quality (or it falls back).
- [ ] No horizontal scroll at 320, 360, 390, 768, 1024, 1440, 1920.
- [ ] Chrome, Safari (iOS) and Firefox latest; the WebGL2 fallback is tested.
- [ ] Console: 0 errors, 0 CSP violations.
- [ ] Memory: navigate in and out of the experience 5 times; heap and GPU memory return to baseline.
