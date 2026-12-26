// How a hand takes each hold, on the model's own finger bones. tools/fit_grips.mjs closed the real skin of each finger on each hold and wrote it down in grips.mjs. Here it's only looked up.
import { add, sub, len, dot, norm, orth, cross } from './vec.mjs';
import { turn } from './body.mjs';
import { TIP, SPREAD, JOBS, HOLDS, DATA } from './grips.mjs';
// The hand's own space: the wrist is 0, fingers point up y, the back of the hand faces z, the thumb is on the -x side (a left hand is the mirror of this)
export function handOf(J, s = '.R') {
  const wr = J['wrist' + s], to = p => sub(p, wr), y = norm(to(J['finger3-1' + s])), z = orth(cross(sub(J['finger2-1.R'], J['finger5-1.R']), norm(sub(J['finger3-1.R'], J['wrist.R']))), norm(sub(J['finger3-1.R'], J['wrist.R']))), zz = dot(z, sub(J['finger3-3.R'], J['finger3-1.R'])) > 0 ? z.map(v => -v) : z, z1 = orth(s === '.R' ? zz : [-zz[0], zz[1], zz[2]], y), x = cross(y, z1).map(v => (s === '.R' ? v : -v)), R = [x, y, z1];
  return { R: [cross(y, z1), y, z1], F: [1, 2, 3, 4, 5].map(f => { const P = [1, 2, 3].map(n => J[`finger${f}-${n}${s}`]).concat([J[`finger${f}-3${s}^`]]), d = to(P[0]); return { at: R.map(r => dot(r, d)), l: [0, 1, 2].map(n => len(sub(P[n + 1], P[n]))) }; }) };
}
const RAD = [[.02, .018, .015], [.0185, .017, .0135], [.0185, .017, .0135], [.0175, .016, .013], [.016, .0145, .012]];
// g: four fingers of [knuckle, middle joint, end joint], how far they fan, then the thumb [out, round, across, joint, tip]. Gives every bone: where it starts, which way it goes, its back, its length and how thick it is
export function fingers(H, g) {
  const out = []; for (let i = 0; i < 4; i++) { const s = (i - 1.5) * -g[12], cs = Math.cos(s), sn = Math.sin(s); let a = H.F[i + 1].at, w = 0; for (let n = 0; n < 3; n++) { w += g[i * 3 + n]; const c = Math.cos(w), q = Math.sin(w), t = [-sn * c, cs * c, -q], l = H.F[i + 1].l[n]; out.push({ a, t, z: [-sn * q, cs * q, c], l, r: RAD[i + 1][n], f: i + 1, n }); a = add(a, t, l); } }
  const [z, y, x, b0, b1] = g.slice(13), go = v => turn(turn(v, [0, 1, 0], y), [0, 0, 1], z); let a = H.F[0].at, w = x; for (let n = 0; n < 3; n++) { w += [0, b0, b1][n]; const t = go([0, Math.cos(w), -Math.sin(w)]); out.push({ a, t, z: go([0, Math.sin(w), Math.cos(w)]), l: H.F[0].l[n], r: RAD[0][n], f: 0, n }); a = add(a, t, H.F[0].l[n]); } return out;
}
const g = (f, fan, th) => [...(f.length === 4 ? f.flat() : [f, f, f, f].flat()), fan, ...th];
export const GRIPS = {
  relax: g([[.25, .4, .25], [.3, .5, .3], [.36, .58, .35], [.42, .66, .4]], .04, [.5, 0, .45, .3, .25]), open: g([.1, .3, .15], .1, [.8, 0, .3, .15, .1]), flat: g([.02, .08, .04], .12, [.9, 0, .1, .05, .02]), fist: g([1.4, 1.65, .95], .01, [.1, .3, .9, .7, .6]) };
// how each hold is taken is in grips.mjs. y: the way the hand points, z: the way its back faces, at: the place on the hold (its middle is 0, z comes out of the wall) where part of the hand goes. The hand can tip about that place, as a real one does
export const seat = (h, v) => { const c = Math.cos(h.a), s = Math.sin(h.a), x = v[0] * c - v[1] * s, y = v[0] * s + v[1] * c, C = Math.cos(h.b), S = Math.sin(h.b); return [x, y * C - v[2] * S, y * S + v[2] * C]; };
// how much further open the fingers are when the hand is still this far off the hold, on its way on or off
export const opened = (c, g, far) => { const u = Math.min(1, Math.max(0, far / SPREAD)), k = u * u * (3 - 2 * u); return g.map((v, i) => v + c.open[i] * k); };
// h: {p, a: how it's turned on the wall, b: how far the wall leans out, t: kind (6 is a foot chip, 7 and 8 a jug and an edge upside down)}. sg: -1 left hand, 1 right. off: sideways, to share it
export function take(h, sg, off = 0) { const T = HOLDS[h.t], flip = v => [v[0] * sg, v[1], v[2]], y = norm(seat(h, flip(T.y))), z = orth(seat(h, flip(T.z)), y), at = flip(T.at), t = { p: add(h.p, seat(h, [at[0] * 1.02 + off, at[1] * 1.02, at[2]])), R: [cross(y, z), y, z], part: flip(T.part), kind: h.t, job: JOB(h.t, Math.abs(off)), from: seat(h, T.from), open: T.open }, c = closed(t, t.R, sg); return { ...t, part: c.part, g: c.g }; }
const TB = Int8Array.from(atob(DATA), c => c.charCodeAt(0)), AT = JOBS.reduce((l, [t]) => [...l, l[l.length - 1] + TIP[t].x.length * TIP[t].y.length * TIP[t].z.length], [0]), slot = (l, v) => { let i = 0; while (i < l.length - 2 && v > l[i + 1]) i++; return i + Math.min(1, Math.max(0, (v - l[i]) / (l[i + 1] - l[i]))); }, JOB = (t, off) => JOBS.reduce((b, j, i) => (j[0] === t && (b < 0 || Math.abs(Math.abs(j[1]) - off) < Math.abs(Math.abs(JOBS[b][1]) - off)) ? i : b), -1); // the fit nearest to where on the hold the hand is
// How the hand closes when it's tipped to R: looked up between the nearest fitted ways, so it costs next to nothing. Gives the finger angles, and where in the hand the held point is
export function closed(c, R, sg) {
  const Q = c.R, G = TIP[c.kind], m = (i, j) => dot(Q[i], R[j]), tr = m(0, 0) + m(1, 1) + m(2, 2), a = Math.acos(Math.max(-1, Math.min(1, (tr - 1) / 2))), k = (a > 1e-3 ? a / (2 * Math.sin(Math.min(a, 3.1))) : .5) * 57.2958, tip = [(m(2, 1) - m(1, 2)) * k, (m(0, 2) - m(2, 0)) * k * sg, (m(1, 0) - m(0, 1)) * k * sg], x = slot(G.x, tip[0]), y = slot(G.y, tip[1]), z = slot(G.z, tip[2]);
  const v = new Float64Array(21); for (let q = 0; q < 8; q++) { const i = q & 1, j = q >> 1 & 1, n = q >> 2, X = Math.floor(x) + i, Y = Math.floor(y) + j, Z = Math.floor(z) + n, w = (i ? x % 1 : 1 - x % 1) * (j ? y % 1 : 1 - y % 1) * (n ? z % 1 : 1 - z % 1); if (!w) continue; const at = (AT[c.job] + (X * G.y.length + Y) * G.z.length + Z) * 21; for (let e = 0; e < 21; e++) v[e] += TB[at + e] * w; }
  const P = HOLDS[c.kind].part, g = Array.from(v.subarray(0, 18), e => e * .015), part = [(P[0] + v[18] * .0012) * sg, P[1] + v[19] * .0012, P[2] + v[20] * .0012];
  // tipped far past anything that was fitted, as when she has climbed past a hold and is about to let go of it: the fingers come open and only the palm stays by it, instead of closing through it
  const past = len([G.x, G.y, G.z].map((l, i) => Math.max(0, l[0] - tip[i], tip[i] - l[l.length - 1]))), u = Math.min(1, Math.max(0, (past - 25) / 45)); return u ? { g: opened(c, g, u * SPREAD), part: part.map((v, i) => v - dot(R[i], c.from) * .05 * u) } : { g, part };
}
