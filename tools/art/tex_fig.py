# The climber's one picture (colour) and its relief, in three treatments. Photo sources are CC0 (MakeHuman). Logos are painted out.
import cv2, numpy as np, sys
A = '/tmp/claude-0/s/264281742879/scratchpad/dl/ara/ara3d-data-1.4.0/package/assets/textures/'; OUT = 'out/'
rs = np.random.RandomState(4)
def rd(f, n, fl=cv2.IMREAD_COLOR): return cv2.resize(cv2.imread(A + f, fl), (n, n), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
def col(h): return np.array([int(h[i:i + 2], 16) / 255 for i in (5, 3, 1)], np.float32)
def noise(n, f, o=4):
    a = np.zeros((n, n), np.float32); w = 0
    for k in range(o): s = max(2, int(f * 2 ** k)); a += cv2.resize(rs.rand(s, s).astype(np.float32), (n, n), interpolation=cv2.INTER_CUBIC) / 2 ** k; w += 1 / 2 ** k
    return a / w
gray = lambda a: cv2.cvtColor(a, cv2.COLOR_BGR2GRAY)
N = 1024
def suit(top='#ff4b3a', printed=True):
    src = rd('outfit_female_casualsuit01.jpg', N); dye = gray(rd('outfit_female_casualsuit01_dye.jpg', N)); h, w = dye.shape
    shirt = np.zeros((h, w), np.uint8); shirt[:int(h * .425)] = 1; shirt[int(h * .555):int(h * .87), int(w * .72):] = 1; bg = (abs(src - src[5, 5]).max(2) < .03)
    # the tee: its own weave, evened out so no logo or stripe is left, then folds drawn as relief
    g = dye.copy(); m = np.zeros((h, w), np.uint8); cv2.circle(m, (int(w * .785), int(h * .235)), int(w * .083), 1, -1); g8 = cv2.inpaint((g * 255).astype(np.uint8), m, 5, cv2.INPAINT_TELEA).astype(np.float32) / 255; g = np.where(m, g8 + (noise(N, 200, 2) - .5) * .05, g); lowf = cv2.GaussianBlur(np.where(bg, .74, g), (0, 0), 25); weave = np.clip(g / np.maximum(lowf, .3), .85, 1.12); weave[(dye > .9) & (shirt > 0)] = 1
    f = np.zeros((h, w), np.float32)
    def fold(pts, r, a):
        q = np.zeros((h * 2, w * 2), np.float32); p = np.array(pts, np.float32) * [w * 2, h * 2]; k = [((1 - t) ** 2 * p[0] + 2 * t * (1 - t) * p[1] + t * t * p[2]) for t in np.linspace(0, 1, 24)]
        for i, c in enumerate(k): cv2.circle(q, (int(c[0]), int(c[1])), max(1, int(r * 2 * np.sin(np.pi * (i + .5) / 24) ** .6)), 1, -1)
        q = cv2.GaussianBlur(q, (0, 0), r * 1.1); return cv2.resize(q, (w, h), interpolation=cv2.INTER_AREA) * a
    # back panel lies on its side: the collar is at x .47, the hem at x .04, armpits near y .07 and .39
    for s in (-1, 1):
        Y = lambda v: .222 + s * v
        for a, b, c, r, k in [((.35, .148), (.31, .1), (.24, .095), 8, 1), ((.355, .135), (.3, .075), (.21, .05), 7, .9), ((.33, .15), (.26, .125), (.17, .12), 7, .8), ((.36, .12), (.35, .07), (.33, .02), 6, .7), ((.4, .1), (.38, .06), (.37, .01), 5, .55), ((.15, .15), (.12, .08), (.11, .0), 8, .9), ((.1, .15), (.08, .1), (.075, .03), 7, .9), ((.19, .15), (.17, .1), (.16, .04), 6, .7), ((.07, .12), (.055, .05), (.06, -.02), 5, .6)]:
            f += fold([(a[0], Y(a[1])), (b[0], Y(b[1])), (c[0], Y(c[1]))], r, k); f += fold([(1 - a[0] + .02, Y(a[1])), (1 - b[0] + .02, Y(b[1])), (1 - c[0] + .02, Y(c[1]))], r, k)
    for y in (.63, .8):
        for x, d in [(.77, .05), (.82, .06), (.9, .05), (.95, .04)]: f += fold([(x, y - .03), (x + .012, y + d * .4), (x - .008, y + d)], 5, .7)
    f = f / (1 + .35 * f)
    C = col(top); base = np.ones((h, w, 3), np.float32) * C * weave[..., None]
    if printed: # three strips of setter's tape across the shoulder blades
        lay = np.zeros((h, w, 4), np.float32)
        for i, (c, a, b) in enumerate([('#fff3d6', -78, 78), ('#a9dcf0', -78, 34), ('#f7c08e', -78, 62)]):
            x0 = int(w * .335) - i * 44; e = [0, 7, 2, 9, 4]; L = [(x0 - 15 + k * 7.5, h * .222 + a + e[k]) for k in range(5)]; R = [(x0 - 15 + k * 7.5, h * .222 + b - e[(k * 3 + i) % 5]) for k in range(5)][::-1]; cv2.fillPoly(lay, [np.round(np.array(L + R)).astype(np.int32)], tuple(col(c).tolist()) + (1.0,), cv2.LINE_AA)
        al = lay[..., 3:]; crack = np.clip((noise(N, 60, 3) - .22) * 9, .55, 1)[..., None]; base = base * (1 - al * crack) + lay[..., :3] * weave[..., None] * al * crack
    jeans = src.copy(); out = np.where(shirt[..., None] > 0, base, jeans); ed = bg & (shirt > 0); return np.clip(out, 0, 1), f * (shirt > 0), shirt, bg
def shoes(n=512, c='#f7c51e'):
    a = np.ones((n, n, 3), np.float32) * col(c); Y = lambda v: int((1 - v / .25) * n); g = noise(n, 90, 3); a *= (.9 + .2 * g)[..., None]
    X = np.arange(n) / n; line = .062 + .05 * np.exp(-((X - .06) / .16) ** 2) + .055 * np.exp(-((X - 1) / .13) ** 2); m = np.zeros((n, n), np.float32); yy = (1 - (np.arange(n) + .5) / n) * .25
    m = np.clip((line[None] - yy[:, None]) / .004, 0, 1); rub = np.array([.105, .095, .09], np.float32) * (.75 + .5 * noise(n, 40, 4))[..., None]; a = a * (1 - m[..., None]) + rub * m[..., None]
    sole = np.clip((.02 - yy[:, None] + 0 * X[None]) / .003, 0, 1)[..., None]; a = a * (1 - sole * .4)
    for x0, x1 in [(.5, .62), (.68, .8)]: # two straps
        q = np.array([[x0 * n, Y(.112)], [x1 * n, Y(.112)], [(x1 + .03) * n, Y(.25)], [(x0 + .03) * n, Y(.25)]], np.int32); k = np.zeros((n, n), np.float32); cv2.fillPoly(k, [q], 1.0, cv2.LINE_AA); a = a * (1 - k[..., None]) + col('#1b1440') * (.85 + .4 * g[..., None]) * k[..., None]; cv2.polylines(a, [q], True, (.75, .7, .66), 1, cv2.LINE_AA)
    top = np.clip((yy[:, None] - .205) / .004, 0, 1)[..., None] * np.ones((1, n, 1), np.float32); a = a * (1 - top) + col('#2a2438') * top; scuff = np.clip((noise(n, 24, 5) - .62) * 6, 0, 1)[..., None] * m[..., None]; return np.clip(a + scuff * .16, 0, 1)
def bag(n=512):
    a = np.ones((n, n, 3), np.float32) * col('#f58d6c'); g = noise(n, 120, 2); Y = lambda v: int((1 - v) * n); a *= (.86 + .28 * g)[..., None]
    a[Y(.6):Y(.46)] = col('#1b1440') * 1.3 * (.8 + .4 * g[Y(.6):Y(.46)])[..., None]; fl = noise(n, 60, 3); a[:Y(.7)] = np.array([.78, .88, .96]) * (.72 + .5 * fl[:Y(.7)])[..., None]; a[:Y(.955)] = [.9, .92, .93]
    for v in (.69, .45, .62): cv2.line(a, (0, Y(v)), (n, Y(v)), (.2, .15, .25), 2)
    for x in range(0, n, 14): cv2.line(a, (x, Y(.42)), (x + 8, Y(.42)), (.85, .95, 1), 2)
    chalk = np.clip((noise(n, 12, 5) - .5) * 4, 0, 1)[..., None]; return np.clip(a * (1 - chalk * .45) + chalk * .45, 0, 1)
def hairpic(c='#20183a'):
    im = cv2.imread(A + 'hair_ponytail01.png', cv2.IMREAD_UNCHANGED); print('hair', im.shape); im = cv2.resize(im, (N, N), interpolation=cv2.INTER_AREA).astype(np.float32) / 255; al = im[..., 3] if im.shape[2] == 4 else np.ones((N, N), np.float32); g = gray(im[..., :3]); g = g / max(.05, np.percentile(g[al > .5], 90)); al[int(N * .955):, int(N * .8):] = 0; return g, al
def photo():
    at = np.zeros((2048, 2048, 4), np.float32); at[..., 3] = 1; sk = rd('skin_young_african_female.jpg', N); s, f, shirt, bg = suit(); at[:N, :N, :3] = sk; at[:N, N:, :3] = s; g, al = hairpic(); at[N:, :N, :3] = (np.array([.105, .06, .065]) * .4 + g[..., None] * np.array([.27, .17, .17])); at[N:, :N, 3] = al
    at[N:N + 512, N:N + 512, :3] = shoes(); at[N:N + 512, N + 512:, :3] = bag(); at[1536:1792, 1024:1280, :3] = rd('eyes_brown.png', 256); br = cv2.resize(cv2.imread(A + 'eyebrows_eyebrow001.png', cv2.IMREAD_UNCHANGED), (256, 256), interpolation=cv2.INTER_AREA).astype(np.float32) / 255; at[1536:1792, 1280:1536, :3] = [.05, .04, .06]; at[1536:1792, 1280:1536, 3] = br[..., 3] if br.shape[2] == 4 else 1
    # relief: jeans from their own map, the tee from its folds, skin and shoes from their own light and dark
    H = np.zeros((2048, 2048), np.float32); H[:N, N:] = f * 9; H[:N, :N] = cv2.GaussianBlur(gray(sk), (0, 0), 1) * 5; H[N:, N:] = cv2.GaussianBlur(gray(at[N:, N:, :3]), (0, 0), 1.2) * 2.5; H[:N, N:] += cv2.GaussianBlur(gray(s), (0, 0), .8) * 1.6
    nx = -cv2.Sobel(H, cv2.CV_32F, 1, 0, ksize=3) / 4; ny = cv2.Sobel(H, cv2.CV_32F, 0, 1, ksize=3) / 4; jn = rd('outfit_female_casualsuit01_normal.jpg', N) * 2 - 1; j = (shirt == 0); nx[:N, N:] = np.where(j, jn[..., 2] * 1.1 + nx[:N, N:] * .5, nx[:N, N:]); ny[:N, N:] = np.where(j, jn[..., 1] * 1.1 + ny[:N, N:] * .5, ny[:N, N:]); return at, nx, ny, f, shirt, bg
if __name__ == '__main__':
    at, nx, ny, f, shirt, bg = photo(); from sty import used, wipe; at = wipe(at, used('out/climber.bin', 2048, 2048, 6), [(0, 0, 1024, 1024), (1024, 0, 1024, 1024), (0, 1024, 1024, 1024), (1024, 1024, 512, 512), (1536, 1024, 512, 512), (1024, 1536, 256, 256), (1280, 1536, 256, 256), (1536, 1536, 512, 512)]).astype(np.float32); np.savez_compressed(OUT + 'photo.npz', at=at, nx=nx, ny=ny, f=f, shirt=shirt, bg=bg); cv2.imwrite(OUT + 'c_fig.webp', (at * 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 82]); nm = np.stack([np.ones_like(nx), ny, nx], -1); L = np.sqrt(nx ** 2 + ny ** 2 + 1); nm = np.stack([1 / L, ny / L, nx / L], -1) * .5 + .5; cv2.imwrite(OUT + 'c_fig_n.webp', (cv2.resize(nm, (1024, 1024), interpolation=cv2.INTER_AREA) * 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 80]); cv2.imwrite('../look/atlas.jpg', cv2.resize((at[..., :3] * at[..., 3:] * 255).astype(np.uint8), (1000, 1000)))
