# DESIGN.md: the single design authority for SXM Jobs

Copied from the Final Approach master plan (sections 5 and 6) and the 14 Dec research addendum. Where the addendum differs, the addendum wins; its decisions are listed at the end. Change this file when the design changes; no installed design skill overrides it.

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

## 7. Addendum decisions (override sections 5 and 6 where they differ)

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


## 8. Owner decisions taken by default (14 Dec 2026, Myths at work; all reversible)
- Root page: a cinematic landing with its own content and canonical (C11).
- Hero: option A, real-time stylised 3D in code with plain three + WebGLRenderer + GLSL.
- Employer contact email: one config value, CONTACT_EMAIL, set to the placeholder contact@YOUR-DOMAIN until Myths chooses an address.
- Unnamed WhatsApp listings: published with an "Unverified" badge and a safety note, with no JobPosting markup; see docs/SOURCES.md.
- Analytics: none. Spanish or Dutch: not now. Ambient sound: not built.
- Fonts: Atkinson Hyperlegible (body), Instrument Serif (display), IBM Plex Mono (board). All OFL, self-hosted and subset.
- SITE_URL stays https://soics.github.io/sxm-jobs/ until the domain is bought; every absolute URL comes from the config.

## 9. Security
Every change to the Content-Security-Policy is listed here with its page and reason.
- Baseline (all pages): default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self'; connect-src 'none'; base-uri 'none'; form-action 'none'; manifest-src 'self'; upgrade-insecure-requests. The manifest comes from the same origin on every page. Tweakpane CSS is extracted by Vite for the debug panel. Data files load as scripts, so connect-src stays 'none'.

## 10. Art direction and screenplay

Instrument Serif sets the large headings. Its narrow proportions leave room for longer French headings and contrast with the square Plex digits. Body and controls stay in Atkinson Hyperlegible. The Latin WOFF2 subsets ship with their OFL notices. The first fallback widths were measured on bilingual samples against Liberation Serif, Sans and Mono.

One visual rule connects the views. The break between two cloud banks narrows to the runway centreline, then becomes the seam of a split flap. Amber marks the approach lights and primary actions. Two alternatives for look development are a high, cool daylight horizon and a coral dusk with heavier cloud shadows.

Every beat is silent. The search, both island sides and the direct links to vacancies and employers remain HTML. Scrolling is optional.

| Progress | View and assets | Action | Static experience |
|---|---|---|---|
| 0–15% | A long bank of sunlit cloud frames a clear gap. The AVIF or WebP poster holds until the sky shader and first frame are ready. | Type a search, follow a link or start scrolling. | The poster and all controls appear together. |
| 15–40% | Two depths of cloud part at different speeds. The horizon lifts as the camera descends. | Scroll through the gap. A fine pointer adjusts the view slightly. | The picture stays still. |
| 40–72% | Ripples catch the light. Maho Beach sits between turquoise water and a line of hills. A twin-engine jet crosses overhead with wheels down. | Scroll toward the runway or reverse direction. | The board follows the search directly. |
| 72–94% | Runway lamps stretch into amber streaks. The last light drains from the sky. | Scroll to the runway threshold. | No extra scroll space is required. |
| 94–100% | Runway lights give way to the dark board. Its open counts flip once. | Choose a field or expand the direct employer links. | The same links and counts are plain HTML. |

Each tick reads the scroll position, samples frame timing, sets quality, updates the camera and world transforms, then renders. The local clock only sets the initial light. No location permission is requested.

## Round 2. Maho in print

This direction supersedes the palette and typography in sections 5 and 8. The three mobile studies in audit/round2/directions.jpg compare an orange travel poster, a rose serif postcard and a forest sports edition. The comparison with the owner's IG Ultimate reference stays local. The orange poster wins. Its wide headline holds its shape on a phone, the sun carries the orange through the descent and the dark ink stays legible over cream. The rose arch cropped the jet and the sports treatment distracted from the search.

Use Unbounded for the wordmark and display type, Geist for reading and system monospace for figures. Keep the header wordmark free of icons. Use espresso, warm paper, mandarin and leaf green. The category illustrations use bold contours, sunlit fills and cutouts. The footer signs off with an original island panorama. The camera travels from a wide profile to a close flyover and a low runway perspective. The same landmarks belong in the poster, motion and footer. Keep all controls in HTML and the hero silent.

Key rule (owner, 14 Dec): no "AI slop". No generic gradients, purple or blue glows, glassmorphism, uniform rounded-card grids, centred hero with three feature cards, emoji or stock line icons, vague marketing copy or decorative blobs. Every element must look chosen by a designer for this site and specific to St. Martin.
