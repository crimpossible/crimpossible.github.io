# Reads the CC0 MakeHuman data (ara3d-data) and builds dressed, posed-ready people. numpy only.
import json, struct, gzip, numpy as np, os
A = '/tmp/claude-0/s/264281742879/scratchpad/dl/ara/ara3d-data-1.4.0/package/assets/'
CAT = json.load(open(A + 'catalog.json'))
def pack(f):
    b = gzip.open(A + f, 'rb').read(); n = struct.unpack('<I', b[4:8])[0]; h = json.loads(b[8:8 + n]); D = 8 + n; D += -D % 4 if (8 + n) % 4 else 0
    T = {'Uint32Array': '<u4', 'Uint16Array': '<u2', 'Uint8Array': 'u1', 'Float32Array': '<f4', 'Int32Array': '<i4', 'Int16Array': '<i2'}
    return h['meta'], {a['name']: np.frombuffer(b, T[a['type']], a['length'], D + a['offset']) for a in h['arrays']}
BM, BA = pack('base.pack'); _TM = None
BASE = BA['positions'].reshape(-1, 3).astype(float)
def targets():
    global _TM
    if _TM is None: _TM = pack('targets.pack')
    return _TM
def morph(ws):
    m, a = targets(); P = BASE.copy(); T = m['targets']
    for k, w in ws.items():
        o, n, s = T[k]; sl = slice(o, o + n); idx = np.cumsum(a['idx'][sl].astype(int))
        d = np.stack([(a[c + 'lo'][sl].astype(np.uint16) | (a[c + 'hi'][sl].astype(np.uint16) << 8)).cumsum(dtype=np.uint16).astype(np.int16) * s for c in 'xyz'], 1); P[idx] += d * w
    return P
BONES = [b['name'] for b in BM['bones']]
# 163 bones is far more than a climber needs: fold the face, toes and hand bones into their neighbours
def fold(n):
    b, s = (n[:-2], n[-2:]) if n[-2:] in ('.L', '.R') else (n, '')
    if b.startswith(('levator', 'oculi', 'orbic', 'oris', 'risor', 'special', 'tempor', 'tongue', 'jaw', 'eye')): return 'head'
    if b == 'breast': return 'spine02'
    if b.startswith('toe'): return 'toe' + s
    if b.startswith('metacarpal'): return 'wrist' + s
    if b == 'neck03': return 'neck02'
    return n
KEEP = ['root', 'spine05', 'spine04', 'spine03', 'spine02', 'spine01', 'neck01', 'neck02', 'head'] + [b + s for s in ('.L', '.R') for b in ['pelvis', 'clavicle', 'shoulder01', 'upperarm01', 'upperarm02', 'lowerarm01', 'lowerarm02', 'wrist'] + [f'finger{i}-{j}' for i in range(1, 6) for j in range(1, 4)] + ['upperleg01', 'upperleg02', 'lowerleg01', 'lowerleg02', 'foot', 'toe']]
assert {fold(b) for b in BONES} == set(KEEP), {fold(b) for b in BONES} ^ set(KEEP)
W = np.zeros((len(BASE), len(KEEP)))
_m = np.array([KEEP.index(fold(b)) for b in BONES]); _own = np.repeat(np.arange(len(BASE)), np.diff(BA['wOff'].astype(int))); np.add.at(W, (_own, _m[BA['wBone']]), BA['wVal']); W /= np.maximum(W.sum(1, keepdims=True), 1e-9)
def joints(P): return {k: P[v].mean(0) for k, v in BM['joints'].items()}
def tris(sizes, fv, fu):
    t, u = [], []; i = 0
    for s in sizes:
        q, r = fv[i:i + s], fu[i:i + s]
        t.append((q[0], q[1], q[2])); u.append((r[0], r[1], r[2]))
        if s == 4 and q[3] != q[0]: t.append((q[0], q[2], q[3])); u.append((r[0], r[2], r[3]))
        i += s if s == 4 else s
    return np.array(t, int), np.array(u, int)
def proxy(f, P):
    m, a = pack(f); r = a['refs'].reshape(-1, 3); w = a['weights'].reshape(-1, 3); o = a['offsets'].reshape(-1, 3)
    sc = np.array([abs(P[i][k] - P[j][k]) / d for k, (i, j, d) in enumerate(m['scale'])]) if m.get('scale') else np.ones(3)
    p = (P[r] * w[..., None]).sum(1) + o * sc; wt = (W[r] * w[..., None]).sum(1); wt = np.clip(wt, 0, None); wt /= np.maximum(wt.sum(1, keepdims=True), 1e-9)
    fv = a['faceVerts'].reshape(-1, 4); fu = a['faceUVs'].reshape(-1, 4); t, u = tris(a['faceSizes'] if len(a['faceSizes']) == len(fv) and set(a['faceSizes']) <= {4} else [4] * len(fv), fv.ravel(), fu.ravel())
    ok = (t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2]); return dict(p=p, w=wt, t=t[ok], u=u[ok], uv=a['uvs'].reshape(-1, 2), hide=a['deleteVerts'], refs=r, meta=m)
def body(P):
    fv = BA['faceVerts'].reshape(-1, 4); fu = BA['faceUVs'].reshape(-1, 4); t, u = tris([4] * len(fv), fv.ravel(), fu.ravel()); return dict(p=P, w=W, t=t, u=u, uv=BA['uvs'].reshape(-1, 2), reg=BA['regions'])
