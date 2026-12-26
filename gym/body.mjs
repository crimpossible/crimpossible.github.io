// A real body. Every bone keeps the model's own length, every joint has a human range, and the pose is found by a solver that knows both.
// No drawing and no timing here: climb.mjs says what to hold and roughly how to stand, this finds the body that does it.
// Units: the climber is 2.97 tall, so 1 is about 57 cm. x is right, y is up, z comes out of the wall. The climber faces the wall (-z).
import { add, sub, len, dot, mix, lerp, clamp, norm, orth, cross } from './vec.mjs';
export const RAD = Math.PI / 180, sm = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const on = (R, v) => { const [X, Y, Z] = R; return [X[0] * v[0] + Y[0] * v[1] + Z[0] * v[2], X[1] * v[0] + Y[1] * v[1] + Z[1] * v[2], X[2] * v[0] + Y[2] * v[1] + Z[2] * v[2]]; }, into = (R, v) => [dot(R[0], v), dot(R[1], v), dot(R[2], v)];
export const turn = (v, k, a) => { const c = Math.cos(a), s = Math.sin(a), d = dot(k, v) * (1 - c), x = cross(k, v); return [v[0] * c + x[0] * s + k[0] * d, v[1] * c + x[1] * s + k[1] * d, v[2] * c + x[2] * s + k[2] * d]; }; // v turned about k
export const swing = (a, b, v) => { const c = dot(a, b), k = cross(a, b); if (c < -.9999) return v; const kv = cross(k, v), q = dot(k, v) / (1 + c); return [v[0] * c + kv[0] + k[0] * q, v[1] * c + kv[1] + k[1] * q, v[2] * c + kv[2] + k[2] * q]; }; // the smallest turn that takes a to b, done to v
export const about = (a, b, k) => Math.atan2(dot(cross(a, b), k), dot(a, b)), frame = (y, z) => { z = orth(z, y); return [cross(y, z), y, z]; }, times = (A, B) => B.map(v => on(A, v));
const mixed = (a, c, b, s) => [a[0] * c + b[0] * s, a[1] * c + b[1] * s, a[2] * c + b[2] * s];
const Rx = (R, a) => { const c = Math.cos(a), s = Math.sin(a), [X, Y, Z] = R; return [X, mixed(Y, c, Z, s), mixed(Z, c, Y, -s)]; }, Ry = (R, a) => { const c = Math.cos(a), s = Math.sin(a), [X, Y, Z] = R; return [mixed(X, c, Z, -s), Y, mixed(Z, c, X, s)]; }, Rz = (R, a) => { const c = Math.cos(a), s = Math.sin(a), [X, Y, Z] = R; return [mixed(X, c, Y, s), mixed(Y, c, X, -s), Z]; };

// ---------- how far each joint goes, in degrees. Where the numbers come from: gym/SOURCES.md
export const RANGE = {
  hipFlex: [-18, 134], hipOut: [-28, 45], hipOutBent: 68, hipTurn: [-42, 50], // out: away from the other leg (further when the hip is bent, as in a butterfly stretch). turn: minus is the knee turned in
  knee: [0, 142], shinTurn: 35, ankle: [-62, 35], ankleRoll: [-20, 30], // ankle: plus is the foot up towards the shin with weight on it. roll: plus is the sole turned in
  spineBend: [-25, 50], spineSide: [-30, 30], spineTwist: [-40, 40], shoulderUp: [-8, 34], shoulderFwd: [-22, 25], // shoulder blade and collarbone
  armBack: 60, armAcross: 45, armTurn: [-80, 90], elbow: [0, 150], forearm: [-85, 85], wristBend: [-75, 70], wristSide: [-35, 25], // forearm: plus is palm down. wristBend: plus is bent back. wristSide: plus is towards the thumb
  neckTurn: [-70, 70], neckNod: [-50, 60] };
const NEAR = 4 * RAD; // the solver keeps this far inside each range, so the last few degrees are never used up
const lim = k => RANGE[k].map((v, i) => v * RAD + (i ? -NEAR : NEAR));

// ---------- the skeleton, measured from the model
export function skeleton(J) {
  const m = (a, b) => mix(J[a], J[b], .5), H0 = m('upperleg01.L', 'upperleg01.R'), SP = ['spine05', 'spine04', 'spine03', 'spine02', 'spine01'], l = (a, b) => len(sub(J[a], J[b]));
  return { J, H0, SP, step: SP.map((n, i) => sub(J[n], i ? J[SP[i - 1]] : H0)), top: J.spine01, C0: sub(m('upperarm01.L', 'upperarm01.R'), J.spine01), side: ['.L', '.R'].map(s => {
    const j = n => J[n + s], b = J['finger2-1' + s]; return { s, hip: sub(j('upperleg01'), H0), thigh: l('upperleg01' + s, 'lowerleg01' + s), shin: l('lowerleg01' + s, 'foot' + s), ankle: j('foot'), cl: sub(j('clavicle'), J.spine01), bar: sub(j('upperarm01'), j('clavicle')), upper: l('upperarm01' + s, 'lowerarm01' + s), fore: b ? l('lowerarm01' + s, 'wrist' + s) : l('lowerarm01' + s, 'wrist' + s) }; }) };
}
// how much of a bend of the back has happened by each joint going up. Most bending is low down, most twisting is higher up
const BENT = [.12, .38, .62, .85, 1], TWIST = [.04, .16, .36, .72, 1];
// where on the shoe the weight goes: just behind the tip, on the big-toe side or the little-toe side
const TOE = [.05, .0, -.365], HEEL = [0, .03, .04], TOP = [.015, .10, -.285]; // a heel hook puts the back of the heel on the hold, a toe hook the top of the toes behind it

// q: what the solver may change. 0-2 hips, 3 turn, 4 lean forward, 5 tip sideways, 6-8 back (bend, side, twist), 9-12 which way each foot points and how far its toes are up, 13-14 how far round each elbow is
export const NQ = 15;
const twoBone = (a, b, l1, l2, e, lo, hi) => { // e: the way the middle joint goes. lo, hi: least and most it bends
  const v = sub(b, a), D = len(v) || 1e-6, u = v.map(x => x / D), far = Math.sqrt(l1 * l1 + l2 * l2 + 2 * l1 * l2 * Math.cos(lo)), near = Math.sqrt(l1 * l1 + l2 * l2 + 2 * l1 * l2 * Math.cos(hi)), d = clamp(D, near, far), c = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - c * c)); return { mid: add(add(a, u, c), e, h), end: add(a, u, d), u, over: D - far, under: near - D, bend: Math.acos(clamp((d * d - l1 * l1 - l2 * l2) / (2 * l1 * l2), -1, 1)) };
};
// a hand turned only as far as the wrist and forearm go: past that it tips round what it's holding instead
const WB = RANGE.wristBend.map(v => v * RAD * .93), WS = RANGE.wristSide.map(v => v * RAD * .9), FA = RANGE.forearm.map(v => v * RAD * .95);
// the nearest a wrist gets to v. One that would have to be nearly back to front goes to the middle of its range, so it never flips from one end to the other
const near_ = (v, [lo, hi]) => { if (v >= lo && v <= hi) return v; const m = (lo + hi) / 2, d = Math.atan2(Math.sin(v - m), Math.cos(v - m)); return m + clamp(d, lo - m, hi - m) * (1 - sm(1.9, 2.9, Math.abs(d))); };
function wrist(R, t2, lat, sg) { const a = into(R, t2), l = orth(lat, t2), p = cross(l, t2).map(v => v * sg), z = orth(R[2], t2), b0 = Math.atan2(-a[2], a[1]), s0 = Math.asin(clamp(a[0] * sg, -1, 1)), f0 = Math.atan2(dot(z, p), dot(z, l)), b = clamp(b0, WB[0], WB[1]), s = clamp(s0, WS[0], WS[1]), f = clamp(f0, FA[0], FA[1]); return b === b0 && s === s0 && f === f0 ? R : handAt(t2, l, sg, b, s, f); }
// how a wrist would be bent for the hand to be turned to R, as near as it can get
function bentTo(R, t2, lat, sg) { const a = into(R, t2), l = orth(lat, t2), p = cross(l, t2).map(v => v * sg), z = orth(R[2], t2); return [near_(Math.atan2(-a[2], a[1]), WB), near_(Math.asin(clamp(a[0] * sg, -1, 1)), WS), near_(Math.atan2(dot(z, p), dot(z, l)), FA)]; }
function handAt(t2, lat, sg, b, s, f) { const l = orth(lat, t2), p = cross(l, t2).map(v => v * sg), c = Math.cos(s), h = [sg * Math.sin(s), c * Math.cos(b), -c * Math.sin(b)], H = frame(h, [0, 0, 1]), W = frame(t2, add(l.map(v => v * Math.cos(f)), p, Math.sin(f))); const [X, Y, Z] = W, row = i => { const a = H[0][i], b = H[1][i], d = H[2][i]; return [X[0] * a + Y[0] * b + Z[0] * d, X[1] * a + Y[1] * b + Z[1] * d, X[2] * a + Y[2] * b + Z[2] * d]; }; return [row(0), row(1), row(2)]; }
const soft = (x, m) => m * Math.tanh(x / m);

export function trunk(sk, q) {
  const H = [q[0], q[1], q[2]], P = Rz(Rx(Ry([[1, 0, 0], [0, 1, 0], [0, 0, 1]], q[3]), -q[4]), q[5]), sp = []; let p = H, R = P;
  for (let i = 0; i < 5; i++) { p = add(p, on(R, sk.step[i])); R = Rx(Rz(Ry(P, q[8] * TWIST[i]), q[7] * BENT[i]), -q[6] * BENT[i]); sp.push({ p, R }); }
  return { H, P, sp, R, p, C: add(p, on(R, sk.C0)) };
}
// One arm. c: {p: the point that's held, R: the hand's own way round [x, y, z], part: where in the hand that point is, give: how far the hand follows the forearm, hang: 0 set shoulders to 1 loose}
export function arm(sk, T, q, k, c) {
  const S = sk.side[k], sg = k ? 1 : -1, cl = add(T.p, on(T.R, S.cl)), to = into(T.R, sub(c.p, cl)), far = len(to), d = to.map(v => v / far);
  // the shoulder blade goes with the arm: up as the hand goes up, forward as it reaches
  const lift = (sm(-.35, .95, d[1]) * (24 + 8 * (c.hang ?? .5)) - 4) * RAD, fwd = clamp((-d[2] - .25) * 16 + sm(.95, 1.2, far) * 10 - 4, -18, 21) * RAD, bar = turn(turn(S.bar, [0, 0, 1], sg * lift), [0, 1, 0], sg * fwd), sh = add(cl, on(T.R, bar));
  const g0 = norm([sg * .3, .6, -.74]), e0 = orth([sg * .6, -.7, .3], g0); let a = c.a || norm(sub(c.p, sh)), A, R = c.R, e, ul, lat = c.l || null; // a, l: how the forearm was a moment ago, so the wrist goes on from there
  for (let i = 0; i < 10; i++) { // the hand follows the forearm and the forearm follows the hand: round again until they agree, which is nearly always by the fourth time
    const y = c.R[1], ang = Math.acos(clamp(dot(y, a), -1, 1)), t = ang > 1e-4 ? soft(ang * (c.give ?? 0), .95) / ang : 0, y1 = norm(add(y.map(v => v * Math.sin((1 - t) * ang)), a, Math.sin(t * ang))); R = ang > 1e-4 ? [swing(y, y1, c.R[0]), y1, swing(y, y1, c.R[2])] : c.R; if (lat) R = wrist(R, a, lat, sg);
    const W = sub(c.p, on(R, c.part)); ul = into(T.R, norm(sub(W, sh))); e = on(T.R, turn(orth(swing(g0, ul, e0), ul), ul, sg * q[13 + k])); A = twoBone(sh, W, S.upper, S.fore, e, 4 * RAD, 146 * RAD); const a1 = norm(sub(A.end, A.mid)); a = i > 1 ? norm(mix(a, a1, .5)) : a1; lat = norm(cross(e, A.u)).map(v => v * sg); if (i > 2) { const Q = wrist(R, a1, lat, sg); if (Q === R || (dot(Q[1], R[1]) > .9994 && dot(Q[2], R[2]) > .9994)) { a = a1; break; } }
  }
  const held = add(A.end, on(R, c.part)), t1 = norm(sub(A.mid, sh));
  return { sh, cl, lift, fwd, el: A.mid, wr: A.end, R, held, bend: A.bend, gap: Math.max(0, A.over), under: Math.max(0, A.under), t1, t2: a, e, lat };
}
// One leg. c: {p: the point that's stood on, edge: 1 on the big-toe side to -1 on the little-toe side, spin: how much the shin may turn}
export function leg(sk, T, q, k, c) {
  const S = sk.side[k], sg = k ? 1 : -1, hj = add(T.H, on(T.P, S.hip)), ph = q[9 + k * 2], th = q[10 + k * 2], ct = Math.cos(th), f = [sg * Math.sin(ph) * ct, Math.sin(th), -Math.cos(ph) * ct], x0 = norm([-f[2], 0, f[0]]), y0 = cross(f.map(v => -v), x0);
  const toe = c.hook ? [sg * (c.hook === 'heel' ? HEEL : TOP)[0], (c.hook === 'heel' ? HEEL : TOP)[1] - S.ankle[1], (c.hook === 'heel' ? HEEL : TOP)[2] - S.ankle[2]] : sub([S.ankle[0] - sg * TOE[0] * (c.edge ?? 1) + sg * .03, TOE[1], TOE[2]], S.ankle), pose = r => { const cr = Math.cos(r), s = Math.sin(r), x = add(x0.map(v => v * cr), y0, s), y = add(y0.map(v => v * cr), x0, -s); return [x, y, f.map(v => -v)]; };
  // the foot rolls on its edge, so the shin, the knee and the toes stay in one plane
  let F = pose(0), an = sub(c.p, on(F, toe)), u = norm(sub(an, hj)); const need = Math.atan(-dot(x0, u) / Math.min(-.15, dot(y0, u))), roll = soft(need, c.tilt || .5); F = pose(roll); an = sub(c.p, on(F, toe)); u = norm(sub(an, hj));
  const e = norm(cross(orth(F[0], u), u)), A = twoBone(hj, an, S.thigh, S.shin, e, 4 * RAD, 138 * RAD);
  return { hj, kn: A.mid, an: A.end, F, held: add(A.end, on(F, toe)), bend: A.bend, gap: Math.max(0, A.over), under: Math.max(0, A.under), e, u: A.u, t1: norm(sub(A.mid, hj)), t2: norm(sub(A.end, A.mid)), f, toe };
}
// ---------- an arm or a leg in the air moves from its own joints: every joint turns from where it was to where it's going, so it swings in a natural arc and can't leave its range
const qOf = R => { const [X, Y, Z] = R, m = [X[0], Y[0], Z[0], X[1], Y[1], Z[1], X[2], Y[2], Z[2]], t = m[0] + m[4] + m[8]; if (t > 0) { const s = Math.sqrt(t + 1) * 2; return [(m[7] - m[5]) / s, (m[2] - m[6]) / s, (m[3] - m[1]) / s, s / 4]; } if (m[0] > m[4] && m[0] > m[8]) { const s = Math.sqrt(1 + m[0] - m[4] - m[8]) * 2; return [s / 4, (m[1] + m[3]) / s, (m[2] + m[6]) / s, (m[7] - m[5]) / s]; } if (m[4] > m[8]) { const s = Math.sqrt(1 + m[4] - m[0] - m[8]) * 2; return [(m[1] + m[3]) / s, s / 4, (m[5] + m[7]) / s, (m[2] - m[6]) / s]; } const s = Math.sqrt(1 + m[8] - m[0] - m[4]) * 2; return [(m[2] + m[6]) / s, (m[5] + m[7]) / s, s / 4, (m[3] - m[1]) / s]; };
const rOf = ([x, y, z, w]) => [[1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w)], [2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w)], [2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y)]];
const slerp = (a, b, t) => { let d = a.reduce((s, v, i) => s + v * b[i], 0); const k = d < 0 ? -1 : 1; d *= k; if (d > .9995) { const q = a.map((v, i) => v + (b[i] * k - v) * t), l = Math.hypot(...q); return q.map(v => v / l); } const o = Math.acos(d), s = Math.sin(o); return a.map((v, i) => (v * Math.sin((1 - t) * o) + b[i] * k * Math.sin(t * o)) / s); };
const rel = (P, R) => R.map(v => into(P, v)), fit = (x, [a, b]) => clamp(x, a, b), hinge = (t1, e, b) => add(t1.map(v => v * Math.cos(b)), e, -Math.sin(b)), across = (t1, e, b) => add(e.map(v => v * Math.cos(b)), t1, Math.sin(b));
const hipOutOf = (fl, o) => clamp(o, RANGE.hipOut[0] * RAD + NEAR, hipMost(fl) - NEAR);
export const legNow = (T, L, sg, raw) => { const [f, o, r] = hipAngles(T.P, L, sg), f1 = fit(f, LH.f), c = qOf(rel(frame(L.t2, L.e), L.F)); if (raw) return { f, o, r, b: L.bend, c }; return { f: f1, o: hipOutOf(f1, o), r: fit(r, LH.r), b: L.bend, c }; }; // raw: exactly as it is. Otherwise as near as a joint goes
export const armNow = (T, A, sg, raw) => { const [u, b, x, r] = shoulderAngles(T.R, A, sg), [w, s, p] = wristAngles(A, sg); if (raw) return { d: into(T.R, A.t1), r, b: A.bend, w, s, p, lift: A.lift, fwd: A.fwd }; return { d: into(T.R, A.t1), r: fit(r, LH.t), b: A.bend, w: fit(w, LH.w), s: fit(s, LH.s), p: fit(p, LH.p), lift: A.lift, fwd: A.fwd }; };
const arc = (a, b, u) => { const o = Math.acos(clamp(dot(a, b), -1, 1)); return o < .02 ? norm(mix(a, b, u)) : norm(add(a.map(v => v * Math.sin((1 - u) * o)), b, Math.sin(u * o))); };
// u: how far along. fold: how much further the elbow or knee bends on the way. A: where it was, G: where it's going, both as joint angles, so at 1 it's exactly there. The wall pushes it out if it would go through
const clear = (to, zz, k) => (to[2] < zz ? [to[0], to[1], lerp(zz, to[2], k)] : to), near1 = u => Math.max(sm(.5, 1, u), 1 - sm(0, .45, u));
const shinMost = b => (RANGE.shinTurn * sm(0, 60 * RAD, b) + 4) * RAD, shinTurn = (e, t1, t2, F) => { const k = orth(e, t2), f = orth(F[2].map(v => -v), t2); return Math.abs(dot(F[2], t2)) > .97 ? 0 : about(k, f, t2); }; // how far the foot is turned from the way the knee bends
export function swingLeg(sk, T, i, A, G, u, fold, toe, wall) {
  const S = sk.side[i], sg = i ? 1 : -1, hj = add(T.H, on(T.P, S.hip)), fl = lerp(A.f, G.f, u) + fold * .35, o0 = lerp(A.o, G.o, u), o = lerp(o0, hipOutOf(fl, o0), sm(0, .3, u)), r = lerp(A.r, G.r, u), F0 = Math.cos(fl), s = Math.sin(fl), so = Math.sin(o), co = Math.cos(o), sr = Math.sin(r), cr = Math.cos(r); let bend = clamp(lerp(A.b, G.b, u) + fold, 5 * RAD, 136 * RAD);
  let t1 = on(T.P, [sg * so, -co * F0, -co * s]), e = on(T.P, [sg * co * sr, so * F0 * sr + s * cr, so * s * sr - F0 * cr]), kn = add(hj, t1, S.thigh), t2 = hinge(t1, e, bend), an = add(kn, t2, S.shin); const c = rOf(slerp(A.c, G.c, u)), full = wall.over || wall, to = clear(an, Math.max(full(an[0], an[1]) + .12, full(an[0], an[1] - .1) + .24), near1(u));
  if (to !== an) { const Q = twoBone(hj, to, S.thigh, S.shin, orth(e, norm(sub(to, hj))), 4 * RAD, 138 * RAD); kn = Q.mid; an = Q.end; bend = Q.bend; t1 = norm(sub(kn, hj)); t2 = norm(sub(an, kn)); e = orth(e, t1); } let F = times(frame(t2, across(t1, e, bend)), c); { const [a] = ankleAngles({ t2, F, f: F[2].map(v => -v) }, sg), m = fit(a, LH.a); if (m !== a) { const G1 = F.map(v => turn(v, F[0], m - a)), [b1] = ankleAngles({ t2, F: G1, f: G1[2].map(v => -v) }, sg); F = Math.abs(b1 - m) < .02 ? G1 : F.map(v => turn(v, F[0], a - m)); } }
  { const w = shinTurn(across(t1, e, bend), t1, t2, F), m = clamp(w, -shinMost(bend), shinMost(bend)); if (m !== w && u > 0) F = F.map(v => turn(v, t2, (m - w) * sm(0, .3, u))); }
  { const roll = F => ankleAngles({ t2, F, f: F[2].map(v => -v) }, sg)[1], v = roll(F), m = fit(v, LH.v); if (m !== v) F = [m - v, v - m].map(a => F.map(q => turn(q, F[2], a))).sort((a, b) => Math.abs(roll(a) - m) - Math.abs(roll(b) - m))[0]; } // the sole turned no further in or out than an ankle goes
  return { hj, kn, an, F, held: add(an, on(F, toe || [0, -.1, -.2])), bend, gap: 0, under: 0, e: orth(e, norm(sub(an, hj))), t1, t2, f: F[2].map(v => -v), toe };
}
// the upper arm no further back, or across the chest, than a shoulder goes
const reach = (d, sg) => { for (let n = 0; n < 2; n++) { const m = armBackMost(Math.acos(clamp(-d[1], -1, 1))) - .07, w = -Math.sin(RANGE.armAcross * RAD - NEAR); if (d[2] > m) { const k = Math.sqrt((1 - m * m) / Math.max(1e-6, d[0] * d[0] + d[1] * d[1])); d = [d[0] * k, d[1] * k, m]; } if (d[0] * sg < w) { const k = Math.sqrt((1 - w * w) / Math.max(1e-6, d[1] * d[1] + d[2] * d[2])); d = [w * sg, d[1] * k, d[2] * k]; } } return d; };
// from low to high an arm goes round by the front and the side, never through the ribs
const round = (a, b, u, sg) => { const w = sm(.25, -.8, dot(a, b)); if (!w) return arc(a, b, u); const m = norm(add(add(a, b), [sg * .8, -.1, -.55], 1.6 * w)); return arc(arc(a, m, u), arc(m, b, u), u); };
const natural = (ul, sg) => { const g0 = norm([sg * .3, .6, -.74]); return orth(swing(g0, ul, orth([sg * .6, -.7, .3], g0)), ul); }; // where an elbow points of its own accord, for a hand in this direction from the shoulder
// what an arm is on its way to, followed smoothly: k is how far to go there this time
export const follow = (a, b, k) => { if (!a) return b; const c = { d: norm(mix(a.d, b.d, k)) }; for (const n of ['r', 'b', 'w', 's', 'p', 'lift', 'fwd']) c[n] = lerp(a[n], b[n], k); return c; };
export function swingArm(sk, T, i, A, G, u, fold, part, wall, keep, via) { // via: {to: moves the wrist's path, off: how much the hand still keeps the way round it had, R, on: how far the wrist has turned to what it will be}. keep.a: how far round the elbow has had to go to stay in range, kept from frame to frame so it never jumps
  const S = sk.side[i], sg = i ? 1 : -1, cl = add(T.p, on(T.R, S.cl)), l = (a, b) => lerp(a, b, u), sh = add(cl, on(T.R, turn(turn(S.bar, [0, 0, 1], sg * l(A.lift, G.lift)), [0, 1, 0], sg * l(A.fwd, G.fwd)))), d0 = round(A.d, G.d, u, sg), d = norm(mix(d0, reach(d0, sg), sm(0, .3, u))), b0 = clamp(l(A.b, G.b) + fold, 5 * RAD, 144 * RAD);
  const e0 = turn(orth(swing([sg * .5, 0, -.866], d, [-sg * .853, .174, -.492]), d), d, sg * l(A.r, G.r)).map(v => -v), w0 = add(d.map(v => v * S.upper), hinge(d, e0, b0), S.fore), ul0 = norm(w0), s0 = about(natural(ul0, sg), orth(e0, ul0), ul0), wr0 = add(sh, on(T.R, w0)); const to = via ? via.to(wr0, sh) : clear(wr0, wall(wr0[0], wr0[1]) + .10, near1(u)), ul = into(T.R, norm(sub(to, sh))), nat = natural(ul, sg);
  const at = a => { const Q = twoBone(sh, to, S.upper, S.fore, on(T.R, turn(nat, ul, s0 + a)), 4 * RAD, 146 * RAD), t1 = norm(sub(Q.mid, sh)); return { Q, t1, e: orth(on(T.R, turn(nat, ul, s0 + a)), t1) }; }, bad = a => { const P = at(a), [up, bk, x, r] = shoulderAngles(T.R, P, sg); return (over(r, LH.t) ** 2 + Math.max(0, Math.sin(bk) - armBackMost(up) + .02) ** 2 + Math.max(0, x - RANGE.armAcross * RAD + NEAR) ** 2) * 60 + a * a * .5 + (a - keep.a) ** 2 * 3; };
  if (u >= 1) keep.a = 0; else { let a = keep.a; for (let n = 0; n < 3; n++) { const h = .02, f0 = bad(a - h), f1 = bad(a), f2 = bad(a + h), g = (f2 - f0) / (2 * h), c = Math.max(2, (f0 - 2 * f1 + f2) / (h * h)); a -= clamp(g / c, -.1, .1); } keep.a = a * (1 - sm(.85, 1, u)); }
  const { Q, t1, e } = at(keep.a), t2 = norm(sub(Q.end, Q.mid)), lat = norm(cross(e, t1)).map(v => v * sg), v = via ? Math.max(u, via.on) : u, n = mix([A.w, A.s, A.p], [G.w, G.s, G.p], v), R = handAt(t2, lat, sg, ...(via && via.off > 0 ? mix(n, bentTo(via.R, t2, lat, sg), via.off) : n));
  return { sh, cl, lift: l(A.lift, G.lift), fwd: l(A.fwd, G.fwd), el: Q.mid, wr: Q.end, R, held: add(Q.end, on(R, part || [0, .1, 0])), bend: Q.bend, gap: 0, under: 0, t1, t2, e: orth(e, norm(sub(Q.end, sh))), lat };
}
// every angle, the way a physiotherapist would read it off, in radians
export function hipAngles(P, L, sg) { const d = into(P, L.t1), out = Math.asin(clamp(sg * d[0], -1, 1)), fl = Math.atan2(-d[2], -d[1]), F = Math.cos(fl), s = Math.sin(fl), an = into(P, orth(L.e, L.t1)); return [fl, out, Math.atan2(an[0] * sg * Math.cos(out) + Math.sin(out) * (an[1] * F + an[2] * s), an[1] * s - an[2] * F)]; }
export function ankleAngles(L, sg) { const s = L.t2.map(v => -v), side = dot(s, L.F[0]) * sg; return [Math.asin(clamp(dot(L.f, s) / Math.sqrt(Math.max(1e-6, 1 - side * side)), -1, 1)), -Math.asin(clamp(side, -1, 1))]; } // [foot up, sole in]
export function shoulderAngles(R, A, sg) { const d = into(R, A.t1), a = [sg * .5, 0, -.866], up = Math.acos(clamp(-d[1], -1, 1)), b = [-sg * .853, .174, -.492], ref = orth(swing(a, d, b), d), go = into(R, orth(A.e, A.t1)).map(v => -v); return [up, Math.asin(clamp(d[2], -1, 1)), Math.asin(clamp(-sg * d[0], -1, 1)), about(ref, go, d) * sg]; } // [raised, behind, across, turned out]
export function wristAngles(A, sg) { const a = into(A.R, A.t2), z = orth(A.R[2], A.t2), p = cross(A.lat, A.t2).map(v => v * sg); const l = orth(A.lat, A.t2); return [Math.atan2(-a[2], a[1]), Math.asin(clamp(a[0] * sg, -1, 1)), Math.atan2(dot(z, p), dot(z, l))]; } // [back, thumb side, palm down]
export const hipMost = fl => (RANGE.hipOut[1] + (RANGE.hipOutBent - RANGE.hipOut[1]) * sm(10 * RAD, 75 * RAD, fl)) * RAD, armBackMost = up => Math.sin(lerp(RANGE.armBack, 18, sm(40 * RAD, 120 * RAD, up)) * RAD);
// how far the head is turned from the chest, and nodded, to look along v: as far as a neck goes, and never a sudden flip when looking nearly straight up or down
export const neck = (R, v) => { const l = into(R, norm(v)); return [clamp(Math.atan2(l[0], Math.max(.3, -l[2])), -66 * RAD, 66 * RAD), clamp(Math.asin(clamp(l[1], -1, 1)), -46 * RAD, 56 * RAD)]; };
export function angles(sk, q, B) { // for the tests: everything in degrees, named as in RANGE
  const o = { spineBend: q[6], spineSide: q[7], spineTwist: q[8] }, D = 1 / RAD, out = []; for (const k in o) out.push([k, o[k] * D, ...RANGE[k]]);
  B.leg.forEach((L, i) => { const sg = i ? 1 : -1, [f, a, r] = hipAngles(B.T.P, L, sg), [d, v] = ankleAngles(L, sg), foot = orth(L.f, L.t2), knee = orth(L.e, L.t2); out.push(['hipFlex', f * D, ...RANGE.hipFlex], ['hipOut', a * D, RANGE.hipOut[0], hipMost(f) * D], ['hipTurn', r * D, ...RANGE.hipTurn], ['knee', L.bend * D, ...RANGE.knee], ['ankle', d * D, ...RANGE.ankle], ['ankleRoll', v * D, ...RANGE.ankleRoll], ['shinTurn', Math.abs(about(knee, foot, L.t2)) * D, 0, RANGE.shinTurn * sm(0, 60 * RAD, L.bend) + 6]); });
  B.arm.forEach((A, i) => { const sg = i ? 1 : -1, [u, b, x, r] = shoulderAngles(B.T.R, A, sg), [w, s, p] = wristAngles(A, sg); out.push(['shoulderUp', A.lift * D, ...RANGE.shoulderUp], ['shoulderFwd', A.fwd * D, ...RANGE.shoulderFwd], ['armBack', b * D, -90, Math.asin(armBackMost(u)) * D], ['armAcross', x * D, -90, RANGE.armAcross], ['armTurn', r * D, ...RANGE.armTurn], ['elbow', A.bend * D, ...RANGE.elbow], ['wristBend', w * D, ...RANGE.wristBend], ['wristSide', s * D, ...RANGE.wristSide], ['forearm', p * D, ...RANGE.forearm]); });
  return out;
}
// ---------- weight. Shares of the body and where each one's middle is (Winter's tables)
const MASS = { hips: .142, belly: .139, chest: .216, head: .081, thigh: .1, shin: .0465, foot: .0145, upper: .028, fore: .016, hand: .006 };
export function middle(sk, B) {
  const m = [0, 0, 0], t = (p, w) => { m[0] += p[0] * w; m[1] += p[1] * w; m[2] += p[2] * w; }, T = B.T; t(add(T.H, T.P[1], .06), MASS.hips); t(T.sp[2].p, MASS.belly); t(add(T.p, T.R[1], -.06), MASS.chest); t(add(T.p, T.R[1], .5), MASS.head);
  for (const L of B.leg) { t(mix(L.hj, L.kn, .433), MASS.thigh); t(mix(L.kn, L.an, .433), MASS.shin); t(mix(L.an, L.held, .5), MASS.foot); } for (const A of B.arm) { t(mix(A.sh, A.el, .436), MASS.upper); t(mix(A.el, A.wr, .43), MASS.fore); t(A.held, MASS.hand); } return m;
}
// what each hand and foot has to do to hold the body still: the gentlest set of pushes and pulls that adds up. pts: [{p, w}], w how willingly it takes load. In body weights
export function forces(c, pts) {
  const M = Array.from({ length: 6 }, () => new Float64Array(7)); M[1][6] = 1; // one body weight up through the middle, no turning
  const rows = pts.map(({ p, w }) => { const r = sub(p, c), A = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [0, -r[2], r[1]], [r[2], 0, -r[0]], [-r[1], r[0], 0]]; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) M[i][j] += (A[i][0] * A[j][0] + A[i][1] * A[j][1] + A[i][2] * A[j][2]) * w; return A; });
  for (let i = 0; i < 6; i++) M[i][i] += 1e-5; // two points can't stop every turn: what's left over shows as "left"
  for (let i = 0; i < 6; i++) { const d = M[i][i]; for (let j = i; j < 7; j++) M[i][j] /= d; for (let r = 0; r < 6; r++) if (r !== i) { const f = M[r][i]; if (f) for (let j = i; j < 7; j++) M[r][j] -= f * M[i][j]; } }
  const F = pts.map(({ w }, k) => [0, 1, 2].map(a => { let s = 0; for (let i = 0; i < 6; i++) s += rows[k][i][a] * M[i][6]; return s * w; })); return F;
}

// ---------- the solver. Finds the body nearest to what's asked for that keeps its hands and feet where they are and every joint in range
// c: {hand: [..], foot: [..]} as arm() and leg() take them, each with w: 1 stays put, 0 free. want: {q, w, style}
const OF = Array.from({ length: NQ }, (_, v) => v < 6 ? [1, 1, 1, 1] : v < 9 ? [0, 0, 1, 1] : v < 11 ? [1, 0, 0, 0] : v < 13 ? [0, 1, 0, 0] : v < 14 ? [0, 0, 1, 0] : [0, 0, 0, 1]);
export function build(sk, q, c) { const T = trunk(sk, q); const L = i => c.foot[i].skip || leg(sk, T, q, i, c.foot[i]), A = i => c.hand[i].skip || arm(sk, T, q, i, c.hand[i]); return { T, leg: [L(0), L(1)], arm: [A(0), A(1)] }; } // skip: a limb in the air, already placed
const LH = { f: lim('hipFlex'), r: lim('hipTurn'), a: lim('ankle'), v: lim('ankleRoll'), t: lim('armTurn'), w: lim('wristBend'), s: lim('wristSide'), p: lim('forearm') }, BACK = [lim('spineBend'), lim('spineSide'), lim('spineTwist')], over = (x, [a, b]) => (x < a ? x - a : x > b ? x - b : 0), RL = 14, RA = 12;
function legCost(L, c, k, wall, P, s, r, o) {
  { const w = shinTurn(L.e, L.t1, L.t2, L.F), m = shinMost(L.bend); r[o + 13] = Math.max(0, Math.abs(w) - m + .03) * 18; }
  const sg = k ? 1 : -1, w = c.w ?? 1, [f, a, t] = hipAngles(P, L, sg), [d, v] = ankleAngles(L, sg), z = p => wall(p[0], p[1]); r[o] = L.gap * 85 * w; r[o + 1] = L.under * 40; r[o + 2] = over(f, LH.f) * 14; r[o + 3] = (a > hipMost(f) - NEAR ? a - hipMost(f) + NEAR : a < RANGE.hipOut[0] * RAD + NEAR ? a - RANGE.hipOut[0] * RAD - NEAR : 0) * 14; r[o + 4] = over(t, LH.r) * 14; r[o + 5] = over(d, LH.a) * 14; r[o + 6] = over(v, LH.v) * 14;
  const over2 = (a, b, u, m) => { const x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u; return Math.max(0, (wall.over || wall)(x, y) + m - a[2] - (b[2] - a[2]) * u); }; r[o + 7] = (wall.over ? over2(L.hj, L.kn, .4, .17) + over2(L.hj, L.kn, .72, .16) + over2(L.hj, L.kn, 1, .135) + over2(L.kn, L.an, .3, .11) + over2(L.kn, L.an, .62, .09) : Math.max(0, z(L.kn) + .115 - L.kn[2]) + over2(L.hj, L.kn, .6, .115) + over2(L.kn, L.an, .5, .075)) * 26; r[o + 8] = Math.max(0, z(L.an) + .07 - L.an[2]) * 20; r[o + 9] = c.hook === 'heel' ? Math.max(0, wall(L.an[0], L.an[1]) + .05 - (L.an[2] - .06 * L.F[1][2] - .33 * L.F[2][2])) * 20 : Math.max(0, .13 - L.kn[1]) * 20;
  r[o + 10] = s && s.knee ? (L.bend - s.knee[k]) * s.kneeW : 0; r[o + 11] = a * .10 + Math.max(0, a - .55) * (s ? 1.1 : .2); r[o + 12] = s ? Math.max(0, Math.abs(t) - .45) * .9 + Math.max(0, d - .3) * .9 : 0;
}
export const armIn = (A, wall) => [0, .3, .6].reduce((n, e) => { const p = mix(A.sh, A.el, e); return n + Math.max(0, wall.over(p[0], p[1]) + .15 - p[2]); }, 0); // how far an upper arm is into a hold
function armCost(A, c, k, wall, T, s, r, o) {
  const sg = k ? 1 : -1, w = c.w ?? 1, [u, b, x, t] = shoulderAngles(T.R, A, sg), [wb, ws, p] = wristAngles(A, sg); r[o] = A.gap * 60 * w; r[o + 1] = A.under * 40; r[o + 2] = Math.max(0, Math.sin(b) - armBackMost(u) + .06) * 14; r[o + 3] = Math.max(0, x - (RANGE.armAcross * RAD - NEAR)) * 14; r[o + 4] = over(t, LH.t) * 10; r[o + 5] = over(wb, LH.w) * 10; r[o + 6] = over(ws, LH.s) * 10; r[o + 7] = over(p, LH.p) * 10;
  r[o + 8] = Math.max(0, wall(A.el[0], A.el[1]) + .10 - A.el[2]) * 26; if (s && s.arms) r[o + 8] += armIn(A, wall) * 14; r[o + 9] = s && s.elbow ? (A.bend - s.elbow[k]) * s.elbowW[k] : 0; r[o + 10] = ws * .3; r[o + 11] = (A.fwd > .3 ? A.fwd - .3 : 0) * 3;
}
const NB = 40, NR = NQ + 2 * RL + 2 * RA + NB;
function bodyCost(sk, B, q, c, wall, W, r, o) { // what depends on the whole of the body
  const T = B.T, s = W.style, full = wall.over || wall, z = p => full(p[0], p[1]); let i = o; for (let k = 0; k < 3; k++) r[i++] = over(q[6 + k], BACK[k]) * 14;
  r[i++] = Math.max(0, z(T.H) + .245 - T.H[2]) * 26; r[i++] = Math.max(0, z(T.sp[2].p) + .235 - T.sp[2].p[2]) * 26; const br = add(add(T.p, T.R[1], -.08), T.R[2], -.17), hd = add(add(T.p, T.R[1], .58), T.R[2], -.13); r[i++] = Math.max(0, z(br) + .07 - br[2]) * 26; for (const e of [-1, 1]) { const rb = add(add(T.p, T.R[0], e * .21), T.R[1], -.10); r[i++] = Math.max(0, z(rb) + .13 - rb[2]) * 26; } r[i++] = Math.max(0, z(hd) + .06 - hd[2]) * 26; r[i++] = Math.max(0, .5 - T.H[1]) * 20; r[i++] = over(q[4], [-.35, .75]) * 6; r[i++] = over(q[5], [-.45, .45]) * 6;
  if (s) {
    const m = middle(sk, B); B.mid = m; if (s.mid) { r[i++] = (m[0] - s.mid[0]) * s.midW[0]; r[i++] = (m[1] - s.mid[1]) * s.midW[1]; } if (s.span) r[i++] = Math.max(0, s.span[0] - m[0], m[0] - s.span[1]) * 30; if (s.off) r[i++] = (T.H[2] - s.wall(T.H[0], T.H[1]) - s.off) * s.offW;
    if (s.load) { const pts = []; [...B.leg, ...B.arm].forEach((L, j) => { const h = j < 2 ? c.foot[j] : c.hand[j - 2]; if (h.w > .5 && h.load !== 0) pts.push({ p: L.held, w: h.load ?? (j < 2 ? 1 : .45), h, foot: j < 2 }); }); const F = forces(m, pts); let rest = [0, 1, 0]; F.forEach(f => { rest = sub(rest, f); }); r[i++] = len(rest) * 4 * s.load; pts.forEach((p, j) => { const f = F[j], g = p.foot; r[i++] = (g ? .25 : 1.1) * len(f) * s.load; r[i++] = Math.max(0, .02 - f[1]) * 5 * s.load; r[i++] = Math.max(0, g ? f[2] * -1 : (f[2]) - 0) * 1.5 * s.load * (g ? 1 : 0) + (g ? 0 : Math.max(0, -f[2] - (p.h.out ?? .3)) * 5 * s.load); }); }
    if (s.shoulders) r[i++] = (q[5] + q[7]) * s.shoulders;
  } while (i < o + NB) r[i++] = 0;
}
// The last word on every frame: no joint goes past RANGE. If one would, it's put back, even if the hand or foot then sits a touch off its hold for a frame.
const past = (x, l) => (x < l[0] - NEAR ? l[0] - NEAR : x > l[1] + NEAR ? l[1] + NEAR : x);
export function tame(sk, T, L, i, leg_, c, wall) {
  const sg = i ? 1 : -1; let hit = 0; const p = (x, l) => { const y = past(x, l); if (Math.abs(y - x) > .002) hit = 1; return y; };
  if (leg_) {
    const a = legNow(T, L, sg, 1), [k, v] = ankleAngles(L, sg), w = shinTurn(L.e, L.t1, L.t2, L.F); a.f = p(a.f, LH.f); a.o = p(a.o, [RANGE.hipOut[0] * RAD + NEAR, hipMost(a.f) - NEAR]); a.r = p(a.r, LH.r); p(k, LH.a); p(v, LH.v); p(w, [-shinMost(L.bend), shinMost(L.bend)]);
    return hit ? swingLeg(sk, T, i, a, a, 1, 0, L.toe, wall) : L;
  }
  const a = armNow(T, L, sg, 1), d = reach(a.d, sg), o = len(sub(d, a.d)); a.r = p(a.r, LH.t); a.w = p(a.w, LH.w); a.s = p(a.s, LH.s); a.p = p(a.p, LH.p); if (o > NEAR) { hit = 1; a.d = norm(mix(d, a.d, NEAR / o)); }
  return hit ? swingArm(sk, T, i, a, a, 1, 0, c.part, wall, { a: 0 }) : L;
}
// how badly a limb would be bent, right now, if it were already on what it's going to
const TMP = new Float64Array(16);
export function strain(B, c, k, leg_, wall) { let s = 0; if (leg_) legCost(B.leg[k], c, k, wall, B.T.P, null, TMP, 0); else armCost(B.arm[k], c, k, wall, B.T, null, TMP, 0); for (let i = 0; i < 10; i++) s += TMP[i] * TMP[i]; return s; }
const mem = () => ({ r: new Float64Array(NR), r2: new Float64Array(NR), J: new Float64Array(NR * NQ), A: Array.from({ length: NQ }, () => new Float64Array(NQ + 1)) }), MEM = mem();
function limbs(sk, B, c, wall, W, r, on_) { const T = B.T; for (let i = 0; i < 4; i++) { if (!on_[i]) continue; const k = i & 1, h = i < 2 ? c.foot[k] : c.hand[k], o = NQ + (i < 2 ? k * RL : 2 * RL + k * RA), n = i < 2 ? RL : RA, m = h.ramp ?? 1; if (h.skip || !m) { r.fill(0, o, o + n); continue; } if (i < 2) legCost(B.leg[k], h, k, wall, T.P, W.style, r, o); else armCost(B.arm[k], h, k, wall, T, W.style, r, o); if (m < 1) for (let j = o; j < o + n; j++) r[j] *= m; } } // ramp: a limb on its way to a hold counts for more the nearer it is, so the body is ready for it
function all(sk, B, q, c, wall, W, r) { for (let v = 0; v < NQ; v++) r[v] = (q[v] - W.q[v]) * W.w[v]; limbs(sk, B, c, wall, W, r, [1, 1, 1, 1]); bodyCost(sk, B, q, c, wall, W, r, NQ + 2 * RL + 2 * RA); let s = 0; for (let i = 0; i < NR; i++) s += r[i] * r[i]; return s; }
const MOST = [.12, .12, .12, .25, .2, .2, .2, .2, .25, .4, .3, .4, .3, .5, .5]; // the furthest one go may change each number
export function solve(sk, q, c, wall, W, goes = 2, lam = 1e-3) {
  const { r, r2, J, A } = MEM; q = Float64Array.from(q); let B = build(sk, q, c), cost = all(sk, B, q, c, wall, W, r);
  for (let n = 0; n < goes; n++) {
    for (let v = 0; v < NQ; v++) {
      const h = 1e-4, was = q[v], on_ = OF[v], f = c.foot, d = c.hand; q[v] += h; const T = v < 9 ? trunk(sk, q) : B.T, N = { T, leg: [on_[0] && !f[0].skip ? leg(sk, T, q, 0, f[0]) : B.leg[0], on_[1] && !f[1].skip ? leg(sk, T, q, 1, f[1]) : B.leg[1]], arm: [on_[2] && !d[0].skip ? arm(sk, T, q, 0, d[0]) : B.arm[0], on_[3] && !d[1].skip ? arm(sk, T, q, 1, d[1]) : B.arm[1]] };
      r2.set(r); r2[v] = (q[v] - W.q[v]) * W.w[v]; limbs(sk, N, c, wall, W, r2, on_); if (v < 9 || W.style) bodyCost(sk, N, q, c, wall, W, r2, NQ + 2 * RL + 2 * RA); q[v] = was; for (let i = 0; i < NR; i++) J[i * NQ + v] = (r2[i] - r[i]) / h;
    }
    for (let i = 0; i < NQ; i++) for (let j = i; j <= NQ; j++) { let s = 0; for (let k = 0; k < NR; k++) { const a = J[k * NQ + i]; if (a) s += a * (j < NQ ? J[k * NQ + j] : -r[k]); } A[i][j] = s; if (j < NQ) A[j][i] = s; }
    let better = false; for (let tries = 0; tries < 4 && !better; tries++) {
      const M = A.map(x => Float64Array.from(x)); for (let i = 0; i < NQ; i++) M[i][i] = M[i][i] * (1 + lam) + 1e-4 + lam;
      for (let i = 0; i < NQ; i++) { const d = M[i][i]; for (let k = i + 1; k < NQ; k++) { const f = M[k][i] / d; if (f) for (let j = i; j <= NQ; j++) M[k][j] -= f * M[i][j]; } } const x = new Float64Array(NQ); for (let i = NQ - 1; i >= 0; i--) { let s = M[i][NQ]; for (let j = i + 1; j < NQ; j++) s -= M[i][j] * x[j]; x[i] = s / M[i][i]; }
      let big = 1; for (let i = 0; i < NQ; i++) big = Math.max(big, Math.abs(x[i]) / MOST[i]); const q1 = q.map((v, i) => { const to = v + x[i] / big, l = i > 5 && i < 9 && BACK[i - 6]; return l ? clamp(to, Math.min(v, l[0] - .02), Math.max(v, l[1] + .02)) : to; }), B1 = build(sk, q1, c), c1 = all(sk, B1, q1, c, wall, W, r2); if (c1 < cost) { q = q1; B = B1; better = cost - c1 > 1e-7; cost = c1; r.set(r2); lam = Math.max(1e-5, lam * .3); if (!better) return { q, B, cost }; } else lam = lam * 8 + 1e-4;
    }
    if (!better) break;
  }
  return { q, B, cost };
}
// for working on it: what's pulling the body about, biggest first
export function parts(sk, q, c, wall, W) { const r = new Float64Array(NR), B = build(sk, q, c); all(sk, B, q, c, wall, W, r); const L = ['gap', 'under', 'hipFlex', 'hipOut', 'hipTurn', 'ankle', 'ankleRoll', 'kneeWall', 'ankleWall', 'kneeMat', 'kneeStyle', 'out', 'turnStyle', 'shinTurn'], A = ['gap', 'under', 'back', 'across', 'turn', 'wristBend', 'wristSide', 'forearm', 'elbowWall', 'elbowStyle', 'ws', 'fwd'], Bd = ['spineBend', 'spineSide', 'spineTwist', 'hipWall', 'bellyWall', 'chestWall', 'headWall', 'floor', 'pitch', 'roll', 'midX', 'midY', 'off']; const name = i => i < NQ ? 'q' + i : i < NQ + 2 * RL ? 'LR'[(i - NQ) / RL | 0] + '.leg.' + L[(i - NQ) % RL] : i < NQ + 2 * RL + 2 * RA ? 'LR'[(i - NQ - 2 * RL) / RA | 0] + '.arm.' + A[(i - NQ - 2 * RL) % RA] : 'body.' + (Bd[i - NQ - 2 * RL - 2 * RA] || 'load'); return [...r].map((v, i) => [name(i), v * v]).filter(x => x[1] > .3).sort((a, b) => b[1] - a[1]); }
