#!/usr/bin/env python3
"""Download raw open data into data/raw/ (gitignored). Run before tools/import_data.py.

Sources:
- INSEE Sirene via recherche-entreprises.api.gouv.fr (Licence Ouverte 2.0): active businesses
  with an establishment in Saint-Martin (commune 97801), one file per NAF section so each
  query stays under the API's 10,000-result cap.
- OpenStreetMap via Overpass (ODbL): named places and businesses inside the Sint Maarten (SX)
  and Saint-Martin (MF) country areas, so the side comes from the official border.
"""
import json, sys, time, urllib.parse, urllib.request
from pathlib import Path

RAW = Path(__file__).resolve().parent.parent / 'data' / 'raw'
UA = {'User-Agent': 'sxm-jobs-open-data-import'}
SIRENE = 'https://recherche-entreprises.api.gouv.fr/search'
OVERPASS = 'https://overpass-api.de/api/interpreter'
SECTIONS = 'ABCDEFGHIJKLMNOPQRSTU'

def get(url, data=None, tries=6):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, data=data, headers=UA)
            with urllib.request.urlopen(req, timeout=180) as r:
                return json.load(r)
        except Exception as err:  # 429 / timeouts: back off and retry
            if i == tries - 1:
                raise
            print(f'  retry {i + 1} after {err}', file=sys.stderr)
            time.sleep(2 ** i)

def sirene():
    out = RAW / 'sirene'
    out.mkdir(parents=True, exist_ok=True)
    for s in SECTIONS:
        dest = out / f'{s}.jsonl'
        if dest.exists():
            continue
        q = {'code_commune': '97801', 'etat_administratif': 'A', 'section_activite_principale': s, 'per_page': 25}
        rows, page, pages = [], 1, 1
        while page <= pages:
            d = get(SIRENE + '?' + urllib.parse.urlencode(q | {'page': page}))
            pages = d.get('total_pages', 0)
            if d.get('total_results', 0) >= 10000:
                raise SystemExit(f'section {s} hits the 10,000 cap: split it further')
            rows += d['results']
            page += 1
            time.sleep(0.2)  # the API allows 7 calls per second
        dest.write_text(''.join(json.dumps(r, ensure_ascii=False) + '\n' for r in rows), encoding='utf-8')
        print(f'sirene {s}: {len(rows)}')

def osm():
    dest = RAW / 'osm.json'
    if dest.exists():
        return
    # two clear queries instead of a clever one: tag each result with its side
    res = {}
    for side, iso in (('nl', 'SX'), ('fr', 'MF')):
        body = f'''[out:json][timeout:170];area["ISO3166-1"="{iso}"]->.a;
(nwr(area.a)["name"]["shop"];nwr(area.a)["name"]["amenity"];nwr(area.a)["name"]["office"];
 nwr(area.a)["name"]["tourism"];nwr(area.a)["name"]["craft"];nwr(area.a)["name"]["healthcare"];
 nwr(area.a)["name"]["leisure"];nwr(area.a)["name"]["aeroway"="terminal"];);out tags center;
node(area.a)["place"~"^(suburb|village|hamlet|neighbourhood|quarter|town|locality|isolated_dwelling)$"];out;'''
        res[side] = get(OVERPASS, urllib.parse.urlencode({'data': body}).encode())['elements']
        print(f'osm {side}: {len(res[side])}')
    dest.write_text(json.dumps(res, ensure_ascii=False), encoding='utf-8')

if __name__ == '__main__':
    osm()
    sirene()
