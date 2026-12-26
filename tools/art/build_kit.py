# blender -b -P build_kit.py : everything in the locker, made to fit the climber build_fig.py made. Runs after it, then export_fig.py.
# Each piece is a part of one mesh, with the climber's own bones. gym/dress.js picks the parts. The four shapes are the same skeleton with a different body round it, so hands, feet and every move stay exactly the same.
import sys, os; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE]
exec(open(HERE + '/build_fig.py').read().split('bpy.ops.wm.read_factory_settings')[0]); import pickle
from mathutils.kdtree import KDTree
bpy.ops.wm.read_factory_settings(use_empty=True); D = pickle.load(open(OUT + 'fig.pkl', 'rb')); J, parts, CELL = D['J'], D['parts'], D['CELL']; parts = [q for q in parts if not q.get('kit')]; nb = W.shape[1]; rs = np.random.RandomState(5)
LEAN = {f'armslegs/{s}-{n}': .5 for s in 'lr' for n in ['upperarm-muscle-incr', 'lowerarm-muscle-incr', 'upperarm-shoulder-muscle-incr']}; M_ = 'macrodetails/'; U_ = M_ + 'universal-'
BASE0 = {M_ + 'african-female-young': 1, U_ + 'female-young-maxmuscle-averageweight': .75, U_ + 'female-young-averagemuscle-averageweight': .25, 'torso/torso-muscle-dorsi-incr': .5, **LEAN}
SHAPES = [ # Shape 2: broad. Shape 3: narrow shoulders, round hips. Shape 4: big all over
    {M_ + 'african-male-young': 1, U_ + 'male-young-maxmuscle-averageweight': .6, U_ + 'male-young-averagemuscle-averageweight': .4, 'torso/torso-muscle-dorsi-incr': .4, **LEAN},
    {M_ + 'african-female-young': 1, U_ + 'female-young-averagemuscle-averageweight': 1, 'hip/hip-scale-horiz-incr': .55, 'torso/torso-scale-horiz-decr': .25},
    {M_ + 'african-female-young': .5, M_ + 'african-male-young': .5, U_ + 'female-young-averagemuscle-maxweight': .55, U_ + 'male-young-averagemuscle-maxweight': .45, **LEAN}]
P0 = morph(BASE0); b = body(P0); foot = P0[np.unique(b['t'])][:, 1].min() * S; P = place(P0, foot); reg = b['reg'][b['t'][:, 0]]; C = P[b['t']].mean(1); NP = normals(P, b['t'])
# ---------- the shapes: each body is moved back on to the first one's joints, so only what's round the bones changes
KD = KDTree(len(P)); live = np.unique(b['t']); [KD.insert(P[i], int(i)) for i in live]; KD.balance(); wr = [J[f'wrist.{s}____head'] for s in 'LR']; LIMB = [x + s for s in ('.L', '.R') for x in ('upperarm01', 'upperarm02', 'lowerarm01', 'lowerarm02', 'upperleg01', 'upperleg02', 'lowerleg01', 'lowerleg02')]; DS = []
for ws in SHAPES:
    Q0 = morph(ws); f = Q0[live][:, 1].min() * S; Q = place(Q0, f); g = J['head____head'][1] - J['foot.L____head'][1]; JS = {k: place(v[None], f)[0] for k, v in joints(Q0).items()}; g /= JS['head____head'][1] - JS['foot.L____head'][1]; Q *= g; JS = {k: v * g for k, v in JS.items()}; R = np.zeros_like(P)
    for i, n in enumerate(KEEP):
        h0, h1 = J[n + '____head'] if n + '____head' in J else J['toe3-1' + n[-2:] + '____head'], JS[n + '____head'] if n + '____head' in JS else JS['toe3-1' + n[-2:] + '____head']; q = Q - h1
        if n in LIMB: # a longer or turned bone is brought back to the first one's length and direction
            e = {'upperarm01': 'lowerarm01', 'upperarm02': 'lowerarm01', 'lowerarm01': 'wrist', 'lowerarm02': 'wrist', 'upperleg01': 'lowerleg01', 'upperleg02': 'lowerleg01', 'lowerleg01': 'foot', 'lowerleg02': 'foot'}[n[:-2]] + n[-2:] + '____head'; r = n[:-3] + '1' + n[-2:] + '____head'; h0, h1 = J[r], JS[r]; q = Q - h1; a0, a1 = J[e] - h0, JS[e] - h1; l0, l1 = np.linalg.norm(a0), np.linalg.norm(a1); u0, u1 = a0 / l0, a1 / l1; q = q + np.outer(q @ u1, u1) * (l0 / l1 - 1); v = np.cross(u1, u0); c = u1 @ u0; K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); q = q @ (np.eye(3) + K + K @ K / (1 + c)).T
        R += (q + h0) * W[:, i:i + 1]
    d = R - P; far = np.minimum(*[np.linalg.norm(P - w, axis=1) for w in wr]); rg = np.zeros(len(P), bool); rg[np.unique(b['t'][reg == 6])] = 1; m = np.clip((far - .05) / .16, 0, 1); m[rg] = 0; m *= np.clip((P[:, 1] - .24) / .16, 0, 1); m *= 1 - np.clip((P[:, 1] - 2.52) / .14, 0, 1) * .45; d *= m[:, None] * (1.15, 1.1, 2.7)[len(DS)]; d[:, 2] = np.where(d[:, 2] < 0, d[:, 2] * .08, d[:, 2]); DS.append(d); print('shape', len(DS), 'moves the skin by up to', np.linalg.norm(d[live], axis=1).max().round(3), 'usually', np.linalg.norm(d[live], axis=1).mean().round(3), 'taller by', round(1 / g, 3), flush=True)
DS = np.stack(DS, 1); D0 = DS.copy()
for i in live: DS[i] = D0[[x[1] for x in KD.find_n(P[i], 24)]].mean(0) * (DS[i] != 0) # evened out, so an armpit doesn't crease
def deltas(p, head=False):
    k = 40 if head else 10; o = np.empty((len(p), 3, 3))
    for i, q in enumerate(p): f = KD.find_n(q, k); w = np.array([1 / (x[2] + (.05 if head else .012)) for x in f]); o[i] = (DS[[x[1] for x in f]] * (w / w.sum())[:, None, None]).sum(0)
    return o
def wts(p): # the skin's own bones, for something worn over it
    o = np.zeros((len(p), nb))
    for i, q in enumerate(p): f = KD.find_n(q, 6); w = np.array([1 / (x[2] + .01) for x in f]); o[i] = (W[[x[1] for x in f]] * (w / w.sum())[:, None]).sum(0)
    return o
NEW = []
def add(name, p, t, uv, w, mat, v=0, head=False, n=None): # uv: one per corner, or one per point
    if uv.ndim == 2: uv = uv[t]
    vi, u, tt = weld(p, t, uv, w); N = normals(p, t) if n is None else n; NEW.append(dict(name=name, p=p[vi], n=N[vi], uv=u, w=w[vi], t=tt, mat=mat, v=(np.zeros(len(p)) + v)[vi], d=deltas(p, head)[vi], kit=1)); print(name, len(vi), 'verts', len(tt), 'tris', flush=True)
one = lambda n, names: (lambda w: (w.__setitem__((slice(None), [B0[x] for x in names]), 1 / len(names)), w)[1])(np.zeros((n, len(XB)))); HEAD = lambda n: one(n, ['head'])
# how far up the body, or along a sleeve, for stripes and blocks: the body from -126 at the hem to 20 at the collar, sleeves from 24 at the shoulder to 126 at the wrist
SH, EL, WR = [J[k + '.R____head'] for k in ('upperarm01', 'lowerarm01', 'wrist')]; L1, L2 = np.linalg.norm(EL - SH), np.linalg.norm(WR - EL)
def body_v(p): return np.clip(-126 + (p[:, 1] - 1.58) / .95 * 146, -126, 20)
def sleeve_v(p): q = p * [1, 1, 1]; q[:, 0] = abs(q[:, 0]); a = np.clip((q - SH) @ (EL - SH) / L1, -.1, L1); c = np.clip((q - EL) @ (WR - EL) / L2, 0, L2 * 1.05); return np.clip(24 + (a + c + .1) / (L1 + L2 + .1) * 98, 24, 126)
# ---------- skin a T-shirt or trousers cover
def skin(name, k, r):
    v, t, u = sub(P, b['t'], b['u'], k); ob = decimate(to_blender(name, P[v], t, W[v], b['uv'], u), r); p, t, w, uvt = from_blender(ob, nb); return p, t, ext(w), uvt
suit = [q for q in parts if q['name'] == 'suit'][0]; ax = abs(C[:, 0])
p, t, w, u = skin('upper', np.isin(reg, (4,)) & (ax < .50) | (reg == 2) & (ax > .17) & (C[:, 1] > 1.98), .45); add('upper', p - normals(p, t) * (np.clip((.30 - abs(p[:, :1])) / .06, 0, 1) * .012), t, cell(u, 'skin'), w, 0)
p, t, w, u = skin('legs', np.isin(reg, (7, 8, 9)) & (C[:, 1] > .1) & (C[:, 1] < 1.16), .42); add('legs', p, t, cell(u, 'skin'), w, 0)
# ---------- cloth cut from the body: a smoothed copy, a little way off the skin
def cloth(name, k, off, r, smooth=4):
    v, t, u = sub(P, b['t'], b['u'], k); ob = to_blender(name, P[v], t, W[v], b['uv'], u); m = ob.modifiers.new('s', 'SMOOTH'); m.iterations = smooth; m.factor = .5; decimate(ob, r); p, t, w, uvt = from_blender(ob, nb); q = p + normals(p, t) * (off(p) if callable(off) else off)[:, None] if callable(off) else p + normals(p, t) * off; return q, t, ext(w)
FLAT = lambda p, c: np.stack([CELL[c][0] + (.3 + .4 * ((p[:, 0] * 1.7 + p[:, 2]) % 1)) * CELL[c][2], CELL[c][1] + (.3 + .4 * (p[:, 1] % 1)) * CELL[c][3]], 1)
TEE = lambda p: np.stack([np.full(len(p), .86) + p[:, 0] * .05, .115 + p[:, 2] * .05], 1) # a plain bit of the shirt's picture
arm = np.isin(reg, (4, 5)) | (reg == 2) & (ax > .2) & (C[:, 1] > 2.1)
for name, o0, o1, sm in [('sleeve', .020, .017, 5), ('hsleeve', .033, .022, 10)]:
    def off(p, o0=o0, o1=o1): v = sleeve_v(p); return np.where(abs(p[:, 0]) < .30, .004 + (o0 - .004) * np.clip((abs(p[:, 0]) - .2) / .1, 0, 1), o0 + (o1 - o0) * np.clip((v - 60) / 60, 0, 1)) + (.006 * np.sin(v * .55) * np.clip((v - 60) / 20, 0, 1) if o0 > .03 else .0025 * np.sin(v * .8))
    p, t, w = cloth(name, arm, off, .34, sm); add(name, p, t, TEE(p), w, 1, sleeve_v(p))
shirt = suit['p'][:, 1][suit['t']].mean(1) > 0; key = {}; [key.setdefault(tuple(np.round(q, 4)), i) for i, q in enumerate(suit['p'])]
def comp(): # the shirt, its sleeves and the jeans are separate sheets of the suit
    ids = np.array([key[tuple(np.round(q, 4))] for q in suit['p']]); par = np.arange(len(ids))
    def fd(i):
        while par[i] != i: par[i] = par[par[i]]; i = par[i]
        return i
    for q in ids[suit['t']]: a = fd(q[0]); par[fd(q[1])] = a; par[fd(q[2])] = a
    r = np.array([fd(i) for i in ids]); top = r == r[suit['p'][:, 1].argmax()]; x, y, ww, hh = CELL['outfit']; u = (suit['uv'] - [x, y]) / [ww, hh]; sl = top & (u[:, 0] > .72) & (u[:, 1] > .5); return top, sl
top, sl = comp(); suit['cls'] = np.where(sl, 1, np.where(top, 0, 2))[suit['t'][:, 0]]; suit['m'] = np.where(top, 1, 4); suit['v'] = np.where(sl, sleeve_v(suit['p']), body_v(suit['p'])); print('shirt', (suit['cls'] == 0).sum(), 'its sleeves', (suit['cls'] == 1).sum(), 'jeans', (suit['cls'] == 2).sum())
def suitpart(c): k = suit['cls'] == c; v, inv = np.unique(suit['t'][k], return_inverse=True); return suit['p'][v], suit['n'][v], suit['uv'][v], suit['w'][v], inv.reshape(-1, 3), suit['v'][v]
# hoodie: the shirt a size up, with a hood, a pocket and two cords
p, n, u, w, t, v = suitpart(0); hem = np.clip((p[:, 1] - 1.60) / .06, 0, 1); add('hbody', p + n * (.006 + .016 * hem * np.clip((2.46 - p[:, 1]) / .12, 0, 1) * (1 - np.clip(-n[:, 2] * 1.4, 0, 1)))[:, None], t, u, w, 1, v, n=n)
def loft(rings, closed=True): # rings of points, joined up
    m = len(rings[0]); R_ = np.concatenate(rings); T_ = []
    for i in range(len(rings) - 1):
        for a in range(m if closed else m - 1): q, r = i * m + a, i * m + (a + 1) % m; T_ += [(q, r, q + m), (r, r + m, q + m)]
    return R_, np.array(T_)
def outward(p, t, c=None): # faces turned to look away from the middle
    n = np.cross(p[t[:, 1]] - p[t[:, 0]], p[t[:, 2]] - p[t[:, 0]]); m = p[t].mean(1) - (p.mean(0) if c is None else c); return t[:, ::-1] if (n * m).sum() < 0 else t
SHB = BVHTree.FromPolygons(p.tolist(), t.tolist()); R_ = []; NK = np.array([0, 2.44, -.01])
for a in np.linspace(-2.45, 2.45, 26): # round the back of the neck from one side of the throat to the other, 0 is straight behind
    k = np.cos(a / 2) ** 1.2; c = NK + [np.sin(a) * (.140 + .02 * k), .03 + .035 * k - .075 * (1 - k), np.cos(a) * (.140 + .035 * k)]; o = np.array([np.sin(a), 0, np.cos(a)]); r = .040 + .046 * k; h = SHB.ray_cast(Vector((c[0], c[1], -1)), Vector((0, 0, 1)))[0]; c[2] = min(c[2], h[2] - .002) if h and k < .5 and c[2] < 0 else c[2]; R_.append([c + o * np.cos(q) * r * 1.0 + np.array([0, 1, 0]) * (np.sin(q) * r * .8 - (.05 * k if np.cos(q) > 0 else 0) * np.cos(q)) for q in np.linspace(0, 2 * np.pi, 11)[:-1]])
p, t = loft(R_); cs = np.array([np.mean(r, 0) for r in R_]); n = normals(p, t); t = t[:, ::-1] if ((p - np.repeat(cs, 10, 0)) * n).sum() < 0 else t; w = one(len(p), ['spine01']); add('hood', p, t, TEE(p), w, 1, 10)
hb = [q for q in NEW if q['name'] == 'hbody'][0]; BT = BVHTree.FromPolygons(hb['p'].tolist(), hb['t'].tolist()); G = 9; pp = []; pt = []
for j in range(G):
    for i in range(G): x = (i / (G - 1) - .5) * 2; y = j / (G - 1); wd = .155 - .045 * np.clip((y - .35) / .65, 0, 1); q = np.array([x * wd, 1.66 + y * .17, -1.]); h = BT.ray_cast(Vector(q), Vector((0, 0, 1))); e = min(1, min(1 - abs(x), y, 1 - y) * 9); pp.append([q[0], q[1], h[0].z - .003 - .006 * e])
for j in range(G - 1):
    for i in range(G - 1): a = j * G + i; pt += [(a, a + G, a + 1), (a + 1, a + G, a + G + 1)]
pp = np.array(pp); pt = np.array(pt); pt = pt if normals(pp, pt)[G * 4 + 4][2] < 0 else pt[:, ::-1]; add('pocket', pp, pt, TEE(pp), ext(wts(pp)), 1, body_v(pp))
def tube(pts, r, m=6):
    pts = np.array(pts, float); R_ = []
    for i, c in enumerate(pts): d = pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]; d /= np.linalg.norm(d); a = np.cross(d, [0, 0, 1.] if abs(d[2]) < .9 else [1., 0, 0]); a /= np.linalg.norm(a); e = np.cross(d, a); rr = r if np.isscalar(r) else r[i]; R_.append([c + (a * np.cos(q) + e * np.sin(q)) * rr for q in np.arange(m) / m * 2 * np.pi])
    p, t = loft(R_); n = normals(p, t); cc = np.repeat(pts, m, 0); return p, t[:, ::-1] if (n * (p - cc)).sum() < 0 else t
def join(l): o = 0; P_, T_ = [], []; [(P_.append(p), T_.append(t + sum(len(q) for q in P_[:-1]))) for p, t in l]; return np.concatenate(P_), np.concatenate(T_)
HAT = lambda i, u, v: np.stack([CELL['hat'][0] + (i % 3 + .06 + .88 * np.clip(u, 0, 1)) / 3 * CELL['hat'][2], CELL['hat'][1] + (i // 3 + .06 + .88 * np.clip(v, 0, 1)) / 3 * CELL['hat'][3]], 1)
def on_shirt(x, y): h = BT.ray_cast(Vector((x, y, -1)), Vector((0, 0, 1))); return [x, y, h[0].z - .012]
p, t = join([tube([on_shirt(s * (.045 + .006 * np.sin(k * 2)), 2.40 - k * l / 6) for k in range(7)], [.007] * 6 + [.009], 5) for s, l in ((-1, .20), (1, .25))]); add('cords', p, t, HAT(6, np.full(len(p), .5), np.full(len(p), .5)), ext(wts(p)), 5)
# ---------- legs: shorts, leggings, joggers
p, n, u, w, t, v = suitpart(2); KN = J['lowerleg01.R____head'][1]; HM = KN + .13; bm = bmesh.new(); LU, LV = [bm.verts.layers.float.new(x) for x in 'uv']; vs = [bm.verts.new(q) for q in p]
for i, q in enumerate(vs): q[LU], q[LV] = u[i]
for q in t:
    try: bm.faces.new([vs[i] for i in q])
    except ValueError: pass
bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, HM, 0), plane_no=(0, 1, 0), clear_inner=True); bmesh.ops.triangulate(bm, faces=bm.faces[:]); bm.verts.index_update(); q = np.array([x.co[:] for x in bm.verts]); tq = np.array([[x.index for x in f.verts] for f in bm.faces]); kd = KDTree(len(p)); [kd.insert(x, i) for i, x in enumerate(p)]; kd.balance()
f3 = [kd.find_n(x, 3) for x in q]; ww = np.array([[1 / (z[2] + 1e-4) for z in f] for f in f3]); ww /= ww.sum(1, keepdims=True); ix = np.array([[z[1] for z in f] for f in f3]); nq = normals(q, tq); same_ = ww[..., None]; uvq = np.array([[x[LU], x[LV]] for x in bm.verts]); flare = np.clip((HM + .30 - q[:, 1]) / .30, 0, 1); q2 = q + nq * (.004 + .030 * flare ** 1.3)[:, None]; add('shorts', q2, tq, uvq, (w[ix] * same_).sum(1), 4)
k = np.isin(reg, (2, 3, 7, 8, 9)) & (C[:, 1] > .16) & (C[:, 1] < 1.70); q, t2, w2 = cloth('leggings', k, .010, .5, 12); add('leggings', q, t2, FLAT(q * [1, .3, 1], 'plain') if 'plain' in CELL else np.stack([.5 + .5 * (.20 + .02 * q[:, 0]), .5 * (.62 + .05 * q[:, 1])], 1), w2, 4)
AX = [J['foot.R____head'][1], KN, 1.52]; axis = lambda y, s: np.stack([s * np.interp(y, AX, [J[k + '.R____head'][0] for k in ('foot', 'lowerleg01', 'upperleg01')]), y, np.interp(y, AX, [J[k + '.R____head'][2] for k in ('foot', 'lowerleg01', 'upperleg01')])], 1)
y = p[:, 1]; side = np.where(p[:, 0] < 0, -1, 1); wide = np.interp(y, [.15, .22, .30, .5, .85, 1.2, 1.5, 1.68], [0, .004, .045, .040, .034, .026, .010, .002]) + .007 * np.sin(y * 42 + p[:, 0] * 9) * np.interp(y, [.2, .3, .6, .9], [0, 1, .8, 0]); q = p + n * (wide * (1 - .85 * np.clip(-n[:, 2] * 1.4, 0, 1)))[:, None]; a = axis(y, side); cuff = np.clip((.235 - y) / .03, 0, 1)[:, None]; q = q * (1 - cuff * .28) + a * cuff * .28; q[:, 1] = y; add('joggers', q, t, u, w, 4)
# ---------- things on the head. A map of the head: how far out it is in each direction from its middle, ears left out
hd = [q for q in parts if q['name'] == 'head'][0]; k = (reg <= 1); hv = BVHTree.FromPolygons(P.tolist(), b['t'][k].tolist()); HC = np.array([0, 2.80, -.07]); AZ, EV = np.linspace(-np.pi, np.pi, 73)[:-1], np.linspace(-1.25, np.pi / 2, 40)
dirn = lambda a, e: np.stack([np.sin(a) * np.cos(e), np.sin(e), -np.cos(a) * np.cos(e)], -1)
RM = np.array([[(lambda h: np.linalg.norm(np.array(h[0]) - HC) if h[0] else .2)(hv.ray_cast(Vector(HC + dirn(a, e) * .6), Vector(-dirn(a, e)))) for a in AZ] for e in EV])
for i, e in enumerate(EV): # over the ears
    for a0 in (-np.pi / 2, np.pi / 2):
        d = abs((AZ - a0 - .12 * np.sign(a0) + np.pi) % (2 * np.pi) - np.pi); e_ = np.where(d < .42)[0]
        if -.55 < e < .25: l, r = e_[0] - 1, e_[-1] + 1; RM[i, e_] = np.minimum(RM[i, e_], np.interp(np.arange(len(e_)), [-1, len(e_)], [RM[i, l % 72], RM[i, r % 72]]))
def rad(a, e): x = ((a + np.pi) % (2 * np.pi)) / (2 * np.pi) * 72; i = np.floor(x).astype(int); f = x - i; y = np.clip((e + 1.25) / (np.pi / 2 + 1.25) * 39, 0, 38.999); j = np.floor(y).astype(int); g = y - j; q = lambda j, i: RM[j, i % 72]; return (q(j, i) * (1 - f) + q(j, i + 1) * f) * (1 - g) + (q(j + 1, i) * (1 - f) + q(j + 1, i + 1) * f) * g
def shell(edge, off, n=12, m=36, a0=-np.pi, a1=np.pi): # from the crown (u = 0) down to an edge (u = 1). edge: height as an angle, for each way round
    full = a1 - a0 > 6.2; A = np.linspace(a0, a1, m + 1); U = np.linspace(0, 1, n) if full else np.linspace(0, 1, n); q, uv = [], []
    for u in U: e = np.pi / 2 - (np.pi / 2 - edge(A)) * (.015 + .985 * u); r = rad(A, e) + off(u, A); q.append(HC + dirn(A, e) * r[:, None]); uv.append(np.stack([(A - a0) / (a1 - a0), np.full(m + 1, u)], 1))
    p, t = loft(q, False); return p, outward(p, t, HC), np.concatenate(uv)
rd = np.radians; ring = lambda f, s, bk: (lambda a: np.where(abs(a) < np.pi / 2, s + (f - s) * np.cos(a) ** 2, s + (bk - s) * np.cos(a) ** 2)); lip = lambda u: np.clip((1 - u) * 14 + .55, 0, 1)
def hat(name, i, l, mat=5): # l: [points, faces, picture places]
    o = 0; Pp, Tt, Uu = [], [], []
    for p, t, uv in l: Pp.append(p); Tt.append(t + o); Uu.append(uv); o += len(p)
    p, t, uv = map(np.concatenate, (Pp, Tt, Uu)); add(name, p, t, HAT(i, uv[:, 0], uv[:, 1]) if i is not None else FLAT(p, 'plain'), HEAD(len(p)), mat, head=True)
def ball(c, r, n=7, m=12, uv=(.5, .5)): q = [np.array(c) + np.array([np.sin(e) * np.cos(a) * 1, np.cos(e), np.sin(e) * np.sin(a)]) * r for e in np.linspace(.02, np.pi - .02, n) for a in np.arange(m) / m * 2 * np.pi]; p, t = loft([q[i * m:(i + 1) * m] for i in range(n)]); return p, outward(p, t), np.tile(uv, (len(p), 1)).astype(float)
def T_(pts, r, uv=(.5, .5), m=6): p, t = tube(pts, r, m); return p, t, np.tile(uv, (len(p), 1)).astype(float)
el = ring(rd(21), rd(2), rd(-14)); hat('beanie', 0, [shell(el, lambda u, a: (.040 + .040 * (1 - u) ** 2 * 1.6 + (.014 if u > .68 else 0)) * lip(u) + .010, 14)])
el = ring(rd(24), rd(6), rd(-8)); v = []
for i, u in enumerate(np.linspace(0, 1, 6)): a = np.linspace(np.pi - 1.08, np.pi + 1.08, 15); e = el(a) + .02; p = HC + dirn(a, e) * (rad(a, e) + .036)[:, None]; o = dirn(a, e * 0); p = p + o * (u * .15 * np.cos((a - np.pi) * .9)[:, None] ** .6) - np.array([0, 1, 0]) * (u ** 1.4 * .055 + .02 * np.sin((a - np.pi)) ** 2 * u)[:, None]; v.append(p)
p, t = loft(v, False); t = t if normals(p, t)[:, 1].mean() > 0 else t[:, ::-1]; dn = p - [0, .009, 0]; uvv = np.tile([.5, .97], (len(p), 1)); hat('cap', 1, [shell(el, lambda u, a: (.036 + .02 * (1 - u) ** 2) * lip(u) + .006), (np.concatenate([p, dn]), np.concatenate([t, t[:, ::-1] + len(p)]), np.concatenate([uvv, uvv])), ball(HC + [0, RM[-1].mean() + .058, 0], .014, 5, 8, (.5, .95))])
el = ring(rd(26), rd(4), rd(-16)); kn_ = HC + dirn(np.pi, rd(-12)) * (rad(np.array([np.pi]), np.array([rd(-12)]))[0] + .04); hat('bandana', 2, [shell(el, lambda u, a: .028 * lip(u) + .008), ball(kn_, .027, 6, 9, (.5, .03)), T_([kn_ + [s * .02 * k, -.045 * k, .012 * np.sin(k * 1.3)] for k in range(5) for s in [1]], [.006, .020, .024, .020, .004], (.3, .03)), T_([kn_ + [-.022 * k, -.036 * k, .014 * np.sin(k * 1.5)] for k in range(5)], [.006, .018, .023, .018, .004], (.7, .03))])
el = ring(rd(24), rd(12), rd(-10)); hp_ = lambda a, e, o: HC + dirn(np.array([rd(a)]), np.array([rd(e)]))[0] * (rad(np.array([rd(a)]), np.array([rd(e)]))[0] + o); ch = np.array([0, 2.606, -.20]); hat('helmet', 3, [shell(el, lambda u, a: (.060 + .012 * (1 - u) + .006 * np.cos(a * 6) * np.sin(u * 3.1)) * np.clip((1 - u) * 14 + .35, 0, 1) + .004, 14)] + [T_([hp_(s * z, 14, .02), hp_(s * 82, -14, .014), hp_(s * 70, -34, .012), ch + [s * .05, .005, .012], ch], .0065, (.25, .43), 5) for s in (-1, 1) for z in (62, 112)])
cn = [HC + np.array([.0 + .10 * h * 0 + np.cos(a) * r, .168 + h * .30, .02 + .06 * h + np.sin(a) * r]) for h, r in [(0, .088), (.25, .066), (.5, .044), (.75, .023), (1, .003)] for a in np.linspace(0, 2 * np.pi, 19)]; p, t = loft([cn[i * 19:(i + 1) * 19] for i in range(5)], False); uvv = np.array([(a / 18, .92 - h) for h in (0, .23, .46, .69, .9) for a in range(19)]); hat('party', 4, [(p, outward(p, t), uvv), ball(HC + [0, .470, .08], .026, 6, 10, (.5, .985))])
ey = J['eye.R____head']; GL = [ey[0] * .98, ey[1] + .002, -.262]; loop = lambda s: [np.array([s * (GL[0] + np.cos(q) * .036), GL[1] + np.sin(q) * .031, GL[2] + .030 * (abs(np.cos(q) * .036 + GL[0]) / .09) ** 2]) for q in np.linspace(0, 2 * np.pi, 19)]
hat('glasses', 5, [T_(loop(s), .0045, m=5) for s in (-1, 1)] + [T_([[-.016, GL[1] + .004, GL[2] + .002], [0, GL[1] + .010, GL[2] - .004], [.016, GL[1] + .004, GL[2] + .002]], .0045, m=5)] + [T_([[s * .086, GL[1] + .006, GL[2] + .030], [s * .118, GL[1] + .010, -.17], [s * .131, GL[1] + .004, -.06]], .0045, m=5) for s in (-1, 1)])
# ---------- eyes and brows
for n, c, mat, l in [('eyes_low-poly', 'eye', 5, 0), ('eyebrows_eyebrow003', 'brow', 7, .004)]: e = proxy(f'proxies/{n}.pack', P0); p = place(e['p'], foot) + [0, 0, -l]; add('eyes' if mat == 5 else 'brows', p, e['t'], cell(e['uv'][e['u']], c), HEAD(len(p)), mat, head=True)
# ---------- hair
def cards(name, f, c, wf=None): # cards of hair, lit as one soft mass
    h = proxy(f'proxies/hair_{f}.pack', P0); p = place(h['p'], foot); t = h['t']; N = normals(p, t); r = p - np.where((p[:, 1] < 2.72)[:, None], np.stack([p[:, 0] * .3, p[:, 1], np.full(len(p), -.02)], 1), HC); r /= np.maximum(np.linalg.norm(r, axis=1, keepdims=True), 1e-9); N = N * np.sign((N * r).sum(1, keepdims=True)) * .35 + r * .65; N /= np.linalg.norm(N, axis=1, keepdims=True); u = h['uv'][h['u']]; x, y, ww_, hh = c; add(name, p, t, np.stack([x + np.clip(u[..., 0], 0, 1) * ww_, y + (1 - np.clip(u[..., 1], 0, 1)) * hh], -1), HEAD(len(p)) if wf is None else wf(p), 8, head=True, n=N)
def longw(p): # it hangs from the head, then follows the shoulders in front and swings behind
    w = np.zeros((len(p), len(XB))); d = np.clip((2.66 - p[:, 1]) / .34, 0, 1); bk = np.clip((p[:, 2] + .02) / .08, 0, 1); f = d * d * (3 - 2 * d); y = np.clip((2.86 - p[:, 1]) / .47, 0, 1) * 3; w[:, B0['head']] = 1 - f; w[:, B0['spine01']] += f * (1 - bk) * .8; w[:, B0['head']] += f * (1 - bk) * .2
    for k in range(3): w[:, B0[f'tail{k + 1}']] += f * bk * np.clip(1 - abs(np.clip(y, .5, 2.5) - (k + .5)), 0, 1)
    return w / w.sum(1, keepdims=True)
cards('short', 'short02', (0, 0, .5, .5)); cards('buncap', 'rehmanpolanski_hair_bun_brown', (.5, 0, .5, .5)); cards('long', 'culturalibre_hair_01', (0, .5, .5, .5), longw)
def solid(name, l, vox, smooth, r, mat=6, wf=HEAD, cut=None): # lumps melted into one skin
    o = 0; me = bpy.data.meshes.new(name); Pp, Tt = [], []
    for p, t, *_ in l: Pp.append(p); Tt.append(t + o); o += len(p)
    me.from_pydata(np.concatenate(Pp).tolist(), [], np.concatenate(Tt).tolist()); ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob); m = ob.modifiers.new('r', 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = vox; m = ob.modifiers.new('s', 'SMOOTH'); m.iterations = smooth; m.factor = .5; decimate(ob, r); p, t, _, _ = from_blender(ob, 1)
    if cut is not None: t = t[~cut(p[t].mean(1))]; v, inv = np.unique(t, return_inverse=True); p = p[v]; t = inv.reshape(-1, 3)
    add(name, p, t, FLAT(p, 'plain'), wf(len(p)) if wf is HEAD else wf(p), mat, head=True)
bc = HC + dirn(np.pi, rd(40)) * .225; hat('bunball', None, [(lambda q: (q[0] * 1, q[1], q[2]))(ball(bc, .074, 9, 16))], 6); a_ = dirn(np.pi, rd(40)); e1 = np.array([1., 0, 0]); e2 = np.cross(a_, e1); hat('tie', 7, [T_([HC + a_ * .178 + (e1 * np.cos(q) + e2 * np.sin(q)) * .047 for q in np.linspace(0, 2 * np.pi, 17)], .012, m=6)])
hl = ring(rd(27), rd(-4), rd(-38)); cur = []
for i in range(520):
    z = rs.uniform(-.55, 1); e = np.arcsin(z); a = i * 2.39996; a = (a + np.pi) % (2 * np.pi) - np.pi; x = float(hl(np.array([a]))[0])
    if e < x: continue
    lift = np.clip((e - x) / .5, .0, 1); s = rs.uniform(.026, .037); cur.append(ball(HC + dirn(a, e) * (rad(np.array([a]), np.array([e]))[0] + .014 + .046 * lift + rs.uniform(0, .018)), s, 6, 9))
print('curls', len(cur)); solid('curls', cur + [shell(hl, lambda u, a: .022, 14)], .010, 1, .13)
# a scarf: one sheet round the head from the edge of the face back, and one from under the chin out over the shoulders
FC = np.array([0, 2.755, -.06]); hv2 = BVHTree.FromPolygons(P.tolist(), b['t'][reg <= 1].tolist()); PH = np.linspace(0, 2 * np.pi, 41); TH = np.linspace(0, 1, 15); th0 = lambda f: rd(35) + rd(3) * np.sin(f) ** 2 - rd(3) * np.cos(f); RR = np.empty((15, 40)); DD_ = np.empty((15, 40, 3))
def blur(a, wrap, n): # smooth, never tighter than the head
    for _ in range(n): l, r = np.roll(a, 1, 1), np.roll(a, -1, 1); a = np.maximum(a, a * .5 + (l + r) * .25) if wrap else a * .5 + (l + r) * .25; u = np.concatenate([a[:1], a[:-1]]); d = np.concatenate([a[1:], a[-1:]]); a = np.maximum(a, a * .5 + (u + d) * .25) if wrap else a * .5 + (u + d) * .25
    return a
for i, u in enumerate(TH):
    for q_, f in enumerate(PH[:-1]):
        th = th0(f) + (np.pi - th0(f)) * u; d = np.array([np.sin(th) * np.sin(f), np.sin(th) * np.cos(f), -np.cos(th)]); h = hv2.ray_cast(Vector(FC + d * .6), Vector(-d))[0]; r = np.linalg.norm(np.array(h) - FC) if h else .15; DD_[i, q_] = d; RR[i, q_] = min(r, .150 if d[1] < -.55 and d[2] > -.6 else .30)
RR = blur(blur(RR, True, 5), False, 2) + .016 + .010 * np.clip(TH * 8, 0, 1)[:, None]; q = [FC + DD_[i] * RR[i][:, None] for i in range(15)]; pi_, ti_ = loft(q); head_ = (pi_, outward(pi_, ti_, FC))
sv = BVHTree.FromPolygons(*[x.tolist() for x in join([(P, b['t'][np.isin(reg, (2, 4))]), (hb['p'], hb['t'])])]); AN = np.linspace(0, 2 * np.pi, 49)[:-1]; SS = np.array([0, .10, .22, .36, .5, .64, .78, .9, 1]); Y = np.empty((9, 48)); XZ = np.empty((9, 48, 2))
for i, u in enumerate(SS):
    XZ[i] = np.stack([np.sin(AN) * (.106 + .164 * u), -.052 + .02 * u + np.cos(AN) * (.112 + .083 * u)], 1)
    for q_ in range(48): h = sv.ray_cast(Vector((XZ[i, q_, 0], 2.62, XZ[i, q_, 1])), Vector((0, -1, 0)))[0]; Y[i, q_] = max(h[1] if h else 2.30, 2.30)
Y = np.maximum(blur(Y, False, 3), Y) + .026; Y[0] = 2.665; Y[1] = np.maximum(Y[1], 2.575); Y[2] = np.maximum(Y[2], 2.53); fo = .009 * np.sin(AN * 6 + .6)[None] * np.clip(SS * 2, 0, 1)[:, None]
p, t = loft([np.stack([XZ[i, :, 0], Y[i] + fo[i], XZ[i, :, 1]], 1) for i in range(9)]); t = t if normals(p, t)[48 * 4:].mean(0)[1] > 0 else t[:, ::-1]; p, t = join([head_, (p, t)])
def hjw(p): w = ext(wts(p)); h = np.clip((p[:, 1] - 2.56) / .1, 0, 1)[:, None]; return w * (1 - h) + HEAD(len(p)) * h
add('hijab', p, t, FLAT(p, 'plain'), hjw(p), 6, head=True)
# a beard along the jaw, under the lower lip and over the mouth
bt = lambda a: np.interp(abs(a), [0, .28, .42, .75, 1.25, 1.5], [rd(-39), rd(-38), rd(-27), rd(-24), rd(-8), rd(0)]); n_, m_ = 9, 30; q, uv = [], []
for i, u in enumerate(np.linspace(0, 1, n_)): A_ = np.linspace(-1.5, 1.5, m_ + 1); e = bt(A_) * (1 - u) + np.interp(abs(A_), [0, .8, 1.5], [rd(-66), rd(-62), rd(-26)]) * u; r = rad(A_, e) + .020 * np.minimum(1, np.minimum(u * 5 + .1, (1 - u) * 4 + .1)) * np.interp(abs(A_), [0, 1.1, 1.5], [1.1, .7, .15]) + .003 * np.sin(A_ * 34 + i) - .002; q.append(HC + dirn(A_, e) * r[:, None])
p, t = loft(q, False); bd = [(p, outward(p, t, HC))]; q = []
for i, u in enumerate(np.linspace(0, 1, 5)): x = np.linspace(-.040, .040, 13); y = 2.7135 - abs(x) * .22 - (u - .5) * .017 * (1 - .4 * (abs(x) / .04) ** 2); z = np.array([hv.ray_cast(Vector((a, c, -1)), Vector((0, 0, 1)))[0].z for a, c in zip(x, y)]); q.append(np.stack([x, y, z - .005 - .012 * np.sin(np.pi * np.clip(u, .10, .90)) * (1 - .5 * (abs(x) / .04))], 1))
p, t = loft(q, False); t = t if normals(p, t)[30][2] < 0 else t[:, ::-1]; bd.append((p, t)); hat('beard', None, [(p, t, np.zeros((len(p), 2))) for p, t in bd], 6)
for q in parts: q['d'] = deltas(q['p']) if q['name'] != 'bag' else None
D['parts'] = parts + NEW; D['hair']['d'] = deltas(D['hair']['p'], True); D['bagd'] = deltas(np.array([[0, J['spine05____head'][1] - .02, .16]]))[0]; pickle.dump(D, open(OUT + 'kit.pkl', 'wb'))
