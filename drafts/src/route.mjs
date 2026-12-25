// A route and its moves, as a setter and a climber would think of them: where the holds and footholds go, and which way of climbing suits each gap. Only rules and the route's own number, no drawing and no solving, so the same day and the same catches always give the same moves.
import { clamp } from '../../gym/grip.mjs';
export const rng = r => { r = Math.floor(r) % 2147483646 + 1; const f = () => (r = r * 16807 % 2147483647) / 2147483647; f(); f(); return f; };
export const FIRST = 3.05, FEET = 3.05, EDGE = 1.32; // how high the first hold is, how far a foothold is below the hold it's for, where the wall's right-hand edge is
// the room each kind of hold takes up: half its width, half its height, how far it sticks out. TOP: where toes or a heel sit on it, up from its middle and out from the wall
export const ROOM = [0, [.38, .24, .31], [.11, .38, .33], [.40, .285, .27], [.40, .13, .23], [.29, .28, .23]], TOP = [0, [.054, .27], 0, [.235, .13], [.069, .16], [.225, .12]];
export const NAMES = { static: 'Static reach', flag: 'Side flag', inside: 'Inside flag', outside: 'Outside flag', backstep: 'Backstep', drop: 'Drop knee', high: 'High step and rock-over', heel: 'Heel hook', toe: 'Toe hook', swap: 'Foot swap', smear: 'Smear', lock: 'Lock-off', cross: 'Cross-through', match: 'Match', bump: 'Bump', side: 'Sidepull', gaston: 'Gaston', under: 'Undercling', dead: 'Deadpoint', lunge: 'One-handed lunge', dyno: 'Dyno', cut: 'Feet cut loose', campus: 'Campus move', slap: 'Miss: slaps and slides off', barn: 'Miss: swings open like a door', pop: 'Miss: a foot slips', short: 'Miss: jumps and falls short' };
export const SHOW = ['dyno', 'heel', 'toe'], MISS = ['slap', 'barn', 'pop', 'short'];
const inRoom = (x, y, p, m = 0) => Math.hypot((x - p[0]) / (.38 + m), (y - p[1]) / (.27 + m)) < 1;
// Every route mixes five kinds of gap: an ordinary one, a long one, a wide one, one past the other hand and a short one. Some holds are turned to be pulled sideways or from below
export function makeRoute(n, seed) {
  const rr = rng(seed * 7919 + 13), spots = [], low = [], high = []; let bag = [], last = 'norm', x = -(.30 + rr() * .2), y = FIRST + (rr() - .5) * .1, top = 0; spots.push([x, y, Math.round((rr() - .5) * 24), '']);
  for (let k = 1; k < n; k++) {
    let f = 'norm'; if (k > 1) { if (!bag.length) { bag = ['long', 'wide', 'cross', 'near', 'norm']; for (let i = 4; i > 0; i--) { const j = Math.floor(rr() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; } } let j = bag.findIndex(q => q !== last && !(q === 'cross' && x * (top ? 1 : -1) > .5) && !(k < 3 && q === 'wide')); f = bag.splice(Math.max(0, j), 1)[0]; }
    const i = 1 - top, sg = i ? 1 : -1, r1 = rr(), r2 = rr(), r3 = rr(); let nx, dy, turn = ''; if (f === 'long') { nx = x * .35 + sg * (.14 + r1 * .16); dy = .82 + r2 * .08; } else if (f === 'wide') { nx = sg * (.68 + r1 * .12); dy = .28 + r2 * .12; turn = r3 < .45 ? 'side' : ''; } else if (f === 'cross') { nx = x - sg * (.28 + r1 * .1); dy = .42 + r2 * .1; } else if (f === 'near') { nx = x + sg * (.36 + r1 * .12); dy = .26 + r2 * .1; turn = r3 < .4 ? 'under' : r3 < .75 ? 'gaston' : ''; } else { nx = sg * (.40 + r1 * .18); if (x * sg > .3) nx = x + sg * .14; dy = .5 + r2 * .12; }
    x = clamp(nx, -.82, .82); y += dy; top = i; last = f; spots.push([x, y, Math.round((rr() - .5) * 24), turn]);
  }
  // footholds: one for every move, left and right in turn under the climber, and a small edge below each hold for a hand that found nothing there
  const free = (x, y, own) => !spots.some((p, j) => j !== own && inRoom(x, y, p, .05)) && Math.abs(x) < 1.1, near = (x, y, own) => { for (const [a, b] of [[0, 0], [.1, 0], [-.1, 0], [0, -.1], [.18, -.05], [-.18, -.05], [0, .1], [.28, 0], [-.28, 0], [0, -.2]]) if (free(x + a, y + b, own)) return [x + a, y + b]; return [x, y]; };
  low.push(null); for (let k = 1; k <= n; k++) { const s = k & 1 ? 1 : -1, a = spots[k - 1], b = spots[k] || [a[0] * .5, a[1] + .5], was = low[k - 1] || [-.2, 0], yy = clamp(b[1] - FEET + (rr() - .5) * .08, Math.max(.36, was[1] + .24), Math.max(.42, was[1] + .64)), mid = (a[0] + b[0]) * .3; let xx = mid + s * (.17 + rr() * .07); if (Math.abs(xx - was[0]) < .27) xx = was[0] + s * .27; low.push([...near(xx, yy, -1), Math.round((rr() - .5) * 20)]); }
  spots.forEach((p, k) => high.push([...near(p[0] * .94, p[1] - .47, k), Math.round((rr() - .5) * 20)])); return { spots, low, high };
}
// how a hold ends up turned: jugs and edges go any way round, a pinch leans, and slopers and pockets always sit upright
export const turnOf = (p, sgn, t) => { const a = p[3]; if (t === 1 || t === 4) return a === 'side' ? -sgn * 78 : a === 'gaston' ? sgn * 74 : a === 'under' ? 180 + p[2] * .4 : p[2]; if (t === 2) return a === 'side' ? -sgn * 32 : a === 'gaston' ? sgn * 24 : p[2]; return p[2]; };
// ---------- choosing. hands: which hold each hand is on ({k, off}), off when two share
export const start = () => ({ hand: [null, null], last: '', lastMiss: '', used: {}, show: 0 });
const WIDE = [0, 1, 0, 1, 1, 0], PULL = [0, 1, 1, 0, 1, 0]; // room for two hands. good enough to jump from
export function pick(route, k, t, st, tiers, seed, force) {
  const { spots, low, high } = route, n = spots.length, p = spots[k], place = r => (r ? (tiers[r.k] ? spots[r.k] : high[r.k]) : null), [L, R] = st.hand, share = L && R && L.k === R.k, on = share ? 1 : L && (!R || L.k > R.k) ? 0 : 1, b = place(st.hand[on]), i = !b ? (k & 1) : share ? (p[0] >= b[0] ? 1 : 0) : 1 - on, sg = i ? 1 : -1, held = b ? tiers[st.hand[on].k] || 0 : 0, out = { k, t, i, held };
  if (k < 1 || !b) return { ...out, type: t ? 'static' : 'slap' };
  const F = low[k], D = low[k - 1] || [-.2 * (F[0] > 0 ? 1 : -1), 0], up = F[0] > D[0] ? 1 : 0, dn = 1 - up, dx = p[0] - b[0], dy = p[1] - b[1], gap = Math.hypot(dx, dy), past = !share && dx * -sg > .1, xb = (p[0] + b[0]) * .3, hip = b[1] - 1.75, then = p[1] - 1.72, steep = p[1] > 4.6, rr = rng(seed * 131 + k * 977 + t * 31), C = {}; Object.assign(out, { up });
  if (!t) { C.slap = 1; C.barn = held === 5 ? 0 : .9; C.pop = k > 1 ? .9 : 0; C.short = PULL[held] && k > 1 && !past ? .8 : 0; C[st.lastMiss] = 0; }
  else {
    // something to hook: a hold out to the side of the lower foot at about hip height, or the edge of the wall
    let heel = null, toe = null, step = null; for (let j = k - 2; j >= 0; j--) { const h = tiers[j], q = spots[j]; if (!h || st.hand.some(r => r && r.k === j) || Math.abs(turnOf(q, 1, h)) > 60) continue; const s = q[0] > xb ? 1 : 0, dir = s ? 1 : -1, w = Math.abs(q[0] - xb), at = q[1] + (TOP[h] ? TOP[h][0] : 0); if (TOP[h] && !heel && s === dn && w > .5 && w < 1.15 && at - hip < .30 && at - F[1] < 1.42 && at - hip > -.3 && at - then > -.62) heel = { j, at: [q[0] - dir * ROOM[h][0] * .35, at] }; if (h !== 4 && !toe && s === dn && w > .5 && w < .95 && q[1] - hip > -.75 && q[1] - hip < .15) toe = { j, dir, at: [q[0] + dir * (ROOM[h][0] + .015), q[1]] }; if (TOP[h] && !step && at - hip > -.62 && at - hip < .06 && w < .55 && (q[0] > F[0]) === (dn === 1)) step = { j, at: [clamp(F[0] + (dn ? 1 : -1) * .3, q[0] - ROOM[h][0] * .6, q[0] + ROOM[h][0] * .6), at] }; }
    if (dn === 1 && xb > -.12 && hip > 1.2) toe = { edge: 1, at: [EDGE + .012, hip - .1] }; for (let j = 0; j < k - 1 && !step; j++) { const q = high[j]; if (q[1] - hip > -.62 && q[1] - hip < .06 && Math.abs(q[0] - xb) < .5 && (q[0] > F[0]) === (dn === 1) && !st.hand.some(r => r && r.k === j)) step = { chip: j, at: [q[0], q[1] + .052] }; } Object.assign(out, { heel, toe, step });
    const calm = t === 5 || held === 5 || held === 3 || !held, tight = t === 4 || t === 2; if (past) { C.cross = 1; if (WIDE[held]) C.match = 1; }
    else {
      if (up === i) { C.flag = t === 5 ? .5 : .6; C.backstep = tight ? .9 : t === 1 ? .35 : 0; C.drop = t === 3 ? 0 : tight || t === 5 ? .9 : .3; } else { C.inside = 1.3; C.outside = 1.3; } C.swap = .5; C.static = gap < .75 ? .7 : 0; if (step) C.high = .9; if (t === 1 || t === 3) C.smear = .5; if (held !== 3 && held !== 5 && gap > .5) C.lock = t > 3 ? .7 : .3; if (t !== 5 && gap < .85) C.bump = t === 3 ? .7 : .45; if (WIDE[held] && !share && gap < .7) C.match = .5;
      if (!calm) { if (dy > .45) C.dead = .7; if (dy > .7 && t !== 3) C.lunge = 1; if (dy > .7 && WIDE[t] && !p[3]) C.dyno = t === 4 ? 1.4 : 3; if (t < 3 && gap > .55 && steep) C.cut = .8; if (t === 1 && held === 1 && gap < .75 && steep) C.campus = 1; }
    }
    C.lock = C.lock || .04; C.static = C.static || .03; if (heel) C.heel = 4; if (toe) C.toe = toe.edge ? .5 : 1; if (p[3] === 'side' && (t === 1 || t === 2 || t === 4)) C.side = 1.5; if (p[3] === 'gaston' && (t === 1 || t === 2 || t === 4)) C.gaston = 1.4; if (p[3] === 'under' && (t === 1 || t === 4)) C.under = 1.8;
    if (st.show > 1) SHOW.forEach(s => { if (C[s]) C[s] *= .06; }); else if (!st.show && k >= n - 3) SHOW.forEach(s => { if (C[s]) C[s] *= 3; });
  }
  let best = null, most = 0; for (const c of Object.keys(NAMES)) { if (!C[c]) continue; const w = C[c] * (c === st.last ? 0 : .22 ** (st.used[c] || 0)) * (.55 + rr() * .9); if (w > most) { most = w; best = c; } } out.can = Object.keys(C).filter(c => C[c]); if (force && C[force]) best = force; return { ...out, type: best || (past ? 'cross' : up === i ? 'flag' : 'outside') };
}
// where the hands are after a move, and what's been used
export function after(st, m, tiers, n) {
  const hand = [...st.hand], { k, i, type } = m, sg = i ? 1 : -1; if (type === 'match') { hand[i] = { k: hand[1 - i].k, off: sg * .22 }; hand[1 - i] = { k, off: 0 }; } else if (type === 'dyno') { hand[0] = { k, off: -.14 }; hand[1] = { k, off: .14 }; } else hand[i] = { k, off: 0 };
  if (k === n - 1 && WIDE[m.t]) { const j = hand[0] && hand[0].k === k && !(hand[1] && hand[1].k === k) ? 1 : hand[1] && hand[1].k === k && !(hand[0] && hand[0].k === k) ? 0 : -1; if (j >= 0) hand[j] = { k, off: (j ? 1 : -1) * .22, late: 1 }; } // the last hold is finished with both hands on it
  return { hand, last: type, lastMiss: m.t ? st.lastMiss : type, used: { ...st.used, [type]: (st.used[type] || 0) + 1 }, show: st.show + (SHOW.includes(type) ? 1 : 0) };
}
// the first route and catches on which a move turns up by itself, for trying moves one at a time
export function find(type, n = 7, skip = 0) { for (let q = 1; q < 900; q++) { const rr = rng(q * 53 + 5), route = makeRoute(n, q), tiers = []; let st = start(); for (let k = 0; k < n; k++) { const t = MISS.includes(type) && k > 2 ? 0 : 1 + Math.floor(rr() * 5), m = pick(route, k, t, st, tiers, q); if (m.type === type && k > (type === 'static' ? 1 : 2) && skip-- < 1) return { seed: q, tiers: [...tiers], t, k }; tiers.push(t); st = after(st, m, tiers, n); } } return null; }
