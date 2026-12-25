// Part of tests/gym.test.cjs: climbs whole routes with draft B's climber, with no pictures, and measures every single frame. One of these runs on each processor.
import { parentPort, workerData as W } from 'worker_threads'; import fs from 'fs'; import zlib from 'zlib';
import { angles, forces, middle } from '../drafts/src/body.mjs'; import { makeClimb } from '../drafts/src/climb.mjs'; import { find, NAMES } from '../drafts/src/route.mjs'; import { sub, len, dist } from '../gym/grip.mjs';
const b = zlib.gunzipSync(fs.readFileSync(new URL('../drafts/files/climber.bin', import.meta.url))), J = JSON.parse(b.subarray(4, 4 + b.readUInt32LE(0))).joints, wall = (x, y) => { const k = y - 3.3; return k < -.4 ? 0 : k > .4 ? k * .17 : .17 * (k + .4) * (k + .4) / 1.6; };
let sd = 7; Math.random = () => (sd = sd * 16807 % 2147483647) / 2147483647;
const M = {}, up = (k, v, w) => { if (!(v <= (M[k] || [-1e9])[0])) M[k] = [v, w]; }, all = {}, put = (k, v) => (all[k] ||= []).push(v), seen = {}, late = {};
const s = makeClimb(J, wall), sk = s.sk, bones = s => [...s.B.leg.flatMap((L, i) => [len(sub(L.hj, L.kn)) - sk.side[i].thigh, len(sub(L.kn, L.an)) - sk.side[i].shin]), ...s.B.arm.flatMap((A, i) => [len(sub(A.sh, A.el)) - sk.side[i].upper, len(sub(A.el, A.wr)) - sk.side[i].fore])];
let was = null;
function frame(at) {
  s.step(1 / 60); for (const e of bones(s)) up('bone', Math.abs(e), at);
  for (const [j, v, lo, hi] of angles(sk, s.q, s.B)) { up('joint', Math.max(lo - v, v - hi), `${j} ${v.toFixed(0)} (${(+lo).toFixed(0)} to ${(+hi).toFixed(0)}) ${at}`); if (j === 'shinTurn') up('kneefoot', v, at); }
  const [yaw] = s.body().head; up('neck', Math.abs(yaw) * 57.296, at); if (was !== null) up('whip', Math.abs(yaw - was) * 60, at); was = yaw;
  s.hand.forEach((h, i) => { if (h.w >= .5 && !h.fly) { const e = dist(s.B.arm[i].held, h.p); up('hand', e, at); put('slip', e); } }); s.foot.forEach((f, i) => { if (f.on && !f.fly) { const e = dist(s.B.leg[i].held, f.p); up(f.hook ? 'hook' : 'foot', e, at); put('slip', e); if (f.hook) put('hooked', 1); } });
}
// at rest: does what the hands and feet can do add up to one body weight, held still, and how much of it is on the feet?
function rest(at) {
  const m = middle(sk, s.B), P = []; s.foot.forEach((f, i) => { if (f.on && !f.fly) P.push({ p: s.B.leg[i].held, w: 1, foot: 1 }); }); s.hand.forEach((h, i) => { if (h.w >= .5 && !h.fly) P.push({ p: s.B.arm[i].held, w: .45 }); });
  if (P.length < 3) return; const F = forces(m, P); let feet = 0, wrong = 0; P.forEach((p, i) => { if (p.foot) feet += F[i][1]; wrong = Math.max(wrong, p.foot ? Math.max(-F[i][1], -F[i][2]) : F[i][2]); }); put('feet', feet); up('wrongway', wrong, at); put('wrong', wrong); const xs = P.map(p => p.p[0]); const out = Math.max(Math.min(...xs) - m[0], m[0] - Math.max(...xs)); up('outside', out, at); put('tip', out);
}
function climb(tiers, seed, moves, only) {
  s.shakeAt = 1e9; s.load(7, only ? tiers : [], seed); was = null; for (let i = 0; i < 30; i++) frame('start ' + seed);
  moves.forEach((t, k) => { let hit = 0, t0, wait = 0; s.shakeAt = 1e9; while ((s.busy || !s.plan[t]) && ++wait < 400) frame('resting on route ' + seed); t0 = s.t; if (s.answer(t, () => {}, () => { hit ||= s.t - t0; }) === false) up('stuck', 1, `route ${seed}, no answer to move ${k + 1}`); const at = () => `route ${seed}, move ${only ? tiers.length + 1 : k + 1}, ${s.move} at ${(s.t - t0).toFixed(2)} s`; seen[s.move] = (seen[s.move] || 0) + 1; let f = 0; const mv = s.move; do frame(at()); while (s.busy && ++f < 400); if (f >= 400) up('stuck', 1, at()); if (t) (late[mv] ||= []).push(hit || 9); for (let i = 0; i < 45; i++) frame(at()); for (let i = 0; i < 40 && [...s.hand, ...s.foot].some(h => h.fly); i++) frame(at()); rest(at()); }); // measured with every hand and foot down, not while one is being shifted
}
for (const j of W.jobs) {
  if (j.type) { const F = find(j.type, 7, j.nth || 0); climb(F.tiers, F.seed, [F.t], 1); }
  else if (j.hold) { const q = j.q, A = s.try([1 + q % 5, 1 + (q * 3 + 1) % 5], j.hold, q * 7, null), R = A.rest, h = R.c.hand, T = h[1].p && h[1].p[1] > h[0].p[1] ? 1 : 0, top = h[T], H = R.B.T.H, C = R.B.T.C, g = T ? 1 : -1, D = 57.3, el = i => R.B.arm[i].bend * D, kn = R.B.leg.map(L => L.bend * D);
    (all.rests ||= []).push([j.hold, q, [H[2] - wall(H[0], H[1]), top.p[1] - H[1], (H[0] - top.p[0]) * g, R.q[3] * g * D, R.q[5] * g * D, Math.atan2(C[2] - H[2], C[1] - H[1]) * D, el(T), el(1 - T), Math.max(...kn), Math.min(...kn)]]); }
  else { climb([], j.seed, Array.from({ length: 7 }, (_, i) => { const r = (j.seed * 7919 + i * 104729 + j.seed * i * 31) % 100; return r < 12 ? 0 : r < 36 ? 1 : r < 58 ? 2 : r < 76 ? 3 : r < 90 ? 4 : 5; })); s.top(); let f = 0; do frame(`route ${j.seed}, the top`); while (s.busy && ++f < 500); }
}
parentPort.postMessage({ M, slip: (all.slip || []).sort((x, y) => x - y).filter((_, i, a) => i % 50 === 0 || i > a.length - 3), n: (all.slip || []).length, off: (all.slip || []).filter(e => e > .03).length, tip: all.tip || [], hooked: (all.hooked || []).length, feet: all.feet || [], wrong: all.wrong || [], rests: all.rests || [], seen, late });
