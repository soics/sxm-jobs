---
name: immersive-web-craft
description: Use when planning, building, reviewing or optimising an immersive website (three.js/WebGPU, scroll-driven 3D, interactive hero, WebGL game-like portfolio, shader effects, spatial audio). Gives the studio process (screenplay → greybox → look-dev → production → tuning → optimisation → QA), a technique library proven on award-level sites, a vanilla three.js + Vite reference architecture, performance budgets, accessibility fallbacks, and anti-slop and originality checklists. Works in Claude Code (.claude/skills) and Codex (.agents/skills).
---

# Immersive web craft

Build original immersive sites at studio level without hurting speed, accessibility or privacy.

## Non-negotiables

1. **Content first.** Real HTML works with JavaScript off, with reduced motion, on Save-Data and on weak phones. The 3D layer is an enhancement that can fail without breaking anything.
2. **Originality.** Learn principles from other sites; never copy their code, shaders, assets, copy, layouts or signature moments. Record every asset's licence in `LICENSES.md`.
3. **Verify with tools.** Screenshot after every visual change, measure before and after every performance change, and run axe and Lighthouse before claiming done. No GPU on this machine? Say so: software WebGL can't judge feel or frame rate.
4. **STOP points.** End each phase with the report in `references/process.md` and wait for the owner.
5. **One design authority.** The project's `DESIGN.md` beats any installed design skill.

## Workflow

1. Read the project's `AGENTS.md` and `DESIGN.md`. If they don't exist, write them first (Phase 0).
2. Follow the phases in `references/process.md`: screenplay → greybox → look-dev variants → production → tuning panel → optimisation → QA → launch.
3. For each beat of the screenplay, pick techniques from `references/techniques.md`. Every entry says how it works and which site proves it.
4. Scaffold with `references/architecture.md` (folder tree + decision rules) and hold to its budgets.
5. Before each STOP, run `references/checklists.md` (anti-slop, originality, accessibility, QA gates).

## Reference files (load when needed)

| File | Load when |
|---|---|
| `references/setup.md` | Installing tools, MCPs and skills; checking versions |
| `references/process.md` | Starting a phase, writing a phase prompt, reporting |
| `references/techniques.md` | Choosing how to build a beat: scroll, camera, look, post, audio, loading, performance, accessibility, debug |
| `references/teardowns.md` | Wanting a reference: what a top site did and what to learn from it |
| `references/architecture.md` | Scaffolding a project; choosing vanilla vs R3F vs OGL, WebGPU vs WebGL, physics, audio; budgets |
| `references/checklists.md` | Before any STOP point and before launch |

## The five mistakes these sites make (avoid them)

1. No reduced-motion or lite path: none of Bruno's, iTom's or Henry's public source has one.
2. Quality picked by user agent and never re-measured: use a frame-time controller with hysteresis.
3. Everything loaded before the gate (12 MB+): stage the loading and show the HTML poster first.
4. Third-party analytics on a "personal" site: a privacy-first project must not copy that.
5. `postMessage` listeners that don't check `event.origin`.
