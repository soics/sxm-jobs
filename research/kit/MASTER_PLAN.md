# SXM Jobs: master rebuild prompt (for Claude Code or Codex)

> **How to use this (for Myths):**
> 1. Run the setup commands in section 0 once.
> 2. Open Claude Code or Codex **in the folder that holds the site's source code** (the generator, not just the built pages).
> 3. Save this file there as `docs/MASTER_PLAN.md`, then send: *"Read docs/MASTER_PLAN.md completely and start Phase 0. Stop at every STOP point and wait for me."*
>
> Everything below this line is written to the coding agent.

---

## 0. Setup (done once by the human, before the agent starts)

**Claude Code**: type the `/` commands inside a Claude Code session and the others in a terminal.
```
/plugin install frontend-design@claude-plugins-official
/plugin marketplace add greensock/gsap-skills            # then open /plugin and install the GSAP skills
/plugin marketplace add ChromeDevTools/chrome-devtools-mcp
/plugin install chrome-devtools-mcp@chrome-devtools-plugins
claude mcp add playwright npx @playwright/mcp@latest     # terminal
npx ctx7 setup --claude                                  # terminal: Context7, current library docs
```

**Codex**: run these in a terminal. The skills CLI detects installed agents; drop `-a codex` and pick Codex if it asks.
```
npx skills add https://github.com/anthropics/skills --skill frontend-design -a codex
npx skills add https://github.com/greensock/gsap-skills -a codex
codex mcp add playwright -- npx @playwright/mcp@latest
codex mcp add chrome-devtools -- npx chrome-devtools-mcp@latest
codex mcp add context7 -- npx -y @upstash/context7-mcp
```

**Both**: install as project dev dependencies once the source repo has a `package.json`:
```
npm i -D vite three gsap lenis playwright @axe-core/playwright lighthouse @gltf-transform/cli
```
Also needed: `ffmpeg` (only if the video hero option is chosen) and Blender (optional, free).

**Do not install other design skills.** In particular, do not make `elayadesign/ai-design-skills` (landing-page-design) the design authority. Its hard rules (flat backgrounds with no gradients, a fixed font list) conflict with this brief. `elayadesign/redesign-skill` may be used **only** as an extra audit pass after Phase 3. `DESIGN.md` (written in Phase 0) is the single design authority for this project.

---

## 1. Mission

SXM Jobs (live at `https://soics.github.io/sxm-jobs/`, built output in `github.com/soics/sxm-jobs`) is a bilingual (EN/FR) static job board for both sides of St. Martin. It lists vacancies and "places to ask" (employers), with saved jobs, bus/commute estimates, a beginner's application guide, and no accounts or tracking.

Your job is to take it from "clean but generic and thin" to a site that looks and feels like a top studio built it, with **no loss** of speed, accessibility, privacy or bilingual parity. In priority order:

1. **Trust and correctness.** Real job seekers use this on phones with mobile data. Wrong, stale or thin information does more damage than plain visuals.
2. **Domain-ready architecture.** The owner is about to buy a custom domain.
3. **A distinctive, premium design system** across every page.
4. **A cinematic, interactive 3D aviation landing experience.** It goes on the home page only, enhances progressively, and never blocks the search tool.

You are a senior team: art director, design engineer, WebGL/motion developer, accessibility specialist, SEO engineer, and QA lead. Act like it. Verify everything with tools. Never claim something works without running it.

---

## 2. Non-negotiables (current strengths you must keep)

Measured on 13 Dec 2026 with Lighthouse (simulated mobile, local server). Home: performance 99, accessibility 100, best practices 100, LCP 1.9 s, 136 KiB transferred. Jobs list: performance 99, accessibility 98.

- **Works without JavaScript.** All listings, pages and navigation are static HTML. Keep that: JS enhances and never gates content.
- **Strict CSP** via `<meta http-equiv="Content-Security-Policy">`. Loosen it only per feature, as narrowly as possible, and document every change in `DESIGN.md` → "Security".
- **Accessibility:** 44px targets, skip link, visible focus ring, `prefers-reduced-motion` respected (the current scene code already bails out on reduced motion and `navigator.connection.saveData`; keep that behaviour).
- **Privacy:** no accounts, no third-party scripts, saved jobs in `localStorage` with try/catch. If analytics is ever added (owner's decision), the footer text must change to stay truthful.
- **EN/FR parity:** every new UI string goes into both `strings-en` and `strings-fr` (and any build templates). FR pages need natural French, not literal translation.
- **Commute feature** (`travel.js`, `data/routes.js`) and **saved jobs** must keep working.
- **Attribution** for INSEE Sirene (Licence Ouverte) and OpenStreetMap (ODbL) stays in the footer.
- **Performance budgets** in section 8 are hard limits.

---

## 3. Facts about the current build (from the 13 Dec 2026 audit)

- `github.com/soics/sxm-jobs` holds **only generated output**: 2,396 HTML pages, 275 job pages per language, 501 employer pages per language, and 1,703 sitemap URLs. Commits look like `Publish SXM Jobs 2026-12-13 from 1175447`. The generator (`build.py`, `template.html`, the scrapers) was in early commits and was **deleted in commit 515dc3c**. The real source lives somewhere else.
- Runtime files: `app.js` (706 lines; search, filters, saved jobs, scene animation), `travel.js`, `style.css` (199 lines), `data/*.js` search indexes (`saint-martin.js` is 756 KB, loaded on first search), `scenes/*.svg` (layered SVG views `#far`, `#subject`, `#near`), `icons/*.svg`, `og/*.png` (19 MB), `fonts/atkinson-*.woff2`.
- Data: `data/sint-maarten-jobs.csv` has 215 rows (77 open, 99 old, 39 closed). `data/saint-martin-jobs.csv` has 60 rows. Dutch-side sources: nesc.sx 105, workSXM 17, "a WhatsApp job group" 14, LinkedIn 12, wyccf.org 11, sxm-placement.com 10, diviresorts.com 9, SimplyHired 5.

---

## 4. Every flaw found: fix all of them

Format: **ID · severity · what's wrong (evidence) → fix → how to prove it's fixed.**
Fix flaws **in the generator/templates/data pipeline**, never by hand-editing generated HTML.

### A. Architecture and "back end" (the static build pipeline)

- **A1 · Critical.** The generator source isn't version-controlled with the site (see section 3). If that laptop dies, the site can't be rebuilt, and nothing can be reviewed or tested in CI. → Put the source in a **private** GitHub repo (or `src/` in this one). Build and deploy with a GitHub Actions workflow that publishes a Pages artifact, and stop committing build output. → CI builds from a clean checkout; the deployed site matches; the repo no longer grows by megabytes per publish (currently 66 MB of built files).
- **A2 · High.** `https://soics.github.io/sxm-jobs/` is hard-coded in every canonical, hreflang, `og:url`, `og:image`, the sitemap (1,703 URLs), `feed.xml` and `robots.txt`. `404.html` uses root-absolute `/sxm-jobs/...` paths for CSS, JS and links. All of it breaks or points at the old host after the domain move. → Add a single `SITE_URL` and `BASE_PATH` config used for every absolute URL and every asset path. → Build with `SITE_URL=https://example.test BASE_PATH=/`, then grep the output: zero occurrences of `soics.github.io` or `/sxm-jobs/`. The 404 page renders styled at `/` and at `/sxm-jobs/`.
- **A3 · High.** Custom-domain trap. With "deploy from branch", a publish that replaces the tree without a `CNAME` file makes GitHub drop the custom domain. A GitHub Actions Pages deploy doesn't need a `CNAME` file. → Use the Actions deploy (A1). If branch deploy is kept, the build must emit `CNAME`. → Two consecutive deploys keep the domain.
- **A4 · Medium.** `robots.txt` and `sitemap.xml` sit under `/sxm-jobs/`. Crawlers only read `robots.txt` at the host root, so today it's ignored. The domain move fixes this. → After the move, `https://<domain>/robots.txt` lists the sitemap; split sitemaps per language with `<lastmod>` (see E4).
- **A5 · Medium.** CSP will block the new features. `connect-src 'none'` blocks fetching GLB, JSON and video. There's no `media-src`, so `default-src 'none'` blocks `<video>`. There's no `worker-src`, so it falls back to `script-src 'self'`, which blocks `blob:` workers (Draco, KTX2, Basis). There's no `'wasm-unsafe-eval'`, which the Draco/Meshopt/Basis WASM decoders need. → Add only what the chosen hero uses, on the home page only. → Zero CSP violations in the console on every template.
- **A6 · Medium.** There are no trust or legal pages and no contact email. Employers can only "DM @mv.lls on Instagram". → Add an About page (who runs it, how listings are collected and checked), Privacy, Terms/Disclaimer, and a visible **"We never charge job seekers. Never pay to apply."** scam warning. Give employers a contact email on the new domain (or a simple form; update `form-action` if you embed one). Ask the owner which address to use. → Pages exist in EN and FR and are linked from the footer.
- **A7 · Medium.** Data permissions and safety. Listings are copied from LinkedIn, Indeed, SimplyHired and WhatsApp groups. Example: job `4b366cac` is a "restaurant in town (unnamed)" whose only contact is "Text 588-2509", sourced from a WhatsApp group. An unnamed employer with a phone-only contact is a classic scam pattern, and the number may be a private person's. → For each source, record in `docs/SOURCES.md` the terms of use and whether we link out or copy text (prefer short facts plus a link to the original). Unnamed WhatsApp listings get an "Unverified" badge and a safety note, or aren't published until checked. Write this up as a decision for the owner. This isn't legal advice, so tell him to check the terms himself.
- **A8 · Low.** `<meta name="theme-color" content="#0b3c5d">` matches nothing in the palette, and there's no web app manifest (`manifest-src 'none'`). → Theme colour comes from the new tokens. An optional manifest ("Add to Home Screen") is a nice-to-have.
- **A9 · Low.** `data/saint-martin.js` (756 KB) loads whole on the first search. → Split jobs and places, or lazy-load places only on the Places tab. Measure before and after.

### B. Data and content (the biggest reason the site feels auto-generated)

- **B1 · High.** 205 of 275 job pages (75%) say "Pay not listed". Only 21 of 215 Dutch-side rows have any pay. → Pay can't be invented. Redesign the empty state: "Pay not listed · ask at interview", in a quieter style than real pay, with real pay visually prominent wherever it exists. Add a "Shows pay" filter, which already exists as `published`; surface it as a chip. → Visual QA.
- **B2 · High.** 92 of 275 job pages (33%) say "Employer not named" (mostly NESC portal). → Show "Posted through NESC (employer not named)" plus a one-line explanation of how to apply through NESC. → Copy reviewed in EN and FR.
- **B3 · High.** Freshness is overstated. The Dutch side shows 176 "vacancies" = 77 open + 99 old. Dates: 35 exact, 144 month only, 28 year only, 8 blank. 23 English job pages carry a year-only date ("posted in 2026") next to an open status. → Only say "Hiring now" for listings confirmed open in the last 14 days. Rename `old` to "Older posting · check it's still open", sort and group older postings after open ones, and exclude them from headline counts ("77 open now · 99 older"). Auto-expire anything older than 60 days unless re-verified. → Counts on the home page equal the open-only count.
- **B4 · Medium.** 112 of 275 job pages say "No requirements listed" and still render a whole section. → Hide empty sections and show a compact "Details on the original posting →" link instead. → The deep scan finds no section with fewer than ~20 characters of content.
- **B5 · Medium.** Raw source pay text leaks: 25 Saint-Martin rows (50 pages) show strings like "Annuel de 40000.0 Euros à 45000.0 Euros" and "Horaire de 13.0 Euros à 14.0 Euros". Ranges repeat the currency code: "EUR 3,333–EUR 3,750 per month". → Normalise in the pipeline to "€3,333–3,750 / month (€40,000–45,000 / year)" and "€13–14 / hour", and drop `.0`. Use the currency symbol once per range, with locale-correct formatting (FR: `3 333–3 750 €`). → The deep scan finds 0 matches of `\d+\.0 Euros`.
- **B6 · Medium.** Wrong categories. Example: "Actual (agence intérim, Saint-Martin)", a temp agency, is filed under **Health & caring**. Staffing agencies (Placement Network, Actual, Adecco, Winsearch, Tempo, and others) are scattered across categories. → Add an "Agencies & recruiters" category or tag. Write rule-based checks (name contains intérim/interim/placement/staffing/recrutement/recruit → agency) and list suspected miscategorisations in `audit/categories.md` for the owner to review. → The review list exists, and Actual is fixed.
- **B7 · Medium.** Thin employer pages: 419 of 501 employer pages per language list no open job (838 thin pages across EN and FR). → Mark employer pages with no open jobs **and** no verified contact `noindex,follow` and remove them from the sitemap. Keep them reachable from in-site search. → The sitemap only lists employer pages with jobs or a verified contact.
- **B8 · Low.** Untranslated source text: English pages show French requirements ("CDI; expérience 1 An(s); France Travail"). → Keep the original text in `lang="fr"` (already partly done), add "Original in French", and translate the common terms with a glossary (CDI → permanent contract, CDD → fixed-term, expérience 1 an → 1 year of experience).
- **B9 · Low.** "Getting there" shows only the side name ("Saint-Martin") when no starting area is set, so it reads as an empty section. → Show an inline "Where do you start from?" select that sets the existing origin.

### C. UX and UI

- **C1 · High.** The visual identity reads as a template: monochrome corporate blue, a brush-stroke underline under the H1 (`icons/brush.svg`), "SXM" lettering on an arc, a tilted card holding flat clip-art (`scenes/*.svg`). Nothing says *this island*. → Replace it with the design system in section 5. Delete the brush underline, arc lettering and tilted card.
- **C2 · Medium.** `body { font-variant-numeric: slashed-zero tabular-nums }` makes every zero render as "Ø": "Ø vacancies", "2Ø26", "13ØØ". → Remove `slashed-zero` globally. Use tabular numbers only in tables and boards.
- **C3 · Medium.** The home page lists categories in a fixed order, so "IT & Tech: 0 vacancies" comes first. Five categories have 0 vacancies (IT, Government, Beauty, Cleaning, Other) and look the same as the busy ones. → Sort by open vacancies. Collapse zero-vacancy categories into a quieter "Ask in person" group that leads to Places.
- **C4 · Medium.** "Places to ask" is unclear jargon. → Rename it, for example "Places that may hire" (EN) and "Employeurs à contacter" (FR), with a one-line explainer. Test the wording with the owner.
- **C5 · Low.** List pages show the same count twice, right on top of each other: the tab ("Vacancies 176") and `h2#status` ("176 vacancies"). → Show it once, prominently.
- **C6 · Medium.** Job cards are all text in one grey with an unstyled-looking "Save" box. Status, deadline and pay have no hierarchy. → Use the boarding-pass card from section 5: title, employer, a status pill, pay in mono, location and commute, and a quiet Save icon button with a label.
- **C7 · Medium.** Job detail pages have no clear primary action. "How to apply" sits mid-page, and Save and Share carry the same visual weight as applying. → Add one primary "How to apply" block at the top (sticky on mobile), with buttons for Call / WhatsApp / Email / Visit / Open original as the data allows. `tel:`, `sms:` and `mailto:` links are already in the data.
- **C8 · Low.** The guide's message templates (WhatsApp, Email, In person) can't be copied. → Add "Copy message" buttons (Clipboard API with the existing prompt fallback) and small fill-in fields for name and job that fill the brackets live.
- **C9 · Low.** Employer pages render an empty `<section>` between two dividers. `.detail ul { padding-left }` also indents the `.facts` list (a CSS specificity bug). → Fix the template and scope the selector.
- **C10 · Low.** `404.html`: the EN and FR language links have `href=""`, and the canonical and hreflang all point at the root. → Give them real targets, and use `noindex` on the 404 page.
- **C11 · Medium.** `/index.html` duplicates `/en/sint-maarten/` with a different canonical (`/sxm-jobs/`), while its `og:url` points to `/en/sint-maarten/`. → Make the root the cinematic landing (section 6) with its own content and canonical, or 301 it to `/en/sint-maarten/` (needs a host with redirects). Ask the owner which. → One canonical per piece of content.

### D. Accessibility (strong already; get it to zero violations)

- **D1 · Serious (axe `label-content-name-mismatch`, all 10 templates checked).** `<a aria-label="English">EN</a>` has an accessible name that doesn't contain the visible text (WCAG 2.5.3). → Use `aria-label="EN, English"` / `"FR, Français"`, or visible text plus a visually hidden expansion.
- **D2 · Minor (axe `aria-allowed-role`, 4 templates).** `<h2 role="status" id="status">`. → Move the live region to a non-heading wrapper and keep the heading semantics.
- **D3 · Moderate (axe `heading-order`; deep scan finds 164 employer pages jumping h1→h3).** → Job and employer list items need a parent h2. Fix the templates.
- **D4 · Keep.** 44px targets, skip link, focus ring, `lang` on foreign-language fragments. Every new component (board, flaps, 3D overlay, loader) must pass axe, be keyboard-operable, and have reduced-motion equivalents.

### E. SEO

- **E1 · High.** There's no structured data at all: 0 pages have JSON-LD. Job pages aren't eligible for Google's job search experience. → Emit `JobPosting` JSON-LD on job detail pages **only when the listing has everything required**: exact `datePosted` (YYYY-MM-DD), a named `hiringOrganization`, `jobLocation` (country `SX` for Sint Maarten, `MF` for Saint-Martin), a real `description`, and `validThrough` when known. Add `baseSalary` only when pay is listed, and keep it identical to the visible text. Remove the markup (or set `validThrough` in the past) when a job closes. Unnamed-employer and vague-date listings get **no** JobPosting markup. Add `Organization` and `WebSite` JSON-LD on the home page. → Validate with Google's Rich Results Test (the owner runs it on 3 live URLs after the domain move).
- **E2 · Medium.** 844 pages have a meta description that just repeats the title ("Find work in Sint Maarten"). → Write templated descriptions with real facts, for example "77 open jobs and 1,300 places that may hire on the Dutch side of St. Martin. Updated 13 Dec 2026. Free, no account."
- **E3 · Low.** 763 `<title>`s appear on two pages, mostly EN/FR twins; FR titles aren't localised. Root and `/en/sint-maarten/` share a title. → Localise the FR title pattern, for example "Aide-cuisinier · Philipsburg · Emplois SXM".
- **E4 · Low.** The sitemap has no `<lastmod>`. 9 job pages aren't in it. Paginated pages are excluded, which is fine. → Split into per-language sitemaps with `lastmod`, plus a sitemap index. Include every indexable job page.
- **E5 · Medium.** After the domain move: Google Search Console and Bing Webmaster verification, sitemap submission, and a check that old `soics.github.io/sxm-jobs/...` URLs redirect. (GitHub normally redirects the github.io address to the custom domain; verify it.)

### F. Motion and 3D today

- **F1.** The current motion is a small parallax inside a tilted card plus a pointer "lens" glare. It isn't an experience. → Replace it with section 6 on the home page. Tool pages get only the micro-interactions in section 5.4.
- **F2.** Keep the existing guards: reduced motion, Save-Data, `IntersectionObserver`, `ScrollTimeline` feature detection.

---

## 5. Design direction: "Final Approach"

**Core idea.** St. Martin's world-famous image is a jet crossing Maho Beach at under 100 ft on final approach to Princess Juliana Airport (SXM). The English idiom "land a job" ties that to the product. The brand line is **"Land your next job."** (FR: *« Décrochez votre prochain emploi. »*).
Aviation is the *styling language* (arrivals board, boarding pass, runway lights, golden-hour sky). It never replaces plain words. Statuses still say "Hiring now", and the metaphor is the decoration around them. The site is for **all** jobs, not airport jobs.

### 5.1 Tokens (starting values; verify every text/background pair is WCAG AA or better and adjust)
```
--night:     #0A1222   /* runway-night background, dark mode, hero end state */
--board:     #111317   /* arrivals-board panels */
--flap-ink:  #F4EFE6   /* text on board */
--amber:     #FFB000   /* signage accent: status, focus, highlights. Dark text only on top */
--lagoon:    #19B3B1   /* secondary accent: links on dark, commute */
--coral:     #FF6B4A   /* sunset; sparingly: "Final call", key moments */
--sand:      #F6F1E7   /* light-mode page background */
--ink:       #14161A   /* body text on sand */
--muted:     #5B6270
```
The sky gradient (dusk → golden hour → day) is allowed and encouraged in the hero. No purple gradients, no glassmorphism everywhere.

### 5.2 Type
- **Body/UI:** keep Atkinson Hyperlegible for legibility. Upgrade to *Atkinson Hyperlegible Next* if its files and licence check out. Self-host and subset.
- **Display:** one face with character for big headlines. Candidates: *Instrument Serif*, or a condensed grotesk with airport-signage energy. Pick one, justify it in `DESIGN.md`, and confirm the OFL or another permissive licence.
- **Board/numbers:** one monospace (*IBM Plex Mono* or *JetBrains Mono*) for the arrivals board, times, pay, counts.
- Max three families. Self-host everything (CSP `font-src 'self'`). Use `font-display: swap` plus size-adjusted fallbacks so there's zero CLS.

### 5.3 Components
- **Arrivals board** (home, below the hero; mini version on list pages). Rows are categories: `HOTELS & GUESTS · 11 OPEN · NOW HIRING`. Split-flap digits animate once when they enter view. Real HTML text, not a canvas.
- **Boarding-pass job card.** A left stub holds the date (mono). The body holds title, employer and location. A status pill reads NOW HIRING (lagoon), FINAL CALL ≤7 days (coral), OLDER POSTING · CHECK (muted) or CLOSED (struck). Pay sits in mono on the right. A perforated divider separates the actions. Plain-language labels always stay visible.
- **Job detail = full boarding pass.** A "Gate" block holds the How-to-apply actions, then the details, then Getting there with an inline origin picker, then the source line.
- **Header:** slim, sand or night. The island-side switch becomes a two-state segmented control styled like a runway marking. Saved shows a count badge.
- **Footer:** night background with a faint runway-light line, the trust links (A6), attribution, and "Made by Myths".

### 5.4 Micro-interactions (every page; transform and opacity only; all off under reduced motion)
- Cross-document **View Transitions** (`@view-transition { navigation: auto; }`) as progressive enhancement. The job title morphs from card to detail heading via `view-transition-name`.
- Save: a "stamp" effect (scale 0.9→1.05→1, rotate −6°→0, about 220 ms), and the header count ticks.
- Filters: a drawer or sheet on mobile, and chips for active filters (the logic exists in `showFilters`).
- Hover/focus: an underline that draws in, and a board row that flickers once (about 120 ms).
- Easing: custom curves (for example `cubic-bezier(.2,.7,.1,1)`). No bouncy springs on everything.

---

## 6. The cinematic home experience (home page only)

### 6.1 Story, driven by scroll (about 4 viewport heights; the search bar is usable at all times)
1. **Above the clouds at golden hour.** Headline "Land your next job." and the **real search input** are visible on first paint.
2. **Descent.** The camera sinks through soft cloud layers that part as you scroll. The pointer gives a subtle ±3° parallax.
3. **Final approach.** Cloud base breaks to turquoise water, the Maho Beach strip and the runway lights. A generic airliner (no real airline livery or logos) passes overhead, gear down.
4. **Touchdown.** A runway-light streak, then the scene dims to night.
5. **Arrivals board flips in** with live counts ("77 OPEN NOW · 1,300 PLACES · UPDATED 13 DEC"), and the page continues into the normal fast UI.

### 6.2 Build approach (choose A by default; B only if the owner supplies or approves a video)
- **Option A (default): real-time stylised 3D, built in code.** Vanilla Three.js with no React (the site is vanilla), GSAP ScrollTrigger, and Lenis (home only). Assets are mostly procedural: a gradient sky shader, instanced soft cloud sprites (two or three layers), a stylised water shader (fresnel plus scrolling normals), a low-poly island and beach silhouette, instanced runway lights. The plane is either built from primitives (in the spirit of Codrops' "The Aviator") or a **CC0** low-poly airliner optimised with `gltf-transform optimize --compress meshopt --texture-compress webp`. Record every asset's source and licence in `assets/LICENSES.md`.
- **Option B: scroll-scrubbed AI video.** Generate an 8-second golden-hour clip of a generic jet over a beach from a still (image-to-video; Veo 3.1 or Kling 3.0), with no real airline branding. Re-encode H.264 with a short GOP (`-g 8`) for smooth scrubbing, and add a WebM/AV1 variant. Scrub `currentTime` from ScrollTrigger. Mobile gets a shorter, smaller encode. Layer a light Three.js particle and cloud pass on top if budgets allow.

### 6.3 Engineering rules for the hero
- Code lives in `src/hero/`. Vite builds a hashed ES module that only the home page loads (`<script type="module">`), which `import()`s three, gsap and lenis after first paint or idle.
- **Gate:** WebGL2 available, AND not `prefers-reduced-motion`, AND not `saveData`, AND (`deviceMemory` ≥ 4 when available) AND `hardwareConcurrency` ≥ 4. Otherwise show the static poster only.
- **The poster is the LCP:** a `<picture>` with AVIF/WebP (golden-hour still of the same scene) at a fixed aspect ratio, so CLS is 0. The canvas fades in only after its first rendered frame.
- **All text stays real HTML** layered above the canvas. Nothing meaningful renders only in WebGL.
- Pixel ratio capped at 1.5 on desktop and 1.25 on mobile. A single render loop pauses when the hero is offscreen (`IntersectionObserver`) or the tab is hidden. Dispose everything on `pagehide`. Handle `webglcontextlost` by falling back to the poster.
- Lenis only on the home page, with native touch scrolling kept. Never trap the scroll. Keyboard, PgDn and anchor links keep working.
- **Loading intro:** first visit per session only (sessionStorage in try/catch), at most 1.2 s. A split-flap "SXM → YOUR NEXT JOB" plays while the hero module loads. Any key, tap or scroll skips it. The page underneath is already rendered and usable. No intro under reduced motion.
- **Sound:** none by default. An optional "ambient: waves + distant jet" toggle, off by default, may be added only if the owner approves.

---

## 7. Phases and STOP points

**Phase 0: Discover and baseline (change nothing).**
1. Find the generator source (see A1). **If you can't find it, STOP and ask the owner where it is.** Don't rebuild 2,396 pages by hand-editing output.
2. Create the branch `redesign/final-approach`. Never push to `main` or deploy without the owner's OK.
3. Baseline: screenshots at 1440×900, 390×844 and 360×740 (light and dark) of home, a category, the jobs list, places, job detail, employer, guide, saved, FR home and 404. Lighthouse (mobile) on home, jobs and detail. axe on the same templates. Run the deep scan (`tools/audit/deepscan.py` from the audit kit, or an equivalent). Save it all to `audit/baseline/`.
4. Write `AGENTS.md` (the rules from sections 2, 8 and 9 plus build and test commands). Write `CLAUDE.md` containing `@AGENTS.md` so both agents share one rulebook. Write `DESIGN.md` (sections 5 and 6 as the living spec).
**STOP:** report the source location, how the build works, the baseline numbers, and any flaw from section 4 you can't reproduce.

**Phase 1: Correctness, data, accessibility (A6–A7, B1–B9, C2, C5, C9, C10, D1–D3, E2, E3).** Pipeline changes plus template fixes. Re-run the deep scan and axe.
**STOP:** before/after table per flaw ID.

**Phase 2: Architecture and SEO (A1–A5, A8, A9, C11, E1, E4).** Base-URL config, Actions deploy to a preview, JSON-LD, sitemaps, CSP documentation.
**STOP:** a preview URL, the grep proof for A2, a JSON-LD sample.

**Phase 3: Design system on every tool page (C1, C3, C4, C6–C8, section 5).** Tokens, type, components, micro-interactions, light and dark.
**STOP:** screenshots of every template at three widths, light and dark, for the owner's approval. Optionally run `redesign-skill` in audit-only mode and report what it finds. Don't auto-apply its opinions.

**Phase 4: Cinematic home (section 6).** Build Option A unless told otherwise.
**STOP:** a screen recording (or GIF) of the scroll on desktop and on a throttled mobile profile, a performance trace (Chrome DevTools MCP), and the budget table.

**Phase 5: QA hardening.** Run every gate in section 8 and fix until green. Do a separate review pass with fresh eyes (a subagent or a new session) that reads the diff against this plan and hunts for regressions.
**STOP:** the final report.

**Phase 6: Domain switch (only after the owner buys the domain).** Set `SITE_URL`. Follow GitHub's current docs for DNS (apex A/AAAA records to the addresses GitHub publishes, and `www` CNAME to `soics.github.io`; don't type IPs from memory). Verify the domain in GitHub account settings to prevent takeover. Enforce HTTPS. Confirm old URLs redirect. Submit the sitemaps in Search Console.

---

## 8. Budgets and quality gates (Definition of Done)

| Gate | Target |
|---|---|
| Lighthouse mobile, tool pages (list, detail, employer, guide) | Performance ≥ 95, Accessibility 100, Best Practices 100, SEO ≥ 95 (at the real domain) |
| Lighthouse mobile, home with hero | Performance ≥ 90, Accessibility 100, LCP ≤ 2.5 s, CLS < 0.05, TBT ≤ 200 ms |
| INP (Chrome DevTools MCP trace) | ≤ 200 ms on home and the jobs list |
| Tool pages weight | ≤ 150 KB transferred, **no WebGL** |
| Home hero JS | ≤ 300 KB gzip including three, gsap and lenis, loaded after first paint |
| Hero assets | ≤ 1.5 MB desktop, ≤ 600 KB mobile (Option B video: ≤ 2.5 MB desktop / ≤ 1 MB mobile) |
| Frame rate | 60 fps on a mid-range laptop. ≥ 30 fps with 4× CPU throttle on a mid Android profile, or the gate falls back to the poster |
| axe (wcag2a/aa, 2.1, 2.2, best-practice) | 0 violations on all templates, EN and FR |
| Deep scan | 0 broken links, 0 empty `href`, 0 empty sections, 0 heading skips, 0 raw `.0` pay, 0 description-equals-title, 0 `soics.github.io` after the switch |
| No-JS | All listings, filters' static fallbacks and navigation reachable |
| Reduced motion | No scroll-scrubbed motion, same content |
| Widths | No horizontal scroll at 320, 360, 390, 768, 1024, 1440, 1920 |
| Browsers | Chrome, Safari (iOS) and Firefox latest. The hero degrades to the poster where unsupported |
| Console | 0 errors, 0 CSP violations |
| Parity | Every EN string has an FR string. FR read through once for natural phrasing |

---

## 9. Anti-slop rules (what makes a site look "AI-made"; don't do any of it)

No purple or blue gradient blobs, no glassmorphism cards everywhere, no generic three-column feature grid with emoji icons, no centred hero with two pill buttons and a fake "Trusted by" logo row, no invented stats or testimonials, no "Unlock your potential / Elevate / Seamless" copy, no Inter or Roboto as the display face, no brush-stroke underlines, no tilted mockup cards, no stock clip-art, no bounce or spring on everything, no scroll-jacking that traps the user, no autoplaying sound, no loader longer than the content takes, no 3D on pages whose job is a list, no real airline logos or liveries, no copyrighted characters or artwork.

What makes it feel expensive instead: one strong idea carried through every detail, restraint, real local specificity (Maho, golden hour, the arrivals board), tight typography, consistent motion curves, perfect states (hover, focus, empty, loading, error, offline), and speed.

---

## 10. Reporting format after every phase

```
Phase N: <name>
Done:          <flaw IDs fixed, one line each, with file paths>
Proof:         <commands run + numbers before → after>
Screenshots:   <paths>
Not done/why:  <IDs deferred and reason>
Decisions needed from Myths: <numbered questions, smallest possible>
```

Open questions you may need to ask the owner (only when you reach them): where the generator source is (Phase 0); root page as landing or redirect (C11); hero Option A or B; employer contact email (A6); whether to publish unnamed WhatsApp listings (A7); analytics yes/no; whether to add Spanish or Dutch (many island job seekers speak Spanish; decide with the owner).
