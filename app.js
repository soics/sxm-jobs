'use strict';
// SXM Jobs: views (home, one group, search results, saved, one shared job), filters, sort, save, share.
// Everything stays in this browser; nothing is sent anywhere.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  document.documentElement.classList.add('js');

  const q = $('#q'), form = $('.find'), clear = $('#clear');
  const fHiring = $('#f-hiring'), fPay = $('#f-pay'), fOld = $('#f-old'), fArea = $('#f-area'), fSort = $('#f-sort');
  const chips = [fHiring, fPay, fOld];
  const home = $('#home'), savedHead = $('#saved-h'), status = $('#status'), savedN = $('#saved-n'), pick = $('#pick');
  const groups = $$('.grp');
  const JOB_ID = /^j-[0-9a-f]{8}$/;
  const KEY = 'sxmjobs.saved';

  // ---- saved jobs (this browser only) ----
  let saved = new Set();
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]');
    if (Array.isArray(v)) saved = new Set(v.filter((x) => typeof x === 'string' && JOB_ID.test(x)));
  } catch { /* storage blocked: saving still works until the page closes */ }
  const store = () => { try { localStorage.setItem(KEY, JSON.stringify([...saved])); } catch { /* ignore */ } };

  let toastTimer;
  function toast(msg) {
    let t = $('.toast');
    if (!t) { t = document.createElement('p'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); }
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 2200);
  }

  function paintSaved() {
    savedN.textContent = String(saved.size);
    $$('.save').forEach((b) => {
      const on = saved.has(b.dataset.id);
      b.setAttribute('aria-pressed', String(on));
      b.textContent = on ? 'Saved' : 'Save';
    });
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
    if (fArea.value && d.area !== fArea.value) return false;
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

  // ---- one function decides what is on screen ----
  function view(opts = {}) {
    const h = decodeURIComponent(location.hash.slice(1));
    const w = words(), fil = filtersOn();
    const one = groups.find((g) => g.id === h);
    const job = JOB_ID.test(h) ? document.getElementById(h) : null;
    const mode = h === 'saved' ? 'saved' : one ? 'group' : job ? 'job' : (w.length || fil) ? 'results' : 'home';

    let total = 0, oneCount = 0;
    groups.forEach((g) => {
      let k = 0;
      $$('.card', g).forEach((c) => {
        const ok = mode === 'saved' ? saved.has(c.id) : mode === 'job' ? c === job : matches(c, w);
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
    if (mode === 'results') msg = total ? `${plural(total, 'job', 'jobs')} found` : 'No jobs match. Try fewer words, or tap Clear filters.';
    else if (mode === 'saved') msg = total ? plural(total, 'saved job', 'saved jobs') : 'No saved jobs yet. Tap Save on any job to keep it here.';
    else if (mode === 'group' && oneCount === 0) msg = 'No jobs in this group match your filters. Tap Clear filters.';
    else if (mode === 'job' && !job) msg = 'That job is no longer listed.';
    status.textContent = msg;

    if (!opts.focus) return;
    if (mode === 'group') {
      const h2 = $('h2', one);
      h2.tabIndex = -1;
      one.scrollIntoView();
      h2.focus({ preventScroll: true });
    } else if (mode === 'job') {
      job.scrollIntoView({ block: 'center' });
      job.focus({ preventScroll: true });
      job.classList.add('flash');
    } else if (mode === 'saved') {
      savedHead.scrollIntoView();
    }
  }

  function goHome() {
    q.value = '';
    chips.forEach((b) => b.setAttribute('aria-pressed', 'false'));
    fArea.value = '';
    if (location.hash) history.pushState(null, '', location.pathname + location.search);
    view();
    window.scrollTo(0, 0);
    pick.focus({ preventScroll: true });
  }

  // ---- events ----
  form.addEventListener('submit', (ev) => { ev.preventDefault(); q.blur(); status.scrollIntoView({ block: 'center' }); });
  q.addEventListener('input', () => {
    // a search covers every group, so leave a group/saved view first
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    view();
  });
  chips.forEach((b) => b.addEventListener('click', () => { b.setAttribute('aria-pressed', String(!pressed(b))); view(); }));
  fArea.addEventListener('change', () => view());
  fSort.addEventListener('change', () => { sortCards(); view(); });
  clear.addEventListener('click', () => {
    q.value = '';
    chips.forEach((b) => b.setAttribute('aria-pressed', 'false'));
    fArea.value = '';
    view();
    q.focus();
  });

  document.addEventListener('click', (ev) => {
    const a = ev.target.closest('a[href="#top"]');
    if (a) { ev.preventDefault(); goHome(); return; }
    const tile = ev.target.closest('.tile');
    if (tile) { q.value = ''; return; } // the link's own #hash opens the group

    const save = ev.target.closest('.save');
    if (save) {
      const id = save.dataset.id;
      if (saved.has(id)) { saved.delete(id); toast('Removed from saved jobs'); } else { saved.add(id); toast('Saved. Find it under Saved jobs.'); }
      store();
      paintSaved();
      if (location.hash === '#saved') view();
      return;
    }

    const share = ev.target.closest('.share');
    if (share) {
      const url = `${location.origin}${location.pathname}#${share.dataset.id}`;
      const text = `Job: ${share.dataset.title}. How to apply:`;
      if (navigator.share) {
        navigator.share({ title: 'SXM Jobs', text, url }).catch(() => { /* user closed the share sheet */ });
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(`${text} ${url}`).then(() => toast('Link copied. Paste it in a chat.'), () => toast(url));
      } else {
        toast(url);
      }
    }
  });

  window.addEventListener('hashchange', () => view({ focus: true }));
  window.addEventListener('popstate', () => view({ focus: true }));

  sortCards();
  paintSaved();
  view({ focus: Boolean(location.hash) });
})();
