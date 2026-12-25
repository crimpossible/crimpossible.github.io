# The crowd's one picture, 8 cells of 512. Photo sources are CC0 (MakeHuman); its logos and web address are painted out here.
import json; from sty import *
A = '/tmp/claude-0/s/264281742879/scratchpad/dl/ara/ara3d-data-1.4.0/package/assets/textures/'; W = json.load(open('out/who.json')); at = np.zeros((1024, 2048, 4), np.float32); at[..., 3] = 1
hx = lambda h: np.array([int(h[i:i + 2], 16) / 255 for i in (5, 3, 1)], np.float32)
def rd(f, w, h, fl=cv2.IMREAD_UNCHANGED):
    for e in ('.jpg', '.png'):
        im = cv2.imread(A + f + e, fl)
        if im is not None: return cv2.resize(im, (w, h), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
TEE = ['#f3e2c2', '#e8735a', '#8ccbe4', '#2c4a7c', '#a8443c', '#cfd3da']; TRIM = ['#a8443c', '#fff1da', '#2c4a7c', '#a9dcf0', '#f3e2c2', '#2c4a7c']; LOGO = [(.558, .167, .06), (.79, .232, .08), (.53, .16, .1), None, (.56, .17, .065), (.79, .235, .08)]; HAIR = ['#8a5a34', '#17131c', '#17131c', '#c08a4a', '#1a161f', '#1d1514']
for k, w in enumerate(W):
    x, y = (k % 4) * 512, (k // 4) * 512; n = 1024; s = rd('outfit_' + w['fit'], n, n)[..., :3]; Y, X = np.mgrid[0:n, 0:n] / n
    if LOGO[k]: cx, cy, r = LOGO[k]; m = (((X - cx) ** 2 + (Y - cy) ** 2) < r * r).astype(np.uint8); s = cv2.inpaint((s * 255).astype(np.uint8), m, 6, cv2.INPAINT_TELEA).astype(np.float32) / 255
    s[int(n * .965):, int(n * .7):] = s[5, 5]; hsv = cv2.cvtColor(s, cv2.COLOR_BGR2HSV); H, S, V = hsv[..., 0], hsv[..., 1], hsv[..., 2]; org = G(((H < 45) & (S > .55) & (V > .5)).astype(np.float32), .8); blue = G(((H > 205) & (H < 228) & (S > .58)).astype(np.float32), .8)
    jean = ((Y > .415) & (X < (.72 if k in (0, 5) else .755))) if k in (0, 4, 5) else np.zeros_like(Y, bool); blue[jean] = 0; org[jean] = 0
    if k == 2: blue = G(((Y < .42) | (X > .8)).astype(np.float32), 2); org *= 0
    v = gray(s); tone = np.clip(v / np.maximum(G(v, 30), .1), .75, 1.2) if k != 2 else np.clip(v / .84, .8, 1.05); t = hx(TEE[k]) * tone[..., None]; s = s * (1 - blue[..., None]) + t * blue[..., None]; s = s * (1 - org[..., None]) + hx(TRIM[k]) * org[..., None]
    if k == 3: s = np.where((s.max(2) > .85)[..., None] & (Y > .42)[..., None], hx('#e8735a'), s)
    at[y:y + 307, x:x + 512, :3] = cv2.resize(s, (512, 307), interpolation=cv2.INTER_AREA); at[y + 307:y + 512, x:x + 256, :3] = rd(f"skin_young_{w['race']}_{w['sex']}", 256, 205)[..., :3]
    h = rd('hair_' + w['hair'], 154, 205); g = gray(h[..., :3]); g = g / max(.05, np.percentile(g[h[..., 3] > .5], 88)) if h.shape[2] == 4 else g; at[y + 307:y + 512, x + 256:x + 410, :3] = hx(HAIR[k]) * (.35 + .75 * np.clip(g, 0, 1.3))[..., None]; at[y + 307:y + 512, x + 256:x + 410, 3] = h[..., 3] if h.shape[2] == 4 else 1
    sh = rd('outfit_shoes0%d' % (2 if k % 2 else 5), 102, 205)[..., :3]; at[y + 307:y + 512, x + 410:x + 512, :3] = sh
M = used('out/folk.bin', 1024, 2048, 4); at = wipe(at, M, [((k % 4) * 512 + a, (k // 4) * 512 + b, c, d) for k in range(8) for a, b, c, d in ((0, 0, 512, 307), (0, 307, 256, 205), (256, 307, 154, 205), (410, 307, 102, 205))]).astype(np.float32); np.save('out/folk.npy', at); cv2.imwrite('../tmp/folk.jpg', cv2.resize(at[..., :3] * 255, (1400, 700)))
save('out/c_folk.webp', at, 80); f, L = ink(at[..., :3], .9, .36, 3); f = f / np.maximum(f.max(2, keepdims=True), .02) * np.clip(f.max(2, keepdims=True) * 1.12, 0, 1); save('out/a_folk.webp', np.dstack([f * (L * .85 + .15)[..., None], at[..., 3]]), 80); save('out/b_folk.webp', np.dstack([paint(at[..., :3], 4, 1.15, 1), at[..., 3]]), 80)
