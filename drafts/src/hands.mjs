// How a hand takes each hold, on the model's own finger bones. The numbers in GRIPS were found by tools/fit_grips.cjs: each finger is closed until its skin meets the hold and nothing goes in.
import { add, sub, len, dot, norm, orth, cross } from '../../gym/grip.mjs';
import { turn } from './body.mjs';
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
  relax: g([[.25, .4, .25], [.3, .5, .3], [.36, .58, .35], [.42, .66, .4]], .04, [.5, 0, .45, .3, .25]), open: g([.1, .3, .15], .1, [.8, 0, .3, .15, .1]), flat: g([.02, .08, .04], .12, [.9, 0, .1, .05, .02]), fist: g([1.4, 1.65, .95], .01, [.1, .3, .9, .7, .6]),
  jug: [0.64, 0.58, 0.72, 0.79, 0.59, 0.68, 0.72, 0.42, 0.48, 1.3, 0.76, 0.33, -0.31, 0.67, 0.47, 0.58, 0.64, 0.44],
  pinch: [0.52, 0.48, 0.23, 0.97, 0.3, -0.04, 1.17, 0.06, -0.3, 1.17, 0.15, -0.2, -0.53, -0.12, 0.56, 0.86, 0.6, -0.06],
  sloper: [0.17, 0.04, 0.15, 0.27, 0, 0.15, 0.28, 0, 0.11, 0.22, 0, 0.05, 0.22, 0.77, -0.02, 0.2, -0.03, 0],
  crimp: [1.17, 1.56, -0.03, 1.07, 1.77, 0.03, 1.05, 1.76, 0.03, 1.13, 1.48, -0.05, 0.02, -0.14, 0.47, 0.63, 0.33, 0.35],
  mono: [1.47, 1.64, 0.8, 0.48, 0.86, 0.14, 1.35, 1.6, 0.8, 1.4, 1.6, 0.8, 0.23, -0.03, 0.5, 0.98, 0.76, 0.6],
  underjug: [0.64, 1.29, -0.23, 0.18, 0.99, -0.39, 0.71, 1.39, -0.38, 0.58, 1.26, -0.38, -0.01, -0.22, -0.06, 0.3, 0.18, 0.55],
  undercrimp: [0.74, 0.79, 0.55, 0.91, 0.91, 0.48, 0.85, 0.8, 0.52, 0.63, 0.52, 0.38, 0.11, 0.5, 0, 0.4, 0.3, 0.3],
  chip: [0.57, 1.3, -0.4, 0.64, 1.34, -0.4, 0.62, 1.27, -0.4, 0.57, 1.24, -0.26, -0.48, 0.22, 0.39, 0.72, 0.52, 0.4] };
// y: the way the hand points, z: the way its back faces, at: the place on the hold (its middle is 0, z comes out of the wall) where part of the hand goes. The hand can tip about that place, as a real one does
export const HOLDS = [null,
  { g: 'jug', y: [0.053, 0.797, -0.602], z: [-0.188, 0.6, 0.778], at: [0, .057, .282], part: [-0.004, 0.195, -0.056] },
  { g: 'pinch', y: [0.611, 0.785, 0.102], z: [0.01, -0.137, 0.991], at: [.017, -.026, .267], part: [-0.033, 0.188, -0.109] },
  { g: 'sloper', y: [-0.145, 0.88, -0.451], z: [0.043, 0.461, 0.886], at: [0, .138, .232], part: [0.016, 0.161, -0.031] },
  { g: 'crimp', y: [0.059, 0.731, -0.68], z: [0.041, 0.679, 0.733], at: [0, .23, .047], part: [-0.019, 0.221, 0.016] },
  { g: 'mono', y: [-0.31, 0.893, -0.326], z: [0.229, 0.402, 0.886], at: [0, -.045, .172], part: [0.023, 0.126, -0.113] },
  { g: 'chip', y: [-0.091, 0.946, -0.31], z: [-0.006, 0.311, 0.95], at: [0, .07, .07], part: [0.006, 0.2, -0.099] },
  { g: 'underjug', y: [-0.118, -0.053, -0.992], z: [0.291, 0.953, -0.085], at: [0, .057, .282], part: [0.044, 0.214, -0.048] },
  { g: 'undercrimp', y: [-0.041, -0.532, -0.846], z: [0.202, 0.825, -0.528], at: [0, .23, .047], part: [-0.002, 0.108, 0.013] }]; // the last two: a jug or an edge turned upside down and pulled up on
export const seat = (h, v) => { const c = Math.cos(h.a), s = Math.sin(h.a), x = v[0] * c - v[1] * s, y = v[0] * s + v[1] * c, C = Math.cos(h.b), S = Math.sin(h.b); return [x, y * C - v[2] * S, y * S + v[2] * C]; };
// h: {p, a: how it's turned on the wall, b: how far the wall leans out, t: kind (6 is a foot chip)}. sg: -1 left hand, 1 right. off: sideways, to share it
export function take(h, sg, off = 0) { const T = HOLDS[h.t], flip = v => [v[0] * sg, v[1], v[2]], y = norm(seat(h, flip(T.y))), z = orth(seat(h, flip(T.z)), y), at = flip(T.at); return { p: add(h.p, seat(h, [at[0] * 1.02 + off, at[1] * 1.02, at[2]])), R: [cross(y, z), y, z], part: flip(T.part), g: GRIPS[T.g] }; }
