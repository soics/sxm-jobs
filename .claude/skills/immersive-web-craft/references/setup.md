# Setup (re-verified 14 Dec 2026)

Every version below was read from the npm registry on 14 Dec 2026 (`npm view <pkg> version`), and every repository was confirmed to exist with `git ls-remote`. Re-check before a new project: these move monthly.

## Packages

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

## Claude Code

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

## Codex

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

## Desktop tools

- **Blender** (free). Modelling, baking light into textures, exporting camera paths.
- **KTX-Software** (`toktx`, `ktx`). Needed to make KTX2 textures.
- **ffmpeg**. Video encodes and turning screenshot sequences into contact sheets or GIFs.
- **Spector.js**. Captures one WebGL frame so you can see every draw call.
- **Poly Haven**. CC0 HDRIs and textures.

## Where to run

- Run the 3D work on a machine with a real GPU. Cloud sandboxes usually have none: WebGL falls back to software rendering (SwiftShader) and runs at a few frames per second or worse. That makes screenshots possible but makes judging feel, frame rate or input latency impossible.
- Firefox-based browsers (LibreWolf, Fennec) can't run Claude in Chrome. Playwright brings its own Chromium, so it works on any machine.
