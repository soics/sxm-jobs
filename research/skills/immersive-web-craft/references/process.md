# Process, rules of engagement, phase prompts, reporting

## Rules of engagement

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

## The process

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

## Phase prompt templates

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

## Reporting format (after every phase)

```
Phase N: <name>
Done:          <what changed, one line each, with file paths>
Proof:         <commands run + numbers before → after>
Screenshots:   <paths>
Not done/why:  <deferred items and reason>
Decisions needed: <numbered questions, smallest possible>
```
