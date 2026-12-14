"""Build the original SXM jet. Run blender -b --factory-startup -t 1 -P tools/hero/airliner.py."""
from math import cos, sin, sqrt, tau
from pathlib import Path
import json
import struct

import bpy
from mathutils import Vector

bpy.ops.wm.read_factory_settings(use_empty=True)
out = Path.home() / "sxm-round2" / "plane.glb"
out.parent.mkdir(exist_ok=True)
materials = []


def paint(name, rgb, roughness=.43, metal=0):
    mat = bpy.data.materials.new(name)
    shader = mat.node_tree.nodes.get("Principled BSDF")
    value = [((c/255 + .055)/1.055)**2.4 for c in bytes.fromhex(rgb)]
    shader.inputs['Base Color'].default_value = (*value, 1)
    shader.inputs['Roughness'].default_value = roughness
    shader.inputs['Metallic'].default_value = metal
    materials.append(mat)
    return len(materials)-1


shell = paint('Porcelain', 'FFF1D9')
apricot = paint('Apricot', 'FFB65D')
orange = paint('Cinder', 'E75321')
ink = paint('Espresso', '301D1D')
glass = paint('Tint', '211D24', .18, .28)
steel = paint('Machined', 'B4ADA4', .32, .35)
slate = paint('Turbine', '595051', .4, .18)
rubber = paint('Tyre', '191515', .8)

# Positions below use the final glTF axes in metres, x starboard, y up and z aft.
points, faces, finish = [], [], []


def vertex(p):
    x, y, z = p
    points.append((x, -z, y))
    return len(points)-1


def face(indices, mat, smooth=False, reverse=False):
    faces.append(indices[::-1] if reverse else indices)
    finish.append((mat, smooth))


def panel(coords, mat, reverse=False):
    face([vertex(p) for p in coords], mat, reverse=reverse)


def loft(sections, material, smooth=True, reverse=False, caps=False):
    """Bridge corresponding vertices of successive closed rings."""
    rings = [[vertex(p) for p in row] for row in sections]
    for j, (a, b) in enumerate(zip(rings, rings[1:])):
        for i in range(len(a)):
            k = (i+1) % len(a)
            color = material(j, i) if callable(material) else material
            face([a[i], a[k], b[k], b[i]], color, smooth, reverse)
    if caps:
        face(rings[0], material, reverse=not reverse)
        face(rings[-1], material, reverse=reverse)


def tube(x, y, profile, colors, n=28):
    # A radial section can turn back inside the intake to give the lip real depth.
    sections = [[(x + r*cos(tau*i/n), y + r*sin(tau*i/n), z) for i in range(n)]
                for z, r in profile]
    loft(sections, lambda j, i: colors[j])


def rod(a, b, radius, mat, n=10):
    along = (Vector(b)-Vector(a)).normalized()
    u = along.orthogonal().normalized()*radius
    v = along.cross(u)
    loft([[Vector(c) + u*cos(tau*i/n) + v*sin(tau*i/n) for i in range(n)]
          for c in (a, b)], mat, caps=True)


def emit(name):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(points, [], faces)
    assert not mesh.validate(), name
    for mat in materials:
        mesh.materials.append(mat)
    for poly, (color, smooth) in zip(mesh.polygons, finish):
        poly.material_index = color
        poly.use_smooth = smooth
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    points.clear()
    faces.clear()
    finish.clear()


# The radome sits lower than the cabin centreline and the aft pressure hull rises.
body = [(-20, .035, -.54), (-19.93, .34, -.54), (-19.70, .71, -.50),
        (-19.15, 1.07, -.40), (-18.5, 1.34, -.30), (-17.8, 1.54, -.16),
        (-17, 1.76, -.055), (-16, 1.90, 0), (-14.7, 1.96, 0), (-13, 1.98, 0),
        (-6, 1.98, 0), (0, 1.98, 0), (4, 1.98, 0), (7, 1.98, 0),
        (9.5, 1.98, 0), (11, 1.97, .01), (12.5, 1.89, .08),
        (14, 1.70, .22), (15.5, 1.38, .45), (17, 1.05, .69),
        (18.5, .65, .94), (19.7, .32, 1.13), (20, .21, 1.17)]


def section(z):
    for (a, r, h), (b, s, k) in zip(body, body[1:]):
        if a <= z <= b:
            t = (z-a)/(b-a)
            return r+(s-r)*t, h+(k-h)*t
    raise ValueError(z)


def trim(j, i):
    # A warm double stripe under the windows sweeps up towards the fin.
    k = (i+0.5) % 40
    u = 10-abs(k-10) if k < 30 else k-40
    if j >= 21:
        return slate
    if j >= 19:
        return orange
    return shell if u > -1 else apricot if u > -2 else orange if u > -4 else ink


def hull_ring(z, r, h):
    rise = min(1, max(0, (z-7)/12))**2
    return [(r*cos(a + .90*rise*cos(a)), h+r*sin(a + .90*rise*cos(a)), z)
            for a in (i*tau/40 for i in range(40))]


loft([hull_ring(*row) for row in body], trim)
rod((0, -.54, -19.999), (0, -.54, -20), .035, shell)
rod((0, 1.17, 19.99), (0, 1.17, 20), .20, ink, 18)

# Wing airfoils are tapered, cambered and swept. The outboard stations turn into fins.
wing = [(1.2, -.91, -4.8, 9.1, .51), (4.7, -.78, -3.3, 6.2, .39),
        (6.1, -.71, -2.72, 5.25, .31), (11.7, -.18, .11, 3.45, .205),
        (15.8, .28, 2.15, 2.04, .12), (17.1, .47, 2.97, 1.44, .085),
        (17.48, .79, 3.31, 1.18, .064), (17.68, 1.38, 3.68, .93, .047),
        (18, 2.63, 4.52, .43, .029)]
stabilizer = [(0, .84, 12.77, 4.73, .25), (5.72, 1.75, 16.3, 2.32, .13),
              (7, 2, 17.35, 1.45, .067)]
foil = [(0, 0), (.025, .48), (.095, .84), (.28, 1), (.58, .78),
        (.72, .55), (.735, .53), (.99, .06), (1, -.025),
        (.735, -.24), (.72, -.245), (.28, -.52), (.06, -.44), (.008, -.21)]


def aerofoil(stations, side, fin=False):
    rings = []
    for x, y, front, width, depth in stations:
        rings.append([((x+depth*v if fin else side*x), (y if fin else y+depth*v), front+width*u)
                      for u, v in foil])

    def color(j, i):
        if fin:
            return ink if i in (5, 9) else apricot if j == 3 else orange
        if j >= 5:
            return orange if j >= 6 else apricot
        if i in (5, 9):
            return slate
        return steel if i in (0, 1, 6, 8, 13) else shell

    reverse = fin or side < 0
    loft(rings, color, smooth=False, reverse=reverse)
    panel(rings[-1], orange if fin or stations == wing else steel, reverse)


aerofoil([(0, 1.24, 8.85, 9.19, .30), (0, 2.0, 11, 7.16, .29),
          (0, 2.7, 12.15, 6.11, .26), (0, 6.87, 15.37, 3.55, .12),
          (0, 7.13, 15.57, 3.4, .105), (0, 7.71, 16.06, 3.08, .072)], 1, True)


def sidewall(s, z, y, offset):
    r, h = section(z)
    return (s*(sqrt(r*r-(y-h)**2)+offset), y, z)


def inset(s, z, y, w, h, corner, mat, offset):
    contour = [(-w+corner, -h), (-w, -h+corner), (-w, h-corner), (-w+corner, h),
               (w-corner, h), (w, h-corner), (w, -h+corner), (w-corner, -h)]
    # Split long doors into strips so the edges follow the fuselage curve.
    if h > .5:
        for a, b in zip([-h, -h+corner, -.4, 0, .4, h-corner], [-h+corner, -.4, 0, .4, h-corner, h]):
            wa = w-corner if a == -h else w
            wb = w-corner if b == h else w
            panel([sidewall(s, z+u, y+v, offset) for u, v in
                   [(-wa, a), (-wb, b), (wb, b), (wa, a)]], mat, s < 0)
    else:
        panel([sidewall(s, z+u, y+v, offset) for u, v in contour], mat, s < 0)


def glass_point(side, angle, high):
    # The central mullion follows the sloping nose. Corner panes wrap down the sides.
    t = (angle / 1.43)**2
    z = -19.36 + 2.76*t + high*(.82-.42*t)
    r, h = section(z)
    phi = angle*(.79-.23*high)
    return (side*(r+.026)*sin(phi), h+(r+.026)*cos(phi), z)


for s in (-1, 1):
    for start, end in [(.014, .59), (.63, .96), (1, 1.24), (1.28, 1.43)]:
        for i in range(5):
            a = start+(end-start)*i/5
            b = start+(end-start)*(i+1)/5
            for j in range(3):
                panel([glass_point(s, u, v/3) for u, v in
                       [(a, j), (a, j+1), (b, j+1), (b, j)]], glass, s < 0)
    for i in range(39):
        z = -13.26+i*.637
        if min(abs(z-a) for a in (-1.35, .05)) < .50:
            continue
        inset(s, z, .43, .158, .226, .081, steel, .019)
        inset(s, z, .43, .125, .193, .069, glass, .031)
    for z in (-14.4, -1.35, .05, 12.1):
        inset(s, z, .14, .48, .98, .11, slate, .013)
        inset(s, z, .14, .448, .946, .10, shell, .029)
        inset(s, z, .53, .114, .15, .058, glass, .057)
        inset(s, z, .07, .13, .034, .02, ink, .056)

    aerofoil(wing, s)
    aerofoil(stabilizer, s)
    # Flap-track fairings on the underside.
    for x, y, z in [(4.7, -.96, 2.85), (8.95, -.62, 3.08), (12.7, -.2, 3.58)]:
        tube(x*s, y, [(z-2, .095), (z-.48, .18), (z, .158), (z+.82, .02)],
             [steel, shell, orange], 10)

    # Nacelle with a rolled metal intake, dark bypass duct and concentric nozzle.
    x, y = s*6.05, -2.14
    tube(x, y, [(-4.65, 1.02), (-5.52, 1.04), (-5.71, 1.10), (-5.74, 1.18),
                (-5.67, 1.26), (-5.36, 1.30), (-5.29, 1.31), (-5.04, 1.32),
                (-3.67, 1.31), (-2.58, 1.21), (-2.42, 1.17), (-2.4, 1.115),
                (-2.62, 1.075), (-3.37, 1.03)],
         [ink, slate, steel, steel, steel, apricot, orange, orange, orange, steel, steel, slate, ink], 36)
    tube(x, y, [(-3.41, .84), (-2.34, .79), (-1.18, .54), (-1.14, .49), (-1.92, .45)],
         [slate, steel, slate, ink])
    tube(x, y, [(-1.96, .35), (-1.08, .30), (-.59, .028)], [ink, slate])
    rod((x, y, -4.61), (x, y, -4.69), 1.08, rubber, 32)
    for i in range(20):
        def blade(r, a, z):
            t = (i+a)*tau/20
            return (x+r*cos(t), y+r*sin(t), z)
        panel([blade(.17, 0, -4.77), blade(.97, -.6, -4.72), blade(1, -.05, -4.88),
               blade(.55, .61, -4.85), blade(.17, .84, -4.77)], slate, True)
    tube(x, y, [(-5.21, .035), (-5.04, .195), (-4.76, .23)], [steel, slate], 20)
    # The pylon rises from the nacelle and extends behind its trailing edge.
    loft([[(x+a, h, z) for a, h in [(-w, bottom), (w, bottom), (w, top), (-w, top)]]
          for z, w, bottom, top in [(-4.75, .05, -1.28, -.78), (-3.25, .19, -1.45, -.56),
                                    (-1.17, .2, -1.45, -.51), (.71, .053, -.87, -.57)]],
         steel, smooth=False, caps=True)

emit("Airframe")


def bogie(x, y, z, r, track):
    for sign in (-1, 1):
        cx = x+track*sign
        # Paired tyres with recessed metal hubs.
        rings = [(cx+d*r, size*r) for d, size in
                 [(-.32, .47), (-.32, .83), (-.24, .96), (-.1, 1),
                  (.1, 1), (.24, .96), (.32, .83), (.32, .47)]]
        loft([[(u, y+rad*cos(tau*i/20), z+rad*sin(tau*i/20)) for i in range(20)]
              for u, rad in rings], rubber)
        rod((cx-r*.30, y, z), (cx+r*.30, y, z), r*.50, steel, 20)
        rod((cx-r*.34, y, z), (cx+r*.34, y, z), r*.245, slate, 14)
    rod((x-track, y, z), (x+track, y, z), .085, slate)


for side in (-1, 1):
    x = side*3.48
    rod((x, -.97, 1.64), (x, -3.94, 1.97), .126, steel)
    rod((x, -2.31, 1.78), (x, -3.88, 1.97), .15, slate)
    rod((side*1.49, -1.12, 1.63), (x, -2.89, 1.86), .077, steel)
    rod((x, -1.04, -.47), (x, -2.55, 1.81), .070, steel)
    bogie(x, -3.94, 1.97, .56, .279)
rod((0, -1.78, -14.09), (0, -4.12, -14.23), .112, steel)
rod((0, -1.63, -12.7), (0, -3.5, -14.18), .062, slate)
bogie(0, -4.12, -14.23, .38, .165)
emit("Gear")

bpy.ops.export_scene.gltf(filepath=str(out), export_format='GLB', export_yup=True,
                          export_animations=False, export_texcoords=False, export_cameras=False)
chunk = out.read_bytes()
length, = struct.unpack_from('<I', chunk, 12)
doc = json.loads(chunk[20:20+length])
primitives = [p for m in doc['meshes'] for p in m['primitives']]
triangles = sum(doc['accessors'][p['indices']]['count']//3 for p in primitives)
bounds = [doc['accessors'][p['attributes']['POSITION']] for p in primitives]
low = [min(a['min'][i] for a in bounds) for i in range(3)]
high = [max(a['max'][i] for a in bounds) for i in range(3)]
assert {n['name'] for n in doc['nodes']} == {'Airframe', 'Gear'}
assert triangles < 25000 and len(doc['materials']) < 12
assert all(abs(a-b) < .02 for a, b in zip(low+high, [-18, -4.5, -20, 18, 7.71, 20]))
print(out, len(chunk), 'bytes,', triangles, 'triangles,', len(primitives), 'primitives,',
      len(doc['materials']), 'materials, bounds', low, high)
