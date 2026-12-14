# AGENTS.md: rules for every agent working on SXM Jobs

SXM Jobs is a bilingual (EN/FR) static job board for both sides of St. Martin. `build.py` reads `data/*.tsv`, copies `web/`, and writes about 2,400 pages to `site/`. The live site is the `gh-pages` branch of `soics/sxm-jobs`, written only by `tools/publish.sh`. Design authority: `DESIGN.md`. Data layout and the weekly update: `README.md`.

## Commands
- Build: `python3 build.py` (runs its own self-test first).
- Link and markup check: `python3 tools/check_site.py` (must report 0 problems).
- Deep scan: `python3 -I tools/audit/deepscan.py site`.
- Travel test: `node tools/test_travel.js`.
- Source links: `python3 tools/check_sources.py` (0 dead).
- Browser tests (Firefox via playwright-core): set `PW_CORE` and `PW_FIREFOX` as in `.agents/HANDOFF-codex.md`, then `node web/proto/test.cjs` (fixtures) and `node web/proto/test.cjs --site` (serve `site/` on 127.0.0.1:8766; runs with JS on and off).
- Accessibility: `node tools/audit/axe_check.mjs`.
- Publish (owner's word only): `tools/publish.sh` builds and commits the gh-pages tip; `tools/publish.sh --push` pushes it.

## Rules
- Fix problems in the generator, templates or data, never by editing generated HTML in `site/`.
- Never invent jobs, pay, employers, contacts or stats. Data can be cleaned, never made up. No personal names or private numbers in `apply` or `contacts`; WhatsApp sources are named generically.
- Never push to `gh-pages` or `main`, and never deploy, without the owner's OK. Never commit secrets; check `git diff --cached` first.
- Never copy code, shaders, models, textures, audio or copy from other websites. Learn techniques only. Record every asset's source and licence in `assets/LICENSES.md`.

## Non-negotiables (keep these strengths)
- Works without JavaScript: all listings, pages and navigation are static HTML. JS only enhances.
- Strict CSP via `<meta http-equiv="Content-Security-Policy">`. Loosen it only per feature, as narrowly as possible, and record each change in `DESIGN.md`, section "Security".
- Accessibility: 44 px targets, skip link, visible focus ring, `prefers-reduced-motion` respected, Save-Data respected.
- Privacy: no accounts, no third-party scripts, saved jobs in `localStorage` inside try/catch. No analytics unless the owner decides otherwise (then the footer text must change).
- EN/FR parity: every UI string exists in both languages in `data/strings.tsv`, and the French reads naturally.
- The commute feature (`web/travel.js`, routes data) and saved jobs keep working.
- INSEE Sirene (Licence Ouverte) and OpenStreetMap (ODbL) attribution stays in the footer.

## Budgets and quality gates (definition of done)
| Gate | Target |
|---|---|
| Lighthouse mobile, tool pages (list, detail, employer, guide) | Performance 95+, Accessibility 100, Best Practices 100, SEO 95+ (at the real domain) |
| Lighthouse mobile, home with hero | Performance 90+, Accessibility 100, LCP 2.5 s or less, CLS under 0.05, TBT 200 ms or less |
| INP | 200 ms or less on home and the jobs list |
| Tool page weight | 150 KB transferred or less, no WebGL |
| Home hero JS | 300 KB gzip or less including three, gsap and lenis, loaded after first paint |
| Hero assets | 1.5 MB desktop, 600 KB mobile at most |
| Frame rate | 60 fps on a mid-range laptop; 30 fps or better at 4x CPU throttle, or the gate falls back to the poster |
| axe (wcag2a/aa, 2.1, 2.2, best-practice) | 0 violations on all templates, EN and FR |
| Deep scan | 0 broken links, 0 empty href, 0 empty sections, 0 heading skips, 0 raw ".0" pay, 0 description-equals-title, 0 `soics.github.io` after the domain switch |
| No-JS | All listings, static filter fallbacks and navigation reachable |
| Reduced motion | No scroll-scrubbed motion, same content |
| Widths | No horizontal scroll at 320, 360, 390, 768, 1024, 1440, 1920 |
| Browsers | Chrome, Safari (iOS), Firefox latest; the hero degrades to the poster where unsupported |
| Console | 0 errors, 0 CSP violations |

## Anti-slop rules
No purple or blue gradient blobs, no glassmorphism cards everywhere, no generic three-column feature grid with emoji icons, no centred hero with two pill buttons and a fake "Trusted by" row, no invented stats or testimonials, no "Unlock your potential / Elevate / Seamless" copy, no Inter or Roboto as the display face, no brush-stroke underlines, no tilted mockup cards, no stock clip-art, no bounce or spring on everything, no scroll-jacking that traps the user, no autoplaying sound, no loader longer than the content takes, no 3D on pages whose job is a list, no real airline logos or liveries, no copyrighted characters or artwork.

What makes it feel expensive instead: one strong idea carried through every detail, restraint, real local specificity (Maho, golden hour, the arrivals board), tight typography, consistent motion curves, perfect states (hover, focus, empty, loading, error, offline), and speed.
