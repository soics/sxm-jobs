// The home hero: a scroll-driven landing at Princess Juliana, drawn like a travel poster.
// Above the clouds in profile -> down through the deck -> a close flyover with the gear coming down ->
// the low pass over Maho Beach (a dolly zoom, the crowd hopping, the jet's shadow on the sand) -> touchdown ->
// rollout at dusk -> a long-lens look back at the jet before the lit terminal -> a push-in on the arrivals
// board on the terminal, painted from the page's own board (board.js).
// The jet and the island are Blender models (tools/hero/airliner.py, maho.py) repainted here with a
// three-tone toon ramp, one sun and a hemisphere fill. Fog, grain and the jet's shadow live in materials.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Mesh, InstancedMesh, Object3D, Color, Vector3, Matrix4,
  PlaneGeometry, SphereGeometry, BoxGeometry, DoubleSide, ShaderMaterial, MeshBasicMaterial, MeshToonMaterial,
  DataTexture, RedFormat, NearestFilter, BackSide, SRGBColorSpace, Fog, TextureLoader,
  DirectionalLight, HemisphereLight, MathUtils, BufferGeometry, Float32BufferAttribute, Group, Vector2, ShaderChunk,
  InstancedBufferAttribute, RepeatWrapping, LinearMipmapLinearFilter, LinearFilter,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import flight from './flight.json';
import { terminal, BOARD } from './board.js';
import { paintClouds, cloudBreak } from './clouds.js';

// The palette (DESIGN.md, Round 2): warm paper sky, mandarin sun, espresso shade, turquoise only in the shallows.
// #debug edits these live; "Log JSON" prints them.
export const LOOKS = {
  a: { zenith: '#ffe2b0', mid: '#ffb878', horizon: '#ff8d52', haze: '#e9906f', sun: '#fff3cc',
    deep: '#2c5f5b', teal: '#238a82', shallow: '#2cc0ad', aqua: '#86e0c8', cloud: '#fff0d4', cloudMid: '#ffc08e', cloudShade: '#c88474' },
};
const DUSK = { zenith: '#3a1e2c', mid: '#b8483a', horizon: '#ff8a3c', haze: '#9a4a3a', sun: '#ffe2a0' };

// Paper grain, fixed to the screen, shared by every material.
const GRAIN = 'gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .045;';
// Sun-biased haze: distant things fade toward a brighter, warmer air near the sun's screen position.
// sunPx = (x, y, height) of the solar disc in drawing-buffer pixels; shared by every material.
const HAZE = 'uniform vec3 sunPx, sunHaze; float hazeK(){ return exp(-2.6 * length((gl_FragCoord.xy - sunPx.xy) / sunPx.z)); }';

// Lens and colour cues are independent of the three Blender splines in flight.json.
// p, pitch, roll, gear, field of view, lens shift X/Y, solar disc X/Y, dusk.
const BEATS = [
  [0,    0,  3, 0, 34, .24, .26,  .57, .68, 0],
  [.12, -1,  7, 0, 38, .14, .14,  .55, .62, 0],
  [.24, -4,  4, 0, 42, .08, .06,  .5,  .62, 0],
  [.35, -3, -2, 0, 46, .05, .08,  .45, .66, 0],
  [.49,  0,  0, 1, 55, .03, .12, -.4,  .7,  0],
  [.60,  2,  0, 1, 44, .12, .14, -.45, .75, 0],
  [.71,  3,  0, 1, 42, .12, .14, -.45, .78, .05],
  [.80,  4,  0, 1, 43, .12, .15, -.4,  .62, .25],
  [.89,  0,  0, 1, 40, .06, .12,  .3,  .32, .6],
  [.94,  0,  0, 1, 26, .12, .1,   .38, .55, .7],
  [1,    0,  0, 1, 46, 0,   .25,  .42, .72, .8],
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
    new TextureLoader().loadAsync(new URL('./models/shadow.webp', import.meta.url).href),
  ]);

  const renderer = new WebGLRenderer({ canvas, context });
  renderer.outputColorSpace = SRGBColorSpace;
  const scene = new Scene();
  const camera = new PerspectiveCamera(40, 1, 0.5, 14000);
  let W = 1, H = 1;

  const haze = { sunPx: { value: new Vector3(0, 0, 1) }, sunHaze: { value: new Color() } };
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

  // Smooth value noise, 16 lattice cells per tile, baked once into a mipmapped texture: on the HD 610 one
  // filtered fetch is far cheaper than hashing in the shader, and the mipmaps keep distant strokes calm.
  const noiseMap = (() => {
    const N = 256, C = 16, lattice = Float32Array.from({ length: C * C }, (_, i) => Math.abs(Math.sin(i * 12.9898 + 4.1) * 43758.5453 % 1)), data = new Uint8Array(N * N);
    const at = (x, y) => lattice[(y % C) * C + (x % C)];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const gx = x * C / N, gy = y * C / N, ix = gx | 0, iy = gy | 0;
      let fx = gx - ix, fy = gy - iy;
      fx *= fx * (3 - 2 * fx); fy *= fy * (3 - 2 * fy);
      const top = at(ix, iy) + (at(ix + 1, iy) - at(ix, iy)) * fx, bottom = at(ix, iy + 1) + (at(ix + 1, iy + 1) - at(ix, iy + 1)) * fx;
      data[y * N + x] = 255 * (top + (bottom - top) * fy);
    }
    const t = keep(new DataTexture(data, N, N, RedFormat));
    t.wrapS = t.wrapT = RepeatWrapping;
    t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter;
    t.generateMipmaps = true;
    t.needsUpdate = true;
    return t;
  })();

  // Sea, drawn like the poster: flat depth bands from deep teal to turquoise and pale aqua on the Maho sand,
  // a breathing foam line, slow painted swirl strokes, and sun glitter only along the sun's reflection.
  // Distances come from coast() in tools/hero/maho.py; every stroke is antialiased with fwidth and fades
  // before it gets thinner than a pixel, so nothing rings or shimmers at a distance.
  const sea = new Mesh(keep(new PlaneGeometry(24000, 24000, 1, 1)), keep(new ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { sun: sky.material.uniforms.sun, shallow: { value: new Color() }, deep: { value: new Color() },
      teal: { value: new Color() }, aqua: { value: new Color() }, sky: { value: new Color() },
      glint: { value: new Color() }, time: { value: 0 }, dim: { value: 1 }, noiseMap: { value: noiseMap }, ...haze },
    vertexShader: 'varying vec3 vPos; void main(){ vPos = (modelMatrix * vec4(position,1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vPos,1.); }',
    fragmentShader: `uniform vec3 shallow, deep, teal, aqua, sky, glint, sun; uniform float time, dim; varying vec3 vPos;
      ${HAZE}
      uniform sampler2D noiseMap;
      float noise(vec2 p){ return texture2D(noiseMap, p / 16.).r; }
      float edge(float d, float e){ float w = fwidth(d); return smoothstep(e + w, e - w, d); }
      void main(){
        vec2 uv = vPos.xz;
        vec3 v = normalize(cameraPosition - vPos);
        float dist = length(cameraPosition - vPos);
        float s = sin(.035 * uv.x);
        float off = 176. + .00031 * uv.x * uv.x + 4. * s * s + 1.8 * sin(.064 * uv.x) + uv.y;  // metres offshore
        float wob = noise(uv * .011 + vec2(time * .01, 0.)) - .5;
        float d = off + 60. * wob * smoothstep(0., 80., off);
        vec3 c = mix(deep, teal, edge(d, 300.));
        c = mix(c, shallow, edge(d, 70.));
        c = mix(c, aqua, edge(d, 16. + 3. * sin(uv.x * .05)));
        // Swirl strokes: short broken contour lines of a slow noise field, lighter than the band under them.
        vec2 q = uv * vec2(.012, .02) + vec2(time * .02, time * .01);
        float n = (noise(q) + .5 * noise(q * 2.1 + 9.)) * 3.;
        float w = fwidth(n);
        float stroke = smoothstep(.07 + w, .07, abs(fract(n) - .5)) * step(.55, noise(q * 1.7 + 3.));
        stroke *= (1. - smoothstep(.05, .15, w)) * (1. - smoothstep(250., 900., dist));
        c = mix(c, mix(c, aqua, .55), stroke * .6);
        // The foam line breathes up and down the sand; a second broken line follows it.
        float breath = sin(time * 1.6);
        float foam = edge(off, 1.6 + 1.1 * breath) * step(-.5, off);
        foam += edge(abs(off - 6.5 - 2.2 * breath), .45) * step(.45, noise(uv * vec2(.09, .3) + time * .2));
        c = mix(c, vec3(1., .98, .9), clamp(foam, 0., 1.));
        // Sky reflection toward the horizon.
        c = mix(c, sky, pow(1. - max(v.y, 0.), 4.) * (.3 + .55 * smoothstep(30., 200., off)));
        // Glitter: dashes that only light up inside the column under the sun.
        vec3 r = reflect(-v, vec3(0., 1., 0.));
        float az = dot(normalize(r.xz), normalize(sun.xz));
        float path = smoothstep(.97, .997, az) * smoothstep(.45, .0, abs(r.y - sun.y));
        float g = noise(uv * vec2(.35, 1.4) + vec2(0., time * .9));
        float gw = fwidth(g);
        c = mix(c, glint, smoothstep(.74, .78 + gw, g) * path * (1. - .6 * smoothstep(.2, .5, gw)));
        c = mix(c, mix(sky, sunHaze, hazeK()), smoothstep(500., 3200., dist));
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

  // Clouds: a deck of cards cut from the painted atlas in clouds.js (red = light, alpha = shape); the shader
  // posterises the light into three tones, faces the camera and dissolves the nearest ones.
  const cloudMap = keep(paintClouds());
  for (let i = 0; i < 162; i++) rnd();  // the random draws of the old canvas billows: keeps the deck layout
  const cloudMat = keep(new ShaderMaterial({
    alphaToCoverage: true,
    uniforms: { map: { value: cloudMap }, light: { value: new Color() }, mid: { value: new Color() },
      shade: { value: new Color() }, haze: { value: new Color() }, fade: { value: 1 }, ...haze },
    vertexShader: `attribute float row; varying vec2 vUv; varying float vDist;
      void main(){
        vUv = vec2(uv.x, (uv.y + row) / 3.);
        vec4 centre = viewMatrix * modelMatrix * instanceMatrix * vec4(0., 0., 0., 1.);
        centre.xy += position.xy * vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz));
        vDist = -centre.z;
        gl_Position = projectionMatrix * centre;
      }`,
    fragmentShader: `uniform sampler2D map; uniform vec3 light, mid, shade, haze; uniform float fade; varying vec2 vUv; varying float vDist;
      ${HAZE}
      void main(){
        vec4 t = texture2D(map, vUv);
        float alpha = smoothstep(.35, .6, t.a) * smoothstep(70., 260., vDist) * fade;
        if (alpha < .02) discard;
        vec3 c = mix(mix(shade, mid, smoothstep(.45, .7, t.r)), light, smoothstep(.8, .95, t.r));
        c = mix(c, mix(haze, sunHaze, hazeK()), smoothstep(900., 5000., vDist) * .7);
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
  clouds.geometry.setAttribute('row', new InstancedBufferAttribute(Float32Array.from({ length: CLOUDS }, (_, i) => i % 3), 1));
  scene.add(clouds);
  // The signature transition at the cloud base: fly into a painted cloud, then it tears open from the centre
  // with a silver-lining rim. A screen quad that only exists inside its scroll window.
  const punch = cloudBreak(keep, cloudMap, GRAIN);
  scene.add(punch);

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

  const [plane, maho, silhouette] = await models;
  // Everything shares one toon material. Each model part is merged into one mesh with its colours per
  // vertex, so the whole scene is about ten draw calls (the CPU, not the GPU, is the limit on weak laptops).
  const ramp = keep(new DataTexture(new Uint8Array([90, 170, 255]), 3, 1, RedFormat));
  ramp.minFilter = ramp.magFilter = NearestFilter;
  ramp.needsUpdate = true;
  const toon = keep(new MeshToonMaterial({ vertexColors: true, gradientMap: ramp }));
  const paper = s => {
    Object.assign(s.uniforms, haze);
    s.fragmentShader = HAZE + '\n' + s.fragmentShader
      .replace('#include <fog_fragment>', ShaderChunk.fog_fragment.replace('fogColor, fogFactor', 'mix(fogColor, sunHaze, hazeK()), fogFactor'))
      .replace('#include <dithering_fragment>', GRAIN)
      // Halftone print in the shadow band: espresso dots on a 45-degree screen grow as the surface turns from the sun.
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>
        #if NUM_DIR_LIGHTS > 0
          float nl = dot(normal, directionalLights[0].direction);
          vec2 cell = fract(mat2(.7071, -.7071, .7071, .7071) * gl_FragCoord.xy / 4.5) - .5;
          float r = .48 * smoothstep(-.05, -.75, nl);
          gl_FragColor.rgb *= 1. - .4 * smoothstep(r + .06, r - .06, length(cell));
        #endif`);
  };
  toon.onBeforeCompile = paper;
  // The Maho crowd (maho.py spectators(), exported as crowd_*) hops with arms up while the jet passes over.
  const cheer = { value: 0 }, clock = { value: 0 };
  const crowdMat = keep(new MeshToonMaterial({ vertexColors: true, gradientMap: ramp }));
  crowdMat.onBeforeCompile = s => {
    paper(s);
    Object.assign(s.uniforms, { cheer, clock });
    s.vertexShader = 'uniform float cheer, clock;\n' + s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\ntransformed.y += cheer * .5 * max(0., sin(clock * 10. + position.x * .4));');
  };
  // Espresso ink outline on the jet only: back faces pushed out along their normals by a fixed pixel width.
  const ink = keep(new ShaderMaterial({
    side: BackSide,
    uniforms: { width: { value: 1.6 }, buffer: { value: new Vector2(1, 1) } },
    vertexShader: `uniform float width; uniform vec2 buffer;
      void main(){
        vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        vec2 dir = (projectionMatrix * vec4(normalize(normalMatrix * normal), 0.)).xy;
        clip.xy += normalize(dir + 1e-6) * width * 2. / buffer * clip.w;
        gl_Position = clip;
      }`,
    fragmentShader: 'void main(){ gl_FragColor = vec4(.13, .06, .04, 1.); }',
  }));
  const v = new Vector3(), toRoot = new Matrix4();
  function bake(root, material = toon, test = () => true) {
    root.updateMatrixWorld(true);
    const inverse = root.matrixWorld.clone().invert(), parts = [];
    root.traverse(m => {
      if (!m.isMesh || !test(m)) return;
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
    const mesh = new Mesh(keep(mergeGeometries(parts)), material);
    for (const g of parts) g.dispose();
    mesh.name = root.name;
    mesh.position.copy(root.position); mesh.quaternion.copy(root.quaternion); mesh.scale.copy(root.scale);
    return mesh;
  }
  const crowdOnly = m => m.name.startsWith('crowd_');
  const crowd = bake(maho.scene, crowdMat, crowdOnly);
  const island = bake(maho.scene, toon, m => !crowdOnly(m));
  const jet = new Group().add(...plane.scene.children.slice().map(root => {
    const part = bake(root);
    part.add(new Mesh(part.geometry, ink));
    return part;
  }));
  if (signal.aborted) { for (const d of disposables) d.dispose(); return; }
  scene.add(island, crowd, jet);
  const gear = jet.getObjectByName('Gear');
  const GEAR_Y = gear.position.y, GEAR_S = gear.scale.y, GEAR_TOP = -.956; // top of the gear legs, from the model

  // A single Blender-baked alpha decal replaces two flattened copies of the aircraft.
  // Secondary life. Frigatebirds wheel on thermals: one instanced silhouette, the orbit and the wing flap
  // are computed in the vertex shader. Six over the Maho beach, four just under the cloud base.
  const BIRD = [  // nose, wing roots, elbows, swept tips, forked tail; x across the wings, z forward
    0,0,1.1, .2,0,-.2, -.2,0,-.2,   -.2,0,-.2, .2,0,-.2, 0,0,-1.2,   0,0,-1.2, -.38,0,-1.7, -.2,0,-.2,
    0,0,-1.2, .2,0,-.2, .38,0,-1.7,  -.2,0,.35, -1.2,.3,.1, -.2,0,-.2,  -1.2,.3,.1, -2.7,-.15,-.55, -.2,0,-.2,
    .2,0,.35, .2,0,-.2, 1.2,.3,.1,   1.2,.3,.1, .2,0,-.2, 2.7,-.15,-.55,
  ];
  const birdGeo = keep(new BufferGeometry());
  birdGeo.setAttribute('position', new Float32BufferAttribute(BIRD, 3));
  const flock = [[-40, 50, -250, 22], [-25, 58, -265, 34], [-55, 44, -238, 15], [-10, 62, -290, 28], [-70, 55, -280, 40],
    [-35, 66, -230, 26], [0, 226, 1640, 30], [-18, 215, 1660, 42], [22, 232, 1625, 36], [8, 210, 1680, 24]];
  birdGeo.setAttribute('orbit', new InstancedBufferAttribute(new Float32Array(flock.flat()), 4));
  birdGeo.setAttribute('spin', new InstancedBufferAttribute(Float32Array.from(flock.flatMap((_, i) => [(i % 2 ? .22 : -.18) * (1 + .1 * (i % 3)), i * 1.7])), 2));
  const birds = keep(new InstancedMesh(birdGeo, keep(new ShaderMaterial({
    side: DoubleSide,
    uniforms: { clock, air: { value: new Color() } },
    vertexShader: `attribute vec4 orbit; attribute vec2 spin; uniform float clock; varying float vDist;
      void main(){
        float a = spin.y + clock * spin.x;
        vec3 fwd = normalize(vec3(-sin(a), 0., cos(a)) * sign(spin.x));
        vec3 up = normalize(vec3(0., 1., 0.) + .35 * cross(fwd, vec3(0., 1., 0.)) * sign(spin.x));
        vec3 right = normalize(cross(up, fwd));
        vec3 p = position;
        p.y += max(abs(p.x) - .2, 0.) * .4 * sin(clock * 5. + spin.y * 3.);
        vec3 world = orbit.xyz + orbit.w * vec3(cos(a), .08 * sin(a * 3.), sin(a)) + 1.7 * (right * p.x + up * p.y + fwd * p.z);
        vec4 mv = viewMatrix * vec4(world, 1.);
        vDist = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `uniform vec3 air; varying float vDist;
      void main(){ gl_FragColor = vec4(mix(vec3(.2, .1, .08), air, smoothstep(80., 900., vDist) * .7), 1.);
        #include <colorspace_fragment>
      }`,
  })), flock.length));
  birds.frustumCulled = false;
  scene.add(birds);

  // Two sailboats in the bay, heeling a little, each trailing a V of foam. Toon-shaded with the island.
  const hull = [[4.5,.9,0],[0,.9,-1.4],[0,.9,1.4],[-4,.9,-1.3],[-4,.9,1.3],[4,0,0],[0,0,-1.1],[0,0,1.1],[-3.6,0,-1],[-3.6,0,1]];
  const boatTris = [], boatCol = [];
  const tri = (col, ...pts) => { for (const p of pts) boatTris.push(...p); for (let i = 0; i < 3; i++) boatCol.push(...col); };
  const [deckC, sideC, sailC, foamC] = ['#ffe5b9', '#df5327', '#fff8de', '#e0fff1'].map(h => new Color(h).toArray());
  tri(deckC, hull[0], hull[1], hull[2]); tri(deckC, hull[1], hull[3], hull[4]); tri(deckC, hull[1], hull[4], hull[2]);
  for (const [a, b, c, d] of [[0, 1, 6, 5], [1, 3, 8, 6], [2, 0, 5, 7], [4, 2, 7, 9], [3, 4, 9, 8]]) {
    tri(sideC, hull[a], hull[b], hull[c]); tri(sideC, hull[a], hull[c], hull[d]);
  }
  for (const s of [[[.5, 1, 0], [.5, 12, 0], [-3.5, 1.4, 0]], [[.6, 10, 0], [4.4, 1.1, 0], [.6, 1.3, 0]]]) {
    tri(sailC, ...s); tri(sailC, s[0], s[2], s[1]);
  }
  for (const side of [-1, 1]) {
    tri(foamC, [-4, .06, side], [-30, .06, 8 * side], [-30, .06, 8.9 * side]);
    tri(foamC, [-4, .06, side], [-30, .06, 8.9 * side], [-4, .06, 1.5 * side]);
  }
  const boatGeo = keep(new BufferGeometry());
  boatGeo.setAttribute('position', new Float32BufferAttribute(boatTris, 3));
  boatGeo.setAttribute('color', new Float32BufferAttribute(boatCol, 3));
  boatGeo.computeVertexNormals();
  const boats = keep(new InstancedMesh(boatGeo, toon, 2));
  boats.frustumCulled = false;
  scene.add(boats);
  const BOATS = [[-60, 120, 1.6, .14], [70, 330, -1.2, -.12]];  // start x, z, speed (m/s along x), heel

  const shadow = new Mesh(keep(new PlaneGeometry(44, 44)), keep(new MeshBasicMaterial({
    color: '#311712', map: keep(silhouette), transparent: true, depthWrite: false
  })));
  shadow.rotation.x = -Math.PI / 2;
  scene.add(shadow);

  // The arrivals board on the concourse fascia facing +X, between the jet bridges, and the lit glazing.
  const board = terminal(keep, GRAIN, { ...haze, glsl: HAZE });
  scene.add(board);
  const sample = new Float32Array(9);
  const position = new Vector3();
  function project(point) {
    point.project(camera);
    return { x:(point.x+1)*W/2, y:(1-point.y)*H/2,
      visible:Math.abs(point.x)<1 && Math.abs(point.y)<1 && Math.abs(point.z)<1 };
  }
  function anchor(name) {
    if (name === 'jet') return project(position.set(0,0,-19).applyQuaternion(jet.quaternion).add(jet.position));
    if (name === 'tower') return project(position.set(-121,39,-373));
    if (name === 'sun') return project(position.copy(sky.material.uniforms.sun.value).multiplyScalar(8000).add(camera.position));
    if (name === 'board') {
      const point = (y,z) => project(position.set(BOARD.x,BOARD.y+y,BOARD.z+z));
      const centre = point(0,0), h = BOARD.h/2, w = BOARD.w/2;
      const corners = [point(h,w),point(h,-w),point(-h,-w),point(-h,w)];
      return { ...centre, corners, width:Math.abs(corners[1].x-corners[0].x),
        height:Math.abs(corners[2].y-corners[1].y) };
    }
    return null;
  }
  let beat = 0, lastProgress = -1;
  const shot = new Float32Array(BEATS[0].length - 1);
  function ease(p) {
    let i = 0;
    while (i < BEATS.length - 2 && p > BEATS[i + 1][0]) i++;
    beat = i;
    const a = BEATS[i], b = BEATS[i + 1], t = smooth(a[0], b[0], p);
    for (let k = 1; k < a.length; k++) shot[k - 1] = a[k] + (b[k] - a[k]) * t;
    return shot;
  }
  const state = { p: 0, glow: 1 };
  let shown = 0, pointerX = 0, pointerY = 0, lastStreak = 0;
  const cam = new Vector3(), target = new Vector3(), tmp = new Color(), buffer = new Vector2(1, 1);
  const clamp = MathUtils.clamp, smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const mixHex = (out, a, b, t) => out.set(a).lerp(tmp.set(b), t);

  function frame(time = 0) {
    const frame = shown * (flight.length-1), i = Math.min(flight.length-2, Math.floor(frame));
    for (let k=0; k<9; k++) sample[k] = MathUtils.lerp(flight[i][k],flight[i+1][k],frame-i);
    const [pitch, roll, down, fov, sx, sy, sunX, sunY, dusk] = ease(shown);
    jet.position.fromArray(sample);
    jet.rotation.set(pitch * Math.PI / 180, 0, roll * Math.PI / 180);
    gear.visible = down > .02;
    gear.scale.y = GEAR_S * down;
    gear.position.y = GEAR_TOP + (GEAR_Y - GEAR_TOP) * down;
    const { y:jy, z:jz } = jet.position;
    shadow.visible = jy < 100;
    const shore = smooth(-181,-174,jz);
    shadow.position.set(-jy*LIGHT.x/LIGHT.y,.12+.79*(1-shore),jz-jy*LIGHT.z/LIGHT.y);
    shadow.scale.setScalar(1+jy*.001);
    shadow.material.opacity = .56 * (1-smooth(12,100,jy)) * (1-dusk*.7);

    cam.fromArray(sample,3);
    target.fromArray(sample,6);
    // Dolly zoom over Maho: the camera backs away from the jet while the lens narrows to hold the jet's
    // size, so the beach, the town and the hills rush up behind it.
    const dolly = smooth(.6,.67,shown)*(1-smooth(.73,.79,shown));
    cam.sub(jet.position).multiply(position.set(1 + 1.8*dolly, 1, 1 + 1.8*dolly)).add(jet.position);
    const zoom = smooth(.605,.66,shown)*(1-smooth(.74,.8,shown));
    const lens = MathUtils.lerp(fov,2*Math.atan(24/cam.distanceTo(jet.position))*180/Math.PI,zoom);
    // Portrait screens keep at least ~90% of the beat's horizontal view and pull the composition to the centre.
    const aspect = W / H;
    camera.fov = Math.max(lens, 2 * Math.atan(Math.tan(lens * .45 * Math.PI / 180) / aspect) * 180 / Math.PI);
    // The last push-in stops where the whole arrivals board fits in 94% of the width and 56% of the height,
    // so phones get the board edge to edge and wide screens keep it clear of the header and the search.
    if (shown > .9) {
      const tan = 2 * Math.tan(camera.fov * Math.PI / 360);
      const fit = Math.max(BOARD.w / (.94 * aspect * tan), BOARD.h / (.56 * tan)), d = cam.distanceTo(target);
      if (d < fit) cam.sub(target).multiplyScalar(MathUtils.lerp(1, fit / d, smooth(.9, .96, shown))).add(target);
    }
    camera.position.copy(cam);
    camera.lookAt(target);
    camera.rotateY(pointerX * .035 * (1 - smooth(.9, .97, shown)));
    camera.rotateX(pointerY * .025 * (1 - smooth(.9, .97, shown)));
    const pull = Math.min(1, aspect) ** 2;
    camera.setViewOffset(W, H, -sx * pull * W / 2, sy * H / 2, W, H);
    camera.updateMatrixWorld();
    sky.position.copy(camera.position);
    const sun = sky.material.uniforms.sun.value;
    sun.set(sunX * pull, sunY, .5).unproject(camera).sub(camera.position).normalize();
    haze.sunPx.value.set((sunX * pull + 1) * buffer.x / 2, (sunY + 1) * buffer.y / 2, buffer.y);

    // Golden hour drains to dusk.
    const u = sky.material.uniforms;
    mixHex(u.zenith.value, look.zenith, DUSK.zenith, dusk);
    mixHex(u.mid.value, look.mid, DUSK.mid, dusk);
    mixHex(u.horizon.value, look.horizon, DUSK.horizon, dusk);
    mixHex(u.disc.value, look.sun, DUSK.sun, dusk);
    u.glow.value = state.glow * (1 - .4 * dusk);
    mixHex(scene.fog.color, look.haze, DUSK.haze, dusk);
    haze.sunHaze.value.copy(u.horizon.value).lerp(u.disc.value, .5);
    scene.fog.far = 2600 + 10 * camera.position.y;
    scene.fog.near = 120 + .4 * camera.position.y;
    const s = sea.material.uniforms;
    s.sky.value.copy(u.horizon.value).lerp(u.mid.value, .35);
    s.glint.value.copy(u.disc.value);
    s.shallow.value.set(look.shallow); s.deep.value.set(look.deep); s.teal.value.set(look.teal); s.aqua.value.set(look.aqua);
    s.time.value = time / 1600;
    clock.value = time / 1000;
    cheer.value = smooth(.62, .67, shown) * (1 - smooth(.76, .82, shown));
    birds.visible = (shown > .26 && shown < .45) || (shown > .55 && shown < .8);
    birds.material.uniforms.air.value.copy(scene.fog.color);
    boats.visible = shown > .3 && shown < .8;
    if (boats.visible) {
      BOATS.forEach(([x, z, speed, heel], i) => {
        o.position.set(MathUtils.euclideanModulo(x + speed * time / 1000 + 200, 400) - 200, 0, z);
        o.rotation.set(heel, speed > 0 ? 0 : Math.PI, 0);
        o.scale.setScalar(1);
        o.updateMatrix();
        boats.setMatrixAt(i, o.matrix);
      });
      boats.instanceMatrix.needsUpdate = true;
    }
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
    punch.visible = shown > .2 && shown < .31;
    punch.material.uniforms.progress.value = shown;
    punch.material.uniforms.aspect.value = aspect;

    const b = board.material.uniforms;
    b.lit.value = smooth(.78, .9, shown);
    b.flip.value = smooth(.9, .985, shown);
    board.visible = b.lit.value > 0;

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
    if (!still && (lastProgress !== shown || shown > .89)) {
      lastProgress = shown;
      const t = (shown-BEATS[beat][0])/(BEATS[beat+1][0]-BEATS[beat][0]);
      cine.dispatchEvent(new CustomEvent('hero:progress', {detail:{p:shown,beat,t,anchor}}));
    }
  }

  function resize() {
    W = stage.clientWidth; H = stage.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, [.72, 1, maxRatio][tier]));
    clouds.count = tier ? CLOUDS : 56;  // the lowest tier drops a third of the deck's overdraw
    renderer.setSize(W, H, false);
    renderer.getDrawingBufferSize(buffer);
    ink.uniforms.buffer.value.copy(buffer);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
  }
  resize();
  // Compile every program now (all objects are still visible), so the punch-through, the birds and the board
  // do not stall the scroll the first time they appear.
  lamps.visible = true;
  await renderer.compileAsync(scene, camera);
  if (signal.aborted) return;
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
    if (Math.abs(state.p-shown)<.00001) shown=state.p;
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
