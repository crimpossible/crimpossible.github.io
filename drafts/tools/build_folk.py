# blender -b -P build_folk.py : six gym-goers, light enough to draw all together
import sys; sys.path[:0] = ['/tmp/claude-0/s/264281742879/scratchpad/work']
import bpy, numpy as np, json
from mh import *
import mh; exec(open('/tmp/claude-0/s/264281742879/scratchpad/work/build_fig.py').read().split("bpy.ops.wm.read_factory")[0].split("OUT = ")[1].join(['OUT = ', '']))
src = open('/tmp/claude-0/s/264281742879/scratchpad/work/export_fig.py').read(); exec('import struct\n' + src[src.index('def write('):src.index("if __name__")]); exec(src[src.index('def weld('):src.index("h = D['hair']")])
from mathutils.bvhtree import BVHTree
from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True)
FB = [k for k in KEEP if not k.startswith('finger')]; FI = np.array([FB.index(k if not k.startswith('finger') else 'wrist' + k[-2:]) for k in KEEP])
def fold2(w): o = np.zeros((len(w), len(FB))); [np.add.at(o, (slice(None), FI[i]), w[:, i]) for i in range(len(KEEP))]; return o
WHO = [ # race, sex, muscle, outfit, hair, extra
 ('caucasian', 'male', .4, 'male_casualsuit04', 'short02'), ('asian', 'female', .4, 'female_casualsuit02', 'bob01'), ('african', 'male', .7, 'male_casualsuit06', 'short04'),
 ('caucasian', 'female', .5, 'female_sportsuit01', 'braid01'), ('asian', 'male', .5, 'male_casualsuit02', 'short03'), ('african', 'female', .4, 'female_casualsuit01', 'afro01')]
parts, people = [], []; g = np.random.RandomState(2).normal(size=(20, 3)); g /= np.linalg.norm(g, axis=1, keepdims=True)
for k, (race, sex, mus, fit, hair) in enumerate(WHO):
    P0 = morph({f'macrodetails/{race}-{sex}-young': 1, f'macrodetails/universal-{sex}-young-maxmuscle-averageweight': mus, f'macrodetails/universal-{sex}-young-averagemuscle-averageweight': 1 - mus}); H = np.ptp(P0[np.unique(BA['faceVerts'])][:, 1]); mh_s = 2.97 / H * (1.04 if sex == 'male' else .97)
    S = mh_s; foot = P0[np.unique(BA['faceVerts'])][:, 1].min() * S; place = lambda p, f=foot, S=S: (p * S * [-1, 1, -1]) - [0, f, 0]; J = {n: place(v[None])[0] for n, v in joints(P0).items()}
    x, y = (k % 4) * .25, (k // 4) * .5; cel = lambda uv, c: np.stack([x + (np.clip(uv[..., 0], 0, 1) * c[2] + c[0]) * .25, y + ((1 - np.clip(uv[..., 1], 0, 1)) * c[3] + c[1]) * .5], -1); mine = []
    low = proxy('proxies/body_%s.pack' % ('female1605' if sex == 'female' else 'male1591'), P0); suit = proxy(f'proxies/outfit_{fit}.pack', P0); p = low['p']; c = p[low['t']].mean(1); head = c[:, 1] > J['neck01____head'][1] / S + foot / S - .15; arm = abs(c[:, 0]) > (abs(joints(P0)['upperarm02.L____head'][0]) - (.2 if 'suit05' in fit else -.35 if 'suit04' in fit else 0)); arm &= c[:, 1] > 0; arm |= (c[:, 1] < joints(P0)['lowerleg01.L____head'][1] + 1.6) & (c[:, 1] > joints(P0)['foot.L____head'][1]) if 'casualsuit02' in fit and sex == 'female' else False
    for nm, q, r in [('skin', low, .72), ('suit', suit, min(.8, 1500 / len(suit['t']))), ('hair', proxy(f'proxies/hair_{hair}.pack', P0), .22), ('shoe', proxy('proxies/shoes_shoes0%d.pack' % (2 if k % 2 else 5), P0), .10)]:
        t, u = q['t'], q['uv'][q['u']]
        if nm == 'skin': t, u = t[head | arm], u[head | arm]
        ob = decimate(to_blender(nm, place(q['p']), t, q['w'] if nm != 'hair' else np.eye(len(KEEP))[[KEEP.index('head')] * len(q['p'])]), r); me = ob.data; l = me.uv_layers.new(); l.data.foreach_set('uv', u.reshape(-1, 2).ravel().astype('f')); pp, tt, ww, uu = from_blender(ob, len(KEEP)); tt = tt; v, inv = np.unique(tt, return_inverse=True); pp, ww, tt = pp[v], ww[v], inv.reshape(-1, 3)
        mine.append(weld(nm, pp, tt, cel(uu, {'skin': (0, .6, .5, .4), 'suit': (0, 0, 1, .6), 'hair': (.5, .6, .3, .4), 'shoe': (.8, .6, .2, .4)}[nm]), fold2(ww), k))
        if nm == 'hair': n = mine[-1]; r_ = n['p'] - [0, J['head____head'][1] + .1, -.04]; r_ /= np.linalg.norm(r_, axis=1, keepdims=True); n['n'] = r_
    o = 0; AP, AT = [], []
    for q in mine: AP.append(q['p']); AT.append(q['t'] + o); o += len(q['p'])
    bvh = BVHTree.FromPolygons(np.concatenate(AP).tolist(), np.concatenate(AT).tolist())
    for q in mine: q['ao'] = np.array([np.mean([1 if bvh.ray_cast(Vector(a + n * .02), Vector(d if d @ n > 0 else -d), .5)[0] is None else .25 for d in g]) for a, n in zip(q['p'], q['n'])]); q['name'] = f'{k}{q["name"]}'
    parts += mine; people.append({n[:-8]: v.round(4).tolist() for n, v in J.items() if n.endswith('____head') and (n[:-8] in FB or n.startswith('toe3-1') or n.startswith(('finger2-1', 'finger3-1', 'finger5-1', 'finger3-3')) or n.startswith('finger'))}); people[-1].update({n[:-8] + '^': J[n].round(4).tolist() for n in J if n.endswith('____tail') and n.startswith('finger') and '-3.' in n}); print(k, sum(len(q['p']) for q in mine), sum(len(q['t']) for q in mine), flush=True)
write(OUT + 'folk.bin', parts, {}, FB, {'people': people})
json.dump([dict(sex=s, race=r, fit=f, hair=h) for r, s, _, f, h in WHO], open(OUT + 'who.json', 'w'))
