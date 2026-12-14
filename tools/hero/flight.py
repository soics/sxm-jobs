"""Author the approach over the packed island. Run blender -b -P tools/hero/flight.py.

The scene uses metres, Blender +Y down the runway. Bake the three editable
Bezier splines together so the web camera cannot drift ahead of the plane.
"""
from pathlib import Path
import json
import bpy
from mathutils import Vector
from mathutils.geometry import interpolate_bezier

root = Path(__file__).resolve().parents[2]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(root/'src/hero/models/maho.glb'))

# Frame, altitude, runway station, camera offset, aim offset. During rollout the
# camera rises and swings out across the runway to look back over the jet at the
# lit terminal (a long lens, set in src/hero/scene.js BEATS), then crosses the
# apron and pushes in square to the arrivals board
# (src/hero/board.js BOARD: x -151, 580 m down the field, 10.5 m up).
keys = [
    (0, 520, -2700, (92,22,-2), (0,4,0)),
    (12, 492, -2350, (68,-78,15), (0,0,0)),
    (24, 354, -1980, (29,-82,25), (0,0,0)),
    (29, 240, -1780, (8,-78,15), (0,10,-2)),
    (35, 152, -1530, (-9,-65,6), (0,12,-4)),
    (42, 96, -1145, (11,-46,-8), (0,0,0)),
    (49, 67, -820, (27,5,-12), (0,2,0)),
    (55, 53, -576, (40,-35,-3), (0,1,0)),
    (60, 40, -330, (28,-60,4), (0,0,0)),
    (66, 24, -42, (18,-39,7), (0,0,0)),
    (71, 13, 172, (32,-54,14), (0,0,0)),
    (74, 9, 235, (45,-76,13), (0,0,0)),
    (80, 5.55, 345, (29,-68,2), (0,0,0)),
    (86, 5.3, 446, (8,-78,1), (0,2,1)),
    (89, 5.3, 490, (0,-74,3), (-3,0,1)),
    (92, 5.3, 537, (14,-62,12), (-20,20,2)),
    (94, 5.3, 566, (125,-24,26), (-151,-10,4)),
    (98, 5.3, 615, (-112,-36,6.7), (-151,-35,5.2)),
    (100, 5.3, 636, (-134,-56,6.2), (-151,-56,5.2)),
]
stations = [k[0] for k in keys]
jet = [Vector((0,y,z)) for _,z,y,_,_ in keys]
camera = [point+Vector(k[3]) for point,k in zip(jet,keys)]
aim = [point+Vector(k[4]) for point,k in zip(jet,keys)]

def path(name, points):
    curve=bpy.data.curves.new(name,'CURVE')
    curve.dimensions='3D'
    spline=curve.splines.new('BEZIER')
    spline.bezier_points.add(len(points)-1)
    for i,(p,co) in enumerate(zip(spline.bezier_points,points)):
        a,b=max(i-1,0),min(i+1,len(points)-1)
        slope=(points[b]-points[a])/(stations[b]-stations[a])
        # Flatten local extrema. In particular, keep the wheels above the tarmac.
        for j in range(3):
            if a<i<b and (co[j]-points[a][j])*(points[b][j]-co[j])<=0:
                slope[j]=0
            elif a<i<b:
                cap=2*min(abs(co[j]-points[a][j])/(stations[i]-stations[a]),abs(points[b][j]-co[j])/(stations[b]-stations[i]))
                slope[j]=max(-cap,min(cap,slope[j]))
        p.co=co
        p.handle_left_type=p.handle_right_type='FREE'
        p.handle_left=co-slope*((stations[i]-stations[a])/3)
        p.handle_right=co+slope*((stations[b]-stations[i])/3)
    bpy.context.collection.objects.link(bpy.data.objects.new(name,curve))
    result=[]
    for i,(a,b) in enumerate(zip(spline.bezier_points,spline.bezier_points[1:])):
        steps=2*(stations[i+1]-stations[i])
        result.extend(interpolate_bezier(a.co,a.handle_right,b.handle_left,b.co,steps+1)[:-1])
    result.append(points[-1])
    return [[round(p.x,3),round(p.z,3),round(-p.y,3)] for p in result]

tracks=[path('Approach',jet),path('Camera',camera),path('Aim',aim)]
rows=[a+b+c for a,b,c in zip(*tracks)]
assert len(rows)==201 and min(r[1] for r in rows)>=5.3, (len(rows),min(r[1] for r in rows))
assert all(a[2]>b[2] for a,b in zip(rows,rows[1:]))
assert all((Vector(r[3:6])-Vector(r[6:])).length>5 for r in rows)
(root/'src/hero/flight.json').write_text('[\n'+',\n'.join(json.dumps(r,separators=(',',':')) for r in rows)+'\n]\n')
print('Baked',len(rows),'synchronized samples.')
