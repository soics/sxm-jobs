// Runs before the stylesheet so a saved appearance never flashes the other palette. app.js owns the selector.
// The browser's own bar takes the page's colour: two tags in the head, for whoever follows the system's appearance.
self.sxmBar = theme => {
  for (const tag of document.querySelectorAll('meta[name="theme-color"]')) {
    const own = /dark/.test(tag.media) ? 'dark' : 'light';
    tag.content = (theme === 'dark' || theme === 'light' ? theme : own) === 'dark' ? '#12181c' : '#ffffff';
  }
};
// The site is dark, as Myths wants it, unless the visitor chose the light look or their system's own.
try {
  const theme = localStorage.getItem('sxmjobs.theme');
  if (theme === 'light' || theme === 'system') document.documentElement.dataset.theme = theme;
  self.sxmBar(theme || 'dark');
} catch { /* Storage is blocked: dark. */ }

document.documentElement.classList.add('script');   // what needs a script may show from the first paint
// A page change the browser breaks off half way is no error of the page.
for (const type of ['pageswap', 'pagereveal']) addEventListener(type, e => { e.viewTransition?.ready.catch(() => {}); e.viewTransition?.finished.catch(() => {}); });
// A tapped house on the street hands over where its window was (app.js); the page behind it opens through that window (style.css).
addEventListener('pagereveal', e => {
  let from = null;
  try { from = JSON.parse(sessionStorage.getItem('sxmjobs.window')); sessionStorage.removeItem('sxmjobs.window'); } catch { /* Storage is blocked. */ }
  if (!e.viewTransition || from?.to !== location.pathname || Date.now() - from.at > 5000) return;
  const root = document.documentElement;
  root.style.setProperty('--wx', from.x + 'px'); root.style.setProperty('--wy', from.y + 'px');
  root.classList.add('through');
  e.viewTransition.finished.finally(() => root.classList.remove('through')).catch(() => {});
});

// The 3D landing scrolls through several screens. Its length has to be there before the first layout, or the browser puts
// a reloaded page back in the wrong place. src/hero/main.js asks the same question and takes the class away if it fails.
self.sxmFlight = () => {
  const net = navigator.connection;
  return !matchMedia('(prefers-reduced-motion: reduce)').matches && !net?.saveData && !/(^|-)2g$|^3g$/.test(net?.effectiveType) &&
    !!self.DecompressionStream && !!self.WebGL2RenderingContext && (navigator.deviceMemory ?? 4) >= 4 &&
    innerHeight >= 560 && !/[?&](poster|still)\b/.test(location.search);
};
if (self.sxmFlight()) document.documentElement.classList.add('flight');
