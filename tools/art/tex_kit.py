# The locker's colours, added to the climber's picture (out/b_fig.webp, from tex_ab.py), and mop.webp, the hair she can change to. Run after export_fig.py. Photo sources are CC0 (MakeHuman).
import cv2, numpy as np, os, struct, json; from sty import *
A = '/tmp/claude-0/s/264281742879/scratchpad/dl/ara/ara3d-data-1.4.0/package/assets/textures/'; H_ = '/home/user/crimpossible.github.io/gym/files/'; rd = lambda f, n: cv2.resize(cv2.imread(A + f, -1), (n, n), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
col = lambda h: np.array([int(h[i:i + 2], 16) / 255 for i in (5, 3, 1)], np.float32)
def load(f):
    b = open(f, 'rb').read(); n = struct.unpack_from('<I', b, 4)[0]; H = json.loads(b[8:8 + n]); o = 8 + n; v = np.frombuffer(b, np.uint8, H['v'] * 24, o).reshape(-1, 24); UV = v[:, 12:16].copy().view('<u2').astype(np.float32) / 65535; I = np.frombuffer(b, '<u2', H['i'], o + H['v'] * 24); return UV, I, {q[0]: q[1:] for q in H['groups']}
L_ = [load('out/climber.bin'), load('out/kit.bin')]
def mask(names, n, grow=7):
    m = np.zeros((n, n), np.uint8)
    for k in names:
        UV, I, G_ = next(l for l in L_ if k in l[2])
        for q in (UV[I[G_[k][0]:sum(G_[k])].reshape(-1, 3)] * n): cv2.fillConvexPoly(m, np.round(q).astype(np.int32), 1)
    return cv2.dilate(m, np.ones((grow * 2 + 1,) * 2, np.uint8)) > 0
at = cv2.imread('out/b_fig.webp', -1).astype(np.float32) / 255; at = at if at.shape[2] == 4 else np.dstack([at, np.ones(at.shape[:2], np.float32)]); N = 1024
old = mask(['head', 'torso', 'arms', 'hands', 'ankle'], 2048, 3); new = mask(['upper', 'legs'], 2048, 9) & ~old; sk = paint(rd('skin_young_african_female.jpg', N)[..., :3], 5, 1.22, 1.4); k = new[:N, :N]; at[:N, :N, :3][k] = sk[k]
e = rd('eyes_brown.png', 256); at[1536:1792, 1024:1280, :3] = np.clip(e[..., :3] * 1.05, 0, 1); br = rd('eyebrows_eyebrow003.png', 256); at[1536:1792, 1280:1536, :3] = .5; at[1536:1792, 1280:1536, 3] = np.clip(br[..., 3] * 1.5, 0, 1)
at[1792:2048, 1024:1536, :3] = .62 + .3 * (noise(256, 512, 60, 4)[..., None] - .5); at[1792:2048, 1024:1536, 3] = 1
T = 171; hat = np.ones((T * 3, T * 3, 3), np.float32); at[1536:, 1536:, 3] = 1; X = (np.arange(T) / T - .06) / .88; U, V = np.meshgrid(X, X); w = noise(T, T, 300, 3)[..., None] - .5
def tile(i, a): y, x = i // 3 * T, i % 3 * T; hat[y:y + T, x:x + T] = np.clip(a * (1 + w * .22), 0, 1)
base = lambda c: np.ones((T, T, 3), np.float32) * col(c); dim = lambda a, m, k: a * (1 - m[..., None] * k); put = lambda a, m, c: a * (1 - m[..., None]) + col(c) * m[..., None]; ss = lambda x, a, b: np.clip((x - a) / (b - a), 0, 1)
tile(0, dim(dim(dim(base('#f7c51e'), (abs((U * 22) % 1 - .5) > .36).astype(np.float32), .28), (V > .68).astype(np.float32), .10), (abs(V - .68) < .015).astype(np.float32), .45))
tile(1, dim(dim(base('#e2372a'), (abs((U * 6 + .5) % 1 - .5) < .022).astype(np.float32), .45), (V > .95).astype(np.float32), .18))
d = np.minimum.reduce([np.hypot(((U * 9 + (r % 2) * .5) % 1 - .5) / 9 * 2.6, V - (.16 + r * .15)) for r in range(6)]); tile(2, put(base('#19b89a'), 1 - ss(d, .022, .034), '#fff3d6'))
m = np.zeros((T, T), np.float32)
for u in (.10, .24, .40, .60, .76, .90): m = np.maximum(m, 1 - ss(np.hypot((U - u) / .035, (V - .44) / .17), .85, 1.05))
tile(3, put(put(base('#f7f4ee'), m, '#2a2438'), (abs(V - .87) < .035).astype(np.float32), '#ff7a2f'))
z = (V * 5 + abs((U * 9) % 1 - .5) * .9) % 1; tile(4, put(put(base('#f0438f'), (z < .16).astype(np.float32), '#fff3d6'), (V > .955).astype(np.float32), '#f7c51e')); tile(5, base('#2a2438')); tile(6, base('#fff3d6')); tile(7, base('#f0438f')); tile(8, base('#8a8a90'))
at[1536:, 1536:, :3] = cv2.resize(hat, (512, 512), interpolation=cv2.INTER_LINEAR)
put_ = lambda f, a, q: (cv2.imwrite(H_ + f, np.clip(np.round(a * 255), 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, q]), print(f, os.path.getsize(H_ + f))); small = lambda a, n: cv2.resize(a, (n, n), interpolation=cv2.INTER_AREA)
put_('fig.webp', at, 72); put_('fig_s.webp', small(at, 512), 60)
mop = np.zeros((1024, 1024, 4), np.float32)
for f, x, y in [('short02', 0, 0), ('rehmanpolanski_hair_bun_brown', 512, 0), ('culturalibre_hair_01', 0, 512)]:
    a = cv2.imread(A + f'hair_{f}.png', -1).astype(np.float32) / 255; g = gray(a[..., :3]); al = a[..., 3]; g = np.where(al > .1, g, g[al > .5].mean()); g = cv2.resize(g, (512, 512), interpolation=cv2.INTER_AREA); al = cv2.resize(al, (512, 512), interpolation=cv2.INTER_AREA); g = paint(np.repeat(g[..., None], 3, 2), 3, 1, .8)[..., 0]; s = al > .5; g = np.clip(.5 + (g - g[s].mean()) / max(.05, g[s].std()) * .15, .1, 1); mop[y:y + 512, x:x + 512, :3] = g[..., None]; mop[y:y + 512, x:x + 512, 3] = al
from PIL import Image
for f, a, q in [('mop.webp', mop, 55), ('mop_s.webp', small(mop, 256), 50)]: Image.fromarray(np.clip(np.round(a[..., [2, 1, 0, 3]] * 255), 0, 255).astype(np.uint8)).save(H_ + f, quality=q, alpha_quality=50, method=6); print(f, os.path.getsize(H_ + f))
cv2.imwrite('../tmp/f4/fig2.png', cv2.resize(at[..., :3] * 255, (900, 900))); a = at[..., :3]
for k, q in [('skin', ['arms', 'head']), ('tee', ['shirt']), ('jean', ['jeans']), ('hair', ['hair'])]: m = mask(q, 2048, 0) & (at[..., 3] > .5); print(k, np.median(a[m], 0)[::-1].round(3), a[m].mean(0)[::-1].round(3))
q = a[1024:1536, 1024:1536].reshape(-1, 3); print('shoe', q[(q[:, 2] - q[:, 0]) > .5].mean(0)[::-1].round(3))
