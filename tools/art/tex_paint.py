# The climber's photographs turned into paint: out/photo.npz (from tex_fig.py) in, out/b_fig.webp out
from sty import *
at = np.load('out/photo.npz')['at']; N = 1024; b = paint(at[..., :3], 7, 1.2); b[:N, :N] = paint(at[:N, :N, :3], 5, 1.22, 1.4); eye = slice(1536, 1792); b[eye, 1024:1536] = at[eye, 1024:1536, :3]; b[N:, :N] = np.clip(b[N:, :N] * [1.25, 1.1, 1.3], 0, 1); save('out/b_fig.webp', np.dstack([b, at[..., 3]]), 82)
