# SXM Jobs: Phase 0 baseline (14 Dec 2026) and research addendum to the master plan

This applies `IMMERSIVE-WEB-MASTER.md` to the "Final Approach" plan (`docs/MASTER_PLAN.md` in the audit kit). It changes nothing on the live site.

## 1. Where Phase 0 stands

| Step | Status |
|---|---|
| Find the generator source | **Blocked.** The generator source is not in `soics/sxm-jobs`; see below. |
| Branch | Work is on `claude/friendly-rubin-uxl8g6` (this session's branch), not `redesign/final-approach`; nothing is deployed |
| Baseline numbers | **Done** on the built output (below; raw files in `baseline-2026-12-14/`) |
| Baseline screenshots | The 13 Dec set in the audit kit still stands; nothing has changed visually since |
| `AGENTS.md` / `CLAUDE.md` / `DESIGN.md` | Not written: they belong in the source repo, which isn't available |

**Why the source is missing.**
- The repo has 5 commits. `build.py` in commits `edeeb29` and `2349a54` is a 158-line script that builds one `index.html` from `data/jobs.tsv`. It's an early prototype, not the generator for today's 2,396 EN/FR pages.
- The publish commits name source commits `1175447` and `57b09ca`. Neither exists in this repo.
- The only repository this session can see is `soics/sxm-jobs`.

**Decision needed from Myths:** where the generator lives. Push it to a private GitHub repo and attach it to the session. The plan's A1 wants this anyway.

## 2. Baseline (14 Dec 2026, built output served locally at `/sxm-jobs/`)

**Deep scan** (`tools/audit/deepscan.py`, 2,396 pages, 1,703 sitemap URLs). These match the 13 Dec audit.

| Check | Count | Flaw ID |
|---|---|---|
| Description repeats title | 844 | E2 |
| Duplicate `<title>` | 763 | E3 |
| Heading level skipped (employer pages h1→h3) | 164 | D3 |
| Raw `.0 Euros` pay text | 50 | B5 |
| "Posted in YYYY" year-only date | 36 = 23 EN job pages + 13 EN list/employer pages | B3 |
| Empty `href` | 1 page (404.html, both language links) | C10 |
| Missing from sitemap | 692 = 674 paginated lists (fine) + 18 job pages (9 per language) | E4 |

**axe-core 4.14.1** (WCAG 2.0–2.2 AA + best practice, 11 templates). No page scrolls sideways at 360 px. 0 console errors.
- `label-content-name-mismatch` (serious): all 11 templates, the EN/FR switch (D1).
- `aria-allowed-role` (minor): jobs list, places list, category, saved (D2).
- `heading-order` (moderate): jobs list, places list, category, employer (D3).

**Lighthouse 13.8.0 mobile** (local server without gzip, so the byte counts are uncompressed):

| Page | Perf | A11y | BP | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Home | 100 | 100 | 100 | 92 | 1.3 s | 0 | 30 ms |
| Jobs list | **92** | 99 | 100 | 92 | **2.8 s** | **0.117** | 0 ms |
| Job detail | 100 | 100 | 100 | 92 | 0.8 s | 0.032 | 0 ms |
| Employer | 100 | 98 | 100 | 92 | 0.8 s | 0 | 0 ms |

- SEO 92 on every page: `robots.txt` is not at the host root (A4). The domain move fixes it.
- The jobs-list drop is a new flaw, G1 below.

## 3. New flaw found

- **G1 · High. Expired listings stay "open" between publishes, and expiring them costs a layout shift.**
  - Evidence: one job closed on 13 Dec. On 14 Dec, 8 static pages (EN and FR jobs list, Transport category, the job page, and the IslandGo employer page) still say "Apply by 13 Dec 2026".
  - With JavaScript on, `refreshDeadlines()` (`app.js:532`) hides the card and calls `render()`. That downloads the whole side index (`data/sint-maarten.js`, 172 KiB uncompressed) and replaces `#results`. That causes CLS 0.117 and pushes LCP to 2.8 s.
  - The 13 Dec audit didn't see this because nothing had expired yet. The same thing will happen on the live site every day a deadline passes without a publish.
  - **Fix:**
    1. A scheduled daily rebuild (a GitHub Actions `cron` in the A1 workflow), so static pages are never more than a day stale. This also serves B3 (freshness).
    2. In `app.js`, when deadlines expire, only hide those cards and update the count text, without a full `render()` and without loading the index.
    3. Reserve the list's height while JavaScript adjusts it.
  - **Proof:** Lighthouse on the jobs list the day after a deadline shows CLS < 0.05 and no `data/*.js` request.

## 4. What the research changes in the "Final Approach" plan

| Idea (handoff §2) | Verdict | How, and why |
|---|---|---|
| Hero renderer | **Plain `three` + `WebGLRenderer` + GLSL, not WebGPU** | Measured: minimal WebGL bundle 129 KB gzip, WebGPU 217 KB; GSAP + ScrollTrigger + Lenis 49 KB. The plan's hero budget is 300 KB gzip: the WebGL route leaves about 120 KB for scene code, while the WebGPU route leaves about 34 KB. A stylised sky, clouds, water and a primitive plane don't need WebGPU. |
| Atmos as the main reference | **Yes** | Cloud layers you descend through, plus a plane, is the same beat as the plan's 6.1 steps 1–3. Learn its layering and staging (not its assets). Verify hands-on first (LAPTOP-RUN.md). |
| Sky follows the real SXM clock | **Yes, as the hero's starting light only** | St. Martin is UTC−4 year-round (no daylight saving). A visitor at 9 pm starts at dusk/night, at noon in bright day; the scroll still drives the descent and lands on the arrivals board. Pure maths, about 1 KB. Keep golden hour as the poster (LCP) so first paint is always the brand image. |
| Opt-in sound (trade winds, waves, distant jet) | **Yes, if Myths approves** (the plan already requires that) | Off by default with a visible toggle. Nothing downloads until it's switched on. Never on Save-Data or 2G/3G. Waves and wind can be synthesised from noise (0 KB of files); the jet needs one short CC0 sample. Low-pass the jet while it's "behind" the clouds. |
| Tuning panel (Tweakpane) | **Yes, `#debug` only** | Loaded as a separate chunk only when the URL has `#debug`, so it costs normal visitors nothing. Save tuned values as JSON defaults. |
| Adaptive quality | **Yes** | Start tier from cores and memory (the plan's gate), then a frame-time controller: down at > 22 ms, back up at < 12 ms, with cool-downs. If tier 0 still misses 30 fps, fade to the poster. |
| No heavy 3D or audio on Save-Data / slow connections | **Already in the plan** | Keep the existing `saveData` guard; add the `effectiveType` check for 2G/3G. |
| Gesture gate ("draw to enter") | **No on the home page** | The search box must work on first paint for job seekers on phones. A gate there costs real users time. Use a gesture only as the 404 mini-game's optional start. |
| "Land the plane" mini-game | **Yes, on the 404 page, after the helpful links** | Build it in 2D canvas, not three.js: about 10 KB instead of 130+. Arrow keys / tap to control pitch and throttle; land on the SXM runway from the Maho side. Keyboard playable. Reduced motion → plain 404. The page still leads with "This page moved, try these". |
| Achievements | **No** | It's a job board. The one hidden thing (the 404 game) is enough personality. |
| Screen-reader mirror of the 3D | **Not needed** | All hero content is already real HTML (plan §6.3). The canvas is decorative: mark it `aria-hidden="true"`. |
| Agent eyes | **Yes** | After each hero change: a contact sheet of 8 scroll positions at 1440×900 and 390×844, plus frame time at 4× CPU throttle. Run on the laptop GPU, not in the cloud. |

## 5. Order of work once the source is available

1. Phase 0 completes: write `AGENTS.md` / `CLAUDE.md` / `DESIGN.md` in the source repo.
2. Phase 1 includes G1 together with B3 (they share the freshness fix).
3. Phase 2 adds the daily `cron` to the Actions workflow.
4. Phase 4 builds the hero with the decisions in section 4.
5. The 404 game is a separate, small task after Phase 5.
