#!/usr/bin/env python3
"""Build the static SXM Jobs site into site/ from data/ (contract: .agents/CONTRACT.md).

No server, no cookies, no tracking: every page is plain HTML that works without JavaScript,
and web/app.js adds search, filters and travel estimates on the phone. Every data value is
HTML-escaped, every link is built here from a fixed scheme (https, mailto, tel, sms), and
every page ships a strict CSP.
"""
import hashlib, html, json, math, os, re, shutil, sys
from collections import defaultdict
from datetime import date
from pathlib import Path

from sxmdata import DATA, ROOT, Districts, categories, load_tsv, name_key, km

OUT = ROOT / 'site'
WEB = ROOT / 'web'
# A2: every absolute URL comes from SITE_URL and every root-absolute path from BASE (the 404 page).
# Preview or domain move: SITE_URL=https://example.test/ BASE_PATH=/ python3 build.py
SITE_URL = os.environ.get('SITE_URL', 'https://soics.github.io/sxm-jobs/').rstrip('/') + '/'
BASE = os.environ.get('BASE_PATH') or '/' + SITE_URL.split('/', 3)[3]   # '/sxm-jobs/'
LASTMOD = {}       # page path -> the date its content last changed, for the sitemaps (E4)
LANGS = ('en', 'fr')
SIDE_SLUG = {'nl': 'sint-maarten', 'fr': 'saint-martin'}
SIDE_NAME = {'nl': 'Sint Maarten', 'fr': 'Saint-Martin'}
CURRENCY = {'nl': 'USD', 'fr': 'EUR'}
PER_PAGE = 50
HOURS = 173            # hours per month for hourly pay
USD_PER_EUR = 1 / 0.92  # only used when a Dutch-side ad quotes euros
XCG = 1.79             # ANG / XCG per US$ (fixed peg)
STALE_DAYS = 60
FRESH_DAYS = 14      # 'Hiring now' only when the post was confirmed live this recently (B3)
CONTACT_EMAIL = 'contact@YOUR-DOMAIN'   # owner decision pending (A6): the address employers and reporters write to
NESC_NAME = 'Employer not named (NESC job portal)'   # shown per language; the stored name keeps job ids stable
AGENCY = re.compile(r'int[eé]rim|placement|staffing|recrut|recruit|temp agency|employment agency|manpower|adecco|randstad', re.I)
NOINDEX = set()     # pages marked noindex, left out of the sitemap
CSP = ("default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self'; "
       "connect-src 'none'; base-uri 'none'; form-action 'none'; manifest-src 'self'; upgrade-insecure-requests")
e = html.escape

BIZ_COLS = ['id', 'name', 'side', 'cat', 'district', 'address', 'lat', 'lon', 'contacts', 'ask', 'checked_on', 'source', 'flags']
JOB_COLS = ['biz', 'title', 'cat', 'area', 'pay_raw', 'hours', 'status', 'posted', 'source', 'seen', 'closes', 'apply', 'flags']
GROUP_DAYS = 14   # a job seen only in a WhatsApp group is dropped this many days after it was seen
IMPORT_COLS = ['id', 'name', 'side', 'cat', 'district', 'address', 'lat', 'lon', 'contacts', 'employs', 'kind', 'source']
OVERRIDE_COLS = ['id', 'field', 'value', 'note']

# ---------- text checks ----------

# control chars, angle brackets, and invisible/bidi chars that can spoof displayed text
BAD_TEXT = re.compile('[\x00-\x1f\x7f-\x9f<>\u00ad\u061c\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]')


def check_text(rows, name):
    """Reject values that could break a page or spoof text. ValueError (not assert: survives python -O)."""
    for i, r in enumerate(rows, 2):
        for k, v in r.items():
            if isinstance(v, str) and BAD_TEXT.search(v):
                raise ValueError(f'{name} line {i}: bad character in {k}')

# ---------- pay ----------


def pay_month(raw, side, part=False):
    """(low, high) per month in the side's currency, or None when the ad gives no number."""
    s = re.sub(r'(?<=\d)[\s\u202f\u00a0.](?=\d{3}\b)', '', raw.lower())   # 1 800 € / 1.800 -> 1800
    s = re.sub(r'(?<=\d),(?=\d{1,2}\b)', '.', s) if side == 'fr' else s       # 12,50 € -> 12.50
    s = s.replace(',', '')
    nums = [float(x) for x in re.findall(r'\d+(?:\.\d+)?', s)]
    if re.search(r'\bconvention\b|\bccn\b|\bgrille\b', s) and not re.search(r'[€$ƒ]|\beuros?\b', s):   # 'selon convention 66' names a scale, not an amount
        return None
    if not nums or 'commission per' in s or any(n > 1e6 for n in nums):
        return None
    ranged = re.search(r'\d[^\d]{0,12}?\s*(?:[-–]|\bà\b|\bto\b)\s*[€$]?\d', s)   # '13.0 euros à 14.0 euros'
    lo, hi = nums[0], (nums[1] if len(nums) > 1 and ranged else nums[0])
    mult = 1000.0 if re.search(r'\d\s*k\b|\bk€', s) else 1.0             # '42 - 48 k€'
    if side == 'nl':
        if '€' in s or re.search(r'\beuros?\b|\beur\b', s):
            mult = USD_PER_EUR
        elif re.search(r'\b(naf|ang|xcg|cg|nlg)\b|ƒ', s):
            mult = 1 / XCG
    if re.search(r'\bannuel|\bpar an\b|/\s*an\b|\bper year|\ba year|/\s*y(?:ea)?r\b|\bannual', s):
        mult /= 12
    elif re.search(r'\bweek|\bsemaine', s):
        mult *= 4.33
    elif re.search(r'\bhrs?\b|/\s*h\b|\bhour|\bheure|\bhoraire\b', s) or hi * mult < 60:   # 'horaires flexibles' is not hourly   # bare small numbers are hourly ("$7")
        if part:
            return None                                                    # part-time: hours per month unknown
        mult *= HOURS
    return round(lo * mult), round(hi * mult)

def apply_fr(s):
    """French wording for the English apply lines the importers write."""
    for en, fr in (('Apply on ', 'Postuler sur '), ('Apply via the ', 'Postuler avec le lien '), (' link (', ' ('),
                   ('(offer ', '(offre '), ('employer site', 'site de l’employeur'),
                   ('(send CV and cover letter)', '(envoyer CV et lettre de motivation)'),
                   ('(send CV with intro, availability and salary expectations)', '(envoyer CV avec présentation, disponibilités et prétentions salariales)')):
        s = s.replace(en, fr)
    return s

# ---------- contacts ----------


PHONE = re.compile(r'(?:\+1[ -]?)?\(?721\)?[ -]?\d{3}[ -]?\d{4}|\b5\d{2}-\d{4}\b'
                   r'|(?:\+590|00590|\b0)[ .-]?(?:590|690|691)(?:[ .-]?\d{2}){3}\b')
EMAIL = re.compile(r"(?<![\w.+'-])[\w.+'-]+@[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}\b", re.I)
SITE = re.compile(r'(?<![@/\w.:])(?:https?://)?((?:[a-z0-9-]+\.)+(?:com|sx|org|net|nl|io|gov|fr|cw|mf|info|biz|travel|shop|page|guide|app|co|us|me|dev|online|site|store|eu|ai)'
                  r'(?![\w@-]|\.\w)(?:/[\w./%#?=&+~-]*)?)', re.I)


def phone_digits(raw):
    d = re.sub(r'\D', '', raw)
    if d.startswith('00590'):
        d = d[2:]
    if len(d) == 10 and d[0] == '0' and d[1:4] in ('590', '690', '691'):
        return '590' + d[1:]                       # French-side national format 0590 / 0690
    if d.startswith('590') and len(d) == 12:
        return d
    d = '1721' + d if len(d) == 7 else '1' + d if len(d) == 10 else d
    return d if len(d) == 11 else ''


def contacts(text):
    """Contact buttons found in free text: [{kind, href, text}]. Hrefs use fixed schemes only."""
    out = []
    for m in EMAIL.finditer(text):
        out.append({'kind': 'email', 'href': 'mailto:' + m.group(0), 'text': m.group(0)})
    for m in PHONE.finditer(SITE.sub(lambda m: ' ' * len(m[0]), text)):
        d = phone_digits(m.group(0))
        if not d:
            continue
        before = re.split(r'[·,/;]| or ', text[max(0, m.start() - 40):m.start()])[-1]
        if re.search(r'\bwhatsapp\b', before, re.I):
            out.append({'kind': 'whatsapp', 'href': f'https://wa.me/{d}', 'text': m.group(0).strip()})
        elif re.search(r'\b(text|sms)\b', before, re.I):
            out.append({'kind': 'sms', 'href': f'sms:+{d}', 'text': m.group(0).strip()})
        else:
            out.append({'kind': 'call', 'href': f'tel:+{d}', 'text': m.group(0).strip()})
    for m in SITE.finditer(EMAIL.sub(' ', text)):
        out.append({'kind': 'website', 'href': 'https://' + m.group(1), 'text': m.group(1)})
    seen = set()
    return [c for c in out if not (c['href'].lower() in seen or seen.add(c['href'].lower()))]


def leftover(text, found):
    """Apply text minus the contacts already shown as buttons (e.g. 'walk in at the marina')."""
    for c in found:
        text = text.replace(c['text'], '')
    text = re.sub(r'https?://', '', text, flags=re.I)
    text = re.sub(r'\b(WhatsApp|text|sms|call|email|employer site|website)\b\s*(?=$|[(·,/;])', '', text, flags=re.I)
    text = re.sub(r'\s+(?:on|at|via)\s*(?=\(|;|$)', ' ', text)   # 'link on <site> (ref X)' once <site> is a button
    text = re.sub(r'\s*;\s*$', '', re.sub(r'\s{2,}', ' ', text))
    text = re.sub(r'\(\s*\)', '', text)
    parts = [re.sub(r'^(?:or|and|ou|et)\s+', '', p.strip(' ,/-'), flags=re.I) for p in re.split(r'\s*[·/]\s*', text)]
    out = '; '.join(p for p in parts if len(p) > 2)
    return out[:1].upper() + out[1:]   # 'email X or visit Y' leaves 'Visit Y', not 'or visit Y'

# ---------- jobs ----------


NEEDS = [
    (r"driver'?s? licen[sc]e|needs licen[sc]e|driving experience|permis", 'licence'),
    (r'police record|casier', 'police_record'),
    (r'passport|dutch id|citizen|nationality', 'id'),
    (r'degree|bachelor|diploma|\bacca\b|nursing|\bcert|pharmacist|licensed|dipl[oô]me', 'diploma'),
    (r'(?<!\d)\d+\s*(?:\+\s*)?(?:yrs?|years|ans)\b(?!\s*old)|exp required|\bsenior\b|experience required', 'experience'),
    (r'training given|paid training|trainee|formation', 'training_given'),
    (r'no experience|entry.level|d[ée]butant|school leaver|trainee', 'no_experience'),
]


def job_status(r):
    """open, old or closed (from the status words and the post's age)."""
    s, f = r['status'].lower(), r['flags'].lower()
    if 'closed' in s:
        return 'closed'
    if r.get('closes') and date.fromisoformat(r['closes']) < date.today():
        return 'closed'
    if 'whatsapp' in r.get('source', '').lower():
        seen = latest_day(r.get('seen') or r['posted'])
        if not seen or (date.today() - seen).days > GROUP_DAYS:
            return 'closed'
    age = re.search(r'(\d+)\s*days?\s*(?:old|ago)', f + ' ' + r['posted'].lower())
    end = latest_day(r['posted'])
    if (age and int(age.group(1)) >= STALE_DAYS) or (end and (date.today() - end).days >= STALE_DAYS):
        seen = latest_day(r.get('seen') or '')
        # B3: a post 60+ days old stays listed (as older) only if we saw it live within the last 60 days
        return 'old' if seen and (date.today() - seen).days <= STALE_DAYS else 'closed'
    return 'open'


def fresh(j):
    """Confirmed live within FRESH_DAYS: seen on its source, or posted with an exact recent date."""
    days = [latest_day(j.get('seen') or '')] + ([latest_day(j['posted'])] if re.match(r'\d{4}-\d{2}-\d{2}$', j['posted'] or '') else [])
    return any(d and (date.today() - d).days <= FRESH_DAYS for d in days)


def latest_day(posted):
    """The last day a 'YYYY', 'YYYY-MM' or 'YYYY-MM-DD' date can mean, or None."""
    m = re.match(r'(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?$', posted or '')
    if not m:
        return None
    y, mo, d = int(m.group(1)), int(m.group(2) or 12), m.group(3)
    if d:
        return date(y, mo, int(d))
    nxt = date(y + (mo == 12), mo % 12 + 1, 1)
    return date.fromordinal(nxt.toordinal() - 1)


def job_hours(r):
    t = (r['hours'] + ' ' + r['flags'] + ' ' + r['title']).lower()
    if 'part' in t or 'temps partiel' in t:
        return 'part'
    if re.search(r'shift|night|rotating', t):
        return 'shift'
    if 'full' in t or 'temps plein' in t:
        return 'full'
    return ''


def job_needs(r):
    t = (r['title'] + ' ' + r['flags']).lower()
    return [k for p, k in NEEDS if re.search(p, t)]


def job_id(title, employer):
    """8 hex characters, the same as v1's 'j-xxxxxxxx' ids, so old shared links still resolve."""
    return hashlib.sha1((title + '|' + employer).encode()).hexdigest()[:8]

# ---------- merging the sources ----------


def load_all():
    D = Districts()
    cats = categories()
    cat_ids = {c['id'] for c in cats}
    curated = load_tsv(DATA / 'businesses.tsv', BIZ_COLS)
    jobs_raw = load_tsv(DATA / 'jobs.tsv', JOB_COLS)
    imports = []
    for name in ('sirene', 'osm'):
        p = DATA / 'import' / f'{name}.tsv'
        if p.exists():
            imports += load_tsv(p, IMPORT_COLS)
    overrides = load_tsv(DATA / 'overrides.tsv', OVERRIDE_COLS)
    for rows, name in ((curated, 'businesses.tsv'), (jobs_raw, 'jobs.tsv'), (imports, 'import'), (overrides, 'overrides.tsv')):
        check_text(rows, name)

    biz = {}
    for r in curated:
        if r['side'] not in SIDE_SLUG or r['cat'] not in cat_ids or not r['name'].strip() or not r['source'].strip():
            raise ValueError(f'businesses.tsv {r["id"]}: bad side, category, name or source')
        if r['id'] in biz:
            raise ValueError(f'businesses.tsv: duplicate id {r["id"]}')
        biz[r['id']] = {**r, 'trust': 'checked', 'employs': 1, 'kind': ''}
    for r in imports:
        if r['side'] not in SIDE_SLUG or r['cat'] not in cat_ids:
            raise ValueError(f'import {r["id"]}: bad side or category')

    # 1. a checked business absorbs the import with the same name on its side (coordinates, map contacts)
    by_key = defaultdict(list)
    for r in imports:
        by_key[(r['side'], name_key(r['name']))].append(r)
    used = set()
    for b in biz.values():
        cands = [r for r in by_key.get((b['side'], name_key(b['name'])), []) if r['id'] not in used]
        if not cands or len(name_key(b['name'])) < 4:
            continue
        # only the branch in the same district; with no district known, only an unambiguous single match
        same = [r for r in cands if r['district'] == b['district']] if b['district'] else (cands if len(cands) == 1 else [])
        if not same:
            continue
        r = same[0]
        used.add(r['id'])
        if not b['lat'] and r['lat']:
            b['lat'], b['lon'] = r['lat'], r['lon']
        b['district'] = b['district'] or r['district']
        if r['contacts'] and not contacts(b['contacts']):
            b['contacts'] = r['contacts']
    # 2. the same French business in the register and on the map becomes one listing
    osm_fr = defaultdict(list)
    for r in imports:
        if r['id'].startswith('osm-') and r['side'] == 'fr' and r['id'] not in used:
            osm_fr[name_key(r['name'])].append(r)
    merged = []
    for r in imports:
        if r['id'] in used:
            continue
        if r['id'].startswith('fr-'):
            for o in osm_fr.get(name_key(r['name']), []):
                if o['id'] in used or len(name_key(r['name'])) < 4:
                    continue
                near = not (r['lat'] and o['lat']) or km(float(r['lat']), float(r['lon']), float(o['lat']), float(o['lon'])) < 0.5
                if near:
                    used.add(o['id'])
                    r = {**r, 'lat': r['lat'] or o['lat'], 'lon': r['lon'] or o['lon'], 'contacts': o['contacts'],
                         'district': r['district'] or o['district']}
                    break
        elif r['id'] in used:
            continue
        merged.append(r)
    for r in merged:
        if r['id'] in used:
            continue
        biz[r['id']] = {**r, 'ask': '', 'checked_on': '', 'flags': '', 'trust': 'listed',
                        'employs': {'1': 1, '0': 0}.get(r['employs'])}

    # 3. one listing per business and district: the register can hold several establishments of one
    #    company in a district, and a map entry can sit too far from the register's point to merge above
    best = {}
    for b in list(biz.values()):
        if b['trust'] != 'listed':
            continue
        key = (b['side'], name_key(b['name']), b['district'])
        if len(key[1]) < 3:
            continue
        keep = best.get(key)
        if keep is None:
            best[key] = b
            continue
        rank = lambda x: (bool(contacts(x['contacts'])), x['id'].startswith('fr-'), bool(x['lat']), x['employs'] == 1)
        win, lose = (b, keep) if rank(b) > rank(keep) else (keep, b)
        win['contacts'] = win['contacts'] or lose['contacts']
        if not win['lat'] and lose['lat']:
            win['lat'], win['lon'] = lose['lat'], lose['lon']
        win['employs'] = 1 if 1 in (win['employs'], lose['employs']) else win['employs']
        best[key] = win
        del biz[lose['id']]

    # 4. hand fixes and removals always win
    for o in overrides:
        b = biz.get(o['id'])
        if not b:
            raise ValueError(f'overrides.tsv: unknown id {o["id"]}')
        if o['field'] == 'hide':
            del biz[o['id']]
        elif o['field'] in ('name', 'cat', 'district', 'address', 'lat', 'lon', 'contacts', 'ask', 'trust'):
            if (o['field'] == 'cat' and o['value'] not in cat_ids) or (o['field'] == 'trust' and o['value'] not in ('checked', 'listed')):
                raise ValueError(f'overrides.tsv {o["id"]}: bad {o["field"]} {o["value"]}')
            b[o['field']] = o['value']
        else:
            raise ValueError(f'overrides.tsv: unknown field {o["field"]}')

    for b in biz.values():
        if b['district'] and b['district'] not in D.by_id:
            raise ValueError(f'{b["id"]}: unknown district {b["district"]}')
        if b['district'] and D.by_id[b['district']]['side'] != b['side']:
            raise ValueError(f'{b["id"]}: district {b["district"]} is on the other side')
        if b['lat'] and not (17.85 < float(b['lat']) < 18.2 and -63.2 < float(b['lon']) < -62.9):
            raise ValueError(f'{b["id"]}: coordinates outside the island')
        b['links'] = contacts(b['contacts'])
        b['jobs'] = []
        b['ask_list'] = [a for a in b['ask'].split(' · ') if a]
        # a page for every checked business and every business people can contact
        b['page'] = b['trust'] == 'checked' or bool(b['links'])
        b['agency'] = bool(AGENCY.search(b['name']))

    jobs, ids = [], set()
    for r in jobs_raw:
        b = biz.get(r['biz'])
        if not b:
            raise ValueError(f'jobs.tsv: unknown business {r["biz"]}')
        if r['cat'] not in cat_ids or not r['title'].strip() or not r['source'].strip():
            raise ValueError(f'jobs.tsv {r["title"]}: bad category, title or source')
        for col in ('seen', 'closes'):
            if r[col] and not re.match(r'\d{4}-\d{2}-\d{2}$', r[col]):
                raise ValueError(f'jobs.tsv {r["title"]}: {col} must be YYYY-MM-DD')
        url = re.match(r'https?://[^/\s]+(/\S*)?', r['source'])
        if url and 'closed' not in r['status'].lower() and len((url.group(1) or '/').strip('/')) < 2:
            raise ValueError(f'jobs.tsv {r["title"]}: source must link to the posting itself, not a home page')
        jid = job_id(r['title'], b['name'])
        if jid in ids:
            raise ValueError(f'jobs.tsv: duplicate job {r["title"]} at {b["name"]}')
        ids.add(jid)
        pay = pay_month(r['pay_raw'], b['side'], job_hours(r) == 'part') if r['pay_raw'] else None
        found = contacts(r['apply'])
        j = {**r, 'id': jid, 'side': b['side'], 'district': D.match(r['area'], b['side']) or b['district'],
             'lo': pay[0] if pay else None, 'hi': pay[1] if pay else None, 'state': job_status(r),
             'hours_id': job_hours(r), 'needs': job_needs(r), 'links': found or b['links'],
             'apply_text': leftover(r['apply'], found), 'biz_name': b['name']}
        b['jobs'].append(j)
        jobs.append(j)
    return D, cats, biz, jobs

# ---------- strings ----------


STR = {}


def load_strings():
    for r in load_tsv(DATA / 'strings.tsv', ['key', 'en', 'fr']):
        STR[r['key']] = {'en': r['en'], 'fr': r['fr']}


def t(lang, key, **kw):
    s = STR[key][lang]
    return re.sub(r'\{(\w+)\}', lambda m: str(kw[m.group(1)]), s)


def count(lang, kind, n):
    return t(lang, f'{kind}_{"one" if n == 1 else "many"}', n=f'{n:,}'.replace(',', '\u202f' if lang == 'fr' else ','))


MONTHS = {'en': 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(),
          'fr': 'janv. févr. mars avr. mai juin juil. août sept. oct. nov. déc.'.split()}


def fmt_date(lang, s):
    m = re.match(r'(\d{4})-(\d{2})(?:-(\d{2}))?$', s or '')
    if not m:
        return e(s or '')
    y, mo, d = m.group(1), MONTHS[lang][int(m.group(2)) - 1], m.group(3)
    return f'{int(d)} {mo} {y}' if d else f'{mo} {y}'


SYMBOL = {'USD': 'US$', 'EUR': '€'}


def money(lang, lo, cur, hi=None):
    """'€3,333–3,750' in English, '3 333–3 750 €' in French: the symbol once per range."""
    num = lambda x: (f'{x:,.2f}'.rstrip('0').rstrip('.') if x != int(x) else f'{int(x):,}').replace(',', '\u202f' if lang == 'fr' else ',')
    s = num(lo) + ('–' + num(hi) if hi is not None and hi != lo else '')
    if lang == 'fr':
        s = s.replace('.', ',')
    return f'{s}\u00a0{SYMBOL[cur]}' if lang == 'fr' else f'{SYMBOL[cur]}{s}'


FT_PAY = re.compile(r'(Horaire|Mensuel|Annuel) de ([\d.]+) Euros(?: à ([\d.]+) Euros)?(?: sur [\d.]+ mois)?\s*(.*)$', re.I)


def pay_words(lang, raw):
    """The ad's own pay words, tidied (B5): France Travail's 'Horaire de 13.0 Euros à 14.0 Euros' reads '€13–14 per hour'."""
    m = FT_PAY.match(raw or '')
    if m:
        lo, hi = float(m.group(2)), float(m.group(3) or m.group(2))
        key = {'horaire': 'per_hour', 'mensuel': 'monthly', 'annuel': 'per_year'}[m.group(1).lower()]
        rest = m.group(4).strip(' -–,;')
        return t(lang, key, pay=money(lang, lo, 'EUR', hi)) + (f' ({rest})' if rest else '')
    return re.sub(r'(\d)\.0\b', r'\1', raw or '')


def salary(lang, j):
    cur = CURRENCY[j['side']]
    if j['lo'] is None:
        return pay_words(lang, j['pay_raw']) or t(lang, 'pay_unknown')   # no monthly figure: show the ad's own words
    return t(lang, 'monthly', pay=money(lang, j['lo'], cur, j['hi']))


def shown(lang, name):
    """An employer's name as shown: NESC's placeholder employer reads naturally in each language (B2)."""
    return t(lang, 'nesc_employer') if name == NESC_NAME else name


def unverified(j):
    """A7: an employer the source did not name (WhatsApp group posts are stored as '... (unnamed)')."""
    return '(unnamed)' in j['biz_name']


GLOSSARY = [(r'\bCDI\b', 'permanent contract'), (r'\bCDD\b', 'fixed-term contract'), (r'Intérim', 'temp work'),
            (r'expérience (\d+) An\(s\)', r'\1 year(s) of experience'), (r'expérience (\d+) Mois', r'\1 month(s) of experience'),
            (r'(\d+) Mois', r'\1 months'), (r'(\d+) Jour\(s\)', r'\1 day(s)'), (r'permis ([A-Z])\b', r'driving licence \1'),
            (r'langues?\s*:', 'languages:'), (r'Anglais', 'English'), (r'Français', 'French'), (r'Espagnol', 'Spanish'),
            (r'\(Courant\)', '(fluent)'), (r'\(Bon niveau\)', '(good)'), (r'débutant accepté', 'beginners welcome')]


def en_terms(text):
    """B8: the common French contract terms in English, for English pages."""
    for a, b in GLOSSARY:
        text = re.sub(a, b, text)
    return text

# ---------- page shell ----------


class Page:
    def __init__(self, lang, path, side='nl', view='home'):
        self.lang, self.path, self.side, self.view = lang, path, side, view
        self.scene = 'home' if view == 'home' else ''
        self.up = '../' * path.count('/')   # path like 'en/sint-maarten/it/' -> '../../../'

    def link(self, path):
        return self.up + path


def twin(path, lang):
    """The same page in the other language (paths start with the language)."""
    return lang + path[2:] if re.match(r'(en|fr)/', path) else path


def shell(pg, title, main, other_side_path, desc='', extra_head='', noindex=False, full_title=''):
    L, up = pg.lang, pg.up
    error = pg.view == 'error'
    langs = ''.join(
        f'<a href="{e(pg.link(twin(pg.path, x) if not error else f"{x}/{SIDE_SLUG[pg.side]}/"))}"'
        + (' aria-current="page"' if x == L and not error else f' lang="{x}" hreflang="{x}"')
        + f' aria-label="{x.upper()}, {"English" if x == "en" else "Français"}">{x.upper()}</a>' for x in LANGS)
    if noindex:
        NOINDEX.add(pg.path)
    here = pg.view in ('home', 'list', 'places')
    sides = ''.join(
        f'<a href="{e(pg.link((pg.path if here else f"{L}/{SIDE_SLUG[s]}/") if s == pg.side else other_side_path))}"'
        + (' aria-current="true"' if s == pg.side and pg.view not in ('saved', 'guide', 'error') else '')
        + f'>{SIDE_NAME[s]}<small>{e(t(L, s))}</small></a>' for s in SIDE_SLUG)
    alternates = '\n'.join(f'<link rel="alternate" hreflang="{x}" href="{e(SITE_URL + twin(pg.path, x))}">' for x in LANGS) \
        + f'\n<link rel="alternate" hreflang="x-default" href="{e(SITE_URL + twin(pg.path, "en"))}">'
    icon = f'<link rel="icon" href="{up}icons/shore.svg" type="image/svg+xml">\n' if (WEB / 'icons/shore.svg').exists() else ''
    return f'''<!DOCTYPE html>
<html lang="{L}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="{CSP}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" media="(prefers-color-scheme: light)" content="#fbefd6">
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#1c140d">
<title>{e(full_title or title + (' – SXM Jobs' if L == 'en' else ' · Emplois SXM'))}</title>
<meta name="description" content="{e(desc or title)}">
{'<meta name="robots" content="noindex,follow">' if noindex or error else ''}
{'' if error else f'<link rel="canonical" href="{e(SITE_URL + pg.path)}">'}
{'' if error else alternates}
{icon}{social(pg, title, desc or title)}
<link rel="manifest" href="{up}manifest.webmanifest">
<link rel="stylesheet" href="{up}style.css">
{extra_head}<script defer src="{up}data/strings-{L}.js"></script>
<script defer src="{up}data/routes.js"></script>
<script defer src="{up}travel.js"></script>
<script defer src="{up}app.js"></script>
</head>
<body data-side="{pg.side}" data-view="{pg.view}">
<a class="skip" href="#main">{e(t(L, 'skip'))}</a>
<header>
  <div class="wrap row mast">
    <a class="brand" href="{up}{L}/{SIDE_SLUG[pg.side]}/">SXM Jobs</a>
    <a href="{up}{L}/saved/">{e(t(L, 'saved'))} <span id="saved-n" data-js>0</span></a>
    <nav class="lang" aria-label="{e(t(L, 'language'))}">{langs}</nav>
  </div>
  <nav class="sides" aria-label="{e(t(L, 'side'))}">
    <div class="wrap">{sides}</div>
  </nav>
</header>
<main id="main" tabindex="-1">
{main}
</main>
<footer>
  <div class="wrap foot">
    <section class="list-job" aria-labelledby="list-job">
      <h2 id="list-job">{e(t(L, 'list_job'))}</h2>
      <a href="{INSTAGRAM}" rel="noreferrer"><img src="{up}icons/instagram.svg" width="24" height="24" alt="">{e(t(L, 'dm_instagram'))}</a>
      <a href="mailto:{CONTACT_EMAIL}">{e(t(L, 'employers_email', email=CONTACT_EMAIL))}</a>
    </section>
    <p class="scam"><strong>{e(t(L, 'never_pay'))}</strong></p>
    <nav aria-label="{e(t(L, 'site_links'))}">
      <ul class="foot-links">
        <li><a href="{up}{L}/guide/">{e(t(L, 'apply'))}</a></li>
        <li><a href="{up}{L}/about/">{e(t(L, 'about'))}</a></li>
        <li><a href="{up}{L}/privacy/">{e(t(L, 'privacy_page'))}</a></li>
        <li><a href="{up}{L}/terms/">{e(t(L, 'terms'))}</a></li>
        <li><a href="{INSTAGRAM}" rel="noreferrer">{e(t(L, 'fix'))}</a></li>
      </ul>
    </nav>
    <div class="foot-base">
      <p class="privacy">{e(t(L, 'privacy_note'))}</p>
      <p class="credits"><small>{e(CREDITS[L])}</small></p>
      <p class="made"><small>{e(t(L, 'made'))}</small><small>SXM · TNCM · 18°02′28″N 63°06′32″W</small></p>
    </div>
  </div>
</footer>
</body>
</html>
'''


INSTAGRAM = 'https://www.instagram.com/mv.lls/'
OG_LOCALE = {'en': 'en_US', 'fr': 'fr_FR'}


def social(pg, title, desc):
    """Open Graph and Twitter card tags. The image is the most specific one that exists in web/og/."""
    names = [f'{pg.lang}-{SIDE_SLUG[pg.side]}-{pg.scene or "home"}.png', f'{pg.lang}-{SIDE_SLUG[pg.side]}-home.png']   # tools/og_images.cjs
    img = next((n for n in names if (WEB / 'og' / n).exists()), '')
    tags = [('og:site_name', 'SXM Jobs'), ('og:type', 'website'), ('og:title', title), ('og:description', desc),
            ('og:url', SITE_URL + pg.path), ('og:locale', OG_LOCALE[pg.lang])]
    if img:
        tags += [('og:image', SITE_URL + 'og/' + img), ('og:image:width', '1200'), ('og:image:height', '630'),
                 ('og:image:alt', t(pg.lang, 'og_alt'))]
    out = '\n'.join(f'<meta property="{k}" content="{e(v)}">' for k, v in tags)
    return out + f'\n<meta name="twitter:card" content="{"summary_large_image" if img else "summary"}">'


def state_line(L, j):
    """A job's status in words: 'Hiring now, posted 3 Dec 2026'."""
    if j['state'] == 'closed':
        return t(L, 'closed')
    head = t(L, ('hiring' if fresh(j) else 'open_posting') if j['state'] == 'open' else 'old')
    if j.get('closes'):
        # Absolute date: pages are rebuilt weekly, so 'closes tomorrow' would go stale. app.js words it from data-closes.
        if (date.fromisoformat(j['closes']) - date.today()).days <= 7:
            return t(L, 'apply_by', date=fmt_date(L, j['closes']))
        return head + ', ' + t(L, 'closes_on', date=fmt_date(L, j['closes']))
    if not j['posted'] or re.match(r'\d{4}$', j['posted']):   # B3: a bare year says nothing useful
        return head
    exact = re.match(r'\d{4}-\d{2}-\d{2}$', j['posted'])   # 'posted 3 Dec 2026' but 'posted in Dec 2026'
    return head + ', ' + t(L, 'posted_on' if exact else 'posted_in', date=fmt_date(L, j['posted']))


def biz_state(L, b):
    if b['trust'] != 'checked':
        return t(L, 'listed')
    return t(L, 'checked_on', date=fmt_date(L, b['checked_on'])) if b['checked_on'] else t(L, 'checked')


def facts(items):
    items = [x for x in items if x]
    return f'<ul class="facts">{"".join(f"<li>{e(x)}</li>" for x in items)}</ul>' if items else ''


def where(*parts):
    """Employer and place, joined by a comma (each in a span so the design can set them apart)."""
    return ', '.join(f'<span>{p}</span>' for p in parts if p)


CREDITS = {
    'en': 'Business data: INSEE Sirene (Licence Ouverte) and © OpenStreetMap contributors (ODbL). Listings marked "Listed" have not been checked by me yet.',
    'fr': 'Données : INSEE Sirene (Licence Ouverte) et © contributeurs OpenStreetMap (ODbL). Les fiches « Répertorié » n’ont pas encore été vérifiées.',
}

# ---------- page bodies ----------


def search_box(L):
    return (f'<div class="search" role="search" data-js><input type="search" aria-label="{e(t(L, "search_label"))}" '
            f'placeholder="{e(t(L, "placeholder"))}" autocomplete="off">'
            f'<button class="primary" disabled>{e(t(L, "search"))}</button></div>')


def options(pairs, selected=''):
    return ''.join(f'<option value="{e(v)}"{" selected" if v == selected else ""}>{e(n)}</option>' for v, n in pairs)


def origin_picker(L, D, detail=False):
    origin = ''.join(
        f'<optgroup label="{SIDE_NAME[s]}">' + options(sorted(((r['id'], r['name']) for r in D.rows if r['side'] == s), key=lambda x: x[1])) + '</optgroup>'
        for s in SIDE_SLUG)
    return f'''<div class="wide start-area" data-js>
          <label>{e(t(L, 'start_area' if detail else 'origin'))}
            <select id="origin" aria-describedby="privacy"><option value="">{e(t(L, 'no_origin'))}</option>{origin}</select>
          </label>
          <small id="privacy">{e(t(L, 'privacy'))}</small>
        </div>'''


def filters(L, side, cats, D, cat, places):
    cat_opts = options([(c['id'], c[L]) for c in cats] + [('', t(L, 'all_categories'))], cat)
    dist_opts = options([('', t(L, 'anywhere'))] + sorted(((r['id'], r['name']) for r in D.rows if r['side'] == side), key=lambda x: x[1]))
    pay = '' if places else (
        f'<label>{e(t(L, "minimum", currency=CURRENCY[side]))}<input type="number" min="0" inputmode="numeric" id="pay"></label>'
        f'<label class="check"><input type="checkbox" id="published">{e(t(L, "published"))}</label>'
        f'<label class="check"><input type="checkbox" id="recent">{e(t(L, "recent"))}</label>'
        f'<label class="check"><input type="checkbox" id="entry">{e(t(L, "entry"))}</label>')
    if places:   # Codex owns the string, styling and filtering (app.js)
        pay = f'<label class="check"><input type="checkbox" id="has-contact">{e(t(L, "has_contact") if "has_contact" in STR else "Has contact details")}</label>'
    return f'''<details class="filters section" data-js>
      <summary>{e(t(L, 'filters'))}</summary>
      <div class="fields">
        <label>{e(t(L, 'category'))}<select id="category">{cat_opts}</select></label>
        <label>{e(t(L, 'district'))}<select id="district">{dist_opts}</select></label>
        {pay}
        {origin_picker(L, D)}
        <label>{e(t(L, 'distance'))}
          <select id="distance">{options([('', t(L, 'any_distance'))] + [(str(n), t(L, 'within', n=n)) for n in (3, 5, 10)])}</select>
        </label>
        <label>{e(t(L, 'buses'))}
          <select id="buses">{options([('', t(L, 'any_buses')), ('1', t(L, 'one_bus')), ('2', t(L, 'two_buses'))])}</select>
        </label>
        <small class="wide">{e(t(L, 'travel_hint'))}</small>
        <label class="check wide"><input type="checkbox" id="unknown">{e(t(L, 'unknown'))}</label>
        <div class="wide row"><button disabled>{e(t(L, 'clear'))}</button><button class="primary" disabled>{e(t(L, 'show'))}</button></div>
      </div>
    </details>'''


def job_badge(L, j):
    """The status pill: hiring (lagoon), final call within 7 days (coral), open, older or closed (quiet)."""
    state = j['state'] if j['state'] != 'open' else ('hiring' if fresh(j) else 'open')
    urgent = state in ('hiring', 'open') and j['closes'] and (date.fromisoformat(j['closes']) - date.today()).days <= 7
    if urgent:
        state = 'urgent'
    label = t(L, 'final_call' if urgent else {'hiring': 'hiring', 'open': 'open_posting', 'old': 'old', 'closed': 'closed'}[state])
    if j['closes'] and state != 'closed':
        label += (' · ' if urgent else ', ') + t(L, 'apply_by' if urgent else 'closes_on', date=fmt_date(L, j['closes']))
    closes = f' data-closes="{j["closes"]}"' if j['closes'] and state != 'closed' else ''
    return f'<p class="state badge" data-state="{state}"{closes}>{e(label)}</p>'


def job_row(pg, j, D, show_side=False):
    L = pg.lang
    area = D.by_id[j['district']]['name'] if j['district'] else ''
    need = next((n for n in j['needs'] if n in STR), '')
    value = j['posted'] if len(j['posted']) >= 7 else ''
    stub = f'<small>{e(t(L, "posted_date"))}</small><time datetime="{value}">{fmt_date(L, value)}</time>' if value else f'<small>{e(t(L, "posted_date"))}</small><span>—</span>'   # no date given by the source
    pay_class = 'pay' if j['lo'] is not None or j['pay_raw'] else 'pay unknown'
    return f'''      <article class="entry job">
        <div class="stub">{stub}</div>
        <h3><a href="{e(pg.link(f'{L}/job/{j["id"]}/'))}">{e(j['title'])}</a></h3>
        <p class="where">{where(e(shown(L, j['biz_name'])), e(area))}</p>
        <p class="{pay_class}">{e(salary(L, j))}</p>
        {facts((t(L, 'unverified_job') if unverified(j) else '', t(L, j['hours_id']) if j['hours_id'] else '', t(L, need) if need else ''))}
        <div class="actions">{job_badge(L, j)}<button data-save="{j['id']}" aria-pressed="false" aria-label="{e(t(L, 'save'))}: {e(j['title'])}" data-js disabled>{e(t(L, 'save'))}</button></div>
      </article>'''


def arrivals(pg, cats, js, bs):
    """C3: the arrivals board. Categories with open vacancies first, busiest first; the rest fold into 'Ask in person'."""
    L = pg.lang
    ranked = []
    for c in cats:
        n = sum(j['state'] == 'open' and j['cat'] == c['id'] for j in js)
        places = sum(b['cat'] == c['id'] for b in bs)
        if n or places:
            ranked.append((n, places, c))
    board, quiet = [], []
    for n, places, c in sorted(ranked, key=lambda r: (-r[0], r[2][L].casefold())):
        path = pg.link(f'{L}/{SIDE_SLUG[pg.side]}/{c["id"]}/')
        if n:
            board.append(f'''      <a href="{e(path)}">
        <img src="{pg.up}icons/{c['icon']}.svg" alt="" width="25" height="25">
        <span>{e(c[L])}<small>{e(c[L + '_roles'])}</small></span>
        <b><span class="flap">{n:02}</span> {e(t(L, 'hiring'))}</b>
      </a>''')
        else:
            quiet.append(f'<a href="{e(path)}places/">{e(c[L])} <small>{e(count(L, "place", places))}</small></a>')
    panel = f'<div class="board">{"".join(board)}</div>' if board else ''
    ask = f'<details class="quiet"><summary>{e(t(L, "ask_direct"))} ({len(quiet)})</summary>{"".join(quiet)}</details>' if quiet else ''
    return f'<div class="categories">{panel}{ask}</div>'


def biz_row(pg, b, D, cat_name):
    L = pg.lang
    area = D.by_id[b['district']]['name'] if b['district'] else ''
    open_jobs = [j for j in b['jobs'] if j['state'] != 'closed']
    title = (f'<a href="{e(pg.link(f"{L}/business/{b["id"]}/"))}">{e(b["name"])}</a>' if b['page'] else e(b['name']))
    ask = f'\n        <p>{e(t(L, "ask", roles=", ".join(b["ask_list"])))}</p>' if b['ask_list'] else ''
    return f'''      <article class="entry place" id="biz-{e(b['id'])}">
        <h3>{title}</h3>
        {f'<p class="where">{where(e(area), e(cat_name))}</p>' if area or cat_name else ''}{ask}
        {facts((t(L, 'agency') if b['agency'] else '', count(L, 'job', len(open_jobs)) if open_jobs else t(L, 'no_jobs'), t(L, 'contact' if b['links'] else 'no_contact')))}
        <p class="state">{e(biz_state(L, b))}</p>
      </article>'''


def pager(pg, n, total, base):
    if total < 2:
        return ''
    links = []
    if n > 1:
        links.append(f'<a href="{e(pg.link(base + ("" if n == 2 else f"{n - 1}/")))}">{e(t(pg.lang, "previous"))}</a>')
    links.append(f'<span>{e(t(pg.lang, "page", n=n, total=total))}</span>')
    if n < total:
        links.append(f'<a href="{e(pg.link(base + f"{n + 1}/"))}">{e(t(pg.lang, "next"))}</a>')
    return f'\n    <nav class="row" data-pagination aria-label="{e(t(pg.lang, "page", n=n, total=total))}">{"".join(links)}</nav>'


def detail_contacts(L, links, label_first):
    out = []
    for i, c in enumerate(links):
        label = label_first if i == 0 and label_first else t(L, c['kind'])
        cls = ' class="primary"' if i == 0 else ''
        rel = ' rel="noreferrer"' if c['href'].startswith('https:') else ''
        out.append(f'<div class="row"><a{cls} href="{e(c["href"])}"{rel}>{e(label)}</a>{e(c["text"])}</div>')
    return '\n      '.join(out)


def journey_box(b):
    return (f'<div data-journey data-district="{e(b["district"])}" data-lat="{e(str(b["lat"]))}" data-lon="{e(str(b["lon"]))}"></div>')

# ---------- build ----------


def write(path, text):
    p = OUT / path
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(text, encoding='utf-8')


def js_data(var, key, obj):
    """A same-origin script that assigns JSON. <, >, &, U+2028 and U+2029 are escaped, so data can never end the script."""
    s = json.dumps(obj, ensure_ascii=False, separators=(',', ':'))
    s = s.replace('<', '\\u003c').replace('>', '\\u003e').replace('&', '\\u0026').replace('\u2028', '\\u2028').replace('\u2029', '\\u2029')
    target = f'self.{var}=self.{var}||{{}};self.{var}[{json.dumps(key)}]=' if key else f'self.{var}='
    return target + s + ';\n'


def build():
    load_strings()
    D, cats, biz, jobs = load_all()
    cat_by = {c['id']: c for c in cats}
    today = date.today().isoformat()
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir()
    for f in ('style.css', 'app.js', 'travel.js', 'game404.js', 'panorama.svg'):
        shutil.copy(WEB / f, OUT / f)
    shutil.copytree(WEB / 'fonts', OUT / 'fonts')
    shutil.copytree(WEB / 'icons', OUT / 'icons')
    for d in ('og', 'hero', 'poster'):   # C1: the v3 scene art is retired; the home hero (Phase 4) replaces it
        if (WEB / d).is_dir():
            shutil.copytree(WEB / d, OUT / d)
    (OUT / '.nojekyll').write_text('')

    # data scripts
    for L in LANGS:
        write(f'data/strings-{L}.js', js_data('SXMJ_STRINGS', None, {k: v[L] for k, v in STR.items()}))
    write('data/routes.js', js_data('SXMJ_ROUTES', None, {
        'districts': [[r['id'], r['name'], r['side'], float(r['lat']), float(r['lon'])] for r in D.rows],
        'routes': [[r['id'], r['name'], r['stops'].split(), float(r['fare']) if r['fare'] else None, r['currency'] or None, r['verified'] == '1']
                   for r in load_tsv(DATA / 'routes.tsv')]}))
    num = lambda v: float(v) if v not in ('', None) else None
    for side in SIDE_SLUG:
        bs = [b for b in biz.values() if b['side'] == side]
        js = [j for j in jobs if j['side'] == side]
        # A9: <side>.js carries the jobs and only the businesses they name (loaded for job searches);
        # <side>-places.js is the full index in the same shape, loaded only for a places search.
        index = lambda rows: js_data('SXMJ_DATA', side, {
            'v': 1, 'side': side, 'built': today, 'cur': CURRENCY[side],
            'cats': [[c['id'], c['en'], c['fr']] for c in cats],
            'districts': [[r['id'], r['name'], float(r['lat']), float(r['lon'])] for r in D.rows if r['side'] == side],
            'jobs': {'cols': ['id', 'biz', 'title', 'cat', 'district', 'lo', 'hi', 'hours', 'needs', 'status', 'posted', 'closes', 'pay_raw',
                              'fresh', 'unverified'],
                     'rows': [[j['id'], j['biz'], j['title'], j['cat'], j['district'], j['lo'], j['hi'], j['hours_id'],
                               j['needs'], j['state'], j['posted'], j['closes'],
                               [pay_words('en', j['pay_raw']), pay_words('fr', j['pay_raw'])] if j['lo'] is None and j['pay_raw'] else '',
                               int(fresh(j)), int(unverified(j))] for j in js]},   # the ad's pay words (EN, FR) only where no monthly figure
            'biz': {'cols': ['id', 'name', 'cat', 'district', 'lat', 'lon', 'trust', 'jobs', 'contact', 'ask', 'employs', 'page', 'checked_on', 'agency'],
                    'rows': [[b['id'], b['name'], b['cat'], b['district'], num(b['lat']), num(b['lon']), b['trust'],
                              sum(1 for j in b['jobs'] if j['state'] != 'closed'), int(bool(b['links'])),
                              ', '.join(b['ask_list']), b['employs'], int(b['page']), b['checked_on'], int(b['agency'])] for b in rows]}})
        hiring = {j['biz'] for j in js}
        write(f'data/{SIDE_SLUG[side]}.js', index([b for b in bs if b['id'] in hiring]))
        write(f'data/{SIDE_SLUG[side]}-places.js', index(bs))
    write('data/legacy.js', js_data('SXMJ_LEGACY', None, {
        **{'j-' + j['id']: f'en/job/{j["id"]}/' for j in jobs if j['side'] == 'nl'},
        'saved': 'en/saved/',
        **{slug_v1: f'en/sint-maarten/{cid}/' for slug_v1, cid in V1_GROUPS.items()}}))

    pages = 0
    for L in LANGS:
        for side in SIDE_SLUG:
            S = SIDE_SLUG[side]
            bs = sorted((b for b in biz.values() if b['side'] == side),
                        key=lambda b: (b['trust'] != 'checked', b['employs'] != 1, not b['links'], b['name'].lower()))
            js = sorted((j for j in jobs if j['side'] == side and j['state'] != 'closed'), key=lambda j: latest_day(j['posted']) or date.min, reverse=True)
            js.sort(key=lambda j: j['state'] == 'old')   # stable: newest first, old posts last
            # home
            pg = Page(L, f'{L}/{S}/', side, 'home')
            n_open = sum(1 for j in js if j['state'] == 'open')
            # The side's name drops to its own accent line, as on the poster.
            headline = e(t(L, 'home', side=SIDE_NAME[side])).replace(SIDE_NAME[side], f'<em>{SIDE_NAME[side]}</em>')
            main = f'''  <div class="hero">
    <div class="wrap">
      <h1>{headline}</h1>
      <p class="kicker">{e(t(L, 'open_now', n=n_open))} / {SIDE_NAME[side]}</p>
      {search_box(L)}
      <nav class="destinations" aria-label="{e(t(L, 'listing_type'))}">
        <a href="jobs/">{e(t(L, 'vacancies'))}</a>
        <a href="jobs/places/">{e(t(L, 'places'))}</a>
      </nav>
    </div>
  </div>
  <div class="wrap">
    <h2 class="section">{e(t(L, 'category'))}</h2>
    {arrivals(pg, cats, js, bs)}
  </div>'''
            other = f'{L}/{SIDE_SLUG["fr" if side == "nl" else "nl"]}/'
            write(pg.path + 'index.html', shell(pg, t(L, 'home', side=SIDE_NAME[side]), main, other,
                  desc=t(L, 'desc_home', jobs=count(L, 'open', n_open), places=count(L, 'place', len(bs)), side=SIDE_NAME[side], date=fmt_date(L, today)),
                  extra_head=site_ld(L)))
            pages += 1
            boards = {}  # Page depth determines the relative links.
            # category lists: vacancies and places, plus all vacancies
            for c in cats + [None]:
                cid = c['id'] if c else 'jobs'
                cname = c[L] if c else t(L, 'all_jobs')
                cj = [j for j in js if not c or j['cat'] == c['id']]
                cb = [b for b in bs if not c or b['cat'] == c['id']]
                kinds = [('list', cj), ('places', cb)]
                for view, items in kinds:
                    base = f'{L}/{S}/{cid}/' + ('places/' if view == 'places' else '')
                    total = max(1, math.ceil(len(items) / PER_PAGE))
                    for n in range(1, total + 1):
                        pg = Page(L, base + ('' if n == 1 else f'{n}/'), side, view)
                        pg.scene = c['id'] if c else ''
                        chunk = items[(n - 1) * PER_PAGE:n * PER_PAGE]
                        if view == 'list':
                            body = '\n'.join(job_row(pg, j, D) for j in chunk) or f'      <p>{e(t(L, "no_vacancies"))}</p>' + (
                                f'\n      <p><a href="{e(pg.link(base + "places/"))}">{e(t(L, "try_places", places=count(L, "place", len(cb))))}</a></p>' if c and cb else '')
                            n_old = sum(1 for j in items if j['state'] == 'old')
                            status = count(L, 'open', len(items) - n_old) + (' · ' + count(L, 'older', n_old) if n_old else '')
                            sort = options([('new', t(L, 'new')), ('pay', t(L, 'pay')), ('nearest', t(L, 'nearest'))])
                        else:
                            body = '\n'.join(biz_row(pg, b, D, '' if c else cat_by[b['cat']][L]) for b in chunk) or f'      <p>{e(t(L, "empty"))}</p>'
                            status = count(L, 'place', len(items))
                            sort = options([('checked', t(L, 'checked_first')), ('name', t(L, 'name')), ('nearest', t(L, 'nearest'))])
                        if pg.up not in boards:
                            boards[pg.up] = arrivals(pg, cats, js, bs)
                        tabs = f'''
    <nav class="tabs" aria-label="{e(t(L, 'listing_type'))}">
      <a href="{e(pg.link(f'{L}/{S}/{cid}/'))}"{' aria-current="page"' if view == 'list' else ''}>{e(t(L, 'vacancies'))}</a>
      <a href="{e(pg.link(f'{L}/{S}/{cid}/places/'))}"{' aria-current="page"' if view == 'places' else ''}>{e(t(L, 'places'))}</a>
    </nav>'''
                        head = cname if c else t(L, 'all_places' if view == 'places' else 'all_jobs')
                        main = f'''  <div class="wrap">
    <a class="back" href="{e(pg.link(f'{L}/{S}/'))}">{e(t(L, 'all_categories'))}</a>
    <h1>{e(head)}</h1>
    <details class="mini"><summary>{e(t(L, 'category'))}</summary>{boards[pg.up]}</details>{tabs}{f'{chr(10)}    <p>{e(t(L, "places_intro"))}</p>' if view == 'places' else ''}
    {search_box(L)}
    {filters(L, side, cats, D, c['id'] if c else '', view == 'places')}
    <div class="row toolbar">
      <div role="status"><h2 id="status"{f' data-open="{len(items) - n_old}" data-older="{n_old}"' if view == 'list' else ''}>{e(status)}</h2></div>
      <select id="sort" aria-label="{e(t(L, 'sort'))}" data-js>{sort}</select>
    </div>
    <div id="results">
{body}
    </div>{pager(pg, n, total, base)}
  </div>'''
                        other_path = f'{L}/{SIDE_SLUG["fr" if side == "nl" else "nl"]}/{cid}/' + ('places/' if view == 'places' else '')
                        title = f'{head} – {SIDE_NAME[side]}' if not c else f'{cname} – {t(L, "places" if view == "places" else "vacancies")} – {SIDE_NAME[side]}'
                        what = cname if c else t(L, 'all_categories').lower()
                        n_old = sum(1 for j in cj if j['state'] == 'old')
                        desc = (t(L, 'desc_places', places=count(L, 'place', len(cb)), what=what, side=SIDE_NAME[side], date=fmt_date(L, today)) if view == 'places'
                                else t(L, 'desc_list', jobs=count(L, 'open', len(cj) - n_old), what=what, side=SIDE_NAME[side], date=fmt_date(L, today)))
                        write(pg.path + 'index.html', shell(pg, title + (f' ({n}/{total})' if total > 1 else ''), main, other_path,
                                                            desc=desc + (f' ({n}/{total})' if total > 1 else '')))
                        pages += 1
        # job details
        for j in jobs:
            b = biz[j['biz']]
            S = SIDE_SLUG[j['side']]
            pg = Page(L, f'{L}/job/{j["id"]}/', j['side'], 'job')
            area = D.by_id[j['district']]['name'] if j['district'] else ''
            flags = j['flags']
            if flags and j['side'] == 'fr' and L == 'en':
                flags = en_terms(flags)
            needs = ''.join(f'<li>{e(t(L, n))}</li>' for n in j['needs']) or (f'<li>{e(flags)}</li>' if flags else '')
            posting = re.match(r'https?://[^/\s]+/\S{2,}', j['source'] or '')
            if needs:
                orig = f'\n      <p class="meta" lang="fr">{e(t(L, "original_fr"))}: {e(j["flags"])}</p>' if flags != j['flags'] else ''
                needs_html = f'''<section>
      <h2>{e(t(L, 'needs'))}</h2>
      <ul>{needs}</ul>{orig}
    </section>'''
            else:
                needs_html = f'<p><a href="{e(posting.group(0))}" rel="noreferrer">{e(t(L, "details_on_posting"))}</a></p>' if posting else ''
            how = e(apply_fr(j['apply_text']) if L == 'fr' else j['apply_text'])
            biz_link = f'<a href="{e(pg.link(f"{L}/business/{b["id"]}/"))}">{e(shown(L, b["name"]))}</a>' if b['page'] else e(shown(L, b['name']))
            warn = f'\n    <p class="warn"><strong>{e(t(L, "unverified_job"))}.</strong> {e(t(L, "safety_note"))}</p>' if unverified(j) else ''
            actions = detail_contacts(L, j['links'], '')
            if posting and not any(c['href'] == posting.group(0) for c in j['links']):
                priority = '' if actions else ' class="primary"'
                actions += f'<a{priority} href="{e(posting.group(0))}" rel="noreferrer">{e(t(L, "source"))}</a>'
            nesc = f'\n      <p>{e(t(L, "nesc_how"))}</p>' if b['name'] == NESC_NAME else ''
            main = f'''  <article class="wrap detail">
    <a class="back" href="{e(pg.link(f'{L}/{S}/{j["cat"]}/'))}">{e(cat_by[j['cat']][L])}</a>
    {job_badge(L, j)}
    <h1>{e(j['title'])}</h1>
    <p class="where">{where(biz_link, e(area))}</p>{warn}
    {facts((t(L, j['hours_id']) if j['hours_id'] else '',))}
    <strong class="pay{'' if j['lo'] is not None or j['pay_raw'] else ' unknown'}">{e(salary(L, j))}</strong>{f'<p class="meta">{e(pay_words(L, j["pay_raw"]))}</p>' if j['pay_raw'] and j['lo'] is not None else ''}
    <section class="gate" id="apply"{' hidden' if j["state"] == 'closed' else ''}>
      <h2>{e(t(L, 'apply'))}</h2>{nesc}
      {f'<p>{how}</p>' if how else ''}
      {actions}
    </section>
    <div class="row" data-js><button data-save="{j['id']}" aria-pressed="false" disabled>{e(t(L, 'save'))}</button><button data-share disabled>{e(t(L, 'share'))}</button></div>
    {needs_html}
    <section>
      <h2>{e(t(L, 'travel'))}</h2>
      <p class="where">{where(e(area), SIDE_NAME[j['side']])}</p>
      {origin_picker(L, D, detail=True)}
      {journey_box({**b, 'district': j['district']})}
    </section>
    <section class="source">{job_source(L, j)}</section>
  </article>'''
            sep = ' – ' if L == 'en' else ' · '
            LASTMOD[pg.path] = max(x for x in (j['seen'], j['posted'] if len(j['posted']) == 10 else '', '2000-01-01') if x)
            write(pg.path + 'index.html', shell(pg, f'{j["title"]}{sep}{shown(L, b["name"])}', main, f'{L}/{SIDE_SLUG["fr" if j["side"] == "nl" else "nl"]}/',
                                                desc=t(L, 'desc_job', title=j['title'], employer=shown(L, b['name']), area=area or SIDE_NAME[j['side']],
                                                       pay=salary(L, j).rstrip('.'), state=state_line(L, j)),
                                                extra_head=job_ld(j, b, area)))
            pages += 1
        # business details
        for b in biz.values():
            if not b['page']:
                continue
            S = SIDE_SLUG[b['side']]
            pg = Page(L, f'{L}/business/{b["id"]}/', b['side'], 'business')
            LASTMOD[pg.path] = max([b['checked_on'] or '2000-01-01'] + [x['seen'] for x in b['jobs'] if x['seen']])
            area = D.by_id[b['district']]['name'] if b['district'] else ''
            open_jobs = [j for j in b['jobs'] if j['state'] != 'closed']
            jobs_html = (f'<h2>{e(t(L, "jobs_here"))}</h2>\n' + '\n'.join(job_row(pg, j, D) for j in open_jobs) if open_jobs else
                         f'<h2>{e(t(L, "no_jobs"))}</h2>\n      <p>{e(t(L, "enquire_text"))}</p>')
            ask = f'<p>{e(t(L, "ask", roles=", ".join(b["ask_list"])))}</p>' if b['ask_list'] else ''
            extra = leftover(b['contacts'], b['links'])
            main = f'''  <article class="wrap detail">
    <a class="back" href="{e(pg.link(f'{L}/{S}/{b["cat"]}/places/'))}">{e(t(L, 'places'))}</a>
    <p class="state">{e(biz_state(L, b))}</p>
    <h1>{e(shown(L, b['name']))}</h1>
    <p class="where">{where(e(cat_by[b['cat']][L]), e(area))}</p>{f'{chr(10)}    <p class="meta">{e(t(L, "agency"))}</p>' if b['agency'] else ''}{f'{chr(10)}    <p class="meta">{e(b["address"])}</p>' if b['address'] and b['address'] != area else ''}
    <section>
      {jobs_html}
      {ask}
      {f'<p>{e(extra)}</p>' if extra else ''}
      {detail_contacts(L, b['links'], t(L, 'enquire') if not open_jobs else '')}
    </section>
    <section>
      <h2>{e(t(L, 'travel'))}</h2>
      <p class="where">{where(e(area), SIDE_NAME[b['side']])}</p>
      {origin_picker(L, D, detail=True)}
      {journey_box(b)}
    </section>
    <section>{source_link(L, b['source'])}</section>
  </article>'''
            write(pg.path + 'index.html', shell(pg, shown(L, b['name']) + (' – ' if L == 'en' else ' · ') + (area or SIDE_NAME[b['side']]), main, f'{L}/{SIDE_SLUG["fr" if b["side"] == "nl" else "nl"]}/',
                                                desc=t(L, 'desc_biz', name=shown(L, b['name']), cat=cat_by[b['cat']][L], area=area or SIDE_NAME[b['side']],
                                                       jobs=count(L, 'job', len(open_jobs)) if open_jobs else t(L, 'no_jobs')),
                                                noindex=not open_jobs and b['trust'] != 'checked'))
            pages += 1
        # saved
        pg = Page(L, f'{L}/saved/', 'nl', 'saved')
        sides = ''.join(f'<a class="primary" href="{pg.up}{L}/{SIDE_SLUG[s]}/jobs/">{SIDE_NAME[s]}</a>' for s in SIDE_SLUG)
        main = f'''  <article class="wrap detail">
    <a class="back" href="{pg.up}{L}/sint-maarten/jobs/">{e(t(L, 'all_jobs'))}</a>
    <h1>{e(t(L, 'saved_jobs'))}</h1>
    <p>{e(t(L, 'saved_hint'))}</p>
    <noscript>{e(t(L, 'saved_js'))}</noscript>
    <section data-js>
      <div role="status"><h2 id="status"></h2></div>
      <div id="results"><p>{e(t(L, 'saved_empty'))}</p></div>
    </section>
    <div class="row section">{sides}</div>
  </article>'''
        write(pg.path + 'index.html', shell(pg, t(L, 'saved_jobs'), main, f'{L}/saint-martin/', desc=t(L, 'desc_saved')))
        pages += 1
        pages += guide_page(L) + trust_pages(L)

    # root: the English Dutch-side home, plus old-link redirects
    root = (OUT / 'en/sint-maarten/index.html').read_text(encoding='utf-8')
    root = root.replace('href="../../', 'href="').replace('src="../../', 'src="').replace('<a href="it/"', '<a href="en/sint-maarten/it/"')
    root = re.sub(r'<a href="(?!https?:|mailto:|tel:|sms:|#|en/|fr/|style|icons|data|app|travel)((?:[\w-]+/)+)"', r'<a href="en/sint-maarten/\1"', root)
    root = root.replace('<script defer src="data/strings-en.js">', '<script defer src="data/legacy.js"></script>\n<script defer src="data/strings-en.js">')
    root = root.replace(f'<link rel="canonical" href="{SITE_URL}en/sint-maarten/">', f'<link rel="canonical" href="{SITE_URL}">')
    root = re.sub(r'<title>[^<]*</title>', f'<title>{e(t("en", "root_title"))}</title>', root, count=1)
    root = cinematic(root, jobs, today)
    write('index.html', root)
    write('404.html', not_found())
    write('sitemap.xml', sitemaps(today))
    write('manifest.webmanifest', manifest())
    write('robots.txt', f'User-agent: *\nAllow: /\nSitemap: {SITE_URL}sitemap.xml\n')
    write('feed.xml', feed(jobs, biz, today))
    for side in SIDE_SLUG:
        write(f'data/{SIDE_SLUG[side]}-jobs.csv', jobs_csv([j for j in jobs if j['side'] == side], biz))
    shutil.copy(OUT / 'data/sint-maarten-jobs.csv', OUT / 'jobs.csv')   # v1 linked /jobs.csv
    pages += 2
    return pages, biz, jobs


def ld(obj):
    """A JSON-LD block. '<' is escaped so the data can never end the script element."""
    return '<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c') + '</script>\n'


def job_ld(j, b, area):
    """schema.org JobPosting (E1), only when every required field is real: an open post with an exact date,
    a named employer and a real description. baseSalary only when the pay is listed, as shown on the page."""
    if j['state'] != 'open' or not re.match(r'\d{4}-\d{2}-\d{2}$', j['posted']) or b['name'] == NESC_NAME or unverified(j):
        return ''
    desc = ' '.join(x for x in (j['title'], 'at', b['name'] + '.', j['flags'], j['apply_text']) if x)
    obj = {'@context': 'https://schema.org', '@type': 'JobPosting', 'title': j['title'], 'description': desc,
           'datePosted': j['posted'], 'hiringOrganization': {'@type': 'Organization', 'name': b['name']},
           'jobLocation': {'@type': 'Place', 'address': {'@type': 'PostalAddress', 'addressLocality': area or SIDE_NAME[j['side']],
                                                          'addressCountry': 'SX' if j['side'] == 'nl' else 'MF'}},
           'url': SITE_URL + f'en/job/{j["id"]}/'}
    if j['closes']:
        obj['validThrough'] = j['closes']
    if j['hours_id'] in ('full', 'part'):
        obj['employmentType'] = 'FULL_TIME' if j['hours_id'] == 'full' else 'PART_TIME'
    if j['lo'] is not None:
        obj['baseSalary'] = {'@type': 'MonetaryAmount', 'currency': CURRENCY[j['side']],
                             'value': {'@type': 'QuantitativeValue', 'minValue': j['lo'], 'maxValue': j['hi'], 'unitText': 'MONTH'}}
    return ld(obj)


def site_ld(L):
    """WebSite and Organization on the home pages (E1)."""
    return ld({'@context': 'https://schema.org', '@graph': [
        {'@type': 'WebSite', 'name': 'SXM Jobs', 'url': SITE_URL, 'inLanguage': ['en', 'fr']},
        {'@type': 'Organization', 'name': 'SXM Jobs', 'url': SITE_URL, 'logo': SITE_URL + 'icons/shore.svg'}]})


def source_link(L, src):
    found = contacts(src) if src else []
    web = [c for c in found if c['kind'] == 'website']
    if web:
        return f'<a href="{e(web[0]["href"])}" rel="noreferrer">{e(t(L, "source"))}</a>'
    return f'<p class="meta">{e(t(L, "source"))}: {e(src)}</p>' if src else ''


def job_source(L, j):
    """Where the posting came from and when it was last seen live, on separate lines."""
    if 'whatsapp' in j['source'].lower():
        return f'<p>{e(t(L, "seen_group", date=fmt_date(L, j["seen"] or j["posted"])))}</p>'
    web = [c for c in (contacts(j['source']) if j['source'] else []) if c['kind'] == 'website']
    seen = f'<p class="state">{e(t(L, "seen_live", date=fmt_date(L, j["seen"])))}</p>\n      ' if j['seen'] else ''
    if web:
        host = re.sub(r'^www\.', '', re.match(r'https?://([^/]+)', web[0]['href']).group(1))
        posting = re.match(r'https?://[^/\s]+/\S{2,}', j['source'])   # a bare domain is only the site, not the posting
        return f'{seen}<a href="{e(web[0]["href"])}" rel="noreferrer">{e(t(L, "source_on" if posting else "found_on", site=host))}</a>'
    return f'{seen}<p class="meta">{e(t(L, "source"))}: {e(j["source"])}</p>'


V1_GROUPS = {   # v1 group anchors -> v2 categories, for old shared links
    'airport-aviation': 'airport', 'hotel-front-desk': 'hotel', 'marine-yachting': 'marine', 'trades-technical': 'trades',
    'office-admin-finance': 'office', 'tourism-activities': 'tourism', 'transport-logistics': 'transport', 'security': 'security',
    'government-public': 'government', 'retail-sales': 'retail', 'sales-marketing': 'sales', 'bar-restaurant-kitchen': 'food',
    'healthcare-social': 'health', 'education': 'education', 'it-tech': 'it', 'other': 'other',
}

def guide_page(L):
    """The first-job guide, from data/strings.tsv in the structure of web/proto/guide.html."""
    pg = Page(L, f'{L}/guide/', 'nl', 'guide')
    g = lambda k: e(t(L, 'guide_' + k))
    sides = ''.join(f'<a class="primary" href="{pg.up}{L}/{SIDE_SLUG[s]}/jobs/">{SIDE_NAME[s]}</a>' for s in SIDE_SLUG)
    main = f'''  <article class="wrap detail">
    <a class="back" href="{pg.up}{L}/sint-maarten/jobs/">{e(t(L, 'all_jobs'))}</a>
    <h1>{g('title')}</h1>
    <p>{g('intro')}</p>
    <section>
      <h2>{g('cv')}</h2>
      <ul>
        <li>{g('contact')}</li>
        <li>{g('skills')}</li>
        <li>{g('file')}</li>
      </ul>
      <p>{g('example')}</p>
    </section>
    <section>
      <h2>{g('say')}</h2>
      <p>{g('adapt')}</p>
      <div class="messages">
      <div class="compose" data-js>
        <label>{e(t(L, 'your_name'))}<input id="your-name" autocomplete="name"></label>
        <label>{e(t(L, 'your_job'))}<input id="your-job"></label>
      </div>
      <details open>
        <summary>WhatsApp</summary>
        <p>{g('chat')}</p>
        <button data-copy data-js>{e(t(L, 'copy_message'))}</button>
      </details>
      <details>
        <summary>{g('email')}</summary>
        <p><strong>{g('subject')}</strong></p>
        <p>{g('message')}</p>
        <button data-copy data-js>{e(t(L, 'copy_message'))}</button>
      </details>
      <details>
        <summary>{g('walk')}</summary>
        <p>{g('hello')}</p>
        <button data-copy data-js>{e(t(L, 'copy_message'))}</button>
      </details>
      </div>
    </section>
    <section>
      <h2>{g('bring')}</h2>
      <p>{g('pack')}</p>
      <p>{g('private')}</p>
    </section>
    <div class="row section">{sides}</div>
  </article>'''
    write(pg.path + 'index.html', shell(pg, t(L, 'guide_title'), main, f'{L}/saint-martin/', desc=t(L, 'desc_guide')))
    return 1


def trust_pages(L):
    """About, privacy and terms (A6), in both languages, from data/strings.tsv."""
    pages = {'about': [('', 'about_intro'), ('about_how_h', 'about_how'), ('about_check_h', 'about_check')],
             'privacy': [('', 'privacy_body')],
             'terms': [('', 'terms_body'), ('', 'terms_scam')]}
    heads = {'about': 'about', 'privacy': 'privacy_page', 'terms': 'terms'}
    for slug, parts in pages.items():
        pg = Page(L, f'{L}/{slug}/', 'nl', 'guide')
        body = ''.join(f'\n    <section>\n      <h2>{e(t(L, h))}</h2>\n      <p>{e(t(L, k))}</p>\n    </section>' if h else f'\n    <p>{e(t(L, k))}</p>'
                       for h, k in parts)
        report = e(t(L, 'report', email=CONTACT_EMAIL)).replace(e(CONTACT_EMAIL), f'<a href="mailto:{CONTACT_EMAIL}">{e(CONTACT_EMAIL)}</a>', 1)
        main = f'''  <article class="wrap detail">
    <h1>{e(t(L, heads[slug]))}</h1>{body}
    <p>{report}</p>
  </article>'''
        write(pg.path + 'index.html', shell(pg, t(L, heads[slug]), main, f'{L}/saint-martin/', desc=t(L, parts[0][1])[:155]))
    return len(pages)


def cinematic(root, jobs, today):
    """C11: the root is the cinematic landing. The poster (golden hour) is the LCP and all text is HTML;
    web/hero (built from src/hero by `npm run build:hero`) adds the 3D descent when the device allows it."""
    manifest = WEB / 'hero/.vite/manifest.json'
    if not manifest.exists():
        return root
    entry = json.loads(manifest.read_text())['src/hero/main.js']['file']
    n_open = sum(j['state'] == 'open' and j['side'] == 'nl' for j in jobs)   # the root is the Dutch-side home
    first, *last = e(t('en', 'land')).rsplit(' ', 2)
    land = f'{first} <em>{" ".join(last)}</em>'   # "Land your <em>next job.</em>", as on the poster
    hero = f'''<div class="cine" data-open="{n_open}">
    <div class="cine-stage">
      <picture class="poster">
        <source media="(orientation: portrait)" type="image/avif" srcset="poster/poster-tall.avif">
        <source media="(orientation: portrait)" type="image/webp" srcset="poster/poster-tall.webp">
        <source type="image/avif" srcset="poster/poster-800.avif 800w, poster/poster-1600.avif 1600w" sizes="100vw">
        <source type="image/webp" srcset="poster/poster-800.webp 800w, poster/poster-1600.webp 1600w" sizes="100vw"><img src="poster/poster-1600.webp" alt="" width="1600" height="900" fetchpriority="high"></picture>
      <div class="wrap cine-copy">
        <h1>{land}</h1>
        <p class="cine-count">{e(t('en', 'open_now', n=n_open))} · {e(t('en', 'updated_on', date=fmt_date('en', today)))}</p>
'''
    a = root.index('<div class="hero">')
    b = root.index('<h1>', a)
    c = root.index('</p>', root.index('class="kicker"', b)) + len('</p>')   # the cine count replaces the home kicker
    root = root[:a] + hero + root[c:]
    root = root.replace('</nav>\n    </div>\n  </div>', '</nav>\n      </div>\n    </div>\n  </div>', 1)
    # The 3D scene fetches its models (GLTFLoader), so only this page may connect to its own origin.
    root = root.replace("connect-src 'none'", "connect-src 'self'", 1)
    return root.replace('</head>', f'<script type="module" src="hero/{entry}"></script>\n</head>', 1)


def not_found():
    pg = Page('en', '', 'nl', 'error')
    main = '  <div class="wrap detail">\n' + '\n'.join(
        f'''  <section lang="{L}">
    <{'h1' if L == 'en' else 'h2'}>{e(t(L, 'not_found'))}</{'h1' if L == 'en' else 'h2'}>
    <p>{e(t(L, 'not_found_hint'))}</p>
    <div class="row">{''.join(f'<a class="primary" href="{BASE}{L}/{SIDE_SLUG[s]}/">{SIDE_NAME[s]}</a>' for s in SIDE_SLUG)}</div>
  </section>''' for L in LANGS) + '''
  <section class="game" hidden data-js aria-labelledby="game-h">
    <h2 id="game-h">Land the plane <span lang="fr">/ Posez l’avion</span></h2>
    <canvas tabindex="0" width="640" height="240" aria-label="Arrow keys: up and down to pitch, left and right for speed. / Flèches : haut et bas pour l’assiette, gauche et droite pour la vitesse."></canvas>
    <p role="status"></p>
    <div class="row">
      <button data-start class="primary">Play <span lang="fr">/ Jouer</span></button>
      <button data-hold="up" aria-label="Nose up / Cabrer">▲</button><button data-hold="down" aria-label="Nose down / Piquer">▼</button>
      <button data-hold="slower" aria-label="Slower / Moins vite">−</button><button data-hold="faster" aria-label="Faster / Plus vite">+</button>
    </div>
  </section>
  </div>'''
    # absolute links: a 404 can be served at any depth
    return shell(pg, 'Page not found', main, 'en/saint-martin/', desc=t('en', 'not_found_hint'), extra_head='<script defer src="game404.js"></script>').replace('href="style.css"', f'href="{BASE}style.css"') \
        .replace('src="', f'src="{BASE}').replace('href="en/', f'href="{BASE}en/').replace('href="fr/', f'href="{BASE}fr/') \
        


def sitemaps(today):
    """sitemap-en.xml and sitemap-fr.xml with <lastmod>, and sitemap.xml as their index (E4).
    Paginated lists and noindex pages stay out; job ids made only of digits are not page numbers."""
    urls = sorted(p.relative_to(OUT).as_posix()[:-len('index.html')] for p in OUT.rglob('index.html'))
    paged = lambda u: re.search(r'/\d+/$', u) and not re.match(r'(en|fr)/job/', u)
    keep = [u for u in urls if not paged(u) and u not in NOINDEX]
    for L in LANGS:
        body = ''.join(f'<url><loc>{e(SITE_URL + u)}</loc><lastmod>{LASTMOD.get(u, today)}</lastmod></url>'
                       for u in keep if u.startswith(L + '/') or (L == 'en' and u == ''))
        write(f'sitemap-{L}.xml', f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{body}</urlset>\n')
    items = ''.join(f'<sitemap><loc>{e(SITE_URL)}sitemap-{L}.xml</loc><lastmod>{today}</lastmod></sitemap>' for L in LANGS)
    return f'<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{items}</sitemapindex>\n'


def manifest():
    """A8: 'Add to Home Screen' (start on the Dutch-side home)."""
    return json.dumps({'name': 'SXM Jobs', 'short_name': 'SXM Jobs', 'start_url': BASE + 'en/sint-maarten/', 'scope': BASE,
                       'display': 'standalone', 'background_color': '#FBEFD6', 'theme_color': '#24190F',
                       'icons': [{'src': BASE + 'icons/shore.svg', 'sizes': 'any', 'type': 'image/svg+xml'}]}, indent=1) + '\n'


def feed(jobs, biz, today):
    recent = sorted((j for j in jobs if j['state'] == 'open'), key=lambda j: j['posted'] or '', reverse=True)[:50]
    items = ''.join(
        f'<item><title>{e(j["title"])} – {e(j["biz_name"])}</title><link>{e(SITE_URL)}en/job/{j["id"]}/</link>'
        f'<guid>{e(SITE_URL)}en/job/{j["id"]}/</guid><description>{e(salary("en", j))}</description></item>' for j in recent)
    return (f'<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>SXM Jobs: new vacancies</title>'
            f'<link>{e(SITE_URL)}</link><description>New job openings on St. Martin, Dutch and French side.</description>'
            f'<lastBuildDate>{today}</lastBuildDate>{items}</channel></rss>\n')


def csv_cell(v):
    if isinstance(v, str) and re.match(r'^\s*[=+\-@＝＋－＠]', v):
        return "'" + v   # spreadsheet apps run cells starting with = + - @ as formulas
    return v


def jobs_csv(js, biz):
    import csv, io
    buf = io.StringIO(newline='')
    w = csv.writer(buf)
    w.writerow(['title', 'employer', 'category', 'district', 'pay_per_month_low', 'pay_per_month_high', 'currency', 'pay_as_written', 'status', 'posted', 'apply', 'source'])
    for j in js:
        w.writerow([csv_cell(x) for x in (j['title'], j['biz_name'], j['cat'], j['district'], j['lo'] if j['lo'] is not None else '',
                                          j['hi'] if j['hi'] is not None else '', CURRENCY[j['side']], j['pay_raw'], j['state'], j['posted'], j['apply'], j['source'])])
    return buf.getvalue()

# ---------- self-test ----------


def selftest():
    assert pay_month('$2500/mo', 'nl') == (2500, 2500)
    assert pay_month('Horaire de 12.51 Euros', 'fr', part=True) is None
    assert leftover('Apply via the "X" link on emploi-territorial.fr (ref 1); employer site https://www.com-saint-martin.fr', [{'text': 'emploi-territorial.fr'}, {'text': 'www.com-saint-martin.fr'}]) == 'Apply via the "X" link (ref 1)'
    assert pay_month('€1800/mois', 'fr', part=True) == (1800, 1800)
    assert apply_fr('Apply on France Travail (offer 217MYTW)') == 'Postuler sur France Travail (offre 217MYTW)'
    assert pay_month('$8-12/hr', 'nl') == (1384, 2076)
    assert pay_month('€4132-6275/mo', 'nl')[0] == 4491
    assert pay_month('€1800/mois', 'fr') == (1800, 1800)
    assert pay_month('NAf 1790/mo', 'nl') == (1000, 1000)
    assert pay_month('€45.40/week', 'nl') == (214, 214)
    assert pay_month('$3000 negotiable through experience', 'nl') == (3000, 3000)
    assert pay_month('Chauffeur $2000/mo', 'nl') == (2000, 2000)
    assert pay_month('Horaire de 13.0 Euros à 14.0 Euros', 'fr') == (2249, 2422)
    assert pay_month('Annuel de 25000.0 Euros à 30000.0 Euros - télétravail, horaires flexibles', 'fr') == (2083, 2500)
    assert pay_month('2 800 € à 3 000 € par mois. Selon grille de salaire', 'fr') == (2800, 3000)
    assert pay_month('Selon convention Nationale 66', 'fr') is None and pay_month("14 bruts de l'heure", 'fr') == (2422, 2422)
    assert pay_month('42 - 48 k€ brut annuel', 'fr') == (3500, 4000) and pay_month('à partir de 30 000,00€ par an', 'fr') == (2500, 2500)
    assert pay_month('1 800 € / mois', 'fr') == (1800, 1800) and pay_month('12,50 €/h', 'fr') == (2162, 2162)
    assert latest_day('2026-09') == date(2026, 9, 30) and latest_day('2026') == date(2026, 12, 31) and latest_day('x') is None
    assert pay_month('to be discussed', 'nl') is None and pay_month('9' * 400, 'nl') is None
    assert leftover('a@b.co · 542-0640 · or visit the office', contacts('a@b.co · 542-0640')) == 'Visit the office'
    a = contacts('HR@x.com / WhatsApp +1 721 586-8143 · call 542-0640 · worksxm.com')
    assert [x['kind'] for x in a] == ['email', 'whatsapp', 'call', 'website'], a
    assert a[1]['href'] == 'https://wa.me/17215868143' and a[2]['href'] == 'tel:+17215420640'
    assert contacts('+590 590 87 50 04')[0]['href'] == 'tel:+590590875004'
    assert contacts('0690 12 34 56')[0]['href'] == 'tel:+590690123456'
    assert all(c['href'].split(':')[0] in ('https', 'mailto', 'tel', 'sms') for c in contacts('x.com javascript:alert(1) a@b.co 542-0640'))
    assert [c['text'] for c in contacts('foo.community bar.com a.com.evil.ru')] == ['bar.com']
    assert contacts('text 588-2509')[0]['href'] == 'sms:+17215882509'
    t1 = 'HR@x.com / Cannegieter Street #71'
    assert leftover(t1, contacts(t1)) == 'Cannegieter Street #71'
    now = date.today().isoformat()
    assert job_status({'status': 'open', 'flags': 'posted ~181 days ago', 'posted': '', 'seen': now}) == 'old'
    assert job_status({'status': 'open', 'flags': 'posted ~181 days ago', 'posted': '', 'seen': ''}) == 'closed'   # B3: not re-verified
    assert fresh({'seen': now, 'posted': ''}) and not fresh({'seen': '', 'posted': '2020-01'})
    assert pay_words('en', 'Horaire de 13.0 Euros à 14.0 Euros') == '€13–14 per hour'
    assert pay_words('fr', 'Annuel de 40000.0 Euros à 45000.0 Euros sur 12 mois') == '40\u202f000–45\u202f000\u00a0€ par an'
    assert pay_words('en', 'Horaire de 12.51 Euros') == '€12.51 per hour' and pay_words('en', '$8.0/hr') == '$8/hr'
    assert money('en', 3333, 'EUR', 3750) == '€3,333–3,750' and money('fr', 2500, 'USD') == '2\u202f500\u00a0US$'
    assert en_terms('CDI; expérience 1 An(s); permis B') == 'permanent contract; 1 year(s) of experience; driving licence B'
    assert AGENCY.search('Actual (agence intérim)') and not AGENCY.search('Delta Air Lines')
    assert job_status({'status': 'open', 'flags': '', 'posted': '', 'closes': '2020-01-01'}) == 'closed'
    assert job_status({'status': 'open', 'flags': '', 'posted': '', 'source': 'a WhatsApp job group', 'seen': '2020-01-01'}) == 'closed'
    assert job_status({'status': 'closed', 'flags': '', 'posted': ''}) == 'closed'
    assert job_needs({'title': 'Driver', 'flags': 'licence; 3 yrs'}) == ['licence', 'experience']
    assert job_needs({'title': 'Trainee cashier', 'flags': ''}) == ['training_given', 'no_experience']
    assert job_hours({'hours': '', 'flags': 'part-time', 'title': 'x'}) == 'part'
    assert job_id('Red Coat (passenger service)', 'Delta Air Lines') == hashlib.sha1(b'Red Coat (passenger service)|Delta Air Lines').hexdigest()[:8]
    assert '\\u003c/script' in js_data('X', None, {'a': '</script>'}) and '\u2028' not in js_data('X', None, {'a': '\u2028'})
    assert all(csv_cell('  ' + c + 'SUM()').startswith("'") for c in '=+-@＝＋－＠') and csv_cell('A+B') == 'A+B'
    for bad in ('<script>', 'Acme\u202eevil', 'A\u2060B', '\x7f', 'a\tb'):
        try:
            check_text([{'x': bad}], 'test')
            raise SystemExit(f'check_text let {bad!r} through')
        except ValueError:
            pass
    assert twin('en/sint-maarten/it/', 'fr') == 'fr/sint-maarten/it/'
    assert fmt_date('fr', '2026-12-05') == '5 déc. 2026' and fmt_date('en', '2026-12') == 'Dec 2026'


def main():
    import sxmdata
    sxmdata.selftest()
    load_strings()
    selftest()
    pages, biz, jobs = build()
    n = lambda side: sum(1 for b in biz.values() if b['side'] == side)
    print(f'{pages} pages -> site/ · businesses: {n("nl")} Dutch side, {n("fr")} French side '
          f'({sum(1 for b in biz.values() if b["trust"] == "checked")} checked) · jobs: {len(jobs)}')


if __name__ == '__main__':
    sys.exit(main())
