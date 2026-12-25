# python3 tex_hall.py <b|c> : cleans the baked light, sets the exposure and saves it. python3 tex_hall.py a : pen-and-ink light for A. python3 tex_hall.py mesh : the hall's shape
import sys, struct; from sty import *
k = sys.argv[1]
def fill(a, m): # carry colours out past the edges of each piece, so mips don't pick up black
    A, W = [a * m[..., None]], [m.astype(np.float32)]
    while A[-1].shape[0] > 4: h = A[-1].shape[0] // 2; A.append(cv2.resize(A[-1], (h, h), interpolation=cv2.INTER_AREA)); W.append(cv2.resize(W[-1], (h, h), interpolation=cv2.INTER_AREA))
    c = A[-1] / np.maximum(W[-1], 1e-6)[..., None]
    for a_, w_ in zip(A[-2::-1], W[-2::-1]): u = cv2.resize(c, (a_.shape[1],) * 2, interpolation=cv2.INTER_LINEAR); w = np.clip(w_, 0, 1)[..., None]; c = np.where(w > 0, a_ / np.maximum(w, 1e-6) * np.minimum(1, w * 4) + u * (1 - np.minimum(1, w * 4)), u)
    return c
def filmic(x): x = np.maximum(0, x); return np.clip(x * (2.51 * x + .03) / (x * (2.43 * x + .59) + .14), 0, 1)
if k == 'mesh':
    z = np.load('out/gym_c.npz'); r, idx, names = z['rec'], z['idx'], [str(n) for n in z['names']]; v = np.zeros(len(r), np.dtype([('p', '<i2', 3), ('m', 'u1'), ('q', 'u1'), ('n', 'i1', 4), ('uv', '<u2', 2)])); v['p'] = np.round(r[:, :3] * 1400); v['m'] = r[:, 8]; v['n'][:, :3] = np.round(r[:, 3:6] * 127); v['uv'] = np.round(np.clip(r[:, 6:8], 0, 1) * 65535)
    import json; h = json.dumps(dict(v=len(r), i=int(idx.size), s=1400, names=names), separators=(',', ':')).encode(); h += b' ' * (-(8 + len(h)) % 4); open('out/hall.bin', 'wb').write(struct.pack('<4sI', b'CRMH', len(h)) + h + v.tobytes() + idx.astype('<u2').tobytes())
    e = np.load('out/gym_edges.npy'); q = np.zeros((len(e), 8), '<i2'); q[:, :6] = np.round(e[:, :6] * 1400); q[:, 6] = e[:, 6]; open('out/edges.bin', 'wb').write(q[:, :7].tobytes()); print(len(r), idx.shape, names, len(e))
else:
    a = np.load(f'out/gym_{k}.npy').astype(np.float32)[..., ::-1]; m = (a.sum(2) > 0); print(a.shape, m.mean(), np.percentile(a[m].mean(1), [5, 25, 50, 75, 95, 99]))
    if k == 'c':
        ex = 1.05 / np.percentile(a[m].mean(1), 80) * .5; x = filmic(a * ex) ** (1 / 2.2); g = gray(x)[..., None]; x = np.clip(g + (x - g) * 1.15, 0, 1); x = fill(x, m); y = cv2.fastNlMeansDenoisingColored((x * 255).astype(np.uint8), None, 5, 8, 5, 13).astype(np.float32) / 255; save('out/c_hall.webp', y, 80); cv2.imwrite('../tmp/hall.jpg', cv2.resize(y * 255, (1000, 1000), interpolation=cv2.INTER_AREA))
    if k == 'b':
        ex = 1.05 / np.percentile(a[m].mean(1), 80) * .5; x = filmic(a * ex) ** (1 / 2.2); x = fill(x, m); y = cv2.fastNlMeansDenoisingColored((x * 255).astype(np.uint8), None, 6, 10, 5, 13).astype(np.float32) / 255; y = paint(y, 5, 1.2, .8); save('out/b_hall.webp', y, 80); cv2.imwrite('../tmp/hall.jpg', cv2.resize(y * 255, (1000, 1000), interpolation=cv2.INTER_AREA))
    if k == 'a': # light or no light, softened a touch so the edge can be cut crisply at any size
        g = a.mean(2); g = np.clip(g / np.percentile(g[g > .02], 55), 0, 1); g = G(g, 1.2); x = fill(np.dstack([g] * 3), m)[..., :1]; x = cv2.resize(x, (1024, 1024), interpolation=cv2.INTER_AREA); save('out/a_hall.webp', np.dstack([x] * 3), 78); cv2.imwrite('../tmp/hall.jpg', x * 255)
