"""Bake the airframe decal after airliner.py. Run blender -b --factory-startup -t 1 -P tools/hero/shadow.py."""
from pathlib import Path

import bpy
import numpy as np
from mathutils.bvhtree import BVHTree

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(Path.home() / 'sxm-round2/plane.glb'))
airframe = bpy.data.objects['Airframe']
assert airframe.matrix_world.is_identity
tree = BVHTree.FromObject(airframe, bpy.context.evaluated_depsgraph_get())

# Blender image rows start at the bottom. Positive Y points to the nose (glTF -Z).
size, span = 512, 44
coords = [(i + .5 - size / 2) * span / size for i in range(size)]
hits = (tree.ray_cast((x, y, 12), (0, 0, -1))[0] is not None for y in coords for x in coords)
alpha = np.fromiter(hits, dtype=np.float32).reshape(size, size)
kernel = np.array([1, 6, 15, 20, 15, 6, 1]) / 64
for axis in (0, 1):
    alpha = np.apply_along_axis(np.convolve, axis, alpha, kernel, 'same')
assert alpha[size // 2, size // 2] == 1
assert not alpha[[0, -1], :].any() and not alpha[:, [0, -1]].any()
assert np.allclose(alpha, alpha[:, ::-1], atol=.05)

rgba = np.ones((size, size, 4), dtype=np.float32)
rgba[:, :, 3] = alpha
image = bpy.data.images.new('Airframe shadow', width=size, height=size, alpha=True)
image.pixels.foreach_set(rgba.ravel())
image.file_format = 'WEBP'
out = Path(__file__).resolve().parents[2] / 'src/hero/models/shadow.webp'
image.filepath_raw = str(out)
image.save()
print(out, out.stat().st_size, 'bytes')
