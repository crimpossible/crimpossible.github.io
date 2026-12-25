import cv2, numpy as np
G = lambda a, s: cv2.GaussianBlur(a, (0, 0), s)
gray = lambda a: cv2.cvtColor(a.astype(np.float32), cv2.COLOR_BGR2GRAY)
rs = np.random.RandomState(4)
def noise(h, w, f, o=4):
    a = np.zeros((h, w), np.float32); t = 0
    for k in range(o): a += cv2.resize(rs.rand(max(2, int(h * f * 2 ** k / 1000)), max(2, int(w * f * 2 ** k / 1000))).astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC) / 2 ** k; t += 1 / 2 ** k
    return a / t
def kuwahara(a, r): # paint: each spot takes the calmest quarter around it, so edges stay and the inside becomes strokes
    k = r + 1; g = gray(a); m, v = [], []
    for dx, dy in ((0, 0), (r, 0), (0, r), (r, r)):
        f = lambda x: cv2.blur(x, (k, k), anchor=(dx, dy), borderType=cv2.BORDER_REPLICATE); m.append(f(a)); v.append(f(g * g) - f(g) ** 2)
    b = np.argmin(np.stack(v), 0); return np.take_along_axis(np.stack(m), b[None, ..., None], 0)[0]
def paint(a, r=5, sat=1.12, wob=2.2):
    h, w = a.shape[:2]; nx, ny = noise(h, w, 30, 3) - .5, noise(h, w, 30, 3) - .5; X, Y = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32)); b = cv2.remap(a.astype(np.float32), X + nx * wob * 4, Y + ny * wob * 4, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    b = kuwahara(kuwahara(b, r), max(2, r // 2)); g = gray(b)[..., None]; b = g + (b - g) * sat; st = noise(h, w, 90, 3); return np.clip(b * (.93 + .14 * st[..., None]), 0, 1)
def xdog(a, s=1.1, p=16, eps=.52, phi=14, k=1.6): g = gray(a); d = (1 + p) * G(g, s) - p * G(g, s * k); d = d / max(.02, np.percentile(d, 98)); return np.where(d > eps, 1, 1 + np.tanh(phi * (d - eps)))
def ink(a, s=1.1, eps=.5, tones=3, soft=2.2, p=16): # comic: flat colour in a few steps, pen lines over it
    b = a.astype(np.float32)
    for _ in range(3): b = cv2.bilateralFilter(b, 7, .09, 4)
    g = gray(b); lo = np.maximum(G(g, 40), .04); r = np.clip(g / lo, .3, 1.8); q = (np.round(r * soft) / soft); flat = b / np.maximum(g, .02)[..., None] * (lo * (.35 * r + .65 * q))[..., None]; L = np.clip(xdog(a, s, p, eps), 0, 1); return np.clip(flat, 0, 1), L.astype(np.float32)
def save(f, a, q=82): cv2.imwrite(f, np.clip(np.round(a * 255), 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, q])
def used(binf, h, w, grow=5): # which parts of the picture any triangle really uses; the rest is wiped
    import struct, json
    b = open(binf, 'rb').read(); n = struct.unpack_from('<I', b, 4)[0]; H = json.loads(b[8:8 + n]); o = 8 + n; v = np.frombuffer(b, np.uint8, H['v'] * 24, o).reshape(-1, 24); uv = v[:, 12:16].copy().view('<u2').astype(np.float32) / 65535 * [w, h]; t = np.frombuffer(b, '<u2', H['i'], o + H['v'] * 24).reshape(-1, 3); m = np.zeros((h, w), np.uint8)
    for q in uv[t]: cv2.fillConvexPoly(m, np.round(q).astype(np.int32), 1)
    return cv2.dilate(m, np.ones((grow * 2 + 1,) * 2, np.uint8))
def wipe(a, m, cells): # fill what's not used with the average of what is, softly, so nothing bleeds in at a distance
    a = a.copy()
    for x, y, w, h in cells:
        q = a[y:y + h, x:x + w, :3]; k = m[y:y + h, x:x + w] > 0
        if k.any(): f = k.astype(np.float32); b = G(q * f[..., None], 12) / np.maximum(G(f, 12), 1e-4)[..., None]; far = G(f, 12) < .01; b[far] = q[k].mean(0); q[~k] = b[~k]
        else: q[:] = 0
    return a
