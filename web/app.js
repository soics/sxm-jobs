// Load deferred scripts in order: per-language SXMJ_STRINGS, data/routes.js, travel.js, app.js.
// The body declares data-side="nl|fr" and data-view="home|list|places|job|business|saved".
// Keep the prototype selectors. Use #status and #results for saved jobs and data-pagination on static paging.
// Detail pages provide an empty data-journey element with data-district, data-lat and data-lon.
'use strict';
(() => {
  const $ = (s) => document.querySelector(s);
  const all = (s) => [...document.querySelectorAll(s)];
  const lang = document.documentElement.lang === 'fr' ? 'fr' : 'en';
  const locale = lang === 'fr' ? 'fr-FR' : 'en-US';
  const strings = self.SXMJ_STRINGS;
  function text(key, values = {}) {
    return strings[key].replace(/\{(\w+)\}/g, (_, k) => values[k]);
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
    const a = node('a', strings?.open_site || 'Open SXM Jobs');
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
        .map(id => id.replace(/^j-/, '')).filter(id => /^[a-f0-9]{8}$/.test(id)) : []);
    } catch (e) {
      if (e instanceof SyntaxError) saved.clear();
      else storageFailed();
    }
  }
  function write(key, value) {
    try {
      if (memoryOnly) return announce('storage');
      if (value) localStorage.setItem(key, value);
      else localStorage.removeItem(key);
    } catch { storageFailed(); }
  }
  function paintSaved() {
    for (const button of all('[data-save]')) {
      const on = saved.has(button.dataset.save);
      const title = button.closest('article')?.querySelector('h3,h1')?.textContent;
      button.disabled = false;
      button.textContent = text(on ? 'remove' : 'save');
      button.setAttribute('aria-pressed', String(on));
      button.setAttribute('aria-label', [button.textContent, title].filter(Boolean).join(' '));
    }
    if ($('#saved-n')) $('#saved-n').textContent = saved.size;
  }
  readStorage();
  paintSaved();
  document.addEventListener('click', async event => {
    const button = event.target.closest('[data-save],[data-share]');
    if (!button) return;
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
    if (savedPage && results) render(true);
  });
  for (const button of all('[data-share]')) button.disabled = false;

  const travel = self.SXMJ_TRAVEL;
  const districts = new Map((self.SXMJ_ROUTES?.districts || []).map(d => [d[0], d[1]]));
  const routes = new Map((self.SXMJ_ROUTES?.routes || []).map(r => [r[0], r[1]]));
  const formatter = new Map();
  function amount(n, currency) {
    if (!currency) return String(n);
    if (!formatter.has(currency)) formatter.set(currency, new Intl.NumberFormat(locale, {
      style: 'currency', currency, currencyDisplay: 'code', minimumFractionDigits: 0
    }));
    return formatter.get(currency).format(n);
  }
  const count = (kind, n) => text(kind + (n === 1 ? '_one' : '_many'), { n: n.toLocaleString(locale) });
  const join = (...parts) => parts.filter(Boolean).join(', ');
  const trips = new Map();
  function journey(district, biz) {
    if (!travel || !districts.has(from)) return null;
    if (!trips.has(district)) trips.set(district, travel.buses(from, district));
    return { ...trips.get(district), km: travel.km(from, biz.lat, biz.lon) };
  }
  function tripText(trip) {
    const bus = trip.n == null ? text('route_unknown') : trip.n ? count('bus', trip.n) : text('same');
    const km = trip.km == null ? text('distance_unknown') :
      text('km', { n: trip.km.toLocaleString(locale, { maximumFractionDigits: 1 }) });
    return join(trip.n != null && !trip.verified && text('estimate'), bus, km,
      trip.n > 0 && trip.fare != null && text('fare', { fare: amount(trip.fare * 2, trip.currency) }));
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
    box.append(node('p', tripText(trip)), node('small', trip.routes.map(id => routes.get(id)).join(', ')));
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
  const fold = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[-’']/g, ' ');
  async function load(code) {
    if (indexes.has(code)) return indexes.get(code);
    const promise = (async () => {
      await new Promise((resolve, reject) => {
        const script = node('script');
        script.onload = resolve;
        script.onerror = reject;
        script.src = new URL('data/' + slug(code) + (places ? '-places.js' : '.js'), root);
        document.head.append(script);
      });
      const data = self.SXMJ_DATA[code];
      if (data.v !== 1 || data.side !== code) throw Error('Unsupported search index');
      const cats = new Map(data.cats.map(([id, ...names]) => [id, names]));
      const areas = new Map(data.districts.map(([id, name]) => [id, name]));
      const businesses = records(data.biz);
      for (const biz of businesses) {
        if (biz.id === 'employer-behind-nesc-login') biz.name = text('nesc_employer');
      }
      const byId = new Map(businesses.map(b => [b.id, b]));
      const listings = records(data.jobs).filter(j => j.status === 'open' || j.status === 'old');
      for (const job of listings) {
        if (Array.isArray(job.pay_raw)) job.pay_raw = job.pay_raw[lang === 'fr' ? 1 : 0];
      }
      function prepare(item, biz) {
        const district = item.district || biz.district;
        const area = areas.get(district);
        const names = cats.get(item.cat) || [];
        return { item, biz, district, area, code, currency: data.cur, cat: names[lang === 'fr' ? 1 : 0],
          words: fold(join(item.title, biz.name, item.ask, strings[item.hours], area, ...names, item.cat)) };
      }
      return { jobs: listings.map(j => prepare(j, byId.get(j.biz) || {})),
        places: places ? businesses.map(b => prepare(b, b)) : [] };
    })();
    indexes.set(code, promise);
    try { return await promise; }
    catch (err) { indexes.delete(code); throw err; }
  }
  const date = new Intl.DateTimeFormat(locale, { day:'numeric', month:'short', year:'numeric', timeZone:'UTC' });
  const month = new Intl.DateTimeFormat(locale, { month:'short', year:'numeric', timeZone:'UTC' });
  function posted(value) {
    if (!value || !Number.isFinite(Date.parse(value))) return '';
    if (/^\d{4}-\d{2}$/.test(value)) return month.format(new Date(value));
    return /^\d{4}-\d{2}-\d{2}$/.test(value) ? date.format(new Date(value)) : value;
  }
  // Compare calendar dates without counting short or long days at daylight-saving transitions.
  function daysLeft(value) {
    const now = new Date();
    return (Date.parse(value) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000;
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
  function salary(j, currency) {
    const lo = Number.isFinite(j.lo), hi = Number.isFinite(j.hi);
    if (!lo && !hi) return j.pay_raw || text('pay_unknown');
    const sign = currency === 'EUR' ? '€' : 'US$';
    let range = (lo ? j.lo : j.hi).toLocaleString(locale);
    if (lo && hi && j.hi !== j.lo) range += '–' + j.hi.toLocaleString(locale);
    let pay = lang === 'fr' ? range + '\u00a0' + sign : sign + range;
    if (!lo || !hi) pay = text(lo ? 'from_pay' : 'to_pay', { pay });
    return text('monthly', { pay });
  }
  function row({ item, biz, area, cat, currency, trip, code }) {
    const article = node('article', null, 'entry');
    const line = node('div', null, 'row');
    const name = places ? biz.name : item.title;
    const heading = node('h3');
    const checked = biz.trust === 'checked';
    if (!places || (biz.page ?? (checked || biz.contact))) {
      const a = node('a', name);
      a.href = local((places ? 'business/' : 'job/') + encodeURIComponent(item.id));
      heading.append(a);
    } else {
      heading.textContent = name;
      article.id = 'biz-' + biz.id;
    }
    const facts = node('ul', null, 'facts');
    const state = node('p', null, 'state');
    if (places) {
      article.classList.add('place');
      article.id = 'biz-' + biz.id;
      article.append(heading);
      const location = join(area, !$('#category')?.value && cat);
      if (location) article.append(node('p', location, 'where'));
      if (biz.ask) article.append(node('p', text('ask', { roles: biz.ask })));
      if (biz.agency) facts.append(node('li', text('agency')));
      facts.append(node('li', biz.jobs ? count('job', biz.jobs) : text('no_jobs')),
        node('li', text(biz.contact ? 'contact' : 'no_contact')));
      state.textContent = checked && biz.checked_on ? text('checked_on', { date:posted(biz.checked_on) }) :
        text(checked ? 'checked' : 'listed');
    } else {
      article.classList.add('job');
      const button = node('button');
      button.dataset.save = item.id;
      line.append(heading, button);
      const location = node('p', null, 'where');
      for (const part of [biz.name, area, savedPage && text(code)].filter(Boolean)) {
        if (location.childNodes.length) location.append(', ');
        location.append(node('span', part));
      }
      article.append(line, location, node('p', salary(item, currency), 'pay'));
      const need = item.needs?.find(k => Object.hasOwn(strings, k));
      if (item.unverified) facts.append(node('li', text('unverified_job')));
      if (strings[item.hours]) facts.append(node('li', text(item.hours)));
      if (need) facts.append(node('li', text(need)));
      const date = item.posted?.length >= 7 && posted(item.posted);
      state.dataset.state = item.status;
      if (item.closes) state.dataset.closes = item.closes;
      state.textContent = item.closes ? deadline(item.closes, jobStatus(item)) : join(jobStatus(item),
        item.status !== 'closed' && date && text(item.posted.length === 10 ? 'posted_on' : 'posted_in', { date }));
    }
    if (facts.children.length) article.append(facts);
    article.append(state);
    if (trip) article.append(node('p', tripText(trip), 'meta'));
    return article;
  }

  const fields = ['category','district','pay','published','recent','entry','has-contact','distance','buses','unknown','sort'];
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
    for (const id of fields) {
      const el = $('#' + id);
      if (!el) continue;
      if (el.type === 'checkbox') el.checked = params.get(id) === '1';
      else {
        el.value = params.get(id) ?? (id === 'category' ? initialCategory : '');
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
      a.hash = fragment(next);
    }
  }
  const collator = new Intl.Collator(locale, { sensitivity:'base' });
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
    const words = fold(params.get('q') || '').split(/\s+/);
    const cat = params.get('category'), area = params.get('district');
    const pay = params.get('pay'), km = params.get('distance'), buses = params.get('buses');
    const within = (value, limit) => !limit || (value == null ? params.has('unknown') : value <= Number(limit));
    return rows.filter(r => {
      const j = r.item;
      if (savedPage && !saved.has(j.id)) return false;
      if (!jobs && params.has('has-contact') && !r.biz.contact) return false;
      if ((cat && j.cat !== cat) || (area && r.district !== area) || !words.every(w => r.words.includes(w))) return false;
      if (jobs && ((params.has('published') && !j.pay_raw && !Number.isFinite(j.lo) && !Number.isFinite(j.hi)) ||
        (pay && (!Number.isFinite(j.lo) || j.lo < Number(pay))) ||
        (params.has('recent') && j.status === 'old') ||
        (params.has('entry') && !j.needs?.includes('no_experience')))) return false;
      r.trip = journey(r.district, r.biz);
      return within(r.trip?.km, km) && within(r.trip?.n, buses);
    });
  }
  let request = 0, active = false;
  async function render(focus = false) {
    const token = ++request;
    const params = state();
    const codes = savedPage ? (saved.size ? ['nl','fr'] : []) : [side];
    let data;
    try {
      data = await Promise.all(codes.map(load));
    } catch {
      if (token === request) announce('unavailable');
      return;
    }
    if (token !== request) return;
    active = true;
    const open = data.flatMap(d => d.jobs).filter(r => !r.item.closes || daysLeft(r.item.closes) >= 0);
    const jobs = filter(open, params, true);
    const businesses = filter(data.flatMap(d => d.places), params, false);
    if (places) {
      const counts = new Map();
      for (const { item } of open) counts.set(item.biz, (counts.get(item.biz) || 0) + 1);
      for (const { biz } of businesses) biz.jobs = counts.get(biz.id) || 0;
    }
    const matches = places ? businesses : jobs;
    const sort = params.get('sort');
    matches.sort((a, b) => compare(sort, a, b));
    const pages = Math.ceil(matches.length / 50);
    const requested = location.hash ? parseInt(new URLSearchParams(location.hash.slice(1)).get('page'), 10) : initialPage;
    const n = Math.min(pages || 1, Math.max(1, requested || 1));
    const output = document.createDocumentFragment();
    for (const r of matches.slice((n - 1) * 50, n * 50)) output.append(row(r));
    if (savedPage && jobs.length < saved.size) output.append(node('p', text('missing')));
    if (!matches.length && (!savedPage || !saved.size)) {
      const category = params.get('category');
      const bare = !places && !savedPage && category && [...params.keys()].every(k => k === 'category' || k === 'sort');
      output.append(node('p', text(savedPage ? 'saved_empty' : bare ? 'no_vacancies' : 'empty')));
      if (bare) {
        const a = node('a', text('places'));
        a.href = local(slug(side) + '/' + encodeURIComponent(category) + '/places');
        output.append(a);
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
    for (const el of all('[data-pagination]')) el.hidden = true;
    if ($('#category') && !savedPage) {
      $('main h1').textContent = !$('#category').value ? text(places ? 'all_places' : 'all_jobs') : $('#category').selectedOptions[0].textContent;
      showScene($('#category').value);
    }
    if (places) status.textContent = join(count('place', matches.length), originLabel());
    else {
      const older = jobs.filter(r => r.item.status === 'old').length;
      showJobCount(jobs.length - older, older);
    }
    paintSaved();
    updateLinks(params);
    showFilters(params);
    if (!savedPage && !places && !$('.tabs') && params.has('q')) {
      // The fixture and older static pages may lack the Places tab.
      const next = new URLSearchParams(params);
      next.set('category', params.get('category') || '');
      for (const key of ['pay','published','recent','entry','sort']) next.delete(key);
      const a = node('a', text('places'), 'matching');
      a.href = local(slug(side) + '/jobs/places') + fragment(next);
      results.prepend(a);
    }
    if (focus) {
      status.tabIndex = -1;
      status.focus();
      status.scrollIntoView({ block:'nearest' });
    }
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
      const label = el.selectedOptions?.[0]?.textContent || el.labels[0].textContent.trim();
      const value = id === 'pay' ? label + ' ' + el.value : label;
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
  function apply() {
    if ($('#pay') && !$('#pay').reportValidity()) return;
    const params = state();
    if (!results) {
      location.assign(local(slug(side) + '/jobs') + fragment(params));
      return;
    }
    if ($('.filters')) $('.filters').open = false;
    const hash = fragment(params) || '#page=1';
    if (location.hash !== hash) history.pushState(null, '', hash);
    render(true);
  }
  function navigate(focus) {
    if (!results) return;
    const p = new URLSearchParams(location.hash.slice(1));
    if (!savedPage && !active && !fields.concat('q','page').some(k => p.has(k))) return;
    restore(p);
    render(focus);
  }
  for (const el of all('.search button,.fields button')) el.disabled = false;
  $('.search button')?.addEventListener('click', apply);
  search?.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); apply(); }
  });
  $('.fields .primary')?.addEventListener('click', apply);
  $('.fields button:not(.primary)')?.addEventListener('click', () => {
    restore(new URLSearchParams());
    apply();
  });
  $('#sort')?.addEventListener('change', apply);
  addEventListener('popstate', () => navigate(true));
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
    return active && districts.has(from) && text('from', { area: districts.get(from) });
  }
  function showJobCount(open, older) {
    status.dataset.open = open;
    status.dataset.older = older;
    const summary = count('open', open) + (older ? ' · ' + count('older', older) : '');
    status.textContent = join(summary, originLabel());
  }
  let calendarDay;
  function refreshDeadlines() {
    const today = new Date().toDateString();
    if (today === calendarDay) return;
    calendarDay = today;
    let removed = 0, removedOlder = 0;
    for (const el of all('.state[data-closes]')) {
      if (el.dataset.state === 'closed') continue;
      if (daysLeft(el.dataset.closes) <= 7) {
        el.textContent = deadline(el.dataset.closes, el.dataset.state === 'old' ? text('old') : undefined);
      }
      const entry = el.closest('.entry');
      if (!entry || entry.hidden || daysLeft(el.dataset.closes) >= 0) continue;
      if (entry.contains(document.activeElement) && status) {
        status.tabIndex = -1;
        status.focus({ preventScroll:true });
      }
      entry.hidden = true;
      if (results?.contains(entry)) {
        if (el.dataset.state === 'old') removedOlder++;
        else removed++;
      }
    }
    if (!removed && !removedOlder) return;
    const [open, older = 0] = status.textContent.match(/\d+/g) || [];
    showJobCount(Math.max(0, (status.dataset.open ?? open) - removed),
      Math.max(0, (status.dataset.older ?? older) - removedOlder));
    if (!results.querySelector('.entry:not([hidden])')) {
      results.prepend(node('p', text(savedPage ? 'missing' : 'no_vacancies')));
    }
  }
  refreshDeadlines();
  addEventListener('pageshow', e => { if (e.persisted) { sync(); refreshDeadlines(); } });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshDeadlines(); });
  navigate(false);
  if (results && !savedPage && from && !location.hash) render();
  document.documentElement.classList.add('js');

  const hero = $('.hero h1');
  if (hero) {
    const name = side === 'nl' ? 'Sint Maarten' : 'Saint-Martin';
    if (hero.textContent.endsWith(name)) hero.replaceChildren(hero.textContent.slice(0, -name.length), node('span', name));
  }

  // The first frame is a complete picture. Only replace it once all three views decode.
  let scene = $('.scene[data-scene]');
  let still = scene?.querySelector('img');
  function showScene(key) {
    if (key === scene?.dataset.scene || (!key && !scene)) return;
    if (!key) {
      dispose?.();
      dispose = null;
      scene.remove();
      scene = still = null;
      return;
    }
    if (!scene) {
      scene = node('div', null, 'scene');
      scene.setAttribute('aria-hidden', 'true');
      still = new Image(960, 480);
      still.alt = '';
      scene.append(still);
      $('main h1').before(scene);
    }
    scene.dataset.scene = key;
    still.src = new URL('scenes/' + encodeURIComponent(key) + '.svg', root);
    mount();
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  let dispose;
  async function mount() {
    dispose?.();
    dispose = null;
    if (!still || reduce.matches || !still.animate || !self.IntersectionObserver || navigator.connection?.saveData) return;
    const key = scene.dataset.scene;
    const control = new AbortController();
    const options = { signal:control.signal, passive:true };
    const camera = document.createElement('div');
    camera.className = 'camera';
    const planes = ['far','subject','near'].map(part => {
      const plane = new Image();
      plane.className = 'plane ' + part;
      plane.src = still.src + '#' + part;
      camera.append(plane);
      return plane;
    });
    dispose = () => {
      control.abort();
      camera.remove();
      still.hidden = false;
    };
    try { await Promise.all(planes.map(img => img.decode())); }
    catch { return; }
    if (control.signal.aborted) return;

    const ns = 'http://www.w3.org/2000/svg';
    function svg(tag, attributes) {
      const el = document.createElementNS(ns, tag);
      for (const [name, value] of Object.entries(attributes)) el.setAttribute(name, value);
      return el;
    }
    const title = svg('svg', {class:'lettering', viewBox:'0 0 960 480'});
    const labels = {
      home:'SXM', it:'TECH', airport:'AVIATION', hotel:'HOTELS|HÔTELS', food:'FOOD|CUISINE',
      retail:'SHOPS|MAGASINS', marine:'MARINE|MER', tourism:'TOURS|TOURISME', construction:'BUILD|BÂTIMENT',
      trades:'REPAIR|ATELIER', office:'OFFICE|BUREAU', sales:'MEDIA|MÉDIAS', transport:'TRANSIT|TRANSPORT',
      security:'SECURITY|SÉCURITÉ', government:'PUBLIC', health:'HEALTH|SANTÉ', education:'SCHOOL|ÉCOLE',
      beauty:'BEAUTY|BEAUTÉ', cleaning:'CLEAN|ENTRETIEN', other:'WORK|MÉTIERS'
    };
    const names = labels[key]?.split('|') || [];
    const label = names[lang === 'fr' ? 1 : 0] || names[0] || '';
    const path = svg('path', {id:'arc', d:key === 'it' ? 'M30 212 Q480 60 930 212' : 'M30 185 Q480 15 930 185', fill:'none'});
    const letters = svg('textPath', {href:'#arc', startOffset:'50%', 'text-anchor':'middle'});
    letters.textContent = label;
    const text = svg('text', {textLength:Math.min(600, label.length * 66), lengthAdjust:'spacingAndGlyphs'});
    text.append(letters);
    title.append(path, text);
    if (['sales','cleaning','other','food'].includes(key)) camera.append(title);
    else planes[1].before(title);
    scene.append(camera);
    still.hidden = true;

    const moves = {
      hotel:["translateY(-4%)", "scaleX(1.34)"], food:["translateX(-13%)"], retail:["scale(1.06)", "scaleX(1.5)"],
      marine:["translate(17%, -5%)"], tourism:["translate(16%, -3.4%)"], construction:["translateX(9%) rotate(-3deg)"],
      trades:['rotate(-10deg)', 'translateY(-22%)'], office:['perspective(800px) rotateY(-55deg)'],
      sales:['scale(1.1)', 'scale(1.38)'], transport:['translateX(-48%)'], security:['rotate(-46deg)'],
      government:['translateY(-25%)'], health:['rotate(12deg)'], education:['scale(1.08)', 'translateY(15%)'],
      beauty:['perspective(850px) rotateY(24deg)'], cleaning:['translateX(52%)'], other:['scale(1.08)', 'translateY(-35%)']
    };
    const [action, foreground] = moves[key] || [];
    const ends = ['scale(1.07) translateY(-1%)',
      action || (key === 'airport' ? 'translateY(22%) rotate(8deg) scale(.6)' :
      key === 'home' ? 'translateX(-13%) scale(1.06)' : 'rotateY(-6deg) translateY(-3%) scale(1.12)'),
      foreground || 'scale(1.18) translateY(3%)', 'scale(.82) translateY(4%)'];
    const timeline = self.ScrollTimeline && new ScrollTimeline({source:document.scrollingElement});
    const tracks = [...planes, title].map((element, i) => {
      const animation = element.animate([{transform:'none'}, {transform:ends[i]}], timeline ?
        {timeline, rangeStart:'0px', rangeEnd:Math.round(innerHeight * .65) + 'px', fill:'both'} : {duration:1000, fill:'both'});
      if (!timeline) animation.pause();
      return animation;
    });
    let frame = 0;
    function scroll() {
      if (frame || document.hidden) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const time = Math.max(0, Math.min(1000, scrollY / (innerHeight * .65) * 1000));
        for (const animation of tracks) animation.currentTime = time;
      });
    }
    if (!timeline) {
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          addEventListener('scroll', scroll, options);
          scroll();
        } else removeEventListener('scroll', scroll);
      });
      observer.observe(scene);
      control.signal.addEventListener('abort', () => {
        observer.disconnect();
        cancelAnimationFrame(frame);
      });
    }
    if (!fine.matches) return;
    const lens = document.createElement('div');
    lens.className = 'lens';
    camera.append(lens);
    let lastMove = -Infinity;
    function point(event) {
      if (event.pointerType === 'touch') return;
      const active = event.type === 'pointermove';
      // Let the compositor interpolate between samples, even on high-rate mice.
      if (active && event.timeStamp - lastMove < 32) return;
      lastMove = active ? event.timeStamp : -Infinity;
      const box = scene.getBoundingClientRect();
      const x = active ? (event.clientX - box.left) / box.width - .5 : 0;
      const y = active ? (event.clientY - box.top) / box.height - .5 : 0;
      camera.classList.toggle('tracking', active);
      camera.style.transform = active ? 'perspective(900px) scale(1.07) rotateY(' + x*8 + 'deg) rotateX(' + -y*8 + 'deg)' : '';
      lens.style.transform = active ? 'translate(' + x*250 + '%, ' + y*125 + '%)' : '';
    }
    scene.addEventListener('pointermove', point, options);
    scene.addEventListener('pointerleave', point, options);
  }
  reduce.addEventListener('change', mount);
  mount();
})();
