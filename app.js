'use strict';
// SXM Jobs: views (home, one group, search results, saved, one shared job), filters, sort, save, share.
// Everything stays in this browser; nothing is sent anywhere.
(() => {
  // GitHub Pages can't send frame-ancestors: leave a cross-origin frame (anti-clickjacking).
  let framedElsewhere = false;
  try { framedElsewhere = window.top !== window.self && window.top.location.origin !== location.origin; } catch (err) { framedElsewhere = true; }
  if (framedElsewhere) {
    const a = document.createElement('a');
    a.href = location.href; a.target = '_top'; a.rel = 'noopener'; a.textContent = 'Open SXM Jobs';
    document.body.replaceChildren(a);
    return;
  }

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  document.documentElement.classList.add('js');

  const q = $('#q'), form = $('.find'), clear = $('#clear');
  const fHiring = $('#f-hiring'), fPay = $('#f-pay'), fOld = $('#f-old'), fArea = $('#f-area'), fSort = $('#f-sort');
  const chips = [fHiring, fPay, fOld];
  const home = $('#home'), savedHead = $('#saved-h'), status = $('#status'), savedN = $('#saved-n');
  const pick = $('#pick'), toastEl = $('#toast');
  const groups = $$('.grp');
  const JOB_ID = /^j-[0-9a-f]{8}$/;
  const KEY = 'sxmjobs.saved';
  const path = () => location.pathname + location.search;

  // ---- saved jobs (this browser only) ----
  let saved = new Set(), memoryOnly = false;
  // Re-read before every change and on 'storage' events, so two open tabs never overwrite each other's saves.
  function loadSaved() {
    if (memoryOnly) return;
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || '[]');
      // drop ids of jobs no longer listed so the count matches the Saved page
      saved = new Set(Array.isArray(v) ? v.filter((x) => typeof x === 'string' && JOB_ID.test(x) && document.getElementById(x)) : []);
    } catch (err) {
      if (err instanceof SyntaxError) saved.clear();
      else memoryOnly = true;
    }
  }
  loadSaved();

  let toastTimer;
  function toast(msg, ms = 6000) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, ms);
  }

  function paintSaved() {
    savedN.textContent = String(saved.size);
    $$('.save').forEach((b) => b.setAttribute('aria-pressed', String(saved.has(b.dataset.id))));
  }

  // ---- filtering ----
  const pressed = (b) => b.getAttribute('aria-pressed') === 'true';
  const words = () => q.value.toLowerCase().split(/\s+/).filter(Boolean);
  const filtersOn = () => chips.some(pressed) || fArea.value !== '';

  function matches(card, w) {
    const d = card.dataset;
    if (pressed(fHiring) && d.st !== 'open') return false;
    if (pressed(fPay) && d.payv === '0') return false;
    if (pressed(fOld) && (d.st === 'old' || d.st === 'closed')) return false;
    if (fArea.value && !d.area.split('|').includes(fArea.value)) return false;
    return w.every((t) => d.q.includes(t));
  }

  function sortCards() {
    const byPay = fSort.value === 'pay';
    groups.forEach((g) => {
      const box = $('.cards', g);
      const cs = [...box.children];
      cs.sort((a, b) => {
        const ra = +a.dataset.rank, rb = +b.dataset.rank, pa = +a.dataset.payv, pb = +b.dataset.payv;
        if (byPay) {
          if ((ra === 2) !== (rb === 2)) return ra === 2 ? 1 : -1; // old/closed last
          return pb - pa || ra - rb;
        }
        return ra - rb || pb - pa;
      });
      cs.forEach((c) => box.append(c));
    });
  }

  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const route = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch (err) { return ''; } };

  function focusEl(el, scroll) {
    if (!el) return;
    if (el.tabIndex < 0 && !el.hasAttribute('tabindex')) el.tabIndex = -1;
    if (scroll) el.scrollIntoView(scroll === true ? undefined : scroll);
    el.focus({ preventScroll: true });
  }

  // ---- one function decides what is on screen ----
  function view(opts = {}) {
    const h = route();
    const w = words(), fil = filtersOn();
    const one = groups.find((g) => g.id === h);
    const isJob = JOB_ID.test(h);
    const job = isJob ? document.getElementById(h) : null;
    const mode = h === 'saved' ? 'saved' : one ? 'group' : job ? 'job' : (w.length || fil) ? 'results' : 'home';

    let total = 0, oneCount = 0;
    groups.forEach((g) => {
      let k = 0;
      $$('.card', g).forEach((c) => {
        const ok = mode === 'job' ? c === job : mode === 'saved' ? saved.has(c.id) && matches(c, w) : matches(c, w);
        c.hidden = !ok;
        if (ok) k++;
      });
      const show = mode === 'group' ? g === one : mode !== 'home' && k > 0;
      g.classList.toggle('on', show);
      if (show) total += k;
      if (g === one) oneCount = k;
      $('.gcount', g).textContent = mode === 'group' && (w.length || fil) ? `${plural(k, 'job', 'jobs')} match your filters` : '';
    });

    home.hidden = mode !== 'home';
    savedHead.hidden = mode !== 'saved';
    clear.hidden = !(w.length || fil);

    let msg = '';
    if (isJob && !job) msg = 'That job is no longer listed. Pick a type of work to see what is open now.';
    else if (mode === 'results') msg = total ? `${plural(total, 'job', 'jobs')} found` : 'No jobs match. Try fewer words, or tap Clear filters.';
    else if (mode === 'saved') msg = total ? plural(total, 'saved job', 'saved jobs') : (saved.size ? 'None of your saved jobs match your filters.' : 'No saved jobs yet. Tap Save on any job to keep it here.');
    else if (mode === 'group' && oneCount === 0) msg = 'No jobs in this group match your filters. Tap Clear filters.';
    status.textContent = msg;
    // remember search and filters in this history entry, so Back/Forward restores them
    try { history.replaceState({ q: q.value, f: chips.map(pressed), a: fArea.value, sort: fSort.value }, ''); } catch (err) { /* rate-limited: skip */ }

    if (!opts.focus) return;
    if (mode === 'group') focusEl($('h2', one), true);
    else if (mode === 'job') focusEl(job, { block: 'center' });
    else if (mode === 'saved') focusEl($('h2', savedHead), true);
    else if (mode === 'home') focusEl(pick, true);
    else focusEl(status, true);
  }

  function resetFilters() {
    q.value = '';
    chips.forEach((b) => b.setAttribute('aria-pressed', 'false'));
    fArea.value = '';
  }

  function goHome() {
    resetFilters();
    if (location.hash) history.pushState(null, '', path());
    view();
    focusEl(pick, true);
  }

  // A filter changed while one shared job is open: show results instead.
  function leaveJobView() { if (JOB_ID.test(route())) history.pushState(null, '', path()); }

  // ---- events ----
  form.addEventListener('submit', (ev) => { ev.preventDefault(); view({ focus: true }); });
  q.addEventListener('input', () => {
    // A search covers every group: leave the group/saved view once, keeping it in history for Back.
    if (location.hash && words().length) history.pushState(null, '', path());
    view();
  });
  chips.forEach((b) => b.addEventListener('click', () => { b.setAttribute('aria-pressed', String(!pressed(b))); leaveJobView(); view(); }));
  fArea.addEventListener('change', () => { leaveJobView(); view(); });
  fSort.addEventListener('change', () => { sortCards(); view(); });
  clear.addEventListener('click', () => { resetFilters(); view({ focus: true }); });

  document.addEventListener('click', (ev) => {
    if (!(ev.target instanceof Element)) return;
    if (ev.target.closest('a[href="#top"]')) { ev.preventDefault(); goHome(); return; }
    // skip link: move focus without changing the hash, so the current view stays
    if (ev.target.closest('.skip')) { ev.preventDefault(); view({ focus: true }); return; }
    if (ev.target.closest('.tile')) { q.value = ''; return; } // the link's own #hash opens the group

    const save = ev.target.closest('.save');
    if (save) {
      const id = save.dataset.id;
      loadSaved();
      const removing = saved.has(id);
      if (removing) saved.delete(id); else saved.add(id);
      if (!memoryOnly) {
        try { localStorage.setItem(KEY, JSON.stringify([...saved])); }
        catch (err) { memoryOnly = true; }
      }
      paintSaved();
      toast(memoryOnly ? 'Storage unavailable. Changes last only in this tab.' :
        removing ? 'Removed from saved jobs.' : 'Saved. Find it under Saved jobs at the top.');
      if (removing && route() === 'saved') {
        // the card disappears: keep keyboard users in place
        const all = $$('.save'), i = all.indexOf(save);
        view();
        const next = all.slice(i + 1).concat(all.slice(0, i).reverse()).find((b) => !b.closest('.card').hidden && b.closest('.grp.on'));
        focusEl(next || $('h2', savedHead), { block: 'nearest' });
      }
      return;
    }

    const share = ev.target.closest('.share');
    if (share) {
      const url = `${location.origin}${location.pathname}#${share.dataset.id}`;
      const text = `Job: ${share.dataset.title}. How to apply:`;
      const copy = () => {
        if (!navigator.clipboard) { toast(`Copy this link: ${url}`, 15000); return; }
        navigator.clipboard.writeText(`${text} ${url}`)
          .then(() => toast('Link copied. Paste it in a chat.'), () => toast(`Copy this link: ${url}`, 15000));
      };
      if (navigator.share) navigator.share({ title: 'SXM Jobs', text, url }).catch((err) => { if (!err || err.name !== 'AbortError') copy(); });
      else copy();
    }
  });

  function restore(s) {
    const ok = s && typeof s.q === 'string' && Array.isArray(s.f) && s.f.length === chips.length && typeof s.a === 'string';
    if (!ok) return false;
    q.value = s.q;
    chips.forEach((b, i) => b.setAttribute('aria-pressed', String(s.f[i] === true)));
    fArea.value = [...fArea.options].some((o) => o.value === s.a) ? s.a : '';
    const sort = s.sort === 'hiring' ? 'hiring' : 'pay';
    if (fSort.value !== sort) {
      fSort.value = sort;
      sortCards();
    }
    return true;
  }

  const onRoute = () => {
    const h = route();
    // a visited entry restores its own search; a fresh link to a group, Saved or a job starts without one
    if (!restore(history.state)) resetFilters();
    view({ focus: true });
  };
  window.addEventListener('storage', (ev) => {
    if (ev.key !== KEY && ev.key !== null) return;
    loadSaved();
    paintSaved();
    view();
  });
  // every history entry differs by hash, so hashchange covers Back/Forward too (popstate would double-fire)
  window.addEventListener('hashchange', onRoute);

  restore(history.state);
  sortCards(); // the browser may restore the sort select on reload: match the cards to it
  paintSaved();
  view({ focus: Boolean(location.hash) });
})();
