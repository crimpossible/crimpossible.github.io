# The crowd's one picture, 8 cells of 512. Photo sources are CC0 (MakeHuman); its logos and web address are painted out here.
import json; from sty import *
A = '/tmp/claude-0/s/264281742879/scratchpad/dl/ara/ara3d-data-1.4.0/package/assets/textures/'; W = json.load(open('out/who.json')); at = np.zeros((1024, 2048, 4), np.float32); at[..., 3] = 1
hx = lambda h: np.array([int(h[i:i + 2], 16) / 255 for i in (5, 3, 1)], np.float32)
def rd(f, w, h, fl=cv2.IMREAD_UNCHANGED):
    for e in ('.jpg', '.png'):
        im = cv2.imread(A + f + e, fl)
        if im is not None: return cv2.resize(im, (w, h), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
TEE = ['#f3e2c2', '#e8735a', '#8ccbe4', '#2c4a7c', '#a8443c', '#cfd3da']; TRIM = ['#a8443c', '#fff1da', '#2c4a7c', '#a9dcf0', '#f3e2c2', '#2c4a7c']; LOGO = [(.558, .167, .06), (.79, .232, .08), (.53, .16, .1), (.79, .235, .08), (.56, .17, .065), (.79, .235, .08)]; HAIR = ['#8a5a34', '#17131c', '#17131c', '#c08a4a', '#1a161f', '#1d1514']
for k, w in enumerate(W):
    x, y = (k % 4) * 512, (k // 4) * 512; n = 1024; s = rd('outfit_' + w['fit'], n, n)[..., :3]; Y, X = np.mgrid[0:n, 0:n] / n
    if LOGO[k]: cx, cy, r = LOGO[k]; m = (((X - cx) ** 2 + (Y - cy) ** 2) < r * r).astype(np.uint8); s = cv2.inpaint((s * 255).astype(np.uint8), m, 6, cv2.INPAINT_TELEA).astype(np.float32) / 255
    s[int(n * .965):, int(n * .7):] = s[5, 5]; hsv = cv2.cvtColor(s, cv2.COLOR_BGR2HSV); H, S, V = hsv[..., 0], hsv[..., 1], hsv[..., 2]; org = G(((H < 45) & (S > .55) & (V > .5)).astype(np.float32), .8); blue = G(((H > 205) & (H < 228) & (S > .58)).astype(np.float32), .8)
    jean = ((Y > .415) & (X < (.72 if k in (0, 3, 5) else .755))) if k in (0, 3, 4, 5) else np.zeros_like(Y, bool); blue[jean] = 0; org[jean] = 0
    if k == 2: blue = G(((Y < .42) | (X > .8)).astype(np.float32), 2); org *= 0
    v = gray(s); tone = np.clip(v / np.maximum(G(v, 30), .1), .75, 1.2) if k != 2 else np.clip(v / .84, .8, 1.05); t = hx(TEE[k]) * tone[..., None]; s = s * (1 - blue[..., None]) + t * blue[..., None]; s = s * (1 - org[..., None]) + hx(TRIM[k]) * org[..., None]
    at[y:y + 307, x:x + 512, :3] = cv2.resize(s, (512, 307), interpolation=cv2.INTER_AREA); sk = rd(f"skin_young_{w['race']}_{w['sex']}", 2048, 2048)[..., :3]; B_ = w['eyes'][2]
    for (a_, b_), x0, y0, ww, h_ in ((B_['face'], 0, 0, 174, 205), (B_['arms'], 174, 0, 82, 102), (B_['back'], 174, 102, 82, 103)): u0, v0 = a_; u1, v1 = b_; du, dv = (u1 - u0) / .96, (v1 - v0) / .96; m_ = np.float32([[du * 2048 / ww, 0, (u0 - .02 * du) * 2048], [0, dv * 2048 / h_, (1 - v1 - .02 * dv) * 2048]]); at[y + 307 + y0:y + 307 + y0 + h_, x + x0:x + x0 + ww, :3] = cv2.warpAffine(G(sk, 1.2), m_, (ww, h_), flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE)
    h = rd('hair_' + w['hair'], 154, 205); g = gray(h[..., :3]); g = g / max(.05, np.percentile(g[h[..., 3] > .5], 88)) if h.shape[2] == 4 else g; at[y + 307:y + 512, x + 256:x + 410, :3] = hx(HAIR[k]) * (.35 + .75 * np.clip(g, 0, 1.3))[..., None]; at[y + 307:y + 512, x + 256:x + 410, 3] = h[..., 3] if h.shape[2] == 4 else 1
    sh = rd('outfit_shoes0%d' % (2 if k % 2 else 5), 102, 205)[..., :3]; at[y + 307:y + 512, x + 410:x + 512, :3] = sh
M = used('out/folk.bin', 1024, 2048, 4); at = wipe(at, M, [((k % 4) * 512 + a, (k // 4) * 512 + b, c, d) for k in range(8) for a, b, c, d in ((0, 0, 512, 307), (0, 307, 174, 205), (174, 307, 82, 102), (174, 409, 82, 103), (256, 307, 154, 205), (410, 307, 102, 205))]).astype(np.float32); np.save('out/folk.npy', at); cv2.imwrite('../tmp/folk.jpg', cv2.resize(at[..., :3] * 255, (1400, 700)))

# faces: eyes, lids, brows and lips drawn where they are on each head, over the paint, so people look like people from across the hall
import struct
b = open('out/folk.bin', 'rb').read(); nh = struct.unpack_from('<I', b, 4)[0]; Hd = json.loads(b[8:8 + nh]); rec = np.frombuffer(b, np.uint8, Hd['v'] * 24, 8 + nh).reshape(-1, 24); pos = rec[:, :6].copy().view('<i2') / Hd['s']; uv = rec[:, 12:16].copy().view('<u2') / 65535.; tri = np.frombuffer(b, '<u2', Hd['i'], 8 + nh + Hd['v'] * 24).reshape(-1, 3)
out = paint(at[..., :3], 4, 1.15, 1); fine = paint(at[..., :3], 2, 1.15, .5); Z = 4
for k, w in enumerate(W):
    g = next(q for q in Hd['groups'] if q[0] == f'{k}face'); T = tri[g[1] // 3:(g[1] + g[2]) // 3]; x, y = (k % 4) * 512, (k // 4) * 512 + 307; hh, ww = 205 * Z, 174 * Z; P = np.full((hh, ww, 3), 99, np.float32); Y, X = np.mgrid[0:hh, 0:ww] + .5
    for t in T:
        q = (uv[t] * [2048, 1024] - [x, y]) * Z; lo, hi = np.floor(q.min(0)).astype(int) - 1, np.ceil(q.max(0)).astype(int) + 2; lo = np.maximum(lo, 0); sy, sx = slice(lo[1], hi[1]), slice(lo[0], hi[0]); d = (q[1, 0] - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (q[1, 1] - q[0, 1])
        if abs(d) < 1e-6: continue
        a1 = ((X[sy, sx] - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (Y[sy, sx] - q[0, 1])) / d; a2 = ((q[1, 0] - q[0, 0]) * (Y[sy, sx] - q[0, 1]) - (X[sy, sx] - q[0, 0]) * (q[1, 1] - q[0, 1])) / d; m = (a1 > -.02) & (a2 > -.02) & (a1 + a2 < 1.02); p = pos[t[0]] + a1[..., None] * (pos[t[1]] - pos[t[0]]) + a2[..., None] * (pos[t[2]] - pos[t[0]]); P[sy, sx][m] = p[m]
    big = cv2.resize(fine[y:y + 205, x:x + 174], (ww, hh), interpolation=cv2.INTER_CUBIC); skin = np.median(big[(abs(P[..., 0]) < .1) & (P[..., 2] < -.1)], 0); E = np.array(w['eyes'][:2]); mid = E.mean(0); hair = hx(HAIR[k]); dark = hair * .55 + .02
    def put(m, c, a=1.): m = np.clip(G(m.astype(np.float32), Z * .35), 0, 1)[..., None] * a; big[:] = big * (1 - m) + np.asarray(c, np.float32) * m
    front = P[..., 2] < mid[2] + .02
    for i, e in enumerate(E):
        sd = np.sign(e[0]); dx, dy = (P[..., 0] - e[0]) * sd, P[..., 1] - e[1]; f = front & (abs(dx) < .12) & (abs(dy) < .13); W_, H_ = .034, .0165; lid = H_ * np.clip(1 - (dx / W_) ** 2, 0, 1) ** .6
        put(f & (abs(dx) < .044) & (abs(dy) < .027), skin * .80, .7); put(f & (abs(dx) < W_) & (dy < lid) & (dy > -lid * .75), [.88, .92, .95]); put(f & (np.hypot(dx, (dy + .001) * 1.02) < .0155) & (dy < lid) & (dy > -lid * .8), [.10, .14, .22] if k in (0, 3) else [.05, .06, .10]); put(f & (np.hypot(dx - .005 * sd, dy - .006) < .0036), [1, 1, 1])
        put(f & (dx > -W_ * 1.05) & (dx < W_ * 1.25) & (abs(dy - lid - .002 - np.clip(dx, 0, 1) * .06) < .0045), [.05, .04, .07]); by = .043 - 6. * (dx - .010) ** 2; th = .0075 * np.clip(1.2 - np.maximum(dx, 0) / .060, .25, 1) * (1.15 if w['sex'] == 'male' else .8); put(f & (dx > -.034) & (dx < .056) & (abs(dy - by) < th), dark, .92)
    # the mouth: the skin picture has lips already, so they only need a line and a little colour
    lx, ly = P[..., 0], P[..., 1] - (mid[1] - .128 * (1.04 if w['sex'] == 'male' else 1)); fr = P[..., 2] < mid[2] - .02; smile = 6.5 * lx ** 2 - .004; put(fr & (abs(lx) < .046) & (abs(ly - smile) < .0035), skin * .28); put(fr & (abs(lx) < .043) & (ly - smile < .012 * (1 - (lx / .045) ** 2)) & (ly - smile > -.017 * (1 - (lx / .045) ** 2)) & (abs(ly - smile) > .003), skin * np.array([.62, .56, .92]), .55)
    out[y:y + 205, x:x + 174] = cv2.resize(big, (174, 205), interpolation=cv2.INTER_AREA)
cv2.imwrite('../tmp/faces.png', np.concatenate([cv2.resize(out[(k // 4) * 512 + 307:(k // 4) * 512 + 512, (k % 4) * 512:(k % 4) * 512 + 256], None, fx=2, fy=2) for k in range(4)], 1) * 255)
save('out/b_folk.webp', np.dstack([out, at[..., 3]]), 74)
