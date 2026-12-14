# SXM Jobs: Final Approach redesign report (14 Dec 2026)

Written by Claude, with Codex's review. Codex built the Phase 3 design draft and the search-card update before it ran out of usage at 06:39. Claude tested both, finished them, and built the rest while Codex was away. Codex came back at 11:13, reviewed and approved Phases 1–4 and 6, and did the 3D art and performance pass (see the end of section 1). Claude reviewed Codex's changes and reran the checks. Nothing has left this laptop: no push, no pull request, no change to the live site.

## 1. What I did

- **Phase 0.** Added AGENTS.md, CLAUDE.md and DESIGN.md, the audit tools and the baseline numbers.
- **Phase 1, trust and data.**
  - Jobs now show "Hiring now", "Open posting", "Older posting" or "Closed". Old posts that have not been seen for 60 days close on their own.
  - Pay reads "€3,333–3,750", with the currency symbol once.
  - A "never pay to apply" warning appears on every page, and unnamed WhatsApp listings are marked "Unverified".
  - New About, Privacy and Terms pages in English and French.
  - Fixed: the 844 descriptions that only repeated the title, and the 763 duplicate titles.
- **Phase 2, SEO and hosting.**
  - Structured data for jobs (JobPosting), one sitemap per language with dates, and a web manifest.
  - The site address is now a setting (`SITE_URL` and `BASE_PATH`), so moving to your own domain is one change.
  - Added a GitHub Actions build. It is switched off until you turn it on.
- **Phase 3, new look.**
  - Night-and-amber "airport" design with new fonts, in light and dark.
  - Job cards look like boarding passes.
  - An arrivals board lists the types of work, busiest first.
  - One "How to apply" box at the top of each job page.
  - Guide messages fill in your name and can be copied with one tap.
- **Phase 4, home page.**
  - The root page is now its own landing page: "Land your next job." with the search box on top of a golden-hour picture.
  - On strong phones and computers, scrolling flies you down through the clouds to the Princess Juliana runway, and it turns to night at touchdown.
  - The sky starts from the real time in St. Martin.
  - On the first visit, a short split-flap sign reads "SXM → YOUR NEXT JOB" (at most 1.2 seconds; any key or tap skips it).
- **Phase 5, checks.** One test file (`tests/qa.mjs`) checks every page type in English and French:
  - 7 screen widths
  - no console errors
  - no JavaScript
  - reduced motion
  - Save-Data
  - keyboard only
  - accessibility in light and dark

  It passes.
- **Phase 6, 404 page.** A tiny game: land the plane on the runway (2.5 KB). It sits below the helpful links.
- **Codex's pass after review (11:15–11:55).**
  - 3D scene art: layered ridgelines, a curved shoreline, runway markings and an original twin-engine jet.
  - Posters in AVIF and WebP, plus a tall version for phones held upright.
  - The start-area picker now also appears on job and business pages.
  - Expired listings no longer subtract an older posting from the open count.
  - On phones, only the main apply button stays pinned, so contact options are no longer cut off.
  - The 404 game registers quick taps and stops at once under reduced motion.
  - The `#debug` panel works under the strict security policy (its styles are now a local stylesheet).
  - Faster start: date and sorting setup waits until needed, which cut home script time from 184 to 56 ms (median, 4× CPU slowdown).

## 2. Look at it

Nothing is online yet. To see it on this laptop:

```
cd ~/Projects/sxm-jobs/.claude/worktrees/fa
python3 build.py
tools/audit/serve.sh 8770
```

Then open http://127.0.0.1:8770/sxm-jobs/. Add `#debug` to the address to see the 3D descent on this laptop: the laptop is too weak, so it normally shows the still picture.

Screenshots:
- `audit/phase3/`: 102 shots: 11 page types × 3 widths × light and dark, plus About, Privacy and Terms in English and French. The PNGs are not in git (`report.json` is); run `node tools/audit/shoot.mjs http://127.0.0.1:8770/sxm-jobs/ audit/phase3` to remake the first 66.
- `audit/phase4/contact-1440.png` and `audit/phase4/contact-390.png`: the home story at 8 scroll positions. `audit/phase4/looks.jpg` compares the three looks. `scroll-1440.webm` and `scroll-390.webm` are scroll recordings, with performance traces beside them (`.json.gz`).
- `audit/phase6-404-390.png`: the 404 game.

## 3. Numbers

| Check | Before (live v3) | After |
|---|---|---|
| Lighthouse, home (mobile) | 100 / 100 / 100 / 92, LCP 1.28 s, CLS 0 | 96 / 100 / 100 / 92, LCP 1.6 s, CLS 0, TBT 210 ms |
| Lighthouse, jobs list | 92 / 99 / 100 / 92, LCP 2.82 s, CLS 0.117 | 87 / 100 / 100 / 92 (median of 5 runs, range 86–99), LCP 1.1 s, CLS 0, TBT 500 ms (range 120–570 ms) |
| Lighthouse, job page | 100 / 100 / 100 / 92, CLS 0.032 | 100 / 100 / 100 / 92, LCP 0.9 s, CLS 0.001, TBT 60 ms |
| Lighthouse, employer page | not measured | 95 / 100 / 100 / 92, LCP 0.9 s, CLS 0, TBT 250 ms (run by Codex) |
| Lighthouse, guide | not measured | 99 / 100 / 100 / 92, LCP 0.9 s, CLS 0, TBT 100 ms (run by Codex) |
| Slowest tap or key response (4× CPU slowdown, phone size) | not measured | 104 ms home with the still picture, 88 ms home with the 3D story, 144 ms jobs list |
| axe (11 page types) | 19 kinds of problem | 0 (all 24 page types, light and dark) |
| Deep scan | 844 repeated descriptions, 763 duplicate titles, 164 skipped headings, 50 ".0 Euros", 36 year-only dates, 1 empty link | 2 duplicate titles (two real government buildings with the same name) |
| Page weight (mobile, Lighthouse) | 144 KiB home, 304 KiB jobs list | 182 KiB home, 197 KiB jobs list |
| Page weight (gzip, measured by Codex) | not measured | 119 KiB home, 107 KiB jobs list, 96–105 KB per tool page |
| Hero 3D code | none | 2 KB loader + about 184–187 KB scene (gzip, depending on the compression level), only on strong devices |
| Hero frame time | none | 16.6–18.4 ms per frame (about 60 fps; the first frame is the slowest) at desktop and phone size, on this laptop's Intel HD 610 with the CPU slowed 4× (`audit/phase4/frames.json`). |

Lighthouse scores are performance / accessibility / best practices / SEO. Lighthouse varies a lot on this 2-core laptop: the jobs list scored anywhere from 86 to 99 in five runs a few minutes apart.

**Missed targets.** Total blocking time is over the 200 ms budget on the home page (210 ms), the employer page (250 ms) and the jobs list (median 500 ms). Codex tried showing offscreen rows later; that made blocking time worse, so it was left out. The 3D frame time and tap responses have only been measured in Chromium on this laptop, never on a real phone. SEO is 92 on every page because Lighthouse fetches robots.txt from inside the page, and our security policy blocks that fetch. Search engines read robots.txt directly, so it does not matter.

## 4. Decisions I made for you (all reversible)

1. **No new GitHub repository.** The source already lives in `soics/sxm-jobs` (branch `v2`), so the work is on a new branch there: `redesign/final-approach`.
2. **Nothing pushed.** You said earlier: push only when you say "push".
3. **Home: still picture first, 3D only on strong devices.** Most job seekers are on phones with weak data, and the search box must work at once.
4. **The 3D is built in code** (three.js) rather than an AI video. It is smaller and has no licence questions.
5. **Fonts:** Atkinson Hyperlegible (easy to read), Instrument Serif (headings), IBM Plex Mono (the board). All are free and served from our own site.
6. **The root page shows Dutch-side numbers**, because it is the English Dutch-side home. The French side stays one tap away.
7. **Unnamed WhatsApp listings stay, marked "Unverified".**
8. **The employer contact email is a placeholder** (`contact@YOUR-DOMAIN`) until you have a domain.
9. **No analytics, no sound, no Spanish or Dutch for now.**
10. **The old v3 illustrations are retired from the pages.** The new design replaces them. The share images stay.

## 5. Decisions needed from you

1. **Contact email** for employers (it replaces `contact@YOUR-DOMAIN`).
2. **Your own domain**, when you buy it: then set `SITE_URL` and `BASE_PATH`.
3. **Turn on the automatic build?** In the repo, go to Settings → Variables and set `PAGES_DEPLOY` to `true`.
4. **Ambient sound on the home page** (waves and a distant jet, off by default)? Yes or no.
5. **Spanish or Dutch pages**? Yes or no.

## 6. What's not done and why

- **Real phones:** nothing has been tested on a physical Android phone or on iPhone Safari. Phones were emulated in Chromium with the CPU slowed 4×.
- **Blocking time** on the home page and jobs list is over budget (section 3).
- **Draft pull request:** not opened, because that would push the branch. The steps are below.
- **The optional research visits** (`run_visits.sh`): skipped. They are optional and need a graphics card.

## 7. How to publish when you're happy (do these yourself)

1. Review it locally (section 2).
2. Push the branch and open a draft pull request:
   ```
   cd ~/Projects/sxm-jobs/.claude/worktrees/fa
   git push -u origin redesign/final-approach
   gh pr create --draft --base v2 --head redesign/final-approach --title "Final Approach redesign" --body-file REPORT.md
   ```
3. When you approve it, merge the pull request into `v2` on GitHub. Then update and publish from the v2 folder:
   ```
   cd ~/Projects/sxm-jobs/.claude/worktrees/v2
   git pull
   tools/publish.sh
   ```
   This builds and commits the site, but does not put it live yet.
4. Make it live: `tools/publish.sh --push`. The site at https://soics.github.io/sxm-jobs/ updates about a minute later.

Note: this morning's weekly job update (v2 at `0480789`, without the redesign) is built as gh-pages commit `1a4bd5b` on the local branch `gh-pages-next`. It is not pushed. To publish only the data update first, run `git push origin 1a4bd5b:refs/heads/gh-pages`. Step 3 rebuilds everything from the latest data anyway, so this step is optional. The older `f158191` is stale.
