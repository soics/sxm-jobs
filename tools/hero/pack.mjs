// Packs Blender exports (art/out/*.glb) into small web models (src/hero/models/*.glb) and checks the budget.
// Run after the Blender export:  node tools/hero/pack.mjs [input folder, default art/out/]
// No meshopt, Draco or KTX2: their decoders need WebAssembly, which the site's CSP does not allow.
import { NodeIO, getBounds } from '@gltf-transform/core';
import { KHRONOS_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, weld, quantize } from '@gltf-transform/functions';
import { readdirSync, mkdirSync, readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const IN = process.argv[2] || 'art/out/', OUT = 'src/hero/models/';
const BUDGET = { gzip: 500_000, triangles: 150_000, drawCalls: 60, texture: 2048 };
const io = new NodeIO().registerExtensions(KHRONOS_EXTENSIONS);
mkdirSync(OUT, { recursive: true });

const total = { gzip: 0, triangles: 0, drawCalls: 0 };
const problems = [];
for (const name of readdirSync(IN).filter(f => f.endsWith('.glb'))) {
  const doc = await io.read(IN + name);
  // Quantized positions top out at 16 bits. Over a terrain several km wide that is ~10 cm steps, which
  // shows as seams, so large models keep float positions and quantize only the other attributes.
  const { min, max } = getBounds(doc.getRoot().listScenes()[0]);
  const large = Math.max(max[0] - min[0], max[2] - min[2]) > 500;
  await doc.transform(dedup(), prune(), weld(),
    quantize(large ? { pattern: /^(NORMAL|TEXCOORD|COLOR|JOINTS|WEIGHTS)/ } : { quantizePosition: 16 }));
  const root = doc.getRoot();
  let triangles = 0, drawCalls = 0;
  for (const mesh of root.listMeshes()) for (const prim of mesh.listPrimitives()) {
    const count = prim.getIndices()?.getCount() ?? prim.getAttribute('POSITION').getCount();
    // Each node that uses a mesh draws it again.
    const uses = root.listNodes().filter(n => n.getMesh() === mesh).length || 1;
    if (prim.getMode() === 4) triangles += (count / 3) * uses;
    drawCalls += uses;
  }
  for (const tex of root.listTextures()) {
    const [w, h] = tex.getSize() ?? [0, 0];
    if (Math.max(w, h) > BUDGET.texture) problems.push(`${name}: texture ${tex.getName() || tex.getURI()} is ${w}x${h}`);
    const type = tex.getMimeType();
    if (type !== 'image/webp' && type !== 'image/png' && type !== 'image/jpeg') problems.push(`${name}: texture type ${type}`);
  }
  await io.write(OUT + name, doc);
  const gzip = gzipSync(readFileSync(OUT + name), { level: 9 }).length;
  console.log(`${name}: ${triangles} triangles, ${drawCalls} draw calls, ${(gzip / 1024).toFixed(1)} KiB gzip`);
  total.gzip += gzip; total.triangles += triangles; total.drawCalls += drawCalls;
}
console.log(`total: ${total.triangles} triangles, ${total.drawCalls} draw calls, ${(total.gzip / 1024).toFixed(1)} KiB gzip`);
for (const k of ['gzip', 'triangles', 'drawCalls']) {
  if (total[k] > BUDGET[k]) problems.push(`over budget: ${k} ${total[k]} > ${BUDGET[k]}`);
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
