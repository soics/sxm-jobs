// The home hero: a stylised descent onto Princess Juliana's runway, driven by scroll.
// Above the clouds -> through them -> final approach over Maho Beach -> touchdown, dimming to night.
// The starting light follows the real clock in St. Martin (UTC-4, no daylight saving).
import {
  WebGLRenderer, Scene, PerspectiveCamera, Mesh, InstancedMesh, Group, Object3D, Color, Vector3,
  PlaneGeometry, SphereGeometry, BoxGeometry, CylinderGeometry, ConeGeometry,
  ShaderMaterial, MeshBasicMaterial, CanvasTexture, BackSide, SRGBColorSpace, Fog,
} from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// Palettes per look (?look=a|b|c). a: the default golden hour; b: warmer, higher contrast; c: calm, no clouds.
export const LOOKS = {
  a: { zenith: '#24467e', horizon: '#ffb36b', sea: '#1aa6a0', deep: '#0b3c5d', land: '#24342b', sand: '#f6e3bf', cloud: '#fff1e0', clouds: 1 },
  b: { zenith: '#13284f', horizon: '#ff8a3d', sea: '#13b5ad', deep: '#0a2f4a', land: '#1b2a22', sand: '#ffd9a0', cloud: '#ffe4c7', clouds: 1 },
  c: { zenith: '#2b4f80', horizon: '#f6d3a2', sea: '#3cb8b2', deep: '#16506e', land: '#2f4236', sand: '#f6ecd8', cloud: '#ffffff', clouds: 0 },
};
const NIGHT = { zenith: '#050913', horizon: '#0a1222' };

// Hours since midnight in St. Martin, and how much daylight that hour gets: 0 night .. 1 noon, 0.5 at golden hour.
export function sxmLight(now = new Date()) {
  const h = ((now.getUTCHours() - 4 + 24) % 24) + now.getUTCMinutes() / 60;
  return Math.max(0, Math.sin(Math.PI * (h - 6) / 12.5));
}

export function start(cine) {
  const still = location.search.includes('still'), debug = location.hash === '#debug';
  const params = new URLSearchParams(location.search);
  const look = { ...(LOOKS[params.get('look')] || LOOKS.a) };
  const stage = cine.querySelector('.cine-stage');
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  stage.prepend(canvas);

  const mobile = matchMedia('(max-width: 767px), (pointer: coarse)').matches;
  const maxRatio = mobile ? 1.25 : 1.5;
  let tier = (navigator.hardwareConcurrency || 4) >= 8 && (navigator.deviceMemory || 8) >= 8 ? 2 : 1;
  const renderer = new WebGLRenderer({ canvas, antialias: tier === 2, powerPreference: 'high-performance', preserveDrawingBuffer: still });
  renderer.outputColorSpace = SRGBColorSpace;
  const scene = new Scene();
  const camera = new PerspectiveCamera(55, 1, 0.5, 14000);
  const disposables = [];
  const keep = x => (disposables.push(x), x);

  // Sky: a gradient dome with a sun glow near the horizon.
  const sky = new Mesh(keep(new SphereGeometry(10000, 32, 16)), keep(new ShaderMaterial({
    side: BackSide, depthWrite: false,
    uniforms: { zenith: { value: new Color() }, horizon: { value: new Color() }, sun: { value: new Vector3(0, .08, -1).normalize() }, glow: { value: 1 } },
    vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `uniform vec3 zenith, horizon, sun; uniform float glow; varying vec3 vDir;
      void main(){ float h = clamp(vDir.y, 0., 1.); vec3 c = mix(horizon, zenith, pow(h, .55));
      float s = max(dot(normalize(vDir), sun), 0.); c += glow * (pow(s, 64.) * .9 + pow(s, 6.) * .18) * vec3(1., .75, .45);
      gl_FragColor = vec4(c, 1.); }`,
  })));
  scene.add(sky);
  scene.fog = new Fog(look.horizon, 900, 4200);

  // Sea: fresnel-tinted water with slow moving ripples.
  const sea = new Mesh(keep(new PlaneGeometry(24000, 24000, 1, 1)), keep(new ShaderMaterial({
    uniforms: { shallow: { value: new Color(look.sea) }, deep: { value: new Color(look.deep) }, sky: { value: new Color() }, time: { value: 0 }, dim: { value: 1 } },
    vertexShader: 'varying vec3 vPos; void main(){ vPos = (modelMatrix * vec4(position,1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vPos,1.); }',
    fragmentShader: `uniform vec3 shallow, deep, sky; uniform float time, dim; varying vec3 vPos;
      void main(){ vec3 v = normalize(cameraPosition - vPos);
      float r = sin(vPos.x * .05 + time) * sin(vPos.z * .045 - time * .8) * .5 + .5;
      float f = pow(1. - max(v.y, 0.), 4.);
      vec3 c = mix(mix(deep, shallow, smoothstep(-900., 0., vPos.z) * .8 + r * .12), sky, f * .85);
      c = mix(c, sky, smoothstep(900., 7000., length(cameraPosition.xz - vPos.xz))); // far water melts into the horizon
      gl_FragColor = vec4(c * dim, 1.); }`,
  })));
  sea.rotation.x = -Math.PI / 2;
  scene.add(sea);

  // Land: low-poly hills behind the airport, the Maho Beach strip and the runway (it runs away from the camera, -z).
  const land = new Group();
  const landMat = keep(new MeshBasicMaterial({ color: look.land, fog: true }));
  for (const [x, z, r, h] of [[-260, -900, 220, 140], [120, -1050, 260, 190], [420, -820, 170, 110], [-520, -760, 150, 80]]) {
    const hill = new Mesh(keep(new ConeGeometry(r, h, 7)), landMat);
    hill.position.set(x, h / 2 - 2, z); land.add(hill);
  }
  const ground = new Mesh(keep(new PlaneGeometry(1600, 900)), landMat);
  ground.rotation.x = -Math.PI / 2; ground.position.set(0, .3, -650); land.add(ground);
  const beach = new Mesh(keep(new PlaneGeometry(500, 26)), keep(new MeshBasicMaterial({ color: look.sand })));
  beach.rotation.x = -Math.PI / 2; beach.position.set(0, .5, -190); land.add(beach);
  const runway = new Mesh(keep(new PlaneGeometry(46, 700)), keep(new MeshBasicMaterial({ color: '#2b2e33' })));
  runway.rotation.x = -Math.PI / 2; runway.position.set(0, .7, -560); land.add(runway);
  scene.add(land);

  // Runway edge lights: one instanced mesh, amber.
  const lights = new InstancedMesh(keep(new BoxGeometry(1.6, 1, 1.6)), keep(new MeshBasicMaterial({ color: '#ffb000', fog: false })), 72);
  const o = new Object3D();
  for (let i = 0; i < 36; i++) for (const side of [-1, 1]) {
    o.position.set(side * 25, 1.2, -215 - i * 19); o.updateMatrix(); lights.setMatrixAt(i * 2 + (side > 0), o.matrix);
  }
  scene.add(lights);

  // Clouds: soft sprites drawn once into a canvas texture, three layers, instanced and turned to the camera.
  const tex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const g = c.getContext('2d'), grad = g.createRadialGradient(64, 64, 4, 64, 64, 62);
    grad.addColorStop(0, 'rgba(255,255,255,.85)'); grad.addColorStop(.45, 'rgba(255,255,255,.4)'); grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad; g.fillRect(0, 0, 128, 128);
    return keep(new CanvasTexture(c));
  })();
  const cloudMat = keep(new MeshBasicMaterial({ map: tex, color: look.cloud, transparent: true, depthWrite: false, fog: false }));
  const CLOUDS = 180;
  const clouds = new InstancedMesh(keep(new PlaneGeometry(1, 1)), cloudMat, CLOUDS);
  const puffs = [];
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < CLOUDS; i++) {
    const layer = i % 3;
    puffs.push({ x: (rnd() - .5) * 1400, y: 150 + layer * 45 + rnd() * 20, z: -rnd() * 1400 + 300, s: 60 + rnd() * 110 });
  }
  clouds.visible = look.clouds > 0;
  scene.add(clouds);

  // A generic airliner built from primitives (no livery). It passes overhead on final approach, gear down.
  const jet = new Group();
  const white = keep(new MeshBasicMaterial({ color: '#f4efe6' })), grey = keep(new MeshBasicMaterial({ color: '#9aa3ad' }));
  const body = new Mesh(keep(new CylinderGeometry(2.2, 2.2, 34, 12)), white); body.rotation.x = Math.PI / 2; jet.add(body);
  const nose = new Mesh(keep(new ConeGeometry(2.2, 5, 12)), white); nose.rotation.x = -Math.PI / 2; nose.position.z = -19.5; jet.add(nose);
  const wing = new Mesh(keep(new BoxGeometry(34, .6, 6)), grey); wing.position.set(0, -.8, 1); jet.add(wing);
  const tail = new Mesh(keep(new BoxGeometry(.6, 7, 4.5)), white); tail.position.set(0, 4, 15); jet.add(tail);
  const stab = new Mesh(keep(new BoxGeometry(12, .5, 3)), grey); stab.position.set(0, 1, 15.5); jet.add(stab);
  for (const x of [-6, 6, 0]) { const gear = new Mesh(keep(new BoxGeometry(.8, 3, .8)), grey); gear.position.set(x * .5, -3, x ? 2 : -12); jet.add(gear); }
  scene.add(jet);

  // State the scroll drives.
  const state = { p: 0, dawn: still ? .5 : sxmLight(), glow: 1 };
  const zen = new Color(), hor = new Color(), tmp = new Color();
  let pointerX = 0, pointerY = 0;

  function frame(time = 0) {
    const p = state.p;
    // Starting light from the clock, settling to night at touchdown.
    const light = state.dawn, night = gsap.utils.clamp(0, 1, (p - .78) / .22);
    zen.set(NIGHT.zenith).lerp(tmp.set(look.zenith), Math.min(1, light * 1.4)).lerp(tmp.set(NIGHT.zenith), night);
    hor.set(NIGHT.horizon).lerp(tmp.set(look.horizon), Math.min(1, .25 + light)).lerp(tmp.set(NIGHT.horizon), night);
    sky.material.uniforms.zenith.value.copy(zen); sky.material.uniforms.horizon.value.copy(hor);
    sky.material.uniforms.glow.value = state.glow * (1 - night) * Math.min(1, light * 2);
    scene.fog.color.copy(hor);
    sea.material.uniforms.sky.value.copy(hor); sea.material.uniforms.time.value = time / 1600;
    sea.material.uniforms.dim.value = .35 + .65 * Math.min(1, light + .2) * (1 - night * .7);

    // Camera: high above the clouds, down through them, then the glide path to the threshold.
    const alt = p < .45 ? 340 - (p / .45) * 270 : Math.max(4, 70 - ((p - .45) / .5) * 66);
    const z = 520 - p * 760;
    camera.position.set(Math.sin(time / 4000) * 2, alt, z);
    camera.lookAt(0, Math.max(0, alt - 40 - (1 - p) * 60), z - 400);
    sky.position.copy(camera.position);
    camera.rotation.y += pointerX * .05; camera.rotation.x += pointerY * .03; // about +-3 degrees

    for (let i = 0; i < CLOUDS; i++) {
      const c = puffs[i];
      o.position.set(c.x, c.y, c.z - (time / 90) % 40);
      o.scale.set(c.s * 1.9, c.s * .75, 1);
      o.quaternion.copy(camera.quaternion); o.updateMatrix(); clouds.setMatrixAt(i, o.matrix);
    }
    clouds.count = tier ? CLOUDS : CLOUDS / 3;
    clouds.instanceMatrix.needsUpdate = true;
    cloudMat.opacity = 1 - gsap.utils.clamp(0, 1, (p - .5) / .15);

    // The jet overtakes the camera between 55% and 85% of the story.
    const j = gsap.utils.clamp(0, 1, (p - .55) / .3);
    jet.visible = j > 0 && j < 1;
    jet.position.set(-6, alt + 18 - j * 10, z + 60 - j * 520);
    jet.rotation.x = .05;
    renderer.render(scene, camera);
  }

  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, tier ? maxRatio : 1));
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  resize();
  addEventListener('resize', resize);

  if (still) { // poster render: golden hour, top of the story, one frame
    frame(0); cine.classList.add('live'); document.title = 'still-ready';
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis(); // native touch scrolling stays (syncTouch is off by default)
  lenis.on('scroll', ScrollTrigger.update);
  const tick = t => lenis.raf(t * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  const trigger = ScrollTrigger.create({ trigger: cine, start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: s => { state.p = s.progress; } });
  addEventListener('pointermove', e => { pointerX = (e.clientX / innerWidth - .5) * -1; pointerY = (e.clientY / innerHeight - .5) * -1; }, { passive: true });

  // One loop. It pauses offscreen or in a hidden tab, and adapts quality to frame time.
  let visible = true, running = false, raf = 0, prev = 0, avg = 16, cooldown = 0, slow = 0;
  function loop(t) {
    raf = 0;
    if (!visible || document.hidden) { running = false; return; }
    const dt = prev ? t - prev : 16; prev = t;
    avg += (dt - avg) * .05;
    if (t > cooldown) {
      if (avg > 22 && tier > 0) { tier--; resize(); cooldown = t + 2000; }
      else if (avg < 12 && tier < 2) { tier++; resize(); cooldown = t + 4000; }
    }
    slow = tier === 0 && avg > 33 ? slow + dt : 0;
    if (slow > 3000 && !debug) return stop(); // still too slow at the lowest tier: back to the poster (#debug keeps going)
    if (debug) Object.assign(state, { tier, ms: avg });
    frame(t);
    if (!cine.classList.contains('live')) cine.classList.add('live'); // the canvas fades in after its first frame
    raf = requestAnimationFrame(loop);
  }
  function wake() { if (!running && visible && !document.hidden) { running = true; prev = 0; raf = requestAnimationFrame(loop); } }
  const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake(); });
  seen.observe(cine);
  document.addEventListener('visibilitychange', wake);

  function stop() {
    cancelAnimationFrame(raf); running = false;
    cine.classList.remove('live');
    seen.disconnect(); trigger.kill(); gsap.ticker.remove(tick); lenis.destroy();
    removeEventListener('resize', resize); document.removeEventListener('visibilitychange', wake);
    for (const d of disposables) d.dispose();
    lights.dispose(); clouds.dispose(); renderer.dispose();
    canvas.remove();
  }
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); stop(); });
  addEventListener('pagehide', e => { if (!e.persisted) stop(); });

  if (debug) self.heroState = state;
  if (debug) import('./debug.js').then(m => m.panel({ state, look, sky, sea, cloudMat, landMat, frame }));
  wake();
}
