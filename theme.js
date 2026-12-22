// Runs before the stylesheet so a saved appearance never flashes the other palette. app.js owns the selector.
// The browser's own bar takes the page's colour: two tags in the head, one for each appearance of the system.
self.sxmBar = theme => {
  for (const tag of document.querySelectorAll('meta[name="theme-color"]')) {
    const own = /dark/.test(tag.media) ? 'dark' : 'light';
    tag.content = (theme === 'dark' || theme === 'light' ? theme : own) === 'dark' ? '#12181c' : '#ffffff';
  }
};
try {
  const theme = localStorage.getItem('sxmjobs.theme');
  if (theme === 'dark' || theme === 'light') document.documentElement.dataset.theme = theme;
  self.sxmBar(theme);
} catch { /* Storage is blocked: follow the system. */ }

// The 3D landing scrolls through several screens. Its length has to be there before the first layout, or the browser puts
// a reloaded page back in the wrong place. src/hero/main.js asks the same question and takes the class away if it fails.
self.sxmFlight = () => {
  const net = navigator.connection;
  return !matchMedia('(prefers-reduced-motion: reduce)').matches && !net?.saveData && !/(^|-)2g$|^3g$/.test(net?.effectiveType) &&
    !!self.DecompressionStream && !!self.WebGL2RenderingContext && (navigator.deviceMemory ?? 4) >= 4 &&
    innerHeight >= 560 && !/[?&](poster|still)\b/.test(location.search);
};
if (self.sxmFlight()) document.documentElement.classList.add('flight');
