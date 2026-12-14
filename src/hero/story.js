// The HTML half of the landing story: an altimeter tape that counts down with the scroll, a split-flap
// chapter caption per beat, and the headline docking out of the jet's way after the first beat.
// Loaded only when the 3D scene runs (main.js), so the poster page stays plain. Decorative: aria-hidden.
// Driven by scene.js's 'hero:progress' event (damped progress, beat, and anchor() for screen positions).
import './story.css';

// Scroll progress → displayed altitude in feet (stylised to the scene's beats in scene.js BEATS).
const ALT = [[0, 35000], [.12, 28000], [.24, 10000], [.35, 3000], [.49, 1000], [.6, 400], [.71, 60], [.8, 0]];
// [from p, caption]. Runway 10 is the approach over Maho beach.
const CHAPTERS = [
  [0, 'CRUISE · FL350'],
  [.18, 'DESCENDING THROUGH 10,000'],
  [.4, 'FINAL APPROACH · RWY 10'],
  [.64, 'OVER MAHO BEACH · 60 FT'],
  [.8, 'TOUCHDOWN · WELCOME TO SXM'],
];
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

export function altitude(p) {
  let i = 0;
  while (i < ALT.length - 1 && p > ALT[i + 1][0]) i++;
  const [p0, a0] = ALT[i], [p1, a1] = ALT[Math.min(i + 1, ALT.length - 1)];
  const t = p1 > p0 ? Math.min(1, Math.max(0, (p - p0) / (p1 - p0))) : 1;
  return Math.max(0, Math.round((a0 + (a1 - a0) * t) / 10) * 10);
}

export function chapter(p) {
  let c = CHAPTERS[0][1];
  for (const [from, text] of CHAPTERS) if (p >= from) c = text;
  return c;
}

// Opt-in sound, synthesised with Web Audio (no files): surf, trade wind that fades as we descend, and a jet
// rumble that swells as the jet passes low over Maho. Nothing is created until the visitor turns it on.
function sound() {
  const ctx = new AudioContext();
  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);
  function voice(type, freq, q) {
    const src = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), gain = ctx.createGain();
    src.buffer = noise; src.loop = true;
    filter.type = type; filter.frequency.value = freq; filter.Q.value = q;
    gain.gain.value = 0;
    src.connect(filter).connect(gain).connect(master);
    src.start(ctx.currentTime + Math.random());
    return { filter, gain };
  }
  const surf = voice('lowpass', 420, .5), wind = voice('bandpass', 1100, .7), jet = voice('lowpass', 180, 1);
  // The surf breathes on a slow LFO.
  const lfo = ctx.createOscillator(), depth = ctx.createGain();
  lfo.frequency.value = .09; depth.gain.value = .05;
  lfo.connect(depth).connect(surf.gain.gain); lfo.start();
  const set = (param, v) => param.setTargetAtTime(v, ctx.currentTime, .25);
  return {
    on(yes) { if (yes) ctx.resume(); set(master.gain, yes ? .9 : 0); },
    update(p) {
      const pass = Math.exp(-(((p - .7) / .09) ** 2));   // the low pass over Maho
      set(surf.gain.gain, .04 + .1 * Math.min(1, Math.max(0, (p - .3) / .3)));
      set(wind.gain.gain, .05 * Math.max(0, 1 - p / .4));
      set(jet.gain.gain, .05 + .55 * pass);
      set(jet.filter.frequency, 160 + 900 * pass);
    },
    close() { ctx.close(); },
  };
}

export function start(cine, signal) {
  const stage = cine.querySelector('.cine-stage');
  const hud = document.createElement('div');
  hud.className = 'hud';
  hud.setAttribute('aria-hidden', 'true');
  const jobs = cine.dataset.open || '';
  hud.innerHTML = '<p class="chapter"></p><div class="alt"><span class="alt-tape"></span><b class="alt-n"></b><small>FT</small></div>'
    + '<svg class="leader"><line/></svg><p class="tag"><b>SXM&nbsp;10</b><span>ARRIVING NOW</span><span class="tag-n"></span></p>';
  hud.querySelector('.tag-n').textContent = jobs ? jobs + ' JOBS ON BOARD' : '';
  stage.append(hud);
  const cap = hud.querySelector('.chapter'), tape = hud.querySelector('.alt-tape'), num = hud.querySelector('.alt-n');
  const tag = hud.querySelector('.tag'), line = hud.querySelector('.leader line');
  // The sound toggle is a real button, outside the aria-hidden HUD.
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'sound'; btn.setAttribute('aria-pressed', 'false');
  btn.textContent = 'Sound';
  stage.append(btn);
  let audio = null, lastP = 0;
  btn.addEventListener('click', () => {
    const on = btn.getAttribute('aria-pressed') !== 'true';
    audio ??= sound();
    audio.update(lastP);
    audio.on(on);
    btn.setAttribute('aria-pressed', String(on));
  }, { signal });
  let shown = '', flip = 0, lastAlt = -1;

  // Split-flap: every letter shows random glyphs, then settles left to right (about 0.4 s in all).
  function setCaption(text) {
    if (text === shown) return;
    shown = text;
    cancelAnimationFrame(flip);
    const t0 = performance.now();
    const step = now => {
      const k = (now - t0) / 22;   // letters settled so far
      cap.textContent = [...text].map((c, i) => c === ' ' || c === '·' || i < k - 4 ? c : GLYPHS[(Math.random() * 36) | 0]).join('');
      if (k - 4 < text.length) flip = requestAnimationFrame(step);
      else cap.textContent = text;
    };
    flip = requestAnimationFrame(step);
  }

  function update({ p, anchor }) {
    lastP = p;
    audio?.update(p);
    cine.classList.toggle('docked', p > .06);
    hud.classList.toggle('on', p > .015 && p < .985);
    setCaption(chapter(p));
    const ft = altitude(p);
    if (ft !== lastAlt) {
      lastAlt = ft;
      num.textContent = ft.toLocaleString('en-US');
      tape.style.setProperty('--alt', String(ft / 100));   // CSSOM property, allowed by style-src 'self'
    }
    // Boarding-pass tag on a hairline from the jet's nose, from the cloud break to short final.
    const jet = p > .2 && p < .62 && anchor('jet');
    const onJet = !!(jet && jet.visible);
    tag.classList.toggle('on', onJet);
    line.classList.toggle('on', onJet);
    if (jet && jet.visible) {
      const W = stage.clientWidth, H = stage.clientHeight;
      const left = jet.x < W / 2;   // the tag sits on the open side of the jet
      const x = Math.min(Math.max(left ? jet.x + 70 : jet.x - 70 - tag.offsetWidth, 12), W - tag.offsetWidth - 12);
      const y = Math.min(Math.max(jet.y - 110, 70), H - tag.offsetHeight - 12);
      tag.style.setProperty('--x', x + 'px');
      tag.style.setProperty('--y', y + 'px');
      line.setAttribute('x1', jet.x); line.setAttribute('y1', jet.y);
      line.setAttribute('x2', x + (left ? 0 : tag.offsetWidth)); line.setAttribute('y2', y + tag.offsetHeight);
    }
  }

  cine.addEventListener('hero:progress', e => update(e.detail), { signal });
  signal.addEventListener('abort', () => {
    cancelAnimationFrame(flip);
    hud.remove();
    btn.remove();
    audio?.close();
    cine.classList.remove('docked');
  }, { once: true });
}
