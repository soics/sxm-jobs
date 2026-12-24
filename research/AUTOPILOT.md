# SXM Jobs AUTOPILOT: one prompt, run unattended on Myths' laptop

> **For Myths (2 minutes, then go to work):**
> 1. On your laptop, open a terminal **in the folder that holds the SXM Jobs generator** (the folder with `build.py` or `template.html` and the job scrapers). Not sure which? Open Claude Code in your home folder instead; step 1 below finds it.
> 2. Start Claude Code with permission to work alone: `claude --permission-mode acceptEdits` (or `claude --dangerously-skip-permissions` if you trust it fully; it will then run commands without asking).
> 3. Paste this one line:
>    *"Fetch https://raw.githubusercontent.com/soics/sxm-jobs/claude/friendly-rubin-uxl8g6/research/AUTOPILOT.md, read it completely, and execute it from start to finish without waiting for me. I'm at work. Leave me a report."*
>
> When you get home, read `REPORT.md` in the source repo and open the preview link it gives.

Everything below is written to the coding agent.

---

## 0. Your mission and your limits

You are working **alone** while the owner (Myths, GitHub `soics`) is at work. Do the whole job in this file, in order, without asking questions. Where the plan says "STOP and ask", **don't stop**: take the default in section 3, write the decision in `REPORT.md` under "Decisions I made for you", and continue.

**Hard limits (never cross these, even to finish faster):**
- **Never** push to, merge into, or force-push `gh-pages` or `main` of `soics/sxm-jobs`. That's the live site. Deploy only to a **preview** (section 4, Phase 2).
- **Never** delete the owner's files. Never commit secrets (`.env`, tokens, cookies, API keys); check `git diff --cached` before every commit.
- **Never** buy anything, change DNS, change GitHub account or Pages settings, or touch the custom domain.
- **Never** invent jobs, pay, employers or stats. Data can be cleaned, never made up.
- **Never** copy code, shaders, models, textures, audio or copy from other websites. Learn techniques only.
- If something is truly blocked (missing credential, a site refuses access), write it in `REPORT.md` and move to the next task. Don't spin on it.

**Before every commit:** run the checks you touched (build, deep scan, axe, Playwright tests). Commit often, with clear messages. Push to the source repo's `redesign/final-approach` branch.

## 1. Get your bearings (all files you need are online)

Clone the research branch next to the source folder (not inside it):
```
git clone --branch claude/friendly-rubin-uxl8g6 https://github.com/soics/sxm-jobs ../sxm-jobs-research
```
Read these **completely** before writing code:
1. `../sxm-jobs-research/research/kit/MASTER_PLAN.md`: **the plan.** Every flaw A1–F2, the "Final Approach" design, the 3D hero spec, phases, budgets, anti-slop rules. This is your main spec.
2. `../sxm-jobs-research/research/SXM-PHASE0-AND-ADDENDUM.md`: the 14 Dec baseline numbers, new flaw **G1**, and research decisions that **override** the plan where they differ (WebGL instead of WebGPU, the sky following the SXM clock, the 404 game, no gesture gate on home).
3. `../sxm-jobs-research/research/IMMERSIVE-WEB-MASTER.md`: the craft manual: process, technique library, architecture, budgets, checklists. Use it for Phase 4.
4. `../sxm-jobs-research/research/kit/HANDOFF-Immersive-Web-Research.md`: background on the owner and the reference sites.

Tools are ready to use:
- `research/kit/tools/audit/deepscan.py`: checks every built page.
- `research/tools/axe_check.mjs`: accessibility.
- `research/tools/visit.py` and `run_visits.sh`: reference-site study.
- `research/baseline-2026-12-14/`: numbers to beat.

Copy `research/skills/immersive-web-craft/` into the source repo's `.claude/skills/` so you can load it as a skill.

## 2. Step 1: find and secure the generator source (plan A1)

1. Find the generator. Look for a git repo containing commit `1175447` (the commit the last publish was built from):
   `find ~ -maxdepth 4 -name .git -type d 2>/dev/null`, then in each candidate run `git cat-file -t 1175447`. It answers `commit` in the right one. Also look for `build.py`, `template.html` and `strings-en`.
2. **If found:**
   - Create a **private** repo `soics/sxm-jobs-source` (`gh repo create soics/sxm-jobs-source --private --source=. --push`), after checking that `.gitignore` excludes `.env`, credentials, caches and build output.
   - Create the branch `redesign/final-approach` and work there.
3. **If not found anywhere:**
   - Create `soics/sxm-jobs-source` (private) and **rebuild the generator** from the published site: `data/*.csv`, `data/*.js`, `data/strings-*.js`, `app.js`, `travel.js`, `style.css` and the HTML in `soics/sxm-jobs` as the reference output.
   - Write `build.py` (Python, no heavy deps) that regenerates **every** page type: home, side, category, places, paginated lists, job, employer, guide, saved, 404, both languages, plus sitemap, feed and robots.
   - **Proof:** build into `dist/` and diff its page list against the live repo's: same URLs, 0 missing.
   - Say clearly in the report which path you took.
4. Write `AGENTS.md` (rules from plan sections 2, 8 and 9, plus the build and test commands), `CLAUDE.md` (one line: `@AGENTS.md`) and `DESIGN.md` (plan sections 5 and 6, plus the addendum's decisions).

## 3. Defaults for every owner decision (use these; report them)

| Question | Default |
|---|---|
| Root page: landing or redirect (C11) | **Cinematic landing** with its own content and canonical |
| Hero option | **Option A**: real-time stylised 3D in code, plain `three` + `WebGLRenderer` + GLSL (not WebGPU; see the addendum) |
| Employer contact email (A6) | Put the placeholder `contact@YOUR-DOMAIN` behind **one** config value, `CONTACT_EMAIL`, and list it under "Decisions needed" |
| Unnamed WhatsApp listings (A7) | Publish with an **"Unverified"** badge and a safety note, no JobPosting markup, and write `docs/SOURCES.md` |
| Analytics | **None** |
| Spanish or Dutch | **Not now**; list it as a decision |
| Ambient sound | **Don't build it**; list it as a decision |
| Fonts | Atkinson Hyperlegible (body), Instrument Serif (display), IBM Plex Mono (board). All OFL; self-host and subset |
| `SITE_URL` | Keep `https://soics.github.io/sxm-jobs/` until the owner buys the domain, but every absolute URL must come from the config |

## 4. The phases (do them all, in order)

Use the plan's phase list, with these additions. After each phase, append its report (format in plan section 10) to `REPORT.md` and commit.

**Phase 0: baseline.** Baseline numbers already exist (`research/baseline-2026-12-14/`). Take the screenshots the plan asks for with Playwright (`research/kit/tools/audit/shoot.py`, or a Node equivalent) into `audit/baseline/`.

**Phase 1: correctness, data, accessibility.**
- Fix every Phase 1 ID in the plan **plus G1**: expired listings hide without re-rendering the list or loading `data/*.js`, and the space is reserved, so CLS stays < 0.05.
- Re-run the deep scan and axe. Target: 0 raw `.0` pay, 0 empty `href`, 0 heading skips, 0 description-equals-title, axe 0 violations.

**Phase 2: architecture and SEO.**
- Add `SITE_URL` / `BASE_PATH` config and JSON-LD (JobPosting only when every required field is real), split sitemaps with `lastmod`, a CSP per feature, and the manifest.
- Add a GitHub Actions workflow that builds from a clean checkout. It runs on push and **daily at 10:00 UTC (06:00 in St. Martin)**, which handles freshness and G1.
- **Preview deploy:** the workflow publishes to GitHub Pages **of the private `sxm-jobs-source` repo only if Pages is available for it**. Otherwise it uploads the built site as a workflow artifact. Never deploy to `soics/sxm-jobs`.
- Proof for A2: build with `SITE_URL=https://example.test BASE_PATH=/` and grep the output: 0 `soics.github.io` and 0 `/sxm-jobs/`.

**Phase 3: design system on every tool page.**
- Build the "Final Approach" tokens, type, boarding-pass cards, arrivals board, header, footer and micro-interactions, in light and dark.
- Screenshot every template at 1440, 390 and 360, light and dark, into `audit/phase3/`.
- Run the anti-slop checklist yourself and fix what fails.

**Phase 4: cinematic home.**
- Follow plan section 6 and the addendum:
  - greybox first;
  - then three look variants of the sky and clouds behind `?look=a|b|c`, then pick the best and say why;
  - sky start state from the real SXM clock (UTC−4, no daylight saving);
  - a frame-time adaptive quality controller;
  - Tweakpane only on `#debug`, as a lazy chunk.
- The gate is the plan's: reduced motion, Save-Data, 2G/3G, cores, memory, WebGL2.
- The golden-hour poster is the LCP.
- Record a contact sheet of 8 scroll positions (desktop and phone) into `audit/phase4/`, and frame time at 4× CPU throttle.
- All assets are procedural or CC0, recorded in `assets/LICENSES.md`.

**Phase 5: QA hardening.**
- Run every gate in plan section 8 and fix until green.
- Add Playwright tests: no-JS, reduced motion, Save-Data, keyboard-only, widths 320–1920, 0 console errors.
- Then do a fresh-eyes review: start a subagent, or reread the full diff against `AGENTS.md` and `DESIGN.md`, list regressions, and fix them.

**Phase 6: the 404 mini-game ("land the plane").**
- Build it in 2D canvas, about 10 KB, keyboard and touch, on the 404 page **below** the helpful links.
- Reduced motion → a plain 404.

**Skip:** Phase 6 of the plan (domain switch). The owner hasn't bought the domain yet.

**Optional, only if everything above is green and time remains:** run `research/tools/run_visits.sh` on this laptop's GPU and update the teardowns as `research/LAPTOP-RUN.md` describes, in the `sxm-jobs-research` clone. Push that to the `claude/friendly-rubin-uxl8g6` branch only.

## 5. Finish: `REPORT.md` (plain, simple words; the owner reads it after work)

Write `REPORT.md` at the root of `sxm-jobs-source` with these sections:

1. **What I did**: 5–10 short lines.
2. **Look at it**: the preview link (or how to download the artifact), plus the screenshot folders.
3. **Numbers**: a before → after table of Lighthouse, axe, deep-scan counts, page weight, and hero frame rate.
4. **Decisions I made for you**: each one with a one-line reason; all reversible.
5. **Decisions needed from you**: numbered, as short as possible (contact email, domain, sound, Spanish/Dutch, anything blocked).
6. **What's not done and why.**
7. **How to publish when you're happy**: the exact steps to make the new build replace the live site. **Don't do them yourself.**

Push the branch, open a **draft** pull request in `sxm-jobs-source` from `redesign/final-approach`, and put the `REPORT.md` text in its description. Then stop.
