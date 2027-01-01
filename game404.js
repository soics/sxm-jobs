// "Land the plane": the 404 page's small game (2D canvas, no libraries).
// Fly in over Maho Beach and touch down on runway 10. Arrow keys or the buttons: up/down pitch, left/right throttle.
// Reduced motion or no JavaScript: the game never shows and the page stays a plain 404.
(() => {
  'use strict';
  // Papiamentu left the site on 22 December 2026: its old addresses go to the same page in English.
  if (/\/pap(\/|$)/.test(location.pathname)) { location.replace(location.pathname.replace(/^\/+/, '/').replace(/\/pap(?=\/|$)/, '/en') + location.search + location.hash); return; }
  // One page answers every wrong address: show the language of that address, or English and French.
  const asked = location.pathname.split('/').find(p => document.querySelector(`.missing[lang="${CSS.escape(p)}"]`));
  for (const part of document.querySelectorAll('.missing')) part.hidden = asked ? part.lang !== asked : !['en', 'fr'].includes(part.lang);
  if (asked) document.title = `${document.querySelector(`.missing[lang="${asked}"] h1`).textContent} – SXM Job Hunter`;
  const box = document.querySelector('.game');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!box) return;
  const canvas = box.querySelector('canvas'), ctx = canvas.getContext('2d');
  if (!ctx) return;
  const say = box.querySelector('[role=status]'), start = box.querySelector('[data-start]');
  const W = 640, H = 240, SEA = 200, BEACH = 330, FENCE = 352, RWY = 370, END = 630;
  // The page itself is written in English and French; an address in one language gets the game in that language only.
  const WORDS = {
    en: { title: 'Land the plane', play: 'Play', keys: 'Arrow keys: up and down to pitch, left and right for speed.', up: 'Nose up', down: 'Nose down', slower: 'Slower', faster: 'Faster',
      ready: 'Tap ▼ to descend, ▲ to level out. Use − and + for speed.', landed: 'Landed. Welcome to SXM.', hard: 'Too hard on the runway. Try again.', fast: 'Too fast on the runway. Try again.',
      sea: 'Into the sea. Try again.', beach: 'Too low over Maho Beach. Try again.', long: 'Past the runway: go around.' },
    fr: { title: 'Posez l’avion', play: 'Jouer', keys: 'Flèches : haut et bas pour l’assiette, gauche et droite pour la vitesse.', up: 'Cabrer', down: 'Piquer', slower: 'Moins vite', faster: 'Plus vite',
      ready: 'Touchez ▼ pour descendre, ▲ pour redresser et − ou + pour régler la vitesse.', landed: 'Atterrissage réussi. Bienvenue à SXM.', hard: 'Atterrissage trop dur. Réessayez.', fast: 'Trop rapide sur la piste. Réessayez.',
      sea: 'Dans la mer. Réessayez.', beach: 'Trop bas au-dessus de Maho Beach. Réessayez.', long: 'Piste dépassée : remise des gaz.' },
    es: { title: 'Aterriza el avión', play: 'Jugar', keys: 'Flechas: arriba y abajo para subir o bajar el morro, izquierda y derecha para la velocidad.', up: 'Subir el morro', down: 'Bajar el morro', slower: 'Más lento', faster: 'Más rápido',
      ready: 'Toca ▼ para bajar y ▲ para nivelar. Usa − y + para la velocidad.', landed: 'Aterrizaje perfecto. Bienvenido a SXM.', hard: 'Aterrizaje demasiado duro. Inténtalo otra vez.', fast: 'Demasiado rápido en la pista. Inténtalo otra vez.',
      sea: 'Al mar. Inténtalo otra vez.', beach: 'Demasiado bajo sobre Maho Beach. Inténtalo otra vez.', long: 'Te pasaste de la pista: da otra vuelta.' },
    nl: { title: 'Zet het vliegtuig aan de grond', play: 'Spelen', keys: 'Pijltjestoetsen: omhoog en omlaag voor de neus, links en rechts voor de snelheid.', up: 'Neus omhoog', down: 'Neus omlaag', slower: 'Langzamer', faster: 'Sneller',
      ready: 'Tik op ▼ om te dalen en op ▲ om recht te trekken. Gebruik − en + voor de snelheid.', landed: 'Geland. Welkom op SXM.', hard: 'Te harde landing. Probeer het opnieuw.', fast: 'Te snel op de baan. Probeer het opnieuw.',
      sea: 'In zee beland. Probeer het opnieuw.', beach: 'Te laag boven Maho Beach. Probeer het opnieuw.', long: 'Voorbij de baan: maak een nieuwe ronde.' },
    ht: { title: 'Poze avyon an', play: 'Jwe', keys: 'Flèch yo: anwo ak anba pou nen avyon an, goch ak dwat pou vitès la.', up: 'Leve nen an', down: 'Bese nen an', slower: 'Pi dousman', faster: 'Pi vit',
      ready: 'Peze ▼ pou desann, ▲ pou drese l. Sèvi ak − ak + pou vitès la.', landed: 'Ou ateri. Byenveni nan SXM.', hard: 'Ou ateri twò di. Eseye ankò.', fast: 'Twò vit sou pis la. Eseye ankò.',
      sea: 'Nan lanmè a. Eseye ankò.', beach: 'Twò ba sou Maho Beach. Eseye ankò.', long: 'Ou depase pis la: fè yon lòt tou.' },
  };
  const word = key => asked ? WORDS[asked][key] : `${WORDS.en[key]} / ${WORDS.fr[key]}`;
  if (asked) {
    box.lang = asked;
    box.querySelector('h2').textContent = word('title');
    start.textContent = word('play');
    canvas.setAttribute('aria-label', word('keys'));
    for (const b of box.querySelectorAll('[data-hold]')) b.setAttribute('aria-label', word(b.dataset.hold));
  }
  const held = new Set();
  let plane, frame = 0, last = 0;
  canvas.width = W; canvas.height = H;

  function reset() {
    plane = { x: 20, y: 60, vy: 0, speed: 1.6 };
    say.textContent = word('ready');
  }
  function end(key) {
    cancelAnimationFrame(frame); frame = 0; held.clear();
    say.textContent = word(key);
    start.hidden = false;
    if (box.contains(document.activeElement)) start.focus({preventScroll:true});
  }
  function step(t) {
    const dt = Math.min(2, (t - (last || t)) / 16.7); last = t;
    if (held.has('up')) plane.vy -= .03 * dt;
    if (held.has('down')) plane.vy += .03 * dt;
    if (held.has('faster')) plane.speed = Math.min(2.4, plane.speed + .02 * dt);
    if (held.has('slower')) plane.speed = Math.max(.8, plane.speed - .02 * dt);
    plane.vy = Math.max(-1.2, Math.min(1.6, plane.vy + (1.7 - plane.speed) * .004 * dt)); // slow planes sink
    plane.x += plane.speed * dt; plane.y += plane.vy * dt;
    if (plane.y < 25) { plane.y = 25; plane.vy = 0; }
    draw();
    if (plane.x > END) return end('long');
    if (plane.x >= FENCE && plane.x < FENCE+4 && plane.y >= SEA-14) return end('beach');
    if (plane.y >= SEA) {
      if (plane.x < BEACH) return end('sea');
      if (plane.x < RWY) return end('beach');
      return end(plane.vy > .7 ? 'hard' : plane.speed > 1.9 ? 'fast' : 'landed');
    }
    frame = requestAnimationFrame(step);
  }
  function shape(fill, points) {
    ctx.beginPath();
    for (const [x,y] of points) ctx.lineTo(x,y);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }
  const sky = ctx.createLinearGradient(0,0,0,SEA);
  sky.addColorStop(0,'#203553');
  sky.addColorStop(.68,'#db8170');
  sky.addColorStop(1,'#ffc474');
  function draw() {
    ctx.fillStyle = sky; ctx.fillRect(0,0,W,H);
    ctx.fillStyle = '#fff1b7'; ctx.beginPath(); ctx.arc(480,118,30,0,Math.PI*2); ctx.fill();
    shape('#865864',[[0,191],[200,179],[295,163],[332,172],[439,136],[490,155],[601,103],[640,121],[640,SEA],[0,SEA]]);
    shape('#334257',[[0,195],[315,181],[370,160],[503,179],[610,135],[640,139],[640,SEA],[0,SEA]]);
    ctx.fillStyle = '#1f8fa3'; ctx.fillRect(0, SEA, BEACH, H - SEA);
    ctx.fillStyle = '#a2ece2';
    for (let i=0;i<33;i++) ctx.fillRect(i*47%320,SEA+3+i*13%37,10,1);
    ctx.fillStyle = '#ecd6a0'; ctx.fillRect(BEACH, SEA, RWY-BEACH, H-SEA);
    ctx.fillStyle = '#1a2126'; ctx.fillRect(FENCE, SEA-14, 3, 14);
    ctx.fillRect(RWY, SEA, W-RWY, H-SEA);
    ctx.fillStyle = '#ffc72c';
    for (let x=RWY+6;x<W;x+=22) ctx.fillRect(x,SEA+2,4,3);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 19px monospace'; ctx.fillText('10',RWY+8,SEA+27);
    for (let x=RWY+48;x<W;x+=32) ctx.fillRect(x,SEA+18,17,3);
    ctx.save(); ctx.translate(plane.x,plane.y-9); ctx.rotate(Math.atan2(plane.vy,plane.speed*2));
    ctx.fillStyle = '#111317';
    for (const x of [-5,12]) { ctx.fillRect(x,2,2,6); ctx.fillRect(x-1,6,4,3); }
    shape('#ffa800',[[-16,0],[-21,-14],[-16,-14],[-7,-2]]);
    shape('#fff3d7',[[-20,-3],[13,-3],[21,1],[16,4],[-12,4]]);
    shape('#172031',[[10,-2],[14,-2],[17,0],[10,0]]);
    shape('#92bbd0',[[5,1],[-9,6],[-14,6],[-3,1]]);
    ctx.restore();
  }
  function play() {
    reset(); start.hidden = true; last = 0; canvas.focus();
    frame = requestAnimationFrame(step);
  }
  const keys = { ArrowUp: 'up', ArrowDown: 'down', ArrowRight: 'faster', ArrowLeft: 'slower' };
  function control(action,e) {
    if (!frame) return;
    e.preventDefault();
    if (held.has(action)) return;
    held.add(action);
    // Even a quick tap between frames must change the flight path.
    if (action === 'down') plane.vy += .16;
    if (action === 'up') plane.vy -= .16;
    if (action === 'faster') plane.speed = Math.min(2.4,plane.speed+.1);
    if (action === 'slower') plane.speed = Math.max(.8,plane.speed-.1);
  }
  canvas.addEventListener('keydown', e => { if (keys[e.key]) control(keys[e.key],e); });
  canvas.addEventListener('blur', () => held.clear());
  addEventListener('blur', () => held.clear());
  canvas.addEventListener('keyup', e => held.delete(keys[e.key]));
  for (const b of box.querySelectorAll('[data-hold]')) {
    const on = e => control(b.dataset.hold,e), off = () => held.delete(b.dataset.hold);
    b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off);
    b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off);
    b.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') on(e); });
    b.addEventListener('keyup', off); b.addEventListener('blur', off);
  }
  start.addEventListener('click', play);
  function syncMotion() {
    cancelAnimationFrame(frame); frame = 0; held.clear();
    box.hidden = reduced.matches;
    start.hidden = false;
    if (!box.hidden) { reset(); draw(); }
  }
  reduced.addEventListener('change',syncMotion);
  syncMotion();
})();
