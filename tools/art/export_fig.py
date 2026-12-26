# blender's python: tail weights, chalk bag, built-in shade, then one compact file
import sys; sys.path[:0] = ['/tmp/claude-0/s/264281742879/scratchpad/work']
import numpy as np, pickle, json, struct
from mathutils.bvhtree import BVHTree
from mathutils import Vector
OUT = '/tmp/claude-0/s/264281742879/scratchpad/work/out/'; D = pickle.load(open(OUT + 'fig.pkl', 'rb')); XB, J, parts, CELL = D['XB'], D['J'], D['parts'], D['CELL']; B = {n: i for i, n in enumerate(XB)}
def normals(p, t):
    n = np.zeros_like(p); f = np.cross(p[t[:, 1]] - p[t[:, 0]], p[t[:, 2]] - p[t[:, 0]]); [np.add.at(n, t[:, c], f) for c in range(3)]; return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)
def weld(name, p, t, uvt, w, mat, N=None):
    key = {}; vi = []; uv = []; tt = np.empty_like(t)
    for a in range(len(t)):
        for c in range(3):
            k = (int(t[a, c]), round(float(uvt[a, c, 0]), 4), round(float(uvt[a, c, 1]), 4)); i = key.get(k)
            if i is None: i = key[k] = len(vi); vi.append(k[0]); uv.append(uvt[a, c])
            tt[a, c] = i
    N = normals(p, t) if N is None else N; return dict(name=name, p=p[vi], n=N[vi], uv=np.array(uv), w=w[vi], t=tt, mat=mat)
h = D['hair']; root = D['root']; p, t = h['p'], h['t']; tail = np.zeros(len(p), bool)
for r in np.unique(root): q = p[root == r]; tail[root == r] = q[:, 1].min() < 2.5
KY, L = 2.86, .47; u = np.clip((KY - p[:, 1]) / L, 0, 1) * 3; w = np.zeros((len(p), len(XB))); w[~tail, B['head']] = 1
for k in range(3): w[tail, B[f'tail{k+1}']] = np.clip(1 - abs(u[tail] - (k + .5)), 0, 1)
i = tail & (u < .5); w[i, B['tail1']] = 1; i = tail & (u > 2.5); w[i, B['tail3']] = 1; w /= w.sum(1, keepdims=True)
# strand cards are lit as one soft mass, not one by one
c = np.array([0, 2.80, -.04]); N = normals(p, t); round_ = p - np.where(tail[:, None], np.stack([np.zeros(len(p)), p[:, 1], np.full(len(p), .12)], 1), c); round_ /= np.maximum(np.linalg.norm(round_, axis=1, keepdims=True), 1e-9); N = N * np.sign((N * round_).sum(1, keepdims=True)) * .35 + round_ * .65; N /= np.linalg.norm(N, axis=1, keepdims=True)
parts.append(weld('hair', p, t, h['uvt'], w, 3, N))
# chalk bag: a cloth cup with a fleece lip, hung at the back of the waist
prof = [(.002, -.20), (.06, -.2), (.082, -.185), (.09, -.12), (.09, -.03), (.098, -.02), (.106, 0), (.1, .022), (.085, .02), (.078, 0), (.07, -.05), (.002, -.06)]; vv = [.0, .06, .12, .4, .7, .72, .8, .9, .95, .97, 1, 1]; n = 18; c = np.array([0, J['spine05____head'][1] - .02, .215]); P = []; UV = []
for (r, y), v in zip(prof, vv):
    for a in range(n + 1): an = a / n * 2 * np.pi; P.append(c + [np.sin(an) * r, y, np.cos(an) * r * .9]); UV.append((a / n, v))
P, UV = np.array(P), np.array(UV); T = []
for i in range(len(prof) - 1):
    for a in range(n): q = i * (n + 1) + a; T += [(q, q + 1, q + n + 1), (q + 1, q + n + 2, q + n + 1)]
T = np.array(T); x, y, ww, hh = CELL['bag']; uv = np.stack([x + UV[:, 0] * ww, y + (1 - UV[:, 1]) * hh], 1); w = np.zeros((len(P), len(XB))); w[:, B['bag']] = 1; N = normals(P, T); 
for i in range(len(prof)): a, b = i * (n + 1), i * (n + 1) + n; N[a] = N[b] = (N[a] + N[b]) / np.linalg.norm(N[a] + N[b])
parts.append(dict(name='bag', p=P, n=N, uv=uv, w=w, t=T, mat=2))
# the shade that never changes: creases, under the hem, behind the hair
solid = [q for q in parts if q['name'] not in ('hair',)]; o = 0; AP, AT = [], []
for q in solid: AP.append(q['p']); AT.append(q['t'] + o); o += len(q['p'])
bvh = BVHTree.FromPolygons(np.concatenate(AP).tolist(), np.concatenate(AT).tolist()); rs = np.random.RandomState(3); g = rs.normal(size=(40, 3)); g /= np.linalg.norm(g, axis=1, keepdims=True)
for q in parts:
    ao = np.empty(len(q['p']))
    for i, (p, n) in enumerate(zip(q['p'], q['n'])):
        o_ = Vector(p + n * .012); k = 0; m = 0
        for d in g:
            e = float(d @ n); d = d if e > 0 else -d; e = abs(e); m += e; hit = bvh.ray_cast(o_, Vector(d), .45)
            if hit[0] is None: k += e
            else: k += e * min(1, hit[3] / .45) * .7
        ao[i] = k / m
    q['ao'] = ao; print(q['name'], len(q['p']), len(q['t']), ao.min().round(2), ao.mean().round(2))
def write(path, parts, joints, bones, extra={}):
    # verts: 24 bytes each. pos i16x3 (mm/8), ao u8, part u8, normal i8x3 pad, uv u16x2, bone u8x4, weight u8x4
    nv = sum(len(q['p']) for q in parts); rec = np.zeros(nv, np.dtype([('p', '<i2', 3), ('ao', 'u1'), ('m', 'u1'), ('n', 'i1', 4), ('uv', '<u2', 2), ('b', 'u1', 4), ('w', 'u1', 4)])); idx = []; o = 0; groups = []; SC = 9000
    for q in parts:
        k = len(q['p']); r = rec[o:o + k]; r['p'] = np.round(q['p'] * SC); r['ao'] = np.clip(q['ao'] * 255, 0, 255); r['m'] = q['mat']; r['n'][:, :3] = np.round(q['n'] * 127); r['uv'] = np.round(np.clip(q['uv'], 0, 1) * 65535); s = np.argsort(-q['w'], 1)[:, :4]; w = np.take_along_axis(q['w'], s, 1); w /= w.sum(1, keepdims=True); wi = np.round(w * 255).astype(int); wi[:, 0] += 255 - wi.sum(1); r['b'] = s; r['w'] = wi; groups.append([q['name'], sum(len(i) for i in idx) * 3, len(q['t']) * 3]); idx.append(q['t'] + o); o += k
    I = np.concatenate(idx).astype('<u2'); assert nv < 65536; h = json.dumps(dict(v=nv, i=I.size, s=SC, groups=groups, bones=bones, joints=joints, **extra), separators=(',', ':')).encode(); h += b' ' * (-(8 + len(h)) % 4)
    open(path, 'wb').write(struct.pack('<4sI', b'CRMP', len(h)) + h + rec.tobytes() + I.tobytes()); print(path, nv, 'verts', I.size // 3, 'tris')
if __name__ == '__main__':
    solid = [q for q in parts if q['name'] != 'hair'] + [q for q in parts if q['name'] == 'hair']
    keep = {k[:-8]: v.round(4).tolist() for k, v in J.items() if k.endswith('____head') and (k[:-8] in XB or k.startswith('toe3-1'))}; tails = {k[:-8]: J[k].round(4).tolist() for k in J if k.endswith('____tail') and k.startswith('finger') and '-3.' in k}
    write(OUT + 'climber.bin', solid, dict(keep, **{k + '^': v for k, v in tails.items()}, bag=c.round(4).tolist() if 0 else [0, float(J['spine05____head'][1] - .02), .215], knot=[0, KY, .11]), XB)
