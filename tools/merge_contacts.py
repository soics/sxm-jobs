#!/usr/bin/env python3
"""Merge researched business contacts (.agents/enrich/out-*.tsv) into data/overrides.tsv.

Input columns: id, website, email, phone, source, confidence (high or medium).
Only businesses that have no contact yet are filled. Contacts not taken from the business's own
site or a listing it registered itself keep only websites, plus the phones and emails that
tools/verify_contacts.py --enrich found on the business's own website. Rows the build cannot turn into a
contact button (bad phone, unknown website form) are dropped and counted. Earlier rows
written by this tool (note starting 'enrich:') are replaced, so it can be re-run.
"""
import glob
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
import build  # noqa: E402
from sxmdata import business_only, contact_key, load_tsv, write_tsv  # noqa: E402

OVR = ROOT / 'data/overrides.tsv'


# Listings the business registers and maintains itself (member directories, official bodies).
SELF_LISTED = ('visitstmaarten.com', 'shta.com', 'sintmaartengov.org', 'st-martin.org', 'com-saint-martin.fr',
               'cci-iles-du-nord.fr', 'chamberofcommerce.sx', 'sxmairport.com', 'portstmaarten.com',
               'education.gouv.fr')   # the ministry's official school directory


def controlled(source, site):
    """True when the contact comes from the business's own website or a listing it registered itself."""
    host = re.sub(r'^https?://(?:www\.)?', '', source.strip().lower()).split('/')[0]
    own = re.sub(r'^(?:www\.)?', '', site.lower()).split('/')[0]
    return bool(host) and (host == own or any(host == d or host.endswith('.' + d) for d in SELF_LISTED))


def main():
    original = OVR.read_text(encoding='utf-8')
    keep = [o for o in load_tsv(OVR) if not o['note'].startswith('enrich:')]
    write_tsv(OVR, ['id', 'field', 'value', 'note'], keep)   # judge 'already has contacts' without our own earlier rows
    try:
        merge(keep)
    except BaseException:
        OVR.write_text(original, encoding='utf-8')   # a failed run (bad input file, build error) leaves the file as it was
        raise


def merge(keep):
    _, _, biz, _ = build.load_all()
    verified = {}   # phones and emails tools/verify_contacts.py --enrich found on the business's own site
    vpath = ROOT / '.agents/enrich/verified.tsv'
    for v in (load_tsv(vpath) if vpath.exists() else []):
        verified.setdefault(v['id'], set()).add(contact_key(v['value']))
    have = {o['id'] for o in keep if o['field'] == 'contacts'}
    stats = {'merged': 0, 'unknown id': 0, 'already has contacts': 0, 'nothing usable': 0, 'low confidence': 0}
    best = {}
    for path in sorted(glob.glob(str(ROOT / '.agents/enrich/out-*.tsv'))):
        for r in load_tsv(path):
            if r['confidence'] not in ('high', 'medium'):
                stats['low confidence'] += 1
                continue
            old = best.get(r['id'])
            if old is None or (old['confidence'] == 'medium' and r['confidence'] == 'high'):
                best[r['id']] = r
    rows = []
    for bid, r in sorted(best.items()):
        b = biz.get(bid)
        if b is None:
            stats['unknown id'] += 1
            continue
        if b['links'] or bid in have:
            stats['already has contacts'] += 1
            continue
        site = r['website'].strip().removeprefix('https://').removeprefix('http://').rstrip('/')
        text = ' · '.join(x for x in (r['phone'].strip(), r['email'].strip(), site) if x)
        if not controlled(r['source'], site):
            text = business_only(text, verified.get(bid, set()))
        if not build.contacts(text):
            stats['nothing usable'] += 1
            continue
        rows.append({'id': bid, 'field': 'contacts', 'value': text, 'note': f'enrich: {r["confidence"]} {r["source"]}'})
        stats['merged'] += 1
    write_tsv(OVR, ['id', 'field', 'value', 'note'], keep + rows)
    print(stats)


if __name__ == '__main__':
    main()
