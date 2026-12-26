# blender -b -P build_fig.py : the climber as one skinned mesh. Everything from the CC0 MakeHuman data, plus shoes and a chalk bag made here.
import sys, os; sys.path[:0] = ['/tmp/claude-0/s/264281742879/scratchpad/work']
import bpy, bmesh, numpy as np, json
from mathutils.bvhtree import BVHTree
from mathutils import Vector
from mh import *
OUT = '/tmp/claude-0/s/264281742879/scratchpad/work/out/'; os.makedirs(OUT, exist_ok=True)
S = .178; XB = KEEP + ['bag', 'tail1', 'tail2', 'tail3']; B0 = {n: i for i, n in enumerate(XB)}
def place(p, foot): q = p * S; q = q * [-1, 1, -1]; q[:, 1] -= foot; return q
def to_blender(name, p, t, w, uvc=None, u=None):
    me = bpy.data.meshes.new(name); me.from_pydata(p.tolist(), [], t.tolist()); ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob)
    if u is not None: l = me.uv_layers.new(); l.data.foreach_set('uv', uvc[u.ravel()].ravel().astype('f'))
    for i in range(w.shape[1]):
        idx = np.nonzero(w[:, i] > 1e-3)[0]; g = ob.vertex_groups.new(name=str(i))
        for j in idx: g.add([int(j)], float(w[j, i]), 'REPLACE')
    return ob
def from_blender(ob, nb):
    dg = bpy.context.evaluated_depsgraph_get(); e = ob.evaluated_get(dg); me = e.to_mesh(); me.calc_loop_triangles(); n = len(me.vertices)
    p = np.empty(n * 3, 'f'); me.vertices.foreach_get('co', p); lt = np.array([l.vertices[:] for l in me.loop_triangles]); ll = np.array([l.loops[:] for l in me.loop_triangles]); w = np.zeros((n, nb))
    for v in me.vertices:
        for g in v.groups: w[v.index, g.group] = g.weight
    uv = np.empty(len(me.loops) * 2, 'f'); me.uv_layers[0].data.foreach_get('uv', uv) if me.uv_layers else None
    return p.reshape(-1, 3).astype(float), lt, w / np.maximum(w.sum(1, keepdims=True), 1e-9), uv.reshape(-1, 2)[ll]
def decimate(ob, r): m = ob.modifiers.new('d', 'DECIMATE'); m.ratio = r; m.use_collapse_triangulate = True; return ob
def ext(w): return np.hstack([w, np.zeros((len(w), 4))])
def weld(p, t, uvt, w, extra=None): # split by uv
    key = {}; vi = []; uv = []; tt = np.empty_like(t)
    for a in range(len(t)):
        for c in range(3):
            k = (int(t[a, c]), round(float(uvt[a, c, 0]), 4), round(float(uvt[a, c, 1]), 4)); i = key.get(k)
            if i is None: i = key[k] = len(vi); vi.append(k[0]); uv.append(uvt[a, c])
            tt[a, c] = i
    vi = np.array(vi); return vi, np.array(uv), tt
def sub(p, t, u, keep): # keep faces
    t, u = t[keep], u[keep]; v, inv = np.unique(t, return_inverse=True); return v, inv.reshape(-1, 3), u
def normals(p, t):
    n = np.zeros_like(p); f = np.cross(p[t[:, 1]] - p[t[:, 0]], p[t[:, 2]] - p[t[:, 0]]); [np.add.at(n, t[:, c], f) for c in range(3)]; return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)
# atlas cells: x, y, w, h in 0..1 with y down
CELL = {'skin': (0, 0, .5, .5), 'outfit': (.5, 0, .5, .5), 'hair': (0, .5, .5, .5), 'shoe': (.5, .5, .25, .25), 'bag': (.75, .5, .25, .25), 'eye': (.5, .75, .125, .125), 'brow': (.625, .75, .125, .125), 'hat': (.75, .75, .25, .25), 'plain': (.5, .875, .25, .125)}
def cell(uv, c): x, y, w, h = CELL[c]; return np.stack([x + np.clip(uv[..., 0], 0, 1) * w, y + (1 - np.clip(uv[..., 1], 0, 1)) * h], -1)
bpy.ops.wm.read_factory_settings(use_empty=True)
P0 = morph({'macrodetails/african-female-young': 1, 'macrodetails/universal-female-young-maxmuscle-averageweight': .75, 'macrodetails/universal-female-young-averagemuscle-averageweight': .25, 'torso/torso-muscle-dorsi-incr': .5, **{f'armslegs/{s}-{n}': .5 for s in 'lr' for n in ['upperarm-muscle-incr', 'lowerarm-muscle-incr', 'upperarm-shoulder-muscle-incr']}})
b = body(P0); foot = P0[np.unique(b['t'])][:, 1].min() * S; J = {k: place(v[None], foot)[0] for k, v in joints(P0).items()}
suit = proxy('proxies/outfit_female_casualsuit01.pack', P0); hide = np.zeros(len(P0), bool); hide[suit['hide']] = 1
parts = []
def part(name, p, t, uvt, w, mat):
    vi, uv, tt = weld(p, t, uvt, w); N = normals(p, t); parts.append(dict(name=name, p=p[vi], n=N[vi], uv=uv, w=w[vi], t=tt, mat=mat)); print(name, len(vi), 'verts', len(tt), 'tris', flush=True)
P = place(P0, foot); reg = b['reg'][b['t'][:, 0]]; vis = ~hide[b['t']].all(1)
HB = BVHTree.FromPolygons(P.tolist(), b['t'][reg <= 1].tolist()); NB = normals(P, b['t']); covered = lambda i: (lambda q: HB.ray_cast(q, Vector((0, -1, 0)))[0] is not None and HB.ray_cast(q, Vector((0, 0, -1)))[0] is not None)(Vector(P[b['t'][i]].mean(0) + NB[b['t'][i]].mean(0) * .004))
for name, regs, r in [('head', (0, 1), .3), ('torso', (2,), .5), ('arms', (4, 5), .62), ('hands', (6,), .42)]:
    k = vis & np.isin(reg, regs) 
    if name == 'head': # nothing behind the lips or eyelids is ever seen
        c = P0[b['t']].mean(1); box = (c[:, 2] < 1.02) & (c[:, 2] > .5) & (abs(c[:, 0]) < .42) & (c[:, 1] > 6.35) & (c[:, 1] < 7.2); k &= ~(box & np.array([box[i] and covered(i) for i in range(len(box))]))
    if not k.any(): continue
    v, t, u = sub(P, b['t'], b['u'], k); ob = decimate(to_blender(name, P[v], t, W[v], b['uv'], u), r); p, t, w, uvt = from_blender(ob, W.shape[1]); part(name, p, t, cell(uvt, 'skin'), ext(w), 0)
# ankles above the shoe, and only as far up as the hem hides
q_ = place(suit['p'], foot); HEM = q_[:, 1].min(); print('hem', HEM)
k = np.isin(reg, (8, 9)) & (P[b['t']].mean(1)[:, 1] > .1) & (P[b['t']].mean(1)[:, 1] < HEM + .06); v, t, u = sub(P, b['t'], b['u'], k); ob = decimate(to_blender('ankle', P[v], t, W[v], b['uv'], u), .4); p, t, w, uvt = from_blender(ob, W.shape[1]); p = p - normals(p, t) * (np.clip((p[:, 1] - HEM + .02) / .05, 0, 1) * .016)[:, None]; part('ankle', p, t, cell(uvt, 'skin'), ext(w), 0)
sp = place(suit['p'], foot); part('suit', sp, suit['t'], cell(suit['uv'][suit['u']], 'outfit'), ext(suit['w']), 1)
# climbing shoes: the bare foot wrapped in one smooth skin, toes together
for s in ('L', 'R'):
    sx = -1 if s == 'L' else 1; k = np.isin(reg, (8, 9)) & (P[b['t']].mean(1)[:, 0] * sx > 0) & (P[b['t']].mean(1)[:, 1] < .30); v, t, u = sub(P, b['t'], b['u'], k); q = P[v]; q = q + normals(q, t) * .012
    ob = to_blender('shoe' + s, q, t, W[v]); m = ob.modifiers.new('f', 'SOLIDIFY'); m.thickness = .03; m.offset = 1; m = ob.modifiers.new('r', 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = .013; m = ob.modifiers.new('s', 'SMOOTH'); m.iterations = 14; m.factor = .6; m = ob.modifiers.new('d', 'DECIMATE'); m.ratio = .06
    p, t, _, _ = from_blender(ob, W.shape[1]); c = p.mean(0); p[:, 1] = np.maximum(p[:, 1], 0); f = p[:, 1] < .215 + .03 * (p[:, 2] > 0); t = t[(p[t][..., 1] < .235).all(1)]; v2, inv = np.unique(t, return_inverse=True); p = p[v2]; t = inv.reshape(-1, 3)
    a, c_ = J[f'foot.{s}____head'], J[f'toe3-1.{s}____head']; d = np.linalg.norm(p[:, None] - q[None], axis=2).argmin(1); w = np.zeros((len(p), len(XB))); toe = np.clip((a[2] - p[:, 2] - (a[2] - c_[2]) * .72) / .09, 0, 1); hi = np.clip((p[:, 1] - .17) / .08, 0, 1); w[:, B0['toe.' + s]] = toe; w[:, B0['foot.' + s]] = (1 - toe) * (1 - hi * .5); w[:, B0['lowerleg02.' + s]] = (1 - toe) * hi * .5
    z0, z1 = p[:, 2].min(), p[:, 2].max(); N = normals(p, t); out = N[:, 0] * sx > 0 # side view, inside of the foot on the left half of the picture
    uv = np.stack([(p[:, 2] - z0) / (z1 - z0), p[:, 1] / .25], 1); part('shoe' + s, p, t, cell(uv[t], 'shoe'), w, 2)
# hair: the ponytail swings on three bones of its own
h = proxy('proxies/hair_ponytail01.pack', P0); hp = place(h['p'], foot); w = np.zeros((len(hp), len(XB))); w[:, :len(KEEP)] = h['w'] * 0; w[:, B0['head']] = 1; print('hair box', hp.min(0), hp.max(0), 'head', J['head____head'])
# connected pieces, to find the tail
par = np.arange(len(hp)); 
def fd(i):
    while par[i] != i: par[i] = par[par[i]]; i = par[i]
    return i
for t in h['t']: a = fd(t[0]); par[fd(t[1])] = a; par[fd(t[2])] = a
root = np.array([fd(i) for i in range(len(hp))]); ids, n = np.unique(root, return_counts=True)
for i in ids: q = hp[root == i]; print('piece', i, len(q), q.min(0).round(2), q.max(0).round(2))
np.savez(OUT + 'hair.npz', p=hp, t=h['t'], u=h['uv'][h['u']], root=root)
KNOT = np.array([0, 0, 0.]); parts_hair = dict(p=hp, t=h['t'], uvt=cell(h['uv'][h['u']], 'hair'), w=w)
np.save(OUT + 'J.npy', J, allow_pickle=True)
import pickle; pickle.dump(dict(parts=parts, hair=parts_hair, J=J, XB=XB, root=root, CELL=CELL), open(OUT + 'fig.pkl', 'wb')); print({k: J[k + '____head'].round(3).tolist() for k in ['head', 'neck01', 'spine05', 'upperarm01.L', 'lowerarm01.L', 'wrist.L', 'upperleg01.L', 'lowerleg01.L', 'foot.L', 'toe3-1.L']})
