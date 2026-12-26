// What the climber is made of and has on. Every piece is part of one of two files with the climber's own bones: climber.bin (what a new player starts in) and kit.bin (the rest of the locker, and the four shapes).
// A new outfit is a new, small model with only the pieces that show, so it costs no more to draw than any other. The four shapes are the same skeleton with a different body round it: hands, feet and every move stay exactly the same.
import * as T from 'three';
const START = ['shirt', 'tsleeve', 'jeans', 'ankle', 'hair'], hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255), lum = c => c[0] * .3 + c[1] * .59 + c[2] * .11, mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
// the names in art.js's LOOK, in the same order
export function pieces(l) {
  const scarf = l.hair === 6, hat = l.hat > 0 && l.hat < 5, hair = [['short'], ['hair'], hat ? ['buncap'] : ['buncap', 'bunball', 'tie'], ['curls'], ['long'], [], ['hijab']][l.hair];
  return ['head', 'torso', 'arms', 'hands', 'shoeL', 'shoeR', 'bag', 'eyes', ...[['shirt', 'tsleeve'], ['shirt', 'upper'], ['shirt', 'sleeve'], ['hbody', 'hsleeve', 'pocket', 'cords', ...(scarf ? [] : ['hood'])]][l.cut], ...[['jeans', 'ankle'], ['shorts', 'legs'], ['leggings', 'ankle'], ['joggers', 'ankle']][l.fit], ...[[], ['beanie'], ['cap'], ['bandana'], ['helmet'], ['party']][l.hat], ...(l.face === 2 && !scarf ? ['beard'] : []), ...(l.face === 3 ? ['glasses'] : []), 'brows', ...hair];
}
const CARDS = ['brows', 'hair', 'short', 'buncap', 'long']; // drawn with see-through edges, so they come last
export const needsKit = l => l.build > 0 || pieces(l).some(n => !['head', 'torso', 'arms', 'hands', 'shoeL', 'shoeR', 'bag', 'eyes', 'brows', ...START].includes(n));
export const colours = LOOK => { // the pictures are painted in the colours a new player starts with. These turn them into the others
  const cloth = c => (lum(c) < .16 ? mix(c, hex('#6d62d8'), .38) : c), v4 = () => ({ value: new T.Vector4() }), u = { uSkin: v4(), uHair: v4(), uTop: v4(), uLeg: v4(), uShoe: v4(), uKit: v4() };
  return { u, set(l) {
    const s = hex(LOOK.skin[l.skin]), h = l.hairc ? mix(hex(LOOK.hairc[l.hairc]), [.25, .2, .3], .12) : [.173, .137, .278], put = (k, c, w = 0) => u[k].value.set(...c, w);
    put('uSkin', l.skin === 3 ? [.376, .18, .125] : s.map(v => v ** 1.35 * (.66 - .12 * lum(s))), l.skin === 3 ? 1 : 1.0 - .55 * lum(s)); put('uHair', h, l.hairc ? 0 : 1); put('uTop', cloth(hex(LOOK.top[l.top][1])), l.print); put('uLeg', l.legs === 1 ? [.224, .376, .51] : cloth(hex(LOOK.legs[l.legs][1])), l.legs === 1 ? 1 : 0); put('uShoe', hex(LOOK.shoes[l.shoes][1]), l.shoes === 0 ? 1 : 0); put('uKit', [l.hat > 0 && l.hat < 5 ? 1 : 0, l.face === 1 ? 1 : 0, l.hair === 6 ? 1 : 0]);
  } };
};
export const FIG = `uniform vec4 uSkin, uHair, uTop, uLeg, uShoe, uKit; varying vec3 vR;
bool under(vec3 r){ return uKit.x>.5 && r.y>2.800-.30*r.z; } // hair a hat covers
`;
// packs: climber.bin, and kit.bin once it's here. Gives a model of just what this climber has on
export function makeWardrobe(packs) {
  const smooth = (P, I) => { // which way the surface faces, worked out afresh for another shape
    const at = new Map(), id = new Int32Array(P.length / 3), N = []; for (let i = 0; i < id.length; i++) { const k = P[i * 3].toFixed(4) + ',' + P[i * 3 + 1].toFixed(4) + ',' + P[i * 3 + 2].toFixed(4); let q = at.get(k); if (q === undefined) { at.set(k, q = N.length / 3); N.push(0, 0, 0); } id[i] = q; }
    return Q => { N.fill(0); for (let i = 0; i < I.length; i += 3) { const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3, x = Q[b] - Q[a], y = Q[b + 1] - Q[a + 1], z = Q[b + 2] - Q[a + 2], X = Q[c] - Q[a], Y = Q[c + 1] - Q[a + 1], Z = Q[c + 2] - Q[a + 2], n = [y * Z - z * Y, z * X - x * Z, x * Y - y * X]; for (const v of [a, b, c]) for (let k = 0; k < 3; k++) N[id[v / 3] * 3 + k] += n[k]; } return i => { const q = id[i] * 3, l = Math.hypot(N[q], N[q + 1], N[q + 2]) || 1; return [N[q] / l, N[q + 1] / l, N[q + 2] / l]; }; };
  };
  return look => {
    const l = { ...look }, find = n => { for (const p of packs) { const g = p.h.groups.find(q => q[0] === n); if (g) return { p, g, n }; } return null; }; let list = pieces(l).map(find); if (list.includes(null)) list = pieces({ ...l, hair: 1, cut: 0, fit: 0, hat: 0, face: 0 }).map(find).filter(Boolean); // the rest hasn't arrived yet
    list.sort((a, b) => CARDS.includes(a.n) - CARDS.includes(b.n)); const kit = packs.find(p => p.h.D), build = kit ? l.build : 0;
    let nv = 0, ni = 0; for (const o of list) { const I = o.p.g.index.array, [, a, n] = o.g; let lo = 1e9, hi = 0; for (let i = a; i < a + n; i++) { lo = Math.min(lo, I[i]); hi = Math.max(hi, I[i]); } Object.assign(o, { lo, hi, at: nv, from: ni }); nv += hi - lo + 1; ni += n; }
    const g = new T.BufferGeometry(), A = {}; for (const k in packs[0].g.attributes) { const s = packs[0].g.attributes[k]; A[k] = new s.array.constructor(nv * s.itemSize); g.setAttribute(k, new T.BufferAttribute(A[k], s.itemSize, s.normalized)); } const ix = new Uint16Array(ni);
    for (const o of list) { const I = o.p.g.index.array; for (const k in A) { const s = o.p.g.attributes[k], z = s.itemSize; A[k].set(s.array.subarray(o.lo * z, (o.hi + 1) * z), o.at * z); } for (let i = 0; i < o.g[2]; i++) ix[o.from + i] = I[o.g[1] + i] - o.lo + o.at; }
    g.setIndex(new T.BufferAttribute(ix, 1)); const cards = list.find(o => CARDS.includes(o.n)), solid = cards ? cards.from : ni; g.addGroup(0, solid, 0); if (cards) g.addGroup(solid, ni - solid, 1);
    if (build) { const P = A.position, was = Float32Array.from(P), turn = smooth(was, ix); for (const o of list) { const D = kit.h.D, s = kit.h.ds, skip = o.p === kit ? 0 : kit.h.v; for (let i = 0; i <= o.hi - o.lo; i++) for (let k = 0; k < 3; k++) P[(o.at + i) * 3 + k] += D[(skip + o.lo + i) * 9 + (build - 1) * 3 + k] * s; }
      const before = turn(was), n0 = Array.from({ length: nv }, (_, i) => before(i)), after = turn(P); for (let i = 0; i < nv; i++) { const a = after(i), n = [0, 1, 2].map(k => A.normal[i * 4 + k] / 127 + a[k] - n0[i][k]), e = 127 / (Math.hypot(...n) || 1); for (let k = 0; k < 3; k++) A.normal[i * 4 + k] = n[k] * e; } }
    g.userData = { parts: list.map(o => [o.n, o.at, o.hi - o.lo + 1]) }; return g;
  };
}
