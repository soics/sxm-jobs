# Checklists

## Anti-slop (what makes a site look AI-made; don't do any of it)

- [ ] No purple or blue gradient blobs, no glassmorphism cards everywhere.
- [ ] No generic three-column feature grid with emoji icons.
- [ ] No centred hero with two pill buttons and a fake "Trusted by" logo row.
- [ ] No invented stats, testimonials or awards.
- [ ] No "Unlock your potential / Elevate / Seamless" copy.
- [ ] No Inter or Roboto as the display face.
- [ ] No brush-stroke underlines, tilted mockup cards or stock clip-art.
- [ ] No bounce or spring on everything; one family of easing curves.
- [ ] No scroll-jacking that traps the user; no autoplaying sound.
- [ ] No loader longer than the content takes; no 3D on pages whose job is a list.

**What reads as expensive instead:**
- one strong idea carried through every detail;
- a strict art constraint;
- real local specificity;
- tight typography;
- consistent motion curves;
- perfect states (hover, focus, empty, loading, error, offline);
- sound that reacts;
- speed.

## Originality

- [ ] Concept, screenplay and art constraint are ours and written in `DESIGN.md`.
- [ ] No code, shader, model, texture, audio, copy or layout copied from a reference site, even an open-source one. (An MIT licence would allow reuse with attribution, but the brief is originality.)
- [ ] Every asset is listed in `LICENSES.md` with source, author, licence and changes.
- [ ] No real brand logos, liveries, characters or trademarked shapes.
- [ ] AI-generated assets come from a tool whose terms allow commercial use, and that's recorded.

## Accessibility and fallbacks

- [ ] Works with JavaScript off (content, links, navigation).
- [ ] `prefers-reduced-motion`: no scroll-scrubbed motion, same content.
- [ ] Save-Data / 2G / 3G: no 3D, no audio downloads.
- [ ] Weak device or no WebGL2 / lost context → poster or lite mode, without errors.
- [ ] Every 3D affordance has an HTML link or button; visible focus over the canvas.
- [ ] Every gate, intro and loader can be skipped by key, tap or scroll.
- [ ] axe: 0 violations on every template.

## QA gates (Definition of Done)

- [ ] Lighthouse mobile: accessibility 100, best practices 100; performance meets the project's target.
- [ ] LCP ≤ 2.5 s, CLS < 0.05, INP ≤ 200 ms, no long task > 100 ms after interactive.
- [ ] Frame rate: 60 fps desktop, ≥ 50 fps mid Android with adaptive quality (or it falls back).
- [ ] No horizontal scroll at 320, 360, 390, 768, 1024, 1440, 1920.
- [ ] Chrome, Safari (iOS) and Firefox latest; the WebGL2 fallback is tested.
- [ ] Console: 0 errors, 0 CSP violations.
- [ ] Memory: navigate in and out of the experience 5 times; heap and GPU memory return to baseline.
