// The last beat: the terminal at dusk with an arrivals board on its fascia. The board is painted from the
// page's own HTML board (.board a rows), so the categories and counts are the real ones the reader meets
// next. One mesh, one draw call: the board with its glow, and the terminal's lit windows behind it.
import { CanvasTexture, Color, Mesh, BufferGeometry, Float32BufferAttribute, ShaderMaterial, SRGBColorSpace } from 'three';

// Board size in metres and canvas pixels (same aspect), and its place on the concourse fascia (scene units).
export const BOARD = { w: 16, h: 9.5, x: -151, y: 10.5, z: -580 };
const PX = { w: 1024, h: 608, top: 138, row: 56 };
const ROWS = 8;
const MONO = 'ui-monospace,"SF Mono",SFMono-Regular,Menlo,Consolas,"Liberation Mono","DejaVu Sans Mono",monospace';

function rows() {
  return [...document.querySelectorAll('.board a')].slice(0, ROWS).map(a => ({
    name: (a.querySelector('span')?.firstChild?.textContent || '').trim().toUpperCase(),
    n: (a.querySelector('.flap')?.textContent || '').trim(),
    status: (a.querySelector('b')?.lastChild?.textContent || '').trim().toUpperCase(),
  }));
}

function paint(g, list, open) {
  const { w, h, top, row } = PX;
  g.fillStyle = '#120c09'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#1d140f'; g.fillRect(8, 8, w - 16, h - 16);
  g.textBaseline = 'alphabetic';
  g.fillStyle = '#fbefd6'; g.font = '800 62px Unbounded, ' + MONO;
  g.fillText('ARRIVALS', 34, 84);
  g.textAlign = 'right';
  g.fillStyle = '#ff8a3c'; g.font = `700 26px ${MONO}`;
  g.fillText('SXM · TNCM', w - 34, 52);
  g.fillStyle = '#d9bf98'; g.font = `500 20px ${MONO}`;
  if (open) g.fillText(open + ' OPEN NOW', w - 34, 84);
  g.textAlign = 'left';
  g.fillStyle = '#ff6a1a'; g.fillRect(34, 102, w - 68, 4);
  g.fillStyle = '#9c8164'; g.font = `600 16px ${MONO}`;
  g.fillText('CATEGORY', 36, 128); g.fillText('JOBS', 680, 128); g.fillText('STATUS', 776, 128);
  // Split-flap tiles: one dark tile per character with the hinge line across the middle.
  const tiles = (text, x, y, size, color, max) => {
    g.font = `700 ${size}px ${MONO}`;
    g.textAlign = 'center';
    const tw = size * .86, th = row - 12;
    for (const [i, ch] of [...text.slice(0, max)].entries()) {
      const tx = x + i * (tw + 2);
      g.fillStyle = '#2b1f18'; g.fillRect(tx, y, tw, th);
      g.fillStyle = color; g.fillText(ch, tx + tw / 2, y + th / 2 + size * .36);
      g.fillStyle = '#0d0907'; g.fillRect(tx, y + th / 2 - 1, tw, 2);
    }
    g.textAlign = 'left';
  };
  list.forEach((r, i) => {
    const y = top + i * row + 6;
    const name = r.name.replace(/&/g, '+');
    tiles(name, 34, y, Math.min(25, (630 / name.length - 2) / .86), '#fbefd6', 34);
    tiles(r.n.padStart(2, '0'), 680, y, 30, '#ff8a3c', 2);
    tiles(r.status, 776, y, 21, '#b8cf6a', 11);
  });
}

export function terminal(keep, grain, haze) {
  const canvas = document.createElement('canvas');
  canvas.width = PX.w; canvas.height = PX.h;
  const g = canvas.getContext('2d');
  const list = rows(), open = document.querySelector('.cine')?.dataset.open || '';
  paint(g, list, open);
  const map = keep(new CanvasTexture(canvas));
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 4;
  // Repaint once the display face is ready (it is usually cached by the time the scene loads).
  document.fonts?.load('800 62px Unbounded').then(() => { paint(g, list, open); map.needsUpdate = true; }, () => {});

  // Three quads in one geometry. kind 0: the board plus a 3 m glow margin, facing +X. kind 1: the concourse
  // glazing (x -156, z -455..-685, 1-13 m up), between the columns of tools/hero/maho.py airport().
  // kind 2: the glazing's reflection on the apron (40 m out, just above the painted lines at 0.73 m).
  const pad = 3, B = BOARD, pos = [], uv = [], kind = [];
  const quad = (at, k) => {
    for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) { pos.push(...at(u, v)); uv.push(u, v); kind.push(k); }
  };
  // None of them write depth, so draw order decides that the board covers the glass.
  quad((u, v) => [-155.8 + 40 * v, .76, -685 + 230 * u], 2);   // wound to face up
  quad((u, v) => [-155.9, 1 + 12 * v, -455 - 230 * u], 1);
  quad((u, v) => [B.x, B.y - B.h / 2 - pad + (B.h + 2 * pad) * v, B.z + B.w / 2 + pad - (B.w + 2 * pad) * u], 0);
  const geo = keep(new BufferGeometry());
  geo.setAttribute('position', new Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  geo.setAttribute('kind', new Float32BufferAttribute(kind, 1));
  const rowsV = [1 - PX.top / PX.h, PX.row / PX.h];
  const material = keep(new ShaderMaterial({
    transparent: true, depthWrite: false, fog: true,
    uniforms: { map: { value: map }, lit: { value: 0 }, flip: { value: 0 }, fogColor: { value: new Color() },
      fogNear: { value: 1 }, fogFar: { value: 2000 }, sunPx: haze.sunPx, sunHaze: haze.sunHaze },
    vertexShader: `attribute float kind; varying vec2 vUv; varying float vKind, vFogDepth;
      void main(){ vUv = uv; vKind = kind; vec4 mv = modelViewMatrix * vec4(position, 1.); vFogDepth = -mv.z; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform sampler2D map; uniform float lit, flip; uniform vec3 fogColor; uniform float fogNear, fogFar;
      ${haze.glsl}
      varying vec2 vUv; varying float vKind, vFogDepth;
      void main(){
        vec4 c;
        if (vKind < .5) {
          // Board metres from its centre, then the canvas UV of the inner board.
          vec2 m = (vUv - .5) * vec2(${(B.w + 2 * pad).toFixed(1)}, ${(B.h + 2 * pad).toFixed(1)});
          vec2 st = m / vec2(${B.w.toFixed(1)}, ${B.h.toFixed(1)}) + .5;
          vec2 e = abs(m) - vec2(${(B.w / 2).toFixed(2)}, ${(B.h / 2).toFixed(2)});
          float outD = length(max(e, 0.));
          if (outD <= 0.) {
            // Rows flip open top to bottom: each row's text unfolds about its hinge line.
            float r = (${rowsV[0].toFixed(4)} - st.y) / ${rowsV[1].toFixed(4)};
            if (r > 0. && r < ${ROWS.toFixed(1)}) {
              float k = clamp(flip * ${(ROWS + 2).toFixed(1)} - floor(r), 0., 1.);
              float y = fract(r) - .5;
              if (abs(y) > .5 * k) st.y = ${rowsV[0].toFixed(4)} - (floor(r) + .02) * ${rowsV[1].toFixed(4)};
              else st.y = ${rowsV[0].toFixed(4)} - (floor(r) + .5 + y / max(k, .001)) * ${rowsV[1].toFixed(4)};
            }
            c = texture2D(map, st);
            c.rgb *= .35 + .75 * lit;
          } else {
            // A warm spill of light on the fascia around the board.
            c = vec4(1., .62, .3, .5 * lit * exp(-1.4 * outD));
          }
        } else if (vKind > 1.5) {
          // The reflection, printed in three hard bands that shorten away from the facade, broken by the
          // mullions, with an amber smear under the board.
          vec2 m = vec2(1. - vUv.x, vUv.y) * vec2(230., 40.);
          float aa = fwidth(m.x);
          float mull = smoothstep(.16 + aa, .16, abs(fract(m.x / 2.6) - .5) * 2.6) * (1. - smoothstep(.2, .6, aa));
          float pane = fract(sin(floor(m.x / 2.6) * 91.7) * 437.5);
          float band = (step(m.y, 3.5 + 2. * pane) + step(m.y, 9. + 4. * pane) + step(m.y, 22.)) / 3.;
          float smear = (1. - smoothstep(6., 9., abs(m.x - ${(-455 - B.z).toFixed(1)}))) * step(m.y, 14.);
          vec3 glow = mix(vec3(.62, .32, .2), vec3(1., .66, .34), band);
          c = vec4(mix(glow, vec3(1., .55, .2), smear * .6), lit * (.42 * band + .2 * smear) * (1. - .45 * mull));
        } else {
          // Lit glazing: 2.6 m mullions, two transoms, warmer and brighter toward the floor.
          vec2 m = vUv * vec2(230., 12.);
          float aa = fwidth(m.x);
          float mull = smoothstep(.09 + aa, .09, abs(fract(m.x / 2.6) - .5) * 2.6);
          float tran = smoothstep(.12 + aa, .12, min(abs(m.y - 4.2), abs(m.y - 8.6)));
          float frame = max(mull, tran) * (1. - smoothstep(.15, .5, aa));
          float pane = fract(sin(floor(m.x / 2.6) * 91.7 + floor(m.y / 4.4) * 13.1) * 437.5);
          vec3 glow = mix(vec3(1., .7, .36), vec3(.62, .3, .2), smoothstep(.1, 1., vUv.y)) * (.62 + .38 * step(.35, pane));
          c = vec4(mix(glow, vec3(.13, .08, .07), frame), lit * .92);
        }
        c.rgb = mix(c.rgb, mix(fogColor, sunHaze, hazeK()), smoothstep(fogNear, fogFar, vFogDepth) * .8);
        gl_FragColor = c;
        #include <colorspace_fragment>
        ${grain}
      }`,
  }));
  const mesh = new Mesh(geo, material);
  mesh.frustumCulled = false;
  return mesh;
}
