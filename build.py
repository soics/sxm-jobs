#!/usr/bin/env python3
"""Build index.html + jobs.csv from data/jobs.tsv. Pay normalized to US$/month, sorted high to low per group."""
import csv, html, re
from datetime import date
from pathlib import Path

D = Path(__file__).parent
EUR = 1 / 0.92   # US$ per €
HOURS = 173      # hours per month for hourly pay
e = html.escape

# Data category -> (plain name, example roles). Order = tile order.
GROUPS = [
    ('Airport & Aviation', 'Airport & planes', 'Check-in, passenger service, greeter, ramp, cargo, air traffic control'),
    ('Hotel & Front Desk', 'Hotels & guests', 'Front desk, concierge, bellman, guest services, housekeeping'),
    ('Marine & Yachting', 'Boats, ocean & diving', 'Dive guide, Sea Trek, yacht crew, marine mechanic, sailing instructor'),
    ('Trades & Technical', 'Mechanic, maintenance & building', 'Car and diesel mechanic, AC tech, electrician, construction, IT tech'),
    ('Office, Admin & Finance', 'Office, bank & money', 'Admin, clerk, bank teller, accounting, HR, customer service'),
    ('Tourism & Activities', 'Tours, casinos & fun', 'Tour guide, excursion crew, casino host or dealer, youth leader'),
    ('Transport & Logistics', 'Driving, delivery & warehouse', 'Driver, delivery, warehouse, dispatcher, car rental counter'),
    ('Security', 'Security', 'Security officer, patrol, command center, campus patrol'),
    ('Government & Public', 'Government, police & coast guard', 'Police, customs, immigration, Coast Guard, Marechaussee'),
    ('Retail & Sales', 'Shops & stores', 'Cashier, sales associate, jewelry sales, store supervisor'),
    ('Sales & Marketing', 'Sales & marketing', 'Sales rep, account manager, marketing, social media'),
    ('Bar, Restaurant & Kitchen', 'Food, bars & kitchens', 'Bartender, cook, chef, server, kitchen helper'),
    ('Healthcare & Social', 'Health & caring', 'Nursing, pharmacy, therapy, social work, lab'),
    ('Education', 'Teaching & school', 'Teacher, faculty, proctor, school staff'),
    ('Other', 'Other jobs', 'Everything else'),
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
EMAIL = re.compile(r'[\w.+-]+@[\w-]+\.[\w.]+')
SITE = re.compile(r'(?<![@/\w.:])((?:[a-z0-9-]+\.)+(?:com|sx|org|net|nl|io|gov|fr|cw)(?:/[^\s·]*)?)')

def actions(text):
    """Contact buttons found in free text: [(label, href, shown text)]."""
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

def status(r):
    """Plain-words status: (label, css class)."""
    s, f = r['status'].lower(), r['flags'].lower()
    if 'closed' in s: return 'Closed: watch for the next round', 'st-closed'
    if 'days old' in f: return 'Old post: check it is still open', 'st-old'
    if s.startswith('open?'): return 'Probably hiring: check first', 'st-maybe'
    if s.startswith('open application') or 'not posting' in s or 'rolling' in s:
        return 'Not advertising: send your CV anyway', 'st-ask'
    if 'periodic' in s: return 'Hires in rounds: ask when the next one is', 'st-ask'
    if 'future' in s: return 'Opening soon', 'st-ask'
    if 'seasonal' in s: return 'Hires each school year', 'st-ask'
    return 'Hiring now', 'st-open'

def leftover(text, acts):
    """Apply text minus the contacts already shown as buttons (e.g. 'walk in at the marina')."""
    for _, _, s in acts:
        text = text.replace(s, '')
    text = re.sub(r'\b(WhatsApp|text|call|email)\b\s*(?=$|[(·,/])', '', text, flags=re.I)
    text = re.sub(r'\(\s*\)', '', text)
    parts = [p.strip(' ,/-') for p in re.split(r'\s*[·/]\s*', text)]
    return ' · '.join(p for p in parts if len(p) > 2)

def selftest():
    assert usd_month('$2500/mo') == (2500, 2500)
    assert usd_month('$8-12/hr') == (1384, 2076)
    assert usd_month('€4132-6275/mo')[0] == 4491
    assert usd_month('€45.40/week') == (214, 214)
    assert usd_month('to be discussed') is None
    a = actions('HR@x.com / WhatsApp +1 721 586-8143 · call 542-0640 · worksxm.com')
    assert [x[0] for x in a] == ['Email', 'WhatsApp', 'Call', 'Website'], a
    assert a[1][1] == 'https://wa.me/17215868143' and a[2][1] == 'tel:+17215420640'
    assert actions('WhatsApp Eliane 721-526-9169')[0][1] == 'https://wa.me/17215269169'
    assert [x[0] for x in actions('info@smdf.sx')] == ['Email']
    t = 'HR@x.com / Cannegieter Street #71'
    assert leftover(t, actions(t)) == 'Cannegieter Street #71'
    assert status({'status': 'open (NESC)', 'flags': ''})[0] == 'Hiring now'
    assert status({'status': 'open?', 'flags': '~178 days old'})[1] == 'st-old'

def card(r):
    acts = actions(r['apply'])
    btns = ''.join(f'<a class="btn b-{l.lower()}" href="{e(h)}" rel="noopener">{l}<small>{e(s)}</small></a>' for l, h, s in acts)
    rest = leftover(r['apply'], acts) or ('' if acts else 'Ask at the business')
    p = usd_month(r['pay_raw']) if r['pay_raw'] else None
    if p:
        pay = f"${p[0]:,}" + (f"–{p[1]:,}" if p[1] != p[0] else '') + ' a month'
        pay += f"<small>posted as {e(r['pay_raw'])}</small>"
    else:
        pay = 'Pay not public: ask the employer'
    emp = 'Employer listed at the NESC job centre' if 'NESC login' in r['employer'] else r['employer']
    lab, cls = status(r)
    return (f'<article class="card {cls}"><span class="st">{lab}</span><h3>{e(r["title"])}</h3>'
            f'<p class="emp">{e(emp)}<span>{e(r["area"])}</span></p>'
            f'<p class="pay{"" if p else " none"}">{pay}</p>'
            + (f'<p class="note">Good to know: {e(r["flags"])}</p>' if r['flags'] else '')
            + f'<div class="how"><b>How to apply</b>{btns}' + (f'<p>{e(rest)}</p>' if rest else '') + '</div>'
            + f'<p class="src">Seen {e(r["posted"])} on {e(r["source"])}</p></article>')

def main():
    selftest()
    rows = list(csv.DictReader(open(D / 'data/jobs.tsv'), delimiter='\t'))
    order = [g[0] for g in GROUPS]
    for r in rows:
        p = usd_month(r['pay_raw']) if r['pay_raw'] else None
        r['usd_low'], r['usd_high'] = p if p else ('', '')
        r['sort'] = sum(p) / 2 if p else -1
        r['cat'] = r['cat'] if r['cat'] in order else 'Other'
    # best pay first; among unpaid, "hiring now" first
    rows.sort(key=lambda r: (order.index(r['cat']), -r['sort'], status(r)[1] != 'st-open', r['title']))
    cols = ['cat', 'title', 'employer', 'area', 'pay_raw', 'usd_low', 'usd_high', 'status', 'posted', 'source', 'apply', 'flags']
    with open(D / 'jobs.csv', 'w', newline='') as f:
        w = csv.DictWriter(f, cols, extrasaction='ignore'); w.writeheader(); w.writerows(rows)
    tiles, secs = [], []
    for cat, name, roles in GROUPS:
        rs = [r for r in rows if r['cat'] == cat]
        if not rs:
            continue
        cid = re.sub(r'\W+', '-', cat.lower()).strip('-')
        hiring = sum(1 for r in rs if status(r)[1] == 'st-open')
        tiles.append(f'<a class="tile" href="#{cid}"><b>{e(name)}</b><span>{e(roles)}</span><em>{len(rs)} jobs · {hiring} hiring now</em></a>')
        secs.append(f'<section id="{cid}" class="grp"><div class="gh"><a class="back" href="#top">← All types of work</a><h2>{e(name)}</h2>'
                    f'<p>{e(roles)}. Best pay first.</p></div><div class="cards">{"".join(card(r) for r in rs)}</div></section>')
    tpl = (D / 'template.html').read_text()
    emp = len({r['employer'] for r in rows if 'NESC login' not in r['employer']})
    out = (tpl.replace('{{COUNT}}', str(len(rows))).replace('{{EMP}}', str(emp))
              .replace('{{HIRING}}', str(sum(1 for r in rows if status(r)[1] == 'st-open')))
              .replace('{{DATE}}', date.today().strftime('%-d %b %Y'))
              .replace('{{TILES}}', ''.join(tiles)).replace('{{SECTIONS}}', ''.join(secs)))
    (D / 'index.html').write_text(out)
    print(len(rows), 'rows,', emp, 'employers -> index.html, jobs.csv')

if __name__ == '__main__':
    main()
