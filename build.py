#!/usr/bin/env python3
"""Build index.html + jobs.csv from data/jobs.tsv.

Static site, no server: every value from the data is HTML-escaped, every link is built
here from a fixed scheme (https, mailto, tel, sms), and the page ships a strict CSP.
"""
import csv, hashlib, html, io, re
import xml.etree.ElementTree as ET
from datetime import date
from pathlib import Path

D = Path(__file__).parent
SITE_URL = 'https://soics.github.io/sxm-jobs/'
EUR = 1 / 0.92   # US$ per €
HOURS = 173      # hours per month for hourly pay
e = html.escape
COLS = ['cat', 'title', 'employer', 'area', 'pay_raw', 'status', 'posted', 'source', 'apply', 'flags']

# data category, plain name, example roles, icon file
GROUPS = [
    ('Airport & Aviation', 'Airport & planes', 'Check-in, passenger service, greeter, ramp, cargo, air traffic control', 'plane'),
    ('Hotel & Front Desk', 'Hotels & guests', 'Front desk, concierge, bellman, guest services, housekeeping', 'bed-double'),
    ('Marine & Yachting', 'Boats, ocean & diving', 'Dive guide, Sea Trek, yacht crew, marine mechanic, sailing instructor', 'waves'),
    ('Trades & Technical', 'Mechanic, maintenance & building', 'Car and diesel mechanic, AC tech, electrician, construction, IT tech', 'wrench'),
    ('IT & Tech', 'Computers, IT & tech', 'IT support, networks, phone and computer repair, web and app development', 'monitor'),
    ('Office, Admin & Finance', 'Office, bank & money', 'Admin, clerk, bank teller, accounting, HR, customer service', 'briefcase'),
    ('Tourism & Activities', 'Tours, casinos & fun', 'Tour guide, excursion crew, casino host or dealer, youth leader', 'ticket'),
    ('Transport & Logistics', 'Driving, delivery & warehouse', 'Driver, delivery, warehouse, dispatcher, car rental counter', 'truck'),
    ('Security', 'Security', 'Security officer, patrol, command center, campus patrol', 'shield'),
    ('Government & Public', 'Government, police & coast guard', 'Police, customs, immigration, Coast Guard, Marechaussee', 'landmark'),
    ('Retail & Sales', 'Shops & stores', 'Cashier, sales associate, jewelry sales, store supervisor', 'shopping-bag'),
    ('Sales & Marketing', 'Sales & marketing', 'Sales rep, account manager, marketing, social media', 'megaphone'),
    ('Bar, Restaurant & Kitchen', 'Food, bars & kitchens', 'Bartender, cook, chef, server, kitchen helper', 'utensils'),
    ('Healthcare & Social', 'Health & caring', 'Nursing, pharmacy, therapy, social work, lab', 'heart-pulse'),
    ('Education', 'Teaching & school', 'Teacher, faculty, proctor, school staff', 'graduation-cap'),
    ('Other', 'Other jobs', 'Everything else', 'circle-ellipsis'),
]

# area keyword -> filter value (include every match)
AREAS = [
    (r'philipsburg|front street|pond island|point blanche|great bay|little bay|bobby', 'Philipsburg'),
    (r'simpson bay|airport|maho|pelican|cupecoy|mullet', 'Simpson Bay, Maho & airport'),
    (r'cole bay|cay bay|rockland', 'Cole Bay'),
    (r'cul.de.sac|\bst\.? john|cay hill|dawn beach|oyster pond', 'Cul de Sac, Cay Hill & east'),
]
AREA_ORDER = [a for _, a in AREAS] + ['Around the island']

# what a job asks for, found in title + notes
NEEDS = [
    (r"driver'?s? licen[sc]e|needs licen[sc]e|driving experience", "Driver's license"),
    (r'police record', 'Police record'),
    (r'passport|dutch id|citizen|nationality', 'ID or passport'),
    (r'degree|bachelor|diploma|\bacca\b|nursing|\bcert|pharmacist|licensed', 'Diploma or certificate'),
    (r'(?<!\d)\d+\s*(?:\+\s*)?(?:yrs?|years)\b(?!\s*old)|exp required|\bsenior\b|experience required', 'Experience'),
    (r'training given|paid training|trainee', 'Training given'),
]

def usd_month(raw):
    """(low, high) US$/month, or None when no number. 173 h/month, 4.33 weeks/month."""
    s = raw.lower().replace(',', '')
    nums = [float(x) for x in re.findall(r'\d+(?:\.\d+)?', s)]
    if not nums or 'commission per' in s or any(n > 1e6 for n in nums):
        return None
    lo, hi = nums[0], (nums[1] if len(nums) > 1 and re.search(r'\d\s*[-–]\s*[€$]?\d', s) else nums[0])
    mult = EUR if '€' in s else 1
    if 'week' in s:
        mult *= 4.33
    elif 'hr' in s or 'hour' in s or hi < 60:   # bare small numbers are hourly ("$7")
        mult *= HOURS
    return round(lo * mult), round(hi * mult)

PHONE = re.compile(r'(?:\+1[ -]?)?\(?721\)?[ -]?\d{3}[ -]?\d{4}|\b5\d{2}-\d{4}\b')
EMAIL = re.compile(r"(?<![\w.+'-])[\w.+'-]+@[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}\b", re.I)
SITE = re.compile(r'(?<![@/\w.:])(?:https?://)?((?:[a-z0-9-]+\.)+(?:com|sx|org|net|nl|io|gov|fr|cw)(?![\w@-]|\.\w)(?:/[\w./%#?=&+-]*)?)', re.I)

def actions(text):
    """Contact buttons found in free text: [(label, href, shown text)]. Hrefs use fixed schemes only (https, mailto, tel, sms)."""
    out = []
    for m in EMAIL.finditer(text):
        out.append(('Email', 'mailto:' + m.group(0), m.group(0)))
    for m in PHONE.finditer(SITE.sub(lambda m: ' ' * len(m[0]), text)):
        d = re.sub(r'\D', '', m.group(0))
        d = '1721' + d if len(d) == 7 else '1' + d if len(d) == 10 else d
        if len(d) != 11:
            continue
        before = re.split(r'[·,/;]| or ', text[max(0, m.start() - 40):m.start()])[-1]
        if re.search(r'\bwhatsapp\b', before, re.I):
            out.append(('WhatsApp', f'https://wa.me/{d}', m.group(0)))
        elif re.search(r'\b(text|sms)\b', before, re.I):
            out.append(('Text', f'sms:+{d}', m.group(0)))
        else:
            out.append(('Call', f'tel:+{d}', m.group(0)))
    for m in SITE.finditer(EMAIL.sub(' ', text)):
        out.append(('Website', 'https://' + m.group(1), m.group(1)))
    seen = set()
    return [a for a in out if not (a[1] in seen or seen.add(a[1]))]

def leftover(text, acts):
    """Apply text minus the contacts already shown as buttons (e.g. 'walk in at the marina')."""
    for _, _, s in acts:
        text = text.replace(s, '')
    text = re.sub(r'https?://', '', text, flags=re.I)
    text = re.sub(r'\b(WhatsApp|text|sms|call|email)\b\s*(?=$|[(·,/])', '', text, flags=re.I)
    text = re.sub(r'\(\s*\)', '', text)
    parts = [p.strip(' ,/-') for p in re.split(r'\s*[·/]\s*', text)]
    return ' · '.join(p for p in parts if len(p) > 2)

STALE_DAYS = 60

def status(r):
    """Plain-words status: (label, css class)."""
    s, f = r['status'].lower(), r['flags'].lower()
    if 'closed' in s: return 'Closed: watch for the next round', 'closed'
    age = re.search(r'(\d+)\s*days?\s*(?:old|ago)', f + ' ' + r.get('posted', '').lower())
    if age and int(age.group(1)) >= STALE_DAYS: return 'Old post: check it is still open', 'old'
    if s.startswith('open?'): return 'Probably hiring: check first', 'maybe'
    if s.startswith('open application') or 'not posting' in s or 'rolling' in s:
        return 'Not advertising: send your CV anyway', 'ask'
    if 'periodic' in s: return 'Hires in rounds: ask when the next one is', 'ask'
    if 'future' in s: return 'Opening soon', 'ask'
    if 'seasonal' in s: return 'Hires each school year', 'ask'
    return 'Hiring now', 'open'

def area(r):
    """Every filter area a listing names, e.g. 'Cole Bay / Philipsburg' -> both."""
    a = r['area'].lower()
    return [v for p, v in AREAS if re.search(p, a)] or ['Around the island']

def needs(r):
    t = (r['title'] + ' ' + r['flags']).lower()
    return [v for p, v in NEEDS if re.search(p, t)]

def job_id(r):
    return 'j-' + hashlib.sha1((r['title'] + '|' + r['employer']).encode()).hexdigest()[:8]

# icons are inlined, so only these plain-shape elements/attributes are allowed
SVG_TAGS = {'svg', 'path', 'circle', 'rect', 'line', 'polyline', 'polygon', 'ellipse'}
SVG_ATTRS = {'class', 'xmlns', 'width', 'height', 'viewBox', 'fill', 'stroke', 'stroke-width', 'stroke-linecap',
             'stroke-linejoin', 'd', 'cx', 'cy', 'r', 'rx', 'ry', 'x', 'y', 'x1', 'y1', 'x2', 'y2', 'points'}

SVG_NS = '{http://www.w3.org/2000/svg}'
SVG_VALUE = re.compile(r'^[\w\s.,#%-]*$')   # numbers, path data, colour names; no url(), no quotes

def svg_clean(text, name='icon'):
    """Parse an SVG and rebuild it from allowed elements/attributes only; anything else raises."""
    root = ET.fromstring(text)
    def walk(el):
        tag = el.tag.removeprefix(SVG_NS)
        if tag not in SVG_TAGS or (el.text or '').strip() or (el.tail or '').strip():
            raise ValueError(f'{name}: element {el.tag!r} not allowed')
        bad = [k for k, v in el.attrib.items() if k not in SVG_ATTRS - {'xmlns'} or not SVG_VALUE.match(v)]
        if bad:
            raise ValueError(f'{name}: attribute {bad} not allowed')
        attrs = ''.join(f' {k}="{e(v)}"' for k, v in el.attrib.items())
        return f'<{tag}{attrs}>' + ''.join(walk(c) for c in el) + f'</{tag}>'
    if root.tag != SVG_NS + 'svg':
        raise ValueError(f'{name}: not an SVG')
    return walk(root).replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"', 1)

def icon(name):
    return svg_clean((D / 'icons' / f'{name}.svg').read_text(encoding='utf-8'), f'icon {name}')

# control chars, angle brackets, and invisible/bidi chars that can spoof displayed text
BAD_TEXT = re.compile('[\x00-\x1f\x7f-\x9f<>\u00ad\u061c\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]')

def validate(rows, order):
    """Reject rows that would break the page or spoof text. Raises ValueError (not assert: survives python -O)."""
    for i, r in enumerate(rows, 2):
        if None in r or any(r.get(c) is None for c in COLS):
            raise ValueError(f'data/jobs.tsv line {i}: expected exactly {len(COLS)} columns')
        if r['cat'] not in order or not all(r[c].strip() for c in ('title', 'employer', 'source', 'apply', 'status', 'area')):
            raise ValueError(f'data/jobs.tsv line {i}: unknown category or missing required field')
        for c in COLS:
            if BAD_TEXT.search(r[c]):
                raise ValueError(f'data/jobs.tsv line {i}: bad character in {c}')

def csv_cell(v):
    if isinstance(v, str) and re.match(r'^\s*[=+\-@＝＋－＠]', v):
        return "'" + v
    return v

def selftest():
    assert usd_month('$2500/mo') == (2500, 2500)
    assert usd_month('$8-12/hr') == (1384, 2076)
    assert usd_month('€4132-6275/mo')[0] == 4491
    assert usd_month('€45.40/week') == (214, 214)
    assert usd_month('to be discussed') is None
    assert pay_html({'pay_raw': '$1500/mo'})[0].startswith('<p class="pay">US$1,500 a month')
    assert 'at 173 hours a month, before tips' in pay_html({'pay_raw': '$7/hr + tips'})[0]
    assert pay_html({'pay_raw': 'negotiable'}) == ('<p class="pay">negotiable</p>', 0)
    assert 'not public' in pay_html({'pay_raw': ''})[0]
    a = actions('HR@x.com / WhatsApp +1 721 586-8143 · call 542-0640 · worksxm.com')
    assert [x[0] for x in a] == ['Email', 'WhatsApp', 'Call', 'Website'], a
    assert a[1][1] == 'https://wa.me/17215868143' and a[2][1] == 'tel:+17215420640'
    assert actions('WhatsApp Eliane 721-526-9169')[0][1] == 'https://wa.me/17215269169'
    assert [x[0] for x in actions('info@smdf.sx')] == ['Email']
    assert all(h.split(':')[0] in ('https', 'mailto', 'tel') for _, h, _ in actions('x.com javascript:alert(1) a@b.co 542-0640'))
    t = 'HR@x.com / Cannegieter Street #71'
    assert leftover(t, actions(t)) == 'Cannegieter Street #71'
    assert status({'status': 'open (NESC)', 'flags': ''})[0] == 'Hiring now'
    assert status({'status': 'open?', 'flags': '~178 days old'})[1] == 'old'
    assert area({'area': 'Airport, Simpson Bay'}) == ['Simpson Bay, Maho & airport']
    assert needs({'title': 'Patrol Officer', 'flags': "needs driver's license; nights"}) == ["Driver's license"]
    for bad in ('<script>', 'Acme\u202eevil', '\t', '\n', 'A\u2060B', '\x7f'):
        try:
            validate([dict.fromkeys(COLS, 'x') | {'apply': 'x' + bad}], ['x'])
            raise SystemExit(f'validate let {bad!r} through')
        except ValueError:
            pass
    assert usd_month('9' * 400) is None
    assert usd_month('$1500/mo + 10% tips - negotiable') == (1500, 1500)
    assert [x[0] for x in actions('WhatsApp 721-526-9169 or 542-0640 / 542-0640')] == ['WhatsApp', 'Call']
    assert needs({'title': 'Concert host', 'flags': 'must be 18 years old'}) == []
    assert needs({'title': 'Driver', 'flags': 'licence; 3 yrs'}) == ["Driver's license", 'Experience']
    assert 'converted from euros' in pay_html({'pay_raw': '€2800/mo'})[0]
    assert [x[2] for x in actions('foo.community bar.com a.com.evil.ru')] == ['bar.com']
    assert actions("o'brien@example.org")[0][1] == "mailto:o'brien@example.org"
    assert actions('https://example.com/jobs?id=3')[0][1] == 'https://example.com/jobs?id=3'
    assert actions('text 588-2509')[0][:2] == ('Text', 'sms:+17215882509')
    assert status({'status': 'open?', 'flags': 'posted ~181 days ago'})[1] == 'old'
    assert status({'status': 'open', 'flags': 'posted 5 days ago'})[1] == 'open'
    assert area({'area': 'Cole Bay / Philipsburg'}) == ['Philipsburg', 'Cole Bay']
    assert fill('a{{X}}b', {'X': '{{X}}'}) == 'a{{X}}b'
    try:
        fill('{{X}}{{X}}', {'X': 'x'})
        raise SystemExit('duplicate template placeholder accepted')
    except ValueError:
        pass
    assert all(csv_cell('  ' + c + 'SUM()').startswith("'") for c in '=+-@＝＋－＠')
    assert csv_cell(0) == 0 and csv_cell('A+B') == 'A+B'
    url = 'https://Example.sx/jobs/7215420000'
    assert actions(url) == [('Website', url, url[8:])] and not leftover(url, actions(url))
    ok = svg_clean('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke="currentColor"><path d="M1 2h3"/></svg>')
    assert ok.count('<path') == 1 and 'aria-hidden' in ok
    for bad in ('<svg xmlns="http://www.w3.org/2000/svg"><script>x</script></svg>',
                '<svg xmlns="http://www.w3.org/2000/svg"><path d="M1" hidden=""/></svg>',
                '<svg xmlns="http://www.w3.org/2000/svg" fill="url(https://e.vil/x)"></svg>'):
        try:
            svg_clean(bad)
            raise SystemExit(f'svg_clean let {bad!r} through')
        except ValueError:
            pass

RANK = {'open': 0, 'ask': 1, 'maybe': 1, 'old': 2, 'closed': 2}

def pay_html(r):
    """Posted pay first; the monthly US$ figure is an estimate under it. Returns (html, usd mid or 0)."""
    raw, p = r['pay_raw'], usd_month(r['pay_raw']) if r['pay_raw'] else None
    if not raw:
        return '<p class="pay none">Pay not public: ask the employer</p>', 0
    if not p:
        return f'<p class="pay">{e(raw)}</p>', 0
    usd = f"US${p[0]:,}" + (f"–{p[1]:,}" if p[1] != p[0] else '')
    s = raw.lower()
    if '$' in s and re.search(r'/\s*mo|month', s):
        main, note = f'{usd} a month', 'as posted' + (' (plus tips or commission)' if re.search('tip|commission', s) else '')
    else:
        how = ('at 4.33 weeks a month' if 'week' in s else 'converted from euros' if '€' in s
               else 'at 173 hours a month')
        main, note = e(raw), f'about {usd} a month, {how}' + (', before tips' if 'tip' in s else '')
    return f'<p class="pay">{main}<small>{note}</small></p>', sum(p) // 2

def card(r):
    acts = actions(r['apply'])
    btns = ''.join(f'<a class="btn b-{l.lower()}" href="{e(h)}" rel="noopener noreferrer">{l}<small>{e(s)}</small></a>' for l, h, s in acts)
    rest = leftover(r['apply'], acts) or ('' if acts else 'Ask at the business')
    pay, payv = pay_html(r)
    emp = 'Employer listed at the NESC job centre' if 'NESC login' in r['employer'] else r['employer']
    lab, st = status(r)
    jid = job_id(r)
    need = needs(r)
    q = ' '.join([r['title'], emp, r['area'], r['_name'], ' '.join(need)]).lower()
    more = (f'<p>{e(r["flags"])}</p>' if r['flags'] else '') + f'<p>Seen {e(r["posted"])} on {e(r["source"])}.</p>'
    return (f'<article class="card" id="{jid}" tabindex="-1" data-st="{st}" data-rank="{RANK[st]}" data-payv="{payv}"'
            f' data-area="{e('|'.join(area(r)))}" data-q="{e(q)}" aria-labelledby="{jid}-t">'
            f'<p class="badge">{lab}</p><h3 id="{jid}-t">{e(r["title"])}</h3>'
            f'<p class="emp">{e(emp)}<span>{e(r["area"])}</span></p>{pay}'
            + (f'<ul class="needs" aria-label="What you need">{"".join(f"<li>{e(n)}</li>" for n in need)}</ul>' if need else '')
            + f'<div class="how"><p class="how-h">How to apply</p>{btns}' + (f'<p class="how-t">{e(rest)}</p>' if rest else '') + '</div>'
            + f'<details class="more"><summary>More details</summary>{more}</details>'
            + f'<div class="acts"><button type="button" class="save" data-id="{jid}" aria-pressed="false" aria-describedby="{jid}-t">Save</button>'
            f'<button type="button" class="share" data-id="{jid}" aria-describedby="{jid}-t" data-title="{e(r["title"] + " (" + emp + ")")}">Share</button></div></article>')

def fill(tpl, vals):
    """Replace {{KEY}} in one pass, so text inside the values is never read as a placeholder."""
    keys = re.findall(r'{{(\w+)}}', tpl)
    if sorted(keys) != sorted(vals):
        raise ValueError(f'template placeholders {sorted(keys)} != values {sorted(vals)}')
    return re.sub(r'{{(\w+)}}', lambda m: vals[m.group(1)], tpl)

def main():
    selftest()
    with open(D / 'data/jobs.tsv', encoding='utf-8', newline='') as data:
        reader = csv.DictReader(data, delimiter='\t', strict=True)
        if reader.fieldnames != COLS:
            raise ValueError('Unexpected data/jobs.tsv header')
        rows = list(reader)
    order = [g[0] for g in GROUPS]
    validate(rows, order)
    for r in rows:
        p = usd_month(r['pay_raw']) if r['pay_raw'] else None
        r['usd_low'], r['usd_high'] = p if p else ('', '')
        r['sort'] = sum(p) / 2 if p else -1
        g = GROUPS[order.index(r['cat'])]
        r['_name'], r['_roles'] = g[1], g[2]
    # old/closed posts last; then best pay; then "hiring now" first
    rows.sort(key=lambda r: (order.index(r['cat']), RANK[status(r)[1]] == 2, -r['sort'], RANK[status(r)[1]], r['title']))
    ids = [job_id(r) for r in rows]
    if len(ids) != len(set(ids)):
        raise ValueError('duplicate job id (check title + employer)')
    buf = io.StringIO(newline='')
    w = csv.DictWriter(buf, COLS[:5] + ['usd_low', 'usd_high'] + COLS[5:], extrasaction='ignore')
    w.writeheader()
    # spreadsheet apps run cells starting with = + - @ as formulas
    w.writerows({k: csv_cell(v) for k, v in r.items()} for r in rows)
    tiles, secs = [], []
    for cat, name, roles, ic in GROUPS:
        rs = [r for r in rows if r['cat'] == cat]
        if not rs:
            continue
        cid = re.sub(r'\W+', '-', cat.lower()).strip('-')
        hiring = sum(1 for r in rs if status(r)[1] == 'open')
        tiles.append(f'<li><a class="tile" href="#{cid}" data-g="{cid}">{icon(ic)}<span class="t-name">{e(name)}</span>'
                     f'<span class="t-roles">{e(roles)}</span><span class="t-count">{len(rs)} jobs, {hiring} hiring now</span></a></li>')
        secs.append(f'<section id="{cid}" class="grp" aria-labelledby="{cid}-h"><div class="gh">'
                    f'<a class="back" href="#top">Back to all types of work</a><h2 id="{cid}-h">{icon(ic)}{e(name)}</h2>'
                    f'<p>{e(roles)}. Best pay first.</p><p class="gcount" aria-live="polite"></p></div>'
                    f'<div class="cards">{"".join(card(r) for r in rs)}</div></section>')
    areas = ''.join(f'<option>{e(a)}</option>' for a in AREA_ORDER)
    tpl = (D / 'template.html').read_text(encoding='utf-8')
    emp = len({r['employer'] for r in rows if 'NESC login' not in r['employer']})
    out = fill(tpl, {
        'COUNT': str(len(rows)), 'EMP': str(emp), 'HIRING': str(sum(1 for r in rows if status(r)[1] == 'open')),
        'DATE': date.today().strftime('%-d %B %Y'), 'AREAS': areas, 'TILES': ''.join(tiles), 'SECTIONS': ''.join(secs)})
    (D / 'jobs.csv').write_text(buf.getvalue(), encoding='utf-8', newline='')
    (D / 'index.html').write_text(out, encoding='utf-8')
    print(len(rows), 'rows,', emp, 'employers -> index.html, jobs.csv')

if __name__ == '__main__':
    main()
