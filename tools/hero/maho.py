"""Build an original miniature of the Maho approach. Run blender -b -P tools/hero/maho.py.

The model uses metres. In Blender, +Y points inland and Z is altitude. The
glTF exporter maps those axes to -Z and +Y. The sea and lamps are animated
separately by the site. The view is a stylised composition, not a survey.
"""

from collections import defaultdict
from math import cos, sin, pi, radians
from pathlib import Path
from random import Random
import json
import struct

import bpy

rng = Random(97150)
u = rng.uniform
palette = {
    'porcelain': 'FFF8DE', 'cream': 'FFE5B9', 'gold': 'FFB62E', 'apricot': 'F89F6B',
    'cayenne': 'DF5327', 'clay': 'B6553A', 'sand': 'FFD695', 'dune': 'DAA16B',
    'fern': '63834B', 'banana': 'A8BA57', 'palm': '2D6046', 'forest': '1D433B',
    'dust': 'BDBA84', 'glass': '284042', 'wood': '7C4936', 'gravel': '75685A',
    'asphalt': '443C39', 'rubber': '302A28', 'foam': 'E0FFF1',
}
batches = defaultdict(list)
smooth = set()  # faces (by points) shaded smooth: the hills, so the site's toon ramp paints broad light and shade
group = ''  # 'crowd_' while building the spectators: the site animates them as their own mesh


def face(material, *points):
    batches[group + material].append(points)


def rect(material, x, y, z, w, d):
    a, b, c, e = x-w/2, x+w/2, y-d/2, y+d/2
    face(material, (a,c,z), (b,c,z), (b,e,z), (a,e,z))


def ring(x, y, z, w, d):
    return [(x+a*w/2, y+b*d/2, z) for a,b in ((-1,-1), (1,-1), (1,1), (-1,1))]


def join(material, bottom, top):
    for i in range(len(bottom)):
        face(material, bottom[i-1], bottom[i], top[i], top[i-1])


def block(material, x, y, z, w, d, h, taper=1):
    base = ring(x,y,z,w,d)
    top = ring(x,y,z+h,w*taper,d*taper)
    join(material, base, top)
    face(material, *top)


def circle(x, y, z, r, n=8):
    return [(x+r*cos(i*2*pi/n), y+r*sin(i*2*pi/n), z) for i in range(n)]


def coast(x):
    return 176 + .00031*x*x + 4*sin(.035*x)**2 + 1.8*sin(x*.064)


def shore():
    # Two broken curls of foam run past the darker wet sand at the tideline.
    prev = None
    for x in range(-1200,1201,3):
        y = coast(x)
        lip = y + u(-.55,.55)
        strip = [(x, lip-8+sin(x*.07), .05), (x, lip-7.4+sin(x*.07), .07),
                 (x, lip-2.1, .05), (x, lip-.5, .09), (x, lip, .12),
                 (x, lip+2.5, .24), (x, y+14, .42), (x,y+26,.48), (x,1120,.5)]
        if prev:
            for i, mat in enumerate(('foam', None, 'foam', 'porcelain', 'dune', 'sand', 'banana', 'fern')):
                if not mat or (i==0 and (sin(x*.11)<0 or abs(x)>210)):
                    continue
                if abs(x)>285 and i in (2,3,4,5,6):
                    continue
                face(mat, prev[i], strip[i], strip[i+1], prev[i+1])
            if abs(x)>285:
                face('palm', prev[2], strip[2], strip[7], prev[7])
        prev = strip


def hills():
    # The three skyline profiles are sampled along runway 10 from Mapzen's Skadi tiles.
    # Compress distance for the miniature and broaden the lower spurs toward the viewer.
    dem = json.loads(Path(__file__).with_name('maho-ridges.json').read_text())
    assert len(dem['bands']) == 3
    for layer, band in enumerate(dem['bands']):
        peaks = band['peak_m']
        assert len(peaks) == dem['last_offset_deg'] - dem['first_offset_deg'] + 1
        mat = ('palm', 'fern', 'dust')[layer]
        last = None
        for offset, scale in ((-215,0), (-145,.36), (-66,.77), (0,1), (105,.48), (215,0)):
            row = []
            for i, peak in enumerate(peaks):
                angle = radians(dem['first_offset_deg'] + i)
                # Smooth single-cell noise without moving the principal summits.
                z = (peaks[i-1]+2*peak+peaks[i+1])/4 if 0 < i < len(peaks)-1 else 0
                radius = 1050 + 385*layer + offset + 36*sin(i*.31 + layer)
                x = radius*sin(angle)
                y = 206 + radius*cos(angle)
                row.append((x, y, max(-2, z*scale*(.65+.10*layer) - 2)))
            if last:
                for i in range(1,len(row)):
                    a,b,c,d = last[i-1],last[i],row[i],row[i-1]
                    if max(a[2], b[2], c[2], d[2]) <= 0:
                        continue
                    for tri in ((a,b,d), (b,c,d)):
                        face(mat, *tri)
                        smooth.add(tri)
            last = row
    # Preserve the random stream for the runway marks, buildings and trees after replacing the old hills.
    for _ in range(3*7*81*3):
        rng.random()


def spectators():
    # Groups on the dry sand face the incoming jet. Raised arms point up or hold a camera.
    global group
    group = 'crowd_'
    for i, (x, inset, shirt) in enumerate((
        (-14,8,'cayenne'), (-12.6,9,'cream'), (-11.1,7,'gold'),
        (-5,10,'banana'), (-3.5,10,'porcelain'), (3,8,'apricot'),
        (4.6,7,'cream'), (9,11,'cayenne'), (11,10,'gold'), (12.5,9,'palm'))):
        y = coast(x)+inset
        skin = ('wood','clay','apricot')[i%3]
        for side in (-1,1):
            join('glass', ring(x+.19*side,y,.27,.15,.19), ring(x+.1*side,y,1.12,.19,.21))
            raised = side == 1 or i%3 == 0
            shoulder = ring(x+.23*side,y,1.7,.14,.16)
            hand = ring(x+side*(.39 if raised else .35),y-.21,2.18 if raised else 1.22,.12,.13)
            if raised:
                join(skin, shoulder, hand)
                face(skin, *hand)
            else:
                join(skin, hand, shoulder)
        block(shirt,x,y,1.08,.40,.29,.7,1.3)
        block(skin,x,y+.045,1.78,.31,.30,.33,.9)
        block('rubber' if i%2 else 'cream',x,y,2.055,.34,.4,.1)
        if i%3 == 0:
            block('glass',x,y-.21,2.12,.68,.11,.16)
    group = ''


def runway():
    rect('gravel',0,554,.57,60,716)
    block('asphalt',0,556,.55,48,700,.25)
    rect('porcelain',0,208,.89,46,1.5)
    for side in (-1,1):
        rect('porcelain',side*22.8,556,.89,.48,699)
        for i in range(6):
            rect('porcelain',side*(3+3.36*i),225,.89,1.7,26)
        for x in (3.2,4.6,6,7):
            for y in (302,374,437):
                rect('rubber',side*(x+u(-.22,.22)),y,.86,u(.32,.8),u(40,68))
        for y,n in ((288,3),(373,2),(437,1),(687,1),(753,2),(819,3)):
            for i in range(n):
                rect('porcelain',side*(8.6+i*2.35),y,.89,1.15,19)
        for y in (331,784):
            rect('porcelain',side*12.5,y,.89,6,32)
        for y in range(210,900,25):
            block('gold',side*25,y,.60,.9,.9,.44)
    # Threshold number 10 in block lettering, oriented toward the incoming camera.
    rect('porcelain',-4,254,.9,2.5,20)
    face('porcelain',(-8,258,.9),(-5.2,260,.9),(-5.2,264,.9),(-8,261,.9))
    for x in (2.25,8.25):
        rect('porcelain',x,254,.9,2.5,20)
    for y in (245.25,262.75):
        rect('porcelain',5.25,y,.9,3.5,2.5)
    for y in range(281,905,32):
        rect('porcelain',0,y,.89,.92,16)
    # The apron follows a parallel taxiway with three painted turnoffs.
    rect('gravel',-118,591,.58,126,390)
    rect('asphalt',-56,560,.62,18,612)
    rect('gold',-56,560,.72,.28,612)
    for y in (272,464,849):
        rect('asphalt',-38,y,.66,28,20)
        rect('gold',-40,y,.73,27.3,.36)
    for y in range(438,765,42):
        rect('gold',-109,y,.7,75,.31)
        rect('porcelain',-78,y,.7,.4,32)


def road():
    # Leave the threshold sightline open, with low mesh fence and a few signs.
    for x in range(-204,204,4):
        a, b = coast(x)+19, coast(x+4)+19
        for mat, lo, hi, z in [('gravel',-5,5,.5), ('asphalt',-4,4,.56),
                               ('porcelain',-3.5,-3.35,.61), ('porcelain',3.35,3.5,.61)]:
            face(mat, (x,a+lo,z), (x+4,b+lo,z), (x+4,b+hi,z), (x,a+hi,z))
        if x % 8==0:
            rect('gold',x+1,a,.68,2,.16)
        if abs(x)<74:
            block('glass',x,a+6,.5,.1,.13,2.6)
            for z in (.95,2.8):
                face('glass',(x,a+6,z),(x+4,b+6,z),(x+4,b+6,z+.085),(x,a+6,z+.085))
            for i in range(4):
                y = a+6 + (b-a)*i/4
                face('gravel',(x+i,y,1),(x+i+1,y+.25*(b-a),2.8),
                     (x+i+1.06,y+.25*(b-a),2.8),(x+i+.06,y,1))
            if x in (-28,-12,12,28):
                block('gold',x,a+5.9,1.55,1.2,.14,.88)
                block('rubber',x,a+5.8,1.9,.85,.08,.14)
    for x,side,paint in [(-52,1,'gold'),(-19,1,'porcelain'),(29,-1,'cayenne'),(62,-1,'cream')]:
        y = coast(x)+19+1.8*side
        block(paint,x,y,.92,4.7,1.86,.82)
        block('glass',x,y,1.74,3.6,1.76,.74,.77)
        rect(paint,x,y,2.49,2.78,1.36)
        for wheel in (-1.51,1.51):
            block('rubber',x+wheel,y,.56,.75,1.96,.73)
        for i in (0,1):
            block('porcelain',x+2.36*side,y+(-.65+1.3*i),1.27,.05,.35,.23)


def palm(x,y,height):
    lean = u(-2.1,2.1)
    middle = circle(x+lean*.3,y,.54*height,.18,5)
    join('wood',circle(x,y,.23,.29,5),middle)
    x += lean
    join('wood',middle,circle(x,y,height,.135,5))
    for k in range(9):
        angle = k*2.4
        r = height*u(.37,.56)
        dx,dy = r*cos(angle),r*sin(angle)
        mid = (x+.52*dx,y+.52*dy,height+r*u(.17,.47))
        tip = (x+dx,y+dy,height+r*u(-.45,.12))
        for side in (-1,1):
            leaf = (mid[0]-side*.14*dy,mid[1]+side*.14*dx,mid[2]-.44)
            mat = rng.choice(('palm','fern','banana'))
            face(mat,(x,y,height),mid,leaf)
            face(mat,leaf,mid,tip)


def parasol(x,y,shade):
    block('wood',x,y,.25,.1,.1,2.48)
    rim = circle(x,y,2.48,1.85,10)
    for i,p in enumerate(rim):
        mat = shade if i%2 else 'porcelain'
        q = rim[i-1]
        face(mat,q,p,(x,y,3.1))
        face(mat,p,q,((q[0]+p[0])/2,(q[1]+p[1])/2,2.19))
    for offset in (-1.18,1.18):
        block('cream',x+offset,y-1,.47,.72,1.81,.2)
        face(shade,(x+offset-.36,y-.88,.68),(x+offset+.36,y-.88,.68),
             (x+offset+.36,y-.12,1.18),(x+offset-.36,y-.12,1.18))


def bungalow(x,y,size):
    block(rng.choice(('cream','apricot','porcelain')),x,y,.32,size,size*.7,size*.48)
    rim = ring(x,y,.32+size*.48,size*1.16,size*.85)
    roof = rng.choice(('clay','cayenne','wood','cream'))
    left,right = (x-size*.26,y,size*.75),(x+size*.26,y,size*.75)
    face(roof,rim[0],rim[1],right,left)
    face(roof,rim[1],rim[2],right)
    face(roof,rim[2],rim[3],left,right)
    face(roof,rim[3],rim[0],left)
    block('glass',x,y-size*.35,1,size*.65,.2,size*.2)


def hotel(x,y,w,floors):
    # Deep, alternating balcony slabs leave an irregular skyline along the beach.
    h = 3.25*floors
    block('cream',x,y,.35,w,17,h)
    for level in range(floors):
        z = .62+level*3.25
        block('glass',x,y-8.54,z,w-.9,.22,2.44)
        block('porcelain',x,y-9.42,z,w+.34,2.34,.37)
        block('apricot',x,y-10.5,z+.42,w,.17,.63)
        block('glass',x,y,z+1.04,w+.11,14,.93)
    for i in range(0,int(w),6):
        block('cream',x-w/2+i+.36,y-9,.48,.48,1.38,h)
    block('porcelain',x,y,h+.35,w+1,22,.7)
    block('clay',x+w*.12,y,h+1.05,w*.58,11,2.7,.75)


def airport():
    # The main concourse has repeating barrel roofs and airside jet bridges.
    block('glass',-182,570,.5,52,233,14)
    for y in range(455,685,23):
        for i in range(6):
            a,b = i*pi/6,(i+1)*pi/6
            lo,hi = y+11.5-11.5*cos(a),y+11.5-11.5*cos(b)
            za,zb = 14.5+4*sin(a),14.5+4*sin(b)
            face('porcelain',(-211,lo,za),(-152,lo,za),(-152,hi,zb),(-211,hi,zb))
            face('cream',(-152,lo,za),(-152,hi,zb),(-152,y+11.5,14.32))
        block('cream',-156,y,1,2,1.3,13)
    for y in range(476,685,42):
        # Jet bridge: a slim tube with a window ribbon, a wheeled leg, the cab and its dark canopy.
        block('cream',-145,y,5.6,24,3.2,3)
        for side in (-1,1):
            block('glass',-145.5,y+1.62*side,6.7,22,.06,.8)
        block('porcelain',-145,y,8.6,24.4,3.4,.18)
        for side in (-1,1):
            block('rubber',-137,y+1.1*side,.5,.45,.45,5.2)
        block('rubber',-137,y,.5,1.2,3,.9)
        block('cream',-131,y,5.2,4.6,4.6,3.8)
        block('glass',-131,y-2.32,6.6,3.4,.06,1)
        block('rubber',-128.2,y,5.1,1.2,4,3.9,.92)
    x,y = -121,373
    block('porcelain',x,y,.42,8.8,8.8,31,.61)
    for mat,z,r1,r2,h in [('clay',31,4,6,2),('glass',33,6,7.2,5),('cream',38,7.8,7.8,1)]:
        join(mat,circle(x,y,z,r1),circle(x,y,z+h,r2))
        face(mat,*circle(x,y,z+h,r2))
    block('wood',x,y,39,.36,.36,7)
    for i in range(3):
        block('cayenne',x,y,40+2*i,.49,.49,1)


def build():
    shore()
    hills()
    runway()
    road()
    spectators()
    airport()
    for side in (-1,1):
        for i in range(13):
            x = side*(21+6*i+u(-1,1))
            parasol(x,coast(x)+u(6.1,9.4),rng.choice(('cayenne','gold','fern')))
        for i in range(21):
            x = side*(36+6.5*i+u(-2.7,2.7))
            palm(x,coast(x)+u(10.4,13.5),u(6,12))
        for i in range(17):
            x = side*u(50,238)
            palm(x,coast(x)+u(25,29),u(8,16))
        for i in range(10):
            x = side*(44+17*i)
            bungalow(x,coast(x)+u(33,37),u(7,12))
        for x,y,w,n in [(88,251,32,5),(130,270,44,9),(177,266,40,6),(213,292,26,5)]:
            hotel(side*x,y+u(-4,4),w,n+(2 if side==1 else -1))
        for row in range(5):
            for col in range(12):
                x = side*(259+col*23+u(-3,3))
                bungalow(x,coast(x)+35+row*21+u(-3,3),u(9,17))
    for i in range(15):
        bungalow(81+i*14,326+u(-8,8),u(8,12))


def export(path):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for name,faces in batches.items():
        vertices = {}
        polygons = [[vertices.setdefault(point,len(vertices)) for point in f] for f in faces]
        mesh = bpy.data.meshes.new(name)
        mesh.from_pydata(list(vertices), [], polygons)
        mesh.polygons.foreach_set('use_smooth', [f in smooth for f in faces])
        assert not mesh.validate(), name
        obj = bpy.data.objects.new(name,mesh)
        bpy.context.scene.collection.objects.link(obj)
        mat = bpy.data.materials.new(name)
        mat.diffuse_color = [((c/255+.055)/1.055)**2.4 for c in bytes.fromhex(palette[name.removeprefix('crowd_')])] + [1.]
        shader = mat.node_tree.nodes.get('Principled BSDF')
        shader.inputs['Base Color'].default_value = mat.diffuse_color
        shader.inputs['Roughness'].default_value = .89
        mesh.materials.append(mat)
    path.parent.mkdir(parents=True,exist_ok=True)
    bpy.ops.export_scene.gltf(filepath=str(path), export_format='GLB', export_yup=True,
                              export_texcoords=False, export_cameras=False, export_lights=False)
    with path.open('rb') as glb:
        magic,version,length,size,kind = struct.unpack('<4sIIII',glb.read(20))
        assert magic==b'glTF' and version==2 and path.stat().st_size==length
        doc = json.loads(glb.read(size))
    parts = [p for m in doc['meshes'] for p in m['primitives']]
    triangles = sum(doc['accessors'][part['indices']]['count']//3 for part in parts)
    print(f'{path} contains {triangles} triangles in {len(parts)} batches, {length:,} bytes.')
    assert triangles < 35000 and len(parts) < 30
    colors = {tuple(m['pbrMetallicRoughness']['baseColorFactor']) for m in doc['materials']}
    assert len(colors) == len({name.removeprefix('crowd_') for name in batches})


if __name__=='__main__':
    build()
    export(Path.home()/'sxm-round2'/'maho.glb')
