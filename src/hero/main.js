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

// First visit per session only: a pre-flight checklist (top left, aria-hidden, never blocks anything) whose
// lines tick on real events: the job count is in the page, fonts are ready, the aircraft (scene) is loaded.
function checklist(signal) {
  try {
    if (sessionStorage.getItem('sxm-intro') || scrollY) return null;
    sessionStorage.setItem('sxm-intro', '1');
  } catch { return null; }
  const el = document.createElement('ol');
  el.className = 'preflight';
  el.setAttribute('aria-hidden', 'true');
  const items = { jobs: `${cine.dataset.open || ''} JOBS LOADED`, fonts: 'TYPE SET', aircraft: 'AIRCRAFT READY' };
  for (const [k, text] of Object.entries(items)) {
    const li = document.createElement('li');
    li.dataset.k = k;
    li.textContent = text;
    el.append(li);
  }
  cine.querySelector('.cine-stage').append(el);
  const tick = k => el.querySelector(`[data-k="${k}"]`)?.classList.add('ok');
  let timer;
  const close = () => { clearTimeout(timer); el.classList.add('out'); timer = setTimeout(() => el.remove(), 400); };
  tick('jobs');
  document.fonts.ready.then(() => tick('fonts'));
  signal.addEventListener('abort', () => el.remove(), { once:true });
  timer = setTimeout(close, 4000);   // never linger, even on a slow model download
  for (const e of ['wheel', 'touchmove', 'keydown']) addEventListener(e, close, { once:true, passive:true, signal });
  return { ready() { tick('aircraft'); clearTimeout(timer); timer = setTimeout(close, 700); } };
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
  const pre = !still && !debug ? checklist(signal) : null;
  const when = self.requestIdleCallback || (f => setTimeout(f, 100));
  when(async () => {
    try {
      if (signal.aborted) return;
      const scene = await import('./scene.js');
      if (signal.aborted || (!still && !debug && scrollY > cine.offsetTop)) return stop();
      stage.querySelector('.poster').after(canvas);
      cine.classList.add('cine-on');
      await scene.start(cine, canvas, context, signal, stop);
      pre?.ready();
      if (!still && !signal.aborted) (await import('./story.js')).start(cine, signal);
    } catch (e) {
      stop();
      if (debug || still) console.error(e);
    }
  }, { timeout:1200 });
}

addEventListener('pageshow', () => requestAnimationFrame(() => requestAnimationFrame(mount)));
