// Runs before the stylesheet so a saved appearance never flashes the other palette. app.js owns the selector.
// The browser's own bar takes the page's colour: two tags in the head, for whoever follows the system's appearance.
self.sxmBar = theme => {
  for (const tag of document.querySelectorAll('meta[name="theme-color"]')) {
    const own = /dark/.test(tag.media) ? 'dark' : 'light';
    tag.content = (theme === 'dark' || theme === 'light' ? theme : own) === 'dark' ? '#12181c' : '#ffffff';
  }
};
// Dark unless the visitor chose the light look or their system's own.
try {
  const theme = localStorage.getItem('sxmjobs.theme');
  if (theme === 'light' || theme === 'system') document.documentElement.dataset.theme = theme;
  self.sxmBar(theme || 'dark');
} catch { /* Storage is blocked: dark. */ }

document.documentElement.classList.add('script');   // what needs a script may show from the first paint
// A job whose closing day is over on the island (build.py, ends) never shows, not even before app.js has looked and counted it out.
const over = (document.currentScript?.dataset.ends ?? '').split(' ').filter(day => day && day < new Date(Date.now() - 4 * 36e5).toISOString().slice(0, 10));
if (over.length && document.adoptedStyleSheets) {
  const sheet = new CSSStyleSheet();
  sheet.insertRule(over.map(day => `html:not(.js) .entry:has([data-closes="${day}"])`).join() + '{display:none!important}');
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
}

// The address of our own list this tab was on just before this page, or ''. Asked before the first paint, so the way back never changes its name in sight.
const depth = history.length;
let fresh = performance.getEntriesByType('navigation')[0]?.type === 'navigate';
addEventListener('pageshow', e => { if (e.persisted) fresh = false; });
self.sxmCame = () => {
  const nav = self.navigation;
  // Without the Navigation API only a page just opened from the list is sure to stand right behind it.
  const url = nav?.currentEntry ? nav.entries()[nav.currentEntry.index - 1]?.url : fresh && depth > 1 && history.length === depth && document.referrer;
  return url && url.startsWith(location.origin + '/') && /\/(saved|(sint-maarten|saint-martin)\/[a-z]+(\/places)?(\/\d+)?)\/$/.test(new URL(url).pathname) ? url : '';
};
if (self.sxmCame()) document.documentElement.classList.add('came');

// The light of the hour. The sun at Princess Juliana, to about a minute: its declination and the equation of time for this day.
// now, rise and set are minutes of the island's day (UTC-4, no summer time), height is degrees above the horizon.
self.sxmSun = (date = new Date()) => {
  const at = new Date(date - 4 * 36e5), n = Math.floor((at - Date.UTC(at.getUTCFullYear(), 0, 0)) / 864e5), rad = Math.PI / 180;
  const b = 2 * Math.PI * (n - 81) / 364, lat = 18.04 * rad, tilt = 23.45 * rad * Math.sin(2 * Math.PI * (284 + n) / 365);
  const late = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b), noon = 720 + 4 * 63.11 - late - 240;
  const now = at.getUTCHours() * 60 + at.getUTCMinutes(), across = Math.cos(lat) * Math.cos(tilt), up = Math.sin(lat) * Math.sin(tilt);
  const half = 4 * Math.acos((Math.sin(-.833 * rad) - up) / across) / rad;
  return { now, rise:noon - half, set:noon + half, height:Math.asin(up + across * Math.cos((now - noon) / 4 * rad)) / rad };
};
// Height of the sun, then the light high up and the light low down, before noon and after it. style.css lays them thinly over its own dark.
const LIGHT = [
  [-14, [52, 80, 138], [36, 58, 106],   [52, 80, 138], [36, 58, 106]],     // night
  [-5,  [70, 112, 158], [206, 116, 96], [66, 98, 148], [222, 92, 62]],     // first light, dusk
  [1,   [214, 150, 132], [255, 164, 112], [232, 116, 62], [255, 122, 46]], // sunrise, sunset
  [9,   [132, 186, 218], [250, 208, 160], [250, 168, 66], [255, 154, 42]], // early, gold
  [22,  [96, 180, 236], [160, 212, 238], [118, 182, 220], [246, 206, 134]],// morning, afternoon
  [44,  [66, 156, 240], [124, 204, 246], [66, 156, 240], [124, 204, 246]], // noon
];
self.sxmLight = date => {
  const { now, rise, set, height } = self.sxmSun(date), late = now > (rise + set) / 2 || now < rise - 180 ? 2 : 0;
  let i = 0; while (i < LIGHT.length - 2 && height > LIGHT[i + 1][0]) i++;
  const part = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a))), t = part(height, LIGHT[i][0], LIGHT[i + 1][0]);
  const mix = k => LIGHT[i][k].map((v, c) => Math.round(v + (LIGHT[i + 1][k][c] - v) * t)).join(' ');
  // By day the light comes from where the sun stands, east on the left; by night the place goes back unseen.
  const day = now >= rise && now < set, gone = day ? (now - rise) / (set - rise) : 1 - ((now - set + 1440) % 1440) / (1440 - set + rise);
  return { '--day':mix(1 + late), '--low':mix(2 + late), '--sun-x':(gone * 100).toFixed(1) + '%', '--dark':(1 - part(height, -9, 4)).toFixed(3) };
};
const shine = () => { for (const [name, value] of Object.entries(self.sxmLight())) document.documentElement.style.setProperty(name, value); };
shine();
if (self.sxmLight()['--dark'] > .5) document.documentElement.classList.add('dusk');   // the landing's night picture, for as long as this page stands
setInterval(shine, 60000); addEventListener('visibilitychange', shine);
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
const jobsLink = document.currentScript?.dataset.landing;
if (jobsLink) {
  const skipLanding = () => {
    self.sxmSkip = true;
    addEventListener('pageswap', e => e.viewTransition?.skipTransition(), { once:true });
    try { sessionStorage.setItem('sxmjobs.skip', '1'); } catch { /* This navigation still works without storage. */ }
  };
  const restore = () => {
    try { self.sxmSkip = sessionStorage.getItem('sxmjobs.skip') === '1'; } catch { /* Storage is blocked. */ }
  };
  // A reload of the landing asks for the landing again.
  if (performance.getEntriesByType('navigation')[0]?.type === 'reload') try { sessionStorage.removeItem('sxmjobs.skip'), sessionStorage.removeItem('sxmjobs.slow'); } catch { /* Storage is blocked. */ }
  restore();
  addEventListener('pageshow', event => { if (event.persisted) restore(); });
  const direct = () => {
    if (location.hash !== '#jobs') return;
    skipLanding();
    location.replace(jobsLink);
  };
  direct();
  addEventListener('hashchange', direct);
  document.addEventListener('click', event => {
    if (event.target.closest('.loader-jobs a') && !event.ctrlKey && !event.metaKey && !event.shiftKey) skipLanding();
  }, true);
}
self.sxmFlight = () => {
  if (self.sxmSkip) return false;
  // Too slow here a moment ago (src/hero/main.js): no second wait in this visit. A reload tries again.
  try { if (sessionStorage.getItem('sxmjobs.slow')) return false; } catch { /* Storage is blocked. */ }
  const net = navigator.connection;
  return !matchMedia('(prefers-reduced-motion: reduce)').matches && !net?.saveData && !/(^|-)2g$|^3g$/.test(net?.effectiveType) &&
    !!self.DecompressionStream && !!self.WebGL2RenderingContext && (navigator.deviceMemory ?? 4) >= 4 &&
    innerHeight >= 560 && !/[?&](poster|still)\b/.test(location.search);
};
// Only a page that has the landing (build.py marks its tag): elsewhere nothing would ever take the loading screen's lock away.
if (jobsLink && self.sxmFlight()) {
  const root = document.documentElement.classList;
  root.add('flight');
  // Without the island's file, or while it hangs, this is a normal short page. src/hero/main.js stops the clock when it arrives in time.
  // The page gets shorter at the top only, never under a finger.
  const shorten = () => { if (scrollY < 9) { removeEventListener('scroll', shorten); root.remove('flight'); } };
  const leave = () => { self.sxmLate = true; root.remove('loading'); addEventListener('scroll', shorten, { passive:true }); shorten(); };
  self.sxmWait = setTimeout(leave, 12000);
  addEventListener('error', e => { if (/\/hero\/assets\/main-/.test(e.target.src)) leave(); }, true);
  // The loading screen covers a fresh landing. Back and Forward return to the place on the page, and #fly has a screen of its own.
  if (!/^#(?!debug)./.test(location.hash) && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') {
    // Every time, also from one side of the island to the other: nobody scrolls a flight that is still being built.
    root.add('loading');
  }
}
