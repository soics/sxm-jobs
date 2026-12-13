#!/usr/bin/env python3
"""Turn the raw downloads in data/raw/ (tools/fetch.py) into data/import/sirene.tsv and osm.tsv.

Privacy rules (the French side is EU territory, so the GDPR applies):
- Only establishments the register marks as public (statut_diffusion 'O').
- A sole trader (legal form 1000) is listed only under a trade name, and never when that
  name repeats the owner's own name. No private person's name or number is ever listed.
- Businesses that opposed reuse of their data (opposition_diffusion_commerciale) are skipped.
- Property-holding companies (SCI, legal forms 654x) and pure holdings are skipped: they
  are not workplaces.
"""
import json, re, sys, unicodedata
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from sxmdata import DATA, Districts, business_only, contact_key, load_tsv, name_key, write_tsv  # noqa: E402

RAW = DATA / 'raw'
OUT = DATA / 'import'
COLS = ['id', 'name', 'side', 'cat', 'district', 'address', 'lat', 'lon', 'contacts', 'employs', 'kind', 'source']

# NAF (French activity code) -> category. The longest matching prefix wins.
NAF = {
    '01': 'other', '02': 'other', '03': 'marine', '05': 'other', '08': 'construction', '10': 'trades', '10.71': 'food',
    '11': 'food', '13': 'trades', '14': 'trades', '16': 'construction', '18': 'sales', '20': 'trades', '23': 'construction',
    '25': 'trades', '31': 'trades', '32': 'trades', '33': 'trades', '35': 'trades', '36': 'trades', '37': 'cleaning',
    '38': 'cleaning', '39': 'cleaning', '41': 'construction', '42': 'construction', '43': 'construction',
    '45.1': 'retail', '45.2': 'trades', '45.3': 'retail', '45.4': 'trades', '46': 'sales', '47': 'retail',
    '49': 'transport', '50': 'marine', '51': 'airport', '52': 'transport', '52.22': 'marine', '52.23': 'airport',
    '53': 'transport', '55': 'hotel', '56': 'food', '58': 'sales', '59': 'sales', '60': 'sales', '61': 'it', '62': 'it',
    '63': 'it', '64': 'office', '65': 'office', '66': 'office', '68': 'office', '69': 'office', '70': 'office',
    '71': 'construction', '72': 'other', '73': 'sales', '74': 'sales', '75': 'health', '77': 'retail',
    '77.11': 'transport', '77.12': 'transport', '77.21': 'tourism', '77.34': 'marine', '78': 'office', '79': 'tourism',
    '80': 'security', '81.1': 'cleaning', '81.2': 'cleaning', '81.3': 'cleaning', '82': 'office', '84': 'government',
    '85': 'education', '86': 'health', '87': 'health', '88': 'health', '90': 'tourism', '91': 'tourism', '92': 'tourism',
    '93': 'tourism', '94': 'other', '95': 'trades', '95.1': 'it', '96': 'other', '96.01': 'cleaning', '96.02': 'beauty',
    '96.04': 'beauty', '97': 'other', '99': 'government',
}
SKIP_NAF = ('64.20', '64.30', '68.20', '70.10')   # holdings, funds, letting own property, head offices


def naf_cat(code):
    code = code or ''
    best = max((k for k in NAF if code.startswith(k)), key=len, default=None)
    return NAF[best] if best else 'other'


SMALL = {'de', 'du', 'des', 'la', 'le', 'les', 'et', 'd', 'l', 'a', 'au', 'aux', 'en', 'of', 'and', 'the', 'by'}


FORM = re.compile(r'^(?:sarl|sas|sasu|eurl|snc|sa|selarl|scp)\s+|\s+(?:sarl|sas|sasu|eurl|snc|sa|selarl|scp)$', re.I)


def tidy(name):
    """'SARL LE BISTROT DE MARIGOT' -> 'Le Bistrot de Marigot'. Acronyms without vowels (SXM, BNP) stay upper case."""
    name = FORM.sub('', name.strip(" '\"-.,")).strip()   # legal form and stray punctuation are not part of the name
    if name != name.upper():
        return name
    out = []
    for i, w in enumerate(re.split(r'(\W+)', name.strip())):
        lw = w.lower()
        if not w.isalpha():
            out.append(w)
        elif len(w) <= 4 and not re.search('[AEIOUY]', w):
            out.append(w)
        elif i and lw in SMALL:
            out.append(lw)
        else:
            out.append(lw.capitalize())
    return ''.join(out)


def words(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    return set(re.findall(r'[a-z0-9]+', s))


BLOCKED = set()   # name keys of register entries that are not public or opposed reuse: never list them from the map either


def sirene(D):
    seen, rows, skipped = set(), [], {}

    def skip(why):
        skipped[why] = skipped.get(why, 0) + 1

    for f in sorted((RAW / 'sirene').glob('*.jsonl')):
        for line in open(f, encoding='utf-8'):
            u = json.loads(line)
            nj = u.get('nature_juridique') or ''
            for e in u.get('matching_etablissements') or []:
                if e.get('commune') != '97801' or e.get('etat_administratif') != 'A' or e['siret'] in seen:
                    continue
                seen.add(e['siret'])
                if u.get('statut_diffusion') != 'O' or e.get('statut_diffusion_etablissement') != 'O':
                    skip('not public'); continue
                if u.get('opposition_diffusion_commerciale'):
                    for n in [u.get('nom_raison_sociale'), u.get('nom_complet'), e.get('nom_commercial')] + (e.get('liste_enseignes') or []):
                        if n and len(name_key(n)) >= 4:
                            BLOCKED.add(name_key(re.sub(r'\s*\(.*$', '', n)))
                    skip('opposes reuse'); continue   # respected even though the site is free: paid listings may come later
                if re.search(r'\[(?:PROT|ND\])', json.dumps([e.get('adresse'), e.get('latitude'), e.get('liste_enseignes'), e.get('nom_commercial'), u.get('nom_complet')], ensure_ascii=False)):
                    skip('protected fields'); continue  # '[PROTÉGÉ]' / '[ND]': the owner asked for privacy
                naf = e.get('activite_principale') or u.get('activite_principale') or ''
                if nj.startswith('654') or naf.startswith(SKIP_NAF):
                    skip('property or holding company'); continue
                trade = (e.get('liste_enseignes') or [None])[0] or e.get('nom_commercial')
                if nj == '1000':
                    # nom_complet is 'FIRST LAST (TRADE NAME)': compare the person part only, word by word,
                    # so 'OLIVE FREDERIC' as a trade name still counts as the owner's own name
                    owner = words((u.get('nom_complet') or '').split(' (')[0])
                    trade_w = words(trade or '')
                    if not trade or not owner or len(owner & trade_w) >= 2 or owner <= trade_w or trade_w <= owner:
                        skip('sole trader without own trade name'); continue
                name = trade or u.get('nom_raison_sociale') or u.get('nom_complet') or ''
                name = re.sub(r'\s*\((?:[^)]*)\)\s*$', '', name).strip()
                if not name:
                    skip('no name'); continue
                lat, lon = e.get('latitude'), e.get('longitude')
                lat = round(float(lat), 5) if lat else ''
                lon = round(float(lon), 5) if lon else ''
                addr = e.get('adresse') or ''
                dist = D.match(addr, 'fr') or (D.nearest(lat, lon, 'fr') if lat != '' else '')
                rows.append({'id': 'fr-' + e['siret'], 'name': tidy(name), 'side': 'fr', 'cat': naf_cat(naf), 'district': dist,
                             'address': tidy(re.sub(r'\s*97150\b.*$', '', addr)), 'lat': lat, 'lon': lon,
                             'contacts': '', 'employs': {'O': '1', 'N': '0'}.get(e.get('caractere_employeur'), ''), 'kind': naf,
                             'source': f'https://annuaire-entreprises.data.gouv.fr/etablissement/{e["siret"]}'})
    return rows, skipped


# OpenStreetMap: only tags that are workplaces. key -> {value: category}, '*' = any value.
OSM = {
    'shop': {'*': 'retail', 'bakery': 'food', 'pastry': 'food', 'butcher': 'food', 'deli': 'food', 'hairdresser': 'beauty',
             'beauty': 'beauty', 'massage': 'beauty', 'tattoo': 'beauty', 'car_repair': 'trades', 'tyres': 'trades',
             'laundry': 'cleaning', 'dry_cleaning': 'cleaning', 'travel_agency': 'tourism', 'computer': 'it',
             'mobile_phone': 'it', 'vacant': None},
    'office': {'*': 'office', 'government': 'government', 'diplomatic': 'government', 'it': 'it', 'telecommunication': 'it',
               'advertising_agency': 'sales', 'association': 'other', 'ngo': 'other', 'logistics': 'transport',
               'courier': 'transport', 'architect': 'construction', 'engineer': 'construction', 'religion': None},
    'craft': {'*': 'trades', 'electrician': 'construction', 'plumber': 'construction', 'carpenter': 'construction',
              'builder': 'construction', 'roofer': 'construction', 'hvac': 'trades', 'painter': 'construction',
              'stonemason': 'construction', 'boatbuilder': 'marine', 'caterer': 'food'},
    'healthcare': {'*': 'health'},
    'tourism': {'hotel': 'hotel', 'guest_house': 'hotel', 'apartment': 'hotel', 'motel': 'hotel', 'hostel': 'hotel',
                'resort': 'hotel', 'chalet': 'hotel'},
    'amenity': {'restaurant': 'food', 'bar': 'food', 'cafe': 'food', 'fast_food': 'food', 'pub': 'food', 'ice_cream': 'food',
                'nightclub': 'tourism', 'casino': 'tourism', 'cinema': 'tourism', 'theatre': 'tourism', 'events_venue': 'tourism',
                'arts_centre': 'tourism', 'bank': 'office', 'bureau_de_change': 'office', 'money_transfer': 'office',
                'pharmacy': 'health', 'clinic': 'health', 'doctors': 'health', 'dentist': 'health', 'hospital': 'health',
                'veterinary': 'health', 'nursing_home': 'health', 'social_facility': 'health', 'fuel': 'retail',
                'car_rental': 'transport', 'car_wash': 'trades', 'boat_rental': 'marine', 'dive_centre': 'marine',
                'ferry_terminal': 'marine', 'school': 'education', 'college': 'education', 'university': 'education',
                'kindergarten': 'education', 'childcare': 'education', 'driving_school': 'education',
                'language_school': 'education', 'music_school': 'education', 'library': 'education',
                'police': 'government', 'townhall': 'government', 'courthouse': 'government', 'post_office': 'government',
                'fire_station': 'government', 'marketplace': 'retail', 'internet_cafe': 'it', 'conference_centre': 'tourism'},
    'leisure': {'marina': 'marine', 'fitness_centre': 'tourism', 'sports_centre': 'tourism', 'water_park': 'tourism',
                'golf_course': 'tourism', 'dance': 'tourism'},
    'aeroway': {'terminal': 'airport'},
}


def osm_cat(t):
    for key, vals in OSM.items():
        if key in t:
            v = t[key]
            if v in vals:
                return vals[v], f'{key}={v}'
            if '*' in vals:
                return vals['*'], f'{key}={v}'
    return None, ''


def osm(D):
    """Map entries. Phones and emails are kept only when tools/verify_contacts.py found them on the
    business's own website (data/import/osm-verified.tsv); every phone or email of an entry that has
    a website is written to data/import/osm-candidates.tsv for that check."""
    verified = {}
    vpath = DATA / 'import/osm-verified.tsv'
    if vpath.exists():
        for v in load_tsv(vpath):
            verified.setdefault(v['id'], set()).add(contact_key(v['value']))
    rows, seen, cands = [], set(), []
    raw = json.loads((RAW / 'osm.json').read_text(encoding='utf-8'))
    for side in ('nl', 'fr'):
        for el in raw[side]:
            t = el.get('tags', {})
            key = (el['type'], el['id'])
            if 'place' in t or not t.get('name') or key in seen:  # the same element can sit in both side areas
                continue
            seen.add(key)
            cat, kind = osm_cat(t)
            if not cat or (side == 'fr' and name_key(t['name']) in BLOCKED):
                continue
            c = el.get('center') or el
            lat, lon = round(c['lat'], 5), round(c['lon'], 5)
            contacts = [t.get(k) for k in ('contact:email', 'email', 'phone', 'contact:phone', 'contact:mobile',
                                           'website', 'contact:website') if t.get(k)]
            addr = ' '.join(t.get(k, '') for k in ('addr:housenumber', 'addr:street', 'addr:city')).strip()
            dist = D.nearest(lat, lon, side) or D.match(addr, side)
            oid = f'osm-{el["type"][0]}{el["id"]}'
            parts = list(dict.fromkeys(p.strip() for c in contacts for p in c.split(';') if p.strip()))
            site = t.get('website') or t.get('contact:website')
            if site:
                cands += [{'id': oid, 'value': p, 'website': site.split(';')[0].strip()} for p in parts
                          if contact_key(p) and p not in site]
            rows.append({'id': oid, 'name': t['name'].strip(), 'side': side, 'cat': cat,
                         'district': dist, 'address': addr, 'lat': lat, 'lon': lon,
                         'contacts': business_only(' · '.join(parts), verified.get(oid, set())),
                         'employs': '', 'kind': kind, 'source': f'https://www.openstreetmap.org/{el["type"]}/{el["id"]}'})
    write_tsv(DATA / 'import/osm-candidates.tsv', ['id', 'value', 'website'],
              [c for c in cands if '@' in c['value'] or len(re.sub(r'\D', '', c['value'])) >= 7])
    return rows


def selftest():
    assert naf_cat('56.10A') == 'food' and naf_cat('52.23Z') == 'airport' and naf_cat('96.02A') == 'beauty'
    assert naf_cat('') == 'other'
    assert tidy('LE BISTROT DE MARIGOT') == 'Le Bistrot de Marigot'
    assert tidy('SARL BISTROT CARAIBES') == 'Bistrot Caraibes' and tidy("'EPICERIE") == 'Epicerie'
    assert tidy('SXM TAXI') == 'SXM Taxi' and tidy('Domino\'s') == "Domino's"
    assert words('Frédéric OLIVE') == {'frederic', 'olive'} and words('OLIVE-FREDERIC') <= words('frederic olive')
    assert osm_cat({'amenity': 'restaurant'})[0] == 'food'
    assert osm_cat({'amenity': 'bench'})[0] is None and osm_cat({'shop': 'vacant'})[0] is None
    assert osm_cat({'shop': 'shoes'}) == ('retail', 'shop=shoes')


if __name__ == '__main__':
    selftest()
    D = Districts()
    OUT.mkdir(exist_ok=True)
    s, skipped = sirene(D)
    o = osm(D)
    for name, rows in (('sirene', s), ('osm', o)):
        rows.sort(key=lambda r: r['id'])
        if len({r['id'] for r in rows}) != len(rows):
            raise SystemExit(f'{name}: duplicate ids')
        write_tsv(OUT / f'{name}.tsv', COLS, rows)
        print(f'{name}: {len(rows)} rows, {sum(1 for r in rows if not r["district"])} without district')
    print('sirene skipped:', skipped)
