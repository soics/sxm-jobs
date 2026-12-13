"""Shared data helpers for build.py and tools/: TSV loading, ids, districts and categories."""
import csv, math, re, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA = ROOT / 'data'
SIDES = ('nl', 'fr')


def load_tsv(path, cols=None):
    """Rows of a tab-separated file as dicts. With cols, the header must match exactly."""
    with open(path, encoding='utf-8', newline='') as f:
        reader = csv.DictReader(f, delimiter='\t', quoting=csv.QUOTE_NONE, strict=True)
        if cols is not None and reader.fieldnames != cols:
            raise ValueError(f'{Path(path).name}: header {reader.fieldnames} != {cols}')
        rows = list(reader)
    for i, r in enumerate(rows, 2):
        if None in r or any(v is None for v in r.values()):
            raise ValueError(f'{Path(path).name} line {i}: wrong number of columns')
    return rows


def write_tsv(path, cols, rows):
    with open(path, 'w', encoding='utf-8', newline='') as f:
        f.write('\t'.join(cols) + '\n')
        for r in rows:
            vals = [str(r.get(c, '') if r.get(c) is not None else '') for c in cols]
            if any('\t' in v or '\n' in v for v in vals):
                raise ValueError(f'tab or newline inside a value: {vals}')
            f.write('\t'.join(vals) + '\n')


def slug(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')


LEGAL = re.compile(r'\b(n\.?\s?v|b\.?\s?v|sarl|sas|sasu|eurl|snc|sa|sci|ltd|llc|inc|corp|co|the|ste|societe|st\.? maarten|st\.? martin|sint maarten|saint.martin|sxm)\b\.?', re.I)


def name_key(s):
    """Loose key for spotting the same business in two sources."""
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower().replace('&', ' and ')
    s = LEGAL.sub(' ', s)
    return re.sub(r'[^a-z0-9]+', '', s)


def km(lat1, lon1, lat2, lon2):
    r = math.radians
    a = math.sin(r(lat2 - lat1) / 2) ** 2 + math.cos(r(lat1)) * math.cos(r(lat2)) * math.sin(r(lon2 - lon1) / 2) ** 2
    return 6371 * 2 * math.asin(math.sqrt(a))


class Districts:
    """Turns free-text areas and coordinates into district ids, per island side."""

    def __init__(self, rows=None):
        self.rows = rows if rows is not None else load_tsv(DATA / 'districts.tsv')
        self.by_id = {r['id']: r for r in self.rows}
        # a district always matches its own name, plus its aliases
        self.pats = [(r, re.compile('|'.join(filter(None, (re.escape(r['name']), r['aliases']))), re.I)) for r in self.rows]

    def match(self, text, side):
        """District id named in text (the longest alias match wins), or ''."""
        best, size = '', 0
        for r, p in self.pats:
            if r['side'] != side:
                continue
            m = p.search(text or '')
            if m and len(m.group(0)) > size:
                best, size = r['id'], len(m.group(0))
        return best

    def nearest(self, lat, lon, side, limit_km=4.0):
        """Closest district centre on that side, or '' when none is within limit_km."""
        best, dist = '', limit_km
        for r in self.rows:
            if r['side'] == side:
                d = km(lat, lon, float(r['lat']), float(r['lon']))
                if d < dist:
                    best, dist = r['id'], d
        return best




def contact_key(part):
    """What identifies a phone or email when checking it against a page: an email in lower case,
    or the last 7 digits of a phone (prefixes such as +1 721 or 0590 are written many ways)."""
    part = part.strip()
    return part.lower() if '@' in part else re.sub(r'\D', '', part)[-7:]


def business_only(contacts, verified=frozenset()):
    """Contacts from a source the business does not control (map data, third-party directories):
    keep websites, plus the phones and emails found on the business's own website (`verified`
    holds their contact_key). Everything else is dropped: it cannot be shown to come from the
    business and may be a sole trader's private details. Parts are ' · '-separated."""
    keep = []
    for part in [p.strip() for p in contacts.split(' · ') if p.strip()]:
        is_phone = len(re.sub(r'\D', '', part)) >= 7 and not re.search(r'[a-z]{2,}\.', part, re.I)
        if '@' in part or is_phone:
            if contact_key(part) in verified:
                keep.append(part)
            continue
        keep.append(part)   # website
    return ' · '.join(keep)


def categories():
    return load_tsv(DATA / 'categories.tsv')


def selftest():
    assert business_only('cassavacoalpot@gmail.com · +17215803370') == ''
    assert business_only('info@bluebitchbar.com · +1 721 526 0918 · https://www.bluebitchbar.com') == 'https://www.bluebitchbar.com'
    assert business_only('Info@Bar.com · +1 721 526 0918 · bar.com', {'5260918', 'info@bar.com'}) == 'Info@Bar.com · +1 721 526 0918 · bar.com'
    d = Districts([
        {'id': 'philipsburg', 'name': 'Philipsburg', 'side': 'nl', 'lat': '18.025', 'lon': '-63.045', 'coords': 'osm', 'aliases': 'philipsburg|front street'},
        {'id': 'simpson-bay', 'name': 'Simpson Bay', 'side': 'nl', 'lat': '18.03', 'lon': '-63.1', 'coords': 'osm', 'aliases': 'simpson bay'},
        {'id': 'airport', 'name': 'Airport', 'side': 'nl', 'lat': '18.04', 'lon': '-63.11', 'coords': 'approx', 'aliases': 'airport'},
        {'id': 'cul-de-sac-fr', 'name': 'Cul de Sac', 'side': 'fr', 'lat': '18.1', 'lon': '-63.03', 'coords': 'osm', 'aliases': 'cul de sac'},
    ])
    assert d.match('Airport, Simpson Bay', 'nl') == 'simpson-bay'
    assert d.match('12 Front Street', 'nl') == 'philipsburg'
    assert d.match('Cul de Sac', 'nl') == ''
    assert d.match('Philipsburg port', 'nl') == 'philipsburg'
    assert d.match('LD CUL DE SAC 97150', 'fr') == 'cul-de-sac-fr'
    assert d.nearest(18.026, -63.046, 'nl') == 'philipsburg'
    assert d.nearest(18.5, -63.0, 'nl') == ''
    assert name_key('Keijzer Computers SXM N.V.') == name_key('keijzer computers')
    assert name_key('The Scuba Shop') == name_key('Scuba Shop')
    assert slug("Quartier d'Orléans") == 'quartier-d-orleans'


if __name__ == '__main__':
    selftest()
    print('sxmdata self-test passed')
