// One steel pan track for the whole site (CC BY, credited in the footer). On unless the visitor turned it off.
// Browsers let a page play sound only once the visitor has tapped, clicked or pressed a key; scrolling does not count.
// So it tries at once, and otherwise starts with the first tap or key. The next page picks the song up where it was.
// src/hero/fly.js follows the same switch for the engine.
'use strict';
(() => {
  const KEY = 'sxmjobs.sound', PLACE = 'sxmjobs.music', LOUD = .42;
  const FIRST = .33;                         // the file opens with a third of a second of silence
  const START = 29.16426, END = 125.16478;   // two matching bars, found by tools/hero/loop.py
  const read = (store, key) => { try { return self[store].getItem(key); } catch { return null; } };
  const write = (store, key, value) => { try { self[store].setItem(key, value); } catch { /* Storage is blocked. */ } };
  const player = new Audio(), changed = () => { paint(); document.dispatchEvent(new Event('sxm:sound')); };
  player.preload = 'none';
  player.src = new URL('music.mp3', document.currentScript.src).href;
  const choice = read('localStorage', KEY);
  let on = choice ? choice === 'on' : !navigator.connection?.saveData, playing = false, ctx, gain, turn, trying = false, heard = false;

  // The phone's volume can only be set through a gain, not on the player itself.
  function wire() {
    if (ctx) return;
    ctx = new AudioContext(); gain = ctx.createGain(); gain.gain.value = 0;
    ctx.createMediaElementSource(player).connect(gain).connect(ctx.destination);
  }
  function fade(to, slow) { gain?.gain.setTargetAtTime(to, ctx.currentTime, slow); }
  function begin() {
    if (!on || playing || trying || document.hidden) return;
    trying = true;
    player.volume = ctx ? 1 : .01;   // until the gain takes over
    player.play().then(() => {
      trying = false;
      if (!on || document.hidden) return player.pause();
      wire(); ctx.resume().catch(() => {}); player.volume = 1; fade(LOUD, heard ? .25 : .03); heard = true;
      playing = true; loop(); changed();
    }, () => { trying = false; });   // not allowed yet, or the song did not load
  }
  function stop() {
    playing = false; clearTimeout(turn); fade(0, .08);
    setTimeout(() => { if (!playing) player.pause(); }, 350);
    changed();
  }
  function loop() {
    clearTimeout(turn);
    turn = setTimeout(() => {
      if (player.currentTime > END - .02) player.currentTime = START + Math.max(0, player.currentTime - END);
      loop();
    }, Math.max(20, Math.min(5000, (END - player.currentTime) * 1000)));
  }
  self.sxmSound = {
    get on() { return on; },
    get playing() { return playing; },
    set(yes) {
      on = yes; write('localStorage', KEY, yes ? 'on' : 'off');
      if (yes) begin(); else stop();
      changed();
    },
  };

  const place = read('sessionStorage', PLACE)?.split(' ').map(Number);
  const at = place ? place[0] + Math.min(4, Math.max(0, (Date.now() - place[1]) / 1000)) : FIRST;
  player.addEventListener('loadedmetadata', () => { player.currentTime = at < END ? at : FIRST; }, { once: true });
  addEventListener('pagehide', () => { if (playing) write('sessionStorage', PLACE, player.currentTime + ' ' + Date.now()); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { playing = false; clearTimeout(turn); player.pause(); ctx?.suspend().catch(() => {}); } else begin();
  });
  // A tap on the switch itself is the switch's own business.
  for (const type of ['pointerup', 'touchend', 'mousedown', 'keydown', 'click'])
    addEventListener(type, e => { if (!playing && on && !e.target.closest?.('.tune,.sound,.fly-sound')) begin(); }, { capture: true, passive: true });

  const buttons = () => document.querySelectorAll('.tune');
  function paint() {
    for (const b of buttons()) { b.setAttribute('aria-pressed', String(on)); b.classList.toggle('playing', playing); b.classList.toggle('waiting', on && !playing); }
  }
  document.addEventListener('click', e => {
    if (!e.target.closest?.('.tune')) return;
    if (on && !playing && !trying) begin(); else self.sxmSound.set(!on);
  });
  paint();
  begin();   // a page after the first may play at once
  addEventListener('load', () => setTimeout(() => {
    if (!on) return;
    if (player.preload === 'none') { player.preload = 'auto'; if (player.paused) player.load(); }
    begin();
  }, 300));
})();
