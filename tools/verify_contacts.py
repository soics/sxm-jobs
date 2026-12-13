#!/usr/bin/env python3
"""Check map phones and emails against the business's own website.

Reads data/import/osm-candidates.tsv (written by tools/import_data.py), fetches each business's
home page and up to three of its contact pages, and writes data/import/osm-verified.tsv with
the phones and emails found there. Re-run tools/import_data.py afterwards: it keeps only
verified phones and emails. With --enrich it checks the researched contacts in
.agents/enrich/out-*.tsv that came from third-party pages and writes .agents/enrich/verified.tsv,
which tools/merge_contacts.py reads. Network use: a few pages per business, one at a time.
"""
import re
import sys
import time
import urllib.request
from html import unescape
from pathlib import Path
from urllib.parse import urljoin, urlparse

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
sys.path.insert(0, str(ROOT / 'tools'))
from sxmdata import DATA, contact_key, load_tsv, write_tsv  # noqa: E402

UA = 'SXMJobsBot/1.0 (+https://soics.github.io/sxm-jobs/; checks that a listed contact appears on the business site)'
CONTACT_LINK = re.compile(r'href=["\']([^"\'#]+)["\'][^>]*>([^<]{0,60})', re.I)
CONTACT_WORDS = re.compile(r'contact|nous-contacter|contactez|reach|about|location|find-us|info', re.I)
PHONE_LIKE = re.compile(r'\+?\(?\d[\d\s().-]{6,18}\d')


def fetch(url):
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept': 'text/html'})
    with urllib.request.urlopen(req, timeout=20) as r:
        if 'html' not in r.headers.get('Content-Type', 'html'):
            return ''
        return r.read(2_000_000).decode('utf-8', 'replace')


def page_keys(html):
    """Every email and phone key on a page, including mailto: and tel: links."""
    text = unescape(html)
    keys = {m.lower() for m in re.findall(r'[\w.+-]+@[\w-]+(?:\.[\w-]+)+', text)}
    for m in PHONE_LIKE.findall(text) + re.findall(r'tel:([+\d\s().-]+)', text, re.I):
        d = re.sub(r'\D', '', m)
        if 7 <= len(d) <= 15:
            keys.add(d[-7:])
    return keys


def site_keys(site):
    base = site if re.match(r'https?://', site) else 'https://' + site
    try:
        home = fetch(base)
    except Exception as e:  # unreachable sites verify nothing
        return set(), f'error: {type(e).__name__}'
    keys, host = page_keys(home), urlparse(base).netloc
    links = []
    for href, label in CONTACT_LINK.findall(home):
        url = urljoin(base, href)
        if urlparse(url).netloc == host and (CONTACT_WORDS.search(href) or CONTACT_WORDS.search(label)) and url not in links:
            links.append(url)
    for url in links[:3]:
        time.sleep(1)
        try:
            keys |= page_keys(fetch(url))
        except Exception:
            pass
    return keys, base


def enrich_candidates():
    """Phones and emails in .agents/enrich/out-*.tsv that came from a third-party page but have a website to check."""
    from merge_contacts import controlled
    out = []
    for path in sorted((ROOT / '.agents/enrich').glob('out-*.tsv')):
        for r in load_tsv(path):
            site = r['website'].strip()
            if site and not controlled(r['source'], site.removeprefix('https://').removeprefix('http://')):
                out += [{'id': r['id'], 'value': v.strip(), 'website': site} for v in (r['phone'], r['email']) if v.strip()]
    return out


def main():
    enrich = '--enrich' in sys.argv
    cands = enrich_candidates() if enrich else load_tsv(DATA / 'import/osm-candidates.tsv')
    target = ROOT / '.agents/enrich/verified.tsv' if enrich else DATA / 'import/osm-verified.tsv'
    by_site, out = {}, []
    for c in cands:
        by_site.setdefault(c['website'], []).append(c)
    for i, (site, cs) in enumerate(sorted(by_site.items()), 1):
        keys, where = site_keys(site)
        for c in cs:
            if contact_key(c['value']) in keys:
                out.append({'id': c['id'], 'value': c['value'], 'url': where})
        print(f'{i}/{len(by_site)} {site}: {sum(contact_key(c["value"]) in keys for c in cs)}/{len(cs)}', flush=True)
        time.sleep(1)
    write_tsv(target, ['id', 'value', 'url'], out)
    print(f'{len(out)} of {len(cands)} contacts found on the business site')


def selftest():
    keys = page_keys('<a href="tel:+17215432120">Call</a> mail <b>Info@Hotel.com</b> or 0590 87 50 00')
    assert {'5432120', 'info@hotel.com', '0875000'} <= keys, keys


if __name__ == '__main__':
    selftest()
    main()
