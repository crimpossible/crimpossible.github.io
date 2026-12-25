from sty import *
z = np.load('out/photo.npz'); at, f, shirt = z['at'], z['f'], z['shirt']; N = 1024
# A: flat colour, pen lines, folds drawn with a brush
fl, L = ink(at[..., :3], 1.3, .5); J = at[:N, N:, :3]; fj, lj = ink(J, 2.2, .3, 3, 2.4, 12); fl[:N, N:] = fj; L[:N, N:] = lj; pen = np.clip((f - .34) * 5, 0, 1) * (1 - np.clip((f - .8) * 0, 0, 1)); g = gray(at[:N, N:, :3]); fold = 1 - pen * .92; L[:N, N:] = np.where(shirt > 0, np.minimum(1, fold), L[:N, N:])
sk, lk = ink(at[:N, :N, :3], 1.6, .40, 3, 1.6, 10); fl[:N, :N] = sk; L[:N, :N] = lk; hv = gray(at[N:, :N, :3]); hv = hv / max(.01, np.percentile(hv[at[N:, :N, 3] > .5], 92)); st = np.clip((G(hv, 1.2) - .72) * 7, 0, 1); fl[N:, :N] = np.array([.13, .055, .075]) + st[..., None] * np.array([.46, .20, .20]); L[N:, :N] = 1
fl[:N, N:] = np.where((shirt > 0)[..., None], G(at[:N, N:, :3], 2.2), fl[:N, N:]); mx = fl.max(2, keepdims=True); fl = np.clip(fl / np.maximum(mx, .02) * np.clip(mx * 1.1, 0, 1), 0, 1); fl[N:, :N] = np.array([.13, .055, .075]) + st[..., None] * np.array([.46, .20, .20])
save('out/a_fig.webp', np.dstack([fl * L[..., None] + (1 - L[..., None]) * np.array([.25, .08, .11]) * .8, at[..., 3]]), 84)
b = paint(at[..., :3], 7, 1.2); b[:N, :N] = paint(at[:N, :N, :3], 5, 1.22, 1.4); eye = slice(1536, 1792); b[eye, 1024:1280] = at[eye, 1024:1280, :3]; b[eye, 1280:1536] = at[eye, 1280:1536, :3]; h = b[N:, :N] * [1.25, 1.1, 1.3]; b[N:, :N] = np.clip(h, 0, 1); save('out/b_fig.webp', np.dstack([b, at[..., 3]]), 82)
cv2.imwrite('../tmp/ab.jpg', np.hstack([cv2.resize(cv2.imread(x)[..., :3], (900, 900), interpolation=cv2.INTER_AREA) for x in ('out/a_fig.webp', 'out/b_fig.webp')]))
