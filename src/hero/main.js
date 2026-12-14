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

const when = self.requestIdleCallback || (f => setTimeout(f, 200));
// #debug and ?still (the poster render) skip the gate so the scene can be tuned and photographed on any machine.
if (allowed() || location.hash === '#debug' || location.search.includes('still')) {
  cine.classList.add('cine-on'); // room for the scroll story; it is below the fold, so nothing visible moves
  addEventListener('load', () => when(() => import('./scene.js').then(m => m.start(cine)).catch(() => cine.classList.remove('live'))), { once: true });
}
