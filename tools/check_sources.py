#!/usr/bin/env python3
"""Check the posting link of every open job in data/jobs.tsv.

Prints one line per link that is not a plain 200. A 403 or 429 is a warning (many job sites block scripts);
a 404 or 410 is a dead posting and makes the script exit 1. Run before every release.
"""
import csv
import sys
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

DATA = Path(__file__).resolve().parent.parent / 'data' / 'jobs.tsv'
UA = 'Mozilla/5.0 (X11; Linux x86_64; rv:140.0) Gecko/20100101 Firefox/140.0'
DEAD = {404, 410}


def status(url):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status
    except urllib.error.HTTPError as e:
        return e.code
    except Exception as e:                       # DNS, TLS or timeout: report, do not count as dead
        return f'error: {type(e).__name__}'


def main():
    rows = [r for r in csv.DictReader(DATA.open(), delimiter='\t')
            if r['status'].lower().startswith('open') and r['source'].startswith('http')]
    urls = sorted({r['source'] for r in rows})
    with ThreadPoolExecutor(8) as pool:
        results = dict(zip(urls, pool.map(status, urls)))
    dead = [u for u, s in results.items() if s in DEAD]
    for u, s in sorted(results.items(), key=lambda x: str(x[1])):
        if s != 200:
            print(f'{"DEAD" if s in DEAD else "warn"}\t{s}\t{u}')
    print(f'{len(urls)} links, {sum(s == 200 for s in results.values())} live, {len(dead)} dead')
    return 1 if dead else 0


if __name__ == '__main__':
    sys.exit(main())
