// The home hero: a scroll-driven landing at Princess Juliana, drawn like a travel poster.
// Above the clouds in profile -> down through the deck -> a close flyover with the gear coming down ->
// the low pass over Maho Beach with the jet's shadow on the sand -> touchdown -> the runway at dusk.
// The jet and the island are Blender models (tools/hero/airliner.py, maho.py) repainted here with a
// three-tone toon ramp, one sun and a hemisphere fill. Fog, grain and the jet's shadow live in materials.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Mesh, InstancedMesh, Object3D, Color, Vector3, Matrix4,
  PlaneGeometry, SphereGeometry, BoxGeometry, ShaderMaterial, MeshBasicMaterial, MeshToonMaterial,
  CanvasTexture, DataTexture, RedFormat, NearestFilter, BackSide, SRGBColorSpace, Fog, LessDepth,
  DirectionalLight, HemisphereLight, CubicInterpolant, MathUtils, BufferGeometry, Float32BufferAttribute, Group,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// The palette (DESIGN.md, Round 2): warm paper sky, mandarin sun, espresso shade, turquoise only in the shallows.
// #debug edits these live; "Log JSON" prints them.
export const LOOKS = {
  a: { zenith: '#ffe2b0', mid: '#ffb878', horizon: '#ff8d52', haze: '#e9906f', sun: '#fff3cc',
    deep: '#2c4644', shallow: '#3fc4b0', cloud: '#fff0d4', cloudMid: '#ffc08e', cloudShade: '#c88474' },
};
const DUSK = { zenith: '#3a1e2c', mid: '#b8483a', horizon: '#ff8a3c', haze: '#9a4a3a', sun: '#ffe2a0' };

// Paper grain, fixed to the screen, shared by every material.
const GRAIN = 'gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .045;';

// The story. Each row is a beat at scroll progress p. The jet flies down the runway axis (-Z) along a spline
// through jetZ and jetY; every other column eases from beat to beat. The camera and its look target are
// offsets from the jet (w = 0) or fixed points in the world (w = 1).
// sx, sy put the look target at that screen position (lens shift); sunX, sunY pin the sun disc on screen.
//   p    jetZ  jetY pitch roll gear | camX camY camZ camW | lookX lookY lookZ lookW | fov  sx   sy  | sunX sunY | dusk
const BEATS = [
  [0,    2700, 520,  0,   3,   0,      92, -2,  -22, 0,     0,   0,   -4,   0,      34,  .18, .22,  .55, .68,  0],
  [.12,  2350, 500, -1,   7,   0,      70, 14,   80, 0,     0,   0,    0,   0,      38,  .2,  .18,  .55, .62,  0],
  [.24,  1980, 360, -4,   4,   0,      40, 22,   80, 0,     0,   0,    0,   0,      42,  .15, .12,  .5,  .62,  0],
  [.35,  1530, 150, -3,  -2,   0,      -8,  5,   62, 0,     0, -30, -600,   0,      46,  .15, .2,   .45, .66,  0],
  [.49,   820,  66,  0,   0,   1,      20,-10,   -6, 0,     0,   1,   -2,   0,      56,  .3,  .25, -.4,  .7,   0],
  [.60,   330,  40,  2,   0,   1,      28, -2,   60, 0,     0,   0,    0,   0,      44,  .25, .2,  -.45, .75,  0],
  [.71,  -190,  13,  3,   0,   1,      24,  9,   46, 0,     0,   0,    0,   0,      46,  .45, .32, -.45, .78, .05],
  [.80,  -345, 5.4,  6,   0,   1,      26,  1,   60, 0,     0,   0,    0,   0,      44,  .5,  .3,  -.4,  .62, .25],
  [.89,  -480, 5.3,  0,   0,   1,       6,  5,  -400, 1,    0,   6, -900,   1,      40,  .3,  .12,  .3,  .32, .6],
  [1,    -570, 5.3,  0,   0,   1,       0,  5.5,-470, 1,    0,   7,-1000,   1,      40,  .3,  .12,  .3,  .24, .8],
];

export async function start(cine, canvas, context, signal, stop) {
  const params = new URLSearchParams(location.search);
  const still = params.has('still'), debug = location.hash === '#debug';
  const look = { ...LOOKS.a };
  const stage = cine.querySelector('.cine-stage');
  const mobile = matchMedia('(max-width: 767px), (pointer: coarse)').matches;
  const maxRatio = mobile ? 1.25 : 1.5;
  let tier = (navigator.hardwareConcurrency || 4) >= 8 && (navigator.deviceMemory || 8) >= 8 ? 2 : 1;
  const disposables = [];
  const keep = x => (disposables.push(x), x);

  // Fetch both models while the rest of the scene is built. Vite hashes and emits the files.
  const loader = new GLTFLoader();
  const models = Promise.all([
    loader.loadAsync(new URL('./models/plane.glb', import.meta.url).href),
    loader.loadAsync(new URL('./models/maho.glb', import.meta.url).href),
  ]);

  const renderer = new WebGLRenderer({ canvas, context });
  renderer.outputColorSpace = SRGBColorSpace;
  const scene = new Scene();
  const camera = new PerspectiveCamera(40, 1, 0.5, 14000);
  let W = 1, H = 1;

  // Sky: warm paper overhead, mandarin at the horizon, the sun a flat graphic disc with a soft halo.
  const sky = new Mesh(keep(new SphereGeometry(10000, 32, 16)), keep(new ShaderMaterial({
    side: BackSide, depthWrite: false, fog: false,
    uniforms: { zenith: { value: new Color() }, mid: { value: new Color() }, horizon: { value: new Color() },
      disc: { value: new Color() }, sun: { value: new Vector3(0, .1, -1) }, glow: { value: 1 } },
    vertexShader: 'varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `uniform vec3 zenith, mid, horizon, disc, sun; uniform float glow; varying vec3 vDir;
      void main(){
        vec3 ray = normalize(vDir);
        float h = max(ray.y, 0.);
        float d = length(ray - sun);
        vec3 c = mix(horizon, mid, smoothstep(0., .14, h));
        c = mix(c, zenith, smoothstep(.1, .55, h));
        c = mix(c, mix(horizon, disc, .45), glow * .55 * exp(-4.5 * d));
        c = mix(c, disc, glow * (1. - smoothstep(.074, .077, d)));
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
        ${GRAIN}
      }`,
  })));
  sky.renderOrder = -2;
  scene.add(sky);
  scene.fog = new Fog(look.haze, 400, 4000);

  // Sea: dark teal that mirrors the sky at grazing angles, a turquoise shelf at the beach and a
  // broken mandarin glitter path under the sun. The shoreline follows coast() in tools/hero/maho.py.
  const sea = new Mesh(keep(new PlaneGeometry(24000, 24000, 1, 1)), keep(new ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { sun: sky.material.uniforms.sun, shallow: { value: new Color() }, deep: { value: new Color() },
      sky: { value: new Color() }, glint: { value: new Color() }, time: { value: 0 }, dim: { value: 1 } },
    vertexShader: 'varying vec3 vPos; void main(){ vPos = (modelMatrix * vec4(position,1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vPos,1.); }',
    fragmentShader: `uniform vec3 shallow, deep, sky, glint, sun; uniform float time, dim; varying vec3 vPos;
      void main(){
        vec3 v = normalize(cameraPosition - vPos);
        vec2 uv = vPos.xz;
        float dist = length(cameraPosition.xz - uv);
        float a = sin(uv.x*.21 + uv.y*.9 + time*1.6);
        float b = sin(uv.y*1.3 - uv.x*.13 + sin(uv.x*.11) + time);
        float wave = .55*a + .45*b;
        float fade = 1. - smoothstep(150., 1400., dist);
        vec3 n = normalize(vec3(.12*(a-b)*fade, 1., .2*wave*fade));
        float f = pow(1. - max(dot(v, n), 0.), 3.);
        float shore = -uv.y - (176. + .00031*uv.x*uv.x);
        vec3 c = mix(deep, shallow, smoothstep(-90., -6., shore) * (.7 + .3*wave));
        float shelf = smoothstep(-90., -6., shore);
        c = mix(c, sky, clamp(f*.8 + .12, 0., 1.) * (1. - .55*shelf));
        float spark = pow(max(dot(reflect(-v, n), sun), 0.), 400.);
        c = mix(c, glint, step(.5, spark) * fade);
        c = mix(c, sky, smoothstep(500., 3200., dist));
        gl_FragColor = vec4(c * dim, 1. - smoothstep(2600., 5200., dist));
        #include <colorspace_fragment>
        ${GRAIN}
      }`,
  })));
  sea.rotation.x = -Math.PI / 2;
  sea.renderOrder = -1;
  scene.add(sea);

  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // Clouds: a deck of cut-paper billows. One canvas holds the shapes (red = light, alpha = shape);
  // the shader posterises the light into three tones, faces the camera and dissolves the nearest ones.
  const cloudMap = (() => {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 256;
    const g = c.getContext('2d');
    // Back rows first, so the lower billows overlap the ones behind. Each billow is lit from the upper right.
    for (let k = 0; k < 3; k++) for (let i = 0; i < 18; i++) {
      const u = rnd() * 2 - 1, r = (30 + rnd() * 50) * (1 - .5 * u * u);
      const x = 256 + 196 * u, y = 118 + k * 30 - (1 - u * u) * rnd() * 58;
      const grad = g.createRadialGradient(x + .4 * r, y - .5 * r, 0, x, y, r);
      grad.addColorStop(0, '#fff'); grad.addColorStop(.7, '#f2f2f2'); grad.addColorStop(1, '#cfcfcf');
      g.fillStyle = grad;
      g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    }
    // A flat, shaded base, like trade-wind cumulus.
    g.globalCompositeOperation = 'source-atop';
    const base = g.createLinearGradient(0, 135, 0, 214);
    base.addColorStop(0, 'rgba(0,0,0,0)'); base.addColorStop(1, 'rgba(0,0,0,.5)');
    g.fillStyle = base; g.fillRect(0, 0, 512, 256);
    g.globalCompositeOperation = 'destination-out';
    g.fillRect(0, 214, 512, 42);
    return keep(new CanvasTexture(c));
  })();
  const cloudMat = keep(new ShaderMaterial({
    alphaToCoverage: true,
    uniforms: { map: { value: cloudMap }, light: { value: new Color() }, mid: { value: new Color() },
      shade: { value: new Color() }, haze: { value: new Color() }, fade: { value: 1 } },
    vertexShader: `varying vec2 vUv; varying float vDist;
      void main(){
        vUv = uv;
        vec4 centre = viewMatrix * modelMatrix * instanceMatrix * vec4(0., 0., 0., 1.);
        centre.xy += position.xy * vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz));
        vDist = -centre.z;
        gl_Position = projectionMatrix * centre;
      }`,
    fragmentShader: `uniform sampler2D map; uniform vec3 light, mid, shade, haze; uniform float fade; varying vec2 vUv; varying float vDist;
      void main(){
        vec4 t = texture2D(map, vUv);
        float alpha = smoothstep(.35, .6, t.a) * smoothstep(40., 160., vDist) * fade;
        if (alpha < .02) discard;
        vec3 c = mix(mix(shade, mid, smoothstep(.45, .7, t.r)), light, smoothstep(.8, .95, t.r));
        c = mix(c, haze, smoothstep(900., 5000., vDist) * .7);
        gl_FragColor = vec4(c, alpha);
        #include <colorspace_fragment>
        ${GRAIN}
      }`,
  }));
  const CLOUDS = 80;
  const clouds = keep(new InstancedMesh(keep(new PlaneGeometry(1, 1)), cloudMat, CLOUDS));
  clouds.frustumCulled = false;
  const o = new Object3D();
  for (let i = 0; i < CLOUDS; i++) {
    const w = 300 + rnd() * 350;
    o.position.set((rnd() * 2 - 1) * 1800, 300 + rnd() * 60, 200 + rnd() * 3600);
    // Keep a gap open where the jet drops through the deck, which also keeps the first camera clear.
    if (Math.abs(o.position.x) < 260 && o.position.z > 800 && o.position.z < 3100) o.position.x += Math.sign(o.position.x || 1) * 300;
    o.scale.set(w, w * .5, 1);
    o.updateMatrix();
    clouds.setMatrixAt(i, o.matrix);
  }
  scene.add(clouds);

  // One sun and a warm hemisphere fill. The sun's direction is fixed in the world so shading and the
  // jet's shadow stay put; the visible disc is placed by the composition instead.
  const sunLight = new DirectionalLight('#ffd6a8', 3);
  // From behind the camera's right shoulder: the jet's visible flanks are lit and its shadow falls ahead onto the sand.
  const LIGHT = new Vector3(.5, .8, .35).normalize();
  sunLight.position.copy(LIGHT);
  const fill = new HemisphereLight('#ffcf9e', '#6b3d2e', 1.6);
  scene.add(sunLight, fill);

  // Runway edge lamps for dusk: amber, stretched into streaks as the jet rolls out.
  const lamps = new InstancedMesh(keep(new BoxGeometry(.6, .4, .6)), keep(new MeshBasicMaterial({ color: '#ffb347', fog: false })), 56);
  lamps.visible = false;
  scene.add(lamps);

  signal.addEventListener('abort', () => {
    for (const d of disposables) d.dispose();
    lamps.dispose(); clouds.dispose();
    renderer.dispose();
  }, { once: true });

  const [plane, maho] = await models;
  // Everything shares one toon material. Each model part is merged into one mesh with its colours per
  // vertex, so the whole scene is about ten draw calls (the CPU, not the GPU, is the limit on weak laptops).
  const ramp = keep(new DataTexture(new Uint8Array([90, 170, 255]), 3, 1, RedFormat));
  ramp.minFilter = ramp.magFilter = NearestFilter;
  ramp.needsUpdate = true;
  const toon = keep(new MeshToonMaterial({ vertexColors: true, gradientMap: ramp }));
  toon.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', GRAIN); };
  const v = new Vector3(), toRoot = new Matrix4();
  function bake(root) {
    root.updateMatrixWorld(true);
    const inverse = root.matrixWorld.clone().invert(), parts = [];
    root.traverse(m => {
      if (!m.isMesh) return;
      toRoot.multiplyMatrices(inverse, m.matrixWorld);
      const { position, normal } = m.geometry.attributes, n = position.count;
      const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        v.fromBufferAttribute(position, i).applyMatrix4(toRoot).toArray(pos, i * 3);
        v.fromBufferAttribute(normal, i).transformDirection(toRoot).toArray(nor, i * 3);
        m.material.color.toArray(col, i * 3);
      }
      const g = new BufferGeometry().setIndex(m.geometry.index);
      g.setAttribute('position', new Float32BufferAttribute(pos, 3));
      g.setAttribute('normal', new Float32BufferAttribute(nor, 3));
      g.setAttribute('color', new Float32BufferAttribute(col, 3));
      parts.push(g);
      m.geometry.dispose(); m.material.dispose();
    });
    const mesh = new Mesh(keep(mergeGeometries(parts)), toon);
    for (const g of parts) g.dispose();
    mesh.name = root.name;
    mesh.position.copy(root.position); mesh.quaternion.copy(root.quaternion); mesh.scale.copy(root.scale);
    return mesh;
  }
  const island = bake(maho.scene);
  const jet = new Group().add(...plane.scene.children.slice().map(bake));
  if (signal.aborted) { for (const d of disposables) d.dispose(); return; }
  scene.add(island, jet);
  const gear = jet.getObjectByName('Gear');
  const GEAR_Y = gear.position.y, GEAR_S = gear.scale.y, GEAR_TOP = -.956; // top of the gear legs, from the model

  // The jet's shadow: the same meshes flattened onto the ground along the sun, drawn once per pixel
  // (LessDepth rejects the second layer at the same depth) so overlaps do not darken.
  const shadowMat = keep(new MeshBasicMaterial({ color: '#3a160e', transparent: true, opacity: .5,
    depthFunc: LessDepth, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  const shadow = jet.clone();
  shadow.traverse(m => { if (m.isMesh) m.material = shadowMat; });
  shadow.matrixAutoUpdate = false;
  const shadowGear = shadow.getObjectByName('Gear');
  const GROUND = .95;
  const flatten = new Matrix4().set(
    1, -LIGHT.x / LIGHT.y, 0, LIGHT.x * GROUND / LIGHT.y,
    0, 0, 0, GROUND,
    0, -LIGHT.z / LIGHT.y, 1, LIGHT.z * GROUND / LIGHT.y,
    0, 0, 0, 1);
  scene.add(shadow);

  // The jet's path is a smooth spline, so it never stops in the air. Everything else eases in and out
  // of each beat, so the framing rests on every beat while the world keeps moving under it.
  const path = new CubicInterpolant(new Float32Array(BEATS.map(r => r[0])),
    new Float32Array(BEATS.flatMap(r => r.slice(1, 3))), 2, new Float32Array(2));
  const shot = new Float32Array(BEATS[0].length - 1);
  function ease(p) {
    let i = 0;
    while (i < BEATS.length - 2 && p > BEATS[i + 1][0]) i++;
    const a = BEATS[i], b = BEATS[i + 1], t = smooth(a[0], b[0], p);
    for (let k = 1; k < a.length; k++) shot[k - 1] = a[k] + (b[k] - a[k]) * t;
    return shot;
  }
  const state = { p: 0, glow: 1 };
  let shown = 0, pointerX = 0, pointerY = 0, lastStreak = 0;
  const cam = new Vector3(), target = new Vector3(), tmp = new Color();
  const clamp = MathUtils.clamp, smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const mixHex = (out, a, b, t) => out.set(a).lerp(tmp.set(b), t);

  function frame(time = 0) {
    const [jz, jy] = path.evaluate(shown);
    const [, , pitch, roll, down, cx, cy, cz, wc, lx, ly, lz, wl, fov, sx, sy, sunX, sunY, dusk] = ease(shown);

    jet.position.set(0, Math.max(jy, 5.3), jz);
    jet.rotation.set(pitch * Math.PI / 180, 0, roll * Math.PI / 180);
    gear.visible = shadowGear.visible = down > .02;
    gear.scale.y = GEAR_S * down;
    gear.position.y = GEAR_TOP + (GEAR_Y - GEAR_TOP) * down; // fold up into the belly
    shadowGear.scale.y = gear.scale.y; shadowGear.position.y = gear.position.y;
    jet.updateMatrix();
    shadow.matrix.multiplyMatrices(flatten, jet.matrix);
    shadow.visible = jy < 90;
    shadowMat.opacity = .5 * (1 - smooth(20, 90, jy)) * (1 - dusk * .7);

    // Camera: offsets from the jet blend into fixed points for the rollout.
    cam.set(cx, cy, cz).addScaledVector(jet.position, 1 - wc);
    target.set(lx, ly, lz).addScaledVector(jet.position, 1 - wl);
    cam.y = Math.max(cam.y, 1.6);
    camera.position.copy(cam);
    camera.lookAt(target);
    camera.rotateY(pointerX * .035);
    camera.rotateX(pointerY * .025);
    // Portrait screens keep at least ~90% of the beat's horizontal view and pull the composition to the centre.
    const aspect = W / H;
    camera.fov = Math.max(fov, 2 * Math.atan(Math.tan(fov * .45 * Math.PI / 180) / aspect) * 180 / Math.PI);
    const pull = Math.min(1, aspect) ** 2;
    camera.setViewOffset(W, H, -sx * pull * W / 2, sy * H / 2, W, H);
    camera.updateMatrixWorld();
    sky.position.copy(camera.position);
    const sun = sky.material.uniforms.sun.value;
    sun.set(sunX * pull, sunY, .5).unproject(camera).sub(camera.position).normalize();

    // Golden hour drains to dusk.
    const u = sky.material.uniforms;
    mixHex(u.zenith.value, look.zenith, DUSK.zenith, dusk);
    mixHex(u.mid.value, look.mid, DUSK.mid, dusk);
    mixHex(u.horizon.value, look.horizon, DUSK.horizon, dusk);
    mixHex(u.disc.value, look.sun, DUSK.sun, dusk);
    u.glow.value = state.glow * (1 - .4 * dusk);
    mixHex(scene.fog.color, look.haze, DUSK.haze, dusk);
    scene.fog.far = 2600 + 10 * camera.position.y;
    scene.fog.near = 120 + .4 * camera.position.y;
    const s = sea.material.uniforms;
    s.sky.value.copy(u.horizon.value).lerp(u.mid.value, .35);
    s.glint.value.copy(u.disc.value);
    s.shallow.value.set(look.shallow); s.deep.value.set(look.deep);
    s.time.value = time / 1600;
    s.dim.value = 1 - .45 * dusk;
    sunLight.intensity = 3 * (1 - .8 * dusk);
    mixHex(sunLight.color, '#ffd6a8', '#ff7a45', dusk);
    fill.intensity = 1.6 - .8 * dusk;
    mixHex(fill.color, '#ffcf9e', '#6a3a55', dusk);

    clouds.visible = shown < .5;
    if (clouds.visible) {
      const c = cloudMat.uniforms;
      c.light.value.set(look.cloud); c.mid.value.set(look.cloudMid); c.shade.value.set(look.cloudShade);
      c.haze.value.copy(u.horizon.value);
      c.fade.value = 1 - smooth(.4, .47, shown);
    }

    lamps.visible = dusk > .05;
    const streak = 1 + 5 * smooth(.84, .95, shown) * (1 - smooth(.95, 1, shown));
    if (lamps.visible && streak !== lastStreak) {
      lastStreak = streak;
      o.rotation.set(0, 0, 0);
      o.scale.set(1, 1, streak);
      for (let i = 0; i < 28; i++) for (const side of [-1, 1]) {
        o.position.set(side * 25, 1, -210 - i * 25);
        o.updateMatrix();
        lamps.setMatrixAt(i * 2 + (side > 0), o.matrix);
      }
      lamps.instanceMatrix.needsUpdate = true;
    }
    lamps.material.color.set('#ffb347').multiplyScalar(.7 + .8 * dusk);
    renderer.render(scene, camera);
  }

  function resize() {
    W = stage.clientWidth; H = stage.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, [.72, 1, maxRatio][tier]));
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
  }
  resize();
  const options = { signal, passive: true };
  addEventListener('resize', resize, options);

  if (still) {
    shown = state.p;
    frame();
    cine.classList.add('live');
    document.title = 'still-ready';
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ syncTouch: false, anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  const trigger = ScrollTrigger.create({ trigger: cine, start: 'top top', end: 'bottom bottom',
    onUpdate: s => { state.p = s.progress; } });
  shown = state.p = trigger.progress;
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    pointerX = 1 - 2 * e.clientX / innerWidth;
    pointerY = 1 - 2 * e.clientY / innerHeight;
  }, options);

  // One ticker. Suspend drawing offscreen and fall back after sustained low frame rates.
  let visible = true, prev = 0, avg = 16, cooldown = 0, slow = 0;
  const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; prev = 0; });
  seen.observe(cine);
  function tick(seconds) {
    const t = seconds * 1000;
    if (document.hidden) { prev = 0; return; }
    lenis.raf(t);
    if (!visible) return;
    const dt = prev ? t - prev : 16;
    prev = t;
    avg += (dt - avg) * .05;
    if (t > cooldown) {
      if (avg > 22 && tier > 0) { tier--; resize(); cooldown = t + 2000; }
      else if (avg < 12 && tier < 2) { tier++; resize(); cooldown = t + 4000; }
    }
    slow = tier === 0 && avg > 33.33 ? slow + dt : 0;
    if (slow > 3000 && !debug) return stop();
    if (debug) Object.assign(state, { tier, ms: avg });
    // Damp the story so a flick of the wheel glides between beats.
    shown += (state.p - shown) * (1 - Math.exp(-Math.min(dt, 100) / 110));
    frame(t);
    cine.classList.add('live');
  }
  gsap.ticker.add(tick);
  signal.addEventListener('abort', () => {
    seen.disconnect(); trigger.kill(); gsap.ticker.remove(tick); lenis.destroy();
    if (debug) delete self.heroState, delete self.heroScene;
  }, { once: true });
  if (debug) {
    self.heroState = state;
    self.heroScene = scene;
    import('./debug.js').then(m => {
      if (!signal.aborted) m.panel({ state, look, signal });
    });
  }
}
