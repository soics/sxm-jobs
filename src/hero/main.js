// Everything meaningful is HTML. Even the debug view honours motion and network preferences.
const cine = document.querySelector('.cine');
const params = new URLSearchParams(location.search);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const connection = navigator.connection;
const still = params.has('still'), debug = location.hash === '#debug';

function allowed() {
  if (!cine || params.has('poster') || reduced.matches || connection?.saveData ||
      /(^|-)2g$|^3g$/.test(connection?.effectiveType)) return false;
  // No core-count check: a 2-core laptop with an integrated GPU holds 60 fps. The scene's own
  // frame-time fallback drops weak devices to the poster after a few seconds.
  if (!debug && !still && (navigator.deviceMemory ?? 4) < 4) return false;
  return true;
}

// First visit per session only: a split-flap "SXM -> YOUR NEXT JOB" (at most 1.2 s) while the scene downloads.
// It covers nothing you can use (pointer-events: none) and any key, tap or wheel ends it.
function intro(signal) {
  try {
    if (sessionStorage.getItem('sxm-intro') || scrollY) return;
    sessionStorage.setItem('sxm-intro', '1');
  } catch { return; }
  const el = document.createElement('div');
  el.className = 'intro';
  el.setAttribute('aria-hidden', 'true');
  el.textContent = 'SXM';
  cine.querySelector('.cine-stage').append(el);
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', t0 = performance.now();
  const flip = (word, k) => [...word].map((c, i) => c === ' ' || i < k ? c : glyphs[(Math.random() * 36) | 0]).join('');
  const inputs = new AbortController();
  function done() {
    clearInterval(timer);
    inputs.abort();
    el.remove();
  }
  const timer = setInterval(() => {
    const t = performance.now() - t0;
    if (t < 450) el.textContent = flip('SXM', (t / 120) | 0);
    else if (t < 1100) el.textContent = flip('YOUR NEXT JOB', ((t - 450) / 38) | 0);
    else done();
  }, 40);
  signal.addEventListener('abort', done, { once:true });
  for (const e of ['keydown','pointerdown','wheel','scroll','touchstart']) {
    addEventListener(e, done, { passive:true, signal:inputs.signal });
  }
}

function mount() {
  if (!allowed()) return;
  const stage = cine.querySelector('.cine-stage');
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  let context;
  try { context = canvas.getContext('webgl2', { alpha:false, preserveDrawingBuffer:still }); }
  catch { return; }
  if (!context) return;
  const controller = new AbortController(), { signal } = controller;
  function stop() {
    if (signal.aborted) return;
    controller.abort();
    canvas.remove();
    const top = cine.getBoundingClientRect().top, y = scrollY;
    const height = cine.offsetHeight;
    cine.classList.remove('live', 'cine-on');
    // Keep the board in place if quality drops while the reader is already below it.
    if (top < 0 && height > cine.offsetHeight) scrollTo(0, y + Math.max(top, cine.offsetHeight - height));
  }
  const recheck = () => { if (!allowed()) stop(); };
  reduced.addEventListener('change', recheck, { signal });
  connection?.addEventListener?.('change', recheck, { signal });
  addEventListener('pagehide', stop, { signal });
  canvas.addEventListener('webglcontextlost', stop, { signal });
  if (!still && !debug) intro(signal);
  const when = self.requestIdleCallback || (f => setTimeout(f, 100));
  when(async () => {
    try {
      if (signal.aborted) return;
      const scene = await import('./scene.js');
      if (signal.aborted || (!still && !debug && scrollY > cine.offsetTop)) return stop();
      stage.querySelector('.poster').after(canvas);
      cine.classList.add('cine-on');
      await scene.start(cine, canvas, context, signal, stop);
      if (!still && !signal.aborted) (await import('./story.js')).start(cine, signal);
    } catch (e) {
      stop();
      if (debug || still) console.error(e);
    }
  }, { timeout:1200 });
}

addEventListener('pageshow', () => requestAnimationFrame(() => requestAnimationFrame(mount)));
