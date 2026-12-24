# Site teardowns

Same format for every site: **Experience · Stack · Signature techniques · Numbers · Lessons.**

**Evidence labels.** Every teardown says how we know.
- **[code]**: read in the public source on 14 Dec 2026 (commit given).
- **[scan]**: found in the site's shipped JS by `tools/bundle_scan.py` (13 Dec 2026 cloud capture).
- **[notes]**: from the owner's research notes, case studies and interviews. Not re-checked first-hand.

**Not done yet:** a hands-on visit to each site on a GPU machine. The cloud sandbox had no GPU and its network refused these hosts. Until someone runs `tools/run_visits.sh` on a laptop, treat "feel" claims and anything marked [notes] as unverified.

These are for learning principles. Never copy code, shaders, models, textures, audio, copy, layouts or signature moments (see `checklists.md`).

---

## Priority sites

### Bruno Simon: bruno-simon.com (folio 2025). [code] `brunosimon/folio-2025` @ 70764a9, MIT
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

### iTom: itomdev.com. [code] `ITomPoland/portfolio-itom` @ 3e82d28, MIT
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

### Henry Heffernan: henryheffernan.com. [code] `henryjeff/portfolio-website` @ c53c5a5 and `portfolio-inner-site` @ 23cf84a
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

### Giulio: theycallmegiulio.com. [scan] + [notes]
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

### ZERO: why.zero.university. [notes]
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

### Ten Years Away: ten.375.studio. [notes]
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

### The Sleepers: projects.thibautfoussard.com/the-sleepers. [notes] (Codrops case study)
- **Experience.** A short WebGL piece with maximum impact from the simplest tricks.
- **Signature techniques**
  - A grayscale-to-colour reveal from a texture threshold.
  - Fake height fog via `onBeforeCompile` plus a noise texture.
  - Blender inverted-hull outlines.
  - An endless city from one chunk tiled on a 3×3 grid.
  - Poly Haven HDRIs for light.
- **Lesson.** Cheap tricks, chosen well and applied consistently, read as expensive.

### Joseph San: joseph-san.com. [notes]
- **Experience.** A scroll-driven 3D world where each section is its own scene: a tesseract that unfolds to open projects, red fog with cracking lava, an astronaut.
- **Stack.** three.js, GSAP (ScrollTrigger, Observer, SplitText), Blender, KTX2, Draco, instancing.
- **Signature techniques**
  - Music off by default.
  - Opening a project applies a low-pass "behind a wall" filter.
  - Atmosphere passes run at low resolution on mobile.
- **Numbers.** 144 fps on desktop. 3 months plus 3 weeks of polish, after 3 unreleased versions.
- **Lesson.** The shipped version is the fourth.

### 6G Studio: 6g-studio.com. [notes]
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

### Messenger: messenger.abeto.co. [notes]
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

## Other sites (all [notes])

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
