# blender -b -P build_gym.py -- <a|b|c> <size> <samples> : models the hall, unwraps it into one picture, and bakes the light into it.
import sys; sys.path[:0] = ['/tmp/claude-0/s/264281742879/scratchpad/work']
import bpy, bmesh, math, random, numpy as np, json, struct, time
from mathutils import Vector, Matrix
STY, SIZE, SPP = sys.argv[sys.argv.index('--') + 1], int(sys.argv[-2]), int(sys.argv[-1]); OUT = '/tmp/claude-0/s/264281742879/scratchpad/work/out/'; random.seed(5); R = random.uniform
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
hx = lambda h: tuple(((int(h[i:i + 2], 16) / 255 + .055) / 1.055) ** 2.4 for i in (1, 3, 5))
PAL = dict(navy='#2c4a7c', navy2='#263f6b', coral='#f58d6c', coral2='#e77a5a', cream='#ffe9c9', cream2='#f3d9b4', sky='#a9dcf0', sky2='#8ccbe4', brick='#c98a72', concrete='#b9b4ae', steel='#55607a', dark='#2a2d45', white='#f4efe6', wood='#d9ab74', plaster='#efe3d0', rope='#e9e2d2', green='#5f8a63', holdN='#30508a', holdC='#fff1da', holdS='#7fbfdb', holdK='#d8684a')
MATS = {}; SURF = dict(brick='brick', wood='wood', concrete='blotch', plaster='blotch', navy='scuff', navy2='scuff', coral='ply', coral2='ply', cream='ply', cream2='ply', sky='ply', sky2='ply')
def mat(k):
    if k in MATS: return MATS[k]
    m = bpy.data.materials.new(k); m.use_nodes = True; nt = m.node_tree; n = nt.nodes; L = nt.links; b = n['Principled BSDF']; b.inputs['Roughness'].default_value = .75; b.inputs['Specular IOR Level'].default_value = .2; c = hx(PAL.get(k, '#ffffff')); b.inputs['Base Color'].default_value = (*c, 1); MATS[k] = m
    if k == 'window': b.inputs['Emission Color'].default_value = (*{'a': (1, 1, 1), 'b': (1, .74, .42), 'c': (.86, .94, 1)}[STY], 1); b.inputs['Emission Strength'].default_value = {'a': 1, 'b': 5, 'c': 4}[STY]; lp = n.new('ShaderNodeLightPath'); tr = n.new('ShaderNodeBsdfTransparent'); mx = n.new('ShaderNodeMixShader'); L.new(lp.outputs['Is Shadow Ray'], mx.inputs[0]); L.new(b.outputs[0], mx.inputs[1]); L.new(tr.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], n['Material Output'].inputs[0]); return m
    if k == 'lamp': b.inputs['Emission Color'].default_value = (1, .86, .62, 1); b.inputs['Emission Strength'].default_value = {'a': 0, 'b': 9, 'c': 14}[STY]; return m
    s = SURF.get(k)
    if s and STY != 'a':
        tc = n.new('ShaderNodeTexCoord'); mp = n.new('ShaderNodeMapping'); L.new(tc.outputs['Object'], mp.inputs[0]); ns = n.new('ShaderNodeTexNoise'); ns.inputs['Detail'].default_value = 8; mp.inputs['Scale'].default_value = {'ply': (.9, .9, 7), 'wood': (1, 7, 7), 'scuff': (.5, .5, .5), 'blotch': (.6, .6, .6), 'brick': (1, 1, 1)}[s]; ns.inputs['Scale'].default_value = {'scuff': 1.6}.get(s, 2.2); L.new(mp.outputs[0], ns.inputs[0]); cr = n.new('ShaderNodeValToRGB'); e = cr.color_ramp.elements; k1, k2 = {'ply': (.8, 1.1), 'wood': (.55, 1.15), 'scuff': (.88, 1.32), 'blotch': (.7, 1.08), 'brick': (.8, 1.1)}[s]; e[0].position, e[1].position = (.35, .68) if s != 'scuff' else (.45, .8); e[0].color = (*[x * k1 for x in c], 1); e[1].color = (*[min(1, x * k2 + (.012 if s == 'scuff' else 0)) for x in c], 1); L.new(ns.outputs['Fac'], cr.inputs[0]); last = cr.outputs[0]
        if s == 'brick': br = n.new('ShaderNodeTexBrick'); br.inputs['Scale'].default_value = 1; br.inputs['Brick Width'].default_value = .62; br.inputs['Row Height'].default_value = .2; br.inputs['Mortar Size'].default_value = .014; mp2 = n.new('ShaderNodeMapping'); mp2.inputs['Rotation'].default_value = (math.pi / 2, 0, 0); L.new(tc.outputs['Object'], mp2.inputs[0]); L.new(mp2.outputs[0], br.inputs['Vector']); br.inputs['Color1'].default_value = (*[x * .82 for x in c], 1); br.inputs['Color2'].default_value = (*[min(1, x * 1.15) for x in c], 1); br.inputs['Mortar'].default_value = (.5, .42, .36, 1); mx = n.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = .5; L.new(br.outputs[0], mx.inputs[6]); L.new(last, mx.inputs[7]); last = mx.outputs[2]
        L.new(last, b.inputs['Base Color'])
    return m
OBJ = [] # (object, how much detail it needs)
def mesh(name, V, F, m, d=1): # three.js axes in, blender axes stored
    me = bpy.data.meshes.new(name); me.from_pydata([(x, -z, y) for x, y, z in V], [], F); me.materials.append(mat(m)); o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); OBJ.append((o, d, m)); return o
def box(x0, x1, y0, y1, z0, z1, m, d=1): V = [(x, y, z) for z in (z0, z1) for y in (y0, y1) for x in (x0, x1)]; return mesh('b', V, [(0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4), (2, 6, 7, 3), (0, 4, 6, 2), (1, 3, 7, 5)], m, d)
def quad(P, m, d=1): return mesh('q', P, [tuple(range(len(P)))], m, d)
def blob(c, n, r, m, d=.8, k=0): # a hold: half a squashed ball sitting on a wall
    n = Vector(n).normalized(); a = n.cross(Vector((0, 1, 0))).normalized(); b = a.cross(n); t = R(0, 6.28); u, v = R(.8, 1.7), R(.55, 1); V = [tuple(Vector(c) + n * r * .62)]; F = []; S = 7
    for i, (q, h) in enumerate([(.62, .5), (1, .0)]):
        for j in range(S): w = j / S * 6.283 + i * .4; x, y = math.cos(w) * q * u, math.sin(w) * q * v; V.append(tuple(Vector(c) + (a * (x * math.cos(t) - y * math.sin(t)) + b * (x * math.sin(t) + y * math.cos(t))) * r + n * r * h))
    for j in range(S): e = (j + 1) % S; F += [(0, 1 + j, 1 + e), (1 + j, 1 + S + j, 1 + S + e, 1 + e)]
    F = [f if (Vector(V[f[1]]) - Vector(V[f[0]])).cross(Vector(V[f[2]]) - Vector(V[f[0]])).dot(sum((Vector(V[i]) for i in f), Vector()) / len(f) - Vector(c) + n * r * .2) > 0 else f[::-1] for f in F]; o = mesh('h', V, F, m, d); o.data.polygons.foreach_set('use_smooth', [True] * len(F)); return o
def facets(bot, top, m, tones, d=1, holds=0, hm=('holdC',)): # a climbing wall: flat panels between a line on the floor and a line at the top
    for i in range(len(bot) - 1):
        A, B, C, D = bot[i], bot[i + 1], top[i + 1], top[i]; rows = 4
        for r in range(rows): f = lambda P, Q, t: tuple(P[k] + (Q[k] - P[k]) * t for k in range(3)); quad([f(A, D, r / rows), f(B, C, r / rows), f(B, C, (r + 1) / rows), f(A, D, (r + 1) / rows)], tones[i % len(tones)], d)
        n = (Vector(B) - Vector(A)).cross(Vector(D) - Vector(A)).normalized(); n = n if n.z > 0 or abs(n.z) < .2 else -n; w = (Vector(B) - Vector(A)).length
        for _ in range(int(holds * w)): u, v = R(.06, .94), R(.03, .97); p = [(A[k] * (1 - u) + B[k] * u) * (1 - v) + (D[k] * (1 - u) + C[k] * u) * v for k in range(3)]; blob(p, n, R(.1, .24), random.choice(hm))
def tube(a, b, r, m, d=.7, s=5):
    a, b = Vector(a), Vector(b); t = (b - a).normalized(); u = t.cross(Vector((0, 1, .01))).normalized() if abs(t.y) < .9 else t.cross(Vector((1, 0, 0))).normalized(); v = t.cross(u); V = [tuple(p + (u * math.cos(j / s * 6.283) + v * math.sin(j / s * 6.283)) * r) for p in (a, b) for j in range(s)]; o = mesh('t', V, [(j, (j + 1) % s, s + (j + 1) % s, s + j) for j in range(s)], m, d); o.data.polygons.foreach_set('use_smooth', [True] * s)
# ---------- the hall. The climber's own wall is at z 0, x -2.3 to 1.32, and the camera is at about (0, 4, 8)
for i in range(9): # mats, a few shades of navy, with a gap between
    for j in range(7): x0, z0 = -17 + i * 4, -15 + j * 3; 
    for j in range(8): x0, z0 = -17 + i * 4, -15.5 + j * 3; box(x0 + .015, x0 + 3.985, -.3, 0, z0 + .015, z0 + 2.985, random.choice(['navy', 'navy', 'navy2']), .8)
box(-20, 22, -.5, -.3, -21, 10, 'concrete', .05)
BZ = -20.0; bays = [-14, -8.4, -2.8, 2.8, 8.4, 14] # the far wall: brick below, tall windows above
quad([(-20, -.3, BZ), (22, -.3, BZ), (22, 5.4, BZ), (-20, 5.4, BZ)], 'brick'); quad([(-20, 14, BZ), (22, 14, BZ), (22, 17, BZ), (-20, 17, BZ)], 'plaster', .6)
xs = [-20] + sum([[b - 2.1, b + 2.1] for b in bays], []) + [22]
for i in range(0, len(xs), 2): box(xs[i], xs[i + 1], 5.4, 14, BZ - .3, BZ + .15, 'brick', .8)
box(-20, 22, 5.25, 5.45, BZ - .1, BZ + .4, 'cream2', .7)
for b in bays:
    quad([(b - 2.1, 5.4, BZ - .2), (b + 2.1, 5.4, BZ - .2), (b + 2.1, 14, BZ - .2), (b - 2.1, 14, BZ - .2)], 'window', .35)
    for k in range(1, 4): box(b - 2.1 + k * 1.05 - .035, b - 2.1 + k * 1.05 + .035, 5.4, 14, BZ - .16, BZ - .06, 'dark', .5)
    for k in range(1, 7): box(b - 2.1, b + 2.1, 5.4 + k * 1.23 - .03, 5.4 + k * 1.23 + .03, BZ - .17, BZ - .07, 'dark', .5)
quad([(-19, -.3, 10), (-19, -.3, BZ), (-19, 17, BZ), (-19, 17, 10)], 'plaster', .22); quad([(20, -.3, BZ), (20, -.3, 10), (20, 17, 10), (20, 17, BZ)], 'plaster', .22); quad([(-20, 17, BZ), (22, 17, BZ), (22, 17, 10), (-20, 17, 10)], 'dark', .12)
for k in range(5): # roof trusses
    z = -18 + k * 4.4; box(-19, 20, 15.9, 16.15, z - .12, z + .12, 'steel', .5); box(-19, 20, 14.5, 14.7, z - .1, z + .1, 'steel', .6)
    for i in range(13): x = -18 + i * 3; tube((x, 14.6, z), (x + 1.5, 16, z), .06, 'steel', .5, 4); tube((x + 1.5, 16, z), (x + 3, 14.6, z), .06, 'steel', .5, 4)
for x, z in [(-7, -6), (-7, -12), (-1, -14), (4.6, -5.5), (4.6, -11.5), (10, -6), (-12, -9)]: # lamps
    y = 11.6; tube((x, y + .3, z), (x, 14.6, z), .02, 'dark', .4, 4); V = [(x + math.cos(a / 10 * 6.283) * r, y + h, z + math.sin(a / 10 * 6.283) * r) for r, h in ((.14, .38), (.62, 0)) for a in range(10)]; mesh('l', V, [(a, (a + 1) % 10, 10 + (a + 1) % 10, 10 + a) for a in range(10)], 'steel', .8); mesh('l', [(x + math.cos(a / 10 * 6.283) * .5, y + .03, z + math.sin(a / 10 * 6.283) * .5) for a in range(10)], [tuple(range(10))], 'lamp', .4)
# left: a big coral prow, folded like paper
facets([(-18, 0, -8), (-13.4, 0, -11.5), (-10.4, 0, -9.2), (-7.2, 0, -12.6), (-5.4, 0, -11.2)], [(-18, 13, -6.6), (-12.8, 13.4, -9), (-9.6, 13, -6.2), (-6.2, 13.2, -11), (-4.6, 12.6, -11.4)], 'coral', ['coral2', 'coral', 'coral2', 'cream'], 1, 7, ('holdC', 'holdN', 'holdK', 'holdS'))
facets([(-5.4, 0, -11.2), (-5.2, 0, -14)], [(-4.6, 12.6, -11.4), (-4.4, 12.6, -14)], 'cream', ['cream2'], .8)
# right: a tall cream and sky lead wall that leans out, with ropes
facets([(7.6, 0, -13.6), (9.6, 0, -11.4), (13, 0, -11.8), (19, 0, -8.6)], [(7.0, 13.4, -11.4), (9.4, 14, -7.8), (13, 14, -7.6), (19, 13.4, -5)], 'cream', ['sky2', 'cream', 'sky'], 1, 7, ('holdN', 'holdK', 'holdS', 'holdN'))
facets([(7.4, 0, -16), (7.6, 0, -13.6)], [(6.8, 13.4, -15), (7.0, 13.4, -11.4)], 'cream', ['cream2'], .8)
for x, z0, z1 in [(10.5, -8.2, -9.6), (12.2, -7.9, -9.4)]: tube((x, 13.6, z0), (x + .1, .2, z1), .022, 'rope', .5, 4); tube((x + .16, 13.6, z0), (x + .7, 1.4, z1 + 1.4), .022, 'rope', .5, 4)
# middle: a low cream boulder with a sky top, in front of the brick
facets([(-3.6, 0, -15.4), (-1.6, 0, -13.2), (1.8, 0, -13.6), (2.6, 0, -16)], [(-3.0, 4.2, -14.8), (-1.2, 4.6, -12.2), (1.5, 4.4, -12.4), (2.2, 4, -15.6)], 'cream', ['sky2', 'cream', 'cream2'], 1, 5, ('holdK', 'holdN', 'holdS')); quad([(-3.0, 4.2, -14.8), (-1.2, 4.6, -12.2), (1.5, 4.4, -12.4), (2.2, 4, -15.6)], 'coral', .7)
# a balcony on the right, two floors, where people lean and watch
for y, x0 in [(4.6, 2.9), (9.6, 2.9)]:
    box(x0, 7.2, y - .28, y, -11.4, -7.4, 'wood', .9); box(x0 - .06, 7.2, y - .42, y + .02, -7.46, -7.3, 'white', 1.1); box(x0 - .06, x0 + .1, y - .42, y + .02, -11.4, -7.4, 'white', .9); tube((x0, y + 1.8, -7.42), (7.2, y + 1.8, -7.42), .055, 'dark', 1.1, 6); tube((x0, y + 1.8, -7.42), (x0, y + 1.8, -11.4), .055, 'dark', .8, 6)
    for k in range(5): x = x0 + k * 1.05; box(x - .035, x + .035, y, y + 1.8, -7.46, -7.38, 'dark', 1)
    for k in range(4): tube((x0, y + .28 + k * .37, -7.42), (7.2, y + .28 + k * .37, -7.42), .012, 'steel', .6, 3); tube((x0, y + .28 + k * .37, -7.42), (x0, y + .28 + k * .37, -11.4), .012, 'steel', .5, 3)
for x in (3.1, 7): box(x - .13, x + .13, 0, 14.5, -11.3, -11.04, 'steel', .8); box(x - .11, x + .11, 0, 9.4, -7.75, -7.53, 'steel', .9)
quad([(2.9, 4.6, -11.4), (7.2, 4.6, -11.4), (7.2, 9.3, -11.4), (2.9, 9.3, -11.4)], 'plaster', .8); quad([(2.9, 9.6, -11.4), (7.2, 9.6, -11.4), (7.2, 14.4, -11.4), (2.9, 14.4, -11.4)], 'plaster', .8)
box(3.6, 6.6, 4.6, 5.4, -11.2, -10.3, 'wood', .8); box(4.2, 6.4, 7.2, 7.28, -11.35, -11.0, 'wood', .8); [box(4.3 + k * .5, 4.5 + k * .5, 7.28, 7.62 + (k % 2) * .16, -11.3, -11.1, ['coral', 'navy', 'cream', 'green'][k], .8) for k in range(4)]
# things people leave about
box(-6.4, -3.0, .72, .84, -9.4, -8.5, 'wood', 1); [box(x, x + .12, 0, .72, -9.25, -8.65, 'dark', .8) for x in (-6, -3.5)]
for k in range(4): box(-8.6 + R(-.1, .1), -6.8 + R(-.1, .1), k * .28, k * .28 + .26, -7.4, -5.9, ['coral2', 'navy', 'coral2', 'navy2'][k], 1)
def pot(x, z, h=.5, s=.26): V = [(x + math.cos(a / 9 * 6.283) * r, y, z + math.sin(a / 9 * 6.283) * r) for r, y in ((s * .8, 0), (s, h)) for a in range(9)]; mesh('p', V + [(x, h * .8, z)], [(a, 9 + a, 9 + (a + 1) % 9, (a + 1) % 9) for a in range(9)] + [(9 + a, 18, 9 + (a + 1) % 9) for a in range(9)], 'white', 1)
pot(-2.9, -8.3); pot(5.9, -5.9)
for x, z, a in [(2.2, -6.2, .3), (-7.7, -5.2, 1.1)]: o = box(-.42, .42, 0, .4, -.22, .22, 'coral', 1); o.matrix_world = Matrix.Translation((x, -z, 0)) @ Matrix.Rotation(a, 4, 'Z'); bpy.context.view_layer.update(); o.data.transform(o.matrix_world); o.matrix_world = Matrix()
for k in range(3): # a plant in a pot on each balcony, and one on the floor
    x, y, z = [(6.7, 4.6, -8), (3.4, 9.6, -8), (7.2, 0, -6.6)][k]; 
    for j in range(11): a = j * 2.4; l = R(.5, 1); quad([(x, y + .4, z), (x + math.cos(a) * l * .4 - math.sin(a) * .1, y + .5 + l * .6, z + math.sin(a) * l * .4 + math.cos(a) * .1), (x + math.cos(a) * l * .8, y + .45 + l * .75, z + math.sin(a) * l * .8), (x + math.cos(a) * l * .4 + math.sin(a) * .1, y + .5 + l * .6, z + math.sin(a) * l * .4 - math.cos(a) * .1)], 'green', .7)
    box(x - .2, x + .2, y, y + .42, z - .2, z + .2, 'coral2', .8)
# ---------- one mesh, one picture. Things nearer the camera get more of it
cam = Vector((0, -8, 4)); t0 = time.time(); tot = 0
for o, d, m in OBJ:
    me = o.data; me.uv_layers.new(name='uv'); bm = bmesh.new(); bm.from_mesh(me); uv = bm.loops.layers.uv.active; bmesh.ops.recalc_face_normals(bm, faces=bm.faces) if len(bm.faces) > 5 and not m.startswith('hold') else 0
    for f in bm.faces:
        n = f.normal; a = max(range(3), key=lambda i: abs(n[i])); dist = (f.calc_center_median() - cam).length; k = d * min(1, 14 / dist) * (.35 if f.calc_center_median().y < -.5 and m.startswith('navy') and dist < 4 else 1)
        if n.dot(cam - f.calc_center_median()) < -.2 * dist and m not in ('green',): k *= .12 # never seen from the front
        for l in f.loops: c = l.vert.co; l[uv].uv = ((c.y, c.z) if a == 0 else (c.x, c.z) if a == 1 else (c.x, c.y)); l[uv].uv *= k * .04
    bm.to_mesh(me); bm.free()
bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o, _, _ in OBJ]; bpy.context.view_layer.objects.active = OBJ[0][0]; bpy.ops.object.join(); hall = bpy.context.view_layer.objects.active
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(udim_source='CLOSEST_UDIM', rotate=True, rotate_method='AXIS_ALIGNED', scale=True, margin_method='FRACTION', margin=.0012, shape_method='AABB'); bpy.ops.object.mode_set(mode='OBJECT')
print('unwrapped', len(hall.data.polygons), round(time.time() - t0, 1), flush=True)
# the climber's own wall, there only to block and bounce light
wm = bpy.data.meshes.new('w'); wm.from_pydata([(-2.3, 0, 0), (1.32, 0, 0), (1.32, -.02, 3.3), (-2.3, -.02, 3.3), (1.32, -2, 15.5), (-2.3, -2, 15.5), (-3.5, 1.7, 0), (-3.5, 1.7, 15.5)], [], [(0, 1, 2, 3), (3, 2, 4, 5), (6, 0, 3, 5, 7)]); wm.materials.append(mat('sky')); wo = bpy.data.objects.new('w', wm); sc.collection.objects.link(wo)
def light(kind, loc, to, e, col=(1, 1, 1), size=1): l = bpy.data.lights.new('l', kind); l.energy = e; l.color = col; o = bpy.data.objects.new('l', l); sc.collection.objects.link(o); o.location = (loc[0], -loc[2], loc[1]); d = Vector((to[0] - loc[0], -(to[2] - loc[2]), to[1] - loc[1])); o.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler(); (setattr(l, 'size', size) if kind == 'AREA' else setattr(l, 'angle', size) if kind == 'SUN' else 0); return l
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']
if STY == 'a': bg.inputs[1].default_value = .0; light('SUN', (-7, 11, 7), (2.5, 0, -8), 3.2, size=.01); hall.visible_diffuse = True
if STY == 'b': bg.inputs[0].default_value = (.30, .38, .62, 1); bg.inputs[1].default_value = .42; light('SUN', (13, 13.5, -26), (-3, 0, 0), 26, (1, .60, .28), .02); light('AREA', (-8, 12, 9), (0, 3, -8), 420, (.62, .74, 1), 8)
if STY == 'c': bg.inputs[0].default_value = (.72, .82, .95, 1); bg.inputs[1].default_value = .28; light('AREA', (-9, 14, 9), (2, 1, -9), 1500, (1, .97, .92), 7); light('SUN', (-10, 15, -26), (4, 0, -5), 11, (1, .90, .74), .02)
sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.device = 'CPU'; cy.samples = SPP; cy.max_bounces = 5; cy.diffuse_bounces = 4; cy.use_adaptive_sampling = False; cy.use_denoising = False; cy.sample_clamp_indirect = 4; sc.render.threads_mode = 'AUTO'
img = bpy.data.images.new('bake', SIZE, SIZE, float_buffer=True)
for m in hall.data.materials: t = m.node_tree.nodes.new('ShaderNodeTexImage'); t.image = img; m.node_tree.nodes.active = t
bpy.ops.object.select_all(action='DESELECT'); hall.select_set(True); bpy.context.view_layer.objects.active = hall; t0 = time.time(); sc.render.bake.margin = 3
if STY == 'a': bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT'})
else: sc.render.bake.use_pass_glossy = False; sc.render.bake.use_pass_transmission = False; bpy.ops.object.bake(type='COMBINED', pass_filter={'EMIT', 'DIRECT', 'INDIRECT', 'DIFFUSE'})
a = np.empty(SIZE * SIZE * 4, 'f'); img.pixels.foreach_get(a); np.save(OUT + f'gym_{STY}.npy', a.reshape(SIZE, SIZE, 4)[::-1, :, :3].astype('f2')); print('baked', round(time.time() - t0, 1), flush=True)
if STY != 'a':
    ms = hall.data.materials; [setattr(m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'], 'default_value', 0) for m in ms]; bpy.ops.object.bake(type='NORMAL') if 0 else None
# ---------- the shape of it
me = hall.data; me.calc_loop_triangles(); me.calc_normals_split(); names = [m.name for m in me.materials]; uv = me.uv_layers[0].data; V = {}; rec = []; idx = []
for t in me.loop_triangles:
    c = hx(PAL.get(names[t.material_index], '#ffffff')); q = []
    for li in t.loops:
        p = me.vertices[me.loops[li].vertex_index].co; n = me.loops[li].normal; u = uv[li].uv; k = (round(p.x, 3), round(p.y, 3), round(p.z, 3), round(n.x, 1), round(n.y, 1), round(n.z, 1), round(u.x, 4), round(u.y, 4), t.material_index); i = V.get(k)
        if i is None: i = V[k] = len(rec); rec.append((p.x, p.z, -p.y, n.x, n.z, -n.y, u.x, 1 - u.y, t.material_index))
        q.append(i)
    idx.append(q)
rec = np.array(rec); np.savez(OUT + f'gym_{STY}.npz', rec=rec, idx=np.array(idx), names=np.array(names)); print('verts', len(rec), 'tris', len(idx))
if STY == 'a': # every edge a pen would draw: outlines, corners, and where one colour meets another
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.002); E = []
    for e in bm.edges:
        f = e.link_faces; ink = len(f) == 1 or (len(f) >= 2 and (f[0].normal.angle(f[1].normal, 0) > .5 or f[0].material_index != f[1].material_index))
        if ink and not (f and f[0].smooth and len(f) > 1): a, b = e.verts[0].co, e.verts[1].co; E.append((a.x, a.z, -a.y, b.x, b.z, -b.y, f[0].material_index))
    np.save(OUT + 'gym_edges.npy', np.array(E)); print('edges', len(E))
