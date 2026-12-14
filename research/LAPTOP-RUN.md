# Running the hands-on site study on your laptop

The cloud session couldn't do this part: it has no GPU, and its network blocks the reference sites. On your laptop it's two steps.

## 1. Automatic pass (about 2 hours, unattended)

You need Python 3 and git; nothing else is required. Playwright brings its own Chromium, which works fine alongside LibreWolf.

```
git clone https://github.com/soics/sxm-jobs && cd sxm-jobs
git checkout claude/friendly-rubin-uxl8g6
cd research/tools
python3 -m venv .venv
.venv/bin/pip install playwright
.venv/bin/playwright install chromium
HEADED=1 ./run_visits.sh            # 18 sites, desktop then phone; ONLY=zero ./run_visits.sh for one site
```

- **What it records:** for every site and both sizes (1440×900, and a 390×844 phone with touch), `visits/<site>-desk/` and `visits/<site>-mob/` get:
  - screenshots at each step;
  - `network.json` (every request, with size and compression);
  - `probe.json` (three.js version, canvases, fonts, resource sizes by type, audio elements, WebGPU support);
  - `console.txt` (errors plus measured fps and the worst frame gap);
  - `bundle-scan.json` (libraries and techniques found in the site's own code).
- **Where results go:** `visits/summary.log` has one block per site.
- **Three sites need their address confirmed first:** Atmos (the closest reference for SXM Jobs), Igloo Inc and Ponpon Mania. They're at the bottom of `run_visits.sh`, commented out. Fill in the address and uncomment.
- **If a site times out:** the per-site limit is 4 minutes. Rerun it alone with `ONLY=<name>`.

## 2. Hands-on pass with Claude Code (the part a script can't do)

In Claude Code on the laptop, add the Playwright MCP once:

```
claude mcp add playwright npx @playwright/mcp@latest
```

Then send:

> Read research/IMMERSIVE-WEB-MASTER.md and research/LAPTOP-RUN.md. For each site in the teardowns (priority list first), use the Playwright MCP in a headed browser: use the site like a visitor (enter, scroll, hover, drag, draw, drive, keys), screenshot each stage, and read research/tools/visits/<site>-*/ from the automatic pass. Then update research/skills/immersive-web-craft/references/teardowns.md: change [notes] to [visited 2026-MM-DD] for every claim you confirmed, correct the ones that were wrong, and add a "Feel" line (time to first interaction, smoothness, input latency, sound, phone view, anything broken). Then run `python3 -I research/tools/make_master.py`. Don't copy any site's code or assets.

## Other tools in this folder

| Tool | What it does |
|---|---|
| `tools/visit.py` | One visit. Options are environment variables: `HEADED`, `MOBILE`, `SOFTWARE_GL`, `BROWSER`, `VISIT_PROXY`, `VW`/`VH`. New step `fps:<seconds>` measures frame rate |
| `tools/bundle_scan.py` | Reads saved bundles as text and lists libraries and techniques. Runs nothing |
| `tools/axe_check.mjs` | Node version of the audit kit's axe check: 11 SXM templates plus the 360 px overflow test |
| `tools/make_master.py` | Rebuilds `IMMERSIVE-WEB-MASTER.md` from the skill's references (`--check` to verify) |
