"""Scan every built HTML page of SXM Jobs for broken links, markup problems, translation leaks and data glitches.

Usage: python3 -I deepscan.py <built_site_dir> [site_url, default https://soics.github.io/sxm-jobs/]
"""
import sys, os, re, json, collections
from html.parser import HTMLParser
from urllib.parse import urljoin, urlparse, unquote
import xml.etree.ElementTree as ET

ROOT = os.path.abspath(sys.argv[1])
BASE = sys.argv[2] if len(sys.argv) > 2 else "https://soics.github.io/sxm-jobs/"


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links, self.ids, self.imgs_no_alt, self.headings = [], [], 0, []
        self.title, self.desc, self.lang, self.canonical = "", "", "", ""
        self.text, self._in_title, self._cur_h = [], False, None
        self.sections = []  # text length per <section>
        self._sec_stack = []
        self.empty_href = 0

    def handle_starttag(self, tag, a):
        a = dict(a)
        if tag == "html":
            self.lang = a.get("lang", "")
        if "id" in a:
            self.ids.append(a["id"])
        if tag in ("a", "link") and "href" in a:
            if a["href"] == "":
                self.empty_href += 1
            self.links.append((tag, a["href"], a.get("rel", "")))
        if tag in ("script", "img") and "src" in a:
            self.links.append((tag, a["src"], ""))
        if tag == "img" and "alt" not in a:
            self.imgs_no_alt += 1
        if tag == "title":
            self._in_title = True
        if tag == "meta" and a.get("name") == "description":
            self.desc = a.get("content", "")
        if tag == "link" and a.get("rel") == "canonical":
            self.canonical = a.get("href", "")
        if re.fullmatch(r"h[1-6]", tag):
            self._cur_h = int(tag[1])
            self.headings.append(self._cur_h)
        if tag == "section":
            self._sec_stack.append(len("".join(self.text)))

    def handle_endtag(self, tag):
        if tag == "title":
            self._in_title = False
        if tag == "section" and self._sec_stack:
            start = self._sec_stack.pop()
            self.sections.append(len("".join(self.text)) - start)

    def handle_data(self, d):
        if self._in_title:
            self.title += d
        self.text.append(d)


pages = {}
for dp, dn, fn in os.walk(ROOT):
    if "/.git" in dp:
        continue
    for f in fn:
        if f.endswith(".html"):
            p = os.path.join(dp, f)
            parser = Page()
            parser.feed(open(p, encoding="utf-8").read())
            pages[os.path.relpath(p, ROOT)] = parser

issues = collections.defaultdict(list)
all_files = set()
for dp, dn, fn in os.walk(ROOT):
    if "/.git" in dp:
        continue
    for f in fn:
        all_files.add(os.path.relpath(os.path.join(dp, f), ROOT))

def resolve(page_rel, href):
    if re.match(r"^(https?:|mailto:|tel:|sms:|data:|#|javascript:)", href):
        return None
    if href.startswith("/sxm-jobs/"):
        target = href[len("/sxm-jobs/"):]
    elif href.startswith("/"):
        return ("ROOT-ABS", href)
    else:
        target = os.path.normpath(os.path.join(os.path.dirname(page_rel), unquote(href.split("#")[0].split("?")[0])))
    if target in (".", ""):
        target = ""
    if target.endswith("/") or target == "" or os.path.isdir(os.path.join(ROOT, target)):
        target = os.path.join(target, "index.html")
    return target

titles = collections.Counter()
descs = collections.Counter()
for rel, p in pages.items():
    text = " ".join(p.text)
    titles[p.title.strip()] += 1
    descs[p.desc.strip()] += 1
    for tag, href, rel_attr in p.links:
        r = resolve(rel, href)
        if r is None:
            continue
        if isinstance(r, tuple):
            issues["root-absolute link (breaks off /sxm-jobs/)"].append(f"{rel}: {href}")
            continue
        if r not in all_files and rel != "404.html":
            issues["broken internal link"].append(f"{rel}: {href}")
    dup = [i for i, c in collections.Counter(p.ids).items() if c > 1]
    if dup:
        issues["duplicate id"].append(f"{rel}: {dup}")
    if p.imgs_no_alt:
        issues["img without alt"].append(rel)
    if p.empty_href:
        issues["empty href"].append(f"{rel}: {p.empty_href}")
    h = p.headings
    for a, b in zip(h, h[1:]):
        if b > a + 1:
            issues["heading level skipped"].append(f"{rel}: h{a}->h{b}")
            break
    if h.count(1) != 1:
        issues["not exactly one h1"].append(f"{rel}: {h.count(1)}")
    if p.title.strip() and p.desc.strip() and p.desc.strip() in p.title:
        issues["description just repeats title"].append(rel)
    if re.search(r"\d+\.0 Euros", text):
        issues["raw '.0 Euros' pay text"].append(rel)
    if any(n == 0 for n in p.sections):
        issues["empty <section>"].append(rel)
    if re.search(r"posted in \d{4}\b", text):
        issues["year-only 'posted in YYYY' date"].append(rel)
    if p.canonical and not p.canonical.startswith(BASE):
        issues["canonical not on base"].append(rel)

for t, c in titles.items():
    if c > 1:
        issues["duplicate <title>"].append(f"x{c}: {t[:70]}")
for d, c in descs.items():
    if c > 3:
        issues["duplicate meta description (x>3)"].append(f"x{c}: {d[:70]}")

# sitemap vs pages
sm = ET.parse(os.path.join(ROOT, "sitemap.xml")).getroot()
ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
if sm.tag.endswith("sitemapindex"):   # E4: follow the index into the per-language sitemaps
    merged = ET.Element("urlset")
    for loc in sm.findall("s:sitemap/s:loc", ns):
        merged.extend(ET.parse(os.path.join(ROOT, loc.text.replace(BASE, ""))).getroot())
    sm = merged
locs = [l.text for l in sm.findall(".//s:loc", ns)]
in_sm = set()
for l in locs:
    rel = l[len(BASE):]
    rel = os.path.join(rel, "index.html") if (rel.endswith("/") or rel == "") else rel
    in_sm.add(rel)
    if rel not in all_files:
        issues["sitemap URL with no file"].append(l)
# Pages marked noindex (thin employer pages, B7) and paginated lists are meant to stay out of the sitemap.
noindex = lambda r: 'name="robots" content="noindex' in open(os.path.join(ROOT, r), encoding="utf-8").read()
paged = lambda r: re.search(r"/\d+/index\.html$", r) and "/job/" not in r
html_pages = {r for r in pages if r != "404.html" and not paged(r) and not noindex(r)}
missing = sorted(html_pages - in_sm)
for m in missing:
    issues["page missing from sitemap"].append(m)
try:
    ET.parse(os.path.join(ROOT, "feed.xml"))
except Exception as e:
    issues["feed.xml not valid XML"].append(str(e))

summary = {k: len(v) for k, v in issues.items()}
print(json.dumps({"pages": len(pages), "sitemap_urls": len(locs), "summary": summary}, indent=1, ensure_ascii=False))
for k, v in issues.items():
    print(f"\n## {k} ({len(v)})")
    for x in v[:8]:
        print("  ", x)
