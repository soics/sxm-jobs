// Home hero entry (root page only). Small on purpose: it decides whether the 3D scene may run,
// then loads three, gsap and lenis after first paint. Everything meaningful is already HTML.
const cine = document.querySelector('.cine');

function allowed() {
  if (!cine || location.search.includes('poster')) return false;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  const c = navigator.connection;
  if (c && (c.saveData || /(^|-)2g$|^3g$/.test(c.effectiveType || ''))) return false;
  if (navigator.deviceMemory && navigator.deviceMemory < 4) return false;
  if ((navigator.hardwareConcurrency || 0) < 4) return false;
  try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; }
}

// First visit per session only: a split-flap "SXM -> YOUR NEXT JOB" (at most 1.2 s) while the scene downloads.
// It covers nothing you can use (pointer-events: none) and any key, tap or wheel ends it.
function intro() {
  try { if (sessionStorage.getItem('sxm-intro')) return; sessionStorage.setItem('sxm-intro', '1'); } catch { return; }
  let finished; const over = new Promise(r => (finished = r));
  const el = document.createElement('div');
  el.className = 'intro'; el.setAttribute('aria-hidden', 'true'); el.textContent = 'SXM';
  cine.querySelector('.cine-stage').append(el);
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', t0 = performance.now();
  const flip = (word, k) => [...word].map((c, i) => c === ' ' || i < k ? c : glyphs[(Math.random() * 36) | 0]).join('');
  const done = () => { clearInterval(timer); finished(); el.classList.add('out'); setTimeout(() => el.remove(), 250); for (const e of ends) removeEventListener(e, done); };
  const timer = setInterval(() => {
    const t = performance.now() - t0;
    if (t < 450) el.textContent = flip('SXM', (t / 120) | 0);
    else if (t < 1000) el.textContent = flip('YOUR NEXT JOB', ((t - 450) / 38) | 0);
    else { el.textContent = 'YOUR NEXT JOB'; done(); }
  }, 40);
  const ends = ['keydown', 'pointerdown', 'wheel']; // not 'scroll': the page fires one by itself while loading; touch and keys start with these
  for (const e of ends) addEventListener(e, done, { once: true, passive: true });
  return over;
}

const when = self.requestIdleCallback || (f => setTimeout(f, 200));
// #debug and ?still (the poster render) skip the gate so the scene can be tuned and photographed on any machine.
const ok = allowed();
if (ok || location.hash === '#debug' || location.search.includes('still')) {
  cine.classList.add('cine-on'); // room for the scroll story; it is below the fold, so nothing visible moves
  const intro_ = ok && intro(); // the scene starts after the intro: its setup would freeze the flaps
  addEventListener('load', () => Promise.resolve(intro_).then(() => when(() => import('./scene.js').then(m => m.start(cine)).catch(() => cine.classList.remove('live')))), { once: true });
}
