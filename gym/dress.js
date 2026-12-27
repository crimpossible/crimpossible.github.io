// What the climber is made of and has on. Every piece is part of one of two files with the climber's own bones: climber.bin (what a new player starts in) and kit.bin (the rest of the locker, and the four shapes).
// A new outfit is a new, small model with only the pieces that show, so it costs no more to draw than any other. The four shapes are the same skeleton with a different body round it: hands, feet and every move stay exactly the same.
import * as T from 'three';
import { outfit } from './clothes.mjs';
import { key } from './tailor.mjs';
import { shoeFlat } from './extras.mjs';
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255), lum = c => c[0] * .3 + c[1] * .59 + c[2] * .11, mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), W = () => WARDROBE; // wardrobe.js, on the page
// the skin, hair and hats that show: names in the two files, in the same order as LOOK in wardrobe.js. Clothes are cut by clothes.mjs
export function pieces(l) {
  const scarf = l.hair === 6, own = W().HATS[l.hat][2], hat = own.cover, hair = [['short'], ['hair'], hat ? ['buncap'] : ['buncap', 'bunball', 'tie'], ['curls'], ['long'], [], ['hijab']][l.hair], top = W().TOPS[l.cut][2], low = W().BOTTOMS[l.fit][2];
  return ['head', 'torso', 'arms', 'hands', 'shoeL', 'shoeR', ...(W().ownBag(l) ? ['bag'] : []), 'eyes', low.skin ? 'legs' : 'ankle', ...(top.bare ? ['upper'] : []), ...(own.piece ? [own.piece] : []), ...(l.face === 2 && !scarf ? ['beard'] : []), ...(l.face === 3 ? ['glasses'] : []), 'brows', ...hair];
}
const CARDS = ['brows', 'hair', 'short', 'buncap', 'long']; // drawn with see-through edges, so they come last
const START = { cut: 0, fit: 0, hat: 0, build: 0, hair: 1 }; export const needsKit = l => l.face > 1 || Object.keys(START).some(k => l[k] !== START[k]); // anything but what a new player starts in
export const colours = LOOK => { // the skin, hair and shoes are painted in the colours a new player starts with. These turn them into the others. Clothes have a picture of their own
  const v4 = () => ({ value: new T.Vector4() }), u = { uSkin: v4(), uHair: v4(), uShoe: v4(), uTrim: v4(), uHat: v4(), uKit: v4(), uTopLook: v4(), uLegLook: v4(), uDye: { value: Array.from({ length: 6 }, () => new T.Vector3()) } };
  return { u, set(l) {
    const s = hex(LOOK.skin[l.skin]), h = l.hairc ? mix(hex(LOOK.hairc[l.hairc]), [.25, .2, .3], .12) : [.173, .137, .278], put = (k, c, w = 0) => u[k].value.set(...c, w);
    put('uSkin', l.skin === 3 ? [.376, .18, .125] : s.map(v => v ** 1.35 * (.66 - .12 * lum(s))), l.skin === 3 ? 1 : 1.0 - .55 * lum(s)); put('uHair', h, l.hairc ? 0 : 1); put('uShoe', hex(LOOK.shoes[l.shoes][1]), l.shoes === 0 ? 1 : 0); put('uTrim', hex(W().auto(l, 'shoe2', 1)), l.shoe2 ? 1 : 0); const own = W().HATS[l.hat][2], hc = l.hatc && own.was ? 1 : 0; put('uHat', hc ? hex(LOOK.hatc[l.hatc][1]) : [0, 0, 0], hc ? (own.pale ? 2 : lum(hex(own.was))) : 0); put('uKit', [own.cover ? 1 : 0, l.face === 1 ? 1 : 0, l.hair === 6 ? 1 : 0]);
    put('uTopLook', W().TOPS[l.cut][2].look); put('uLegLook', W().BOTTOMS[l.fit][2].look); const { T: a, L: b } = W().dyes(l); [a.A, a.B, a.C, b.A, b.B, b.C].forEach((c, i) => u.uDye.value[i].set(...hex(c)));
  } };
};
export const FIG = `uniform vec4 uSkin, uHair, uShoe, uTrim, uHat, uKit, uTopLook, uLegLook; uniform vec3 uDye[6]; uniform sampler2D uFlat, uFold; varying vec3 vR; varying vec2 vF;
bool under(vec3 r){ return uKit.x>.5 && r.y>2.800-.30*r.z; } // hair a hat covers
`;
// Every shape was made from a woman's body, chest and all. Shapes 2 and 4 get a flat chest here, and 2 a straighter waist, once, when kit.bin arrives. The front only ever moves back, away from the wall
const step = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); }, FRONT = [[1.6, -.226], [1.9, -.232], [2.08, -.243], [2.2, -.243], [2.3, -.216], [2.4, -.175], [2.5, -.13]];
const flatten = (body, kit) => { kit.h.flat = 1; const D = kit.h.D = Float32Array.from(kit.h.D), s = kit.h.ds;
  for (const [p, skip] of [[kit, 0], [body, kit.h.v]]) { const P = p.g.attributes.position.array; for (let i = 0; i < P.length / 3; i++) { const y = P[i * 3 + 1]; if (y < 1.66 || y > 2.5 || Math.abs(P[i * 3]) > .30) continue; const at = FRONT.findIndex(q => q[0] >= y), [y0, z0] = FRONT[at - 1], [y1, z1] = FRONT[at];
    for (const b of [0, 2]) { const o = (skip + i) * 9 + b * 3, x = P[i * 3] + D[o] * s, over = z0 + (z1 - z0) * (y - y0) / (y1 - y0) + 1.5 * x * x + .025 - P[i * 3 + 2] - D[o + 2] * s; // how far it sticks out past a flat front
      if (over > 0) D[o + 2] += (over - .025 * (1 - Math.exp(-over / .025)) - .12 * over) * step(1.66, 1.84, y) * (1 - step(2.3, 2.5, y)) * (1 - step(.13, .28, Math.abs(P[i * 3]))) / s; if (!b) D[o] += x * .09 * step(1.66, 1.82, y) * (1 - step(1.9, 2.12, y)) / s; } } } };
// packs: climber.bin, and kit.bin once it's here. Gives a model of just what this climber has on
export function makeWardrobe(packs) {
  const smooth = (P, I) => { // which way the surface faces, worked out afresh for another shape
    const at = new Map(), id = new Int32Array(P.length / 3), N = []; for (let i = 0; i < id.length; i++) { const k = key([P[i * 3], P[i * 3 + 1], P[i * 3 + 2]]); let q = at.get(k); if (q === undefined) { at.set(k, q = N.length / 3); N.push(0, 0, 0); } id[i] = q; }
    return Q => { N.fill(0); for (let i = 0; i < I.length; i += 3) { const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3, x = Q[b] - Q[a], y = Q[b + 1] - Q[a + 1], z = Q[b + 2] - Q[a + 2], X = Q[c] - Q[a], Y = Q[c + 1] - Q[a + 1], Z = Q[c + 2] - Q[a + 2], n = [y * Z - z * Y, z * X - x * Z, x * Y - y * X]; for (const v of [a, b, c]) for (let k = 0; k < 3; k++) N[id[v / 3] * 3 + k] += n[k]; } return i => { const q = id[i] * 3, l = Math.hypot(N[q], N[q + 1], N[q + 2]) || 1; return [N[q] / l, N[q + 1] / l, N[q + 2] / l]; }; };
  };
  return look => {
    const l = { ...look }, find = n => { for (const p of packs) { const g = p.h.groups.find(q => q[0] === n); if (g) return { p, g, n }; } return null; }; let list = pieces(l).map(find); if (list.includes(null)) { Object.assign(l, { hair: 1, cut: 0, fit: 0, hat: 0, face: 0 }); list = pieces(l).map(find).filter(Boolean); } // the rest hasn't arrived yet
    list.sort((a, b) => CARDS.includes(a.n) - CARDS.includes(b.n)); const kit = packs.find(p => p.h.D), build = kit ? l.build : 0; if (kit && !kit.h.flat) flatten(packs[0], kit); const span = ({ p, g }) => { const I = p.g.index.array, [, a, n] = g; let lo = 1e9, hi = 0; for (let i = a; i < a + n; i++) { lo = Math.min(lo, I[i]); hi = Math.max(hi, I[i]); } return [lo, hi]; };
    // cloth as loose points, on this climber's body, for clothes.mjs to cut
    const take = n => { const o = find(n), [lo, hi] = span(o), a = o.p.g.attributes, I = o.p.g.index.array, V = []; for (let i = lo; i <= hi; i++) { const p = [0, 1, 2].map(k => a.position.array[i * 3 + k] + (build ? kit.h.D[((o.p === kit ? 0 : kit.h.v) + i) * 9 + (build - 1) * 3 + k] * kit.h.ds : 0)), w = []; for (let k = 0; k < 4; k++) if (a.bw.array[i * 4 + k]) w.push([a.bi.array[i * 4 + k], a.bw.array[i * 4 + k] / 255]); V.push({ p, uv: [a.uv.array[i * 2] / 65535, a.uv.array[i * 2 + 1] / 65535], a: a.ao.array[i * 4], m: a.ao.array[i * 4 + 1], w, k: 0, r: 0 }); } return { V, T: Array.from(I.subarray(o.g[1], o.g[1] + o.g[2]), i => i - lo) }; };
    const M = outfit(l, take, packs[0].h, W()), cn = M.V.length; let nv = 0, ni = 0; const cards = list.find(o => CARDS.includes(o.n)); let ca = 0, cf = 0; for (const o of list) { if (o === cards) { ca = nv; cf = ni; nv += cn; ni += M.T.length; } const [lo, hi] = span(o); Object.assign(o, { lo, hi, at: nv, from: ni }); nv += hi - lo + 1; ni += o.g[2]; } if (!cards) { ca = nv; cf = ni; nv += cn; ni += M.T.length; }
    const g = new T.BufferGeometry(), A = {}, fl = new Float32Array(nv * 2); for (const k in packs[0].g.attributes) { const s = packs[0].g.attributes[k]; A[k] = new s.array.constructor(nv * s.itemSize); g.setAttribute(k, new T.BufferAttribute(A[k], s.itemSize, s.normalized)); } g.setAttribute('fl', new T.BufferAttribute(fl, 2)); const ix = new Uint16Array(ni);
    for (const o of list) { const I = o.p.g.index.array; for (const k in A) { const s = o.p.g.attributes[k], z = s.itemSize; A[k].set(s.array.subarray(o.lo * z, (o.hi + 1) * z), o.at * z); } for (let i = 0; i < o.g[2]; i++) ix[o.from + i] = I[o.g[1] + i] - o.lo + o.at; }
    const F = W().FLAT, onFlat = (q, at, f) => { fl[q * 2] = (at[0] + (f[0] + at[5]) * at[4]) / F.w; fl[q * 2 + 1] = (at[1] + (f[1] + at[6]) * at[4]) / F.h; }, tinted = W().HATS[l.hat][2].piece;
    for (const o of list) for (let q = o.at; q <= o.at + o.hi - o.lo; q++) { if (l.shoe && o.n.startsWith('shoe')) { A.ao[q * 4 + 3] = 17; onFlat(q, F.shoe, shoeFlat([0, 1, 2].map(k => A.position[q * 3 + k]))); } else if (o.n === tinted) A.ao[q * 4 + 3] = 19; }
    M.V.forEach((v, i) => { const q = ca + i, at = F[[0, 'body', v.p[0] < 0 ? 'armL' : 'arm', v.s ? 'legL' : 'leg', 'shoe', 'bag', 'hat'][v.k] || 'body']; A.position.set(v.p, q * 3); for (let k = 0; k < 3; k++) A.normal[q * 4 + k] = v.n[k] * 127; A.uv[q * 2] = v.uv[0] * 65535; A.uv[q * 2 + 1] = v.uv[1] * 65535; A.ao.set([v.a, v.m, 128, v.own ? 19 : v.k > 3 && v.k < 7 ? (v.soft ? 18 : 17) : 1 + v.r + (v.k === 3 || v.k === 7 ? 8 : 0)], q * 4); onFlat(q, at, v.f); let left = 255; v.w.forEach(([j, w], k) => { const b = k === v.w.length - 1 ? left : Math.min(left, Math.round(w * 255)); left -= b; A.bi[q * 4 + k] = j; A.bw[q * 4 + k] = b; }); }); M.T.forEach((t, i) => { ix[cf + i] = t + ca; });
    g.setIndex(new T.BufferAttribute(ix, 1)); const solid = cards ? cards.from : ni; g.addGroup(0, solid, 0); if (cards) g.addGroup(solid, ni - solid, 1);
    if (build) { const P = A.position, was = Float32Array.from(P), turn = smooth(was, ix); for (const o of list) { const D = kit.h.D, s = kit.h.ds, skip = o.p === kit ? 0 : kit.h.v; for (let i = 0; i <= o.hi - o.lo; i++) for (let k = 0; k < 3; k++) P[(o.at + i) * 3 + k] += D[(skip + o.lo + i) * 9 + (build - 1) * 3 + k] * s; }
      const before = turn(was), n0 = Array.from({ length: nv }, (_, i) => before(i)), after = turn(P); for (let i = 0; i < nv; i++) { if (i >= ca && i < ca + cn) continue; const a = after(i), n = [0, 1, 2].map(k => A.normal[i * 4 + k] / 127 + a[k] - n0[i][k]), e = 127 / (Math.hypot(...n) || 1); for (let k = 0; k < 3; k++) A.normal[i * 4 + k] = n[k] * e; } }
    g.userData = { parts: [...list.map(o => [o.n, o.at, o.hi - o.lo + 1]), ['clothes', ca, cn]], cloth: [cf, M.legs, M.T.length, M.tops] }; return g;
  };
}
