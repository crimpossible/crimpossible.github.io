// Makes the outfit: takes the cloth, cuts it to the numbers in wardrobe.js, and lays each point on the flat picture the clothes are painted on.
import { extras } from './extras.mjs';
import { as, cord, body, sleeves, legs, arm, leg, cut, copy, join, hem, patch, push, face, collar, bonesAt } from './tailor.mjs';
const lit = v => Math.min(1, Math.max(0, v)), kindOf = { body: 1, arm: 2, leg: 3 };
// each point's place in the flat picture, in the units wardrobe.js draws in
function lay(M, W, sp) {
  for (const v of M.V) { if (v.k === 1) { let x = -Math.atan2(v.p[0] / .235, -(v.p[2] + .05) / .17) / (2 * Math.PI) * 133; if (x < -33.25) x += 133; v.f = [x, Math.max(.8, 255 - v.p[1] * 100)]; } else if (v.k === 2) { const [t, a] = arm(v.p), y = Math.max(-5, t * 82.5); v.f = [a * W.room('arm', y, sp), y]; } else if (v.k === 3) { const y = Math.max(0, 170 - v.p[1] * 100), [a] = leg(v.p); v.f = [a * W.room('leg', y), y]; } }
  // cloth that crosses the join gets its own points there, so the picture never runs backwards
  const V = M.V, T = M.T, made = new Map(); for (let i = 0; i < T.length; i += 3) { const l = [T[i], T[i + 1], T[i + 2]], k = V[l[0]].k; if (!k) continue; const turn = v => (k === 1 ? 133 : 2 * Math.PI * W.room(k === 2 ? 'arm' : 'leg', v.f[1], sp)), hi = Math.max(...l.map(j => V[j].f[0] / turn(V[j]))); l.forEach((j, e) => { const v = V[j], per = turn(v); if (hi - v.f[0] / per > .5) { let q = made.get(j); if (q === undefined) { made.set(j, q = V.length); V.push({ ...v, f: [v.f[0] + per, v.f[1]] }); } T[i + e] = q; } }); } return M;
}
// left and right legs are painted apart, so the cloth is split down the middle
const halves = M => { const a = cut(M, p => p[0]), b = cut(M, p => -p[0]); for (const v of a.V) v.s = 0; for (const v of b.V) v.s = 1; return join(a, b); };
// l: the look. take(name): cloth or skin from the files, on this climber's body. Gives { skin: names of plain pieces still showing, M: the mesh }
export function outfit(l, take, h, W) {
  bonesAt(Object.fromEntries(['upperarm01', 'lowerarm01', 'wrist', 'upperleg01', 'lowerleg01', 'foot'].map(n => [n + '.R', h.joints[n + '.R']]))); const ids = Object.fromEntries(h.bones.map((n, i) => [n, i])), top = (W.TOPS[l.cut] || W.TOPS[0])[2], low = (W.BOTTOMS[l.fit] || W.BOTTOMS[0])[2], out = [], shirt = take('shirt'), jeans = take('jeans'); 
  // ---- legs
  const tight = () => halves(cut(as(take('leggings'), 3), p => 1.655 - p[1])); let L = low.tight ? tight() : low.raw ? halves(as(jeans, 3)) : legs(halves(as(jeans, 3)), low);
  if (low.split) L = cut(L, p => { const [a, , c] = leg(p); return Math.max(p[1] - (low.hem + .055 * lit(1 - Math.abs(a) / .5)), -1); });
  if (low.turn) { const at = low.hem + low.turn; L = hem(L, .012, 5); const M = lay(copy(L), W); for (const v of M.V) v.m = 4; const t = cut(M, p => at - p[1]); push(t, .012); out.push(hem(as(t, 3, 2), .014, 5)); }
  const legCloth = L; if (!low.tight && !low.turn) L = hem(L, .014, 5); out.push(lay(L, W)); if (low.under === 1) out.push(as(cut(tight(), p => low.hem + .10 - p[1]), 3, 2)); if (low.under === 2) out.push(as(push(cut(tight(), p => low.hem + .06 - p[1]), p => .004 + .0035 * Math.sin(p[1] * 190) + .008 * lit((p[1] - .70) * 20)), 3, 2));
  for (const [k, x, y, w, t, d, r] of low.patch || []) if (k === 'leg') out.push(patch(legCloth === L ? L : lay(legCloth, W), (p, v) => Math.min(v.f[0] - x, x + w - v.f[0], v.f[1] - y, y + t - v.f[1]), d, r));
  // strings at the waist, tied and hanging
  if (low.strings) { const at = lay(legCloth, W); face(at); for (const s of [0, 1]) { const M = cord(at, [[33, 3.2], [30.5, 8], [29.5 - s * 2, 18 + s * 4]], .0065, .006, v => v.s === s), knot = cord(at, [[29.5 - s * 2, 17 + s * 4], [29.2 - s * 2, 20 + s * 4]], .0105, .004, v => v.s === s); out.push(as(M, 3, low.strings), as(knot, 3, low.strings)); } }
  // ---- the top half. mark: where it starts in the list of pieces
  const mark = out.length, bib = [];
  let B = top.raw ? as(shirt, 1) : body(as(shirt, 1), jeans.V.length ? { V: join(copy(legCloth)).V } : jeans, top); lay(B, W); if (top.keep) B = cut(B, (p, v) => top.keep(...v.f)); if (top.gap) B = cut(B, p => Math.max(Math.abs(p[0]) - (top.gap[0] + (top.gap[1] - top.gap[0]) * lit((2.45 - p[1]) / .9)), p[2] + .02));
  const whole = B; B = hem(B, top.puff ? .03 : .013, 5);
  out.push(B); for (const [k, x, y, w, t, d, r] of top.patch || []) out.push(patch(whole, (p, v) => Math.min(v.f[0] - x, x + w - v.f[0], v.f[1] - y, y + t - v.f[1]), d, r));
  if (top.strings) { face(whole); for (const [x, y] of [[-4, 34], [4.6, 39]]) out.push(as(cord(whole, [[x * .8, 5], [x, 20], [x * 1.1, y]], .0075, .012), 1, 2), as(cord(whole, [[x * 1.1, y - 1], [x * 1.12, y + 2.6]], .012, .010), 1, 2)); }
  const sleeve = o => { const M = o.raw ? as(take('sleeve'), 2) : o.len < .4 && top.raw ? as(take('tsleeve'), 2) : sleeves(as(take('sleeve'), 2), o); return lay(M, W, o); };
  if (top.arm) { const M = sleeve(top.arm); out.push(o => hem(M, .012, 5, p => arm(p)[0] > .2)); if (top.arm.roll) out.push(patch(M, (p, v) => arm(p)[0] - (top.arm.len - top.arm.roll), .010, 2)); } if (top.under) out.push(as(sleeves(as(take('sleeve'), 2), top.under), 0, top.under.r));
  if (top.over) { const T = push(as(take('shirt'), 0, 6), -.004); out.push(cut(T, p => p[1] - (top.hem < 1.5 ? 1.60 : 1.57))); }
  if (top.collar) { const M = collar(shirt, ids, { ...top.collar }); if (top.collar.puff) push(M, .006); out.push(top.collar.r ? M : lay(as(M, 1), W)); }
  if (top.hood && l.hair !== 6) { const M = as(take('hood'), 1); push(M, top.hoodOut || .006); for (const v of M.V) { v.p[1] += .01; v.p[2] += (top.ease || 0) * .8; } out.push(lay(M, W)); }
  if (top.belly || top.keep) { const M = push(as(take('shirt'), 0, 4), -.011); out.push(top.belly ? cut(M, p => 1.98 - p[1]) : cut(M, p => p[1] - 1.98)); }
  if (low.bib) { const on = whole, d = .012, f = v => v.f[0], b = patch(on, (p, v) => Math.min(17.5 - .12 * Math.max(0, 70 - v.f[1]) - Math.abs(f(v)), v.f[1] - 38), d, 1), k = patch(on, (p, v) => Math.min(30 - Math.max(0, 84 - v.f[1]) * 1.1 - Math.abs(f(v) - 66.5), v.f[1] - 60), d, 1); const strap = patch(on, (p, v) => { const y = v.f[1], x = f(v), front = x < 33.25, c = front ? 11.5 : 66.5, s = front ? Math.abs(Math.abs(x) - c) : Math.abs(Math.abs(x - 66.5) - Math.max(1, 12 - y * .17)); return Math.min(2.6 - s, front ? 41 - y : 64 - y); }, d + .004, 1), pk = patch(on, (p, v) => Math.min(9 - Math.abs(f(v)), v.f[1] - 47, 62 - v.f[1]), d + .007, 1); for (const M of [b, k, strap, pk]) bib.push(as(M, 7, M === pk ? 2 : 1, 4)); }
  out.splice(mark, 0, ...bib); const M = join(...out.map(x => (typeof x === 'function' ? x() : x))); M.legs = out.slice(0, mark + bib.length).reduce((n, x) => n + x.T.length, 0); const more = extras(l, take, W, ids); M.tops = M.T.length; M.T = M.T.concat(more.T.map(i => i + M.V.length)); M.V = M.V.concat(more.V); for (const v of M.V) if (!v.f) v.f = [0, 0]; face(M); return M;
}
