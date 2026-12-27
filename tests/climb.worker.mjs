// Part of tests/gym.test.cjs: climbs whole routes with the game's own climber, with no pictures, and measures every single frame. One of these runs on each processor.
import { parentPort, workerData as W } from 'worker_threads'; import fs from 'fs'; import zlib from 'zlib';
globalThis.WARDROBE = (await import('../wardrobe.js')).default;
import { angles, forces, middle } from '../gym/body.mjs'; import { makeClimb } from '../gym/climb.mjs'; import { makeRoute, start, rng, wallZ as wall, FIRM } from '../gym/route.mjs'; import { ROUTES, PLACES } from './places.mjs'; import { sub, len, dist } from '../gym/vec.mjs';
const b = zlib.gunzipSync(fs.readFileSync(new URL('../gym/files/climber.bin', import.meta.url))), J = JSON.parse(b.subarray(4, 4 + b.readUInt32LE(0))).joints;
let sd = 7; Math.random = () => (sd = sd * 16807 % 2147483647) / 2147483647;
const M = {}, up = (k, v, w) => { if (!(v <= (M[k] || [-1e9])[0])) M[k] = [v, w]; }, all = {}, put = (k, v) => (all[k] ||= []).push(v), seen = {}, late = {}, odd = [];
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
// ---------- is each move the one a good climber would make? The choices alone, on hundreds of routes, with all five holds tried at every gap
const plain = m => !['dyno', 'lunge'].includes(m.type), hook = m => m.type === 'heel' || m.type === 'toe', count = {}, add1 = (k, n = 1) => { count[k] = (count[k] || 0) + n; };
function judge(q) {
  const pl = s.pl, route = makeRoute(7, q), r = rng(q * 17 + 3), tiers = []; let st = start();
  for (let k = 0; k < 7; k++) {
    const go = r() < .12 ? 0 : 1 + Math.floor(r() * 5), held = tiers.length ? tiers[tiers.length - 1] : 0; let next;
    for (let t = 0; t < 6; t++) {
      Object.assign(pl.at, { route, seed: q, tiers: [...tiers], st, P: null }); const l = pl.all(pl.choices(t)), m = l[0], at = `route ${q}, hold ${k + 1}, ${held} to ${t}: ${m.name} at ${m.cost.toFixed(2)}`; if (t === go) next = m; if (!k || !t) continue; add1('gaps'); add1(m.name);
      if (JSON.stringify(pl.all(pl.choices(t))[0]) !== JSON.stringify(m)) odd.push('not the same twice: ' + at);
      const best = f => Math.min(99, ...l.filter(f).map(o => o.cost)); if (m.cost > best(() => true) + .021) odd.push('not the easiest: ' + at);
      if (!plain(m) && (best(plain) <= 5 || ![1, 2, 4].includes(t) || !st.hand.some(h => h && FIRM[tiers[h.k]]))) odd.push('jumped with a controlled way there, or between poor holds: ' + at);
      if (hook(m)) { add1('hooks'); if (best(o => !hook(o)) < m.cost - .001) odd.push('a hook that doesn’t help: ' + at); }
      const y = route.spots[k][1]; (m.leg || []).forEach((f, i) => { if (f && f.kind === 'smear') { add1('smears'); const was = st.foot[i]; if (was.id !== 'wall' && was.id !== 'mat' && y - was.p[1] < 3.45 && y - was.p[1] > 2.1) odd.push('left a good foothold to smear: ' + at); } });
      if (m.cost > 5) { add1('hard'); if (m.cost > 7) odd.push('no sensible way up: ' + at); }
    }
    tiers.push(go); st = pl.all(pl.after(st, next, tiers));
    for (const i of [0, 1]) { const f = st.foot[i], w = next.leg && next.leg[i]; if (f.kind === 'smear' && w && !['press', 'smear', 'heel', 'toe'].includes(w.kind) && w.id !== 'mat') { const top = Math.max(...st.hand.filter(h => h).map(h => route.spots[h.k][1])) - 1.64; if (w.p[1] < top - .5 && w.p[1] > top - 1.3) odd.push(`stepped off a good foothold to smear at rest: route ${q}, hold ${k + 1}`); } }
  }
}
// the same with the real body: at every gap she can really do what's chosen, on all five holds
function body(q) {
  s.load(7, [], q); const pl = s.pl, r = rng(q * 29 + 5), tiers = []; let st = start(), P = s.P; P.k = -1;
  for (let k = 0; k < 7; k++) { const go = 1 + Math.floor(r() * 5); let A; for (let t = 1; t < 6; t++) { Object.assign(pl.at, { tiers: [...tiers], st, P }); const a = pl.all(pl.planOne(t)); if (t === go) A = a; add1('tried'); if (a.list[0] && a.list.some(o => o.past)) add1('passed'); if (a.strain > 5) odd.push(`her body can’t do it: route ${q}, hold ${k + 1}, ${tiers[k - 1] || 0} to ${t}, ${a.m.name} strains ${a.strain.toFixed(1)}`); } tiers.push(go); st = A.end; P = A.rest; P.k = k; }
}
function climb(tiers, seed, moves, only, want) {
  s.shakeAt = 1e9; s.load(7, only ? tiers : [], seed); was = null; for (let i = 0; i < 30; i++) frame('start ' + seed);
  moves.forEach((t, k) => { let hit = 0, t0, wait = 0; s.shakeAt = 1e9; while ((s.busy || !s.plan[t]) && ++wait < 900) frame('resting on route ' + seed); t0 = s.t; if (s.answer(t, () => {}, () => { hit ||= s.t - t0; }) === false) up('stuck', 1, `route ${seed}, no answer to move ${k + 1}`); const w = s.way.m, big = w.at && s.way.beats.length > 1; if (want && want[k] !== undefined && w.name !== want[k]) odd.push(`route ${seed} from ${tiers}: ${w.name}, not ${want[k]}`); const at = () => `route ${seed}, move ${only ? tiers.length + 1 : k + 1}, ${s.move} at ${(s.t - t0).toFixed(2)} s`; seen[s.move] = (seen[s.move] || 0) + 1; let f = 0; const mv = s.move; do frame(at()); while (s.busy && ++f < 400); if (f >= 400) up('stuck', 1, at()); if (t) (late[big ? 'big' : 'plain'] ||= []).push(hit || 9); for (let i = 0; i < 45; i++) frame(at()); for (let i = 0; i < 40 && [...s.hand, ...s.foot].some(h => h.fly); i++) frame(at()); rest(at()); }); // measured with every hand and foot down, not while one is being shifted
}
// the real skin against the real holds, every fourth frame of a whole route: how deep each part of the body goes, in mm. And how evenly a hand moves: how much its path bends from one frame to the next
let skin = null, worn = ''; const deep = {}; async function touch(q, moves, dress, pre = '') {
  if (!skin || JSON.stringify(dress) !== worn) { worn = JSON.stringify(dress); const { makeSkin } = await import('./skin.mjs'), js = fs.readFileSync(new URL('../gym.js', import.meta.url), 'utf8'), raw = f => { const b = fs.readFileSync(new URL('../gym/files/' + f, import.meta.url)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.length); }; skin = makeSkin(new Function('window', 'document', js + ';return GYM')({}, {}), raw('climber.bin'), raw('kit.bin'), dress); }
  const { PARTS } = await import('./skin.mjs'); let f = 0, trail = [[], []]; const look = at => { s.step(1 / 60); s.hand.forEach((h, i) => { const l = trail[i]; l.push(s.B.arm[i].wr); if (l.length > 3) l.shift(); if (l.length === 3) { const b = Math.hypot(...[0, 1, 2].map(r => l[0][r] - 2 * l[1][r] + l[2][r])) * 570; put('bend', b); up('bend', b, at); } });
    if (f++ % 4) return; const D = skin.measure(s); PARTS.forEach((p, i) => { for (const e of [0, 1]) { const [d, o] = D[i][e], h = s.hand[e]; let k = p === 'hands' ? (h.fly ? (h.fly.to ? 'hands arriving' : 'hands leaving') : 'hands holding') : p === 'feet' ? (s.foot[e].fly ? 'feet moving' : 'feet standing') : p; k = pre + k; (deep[k] ||= []).push(d); up(k, d, `${at}, in ${o ? (o.t === 6 ? 'a foot chip' : 'hold ' + (o.k + 1)) : ''}`); } }); };
  s.shakeAt = 1e9; s.load(7, [], q); trail = [[], []]; moves.forEach((t, k) => { let g = 0; while ((s.busy || !s.plan[t]) && ++g < 900) look('resting on route ' + q); const t0 = s.t; s.answer(t, () => {}, () => {}); g = 0; do look(`route ${q}, move ${k + 1}, ${s.move} at ${(s.t - t0).toFixed(2)} s`); while (s.busy && ++g < 400); for (let i = 0; i < 30; i++) look(`route ${q}, after move ${k + 1}, ${s.move}`); });
}
const made = q => Array.from({ length: 7 }, (_, i) => { const r = (q * 7919 + i * 104729 + q * i * 31) % 100; return r < 12 ? 0 : r < 36 ? 1 : r < 58 ? 2 : r < 76 ? 3 : r < 90 ? 4 : 5; });
for (const j of W.jobs) {
  if (j.touch) { const R = ROUTES[j.touch]; await touch(R ? R[0] : j.touch, R ? R[1] : made(j.touch), j.look, j.loose ? 'cloth ' : ''); continue; }
  if (j.judge) judge(j.judge); else if (j.body) body(j.body);
  else if (j.type) { const [q, tiers, t] = PLACES[j.type][j.nth]; climb(tiers, q, [t], 1, [j.type]); }
  else if (j.route) { const [q, tiers] = ROUTES[j.route]; climb([], q, tiers, 0, []); }
  else if (j.hold) { const q = j.q, A = s.try([1 + q % 5, 1 + (q * 3 + 1) % 5], j.hold, q * 7, null), R = A.rest, h = R.c.hand, T = h[1].p && h[1].p[1] > h[0].p[1] ? 1 : 0, top = h[T], H = R.B.T.H, C = R.B.T.C, g = T ? 1 : -1, D = 57.3, el = i => R.B.arm[i].bend * D, kn = R.B.leg.map(L => L.bend * D);
    (all.rests ||= []).push([j.hold, q, [H[2] - wall(H[0], H[1]), top.p[1] - H[1], (H[0] - top.p[0]) * g, R.q[3] * g * D, R.q[5] * g * D, Math.atan2(C[2] - H[2], C[1] - H[1]) * D, el(T), el(1 - T), Math.max(...kn), Math.min(...kn)]]); }
  else { climb([], j.seed, made(j.seed)); s.top(); let f = 0; do frame(`route ${j.seed}, the top`); while (s.busy && ++f < 500); }
}
parentPort.postMessage({ deep, bend: all.bend || [], M, slip: (all.slip || []).sort((x, y) => x - y).filter((_, i, a) => i % 50 === 0 || i > a.length - 3), n: (all.slip || []).length, off: (all.slip || []).filter(e => e > .03).length, tip: all.tip || [], hooked: (all.hooked || []).length, feet: all.feet || [], wrong: all.wrong || [], rests: all.rests || [], seen, late, odd, count });
