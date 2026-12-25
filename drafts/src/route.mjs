// A route as a setter would set it: where the holds go, and only the footholds that stretch of wall needs. Every route has one idea (balance, long reaches, going sideways, high feet, a jump, or nothing special). Only the route's own number decides, so everyone gets the same one.
// How it's climbed isn't decided here: see choose.mjs.
import { clamp } from '../../gym/grip.mjs';
export const rng = r => { r = Math.floor(r) % 2147483646 + 1; const f = () => (r = r * 16807 % 2147483647) / 2147483647; f(); f(); return f; };
export const FIRST = 3.05, EDGE = 1.32; // how high the first hold is, where the wall's right-hand edge is
// the room each kind of hold takes up: half its width, half its height, how far it sticks out. TOP: where toes or a heel sit on it, up from its middle and out from the wall
export const ROOM = [0, [.38, .27, .31], [.11, .38, .33], [.40, .285, .27], [.40, .13, .23], [.29, .28, .23]], TOP = [0, [.054, .27], 0, [.235, .13], [.069, .16], [.225, .12]];
export const NAMES = { static: 'Static reach', flag: 'Side flag', inside: 'Inside flag', outside: 'Outside flag', backstep: 'Backstep', drop: 'Drop knee', high: 'High step and rock-over', heel: 'Heel hook', toe: 'Toe hook', swap: 'Foot swap', smear: 'Smear', lock: 'Lock-off', cross: 'Cross-through', match: 'Match', bump: 'Bump', side: 'Sidepull', gaston: 'Gaston', under: 'Undercling', via: 'By way of a small edge', dead: 'Deadpoint', lunge: 'One-handed lunge', dyno: 'Dyno', slap: 'Miss: slaps and slides off', barn: 'Miss: swings open like a door', pop: 'Miss: a foot slips', short: 'Miss: jumps and falls short' };
export const MISS = ['slap', 'barn', 'pop', 'short'];
export const WIDE = [0, 1, 0, 1, 1, 0], FIRM = [0, 1, 1, 0, 1, 0]; // room for two hands. good enough to jump from
// what each kind of route asks for, and how often
export const IDEAS = {
  plain: { plain: 6, long: 1 }, balance: { one: 4, plain: 2, blank: 1, through: 1 }, reachy: { long: 4, plain: 2, small: 1, wide: 1 },
  sideways: { wide: 4, through: 2, plain: 1, one: 1 }, steps: { high: 4, plain: 2, one: 1 }, jump: { plain: 3, long: 1, one: 1, small: 1 } };
const inRoom = (x, y, p, m = 0) => Math.hypot((x - p[0]) / (.38 + m), (y - p[1]) / (.27 + m)) < 1;
// spots: the holds, [x, y, tilt, which way it's turned]. feet: the footholds, [x, y, tilt, 1 if it's a big one]. spare: a small edge that's bolted on by an empty bolt hole after a miss. help: what's bolted on with a hold after a jump that these holds are too poor for: [a small edge half way, a foothold]
export function makeRoute(n, seed, want) {
  const rr = rng(seed * 7919 + 13), ideas = Object.keys(IDEAS), idea = want || ideas[Math.floor(rr() * ideas.length)], W = IDEAS[idea], spots = [], feet = [], help = [], asks = [''], tilt = m => Math.round((rr() - .5) * m);
  let x = -(.28 + rr() * .2), y = FIRST + (rr() - .5) * .1, top = 0, last = 'plain', jump = idea === 'jump' ? 2 + Math.floor(rr() * Math.max(1, n - 4)) : -1; spots.push([x, y, tilt(24), '']);
  const free = (x, y) => !spots.some(p => inRoom(x, y, p, .06)) && !feet.some(p => Math.hypot(p[0] - x, p[1] - y) < .2) && Math.abs(x) < 1.12 && y > .34, put = (x, y, list = feet) => { for (const [a, b] of [[0, 0], [0, -.09], [.1, 0], [-.1, 0], [0, .1], [.14, -.1], [-.14, -.1], [.22, 0], [-.22, 0], [0, -.2], [.3, -.1], [-.3, -.1], [.42, 0], [-.42, 0], [.42, .16], [-.42, .16]]) if (free(x + a, y + b)) { list.push([x + a, y + b, tilt(20)]); return; } };
  const blocks = [], wait = []; // footholds go in once the holds near them are known, so none sits under one
  for (let k = 1; k < n; k++) {
    let kind = 'plain'; if (k === jump) kind = rr() < .5 ? 'jump' : 'spring'; else if (last === 'jump' || last === 'spring') kind = 'small'; else if (k > 1) { const l = Object.keys(W).filter(q => q === 'plain' || q !== last); let u = rr() * l.reduce((a, q) => a + W[q], 0); kind = l.find(q => (u -= W[q]) < 0) || 'plain'; }
    const i = 1 - top, sg = i ? 1 : -1, r1 = rr(), r2 = rr(), r3 = rr(), ax = x, ay = y; let nx, dy, turn = '';
    if (kind === 'through' && ax * sg < -.35) kind = 'plain'; // no room to go past the other hand
    if (kind === 'long') { nx = ax * .4 + sg * (.16 + r1 * .16); dy = 1.10 + r2 * .12; } else if (kind === 'wide') { nx = ax + sg * (.95 + r1 * .2); dy = .34 + r2 * .16; turn = r3 < .4 ? 'side' : ''; } else if (kind === 'through') { nx = ax - sg * (.42 + r1 * .16); dy = .55 + r2 * .14; }
    else if (kind === 'small') { nx = ax + sg * (.34 + r1 * .14); dy = .46 + r2 * .12; turn = r3 < .3 ? 'under' : r3 < .55 ? 'gaston' : ''; } else if (kind === 'jump') { nx = clamp(ax * .5 + sg * .12, -.3, .3); dy = 1.62 + r2 * .08; } else if (kind === 'spring') { nx = clamp(ax * .5 + sg * .3, -.5, .5); dy = 1.50 + r2 * .06; } else if (kind === 'high') { nx = sg * (.22 + r1 * .2); dy = .78 + r2 * .08; } else if (kind === 'blank') { nx = sg * (.24 + r1 * .2); dy = .50 + r2 * .1; } else { nx = sg * (.24 + r1 * .26); dy = .76 + r2 * .16; turn = kind === 'plain' && idea !== 'plain' && r3 < .16 ? 'side' : ''; }
    x = clamp(nx, -.88, .88); if (kind !== 'wide') x = clamp(x, ax - .85, ax + .85); if (kind === 'wide' && Math.abs(x - ax) < .7) { dy = .78 + r2 * .12; kind = 'plain'; turn = ''; } y += dy; top = i; last = kind; asks.push(kind); spots.push([x, y, tilt(24), turn]);
    const m = (ax + x) / 2, c = m * .75, q1 = rr(), q2 = rr(), q3 = rr(), low = y - 3.02; // where the standing foot goes for this move
    if (kind === 'one') wait.push([k, c + sg * (q3 < .55 ? .06 + q1 * .06 : -.10 - q1 * .10), low + q2 * .1]); // one foothold, on one side
    else if (kind === 'high') wait.push([k, c + sg * (.10 + q1 * .12), y - 2.60 + q2 * .06]); // one, at hip height
    else if (kind === 'wide') wait.push([k, ax * .6 - sg * (.12 + q1 * .1), low + .06], [k, x * .75 + sg * (q2 * .1), low + .16 + q3 * .12]), idea === 'sideways' && q1 < .6 && blocks.push([k, ax + (x - ax) * (.62 + q2 * .2), ay - 1.40 - q3 * .1]); // one under each hand, and sometimes a big one out at hip height
    else if (kind === 'jump' || kind === 'spring') wait.push([k, m - .20, ay - 2.32 + q1 * .06], [k, m + .22, ay - 2.26 + q2 * .06]); // two good ones to push off, and nothing after them
    else if (kind !== 'blank') kind === 'long' && q3 < .5 ? wait.push([k, c - sg * q1 * .12, low + q2 * .08]) : wait.push([k, c + sg * (.20 + q1 * .12), low + q2 * .08], ...([[k, c - sg * (.22 + q3 * .14), low - .26 + q2 * .16]]));
  }
  for (const [, a, b] of blocks) if (free(a, b)) feet.push([a, b, tilt(12), 1]);
  for (const [, a, b] of wait) if (b > .34) put(a, b); // the ground does for the lowest ones
  // a last look: every ordinary gap has somewhere to stand, even if a hold got in the way of the first idea
  for (let k = 2; k < n; k++) if (!['blank', 'jump', 'spring'].includes(asks[k])) { const p = spots[k], m = (p[0] + spots[k - 1][0]) / 2; if (!feet.some(f => p[1] - f[1] > 2.55 && p[1] - f[1] < 3.3 && Math.abs(f[0] - m) < .6)) for (const [a, b] of [[0, 2.9], [.35, 2.9], [-.35, 2.9], [.2, 3.15], [-.2, 3.15], [.5, 3.0], [-.5, 3.0]]) if (free(m + a, p[1] - b)) { feet.push([m + a, p[1] - b, 0]); break; } }
  for (let k = 2; k < n; k++) if (asks[k] === 'blank') { const p = spots[k], m = (p[0] + spots[k - 1][0]) / 2; if (!feet.some(f => p[1] - f[1] > 2.1 && p[1] - f[1] < 3.44 && Math.abs(f[0] - m) < .9)) for (const a of [0, .35, -.35, .5, -.5]) if (free(m + a, p[1] - 3.36)) { feet.push([m + a, p[1] - 3.36, 0]); break; } } // and a blank one has at least a low one to stretch up from
  put(x * .5 - .2, y - 2.72); put(x * .5 + .24, y - 2.6); // somewhere to stand at the top
  spots.forEach((p, k) => { if (asks[k] !== 'jump' && asks[k] !== 'spring') return; const a = spots[k - 1], l = [], side = p[0] > a[0] ? 1 : -1; l.push([lerp(a[0], p[0], .5) + side * .3, lerp(a[1], p[1], .5), 0]); put(p[0] * .5 - side * .16, p[1] - 3.22, l); help[k] = l; });
  return { spots, feet, spare: spots.map((p, k) => (help[k] ? [p[0], spots[k - 1][1] + 1.05, tilt(16)] : [p[0], p[1] - .15, tilt(16)])), help, idea, asks };
}
const lerp = (a, b, t) => a + (b - a) * t;
// how a hold ends up turned: jugs and edges go any way round, a pinch leans, and slopers and pockets always sit upright
export const turnOf = (p, sgn, t) => { const a = p[3]; if (t === 1 || t === 4) return a === 'side' ? -sgn * 78 : a === 'gaston' ? sgn * 74 : a === 'under' ? 180 + p[2] * .4 : p[2]; if (t === 2) return a === 'side' ? -sgn * 32 : a === 'gaston' ? sgn * 24 : p[2]; return p[2]; };
export const poor = (route, k, held, t) => !!route.help[k] && t !== 0 && !(FIRM[held] && (t === 1 || (FIRM[t] && route.asks[k] === 'spring'))); // a jump needs a good hold at both ends. If they aren't, the setter's extra edge and foothold go on
// every small grey hold that's on the wall once these holds have been caught
export function chipsOn(route, tiers) { const l = route.feet.map((p, i) => ({ id: 'f' + i, p })); tiers.forEach((t, k) => { if (!t) l.push({ id: 's' + k, p: route.spare[k], hand: 1 }); if (poor(route, k, k ? tiers[k - 1] : 0, t)) route.help[k].forEach((p, j) => l.push({ id: 'h' + k + j, p, mid: j ? 0 : k })); }); return l; }
export const start = () => ({ hand: [null, null], foot: [{ id: 'mat' }, { id: 'mat' }] });
// how far the wall is from flat: straight up at the bottom, then leaning out by about ten degrees
export const wallZ = (x, y) => { const k = y - 3.3; return k < -.4 ? 0 : k > .4 ? k * .17 : .17 * (k + .4) * (k + .4) / 1.6; };
