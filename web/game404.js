// "Land the plane": the 404 page's small game (2D canvas, no libraries).
// Fly in over Maho Beach and touch down on runway 10. Arrow keys or the buttons: up/down pitch, left/right throttle.
// Reduced motion or no JavaScript: the game never shows and the page stays a plain 404.
(() => {
  'use strict';
  const box = document.querySelector('.game');
  if (!box || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = box.querySelector('canvas'), ctx = canvas.getContext('2d');
  const say = box.querySelector('[role=status]'), start = box.querySelector('[data-start]');
  const W = 640, H = 240, SEA = 200, BEACH = 330, FENCE = 352, RWY = 370, END = 630;
  const words = {
    ready: 'Approach from Maho Beach. Land gently on the runway. / Approche par Maho Beach : posez-vous en douceur sur la piste.',
    landed: 'Landed. Welcome to SXM. / Atterrissage réussi. Bienvenue à SXM.',
    hard: 'Too hard on the runway. Try again. / Atterrissage trop dur. Réessayez.',
    fast: 'Too fast on the runway. Try again. / Trop rapide sur la piste. Réessayez.',
    sea: 'Into the lagoon. Try again. / Dans le lagon. Réessayez.',
    beach: 'Too low over Maho Beach. Try again. / Trop bas au-dessus de Maho Beach. Réessayez.',
    long: 'Past the runway: go around. / Piste dépassée : remise des gaz.',
  };
  const held = new Set();
  let plane, frame = 0, last = 0;
  const color = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || '#888';
  canvas.width = W; canvas.height = H;

  function reset() {
    plane = { x: 20, y: 60, vy: 0, speed: 1.6 };
    say.textContent = words.ready;
  }
  function end(key) {
    cancelAnimationFrame(frame); frame = 0;
    say.textContent = words[key];
    start.hidden = false; start.focus();
  }
  function step(t) {
    const dt = Math.min(2, (t - (last || t)) / 16.7); last = t;
    if (held.has('up')) plane.vy -= .03 * dt;
    if (held.has('down')) plane.vy += .03 * dt;
    if (held.has('faster')) plane.speed = Math.min(2.4, plane.speed + .02 * dt);
    if (held.has('slower')) plane.speed = Math.max(.8, plane.speed - .02 * dt);
    plane.vy = Math.max(-1.2, Math.min(1.6, plane.vy + (1.7 - plane.speed) * .004 * dt)); // slow planes sink
    plane.x += plane.speed * dt; plane.y += plane.vy * dt;
    if (plane.y < 8) { plane.y = 8; plane.vy = 0; }
    draw();
    if (plane.x > END) return end('long');
    if (plane.y >= SEA) {
      if (plane.x < BEACH) return end('sea');
      if (plane.x < RWY) return end('beach');
      return end(plane.vy > .7 ? 'hard' : plane.speed > 1.9 ? 'fast' : 'landed');
    }
    frame = requestAnimationFrame(step);
  }
  function draw() {
    ctx.fillStyle = color('--night'); ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = color('--lagoon'); ctx.fillRect(0, SEA, BEACH, H - SEA);
    ctx.fillStyle = color('--sand'); ctx.fillRect(BEACH, SEA - 2, FENCE - BEACH, H - SEA + 2);
    ctx.fillStyle = color('--board'); ctx.fillRect(FENCE, SEA - 14, 3, 14); // the airport fence behind the beach
    ctx.fillStyle = '#3b3e44'; ctx.fillRect(RWY, SEA, W - RWY, H - SEA);
    ctx.fillStyle = color('--amber');
    for (let x = RWY + 6; x < W; x += 22) ctx.fillRect(x, SEA + 18, 12, 3);
    ctx.save(); ctx.translate(plane.x, plane.y); ctx.rotate(Math.atan2(plane.vy, plane.speed * 2));
    ctx.fillStyle = color('--flap-ink');
    ctx.fillRect(-18, -3, 36, 6); ctx.fillRect(-4, -2, 10, 14); ctx.fillRect(-18, -11, 5, 9);
    ctx.restore();
  }
  function play() {
    reset(); start.hidden = true; last = 0; canvas.focus();
    frame = requestAnimationFrame(step);
  }
  const keys = { ArrowUp: 'up', ArrowDown: 'down', ArrowRight: 'faster', ArrowLeft: 'slower' };
  canvas.addEventListener('keydown', e => { if (keys[e.key]) { held.add(keys[e.key]); e.preventDefault(); } });
  canvas.addEventListener('keyup', e => held.delete(keys[e.key]));
  for (const b of box.querySelectorAll('[data-hold]')) {
    const on = e => { held.add(b.dataset.hold); e.preventDefault(); }, off = () => held.delete(b.dataset.hold);
    b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off);
    b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off);
    b.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') on(e); });
    b.addEventListener('keyup', off);
  }
  start.addEventListener('click', play);
  box.hidden = false; reset(); draw();
})();
