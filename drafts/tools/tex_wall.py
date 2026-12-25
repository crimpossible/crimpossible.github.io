# The climbing wall's surface, one tileable picture per look. c: red = plywood grain, green = scratches and wear, blue = speckle. a: red = pen grain, green = dry brush, blue = paper tooth. b: red = brush strokes, green = washes, blue = paper
from sty import *
N = 1024; F = np.fft
fx, fy = np.meshgrid(F.fftfreq(N) * N, F.fftfreq(N) * N)
def per(cx, cy, p=1.0, seed=1): # noise that wraps round, with cx and cy blobs across
    r = np.random.RandomState(seed).normal(size=(N, N)); k = np.sqrt((fx / cx) ** 2 + (fy / cy) ** 2); a = np.real(F.ifft2(F.fft2(r) * np.exp(-k * k * .5) + F.fft2(r) * (k > 1) / np.maximum(k, 1) ** (2.2 * p) * .5)); a -= a.mean(); return (a / a.std()).astype(np.float32)
unit = lambda a: np.clip((a - np.percentile(a, 1)) / (np.percentile(a, 99) - np.percentile(a, 1)), 0, 1).astype(np.float32)
def wrapdraw(n, f, seed): # strokes that carry on over the edge
    r = np.random.RandomState(seed); a = np.zeros((N * 3, N * 3), np.float32)
    for _ in range(n): f(a, r, r.randint(N, 2 * N), r.randint(N, 2 * N))
    return sum(a[i * N:(i + 1) * N, j * N:(j + 1) * N] for i in range(3) for j in range(3))
cath = per(3.2, .9, 1.6, 3); warp = per(5, 2, 1, 4) * .06; ring = (cath * .62 + warp); lines = .5 + .5 * np.cos(ring * 6.283 * 3.4); lines = lines ** 2.2; fib = unit(per(330, 4.5, .4, 5)); pore = np.clip((per(420, 26, .1, 6) - 1.7) * 1.4, 0, 1)
grain = unit(.55 * lines * (.6 + .4 * unit(per(4, 2, 1, 8))) + .5 * fib - .35 * pore + .25 * unit(per(5, 1.2, 1, 9)))
def scratch(a, r, x, y): t = r.uniform(-.7, .7) + 1.57 * (r.rand() < .75); l = r.uniform(8, 60); cv2.line(a, (x, y), (int(x + np.cos(t) * l), int(y + np.sin(t) * l)), float(r.uniform(.3, 1)), 1, cv2.LINE_AA)
wear = np.clip(wrapdraw(260, scratch, 3), 0, 1); wear = np.maximum(wear * .8, np.clip((per(7, 7, .6, 12) - .9) * .5, 0, 1)); speck = unit(per(260, 260, .1, 11) * .6 + per(9, 9, .8, 13) * .6)
save('out/c_wall.webp', np.dstack([speck, wear, grain]), 78)
# a: grain as a pen would put it: a few long broken lines that swell and thin
lv = np.abs(((ring * 3.4) % 1) - .5) * 2; thick = .10 + .16 * unit(per(5, 5, 1, 21)); brk = unit(per(3, 14, .7, 22)); pen = np.clip((lv - (1 - thick)) * 14, 0, 1) * np.clip((brk - .42) * 9, 0, 1); dry = np.clip((unit(per(120, 3, .5, 23)) * .6 + unit(per(5, 3, .8, 24)) * .6 - .66) * 7, 0, 1); save('out/a_wall.webp', np.dstack([speck, dry, 1 - pen]), 82)
def dab(a, r, x, y): t = r.normal(1.2, .5); l = r.uniform(20, 80); w = r.randint(8, 26); q = np.zeros_like(a[:1, :1]); cv2.ellipse(a, (x, y), (int(l), w), np.degrees(t), 0, 360, float(r.uniform(.2, 1)), -1, cv2.LINE_AA)
st = np.zeros((N, N), np.float32); r = np.random.RandomState(9); big = np.zeros((N, N), np.float32)
for _ in range(1500): x, y = r.randint(0, N, 2); t = r.normal(1.15, .45); l, w, v = r.uniform(24, 90), r.uniform(6, 20), float(r.uniform(.1, 1)); [cv2.ellipse(big, (int(x + dx), int(y + dy)), (int(l), int(w)), np.degrees(t), 0, 360, v, -1, cv2.LINE_AA) for dx in (-N, 0, N) for dy in (-N, 0, N)]
save('out/b_wall.webp', np.dstack([unit(per(300, 300, .15, 31)), unit(per(3, 3, 1.2, 32)), np.clip(big * .7 + .3 * unit(per(200, 14, .4, 33)), 0, 1)]), 74); cv2.imwrite('../tmp/walls.jpg', np.hstack([cv2.imread(f'out/{k}_wall.webp')[:700, :700] for k in 'abc']))
