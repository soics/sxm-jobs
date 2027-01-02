// Load deferred scripts in order: per-language SXMJ_STRINGS, data/routes.js, travel.js, app.js.
// The body declares data-side="nl|fr" and data-view="home|list|places|job|business|saved".
// Keep the prototype selectors. Use #status and #results for saved jobs and data-pagination on static paging.
// Detail pages provide an empty data-journey element with data-district and optional data-lat and data-lon.
'use strict';
(() => {
  const $ = (s) => document.querySelector(s);
  const all = (s) => [...document.querySelectorAll(s)];
  const LANGS = ['en','fr','es','nl','ht'];   // the order of build.py's LANGS
  const lang = LANGS.includes(document.documentElement.lang) ? document.documentElement.lang : 'en';
  // Numbers as build.py's digits() writes them. Browsers know little about Haitian Creole.
  const locale = { fr:'fr-FR', es:'es-PR', nl:'nl-NL' }[lang] || 'en-US';
  // For ten minutes after a release a browser may still hold one older file beside the new ones: a missing word or function may not stop the page.
  const strings = self.SXMJ_STRINGS;
  function text(key, values = {}) {
    return (strings[key] ?? '').replace(/\{(\w+)\}/g, (_, k) => values[k]);
  }
  function node(tag, label, cls) {
    const el = document.createElement(tag);
    if (label != null) el.textContent = label;
    if (cls) el.className = cls;
    return el;
  }
  let framed = true;
  try { framed = top.location.origin !== location.origin; } catch { /* Cross-origin frame. */ }
  if (framed) {
    const a = node('a', strings?.open_site || 'Open SXM Job Hunter');
    a.href = location.href;
    a.target = '_top';
    a.rel = 'noopener';
    document.body.replaceChildren(a);
    return;
  }
  const legacy = self.SXMJ_LEGACY?.[location.hash.slice(1)];
  if (typeof legacy === 'string') {
    const target = new URL(legacy, location.href);
    if (target.origin === location.origin && target.href !== location.href) {
      location.replace(target.href);
      return;
    }
  }
  if (!strings) return;
  const root = new URL('.', document.currentScript.src);
  const page = document.body.dataset;
  const side = page.side === 'fr' ? 'fr' : 'nl';
  const slug = (code) => code === 'fr' ? 'saint-martin' : 'sint-maarten';
  const local = (path) => new URL(lang + '/' + path + '/', root).href;
  const places = page.view === 'places' || !!$('.tabs a:nth-child(2)[aria-current]');
  const savedPage = page.view === 'saved';
  // About, Privacy, Terms and the guide belong to both sides: they keep the one the visitor came from.
  try {
    if (['saved', 'guide', 'error'].includes(page.view)) { const last = localStorage.getItem('sxmjobs.side'); if (last) $(`.sides a[href*="/${slug(last)}/"]`)?.setAttribute('aria-current', 'true');
      if (last === 'fr') for (const a of all('.brand,.back,.foot-fly')) a.href = a.href.replace('/sint-maarten/', '/saint-martin/');   // these pages are built once, for the Dutch side
    }
    else localStorage.setItem('sxmjobs.side', side);
  } catch { /* no storage: neither side is marked */ }
  const results = $('#results');
  const status = $('#status');
  const search = $('.search input');
  const origin = $('#origin');
  const notice = node('div', '', 'notice');
  notice.setAttribute('role', 'status');
  document.body.prepend(notice);
  let timer;
  function announce(key) {
    clearTimeout(timer);
    notice.textContent = text(key);
    timer = setTimeout(() => { notice.textContent = ''; }, 6000);
  }

  const savedKey = 'sxmjobs.saved', originKey = 'sxmjobs.origin';
  let saved = new Set(), from = '', memoryOnly = false;
  function storageFailed() {
    memoryOnly = true;
    announce('storage');
  }
  function readStorage() {
    if (memoryOnly) return;
    try {
      from = localStorage.getItem(originKey) || '';
      const ids = JSON.parse(localStorage.getItem(savedKey) || '[]');
      saved = new Set(Array.isArray(ids) ? ids.filter(id => typeof id === 'string')
        .map(id => id.replace(/^j-/, '').replace('df64fd5e', '7beaae29').replace('09ed5756', '398b0a8f').replace('0b65a13e', '8e4909e2').replace('25b49307', 'f2cc1514')).filter(id => /^[a-f0-9]{8}$/.test(id)) : []);
    } catch (e) {
      if (e instanceof SyntaxError) saved.clear();
      else memoryOnly = true;   // said when something is saved, not on arrival
    }
  }
  function write(key, value) {
    try {
      if (memoryOnly) return announce('storage');
      if (value) localStorage.setItem(key, value);
      else localStorage.removeItem(key);
    } catch { storageFailed(); }
  }
  // The island's clock and its sun: on the home page and at the foot of every page.
  const spots = [$('.now'), $('.foot-now')].filter(Boolean);
  // Started when one of them comes near, so it costs nothing while the page loads.
  if (spots.length) { const near = new IntersectionObserver(entries => {
    if (!entries.some(e => e.isIntersecting)) return;
    near.disconnect();
    // Always 5:45 PM, never 17:45, in every language.
    const at = (date, zone) => new Intl.DateTimeFormat('en-US', { hour:'numeric', minute:'2-digit', timeZone:zone }).format(date);
    const clock = $('#clock'), sky = $('.now-sun');
    let shown = '';
    const tick = () => {
      const time = at(new Date(), 'America/Lower_Princes'), { now, rise, set } = self.sxmSun(), day = now >= rise && now < set;
      if (time === shown) return;
      $('#island-time').textContent = time;
      $('#island-sunset').textContent = at(new Date(set * 6e4), 'UTC');
      if (clock) {
        // Every figure on its own flap; only the ones that change turn over.
        const old = shown.padStart(time.length);
        if (clock.children.length !== time.length) clock.replaceChildren(...[...time].map(c => node('span', c)));
        else [...time].forEach((c, k) => { if (c === old[k]) return; const flap = node('span', c); flap.className = 'turn'; clock.children[k].replaceWith(flap); });
        const label = sky.querySelector('small'), gone = day ? (now - rise) / (set - rise) : ((now - set + 1440) % 1440) / (1440 - set + rise);
        label.dataset.day ??= label.textContent;
        label.textContent = day ? label.dataset.day : label.dataset.night;
        sky.querySelector('b').textContent = at(new Date((day ? set : rise) * 6e4), 'UTC');
        sky.classList.toggle('night-sky', !day);
        sky.style.setProperty('--gone', gone.toFixed(4));
      }
      shown = time;
    };
    tick(); setInterval(tick, 1000);
  }, { rootMargin:'400px' }); for (const spot of spots) near.observe(spot); }
  const footer = $('.foot-base');
  if (footer) {
    const label = node('label', text('appearance'));
    const picker = node('select');
    picker.id = 'appearance';
    for (const value of ['dark', 'light', 'system']) picker.add(new Option(text(value), value));
    const setTheme = value => {
      picker.value = value === 'light' || value === 'system' ? value : 'dark';
      document.documentElement.dataset.theme = picker.value;
      self.sxmBar?.(picker.value);
      const look = $('.look');
      if (look) { look.setAttribute('aria-label', look.title + ': ' + text('light')); look.setAttribute('aria-pressed', String(isLight())); }
    };
    const isLight = () => { const theme = document.documentElement.dataset.theme; return theme === 'light' || theme === 'system' && matchMedia('(prefers-color-scheme: light)').matches; };
    try { setTheme(localStorage.getItem('sxmjobs.theme')); }
    catch { setTheme('dark'); }
    picker.addEventListener('change', () => {
      setTheme(picker.value);
      write('sxmjobs.theme', picker.value === 'dark' ? '' : picker.value);
    });
    addEventListener('storage', e => {
      if (!e.key || e.key === 'sxmjobs.theme') setTheme(e.newValue);
    });
    label.append(picker);
    footer.prepend(label);
    $('.look')?.addEventListener('click', () => {
      picker.value = isLight() ? 'dark' : 'light';
      picker.dispatchEvent(new Event('change'));
    });
  }
  function stamp(el) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add('stamp');
    el.addEventListener('animationend', () => el.classList.remove('stamp'), { once:true });
  }
  function paintSaved() {
    for (const button of all('[data-save]')) {
      const on = saved.has(button.dataset.save);
      const title = button.closest('article')?.querySelector('h3,h1')?.textContent;
      button.disabled = false;
      button.textContent = text(!on ? 'save' : savedPage ? 'remove' : 'saved');
      button.setAttribute('aria-pressed', String(on));
      button.setAttribute('aria-label', [button.textContent, title].filter(Boolean).join(' '));
    }
    const badge = $('#saved-n');
    if (badge && badge.textContent !== String(saved.size)) {
      badge.textContent = saved.size;
      if (document.documentElement.classList.contains('js')) stamp(badge);
    }
  }
  readStorage();
  paintSaved();
  document.addEventListener('click', async event => {
    const button = event.target.closest('[data-save],[data-share],[data-copy]');
    if (!button) return;
    if (button.hasAttribute('data-copy')) {
      const message = [...button.closest('details').querySelectorAll('p')].map(p => p.textContent).join('\n\n');
      try { await navigator.clipboard.writeText(message); announce('message_copied'); }
      catch { window.prompt(text('copy_message'), message); }
      return;
    }
    if (button.hasAttribute('data-share')) {
      const url = location.origin + location.pathname;
      try {
        if (navigator.share) return await navigator.share({ title: document.title, url });
      } catch (e) { if (e.name === 'AbortError') return; }
      try { await navigator.clipboard.writeText(url); announce('copied'); }
      catch { window.prompt(text('copy'), url); }
      return;
    }
    const id = button.dataset.save;
    if (!/^[a-f0-9]{8}$/.test(id)) return;
    readStorage();
    if (!saved.delete(id)) saved.add(id);
    write(savedKey, JSON.stringify([...saved]));
    paintSaved();
    stamp(button);
    if (savedPage && results) render(true);
  });
  for (const button of all('[data-share]')) button.disabled = false;

  const travel = self.SXMJ_TRAVEL;
  const districts = new Map((self.SXMJ_ROUTES?.districts || []).map(d => [d[0], d[1]]));
  const routes = new Map((self.SXMJ_ROUTES?.routes || []).map(r => [r[0], r[1]]));
  const formatter = new Map();
  function amount(n, currency) {
    if (!currency) return String(n);
    const cents = n % 1 ? 2 : 0, key = currency + cents;
    if (!formatter.has(key)) formatter.set(key, new Intl.NumberFormat(locale, { style: 'currency', currency, currencyDisplay: 'code', minimumFractionDigits: cents, maximumFractionDigits: cents }));
    return formatter.get(key).format(n).replace(/^USD\s/, 'US$').replace('USD', 'US$').replace(/^EUR\s/, '€').replace('EUR', '€');
  }
  const count = (kind, n) => text(kind + (n === 1 || (!n && locale.startsWith('fr')) ? '_one' : '_many'), { n: n.toLocaleString(locale) });
  const join = (...parts) => parts.filter(Boolean).join(', ');
  const trips = new Map();
  function journey(district, biz) {
    if (!travel || !districts.has(from)) return null;
    if (!trips.has(district)) trips.set(district, travel.buses(from, district));
    // Without the exact spot, the middle of its district stands in for it.
    const exact = biz.lat != null && biz.lat !== '';
    const [lat, lon] = exact ? [biz.lat, biz.lon] : travel.centre(district) || [];
    const road = travel.road(from, lat, lon);
    return { ...trips.get(district), exact, km: road ? road.km : travel.km(from, lat, lon), min: road?.min };
  }
  function tripText(trip) {
    if (!trip.exact && trip.n === 0) return text('same');   // somewhere in that district: a distance would be made up
    const bus = trip.n == null ? text('route_unknown') : trip.n ? count('bus', trip.n) : text('same');
    const near = trip.min && trip.km <= 3 && text('walk', { min: Math.max(1, Math.round(trip.km * 13)) });
    const n = trip.km?.toLocaleString(locale, { maximumFractionDigits: 1 });
    // A few minutes away: nobody drives that.
    const km = trip.km == null ? text('distance_unknown') : trip.km < .6 && near ? near : join(text(trip.min ? 'km_road' : 'km', { n, min: trip.min }), near);
    return join(km, (!trip.exact && trip.km != null || trip.n != null && !trip.verified) && text('estimate'), bus,
      trip.n > 0 && trip.fare != null && text('fare', { fare: amount(trip.fare * 2, trip.currency) }))
      .replace(/, \p{Lu}(?=\p{Ll})/gu, c => c.toLowerCase());   // one line, one capital
  }
  function detailTravel() {
    const box = $('[data-journey]');
    if (!box) return;
    const trip = journey(box.dataset.district, box.dataset);
    box.replaceChildren();
    if (!trip) return;
    if (trip.n > 0) {
      const line = node('div', districts.get(from), 'route changed');
      line.append(node('span', '', 'track'), districts.get(box.dataset.district));
      box.append(line);
    } else box.append(node('p', text('from', { area: districts.get(from) })));
    box.append(node('p', tripText({ ...trip, fare: null })));
    if (trip.n > 0) {   // each bus with its fare and where to change, then what a working day costs
      const list = node('ol', '', 'legs'), stop = id => id === 'cul-de-sac' ? 'Bush Road' : districts.get(id), sums = new Map();
      for (const [route, a, b, fare, currency] of trip.legs) {
        list.append(node('li', join(text('leg', { route: routes.get(route).match(/^Route \d+/)?.[0] ?? 'Bus', from: stop(a), to: stop(b) }), fare == null ? text('fare_unknown') : amount(fare, currency))));
        sums.set(currency, fare == null ? NaN : (sums.get(currency) ?? 0) + fare * 2);
      }
      box.append(list);
      if (trip.known) box.append(node('p', text('fare_day', { fare: [...sums].map(([c, n]) => amount(n, c)).join(' + ') }), 'day'));
      if (sums.has('USD')) box.append(node('p', text('bus_late'), 'meta'));
    }
    if (box.dataset.to) {
      const start = travel.centre(from), way = node('a', text('directions'), 'map-link');
      way.href = 'https://www.google.com/maps/dir/?api=1&origin=' + start.join(',') + '&destination=' + encodeURIComponent(box.dataset.to);
      way.rel = 'noreferrer';
      box.append(way);
    }
  }
  function setOrigin() {
    trips.clear();
    if (origin) {
      origin.value = from;
      if (!origin.value) origin.value = '';
      const disabled = !travel || !districts.has(from);
      for (const el of all('#distance,#buses,#unknown,#sort option[value="nearest"]')) el.disabled = disabled;
      if (disabled && $('#sort')?.value === 'nearest') $('#sort').selectedIndex = 0;
    }
    detailTravel();
    roads();
  }
  // The road distances for this starting point; the straight line stands in until they arrive.
  function roads() {
    const area = from;
    if (!travel || !districts.has(area) || self.SXMJ_ROADS?.[area]) return;
    Promise.all(['cells', area].map(name => name in (self.SXMJ_ROADS || {}) ? 0 : fetchScript('data/roads/' + name + '.js')))
      .then(() => { if (from !== area) return; detailTravel(); if (results) render(); }, () => {});
  }
  function fetchScript(path) {
    return new Promise((resolve, reject) => {
      const script = node('script');
      const timeout = setTimeout(() => { script.remove(); reject(Error('Script timeout')); }, 12000);
      script.onload = () => { clearTimeout(timeout); resolve(); };
      script.onerror = () => { clearTimeout(timeout); reject(Error('Script unavailable')); };
      script.src = new URL(path, root);
      document.head.append(script);
    });
  }
  setOrigin();
  origin?.addEventListener('change', () => {
    from = origin.value;
    write(originKey, from);
    setOrigin();
    if (!travel) announce('no_travel');
  });

  // An index is loaded only on demand. Failed downloads leave the static links usable.
  const indexes = new Map();
  function records(table) {
    return table.rows.map(row => {
      const item = {};
      table.cols.forEach((key, i) => { item[key] = row[i]; });
      return item;
    });
  }
  async function load(code) {
    if (indexes.has(code)) return indexes.get(code);
    const promise = (async () => {
      await fetchScript('data/' + slug(code) + (places ? '-places.js' : '.js'));
      const data = self.SXMJ_DATA[code];
      if (data.v !== 1 || data.side !== code) throw Error('Unsupported search index');
      const cats = new Map(data.cats.map(([id, ...names]) => [id, names]));
      const areas = new Map(data.districts.map(([id, name]) => [id, name]));
      const businesses = records(data.biz);
      for (const biz of businesses) {
        const name = biz.name;
        if (biz.id === 'employer-behind-nesc-login') biz.name = text('nesc_employer'); else if (biz.id === 'employeur-non-nomme-france-travail') biz.name = text('ft_employer');
        else if (biz.id === 'private-household-nl') biz.name = text('private_home');
        else if (biz.name.startsWith('via ')) biz.name = text('via_employer', { name:biz.name.slice(4) }); else if (biz.name.includes('(unnamed)')) biz.name = text('not_named');
        biz.hidden = name !== biz.name || /^(employe(r-behind|ur-non-nomme)|private-household)/.test(biz.id);   // stands in for an employer the ad does not name: not a place to ask
      }
      const byId = new Map(businesses.map(b => [b.id, b]));
      const listings = records(data.jobs).filter(j => j.status === 'open' || j.status === 'old');
      for (const job of listings) {
        if (Array.isArray(job.pay_raw)) job.pay_raw = job.pay_raw[LANGS.indexOf(lang)];
      }
      function prepare(item, biz) {
        const district = item.district;
        const area = areas.get(district);
        const names = cats.get(item.cat) || [];
        return { item, biz, district, area, code, currency: data.cur, cat: strings['cat_' + item.cat] || '',
          searchRow: { title:item.title || '', ask:item.ask, cat:item.cat, names:names.concat(strings['cat_' + item.cat] || []).join(' '),
            employer:biz.agency ? biz.name + ' agence intérim' : biz.name, area, hours:strings[item.hours], first:item.first } };
      }
      return { areas: [...areas.values()], jobs: listings.map(j => prepare(j, byId.get(j.biz) || {})),
        places: places ? businesses.filter(b => !b.hidden).map(b => prepare(b, b)) : [] };
    })();
    indexes.set(code, promise);
    try { return await promise; }
    catch (err) { indexes.delete(code); throw err; }
  }
  // Written like the built pages: '16 Dec 2026', '16 déc. 2026'.
  function posted(value) {
    const [, y, m, d] = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(value) || [];
    if (!y) return value || '';
    return `${d ? (lang === 'fr' && d === '01' ? '1er' : +d) + ' ' : ''}${strings.months.split(' ')[m - 1]} ${y}`;
  }

  // Said as people say it: 'yesterday', '5 days ago', then '3 Dec'. Haitian Creole has no such words in the browser and keeps the date.
  const nearDay = lang === 'ht' ? null : new Intl.RelativeTimeFormat(locale, { numeric:'auto' });
  function ago(value) {
    const days = value.length === 10 ? -daysLeft(value) : NaN, full = posted(value);
    if (nearDay && days >= 0 && days <= 14) return nearDay.format(-days, 'day');
    return days >= 0 && days < 180 ? full.replace(/ \d{4}$/, '') : full;
  }
  const upper = s => s[0].toUpperCase() + s.slice(1);
  const islandDate = new Intl.DateTimeFormat('sv-SE', { timeZone:'America/Lower_Princes' });
  function daysLeft(value) {
    return (Date.parse(value) - Date.parse(islandDate.format(new Date()))) / 86400000;
  }
  function jobStatus(item) {
    return text(item.status === 'old' ? 'old' : item.fresh ? 'hiring' : 'open_posting');
  }
  function deadline(value, label = text('open_posting')) {
    const n = daysLeft(value);
    if (n < 0) return text('closed');
    if (label === text('old')) return join(label, text('closes_on', { date:posted(value) }));
    if (n === 0) return text('closes_today');
    if (n === 1) return text('closes_tomorrow');
    if (n <= 7) return text('closes_in', { n });
    return join(label, text('closes_on', { date:posted(value) }));
  }
  function paintDeadline(el, listed = !!el.closest('.entry')) {
    // Static pages carry data-state hiring, open or old; within 7 days of the deadline the badge becomes a final call.
    const value = el.dataset.closes, days = daysLeft(value), prev = el.dataset.state;
    const base = text(prev === 'old' ? 'old' : prev === 'open' ? 'open_posting' : 'hiring');
    el.dataset.state = days < 0 ? 'closed' : prev === 'old' ? 'old' : days <= 7 ? 'urgent' : prev;
    // In a list only what is out of the ordinary is said: the deadline, not that the ad is a recent one.
    el.textContent = days < 0 ? text('closed') : listed && prev !== 'old' ? upper(days <= 7 ? deadline(value).split('. ')[0] : text('closes_on', { date:posted(value) })) : days <= 7 ?
      (prev === 'old' ? text('old') : text('final_call')) + ', ' + deadline(value) :
      join(base, text('closes_on', { date:posted(value) }));
  }

  function salary(j, currency) {
    const lo = Number.isFinite(j.lo), hi = Number.isFinite(j.hi);
    if (j.pay_raw || !lo && !hi) return j.pay_raw || text('pay_unknown');   // hourly pay stays hourly
    const sign = currency === 'EUR' ? '€' : 'US$';
    let range = (lo ? j.lo : j.hi).toLocaleString(locale);
    if (lo && hi && j.hi !== j.lo) range += '–' + j.hi.toLocaleString(locale);
    let pay = lang === 'fr' ? range + '\u00a0' + sign : sign + range;
    if (!lo || !hi) pay = text(lo ? 'from_pay' : 'to_pay', { pay });
    return text('monthly', { pay });
  }
  function row({ item, biz, area, cat, currency, trip, code }) {
    const article = node('article', null, 'entry');
    const name = places ? biz.name : item.title;
    const heading = node('h3');
    const checked = biz.trust === 'checked';
    if (!places || (biz.page ?? (checked || biz.contact))) {
      const a = node('a', name);
      a.href = local((places ? 'business/' : 'job/') + encodeURIComponent(item.id));
      if (item.title_lang && item.title_lang !== lang) a.lang = item.title_lang;   // as tongue_of() in build.py
      heading.append(a);
    } else {
      heading.textContent = name;
      article.id = 'biz-' + biz.id;
    }
    const facts = node('ul', null, 'facts');
    const state = node('p', null, 'state');
    let map;
    if (places) {
      article.classList.add('place');
      article.id = 'biz-' + biz.id;
      article.append(heading);
      const location = join(area, !$('#category')?.value && cat);
      if (location) article.append(node('p', location, 'where'));
      if (biz.ask) {   // as ask_line() in build.py
        const p = node('p'), roles = node('span', biz.ask), tongue = code === 'fr' ? 'fr' : 'en';
        if (tongue !== lang) roles.lang = tongue;
        const [before, after = ''] = text('ask', { roles:'\n' }).split('\n');
        p.append(before, roles, after);
        article.append(p);
      }
      if (biz.agency) facts.append(node('li', text('agency')));
      if (biz.jobs) facts.append(node('li', count('job', biz.jobs)));
      if (!biz.contact) facts.append(node('li', text('no_contact')));
      if (!biz.contact) {
        map = node('a', text('map'), 'map-link');
        map.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(biz.lat != null && biz.lat !== '' ? biz.lat + ',' + biz.lon : join(biz.name, area, code === 'nl' ? 'Sint Maarten' : 'Saint-Martin 97150'));
        map.rel = 'noreferrer';
      }
      state.textContent = checked && biz.checked_on ? text('checked_on', { date:posted(biz.checked_on) }) :
        text(checked ? 'checked' : 'listed');
    } else {
      article.classList.add('job');
      const button = node('button');
      button.dataset.save = item.id;
      const stub = node('div', null, 'stub');
      if (item.posted?.length >= 7) {
        const time = node('time', ago(item.posted));
        time.dateTime = item.posted;
        time.title = posted(item.posted);
        stub.replaceChildren(node('small', text('posted_date')), time);
      }
      if (stub.hasChildNodes()) article.append(stub);
      article.append(heading);
      const location = node('p', null, 'where');
      for (const part of [biz.name, area, savedPage && text(code)].filter(Boolean)) {
        if (location.childNodes.length) location.append(', ');
        location.append(node('span', part));
      }
      const pay = salary(item, currency);
      article.append(location, node('p', pay, pay === text('pay_unknown') ? 'pay unknown' : 'pay'));
      const need = item.first === 'check' ? 'entry_check' : item.needs?.find(k => Object.hasOwn(strings, k));
      if (item.unverified) facts.append(node('li', text('unverified_job')));
      if (strings[item.hours]) facts.append(node('li', text(item.hours)));
      if (need) facts.append(node('li', text(need)));
      if (item.still) facts.append(node('li', text('still_online', { date:posted(item.still) })));
      const actions = node('div', null, 'actions');
      state.classList.add('badge');
      state.dataset.state = item.status === 'open' ? (item.fresh ? 'hiring' : 'open') : item.status;
      state.textContent = jobStatus(item);
      if (item.closes) {
        state.dataset.closes = item.closes;
        paintDeadline(state, true);
      }
      if (item.closes || item.status !== 'open') actions.append(state);
      actions.append(button);
      article.append(actions);
    }
    if (facts.children.length) article.append(facts);
    if (places) article.append(state, ...(map ? [map] : []));
    if (trip && (trip.km != null || trip.n != null)) article.append(node('p', tripText(trip), 'meta'));   // nothing known: nothing said
    return article;
  }

  // Neighbours of one employer in one place share a card, at most 8 rows, as ties() in build.py: 'same' joins the row above, 'held' the row below.
  function tie(box) {
    let last, spot, n = 0;
    for (const el of box.children) {
      if (el.hidden) continue;
      const here = el.matches('.job') ? el.querySelector('.where').textContent : '';
      n = here && here === spot && n < 8 ? n + 1 : 1;
      el.classList.remove('held');
      el.classList.toggle('same', n > 1);
      last?.classList.toggle('held', n > 1);
      last = el; spot = here;
    }
  }

  const fields = ['category','district','pay','published','recent','entry','entry-check','has-contact','distance','buses','unknown','sort'];
  const sortMenu = $('#sort');
  function rankOption(query) {
    if (!sortMenu) return;
    if (query && sortMenu.options[0].value) sortMenu.add(new Option(text('relevance'), ''), 0);
    if (!query && !sortMenu.options[0].value) sortMenu.remove(0);
  }
  const initialCategory = $('#category option[selected]')?.value ?? $('#category')?.value ?? '';
  const initialPage = Math.max(1, parseInt(location.pathname.match(/\/(\d+)\/$/)?.[1], 10) || 1);
  function state() {
    const params = new URLSearchParams();
    if (search?.value.trim()) params.set('q', search.value.trim());
    for (const id of fields) {
      const el = $('#' + id);
      if (!el || el.disabled) continue;
      const value = el.type === 'checkbox' ? (el.checked ? '1' : '') : el.value;
      if (value && (id !== 'sort' || el.selectedIndex)) params.set(id, value);
      if (id === 'category' && !value && initialCategory) params.set(id, '');
    }
    return params;
  }
  function restore(params) {
    if (search) search.value = params.get('q') || '';
    rankOption(params.get('q'));
    for (const id of fields) {
      const el = $('#' + id);
      if (!el) continue;
      if (el.type === 'checkbox') el.checked = params.get(id) === '1';
      else {
        el.value = params.get(id) ?? (id === 'category' ? initialCategory : '');
        if (el.selectedIndex === -1) el.value = '';   // an old link with a name that no longer exists: show everything
        if (el.selectedIndex === -1 || el.selectedOptions?.[0]?.disabled) el.selectedIndex = 0;
      }
    }
    setOrigin();
  }
  const fragment = p => p.toString() ? '#' + p.toString() : '';
  function updateLinks(p) {
    for (const a of all('.tabs a,.lang a:not([aria-current]),.sides a:not([aria-current])')) {
      const next = new URLSearchParams(p);
      if (a.closest('.sides')) {
        for (const key of ['district','pay','sort']) next.delete(key);
      }
      if (a.closest('.tabs')) next.delete('sort');
      const shown = a.closest('.lang') && new URLSearchParams(location.hash.slice(1)).get('page');
      if (shown) next.set('page', shown);   // the same page of the list in the other language
      a.hash = fragment(next);
    }
  }
  let collator;
  function compare(sort, a, b) {
    const x = a.item, y = b.item;
    if (sort === 'nearest') {
      const diff = (a.trip?.km ?? Infinity) - (b.trip?.km ?? Infinity);
      if (diff) return diff;
    }
    if (places) {
      if (sort !== 'name') {
        const priority = Number(y.trust === 'checked') - Number(x.trust === 'checked') ||
          Number(y.employs === 1) - Number(x.employs === 1);
        if (priority) return priority;
      }
      collator ??= new Intl.Collator(locale, { sensitivity:'base' });
      return collator.compare(x.name, y.name);
    }
    if (!sort || sort === 'new') {
      const stale = Number(x.status === 'old') - Number(y.status === 'old');
      if (stale) return stale;
    }
    if (sort === 'pay') {
      const diff = (Number.isFinite(y.lo) ? y.lo : -1) - (Number.isFinite(x.lo) ? x.lo : -1);
      if (diff) return diff;
    }
    return (y.posted || '').localeCompare(x.posted || '');
  }
  function filter(rows, params, jobs) {
    const query = params.get('q'), employers = query && self.SXMJ_SEARCH.hiring(query, rows.map(r => r.searchRow));
    const cat = params.get('category'), area = params.get('district');
    const pay = params.get('pay'), km = params.get('distance'), buses = params.get('buses');
    const within = (value, limit) => !limit || (value == null ? params.has('unknown') : value <= Number(limit));
    return rows.filter(r => {
      const j = r.item;
      if (savedPage && !saved.has(j.id)) return false;
      if (!jobs && params.has('has-contact') && !r.biz.contact) return false;
      if ((cat && j.cat !== cat && j.also !== cat) || (area && r.district !== area)) return false;
      r.score = query ? self.SXMJ_SEARCH.score(query, r.searchRow, employers) : 1;
      if (!r.score) return false;
      if (jobs && (params.has('entry') || params.has('entry-check')) &&
          !(params.has('entry') && j.first === 'yes') &&
          !(params.has('entry-check') && j.first === 'check')) return false;
      if (jobs && ((params.has('published') && !Number.isFinite(j.lo) && !/\d|\bsmic\b/i.test(j.pay_raw || '')) ||
        (pay && (!Number.isFinite(j.lo) || j.lo < Number(pay))) ||
        (params.has('recent') && j.status === 'old'))) return false;
      const spot = jobs && r.district !== r.biz.district ? {} : r.biz;
      r.trip = jobs && !r.district ? null : journey(r.district, spot);
      return within(r.trip?.km, km) && within(r.trip?.n, buses);
    });
  }
  let request = 0, active = false, pause, built;
  const title = document.title;
  // Nothing asked beyond what this page was built with.
  const plain = params => [...params].every(([k, v]) => k === 'sort' || (k === 'category' && v === initialCategory));
  function focusStatus() {
    status.tabIndex = -1;
    status.focus();
    status.scrollIntoView({ block:'nearest' });
  }
  // typing: the word may not be finished, so a word without results keeps the last list a moment longer before anything is corrected.
  async function render(focus = false, typing = false) {
    clearTimeout(pause);
    const token = ++request;
    const params = state();
    updateLinks(params);   // Language, side and tab links must work while the search index is loading.
    const codes = savedPage ? (saved.size ? ['nl','fr'] : []) : [side];
    rankOption(params.get('q'));
    if (sortMenu && !params.has('sort')) sortMenu.selectedIndex = 0;
    results.inert = true;
    results.setAttribute('aria-busy', 'true');
    built ??= status.textContent;
    const delay = setTimeout(() => {
      if (token !== request) return;
      status.textContent = text('updating');
      if (!results.childElementCount) results.classList.add('pending');
    }, 300);
    // A slow result must not take focus from someone typing the next search.
    const moveFocus = () => focus && !(search && document.activeElement === search && search.value.trim() !== (params.get('q') || ''));
    let data;
    try {
      if (params.has('q') && !self.SXMJ_SEARCH) throw Error('Search unavailable');
      data = await Promise.all(codes.map(load));
    } catch {
      if (token !== request) return;
      // What is on the page stays, with the message and a button above it; without a question it is simply the list again.
      $('#results > .retry')?.remove();
      $('.meant')?.remove();
      const page = +new URLSearchParams(location.hash.slice(1)).get('page') || 1;
      if (!active && !savedPage && plain(params) && !params.has('sort') && (page === 1 || page === initialPage)) {
        status.textContent = built;
        if (moveFocus()) focusStatus();
        return;
      }
      status.textContent = text('unavailable');
      const retry = node('button', text('retry'), 'retry');
      retry.addEventListener('click', () => render(true));
      results.prepend(retry);
      if (moveFocus()) queueMicrotask(() => retry.focus());
      return;
    } finally {
      clearTimeout(delay);
      if (token === request) {
        results.inert = false;
        results.removeAttribute('aria-busy');
        results.classList.remove('pending');
      }
    }
    if (token !== request) return;
    active = true;
    const open = data.flatMap(d => d.jobs).filter(r => !r.item.closes || daysLeft(r.item.closes) >= 0);
    const spots = data.flatMap(d => d.places);
    let jobs = filter(open, params, true), businesses = filter(spots, params, false), meant;
    if (typing && !(places ? businesses : jobs).length) { pause = setTimeout(render, 600); return; }
    if (params.get('q') && !(places ? businesses : jobs).length) {
      const rows = places ? spots : open, guess = self.SXMJ_SEARCH.correct(params.get('q'), rows.map(r => r.searchRow));
      const again = new URLSearchParams(params), said = guess || params.get('q');
      // Then without the town: better the same work next door than nothing.
      for (const q of [guess, self.SXMJ_SEARCH.anywhere(said, data.flatMap(d => d.areas))]) {
        if (meant || !q || q === params.get('q')) continue;
        again.set('q', q);
        if (!filter(rows, again, !places).length) continue;
        meant = q;
        jobs = filter(open, again, true);
        businesses = filter(spots, again, false);
      }
    }
    if (places) {
      const counts = new Map();
      for (const { item } of open) counts.set(item.biz, (counts.get(item.biz) || 0) + 1);
      for (const { biz } of businesses) biz.jobs = counts.get(biz.id) || 0;
    }
    const matches = places ? businesses : jobs;
    const sort = params.get('sort');
    // An open job helps more than an older ad with a slightly better title.
    matches.sort((a, b) => (!sort && ((a.item?.status === 'old') - (b.item?.status === 'old') || b.score - a.score)) || compare(sort, a, b));
    const [jobCount, placeCount] = all('.tabs [data-count]');
    if (jobCount) jobCount.textContent = jobs.filter(r => r.item.status !== 'old').length.toLocaleString(locale);
    // The places are only loaded on their own list: here the page's own number, and none while something is searched or filtered.
    if (placeCount) { placeCount.dataset.count ||= placeCount.textContent; placeCount.textContent = places ? businesses.length.toLocaleString(locale) : plain(params) ? placeCount.dataset.count : ''; }
    const pages = Math.ceil(matches.length / 50);
    const requested = location.hash ? parseInt(new URLSearchParams(location.hash.slice(1)).get('page'), 10) : initialPage;
    const n = Math.min(pages || 1, Math.max(1, requested || 1));
    const output = document.createDocumentFragment();
    const shownRows = matches.slice((n - 1) * 50, n * 50), aged = places ? -1 : shownRows.findIndex(r => r.item.status === 'old');
    // Older ads stand under one line that says so once, unless the chosen order mixes them with the open ones.
    const apart = aged >= 0 && shownRows.slice(aged).every(r => r.item.status === 'old');
    shownRows.forEach((r, i) => { if (apart && i === aged) output.append(node('p', text('older_head'), 'older')); output.append(row(r)); });
    if (!places) tie(output);
    if (savedPage) {
      // A saved job that left the site is named once and then let go, so the count in the header stays true.
      const here = new Set(data.flatMap(d => d.jobs).map(r => r.item.id));
      if (jobs.length < saved.size) output.append(node('p', text('missing')));
      if ([...saved].some(id => !here.has(id))) {
        saved = new Set([...saved].filter(id => here.has(id)));
        write(savedKey, JSON.stringify([...saved]));
      }
    }
    if (savedPage && $('#latest')) $('#latest').hidden = saved.size > 0;
    if (!matches.length && (!savedPage || !saved.size)) {
      const category = params.get('category');
      const only = (...keys) => !places && !savedPage && keys.some(k => params.has(k)) && [...params.keys()].every(k => k === 'sort' || keys.includes(k));
      const bare = category && only('category'), lone = only('q');
      // Said only when nothing else narrows the list: another filter may be what hides those jobs.
      const first = only('entry', 'entry-check') || lone && self.SXMJ_SEARCH.beginner(params.get('q'));
      output.append(node('p', text(savedPage ? 'saved_empty' : first ? 'empty_entry' : bare ? 'no_vacancies' : lone ? 'empty_search' : 'empty')));
      if (!savedPage && !bare && !first && !lone) {
        const button = node('button', text('clear'), 'primary');
        // With no filter set it is the words that find nothing: then they go too.
        button.addEventListener('click', () => { if (search && ![...params.keys()].some(k => !['q','sort','category'].includes(k))) search.value = ''; clearFilters(); });
        output.append(button);
      }
      if (!savedPage) {
        const base = code => slug(code) + '/' + (category ? encodeURIComponent(category) : 'jobs'), next = node('div', null, 'row');
        const go = (key, href) => { const a = node('a', text(key)); a.href = href; next.append(a); };
        go('places', local(base(side) + '/places'));
        if (first) go('empty_entry_other', local(slug(side === 'fr' ? 'nl' : 'fr') + '/jobs') + '#entry=1&entry-check=1');
        if (!bare) go('empty_guide', local('guide'));
        output.append(next);
        // The other side is a short drive away: say so when it does have this work.
        const there = side === 'fr' ? 'nl' : 'fr';
        if (lone && !first) load(there).then(data => {
          const n = filter(data.jobs, params, true).length;
          if (!n || !next.isConnected) return;
          go('empty_entry_other', local(slug(there) + '/jobs') + '#q=' + encodeURIComponent(params.get('q')));
          next.lastChild.append(` (${n})`);
        }).catch(() => {});
      }
    }
    if (pages > 1) {
      const nav = node('nav', null, 'row');
      for (const step of [-1, 0, 1]) {
        if (!step) nav.append(node('span', text('page', { n, total:pages })));
        else if (n + step >= 1 && n + step <= pages) {
          const a = node('a', text(step < 0 ? 'previous' : 'next'));
          const next = new URLSearchParams(params);
          next.set('page', n + step);
          a.href = fragment(next);
          nav.append(a);
        }
      }
      output.append(nav);
    }
    results.replaceChildren(output);
    // Beside the number of results, in the part of the page that is read out.
    $('.meant')?.remove();
    if (meant) status.after(node('p', text('meant', { q:meant }), 'meant'));
    for (const el of all('[data-pagination]')) el.hidden = true;
    if ($('#category') && !savedPage) {
      const head = $('main h1').textContent = !$('#category').value ? text(places ? 'all_places' : 'all_jobs') : $('#category').selectedOptions[0].textContent;
      document.title = plain(params) && n === initialPage ? title : join(params.get('q'), params.has('district') && $('#district').selectedOptions[0].textContent, head) + (n > 1 ? ` (${n}/${pages})` : '') + ` – ${side === 'nl' ? 'Sint Maarten' : 'Saint-Martin'} – SXM Job Hunter`;
    }
    if (places) status.textContent = join(count('place', matches.length), originLabel());
    else {
      const older = jobs.filter(r => r.item.status === 'old').length;
      showJobCount(jobs.length - older, older);
    }
    paintSaved();
    showFilters(params);
    if (!savedPage && !places && !$('.tabs') && params.has('q')) {
      // The fixture and older static pages may lack the Places tab.
      const next = new URLSearchParams(params);
      next.set('category', params.get('category') || '');
      for (const key of ['pay','published','recent','entry','entry-check','sort']) next.delete(key);
      const a = node('a', text('places'), 'matching');
      a.href = local(slug(side) + '/jobs/places') + fragment(next);
      results.prepend(a);
    }
    if (moveFocus()) focusStatus();
  }
  function showFilters(params) {
    const panel = $('.filters');
    if (!panel) return;
    $('#applied')?.remove();
    const group = node('div', null, 'applied');
    group.id = 'applied';
    for (const id of fields) {
      if (!params.has(id) || ['category','sort'].includes(id)) continue;
      const el = $('#' + id);
      const value = id === 'pay' ? el.labels[0].firstChild.textContent.trim() + ' ' + el.value   // without the note under it
        : el.selectedOptions?.[0]?.textContent || el.labels[0].textContent.trim();
      const filter = node('span');
      const button = node('button', '×');
      button.setAttribute('aria-label', text('remove') + ' ' + value);
      button.addEventListener('click', () => {
        if (el.type === 'checkbox') el.checked = false;
        else el.value = '';
        apply();
      });
      filter.append(node('span', value), button);
      group.append(filter);
    }
    if (group.childElementCount) panel.after(group);
  }
  function apply(focus = true) {
    if ($('#pay') && !$('#pay').reportValidity()) return;
    const params = state();
    if (!results) {
      location.assign(local(slug(side) + '/jobs') + fragment(params));
      return;
    }
    if ($('.filters')) $('.filters').open = false;
    const hash = fragment(params) || '#page=1';
    if (location.hash !== hash) {
      status.scrollIntoView({ block:'nearest', behavior:'instant' });   // Back returns to this place, which moved up as the filters closed
      history.pushState(null, '', hash);
    }
    render(focus);
  }
  function clearFilters() {
    const word = search?.value;
    restore(new URLSearchParams());
    if (word) search.value = word;   // the filters go, the word stays
    apply();
  }
  function navigate(focus) {
    if (!results) return;
    const p = new URLSearchParams(location.hash.slice(1));
    if (!savedPage && !request && !fields.concat('q','page').some(k => p.has(k))) return;
    restore(p);
    render(focus);
  }
  for (const el of all('.search button,.fields button')) el.disabled = false;
  $('.search button')?.addEventListener('click', () => apply());
  search?.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || e.isComposing) return;
    e.preventDefault(); clearTimeout(key);
    apply(!results);
    if (results && matchMedia('(pointer:coarse)').matches) search.blur();   // the keyboard makes way for the results
  });
  // On a list page the results follow the typing. One search is one step back, however many letters it took.
  let key, begun = false;
  search?.addEventListener('focus', () => { if (results && !savedPage) load(side).catch(() => {}); });
  search?.addEventListener('blur', () => { begun = false; });
  function follow(typing) {
    const hash = fragment(state()) || '#page=1';
    if (location.hash === hash) return;
    history[begun ? 'replaceState' : 'pushState'](null, '', hash);
    begun = true;
    render(false, typing);
  }
  if (results && !savedPage) search?.addEventListener('input', e => {
    clearTimeout(key);
    if (!e.isComposing) key = setTimeout(() => { if (search.value.trim().length !== 1) follow(true); }, 150);
  });
  // The button says how many there are before it is pressed. Where the list stands beside the filters it changes at once.
  const panel = $('.filters'), showButton = $('.fields .primary');
  async function tally() {
    const data = await load(side), rows = places ? data.places : data.jobs.filter(r => !r.item.closes || daysLeft(r.item.closes) >= 0);
    // The number that will stand first above the list: the open jobs. Only older ads: then it says so.
    const found = filter(rows, state(), !places), open = found.filter(r => places || r.item.status !== 'old').length;
    showButton.textContent = text('show') + ' (' + (open || !found.length ? open.toLocaleString(locale) : count('older', found.length)) + ')';
  }
  if (panel && results && !savedPage) {
    panel.addEventListener('toggle', () => { if (panel.open) tally().catch(() => {}); else begun = false; });
    panel.addEventListener('input', () => {
      if ($('#pay') && !$('#pay').checkValidity()) return;
      if (matchMedia('(min-width:60rem)').matches) follow(false);
      tally().catch(() => {});
    });
  }
  $('.fields .primary')?.addEventListener('click', () => apply());
  $('.fields button:not(.primary)')?.addEventListener('click', clearFilters);
  $('#sort')?.addEventListener('change', () => apply());
  addEventListener('popstate', () => { begun = false; navigate(true); });
  function sync() {
    readStorage();
    setOrigin();
    paintSaved();
    if (results && (savedPage || active || from)) render();
  }
  addEventListener('storage', e => {
    if (!e.key || e.key === savedKey || e.key === originKey) sync();
  });
  function originLabel() {
    return active && districts.has(from) && text('from', { area: districts.get(from) }).replace(/^./, c => c.toLowerCase());
  }
  function showJobCount(open, older) {
    status.dataset.open = open;
    status.dataset.older = older;
    const summary = count('open', open) + (older ? ', ' + count('older', older) : '');
    status.textContent = savedPage && !saved.size ? '' : join(summary, originLabel());   // the line below says that nothing is saved
    if (!active) built = status.textContent;
  }
  let calendarDay;
  function refreshDeadlines() {
    const today = islandDate.format(new Date());
    if (today === calendarDay) return;
    calendarDay = today;
    let removed = 0, removedOlder = 0;
    for (const el of all('.state[data-closes]')) {
      // Static badges already carry the absolute date. Only the final week needs a countdown.
      if (el.dataset.state === 'closed' || daysLeft(el.dataset.closes) > 7) continue;
      const wasOld = el.dataset.state === 'old';
      paintDeadline(el);
      if (el.dataset.state === 'closed' && el.closest('.front') && $('#apply')) $('#apply').hidden = true;   // this job, not one of the jobs like it
      const entry = el.closest('.entry');
      if (!entry || entry.hidden || daysLeft(el.dataset.closes) >= 0) continue;
      if (entry.contains(document.activeElement) && status) {
        status.tabIndex = -1;
        status.focus({ preventScroll:true });
      }
      entry.hidden = true;
      if (results?.contains(entry)) {
        if (wasOld) removedOlder++;
        else removed++;
      }
    }
    for (const box of new Set(all('.entry.same').map(el => el.parentElement))) tie(box);   // the first of a run may be gone
    if (!removed && !removedOlder) return;
    showJobCount(Math.max(0, status.dataset.open - removed),
      Math.max(0, status.dataset.older - removedOlder));
    if (!savedPage) {
      const jobCount = $('.tabs [data-count]');
      if (jobCount) jobCount.textContent = status.dataset.open;
      // This page only knows its own closed ads. The index knows them all; without it the list stays as it is.
      if (!active) load(side).then(() => { if (!active) render(); }, () => {});
    }
    if (!results.querySelector('.entry:not([hidden])')) {
      results.prepend(node('p', text(savedPage ? 'missing' : 'no_vacancies')));
    }
  }
  for (const time of all('.stub time')) { time.title = time.textContent; time.textContent = ago(time.dateTime); }
  refreshDeadlines();
  addEventListener('pageshow', e => { if (e.persisted) { sync(); refreshDeadlines(); } });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshDeadlines(); });
  navigate(false);
  if (results && !savedPage && from && !location.hash) render();
  document.documentElement.classList.add('js', 'script');

  const compose = $('.compose');
  if (compose) {
    const messages = all('.messages details p').map(p => [p, p.textContent]);
    const fill = () => {
      const name = $('#your-name').value.trim(), job = $('#your-job').value.trim();
      for (const [p, template] of messages) {
        p.textContent = template.replace(/\[(name|nom|nombre|naam|non|nòmber|job|poste|puesto|baan|travay|trabou)\]/g,
          (original, key) => (['name','nom','nombre','naam','non','nòmber'].includes(key) ? name : job) || original);
      }
    };
    compose.addEventListener('input', fill);
    addEventListener('pageshow', fill);
  }
  // An employer's form: write the message, copy it, and say where it goes.
  const post = $('.post-form');
  // Spaces are not an answer, and an ad nobody can reply to helps no one.
  const reachable = v => /\S+@\S+\.\S{2,}|(?:https?:\/\/|www\.)\S+\.\S|\b[\w-]+\.[a-z]{2,}\b/i.test(v) || v.replace(/\D/g, '').length >= 7;
  const checkField = el => el.setCustomValidity(el.name === 'pay' ? (!el.value.trim() || /\d|\bsmic\b/i.test(el.value) ? '' : text('post_amount')) : !el.required ? '' : !el.value.trim() ? text('post_need') : (el.name === 'apply' || el.name === 'contact') && !reachable(el.value) ? text('post_reach') : '');
  for (const el of post?.elements ?? []) if (el.required || el.name === 'pay') { checkField(el); el.addEventListener('input', () => checkField(el)); }
  const written = () => {
    const lines = [...post.elements].filter(el => el.name && el.value.trim())
      .map(el => el.closest('label').firstChild.textContent.replace(/[,:(?].*/, '').trim() + ': ' + el.value.trim());
    return 'SXM Job Hunter\n' + lines.join('\n');
  };
  // The browser's own bubble covers the next question and goes away by itself: the same words stand under the field instead.
  const complaint = el => { const at = el.closest('label').querySelector('.wrong') ?? node('small', null, 'wrong'); at.id = 'wrong-' + el.name; at.setAttribute('role', 'alert'); return at; };
  const checked = el => {
    if (el.required || el.name === 'pay') checkField(el);   // back from another page the browser fills the form in without a word
    const at = complaint(el);
    at.textContent = el.validationMessage;
    el.setAttribute('aria-invalid', String(!el.validity.valid));
    if (el.validity.valid) { at.remove(); el.removeAttribute('aria-describedby'); } else { el.closest('label').append(at); el.setAttribute('aria-describedby', at.id); }
    return el.validity.valid;
  };
  const complete = () => { const wrong = [...post.elements].filter(el => el.name && !checked(el)); wrong[0]?.focus(); return !wrong.length; };
  if (post) { post.noValidate = true; post.addEventListener('input', e => { if (e.target.hasAttribute('aria-invalid')) checked(e.target); }); }
  // What stands in the form at this moment, whether it was copied first or not.
  $('#post-mail')?.addEventListener('click', e => {
    if (!complete()) return e.preventDefault();
    const mail = e.currentTarget;
    mail.href = mail.href.split('?')[0] + '?subject=' + encodeURIComponent('SXM Job Hunter: ' + post.elements.job.value.trim()) + '&body=' + encodeURIComponent(written().replace(/\n/g, '\r\n'));
  });
  // Only in a build with the listing switch (build.py, LISTINGS): the ad goes to the server and waits there. The email link stays.
  // Cloudflare's check that a person is sending. It is fetched with the first thing typed or chosen, or with the send button where the browser filled the form in again: who only reads the page or walks over it with the Tab key never meets it. Its answer stays out of the form: it is no part of the written message.
  const human = $('#post-human'); let widget, asked = !human;
  const askHuman = () => {
    if (asked) return;
    asked = true;
    const script = node('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.onload = () => { widget = turnstile.render(human, { sitekey: human.dataset.key, language: lang === 'ht' ? 'fr' : lang, theme: $('.look')?.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark', size: 'flexible', 'response-field': false,
      callback: () => { const said = $('#post-sent'); if (said.textContent === text('listing_human')) said.hidden = true; } }); };   // it speaks no Haitian Creole
    document.head.append(script);
  };
  post?.addEventListener('input', askHuman);
  const sendAd = async button => {
    const said = $('#post-sent'), at = post.elements, token = widget && turnstile.getResponse(widget);
    said.hidden = false;
    askHuman();
    if (!token) { said.textContent = text('listing_human'); return; }
    const ad = Object.fromEntries([...at].filter(el => el.name).map(el => [el.name, el.value]));
    Object.assign(ad, { 'cf-turnstile-response': token, lang, title: ad.job, side: at.side.value === 'Saint-Martin' ? 'fr' : 'nl', hours: ['full', 'part', 'shift'][at.hours.selectedIndex], proof: ['mail', 'call', 'page'][at.check.selectedIndex] });
    button.disabled = true;
    const ok = await fetch('/api/listing', { method:'POST', body:JSON.stringify(ad) }).then(r => r.status === 202, () => false);
    button.disabled = ok;
    if (!ok) turnstile.reset(widget);   // an answer counts once
    said.textContent = text(ok ? 'listing_sent' : 'listing_failed');
  };
  post?.addEventListener('submit', async e => {
    e.preventDefault();
    if (!complete()) return;
    if (e.submitter?.id === 'post-send') return sendAd(e.submitter);
    const message = written();
    // The message also stays on the page, so it can be read, and copied by hand where the browser refuses.
    const box = $('#post-message'), area = box.querySelector('textarea');
    area.value = message;
    box.hidden = false;
    try { await navigator.clipboard.writeText(message); announce('post_copied'); }
    catch { area.focus(); area.select(); announce('post_by_hand'); }
  });
  if (post) {
    const arrived = /\/(saint-martin|sint-maarten)\//.exec(document.referrer);
    if (arrived) post.elements.side.value = arrived[1] === 'saint-martin' ? 'Saint-Martin' : 'Sint Maarten';
    // Changing the language opens another page: carry what is typed so far along, for that one step only.
    const named = [...post.elements].filter(el => el.name);
    for (const a of all('.lang a')) a.addEventListener('click', () => {
      try { sessionStorage.setItem('sxmjobs.post', JSON.stringify(named.map(el => el.name === 'side' ? el.value : el.selectedIndex ?? el.value))); } catch { /* storage is off: the form starts empty */ }
    });
    try {
      const typed = JSON.parse(sessionStorage.getItem('sxmjobs.post'));
      sessionStorage.removeItem('sxmjobs.post');
      if (typed?.length === named.length) named.forEach((el, i) => {
        if (el.options && el.name !== 'side') el.selectedIndex = typed[i]; else el.value = typed[i];
        if (el.required || el.name === 'pay') checkField(el);
      });
    } catch { /* nothing kept */ }
  }
  const languages = $('.lang details');
  for (const box of [$('.filters'), languages]) box?.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !box.open) return;
    box.open = false;
    box.querySelector('summary').focus();
  });
  document.addEventListener('click', e => { if (languages?.open && !languages.contains(e.target)) languages.open = false; });
  // Left with the keyboard, the open menu would cover what has the focus now (WCAG 2.4.11).
  languages?.addEventListener('focusout', e => { if (e.relatedTarget && !languages.contains(e.relatedTarget)) languages.open = false; });
  // From a list and back: to the same place in it, with its words and filters. A new tab and a middle click get the address of that list.
  const back = $('.back:has(.to-list)');
  if (back && self.sxmCame?.()) back.href = self.sxmCame();
  back?.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !self.sxmCame?.()) return;
    e.preventDefault();
    history.back();
  });
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  // On a phone the street shows its first houses; the rest come when asked for.
  $('.street-all')?.addEventListener('click', e => {
    const street = $('.street'), next = [...street.children].find(a => !a.offsetParent);
    street.classList.add('all', 'seen'); e.currentTarget.remove(); next?.focus({ preventScroll:true });
  });
  const digits = all('.flap');
  if (digits.length && motion.matches && 'IntersectionObserver' in self) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        observer.unobserve(entry.target);
        entry.target.classList.add('flip');
      }
    });
    for (const digit of digits) observer.observe(digit);
  }
  // On a phone the night map shows only lights: a tap lights the nearest district and says its name, a second tap opens its jobs.
  const map = $('.night-map');
  map?.addEventListener('click', e => {
    if (matchMedia('(min-width:60rem)').matches || !e.detail) return;   // no detail: Enter on a link, which already shows its name
    const box = map.getBoundingClientRect(), far = a => { const s = getComputedStyle(a); return Math.hypot(s.getPropertyValue('--x') / 100 * box.width - e.clientX + box.x, s.getPropertyValue('--y') * .0083 * box.width - e.clientY + box.y); };
    const links = [...map.querySelectorAll('li a')], best = links.find(a => a.matches('.lit') && a.contains(e.target)) || links.reduce((a, b) => far(b) < far(a) ? b : a);
    e.preventDefault();
    if (best.classList.contains('lit')) location.href = best.href;
    else { for (const a of links) a.classList.toggle('lit', a === best); const said = map.querySelector('.night-said'); if (said) said.textContent = best.dataset.name; }
  });
  // Pictures that come to life the first time they are really on screen; the movement itself is in style.css.
  const wakes = all('.night,.street');
  if (wakes.length) {
    const wake = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) { wake.unobserve(entry.target); entry.target.classList.add('seen'); }
    }, { rootMargin:'0px 0px -22% 0px' });
    for (const el of wakes) wake.observe(el);
  }
  // The island at the foot of every page plays each time: it starts when the lines of the mark, low in the picture, come on screen,
  // and is ready again once all of it has gone. A light follows the pointer (style.css).
  const isle = $('.foot-scene');
  if (isle) {
    const watch = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) if (isIntersecting === (target !== isle)) isle.classList.toggle('live', isIntersecting);
    });
    watch.observe(isle);
    watch.observe(isle.querySelector('.mark'));
    for (const type of ['pointermove', 'pointerdown']) isle.addEventListener(type, e => {
      const box = isle.getBoundingClientRect();
      isle.style.setProperty('--mx', e.clientX - box.x + 'px');
      isle.style.setProperty('--my', e.clientY - box.y + 'px');
    });
  }
  // Only the selected card can share the detail heading's transition name.
  function transitionTitle(event, url) {
    event.viewTransition?.ready.catch(() => {});   // the browser may skip it, for example when the next page is slow
    if (!event.viewTransition || !motion.matches || !url) return;
    const link = all('.job h3 a').find(a => a.href === url);
    if (!link) return;
    link.classList.add('moving-title');
    event.viewTransition.finished.finally(() => link.classList.remove('moving-title')).catch(() => {});
  }
  document.addEventListener('click', e => {
    const house = e.target.closest?.('a.house'), window_ = house?.querySelector('.pane')?.getBoundingClientRect();
    if (!window_ || e.ctrlKey || e.metaKey || e.shiftKey) return;
    try { sessionStorage.setItem('sxmjobs.window', JSON.stringify({ to: house.pathname, at: Date.now(), x: window_.x + window_.width / 2, y: window_.y + window_.height / 2 })); } catch { /* Storage is blocked. */ }
  });
  addEventListener('pageswap', e => transitionTitle(e, e.activation?.entry.url));
  addEventListener('pagereveal', e => transitionTitle(e, self.navigation?.activation?.from?.url));
  // Anonymous counts, only on our own server (build.py, CLOUD): that something happened, never who did it.
  if ('cloud' in document.documentElement.dataset && !navigator.webdriver) {   // our own test browsers are no visitors
    const tell = what => navigator.sendBeacon('/api/count', what);
    const job = document.body.dataset.view === 'job' && location.pathname.match(/\/job\/([0-9a-f]{8})\//)?.[1];
    if (performance.getEntriesByType('navigation')[0]?.type === 'navigate') {
      if (!document.referrer.startsWith(location.origin + '/')) tell('visit');
      if (job) tell('job:' + job);
    }
    let tapped = false;   // one tap counts for one view of the page, however often the button is pressed
    if (job) $('#apply')?.addEventListener('click', e => { if (!tapped && e.target.closest('.row a, .contacts a, a.primary, a[rel]')) { tapped = true; tell('apply:' + job); } });
  }
})();
