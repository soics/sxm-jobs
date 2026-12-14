"""Visit an immersive website like a person would, with software-rendered WebGL, and record what it loads.

Usage: python3 visit.py <name> <url> <out_dir> [plan]
Environment (all optional):
  HEADED=1       show the browser window (best on a laptop: real GPU, you can watch)
  SOFTWARE_GL=1  force software WebGL (SwiftShader); only for machines without a GPU, very slow for 3D
  MOBILE=1       emulate a 390x844 phone with touch (dpr 3)
  BROWSER=path   use this Chrome/Chromium binary instead of Playwright's own
  VISIT_PROXY=u  send traffic through this proxy (cloud sandboxes only)
  VW / VH        desktop viewport size (default 1440x900)
plan is a comma list of actions: wait:<s>, shot, fps:<s>, scroll:<n>, hscroll:<n>, move, enter, space, click:<x>:<y>,
hold:<x>:<y>:<s>, circle:<x>:<y>:<r>, keys:<key>:<s>, drag:<x1>:<y1>:<x2>:<y2>, goto:<url>, sel:<css selector>
Writes: <out>/<name>/shot-*.jpg, network.json, probe.json, console.txt and the site's own JS/CSS bundles into
<out>/<name>/bundles/ (kept only as text to read; never executed here).
"""
import sys, os, json, time, math, re, hashlib
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright

name, url, out = sys.argv[1], sys.argv[2], sys.argv[3]
plan = (sys.argv[4] if len(sys.argv) > 4 else "wait:10,shot,move,shot,scroll:4,shot,scroll:4,shot").split(",")
d = os.path.join(out, name)
os.makedirs(os.path.join(d, "bundles"), exist_ok=True)

net, consoles = [], []
PROBE = r"""() => {
  const out = {};
  out.three = window.__THREE__ || null;
  out.globals = ['gsap','ScrollTrigger','Lenis','lenis','Howler','Howl','THREE','PIXI','Matter','CANNON','RAPIER','Theatre','barba','Swup','__NUXT__','__NEXT_DATA__','__SVELTEKIT__','Webflow','__vite_ssr_import__','React','Vue','Alpine'].filter(k => k in window);
  out.htmlClasses = document.documentElement.className;
  out.bodyClasses = document.body ? document.body.className : '';
  out.canvases = [...document.querySelectorAll('canvas')].map(c => {
    const r = c.getBoundingClientRect();
    let ctx = 'unknown';
    return {w: c.width, h: c.height, cssW: Math.round(r.width), cssH: Math.round(r.height), id: c.id, cls: c.className && c.className.baseVal === undefined ? c.className : ''};
  });
  out.title = document.title;
  out.metaGen = [...document.querySelectorAll('meta[name=generator]')].map(m => m.content);
  out.textSample = (document.body ? document.body.innerText : '').replace(/\s+/g,' ').slice(0, 1200);
  out.fonts = [...document.fonts].map(f => f.family + ' ' + f.weight + ' ' + f.status).slice(0, 30);
  out.iframes = [...document.querySelectorAll('iframe')].map(f => f.src).slice(0, 10);
  out.audioEls = document.querySelectorAll('audio,video').length;
  out.scrollH = document.documentElement.scrollHeight;
  out.dpr = devicePixelRatio;
  out.webgpu = !!navigator.gpu;
  out.resources = {};
  for (const e of performance.getEntriesByType('resource')) {
    const k = e.initiatorType || 'other';
    const r = out.resources[k] || (out.resources[k] = {n: 0, transferKB: 0, decodedKB: 0});
    r.n++; r.transferKB += Math.round(e.transferSize / 1024); r.decodedKB += Math.round(e.decodedBodySize / 1024);
  }
  const nav = performance.getEntriesByType('navigation')[0];
  out.domContentLoadedMs = nav ? Math.round(nav.domContentLoadedEventEnd) : null;
  out.reducedMotionMedia = matchMedia('(prefers-reduced-motion: reduce)').matches;
  out.links = [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')).slice(0, 60);
  out.buttons = [...document.querySelectorAll('button,[role=button]')].map(b => (b.innerText || b.getAttribute('aria-label') || '').trim()).filter(Boolean).slice(0, 40);
  return out;
}"""

with sync_playwright() as p:
    args = ["--ignore-gpu-blocklist", "--enable-webgl", "--autoplay-policy=no-user-gesture-required", "--mute-audio"]
    if os.environ.get("SOFTWARE_GL") == "1":
        args += ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"]
    launch = {"headless": os.environ.get("HEADED") != "1", "args": args}
    if os.environ.get("BROWSER"):
        launch["executable_path"] = os.environ["BROWSER"]
    if os.environ.get("VISIT_PROXY"):
        launch["proxy"] = {"server": os.environ["VISIT_PROXY"]}
    browser = p.chromium.launch(**launch)
    if os.environ.get("MOBILE") == "1":
        ctx = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=3, is_mobile=True, has_touch=True)
    else:
        ctx = browser.new_context(viewport={"width": int(os.environ.get("VW", 1440)), "height": int(os.environ.get("VH", 900))}, device_scale_factor=1)
    page = ctx.new_page()
    t0 = time.time()

    def on_response(r):
        try:
            req = r.request
            size = None
            hdr = r.headers
            body = None
            ct = hdr.get("content-type", "")
            rt = req.resource_type
            if rt in ("script", "stylesheet") or ct.startswith(("application/javascript", "text/javascript", "text/css")):
                try:
                    body = r.body()
                except Exception:
                    body = None
                if body:
                    fn = hashlib.md5(r.url.encode()).hexdigest()[:10] + "_" + os.path.basename(urlparse(r.url).path)[:60]
                    if not fn.endswith((".js", ".css", ".mjs")):
                        fn += ".js" if "css" not in ct else ".css"
                    open(os.path.join(d, "bundles", fn), "wb").write(body)
                    size = len(body)
            if size is None:
                cl = hdr.get("content-length")
                size = int(cl) if cl and cl.isdigit() else None
                if size is None and rt not in ("media",):
                    try:
                        size = len(r.body())
                    except Exception:
                        size = None
            net.append({"t": round(time.time() - t0, 2), "url": r.url, "status": r.status, "type": rt, "ct": ct.split(";")[0],
                        "size": size, "enc": hdr.get("content-encoding", ""), "server": hdr.get("server", ""),
                        "cache": hdr.get("cache-control", "")[:60], "via": hdr.get("x-powered-by", "") or hdr.get("x-vercel-id", "")[:12]})
        except Exception as e:
            net.append({"url": getattr(r, "url", "?"), "err": str(e)[:120]})

    page.on("response", on_response)
    page.on("console", lambda m: consoles.append(f"{m.type}: {m.text}"[:300]))
    page.on("pageerror", lambda e: consoles.append(f"pageerror: {e}"[:300]))
    page.on("websocket", lambda ws: consoles.append(f"websocket: {ws.url}"))
    try:
        page.goto(url, wait_until="domcontentloaded", timeout=60000)
    except Exception as e:
        consoles.append(f"goto: {e}"[:300])
    n = 0
    W, H = page.viewport_size["width"], page.viewport_size["height"]

    def shot(tag=""):
        global n
        n += 1
        try:
            page.screenshot(path=os.path.join(d, f"shot-{n:02d}{('-' + tag) if tag else ''}.jpg"), type="jpeg", quality=70, timeout=60000)
        except Exception as e:
            consoles.append(f"shot: {e}"[:200])

    for step in plan:
        a = step.split(":")
        try:
            if a[0] == "wait":
                page.wait_for_timeout(int(float(a[1]) * 1000))
            elif a[0] == "shot":
                shot(a[1] if len(a) > 1 else "")
            elif a[0] == "move":
                for i in range(24):
                    page.mouse.move(W * (0.2 + 0.6 * i / 23), H * (0.35 + 0.3 * math.sin(i / 3)))
                    page.wait_for_timeout(60)
            elif a[0] == "scroll":
                for i in range(int(a[1])):
                    page.mouse.wheel(0, 500)
                    page.wait_for_timeout(450)
                page.wait_for_timeout(900)
            elif a[0] == "hscroll":
                for i in range(int(a[1])):
                    page.mouse.wheel(500, 0)
                    page.wait_for_timeout(450)
            elif a[0] in ("enter", "space"):
                page.keyboard.press("Enter" if a[0] == "enter" else "Space")
            elif a[0] == "click":
                page.mouse.click(float(a[1]) * W, float(a[2]) * H)
            elif a[0] == "hold":
                page.mouse.move(float(a[1]) * W, float(a[2]) * H)
                page.mouse.down()
                page.wait_for_timeout(int(float(a[3]) * 1000))
                page.mouse.up()
            elif a[0] == "circle":
                cx, cy, r = float(a[1]) * W, float(a[2]) * H, float(a[3]) * H
                page.mouse.move(cx + r, cy)
                page.mouse.down()
                for i in range(1, 49):
                    ang = 2 * math.pi * i / 48
                    page.mouse.move(cx + r * math.cos(ang), cy + r * 1.25 * math.sin(ang))
                    page.wait_for_timeout(25)
                page.mouse.up()
            elif a[0] == "keys":
                page.keyboard.down(a[1])
                page.wait_for_timeout(int(float(a[2]) * 1000))
                page.keyboard.up(a[1])
            elif a[0] == "drag":
                page.mouse.move(float(a[1]) * W, float(a[2]) * H)
                page.mouse.down()
                for i in range(1, 21):
                    page.mouse.move(W * (float(a[1]) + (float(a[3]) - float(a[1])) * i / 20), H * (float(a[2]) + (float(a[4]) - float(a[2])) * i / 20))
                    page.wait_for_timeout(30)
                page.mouse.up()
            elif a[0] == "goto":
                page.goto(":".join(a[1:]), wait_until="domcontentloaded", timeout=60000)
            elif a[0] == "sel":
                page.locator(":".join(a[1:])).first.click(timeout=8000)
            elif a[0] == "fps":
                # fps:<seconds> counts animation frames and the worst frame gap while the page runs.
                res = page.evaluate("""(ms) => new Promise(done => { let n = 0, worst = 0, last = performance.now(); const t0 = last;
                    function f(t) { n++; worst = Math.max(worst, t - last); last = t; if (t - t0 < ms) requestAnimationFrame(f); else done({fps: Math.round(n * 1000 / (t - t0)), worstFrameMs: Math.round(worst)}); }
                    requestAnimationFrame(f); })""", int(float(a[1]) * 1000))
                consoles.append(f"fps over {a[1]}s: {res}")
            elif a[0] == "probe":
                json.dump(page.evaluate(PROBE), open(os.path.join(d, f"probe-{n:02d}.json"), "w"), indent=1)
        except Exception as e:
            consoles.append(f"step {step}: {e}"[:200])
    try:
        probe = page.evaluate(PROBE)
    except Exception as e:
        probe = {"err": str(e)}
    json.dump(probe, open(os.path.join(d, "probe.json"), "w"), indent=1)
    json.dump(net, open(os.path.join(d, "network.json"), "w"), indent=0)
    open(os.path.join(d, "console.txt"), "w").write("\n".join(consoles))
    browser.close()

tot = sum((x.get("size") or 0) for x in net)
by = {}
for x in net:
    by.setdefault(x.get("type", "?"), [0, 0])
    by[x.get("type", "?")][0] += 1
    by[x.get("type", "?")][1] += x.get("size") or 0
print(f"{name}: {len(net)} requests, {tot/1e6:.2f} MB; by type: " + ", ".join(f"{k} {v[0]}/{v[1]/1e6:.2f}MB" for k, v in sorted(by.items(), key=lambda kv: -kv[1][1])))
print("three:", probe.get("three"), "globals:", probe.get("globals"), "canvases:", len(probe.get("canvases", [])), "webgpu:", probe.get("webgpu"))
print("console (first 8):", consoles[:8])
