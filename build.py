#!/usr/bin/env python3
"""Build index.html + jobs.csv from data/jobs.tsv.

Static site, no server: every value from the data is HTML-escaped, every link is built
here from a fixed scheme (https, mailto, tel), and the page ships a strict CSP.
"""
import csv, hashlib, html, re, urllib.parse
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

# area keyword -> filter value (first match wins)
AREAS = [
    (r'philipsburg|front street|pond island|point blanche|great bay|little bay|bobby', 'Philipsburg'),
    (r'simpson bay|airport|maho|pelican|cupecoy|mullet', 'Simpson Bay, Maho & airport'),
    (r'cole bay|cay bay|rockland', 'Cole Bay'),
    (r'cul.de.sac|st\.? john|cay hill|dawn beach|oyster pond', 'Cul de Sac, Cay Hill & east'),
]
AREA_ORDER = [a for _, a in AREAS] + ['Around the island']

# what a job asks for, found in title + notes
NEEDS = [
    (r"driver'?s? license|needs license|driving experience", "Driver's license"),
    (r'police record', 'Police record'),
    (r'passport|dutch id|citizen|nationality', 'ID or passport'),
    (r'degree|bachelor|diploma|acca|nursing|cert|pharmacist|licensed', 'Diploma or certificate'),
    (r'\d+\s*(?:\+\s*)?yrs?|\d+ years|exp required|senior|experience required', 'Experience'),
    (r'training given|paid training|trainee', 'Training given'),
]

def usd_month(raw):
    """(low, high) US$/month, or None when no number. 173 h/month, 4.33 weeks/month."""
    s = raw.lower().replace(',', '')
    nums = [float(x) for x in re.findall(r'\d+(?:\.\d+)?', s)]
    if not nums or 'commission per' in s:
        return None
    lo, hi = nums[0], (nums[1] if len(nums) > 1 and '-' in s else nums[0])
    mult = EUR if '€' in s else 1
    if 'week' in s:
        mult *= 4.33
    elif 'hr' in s or 'hour' in s or hi < 60:   # bare small numbers are hourly ("$7")
        mult *= HOURS
    return round(lo * mult), round(hi * mult)

PHONE = re.compile(r'(?:\+1[ -]?)?\(?721\)?[ -]?\d{3}[ -]?\d{4}|\b5\d{2}-\d{4}\b')
EMAIL = re.compile(r'[\w.+-]+@[\w-]+\.[a-z.]+', re.I)
SITE = re.compile(r'(?<![@/\w.:])((?:[a-z0-9-]+\.)+(?:com|sx|org|net|nl|io|gov|fr|cw)(?:/[\w./%#?=&+-]*)?)')

def actions(text):
    """Contact buttons found in free text: [(label, href, shown text)]. Hrefs use fixed schemes only."""
    out = []
    for m in EMAIL.finditer(text):
        out.append(('Email', 'mailto:' + m.group(0), m.group(0)))
    for m in PHONE.finditer(text):
        d = re.sub(r'\D', '', m.group(0))
        d = '1721' + d if len(d) == 7 else '1' + d if len(d) == 10 else d
        if len(d) != 11:
            continue
        if re.search(r'whatsapp|text', text[max(0, m.start() - 30):m.start()], re.I):
            out.append(('WhatsApp', f'https://wa.me/{d}', m.group(0)))
        else:
            out.append(('Call', f'tel:+{d}', m.group(0)))
    for m in SITE.finditer(EMAIL.sub('', text)):
        out.append(('Website', 'https://' + m.group(1), m.group(1)))
    return out

def leftover(text, acts):
    """Apply text minus the contacts already shown as buttons (e.g. 'walk in at the marina')."""
    for _, _, s in acts:
        text = text.replace(s, '')
    text = re.sub(r'\b(WhatsApp|text|call|email)\b\s*(?=$|[(·,/])', '', text, flags=re.I)
    text = re.sub(r'\(\s*\)', '', text)
    parts = [p.strip(' ,/-') for p in re.split(r'\s*[·/]\s*', text)]
    return ' · '.join(p for p in parts if len(p) > 2)

def status(r):
    """Plain-words status: (label, css class)."""
    s, f = r['status'].lower(), r['flags'].lower()
    if 'closed' in s: return 'Closed: watch for the next round', 'closed'
    if 'days old' in f: return 'Old post: check it is still open', 'old'
    if s.startswith('open?'): return 'Probably hiring: check first', 'maybe'
    if s.startswith('open application') or 'not posting' in s or 'rolling' in s:
        return 'Not advertising: send your CV anyway', 'ask'
    if 'periodic' in s: return 'Hires in rounds: ask when the next one is', 'ask'
    if 'future' in s: return 'Opening soon', 'ask'
    if 'seasonal' in s: return 'Hires each school year', 'ask'
    return 'Hiring now', 'open'

def area(r):
    a = r['area'].lower()
    return next((v for p, v in AREAS if re.search(p, a)), 'Around the island')

def needs(r):
    t = (r['title'] + ' ' + r['flags']).lower()
    return [v for p, v in NEEDS if re.search(p, t)]

def job_id(r):
    return 'j-' + hashlib.sha1((r['title'] + '|' + r['employer']).encode()).hexdigest()[:8]

def icon(name):
    svg = (D / 'icons' / f'{name}.svg').read_text()
    svg = re.sub(r'<!--.*?-->', '', svg, flags=re.S).strip()
    # downloaded files: only plain shapes may be inlined
    assert not re.search(r'<script|\son\w+=|href|<foreignObject|<image', svg, re.I), name
    return svg.replace('<svg', '<svg aria-hidden="true" focusable="false"', 1)

def validate(rows, order):
    """Reject rows that would break the page or smuggle markup/links."""
    for i, r in enumerate(rows, 2):
        assert all(r.get(c) is not None for c in COLS), f'line {i}: missing column'
        assert r['title'] and r['employer'] and r['cat'], f'line {i}: empty title/employer/cat'
        for c in COLS:
            assert not re.search(r'[\x00-\x08\x0b-\x1f<>]|javascript:|data:', r[c], re.I), f'line {i}: bad text in {c}'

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
    assert area({'area': 'Airport, Simpson Bay'}) == 'Simpson Bay, Maho & airport'
    assert needs({'title': 'Patrol Officer', 'flags': "needs driver's license; nights"}) == ["Driver's license"]
    try:
        validate([dict.fromkeys(COLS, 'x') | {'apply': '<script>'}], [])
        raise SystemExit('validate let markup through')
    except AssertionError:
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
        how = 'at 173 hours a month' if not re.search(r'/\s*mo|month|maand|week', s) else 'converted to US$'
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
    q = ' '.join([r['title'], emp, r['area'], r['_name'], r['_roles'], ' '.join(need)]).lower()
    more = (f'<p>{e(r["flags"])}</p>' if r['flags'] else '') + f'<p>Seen {e(r["posted"])} on {e(r["source"])}.</p>'
    return (f'<article class="card" id="{jid}" tabindex="-1" data-st="{st}" data-rank="{RANK[st]}" data-payv="{payv}"'
            f' data-area="{e(area(r))}" data-q="{e(q)}">'
            f'<p class="badge">{lab}</p><h3>{e(r["title"])}</h3>'
            f'<p class="emp">{e(emp)}<span>{e(r["area"])}</span></p>{pay}'
            + (f'<ul class="needs" aria-label="What you need">{"".join(f"<li>{e(n)}</li>" for n in need)}</ul>' if need else '')
            + f'<div class="how"><p class="how-h">How to apply</p>{btns}' + (f'<p class="how-t">{e(rest)}</p>' if rest else '') + '</div>'
            + f'<details class="more"><summary>More details</summary>{more}</details>'
            + f'<div class="acts"><button type="button" class="save" data-id="{jid}" aria-pressed="false">Save</button>'
            f'<button type="button" class="share" data-id="{jid}" data-title="{e(r["title"] + " (" + emp + ")")}">Share</button></div></article>')

def main():
    selftest()
    rows = list(csv.DictReader(open(D / 'data/jobs.tsv', encoding='utf-8'), delimiter='\t'))
    order = [g[0] for g in GROUPS]
    validate(rows, order)
    for r in rows:
        p = usd_month(r['pay_raw']) if r['pay_raw'] else None
        r['usd_low'], r['usd_high'] = p if p else ('', '')
        r['sort'] = sum(p) / 2 if p else -1
        r['cat'] = r['cat'] if r['cat'] in order else 'Other'
        g = GROUPS[order.index(r['cat'])]
        r['_name'], r['_roles'] = g[1], g[2]
    # old/closed posts last; then best pay; then "hiring now" first
    rows.sort(key=lambda r: (order.index(r['cat']), RANK[status(r)[1]] == 2, -r['sort'], RANK[status(r)[1]], r['title']))
    ids = [job_id(r) for r in rows]
    assert len(ids) == len(set(ids)), 'duplicate job (same title + employer)'
    with open(D / 'jobs.csv', 'w', newline='', encoding='utf-8') as f:
        w = csv.DictWriter(f, COLS[:5] + ['usd_low', 'usd_high'] + COLS[5:], extrasaction='ignore')
        w.writeheader()
        # spreadsheet apps run cells starting with = + - @ as formulas
        w.writerows({k: ("'" + v if isinstance(v, str) and v[:1] in '=+-@' else v) for k, v in r.items()} for r in rows)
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
    out = (tpl.replace('{{COUNT}}', str(len(rows))).replace('{{EMP}}', str(emp))
              .replace('{{HIRING}}', str(sum(1 for r in rows if status(r)[1] == 'open')))
              .replace('{{DATE}}', date.today().strftime('%-d %B %Y'))
              .replace('{{AREAS}}', areas).replace('{{TILES}}', ''.join(tiles)).replace('{{SECTIONS}}', ''.join(secs)))
    assert '{{' not in out, 'unfilled placeholder'
    (D / 'index.html').write_text(out, encoding='utf-8')
    print(len(rows), 'rows,', emp, 'employers -> index.html, jobs.csv')

if __name__ == '__main__':
    main()
