# HANDOFF: SXM Jobs redesign + immersive-web research (for a new Claude Code session)

> **For Myths:** open a new Claude Code session and attach this file plus `SXM-Jobs-Handoff-Kit.zip`. Then send:
> *"Read HANDOFF-Immersive-Web-Research.md completely, unzip the kit, and do the job in section 6. Ask me only if blocked."*
>
> **Best setup for the hands-on part:** run Claude Code **on your laptop**, not only in the cloud, and add the Playwright MCP (`claude mcp add playwright npx @playwright/mcp@latest`).
> - Playwright downloads its own Chromium, so it works even though you use LibreWolf, and it renders 3D on your laptop's real GPU.
> - Cloud sessions have no GPU, so 3D sites crawl there at about one frame per minute.
> - Claude in Chrome does **not** work in LibreWolf or Fennec, because both are Firefox-based.

---

## 1. Who and what

- **Owner:** Myths (GitHub `soics`, Instagram `@mv.lls`), a web developer in Sint Maarten who builds everything with AI.
  - Wants: simple, direct talk; honest pushback; no AI-looking output.
- **Project:** **SXM Jobs**, a bilingual (EN/FR) static job board for St. Martin.
  - Live at https://soics.github.io/sxm-jobs/. Built output only in https://github.com/soics/sxm-jobs.
  - Built earlier with Claude Code and Codex.
  - He's about to buy a custom domain.
- **Goal:** make it look and feel like a top studio built it (interactive 3D, aviation theme, smooth, personality) without hurting job seekers on phones with mobile data.

## 2. What's already done (files in the kit)

1. **`SXM-Jobs-Master-Prompt.md`** (also `docs/MASTER_PLAN.md` inside `SXM-Jobs-Audit-Kit.zip`). The full fix-and-redesign prompt for SXM Jobs:
   - Every flaw found, with IDs A1–F2.
   - Setup commands for Claude Code and Codex.
   - The "Final Approach" aviation design direction.
   - 3D hero spec, phases with STOP points, budgets, anti-slop rules.
   - **Use it as is for the SXM Jobs build.**
2. **`SXM-Jobs-Audit-Kit.zip`**: `tools/audit/deepscan.py` (all-pages scanner), `axe_check.py`, `shoot.py`, and baseline screenshots.
3. **`research-tools/`** in this kit:
   - `visit.py` loads a site in headless Chrome, records every request, saves its JS/CSS bundles and screenshots.
   - `bundle_scan.py` lists the libraries and techniques found in those bundles.
   - `run_visits.sh` is the batch list of all sites.
4. **`research-data/`**: partial bundle captures from the cloud run (Giulio is complete), if any.

### Key audit facts (13 Dec 2026)

**Strengths**
- Lighthouse mobile: home 99 performance, 100 accessibility. 136 KiB, LCP 1.9 s.
- Works without JavaScript, has a strict CSP, no tracking.

**What makes it feel AI-made or thin**
- Monochrome corporate blue, a brush-stroke underline, "SXM" bent on an arc, a tilted clip-art card.
- `slashed-zero` font setting turns every "0" into "Ø".
- 75% of job pages say "Pay not listed". 33% have "Employer not named". 84% of employer pages have no open job.
- The 176 "vacancies" are 77 open plus 99 old.
- 50 pages show raw text like "40000.0 Euros".
- No JobPosting structured data on any page.

**Before buying the domain**
- The generator source isn't in the repo; the build script was deleted in commit 515dc3c.
- `soics.github.io/sxm-jobs` is hard-coded everywhere, and `404.html` uses `/sxm-jobs/` paths.
- The CNAME trap: branch publishing drops the custom domain unless the build emits `CNAME`. A GitHub Actions deploy doesn't need one.

### Agreed design idea

- **"Land your next job."** The Maho Beach final-approach moment drives a scroll-driven 3D hero on the home page only, ending in an arrivals board that flips to live job counts.
- **Tool pages:** boarding-pass job cards, no WebGL.
- **Extra ideas from the research:**
  - A hidden "land the plane on the SXM runway" mini-game (on the 404 page or behind an easter egg).
  - The sky follows the real SXM clock.
  - Sound is opt-in: trade winds, waves, a distant jet.
  - A live tuning panel (Tweakpane).
  - No heavy 3D or audio on data-saver or slow connections.
  - Adaptive quality.
  - An optional gesture gate with a skip button.

## 3. Research findings so far

### 3.1 Why the best sites don't feel AI-made

1. **The site is a place you're in.** One world, one action: drive (Bruno), deliver (Messenger), fall (6G), walk through doors (iTom), fly (Atmos, iTom's About room).
2. **A strict art constraint.**
   - Messenger: outlined, hand-drawn look plus a 16×16 colour atlas.
   - iTom: black-and-white sketches that fill with colour on hover.
   - Ponpon Mania: black and white until the sheep dreams.
3. **Hundreds of details nobody asked for.**
   - Bruno's code: about 30,000 lines, 118 game modules, 30+ sound categories.
   - iTom: about 16,000 lines of JSX.
4. **Sound is half the experience.** Ambience, positional audio, sound synthesized live, low-pass muffling, sound scheduled on the audio clock.
5. **Motion has weight.** Real physics, decaying velocity fields, eased sway, camera re-centering.
6. **Tools built for tuning by eye.** Tweakpane panels, in-browser live tools (Abeto), JSON-saved debug views (Ponpon).
7. **Invisible speed work.** Asset compression, shader prewarm, adaptive quality.
8. **Secrets and personality.** Hidden modes, achievements, a boss named THE DEADLINE.

**The AI lesson:** AI can write all the code (6G, ZERO drafts, Juan's cloth shader), but a human brings the concept, the references, the many variants, the "no", and the tuning.

### 3.2 Myths' priority sites (analyze these first, deepest)

| Site | What it is and how it's built (known so far) |
|---|---|
| **theycallmegiulio.com** | Cyberpunk portfolio in four film-inspired scenes (Blade Runner rooftop, Super Saiyan power-up, a Matrix-style guestbook, a DeLorean). **Stack:** Three.js **r183** on WebGPU with TSL and a WebGL fallback; canvas id `webgpu-renderer`; pure Three.js, not R3F; React and React Router for the DOM; GSAP, Lenis, a Turborepo monorepo. `SectionTransition` renders one scene, or two during a transition. **Shaders:** shockwave transition (Perlin mask, bounce band, lens UV distortion, RGB split); a "WatercolorBrush" that stores mouse history in a ping-pong texture and distorts text UVs. **Motion:** Lenis plus a custom snap at 30% of viewport height; a dolly zoom on ENTER; 100 instanced flying cars on a CatmullRom path exported from Blender; avatar rigged in Blender and played with AnimationMixer crossfades. **Assets:** gltf-transform pipeline caps textures at 1024px; KTX2, AVIF; noise baked into 3 textures; 12.5 MB loaded up front through one LoadingManager. **Look:** ASCII-bracket loader, ENTER gate, "Sound: On" toggle, Ubuntu Sans Mono. **AI:** only the soundtrack (Suno). **Bundle scan found:** WebGPURenderer, TSL, RenderPipeline, KTX2, Draco, Meshopt, InstancedMesh, BatchedMesh, CatmullRom, compileAsync, createImageBitmap, requestIdleCallback, a DPR cap of 2, Tweakpane, GSAP, ScrollTrigger, SplitText, Lenis, Web Audio. |
| **why.zero.university (ZERO)** | Opens locked until you draw a zero; frost spreads from your stroke. Five gates: draw, hold to shatter, burning money, shredding certificates, hold to launch through a tunnel, then a city map. **Scroll:** one eased virtual scroll value from wheel and touch drives everything; 9 segments with `scrollVh / enter / scrub(ctx,p) / update / teardown`; jumping ahead replays earlier segments. **Gesture check:** total angle ≈ 2π, low radius variance, ends meet. **Frost:** 4 ping-pong passes. **Shredding:** a strip index per vertex, gravity, about 3 rad of tumble. **Feel:** colour snaps back in 200 ms (400 ms felt weak); shatter sound plays on the first rendered frame. **Assets:** 1 GB+ shipped as under 10 MB (early builds were 35–40 MB); KTX2 tuned per asset with a side-by-side previewer; 50+ images in about 12 atlases; `createImageBitmap` plus idle uploads in 256² tiles; self-hosted decoders. **Speed:** adaptive quality drops above 22 ms frames and returns below 12 ms; `highp` fix for Adreno/Mali; 60 fps on a budget Android. **Team:** about 4 months; AI wrote the drafts and the 48-hour proof of concept; refining and profiling were manual. **Weak spot:** no accessibility or reduced-motion fallback. Do better. |
| **ten.375.studio/en** (Ten Years Away) | Sideways scroll-driven comic in 10 chapters; a 3D flipbook you drag; a halftone mouse trail (two-pass). **Stack:** R3F, GSAP, Lenis, use-gesture, Howler, headless WordPress, KTX2 through drei. **Camera:** tuned by eye in the browser. **Background:** an fBm smoke shader that stretches into streaks as you scroll faster. **Sound:** a track per year, crossfaded; playback rate follows scroll speed; **audio is skipped on data saver or 2G/3G**. **Speed:** DPR 1.5, one shared PlaneGeometry, AdaptiveDpr, the next chapter preloads during the transition. |
| **The Sleepers** (projects.thibautfoussard.com/the-sleepers) | Short WebGL piece for Bruno Simon's challenge: maximum impact from the simplest tricks. **Tricks:** grayscale→colour reveal from a texture threshold; fake height fog via `onBeforeCompile` plus a noise texture; Blender inverted-hull outlines; an endless city from one chunk on a 3×3 grid; LightKit with Poly Haven HDRIs. (The site refused the cloud browser; use the Codrops case study.) |
| **joseph-san.com** | Scroll-driven 3D world: each section is its own scene; a tesseract-unfolding project opener; a red fog with lava cracking; an astronaut. **Stack:** Three.js, GSAP (ScrollTrigger, Observer, SplitText), Blender, KTX2, Draco, instancing. **Sound:** music off by default; opening a project applies a low-pass "behind a wall" filter. **Speed:** low-resolution atmosphere passes on mobile; 144 fps on desktop. **Effort:** 3 months plus 3 weeks of polish, after 3 unreleased versions. |
| **henryheffernan.com** | A 3D desk whose monitor runs a **real website** (os.henryheffernan.com, a Win98-style OS with DOOM via js-dos, Oregon Trail, Scrabble, a Wordle clone). **Code (open source, read):** `henryjeff/portfolio-website` and `henryjeff/portfolio-inner-site`. **How the screen works:** CSS3DRenderer iframe behind a WebGL plane using `NoBlending` (a "hole punch"); `postMessage` forwards mouse and keyboard events from the iframe to the parent so the camera reacts; screen layers for smudge, shadow and reflection video. **Lighting:** baked Blender textures on MeshBasicMaterial. **Camera:** keyframes (Loading, Idle, Desk, Monitor, OrbitControlsStart). **Audio:** real mouse-down/up and keyboard sounds that mirror your input; office ambience volume mapped to camera distance (0.05–0.1). **Shaders:** coffee steam. **Build:** webpack, TypeScript, an Express server with nodemailer for the contact form. |
| **6g-studio.com** | A glass avatar falls through the home page while project cards rise in an endless spiral gallery. A "Zero gravity" switch inverts colours, makes cards float and slows the music. The About avatar is glass that cracks in steps when clicked. A hidden pixel game sits on the 404 page (5 worlds, an instrument added per world); the ® mark turns into a coin with a low-pass "wall". **Built 100% by Claude Code**; the designer only directed. Claude read Figma through its MCP, ran Blender from the command line to rig the avatar, and checked its own work in a browser. **Stack:** Vite, TypeScript, no framework; Three.js WebGL2, GSAP, Sanity, Cloudflare Pages with prerendered routes; Meshy avatar; Web Audio. **Process:** 1,284 messages, 630 deploys, about 40 gallery layouts tried, about 63 auto-memory rules instead of a CLAUDE.md; screenshots were needed for visual judgement. **Speed:** lighter textures on phones; a small cube map for reflections; music rendered in a web worker. |
| **itomdev.com** | Walk through a corridor of sketched doors: Gallery (clothesline), Studio (monitors), About (fly a paper airplane through clouds), Contact (barrels on a beach). **No 3D models:** planes and cubes with AI-generated hand-drawn WebP textures. **Code (open source, read):** `ITomPoland/portfolio-itom`: React 19, R3F 9, Three 0.182, GSAP 3.14, Vite 7. **Shader:** `PaintRevealMaterial` via `onBeforeCompile` with noisy edges. **Camera:** a ~500-line hook (GSAP Observer, gyroscope on mobile, auto-glance at doors); only 3 corridor segments mounted at a time. **Extras:** 6 achievements that double as a tutorial; sounds for doors, paper, wind, sea, city; custom cursors. **Speed:** removed useless lights; `RoomWarmup` with `gl.compileAsync`; KTX2 was **rejected** because it hurt the hand-drawn textures; low-end detection (UA, ≤4 cores, ≤4 GB, screen width); drei PerformanceMonitor; 144 fps desktop, about 60 on phones. **Lessons:** greybox first, write the screenplay first. |
| **messenger.abeto.co** | Deliver mail on a tiny planet (inspired by King Kai's); 7 areas; multiplayer capped at 10 per world to keep it calm; 3D emoji instead of chat. **Tech:** Three.js, three-mesh-bvh, vanilla JS, C++; WASM-generated GPU glyphs (no MSDF); a custom per-pixel line system; a 16×16 colour atlas; an "unwrapped cube" world mapped to a sphere; a 4-level LOD that keeps shapes; wet clothes; outfit changes "dripped in" over time to avoid stutter; positional NPC audio (a guitar player); per-area soundscapes; one-finger mobile control; aggressive memory freeing (iOS Safari silently kills heavy pages). **Team:** 2 people, months of work, custom networking, Blender and Houdini. |
| **bruno-simon.com** (the drivable one) | **Code (open source, read):** `brunosimon/folio-2025`. **Rendering:** `WebGPURenderer` plus `RenderPipeline`, TSL bloom through MRT emissive, cheap DOF. **Physics:** Rapier with suspension heights and stiffness tunable in Tweakpane. **Audio:** Howler ambience (birds, crickets, owl, wolf) at random positions around the player, with random rate and volume. **Inputs:** keyboard, gamepad, touch joystick ("Nipple"), pointer, wheel. **Systems:** quality presets (mobile = low), weather, day-night, tornado, Konami code, achievements, a daily circuit leaderboard, a server for "whispers" (moderated by the OpenAI moderation model). **World:** built entirely in Blender. **Assets:** gltf-transform plus sharp in the build; Draco; ETC1S/UASTC. **Effort:** a little over a year. **Criticism:** slow and hard to navigate as a homepage; Firefox issues. |

### 3.3 The other sites (analyze after the priority list)

- **daikifujita.com:** Awake mode, plus a Dream mode that's a 3D survival game, plus a hidden RETRO pixel mode.
  - The ice shard refracts a 2D canvas copy of the page.
  - All sound is synthesized live.
  - Built with Framer, Three.js, Blender and Lenis.
- **goodgrowth.com:** a late-90s console boot sequence ("Insert Disc"), projects on a globe, a CD in the middle.
  - Claude Code helped with features beyond the author's skills.
  - The CD model went from 9.7 MB to 182 KB.
  - Shader warm-up for WebKit; sound scheduled on the audio clock.
- **aurelienvigne.com** (Aurel's Grand Theater): puzzles unlock secret pages; jump and smash things.
  - Three.js, Vue and cannon.js with about 150 bodies.
  - Logic ticks at 60, 30 or 10 fps.
- **juanmoraromero.com:** an endless draggable lab and wind-blown cloth posters.
  - Claude built the cloth shader and an explainer page for the lab's math.
  - Smoothing is time-corrected for 120 Hz screens; returning visitors skip the preloader.
- **Ponpon Mania** (Patrick Heng): an interactive comic.
  - Pipeline: Illustrator → texture atlases → OGL.
  - Nuxt, GSAP, Lenis, Matter.js; a Tweakpane debug view saved as JSON.
- **Igloo Inc** (Abeto, Awwwards Site of the Year 2024).
  - Procedural ice crystals and VDB particles.
  - WebGL UI with SDF text scramble; sound synced to particles.
  - In-browser live tools; staged texture loading and shader compilation.
- **Atmos** (Leeroy): learn to fly.
  - The plane and detailed 3D clouds (Draco) were made in Blender.
  - Three.js, GSAP and a virtual scroll.
  - **The closest match to SXM Jobs.**
- **experience2026.funtech.inc:** Claude Code (Opus 5.5) turned a Three.js showreel into a playable WebGPU site.
  - Its 3D models weigh 26.8 MB (too heavy).
  - Starter kit: `y-tst-i/ClaudecodeHDML-`. The same code renders the video (ffmpeg) and the site, with probe contact sheets.
- **fly.pieter.com:** a flight game vibe-coded with Cursor and Claude. Viral from the idea and his audience, not depth.
- **bricelab.dev** (Brice Deguigne).
  - WebGPU and TSL plus R3F.
  - Cycles lightmaps on a second UV set, exported by a Claude-written one-command script.
  - 120k points per project via MeshSurfaceSampler, shuffled for partial loading.
  - Floor reflection at ⅓ resolution, frozen on phones.
  - 8.8 MB cut to 3 MB first load; 4 GPU-based quality tiers.
- **prasetyoam.vercel.app:** an explorable desk portfolio, designed by the author and coded by Claude Code, with a 2D "View Lite" version.
- **Others mentioned:**
  - Capybara delivery game (Vibe Jam 2026 winner, Claude Code; the town map was hand-built).
  - The Great Taxi Assignment (Vibe Jam 2025 winner).
  - Lando Norris site (Awwwards Site of the Year 2025).
  - davesocozy (the room follows the real clock).
  - Aether 1 (OFF+BRAND).
  - Maria Vasilyeva, Houmahani Kane.
  - motionsites.ai: a paid prompt and template library. It leads to the same-looking output, so avoid it except for a video background.

## 4. Verified toolchain (checked 13–14 Dec 2026)

**npm versions:**

| Package | Version |
|---|---|
| three | 0.187.0 |
| gsap | 3.15.1 (all plugins free) |
| lenis | 1.3.30 |
| @react-three/fiber | 9.8.2 |
| drei | 10.7.9 |
| howler | 2.2.4 |
| tone | 15.1.22 |
| @dimforge/rapier3d | 0.21.0 |
| @gltf-transform/cli | 4.5.1 |
| tweakpane | 4.0.5 |
| lil-gui | 0.21.0 |
| stats-gl | 4.2.3 |
| @theatre/core | 0.7.2 |
| postprocessing | 6.39.6 |
| ogl | 1.0.11 |
| camera-controls | 3.1.2 |
| three-mesh-bvh | 0.10.1 |
| @playwright/mcp | 0.0.87 |
| chrome-devtools-mcp | 1.16.0 |
| @upstash/context7-mcp | 4.9.9 |

**Claude Code:**
```
/plugin install frontend-design@claude-plugins-official
/plugin marketplace add greensock/gsap-skills            # then /plugin → install
/plugin marketplace add ChromeDevTools/chrome-devtools-mcp
/plugin install chrome-devtools-mcp@chrome-devtools-plugins
claude mcp add playwright npx @playwright/mcp@latest
npx ctx7 setup --claude                                  # Context7 docs
claude mcp add blender uvx mcp-for-blender               # then: uvx mcp-for-blender install-addon, enable it in Blender
claude plugin install figma@claude-plugins-official      # optional, Figma
npx skills add https://github.com/cloudai-x/threejs-skills -a claude-code
npx skills add https://github.com/dgreenheck/webgpu-claude-skill --skill webgpu-threejs-tsl -a claude-code
npx skills add majidmanzarpour/threejs-game-skills --skill '*' -a claude-code -g -y   # game-like sites
```

**Codex:**
```
npx skills add https://github.com/anthropics/skills --skill frontend-design -a codex
npx skills add https://github.com/greensock/gsap-skills -a codex
npx skills add https://github.com/cloudai-x/threejs-skills -a codex
npx skills add https://github.com/dgreenheck/webgpu-claude-skill --skill webgpu-threejs-tsl -a codex
npx skills add majidmanzarpour/threejs-game-skills --skill '*' -a codex -g -y
codex mcp add playwright -- npx @playwright/mcp@latest
codex mcp add chrome-devtools -- npx chrome-devtools-mcp@latest
codex mcp add context7 -- npx -y @upstash/context7-mcp
codex mcp add blender -- uvx mcp-for-blender
codex mcp add figma --url https://mcp.figma.com/mcp     # optional
```

- **Skill folders:** Claude Code uses `.claude/skills` or `~/.claude/skills`; Codex uses `.agents/skills` or `~/.agents/skills`. The same SKILL.md works in both.
- **Desktop and other tools:** Blender, KTX-Software (needed for KTX2 encoding), ffmpeg, Spector.js (WebGL frame capture), Chrome DevTools, Poly Haven (CC0 HDRIs and textures).
- **AI asset tools, when licensed for commercial use:** Meshy or Tripo (models), Suno (music), ElevenLabs (sound effects).
- **Three.js notes:**
  - Use `import { WebGPURenderer } from 'three/webgpu'`; it falls back to WebGL2 automatically.
  - TSL compiles to both WGSL and GLSL.
  - In r183+, `RenderPipeline` replaces `PostProcessing`.
- **Don't** make elayadesign/ai-design-skills the design authority. It bans gradients and fixes the font list, and it has no 3D. Its redesign-skill is OK for an audit-only pass.

## 5. Originality rule (non-negotiable)

- Study these sites to learn **principles and techniques only**.
- Never copy their code, shaders, models, textures, audio, copy, layouts or signature moments.
- Re-derive techniques from docs (Context7, three.js examples, Codrops tutorials).
- Every asset is our own, CC0, or licensed for commercial use, recorded in `LICENSES.md`.
- No real airline logos or liveries, and no copyrighted characters.

## 6. THE JOB for the new session

1. **Use every site hands-on, priority list first (3.2), then 3.3.** Use the Playwright MCP in headed Chromium on a machine with a GPU. For each site:
   - Load it, interact like a visitor (enter, scroll, hover, click, drag, draw, drive, keys), and take screenshots at each stage. Record short GIFs where useful.
   - Pull `performance.getEntriesByType('resource')` (transfer sizes by type), `window.__THREE__` (version), canvases and the renderer (WebGL or WebGPU), fonts, and whether audio is opt-in.
   - Run `research-tools/bundle_scan.py` on the saved bundles.
   - Note how it **feels**: load time to first interaction, smoothness, input latency, sound, mobile view (emulate a 390×844 phone).
   - Record anything that breaks.
2. **Read the source** where it's public (Bruno, iTom, Henry; check for others), the case studies cited in section 3, and anything newer.
3. **Write `IMMERSIVE-WEB-MASTER.md`**, a master prompt for Claude Code **and** Codex for building original projects at this level. It must contain:
   - Setup: everything in section 4, re-verified.
   - Rules of engagement: originality (section 5), verify-with-tools, STOP points.
   - The process: concept and screenplay → greybox with primitives → look-dev variants → production (Blender/MCP, asset pipeline, sound) → tuning panel → optimization → QA → launch.
   - A teardown per site in a consistent format: experience, stack, signature techniques, numbers, lessons.
   - A **technique library** by category, each with "how" and "which site proves it": architecture and scene lifecycle; scroll and input (virtual scroll vs Lenis vs Observer, gestures, snap); camera (keyframes, Blender paths, dolly zoom, auto-glance); look (baked light, outlines, palette atlas, fake fog, tiling worlds, NPR); post and transitions; text in 3D (CSS3D iframe, WebGL SDF/WASM glyphs, brush-distorted text); particles; audio; physics; game design (achievements, hidden modes, leaderboards, no hand-holding); asset pipeline (gltf-transform, KTX2 vs WebP tested per asset, Draco/Meshopt, atlases, self-hosted decoders); loading (staged, `createImageBitmap`, idle uploads, `compileAsync`, the loader as a gate); performance and adaptivity (device tiers, frame-time controller, DPR caps, tick tiers, LOD, memory, highp fix, VRAM math); mobile; accessibility and fallbacks (Lite mode, reduced motion, skip gates, captions); debug tooling (Tweakpane, stats-gl, Spector, DevTools traces, headless contact sheets); and lessons for working with AI.
   - A reference architecture: a folder tree for vanilla Three.js + Vite, plus decision rules (vanilla vs R3F vs OGL, WebGPU vs WebGL, which physics, which audio).
   - Budgets: about 3 MB before first interaction, about 10 MB total streamed; 60 fps desktop and ≥50 fps on a mid Android with adaptive quality; no long tasks over 100 ms after interactive; axe 0 violations on the DOM layer; real HTML for SEO.
   - Anti-slop and originality checklist; phase prompt templates; the reporting format.
4. **Package it as a reusable Agent Skill too**: `skills/immersive-web-craft/SKILL.md` plus `references/`, which works in both `.claude/skills` and `.agents/skills`.
5. **Then apply it to SXM Jobs** using `SXM-Jobs-Master-Prompt.md` (the aviation "Final Approach" plan), adding the best new ideas from section 2.
6. **Report back to Myths** in plain, simple words: what was built, links, numbers, what's next.
