"""Usage: python3 shoot.py <base_url> <built_site_dir> <out_dir/>
Screenshot SXM Jobs pages at desktop and mobile sizes, light and dark, and collect console errors."""
import sys, json
from playwright.sync_api import sync_playwright

import sys
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8765/sxm-jobs/"
SITE = sys.argv[2] if len(sys.argv) > 2 else "."
OUT = sys.argv[3] if len(sys.argv) > 3 else "audit/screens/"

pages = [
    ("home", "en/sint-maarten/"),
    ("airport", "en/sint-maarten/airport/"),
    ("jobs", "en/sint-maarten/jobs/"),
    ("guide", "en/guide/"),
]

def job_and_biz():
    import os
    jobs = sorted(os.listdir(SITE + "/en/job"))
    biz = sorted(os.listdir(SITE + "/en/business"))
    return jobs[0], "actual-group"

j, b = job_and_biz()
pages += [("job", f"en/job/{j}/"), ("business", f"en/business/{b}/"), ("saved", "en/saved/"), ("fr-home", "fr/saint-martin/"), ("404", "nope/")]

import os
os.makedirs(OUT, exist_ok=True)
report = {}
with sync_playwright() as p:
    browser = p.chromium.launch(args=["--no-sandbox"])
    for vp_name, vp, scheme in [("desk", {"width": 1440, "height": 900}, "light"),
                                ("mob", {"width": 390, "height": 844}, "light"),
                                ("desk-dark", {"width": 1440, "height": 900}, "dark")]:
        ctx = browser.new_context(viewport=vp, color_scheme=scheme, device_scale_factor=1,
                                  is_mobile=vp_name == "mob", has_touch=vp_name == "mob")
        for name, path in pages:
            if vp_name == "desk-dark" and name not in ("home", "jobs"):
                continue
            page = ctx.new_page()
            errs = []
            page.on("console", lambda m: errs.append(f"{m.type}: {m.text}") if m.type in ("error", "warning") else None)
            page.on("pageerror", lambda e: errs.append(f"pageerror: {e}"))
            resp = page.goto(BASE + path, wait_until="networkidle")
            page.wait_for_timeout(600)
            page.screenshot(path=f"{OUT}{vp_name}-{name}.png", full_page=False)
            if name in ("home", "jobs", "airport") and vp_name != "desk-dark":
                page.screenshot(path=f"{OUT}{vp_name}-{name}-full.png", full_page=True)
            report[f"{vp_name}-{name}"] = {"status": resp.status if resp else None, "errors": errs,
                                           "height": page.evaluate("document.documentElement.scrollHeight")}
            page.close()
        ctx.close()
    browser.close()
print(json.dumps(report, indent=1))
