#!/usr/bin/env python3
"""Build index.html + jobs.csv from data/jobs.tsv. Pay normalized to US$/month, sorted high to low per category."""
import csv, html, re
from datetime import date
from pathlib import Path

D = Path(__file__).parent
EUR = 1 / 0.92   # US$ per €
HOURS = 173      # hours per month for hourly pay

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

def linkify(text):
    """Escape, then turn emails, domains and phone numbers into links."""
    t = html.escape(text)
    t = re.sub(r'\b([\w.+-]+@[\w-]+\.[\w.]+)', r'<a href="mailto:\1">\1</a>', t)
    t = re.sub(r'(?<![@/\w.:])((?:[a-z0-9-]+\.)+(?:com|sx|org|net|nl|io|gov|fr|cw)(?:/[^\s·<]*)?)',
               r'<a href="https://\1" rel="noopener">\1</a>', t)
    def phone(m):
        digits = re.sub(r'\D', '', m.group(0))
        if len(digits) == 7:            # local number: add +1 721
            digits = '1721' + digits
        elif len(digits) == 10:         # 721xxxxxxx: add country code
            digits = '1' + digits
        if len(digits) != 11:
            return m.group(0)
        wa = re.search(r'whatsapp|text', t[max(0, m.start() - 30):m.start()], re.I)
        href = f'https://wa.me/{digits}' if wa else f'tel:+{digits}'
        return f'<a href="{href}" rel="noopener">{m.group(0)}</a>'
    return re.sub(r'(?:\+1[ -]?)?\(?721\)?[ -]?\d{3}[ -]?\d{4}|\b5\d{2}-\d{4}\b', phone, t)

def selftest():
    assert usd_month('$2500/mo') == (2500, 2500)
    assert usd_month('$8-12/hr') == (1384, 2076)
    assert usd_month('€4132-6275/mo')[0] == 4491
    assert usd_month('€45.40/week') == (214, 214)
    assert usd_month('to be discussed') is None
    assert 'mailto:hr@x.com' in linkify('hr@x.com')
    assert 'https://wa.me/17215868143' in linkify('WhatsApp +1 721 586-8143')
    assert 'https://wa.me/17215882509' in linkify('text 588-2509')
    assert 'wa.me/17215269169' in linkify('WhatsApp Eliane 721-526-9169')
    assert 'tel:+17215420120' in linkify('Network, +1 721 542 0120')
    assert 'href="https://worksxm.com"' in linkify('worksxm.com')
    assert linkify('a@smdf.sx').count('<a ') == 1

ORDER = ['Airport & Aviation', 'Hotel & Front Desk', 'Tourism & Activities', 'Office, Admin & Finance',
         'Sales & Marketing', 'Retail & Sales', 'Transport & Logistics', 'Security', 'Government & Public',
         'Marine & Yachting', 'Bar, Restaurant & Kitchen', 'Trades & Technical', 'Healthcare & Social', 'Education', 'Other']

def main():
    selftest()
    rows = list(csv.DictReader(open(D / 'data/jobs.tsv'), delimiter='\t'))
    for r in rows:
        p = usd_month(r['pay_raw']) if r['pay_raw'] else None
        r['usd_low'], r['usd_high'] = p if p else ('', '')
        r['sort'] = sum(p) / 2 if p else -1
    rows.sort(key=lambda r: (ORDER.index(r['cat']) if r['cat'] in ORDER else 99, -r['sort'], r['title']))
    cols = ['cat', 'title', 'employer', 'area', 'pay_raw', 'usd_low', 'usd_high', 'status', 'posted', 'source', 'apply', 'flags']
    with open(D / 'jobs.csv', 'w', newline='') as f:
        w = csv.DictWriter(f, cols, extrasaction='ignore'); w.writeheader(); w.writerows(rows)
    e = html.escape
    secs, nav = [], []
    for cat in ORDER:
        rs = [r for r in rows if r['cat'] == cat]
        if not rs:
            continue
        cid = re.sub(r'\W+', '-', cat.lower()).strip('-')
        nav.append(f'<a href="#{cid}">{e(cat)} <span>{len(rs)}</span></a>')
        trs = []
        for r in rs:
            if r['usd_low'] != '':
                pay = f"${int(r['usd_low']):,}" + (f"–{int(r['usd_high']):,}" if r['usd_high'] != r['usd_low'] else '')
            else:
                pay = 'Ask employer'
            stale = 'days old' in r['flags'] or 'closed' in r['status']
            trs.append(f"<tr{' class=stale' if stale else ''}><td class=pay>{pay}<small>{e(r['pay_raw']) or 'not public'}</small></td>"
                       f"<td><b>{e(r['title'])}</b><small>{e(r['employer'])} · {e(r['area'])}</small></td>"
                       f"<td>{e(r['status'])}<small>{e(r['posted'])} · {linkify(r['source'])}</small></td>"
                       f"<td>{linkify(r['apply'])}<small>{e(r['flags'])}</small></td></tr>")
        secs.append(f'<section id="{cid}"><h2>{e(cat)} <span>{len(rs)}</span></h2><table><thead><tr><th>US$/month</th><th>Job</th><th>Status</th><th>How to apply · notes</th></tr></thead><tbody>{"".join(trs)}</tbody></table></section>')
    tpl = (D / 'template.html').read_text()
    emp = len({r['employer'] for r in rows if 'NESC login' not in r['employer']})
    out = (tpl.replace('{{COUNT}}', str(len(rows))).replace('{{EMP}}', str(emp))
              .replace('{{PAID}}', str(sum(1 for r in rows if r['usd_low'] != '')))
              .replace('{{DATE}}', date.today().strftime('%-d %b %Y'))
              .replace('{{NAV}}', ''.join(nav)).replace('{{SECTIONS}}', ''.join(secs)))
    (D / 'index.html').write_text(out)
    print(len(rows), 'rows,', emp, 'employers -> index.html, jobs.csv')

if __name__ == '__main__':
    main()
