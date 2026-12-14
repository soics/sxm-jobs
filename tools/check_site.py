#!/usr/bin/env python3
"""Check the generated site/: every local link and script resolves, only safe link schemes,
the CSP is on every page, nothing inline, and no page or script is too heavy.
Run after build.py: python3 tools/check_site.py"""
import gzip, re, sys
from pathlib import Path
from urllib.parse import urlsplit, unquote

SITE = Path(__file__).resolve().parent.parent / 'site'
CSP = "default-src 'none'; script-src 'self'"
ATTR = re.compile(r'\b(href|src)="([^"]*)"')
SAFE = ('https:', 'mailto:', 'tel:', 'sms:')


def main():
    errors, pages, links = [], 0, 0
    for p in SITE.rglob('*.html'):
        pages += 1
        rel = p.relative_to(SITE).as_posix()
        text = p.read_text(encoding='utf-8')
        if CSP not in text:
            errors.append(f'{rel}: no CSP')
        # JSON-LD is a data block the browser never runs, so the CSP's script-src 'self' still covers every script
        if re.search(r'<script(?![^>]*\b(?:src=|type="application/ld\+json"))', text) or re.search(r'<style\b|\sstyle="|\son\w+="', text):
            errors.append(f'{rel}: inline script, style or handler')
        if rel == '404.html':
            continue   # absolute /sxm-jobs/ links, served at any depth
        for kind, url in ATTR.findall(text):
            links += 1
            if url.startswith('#'):
                continue
            if ':' in url.split('/')[0]:
                if not url.lower().startswith(SAFE):
                    errors.append(f'{rel}: unsafe link {url}')
                continue
            path = unquote(urlsplit(url).path)
            target = (p.parent / path).resolve()
            if target.is_dir():
                target = target / 'index.html'
            if not target.exists() or SITE.resolve() not in target.parents:
                errors.append(f'{rel}: broken {kind} {url}')
        if len(text.encode()) > 150_000:
            errors.append(f'{rel}: page is {len(text.encode()) // 1000} KB')
    js = sum(len(gzip.compress(f.read_bytes(), 9)) for f in (SITE / 'app.js', SITE / 'travel.js'))
    for f in (SITE / 'data').glob('*.js'):
        size = len(gzip.compress(f.read_bytes(), 9))
        if js + size > 200_000:
            errors.append(f'data/{f.name}: {size // 1000} KB gzipped, with app scripts over 200 KB')
    for e in errors[:40]:
        print(e)
    print(f'{pages} pages, {links} links checked, {len(errors)} problems')
    return 1 if errors else 0


if __name__ == '__main__':
    sys.exit(main())
