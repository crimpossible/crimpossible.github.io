// Cuts clothes. Every garment starts as cloth the climber already has (the shirt, its sleeves, the trousers, or skin under them), which is cut, let out, hung and hemmed here. So a garment is a few numbers, it costs nothing to download, and it fits all four shapes, because it's hung on the body it's for.
// A mesh is { V: points, T: triangles }. A point: p place, uv its spot in the painted pictures, a shade, m paint, w bones, k kind (0 none, 1 body, 2 arm, 3 leg), r what colours it (0 the print, 1 main, 2 second, 3 accent, 4 skin, 5 lining, 6 the T-shirt under it), n which way it faces.
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), st = (a, b, v) => { const t = cl((v - a) / (b - a)); return t * t * (3 - 2 * t); }, mx = (a, b, t) => a + (b - a) * t;
const vec = (a, b, t) => [mx(a[0], b[0], t), mx(a[1], b[1], t), mx(a[2], b[2], t)], key = p => (Math.round(p[0] * 8e3) + 32768) * 4294967296 + (Math.round(p[1] * 8e3) + 32768) * 65536 + Math.round(p[2] * 8e3) + 32768; // the same place, the same number
const bones = (a, b, t) => { const m = new Map(); for (const [l, k] of [[a, 1 - t], [b, t]]) for (const [j, w] of l) m.set(j, (m.get(j) || 0) + w * k); const o = [...m].sort((x, y) => y[1] - x[1]).slice(0, 4), s = o.reduce((s, x) => s + x[1], 0) || 1; return o.map(x => [x[0], x[1] / s]); };
const between = (a, b, t) => ({ ...a, p: vec(a.p, b.p, t), uv: [mx(a.uv[0], b.uv[0], t), mx(a.uv[1], b.uv[1], t)], a: mx(a.a, b.a, t), w: bones(a.w, b.w, t), n: a.n && b.n && vec(a.n, b.n, t), ...(a.f && b.f && Math.abs(a.f[0] - b.f[0]) < 40 && { f: [mx(a.f[0], b.f[0], t), mx(a.f[1], b.f[1], t)] }) });
export const copy = M => ({ V: M.V.map(v => ({ ...v, p: [...v.p] })), T: M.T.slice() });
export const join = (...l) => { const o = { V: [], T: [] }; for (const M of l) if (M) { const n = o.V.length; for (const v of M.V) o.V.push(v); for (const i of M.T) o.T.push(i + n); } return o; };
export const as = (M, k, r = 0, m) => { for (const v of M.V) { v.k = k; v.r = r; if (m !== undefined) v.m = m; } return M; };
// each triangle becomes four
export function fine(M) {
  const V = [...M.V], T = [], E = new Map(), mid = (a, b) => { const k = a < b ? a * 65536 + b : b * 65536 + a; let i = E.get(k); if (i === undefined) { i = V.length; V.push(between(V[a], V[b], .5)); E.set(k, i); } return i; };
  for (let i = 0; i < M.T.length; i += 3) { const [a, b, c] = [M.T[i], M.T[i + 1], M.T[i + 2]], d = mid(a, b), e = mid(b, c), f = mid(c, a); T.push(a, d, f, d, b, e, f, e, c, d, e, f); } return { V, T };
}
// keeps the cloth where f(point) is above 0, with a clean edge
export function cut(M, f) {
  const F = M.V.map(v => f(v.p, v)), V = [], T = [], at = new Map(), old = i => { let q = at.get(i); if (q === undefined) { at.set(i, q = V.length); V.push({ ...M.V[i], p: [...M.V[i].p] }); } return q; };
  const edge = (a, b) => { const k = a < b ? a + '_' + b : b + '_' + a; let q = at.get(k); if (q === undefined) { [a, b] = a < b ? [a, b] : [b, a]; at.set(k, q = V.length); V.push(between(M.V[a], M.V[b], F[a] / (F[a] - F[b]))); } return q; };
  for (let i = 0; i < M.T.length; i += 3) { const o = []; for (let j = 0; j < 3; j++) { const a = M.T[i + j], b = M.T[i + (j + 1) % 3]; if (F[a] > 0) o.push(old(a)); if (F[a] > 0 !== F[b] > 0) o.push(edge(a, b)); } for (let j = 2; j < o.length; j++) T.push(o[0], o[j - 1], o[j]); } return { V, T };
}
export function face(M) { // which way the cloth faces, the same on both sides of a join in the picture
  const id = new Map(), Q = M.V.map(v => { const k = key(v.p); let q = id.get(k); if (!q) id.set(k, q = [0, 0, 0]); return q; }), { V, T } = M;
  for (let i = 0; i < T.length; i += 3) { const a = V[T[i]].p, b = V[T[i + 1]].p, c = V[T[i + 2]].p, x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2], X = c[0] - a[0], Y = c[1] - a[1], Z = c[2] - a[2], n = [y * Z - z * Y, z * X - x * Z, x * Y - y * X]; for (let j = 0; j < 3; j++) { const q = Q[T[i + j]]; q[0] += n[0]; q[1] += n[1]; q[2] += n[2]; } }
  V.forEach((v, i) => { const q = Q[i], l = Math.hypot(...q) || 1; v.n = [q[0] / l, q[1] / l, q[2] / l]; }); return M;
}
export { key };
export const push = (M, f) => { face(M); for (const v of M.V) { const d = typeof f === 'function' ? f(v.p, v) : f; v.p = [v.p[0] + v.n[0] * d, v.p[1] + v.n[1] * d, v.p[2] + v.n[2] * d]; } return M; };
// turns every raw edge in, so cloth has a thickness. d: how far
export function hem(M, d = .012, r, only) {
  face(M); const ids = new Map(), K = M.V.map(v => { const k = key(v.p); let q = ids.get(k); if (q === undefined) ids.set(k, q = ids.size); return q; }), n = new Set(), T = M.T, o = { V: [...M.V], T: [...T] }, inn = new Map(), hi = i => { let q = inn.get(i); if (q === undefined) { const v = M.V[i]; inn.set(i, q = o.V.length); o.V.push({ ...v, r: r === undefined ? v.r : r, a: v.a * .8, p: v.p.map((x, k) => x - v.n[k] * d) }); } return q; };
  for (let i = 0; i < T.length; i += 3) for (let j = 0; j < 3; j++) { const a = K[T[i + j]], b = K[T[i + (j + 1) % 3]]; n.add(a * 65536 + b); }
  for (let i = 0; i < T.length; i += 3) for (let j = 0; j < 3; j++) { const a = T[i + j], b = T[i + (j + 1) % 3]; if (K[a] !== K[b] && (!only || only(M.V[a].p)) && !n.has(K[b] * 65536 + K[a])) o.T.push(a, hi(a), b, b, hi(a), hi(b)); } return o;
}
// a second thickness sewn on top: pockets, knee patches, yokes. f: inside it or not, h: how far it stands off
export const patch = (M, f, h, r) => { const q = cut(M, f); face(q); if (r !== undefined) for (const v of q.V) v.r = r; for (const v of q.V) v.p = v.p.map((x, k) => x + v.n[k] * h); return hem(q, h + .004); };
// rings of points joined into a tube. Each ring goes the same way round
export function loft(R, make, closed = true) {
  const m = R[0].length, V = R.flatMap((r, i) => r.map((p, j) => ({ uv: [.86, .115], a: 235, m: 1, k: 0, r: 0, w: [], ...make(p, i, j), p }))), T = []; for (let i = 0; i < R.length - 1; i++) for (let j = 0; j < (closed ? m : m - 1); j++) { const a = i * m + j, b = i * m + (j + 1) % m; T.push(a, a + m, b, b, a + m, b + m); } return { V, T };
}
// a cord lying on the cloth, along a path in the flat picture. It moves with whatever it lies on. R: how thick, up: how far off
export function cord(M, path, R = .007, up = .004, own = () => 1) {
  const P = [], pool = M.V.filter(v => v.f && v.n && own(v)), L = []; path.slice(1).forEach((b, i) => { const a = path[i]; for (let k = i ? 1 : 0; k <= 4; k++) L.push([mx(a[0], b[0], k / 4), mx(a[1], b[1], k / 4)]); });
  for (const [x, y] of L) { const b = []; for (const v of pool) { const d = (v.f[0] - x) ** 2 + (v.f[1] - y) ** 2; if (b.length < 5 || d < b[4][0]) { b.push([d, v]); b.sort((a, c) => a[0] - c[0]); b.length = Math.min(5, b.length); } } const W = b.map(([d]) => 1 / (d + .3)), s = W.reduce((a, c) => a + c, 0), av = k => [0, 1, 2].map(j => b.reduce((a, [, v], i) => a + v[k][j] * W[i], 0) / s), n = av('n'), l = Math.hypot(...n) || 1; P.push({ p: av('p').map((v, j) => v + n[j] / l * (up + R)), n: n.map(v => v / l), w: b[0][1].w }); }
  const rings = P.map((q, i) => { const a = P[Math.max(0, i - 1)].p, b = P[Math.min(P.length - 1, i + 1)].p, t = b.map((v, j) => v - a[j]), s = [t[1] * q.n[2] - t[2] * q.n[1], t[2] * q.n[0] - t[0] * q.n[2], t[0] * q.n[1] - t[1] * q.n[0]], l = Math.hypot(...s) || 1; return [0, 1, 2, 3, 4].map(k => { const e = -k / 5 * 2 * Math.PI, c = Math.cos(e) * R, d = Math.sin(e) * R; return q.p.map((v, j) => v + q.n[j] * c + s[j] / l * d); }); });
  return loft(rings, (_, i) => ({ w: P[i].w }));
}
const A = 48, box = (l, i) => l[((i % A) + A) % A];
// How far cloth hangs from a middle line, in every direction (A of them) and at every height. pts: [angle, height, distance]. taut: it spans the hollows. y0, dy, n: the heights, from where it hangs, down
function field(pts, y0, dy, n, taut) {
  const F = Array.from({ length: n }, () => new Float64Array(A)); for (const [a, y, r] of pts) { const j = (y0 - y) / dy, i = (a / (2 * Math.PI) + 1) * A; for (const q of [Math.floor(j), Math.ceil(j)]) if (q >= 0 && q < n) for (const e of [Math.floor(i), Math.ceil(i)]) F[q][((e % A) + A) % A] = Math.max(box(F[q], e), r); }
  F.forEach((f, j) => { if (!f.some(v => v)) { const g = F.slice(j).find(g => g.some(v => v)) || F.slice(0, j).reverse().find(g => g.some(v => v)); if (g) f.set(g); } const was = f.slice(); for (let i = 0; i < A; i++) if (!was[i]) { let a = 1, b = 1; while (a < A && !box(was, i - a)) a++; while (b < A && !box(was, i + b)) b++; f[i] = mx(box(was, i - a), box(was, i + b), a / (a + b)); } const s = f.slice(); for (let i = 0; i < A; i++) f[i] = (box(s, i - 1) + 2 * s[i] + box(s, i + 1)) / 4; });
  const G = F.map(f => { if (!taut) return f.slice(); const h = f.map((_, q) => { let m = 0; for (let e = -11; e <= 11; e++) m = Math.max(m, box(f, q + e) * C[e + 11]); return m; }); return f.map((_, i) => { let m = 9; for (let e = -11; e <= 11; e++) m = Math.min(m, box(h, i + e) / C[e + 11]); return m; }); });
  for (let j = 1; j < n; j++) for (let i = 0; i < A; i++) G[j][i] = Math.max(G[j][i], G[j - 1][i] - dy * .10);
  const read = H => (a, y) => { const j = cl((y0 - y) / dy, 0, n - 1.001), i = (a / (2 * Math.PI) + 1) * A, q = Math.floor(j), e = Math.floor(i), g = l => mx(box(l, e), box(l, e + 1), i - e); return mx(g(H[q]), g(H[q + 1]), j - q); }; return { raw: read(F), hung: read(G) };
}
const C = Array.from({ length: 23 }, (_, i) => Math.cos((i - 11) / A * 2 * Math.PI));
const near = (pool, p, k) => { const b = []; for (const v of pool) { const dy = v.p[1] - p[1]; if (dy > .1 || dy < -.1) continue; const d = (v.p[0] - p[0]) ** 2 + dy * dy + (v.p[2] - p[2]) ** 2; if (b.length < k || d < b[b.length - 1][0]) { let i = b.length; while (i && b[i - 1][0] > d) i--; b.splice(i, 0, [d, v]); if (b.length > k) b.pop(); } } const m = new Map(); for (const [d, v] of b) for (const [j, w] of v.w) m.set(j, (m.get(j) || 0) + w / (d + 4e-4)); const o = [...m].sort((x, y) => y[1] - x[1]).slice(0, 4), s = o.reduce((s, x) => s + x[1], 0); return o.map(x => [x[0], x[1] / s]); };
const wob = (a, y, s) => Math.sin(a * 3 + y * 17 + s) * Math.sin(y * 31 - a * 2 + s * 2) * .6 + Math.sin(a * 5 - y * 23 + s * 3) * .4; // soft creases
// ---------- the body, its middle line and what hangs from it
const Z0 = -.05, ROOM = 1.62; // the shirt as it comes ends at 1.59
export const round = p => Math.atan2(p[0], -(p[2] - Z0));
// o: hem height, loose 0 to 1 (how much it hangs straight), ease (how far off), rib (a tight band at the bottom), puff ([how many, how fat]), crease
export function body(shirt, under, o) {
  let M = fine(shirt); const pts = l => l.map(v => [round(v.p), v.p[1], Math.hypot(v.p[0], v.p[2] - Z0)]), low = under.V.filter(v => v.p[1] > 1.3 && v.p[1] < 1.72), f = field([...pts(M.V.filter(v => v.p[1] < 2.10 || Math.abs(v.p[0]) < .23)), ...pts(low)], 2.34, .03, 36, true), pool = [...shirt.V, ...low], hm = o.hem, up = o.from || 1.98, loose = o.loose || 0, e = o.ease || 0;
  for (const v of M.V) {
    const [x, y, z] = v.p, th = round(v.p), y1 = y < up ? hm + (y - 1.592) * (up - hm) / (up - 1.592) : y, k = 1 - st(2.10, 2.34, y1), r0 = Math.hypot(x, z - Z0), rr = mx(f.raw(th, y1), f.hung(th, y1), loose) + e; let r = mx(r0 + e * .55 * st(2.52, 2.40, y), rr, k), d = y1 - hm;
    if (o.crease) r += wob(th, y1, 1) * o.crease * k; if (o.rib) { const b = o.rib; r += .022 * st(b + .10, b + .02, d) * (o.blouse || 1) * st(b * .6, b, d); if (d < b) r = Math.min(r, f.raw(th, y1) + .012 + .012 * d / b); } if (o.flare) r += o.flare * st(.45, 0, d);
    if (o.puff && !(o.rib && d < o.rib)) r += o.puff[1] * k * (Math.abs(Math.sin((y1 - 1.5) * Math.PI / o.puff[0])) ** .7 - .25);
    v.p = [Math.sin(th) * r, y1 + (o.dip || 0) * st(.4, 0, d) * (z > Z0 ? -1 : 0) * Math.abs(Math.cos(th)), Z0 - Math.cos(th) * r]; v.k = 1; if (y1 < 1.78 && low.length) v.w = bones(v.w, near(pool, v.p, 8), st(1.80, 1.68, y1));
  } return M;
}
// ---------- arms. Along an arm: 0 at the shoulder, 1 at the wrist
let SH, EL, WR, L1, L2, HIP, KNEE, FOOT;
export const bonesAt = J => { [SH, EL, WR, HIP, KNEE, FOOT] = ['upperarm01', 'lowerarm01', 'wrist', 'upperleg01', 'lowerleg01', 'foot'].map(n => J[n + '.R']); L1 = Math.hypot(...EL.map((v, i) => v - SH[i])); L2 = Math.hypot(...WR.map((v, i) => v - EL[i])); };
const onto = (p, a, b) => { const d = b.map((v, i) => v - a[i]), l = d[0] ** 2 + d[1] ** 2 + d[2] ** 2; return ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1] + (p[2] - a[2]) * d[2]) / l; };
export function arm(p) { // [how far along, which way round (0 is the top), how far out, the middle there]
  const s = p[0] < 0 ? -1 : 1, q = [p[0] * s, p[1], p[2]], t1 = onto(q, SH, EL), t2 = onto(q, EL, WR), L = L1 + L2; let t, c; const b = st(-.25, .25, t2) * (t1 > .5 ? 1 : 0); c = vec(vec(SH, EL, Math.min(t1, 1.1)), vec(EL, WR, Math.max(t2, -.1)), b); t = mx(t1 * L1, L1 + t2 * L2, b) / L;
  const d = q.map((v, i) => v - c[i]), ax = b > .5 ? WR.map((v, i) => (v - EL[i]) / L2) : EL.map((v, i) => (v - SH[i]) / L1), u = [ax[1], -ax[0], 0], ul = Math.hypot(...u), o = u.map(v => -v / ul), sd = [ax[1] * o[2] - ax[2] * o[1], ax[2] * o[0] - ax[0] * o[2], ax[0] * o[1] - ax[1] * o[0]], dt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; return [t, Math.atan2(dt(d, sd), dt(d, o)), Math.hypot(...d), [c[0] * s, c[1], c[2]]];
}
// o: len, loose, ease, cuff (a tight band this long), full (how much it blouses over the cuff), puff, crease, bell (wider at the end)
export function sleeves(cloth, o) {
  const len = o.len; let M = fine(cloth); const q = M.V.map(v => arm(v.p)), f = field(q.map(([t, a, r]) => [a, -t, r]), -.10, .04, 25, false);
  M.V.forEach((v, i) => { const [t, a, r0, c] = q[i], k = st(.08, .30, t), end = st(len + .02, len - .10, t); let r = mx(r0, mx(r0, f.hung(a, -t), o.loose || 0), k) + (o.ease || 0) * mx(.8, 1, k) * st(.26, .36, Math.abs(v.p[0])); if (o.crease) r += wob(a, t * 1.3, 2) * o.crease * k; if (o.bell) r += o.bell * st(.1, len, t);
    if (o.cuff) { const d = len - t; if (o.full) r += o.full * st(o.cuff + .22, o.cuff + .04, d) * st(o.cuff * .5, o.cuff + .02, d); if (d < o.cuff) r = f.raw(a, -t) + .008; } if (o.puff && !(o.cuff && len - t < o.cuff)) r += o.puff[1] * mx(.5, 1, k) * st(.27, .38, Math.abs(v.p[0])) * (Math.abs(Math.sin((t + .02) * Math.PI / o.puff[0])) ** .7 - .25);
    v.p = c.map((m, j) => m + (v.p[j] - m) * r / (r0 || 1)); v.k = 2; }); return cut(M, (p, v) => len - arm(p)[0]);
}
// ---------- legs. y is height, and each leg hangs round its own middle
const LEGY = 1.44; const mid = y => { const a = y > KNEE[1] ? (y - KNEE[1]) / (HIP[1] - KNEE[1]) : (y - FOOT[1]) / (KNEE[1] - FOOT[1]); return y > KNEE[1] ? vec(KNEE, HIP, Math.min(a, 1.1)) : vec(FOOT, KNEE, a); };
export const leg = p => { const c = mid(p[1]), x = Math.abs(p[0]) - c[0], z = p[2] - c[2]; return [Math.atan2(-z, x), Math.hypot(x, z), c]; }; // 0 is the outside, a quarter turn on is the front
// o: hem, loose, ease, shape (y => more room at that height), gather (a tight end this long), full, crease, hip (room at the hip), drop (a low crotch)
export function legs(cloth, o) {
  let M = fine(cloth); const up = 1.40, q = M.V.map(v => leg(v.p)), f = field(M.V.map((v, i) => [q[i][0], v.p[1], q[i][1]]).filter(x => x[1] < LEGY), 1.40, .04, 32, false), hm = o.hem, base = .155;
  M = cut(M, p => p[1] - (hm > .3 ? hm : 0)); for (const v of M.V) {
    const [x, y, z] = v.p, s = v.s ? -1 : 1, y1 = hm < .3 && y < .6 ? hm + (y - base) * (.6 - hm) / (.6 - base) : y, [a, r0, c] = leg([x, y, z]), k = st(up + .06, up - .16, y), d = y1 - hm; let r = mx(f.raw(a, y), f.hung(a, y), o.loose || 0) + (o.ease || 0) + (o.shape ? o.shape(y1) : 0); if (o.crease) r += wob(a, y1, s + 3) * o.crease; if (o.gather) { r += (o.full || .02) * st(o.gather + .20, o.gather + .03, d) * st(o.gather * .6, o.gather + .02, d); if (d < o.gather) r = f.raw(a, y) + .012; }
    const hp = Math.hypot(x, z - Z0) || 1, he = (o.hip || 0) * st(1.69, 1.56, y) * (1 - k); r = mx(r0, r, k); const c1 = mid(y1), n = [c1[0] + Math.cos(a) * r, y1, c1[2] - Math.sin(a) * r]; n[0] = Math.max(n[0], y < 1.44 ? .003 : 0); if (Math.abs(x) < 1e-6) n[0] = 0; v.p = [s * n[0] + x / hp * he, y1 - (o.drop || 0) * st(.16, .02, Math.abs(x)) * st(1.62, 1.44, y) * st(.9, 1.3, y), n[2] + (z - Z0) / hp * he]; v.k = 3;
  } return M;
}
// ---------- round the neck. The opening of the shirt, and a collar that stands up from it. h: how tall, out: how far off the neck, gap: open at the front by this much of a turn, fold: turned down over itself
export function collar(shirt, ids, { h = .075, out = .02, gap = 0, fold = 0, r = 0, lean = 0, base = 2.452 }) {
  const n = 40, c = [0, 0, -.015], top = shirt.V.filter(v => v.p[1] > 2.30), ang = Array.from({ length: n + 1 }, (_, i) => -Math.PI + gap / 2 + (2 * Math.PI - gap) * i / n), at = (a, y, R) => [Math.sin(a) * R * .98, y, c[2] + Math.cos(a) * R * 1.0]; // 0 is the back of the neck
  const line = a => { const b = Math.cos(a) * .5 + .5; return [mx(.142, .118, b), mx(base - .035, base + .055, st(0, 1, b))]; }; // it sits lower at the front
  const prof = fold ? [[-.02, .012], [.25, .0], [1, -.012], [1.12, .004], [1, .022], [.45, .040], [-.05 - fold, .062], [-.05 - fold, .050], [.4, .030]] : [[-.25, .014], [.0, .010], [.35, .004], [.75, 0], [1, 0], [1.04, -.006], [1, -.014], [.5, -.014]];
  const R = prof.map(([u, d]) => ang.map(a => { const [q, y] = line(a), f = .5 - Math.cos(a) * .5; return at(a, y + u * h * (1 - (fold ? 0 : .18) * f), q * (1 - .10 * Math.min(1, Math.max(0, u))) + out + d + lean * Math.max(0, u)); })); const M = loft(R, (p, i) => ({ r, k: 0, w: bones([[ids.spine01, 1]], [[ids.neck01, 1]], cl(prof[i][0] * .55)) }), false); return M;
}
