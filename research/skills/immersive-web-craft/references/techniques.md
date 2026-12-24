# Technique library

Each entry gives the **how** and **which site proves it**. Evidence labels match `teardowns.md`: [code], [scan], [notes]. The code samples are minimal sketches written for this library, not copied from any site.

## 1. Architecture and scene lifecycle

- **One ticker, ordered systems.** One `requestAnimationFrame` (or `renderer.setAnimationLoop`) loop. Systems register `tick(dt)` with a priority: input → simulation → camera → world → audio → render → stats. Write the order in the README. *Bruno [code].*
- **Clamp delta.** `dt = Math.min(now - last, 1/30)` so a backgrounded tab doesn't teleport physics. *Bruno [code].*
- **Scenes as segments.** Each section implements `enter()`, `scrub(p)`, `update(dt)`, `teardown()`. A director mounts at most the current scene and the next one, and never more than two during a transition. *ZERO, Giulio [notes]; iTom mounts 3 corridor segments [notes].*
- **Jump consistency.** When the user jumps ahead (anchor link, End key), run the skipped segments' `scrub(1)` so state is as if they had scrolled. *ZERO [notes].*
- **Pause when unseen.** Stop the loop when the canvas is off screen (`IntersectionObserver`) or the tab is hidden (`visibilitychange`). Dispose everything on `pagehide`.
- **Context loss.** Listen for `webglcontextlost`: stop, show the poster or lite version, and offer a reload. Low-end phones lose contexts under memory pressure. *iTom skips warm-up on LOW for this reason [code].*

## 2. Scroll and input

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

## 3. Camera

- **Named keyframes.** An enum of states (LOADING, IDLE, DESK…), each with a position, target and FOV, tweened between. Easy to tune and to reason about. *Henry [code].*
- **Splines from Blender.** Export a curve as points and drive the camera or instanced objects along a `CatmullRomCurve3`. *Giulio [scan + notes].*
- **Dolly zoom.** Move the camera toward the subject while widening the FOV, keeping the subject's size constant: `dist = h / (2 * tan(fov/2))`. One second on ENTER is enough. *Giulio [notes].*
- **Auto-glance and re-centre.** Ease the camera toward points of interest as you pass, then back to centre. *iTom [code].*
- **Frame-rate-independent damping.** `x += (target - x) * (1 - Math.exp(-lambda * dt))`. Never `x += (target - x) * 0.1`: that runs twice as fast on a 120 Hz screen. *Juan Mora Romero [notes].*

## 4. Look

- **One strict art constraint.** A 16×16 palette atlas (Messenger), black-and-white until something happens (iTom, Ponpon, The Sleepers), or a single palette texture for every object (Bruno [code]). Constraint is what makes a site look designed.
- **Baked lighting.** Bake light in Blender (Cycles) into textures or lightmaps on a second UV set, and render with `MeshBasicMaterial`. Real-time lights are the first thing to cut. *Henry [notes], Bricelab [notes].*
- **Outlines.** Inverted hull: duplicate the mesh, flip normals, push along normals, and draw it black. *The Sleepers [notes].*
- **Fake fog.** Mix toward the fog colour by height and distance in `onBeforeCompile`, or a TSL node, with a noise texture for variation. *The Sleepers [notes].*
- **Tiling worlds.** One chunk on a 3×3 grid, re-centred under the camera, gives endless streets or sea. *The Sleepers [notes].*
- **Reveal shaders.** Threshold a noise or brush texture against a progress uniform to go from grayscale to colour, or from paper to paint. *iTom, The Sleepers [notes].*
- **Sky.** A gradient-dome shader driven by the sun's elevation. It can follow the real local clock. *davesocozy [notes].*

## 5. Post-processing and transitions

- **WebGPU path.** `new THREE.RenderPipeline(renderer)` with TSL nodes: `pass()`, `bloom()`, and `mrt` with emissive for selective bloom. Cut passes per quality tier. *Bruno [code].*
- **Cheap DOF.** A few offset samples blended by screen distance from the focus band; far cheaper than a real bokeh pass. *Bruno [code].*
- **Shockwave transition.** A noise mask plus a moving ring band that offsets UVs radially, with a small RGB split. *Giulio [notes].*
- **Cross-document View Transitions** for multi-page sites: `@view-transition { navigation: auto; }` plus `view-transition-name` on shared elements.

## 6. Text in and over 3D

- **Real HTML over the canvas** is the default. It's selectable, accessible and indexable.
- **A real web page in 3D.** Use `CSS3DRenderer` with an iframe, and a transparent `NoBlending` plane at the same transform to punch through the WebGL layer. *Henry [code].*
- **GPU text.** Use SDF/MSDF glyphs (troika-three-text) or WASM-generated glyph geometry. *Messenger [notes].* Only use it when text must live inside the scene.
- **Brush-distorted text.** Keep mouse history in a ping-pong render target and offset the text UVs by it. *Giulio [notes].*

## 7. Particles and crowds

- `InstancedMesh` for many identical things, `BatchedMesh` for many different meshes in one draw call. *Giulio [scan].*
- Animate along curves in the vertex shader with a per-instance offset, which costs no CPU per instance.
- `MeshSurfaceSampler` to scatter points on a model. Shuffle the order so partial loading still looks complete. *Bricelab [notes].*

## 8. Audio

- **Opt-in by default.** Show a visible toggle and never autoplay. Skip downloading audio entirely on Save-Data or slow connections (`navigator.connection.saveData`, `effectiveType` of `2g` or `3g`). *Ten Years Away [notes].*
- **Make it alive.**
  - Randomise rate (±10–70 %) and volume per play.
  - Position ambience at random points around the listener.
  - Fade asymmetrically: slow in, fast out. *Bruno [code].*
- **Distance and occlusion.** Map camera distance to a `BiquadFilterNode` low-pass cutoff to get the "behind a wall" effect. *Henry [code], Joseph San and 6G [notes].*
- **Schedule on the audio clock.** Use `ctx.currentTime + offset`, not `setTimeout`, so sound stays tight under load. *goodgrowth [notes].*
- **Sync sound to the first rendered frame** of an event, not the input event. *ZERO [notes].*
- **Synthesis.** Short UI ticks and whooshes can be generated with oscillators and noise buffers, so no files to download. *Daiki Fujita [notes].*

## 9. Physics

- **Rapier** (WASM) for vehicles and many bodies. *Bruno [code].*
- **cannon-es** is simpler but slower. *Aurel [notes].*
- **Matter.js** for 2D. *Ponpon [notes].*
- **Tick tiers.** Run physics at 60 Hz, secondary logic at 30 Hz and ambient logic at 10 Hz. *Aurel [notes].*
- Most scroll sites need **no physics**: springs and damping are enough.

## 10. Game design

- **Achievements as the tutorial.** Each one teaches an affordance. *iTom [code], Bruno [code].*
- **Hidden modes and secrets.** Konami code (Bruno [code]); modes (Daiki); a 404 mini-game (6G).
- **No hand-holding.** Let the world show what's possible, with a skip for those who want out.
- **Leaderboards** need a server and moderation (Bruno uses a moderation model for "whispers"). Don't add them to a static site casually.

## 11. Asset pipeline

- **Models.** `gltf-transform optimize in.glb out.glb --compress meshopt --texture-compress webp --texture-size 1024`. Then check the result by eye.
- **Textures, per asset, never globally.** *Bruno's per-path presets [code]; ZERO's previewer [notes]; iTom rejected KTX2 because it hurt the hand-drawn art [notes].*
  - Colour/albedo: ETC1S KTX2 (small, GPU-native) or WebP if artefacts show.
  - Data maps (masks, noise, SDF): single channel, linear.
  - Palettes and gradients: UASTC with mipmaps.
- **Atlases.** Pack many small images into a few atlases to cut requests and draw calls. *ZERO [notes].*
- **Decoders.** Self-host the Draco, Meshopt and Basis decoders, which also keeps the CSP strict. *ZERO [notes].*
- **Record every asset** (source, author, licence) in `LICENSES.md`.

## 12. Loading

- **First paint is HTML.** The poster image or LCP element is real HTML. 3D loads after first paint or at idle.
- **Staged.** Load what the first screen needs, then the rest during the first interaction or transition. *Ten Years Away [notes].*
- **Decode off the main thread.** `createImageBitmap`, then GPU uploads at idle in small tiles (256²). *ZERO [notes].*
- **Shader warm-up.** Either `renderer.compileAsync(scene, camera)` (iTom [code]) or render hidden objects once into a tiny target (Bruno [code]). Do it during the preloader.
- **The loader as a gate.** Make loading part of the story (ASCII brackets, "Insert Disc"), cap it, let any key or tap skip it, and skip it for returning visitors. *Giulio, goodgrowth, Juan [notes].*

## 13. Performance and adaptivity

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

## 14. Mobile

- Native touch scroll, one-finger controls, and gyroscope behind a permission tap.
- Lower DPR and fewer passes, and freeze reflections on phones. *Bricelab [notes].*
- Test on a real mid-range Android and an iPhone. Throttled desktop profiles miss GPU and memory limits.

## 15. Accessibility and fallbacks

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

## 16. Debug tooling

- **URL-hash switches**: `#debug` (Tweakpane), `#stats` (draw calls, triangles, textures), `#inspector`, `#skip`. They ship in production but cost nothing until asked for. *Bruno [code].*
- **Save tuned values as JSON** and load them as the defaults. *Ponpon [notes].*
- **stats-gl** for GPU time, **Spector.js** for draw calls, and **Chrome DevTools traces** (via the DevTools MCP) for long tasks and INP.
- **Headless contact sheets.** Script the camera through N points, screenshot each, and tile them with ffmpeg. This gives the agent eyes. *funtech [notes].*

## 17. Working with AI

- **AI writes the code; humans bring the concept, the references, many variants, the "no", and the tuning.** 6G: 1,284 messages, 630 deploys, about 40 layouts. ZERO: AI drafts, manual polish.
- **Give the agent eyes.** It must screenshot and contact-sheet its own output after every visual change.
- **Give the agent memory.** Rules go in `AGENTS.md` (with `CLAUDE.md` containing `@AGENTS.md`). Add a rule every time you correct the same mistake twice.
- **Ask for variants, not one answer**, e.g. "three versions of the cloud layer, screenshot each".
- **Write the screenplay before code, and greybox with primitives before assets.** *iTom [notes].*
