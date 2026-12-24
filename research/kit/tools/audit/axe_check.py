"""Usage: python3 axe_check.py <base_url> [path/to/axe.min.js]
Run axe-core (WCAG 2.2 AA rules) on each page template and check for sideways scrolling on a 360px phone."""
import json
from playwright.sync_api import sync_playwright

import sys
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8765/sxm-jobs/"
AXE = open(sys.argv[2] if len(sys.argv) > 2 else "node_modules/axe-core/axe.min.js").read()
pages = ["en/sint-maarten/", "en/sint-maarten/jobs/", "en/sint-maarten/jobs/places/", "en/sint-maarten/airport/",
         "en/job/005099ec/", "en/business/actual-group/", "en/guide/", "en/saved/", "fr/saint-martin/", "fr/job/005099ec/"]
out = {}
with sync_playwright() as p:
    b = p.chromium.launch(args=["--no-sandbox"])
    for vp in [(1440, 900), (360, 740)]:
        ctx = b.new_context(viewport={"width": vp[0], "height": vp[1]}, bypass_csp=True)
        for path in pages:
            pg = ctx.new_page()
            pg.goto(BASE + path, wait_until="networkidle")
            if vp[0] == 1440:
                pg.add_script_tag(content=AXE)
                res = pg.evaluate("""async () => { const r = await axe.run(document, {runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}});
                    return r.violations.map(v => ({id:v.id, impact:v.impact, n:v.nodes.length, help:v.help, ex:v.nodes[0].html.slice(0,140)})); }""")
                out[path] = res
            else:
                over = pg.evaluate("document.documentElement.scrollWidth > innerWidth + 1")
                if over:
                    out.setdefault("_overflow_360", []).append(path)
            pg.close()
        ctx.close()
    b.close()
print(json.dumps(out, indent=1))
