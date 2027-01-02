// A small stage for films A and B: the game's own gym and tape, moved on by step(dt). Every answer goes through the game's own matcher, so a wrong one stops the film.
'use strict';
let T = 0, END = 0; const SOUND = [], cues = [], anims = [], tweens = [], gyms = [], LOG = [], $ = s => document.querySelector(s), snd = (k, a = 0, at = T) => SOUND.push([+at.toFixed(4), k, a]);
const at = (t, f) => cues.push([t, f]), out3 = u => 1 - (1 - u) ** 3, io = u => u * u * (3 - 2 * u);
const tween = (dur, f, ease = io, g) => tweens.push({ t: T, dur, f, ease, g });
const play = (el, frames, o) => { const a = el.animate(frames, { fill: 'both', ...o }); a.pause(); a.currentTime = 0; anims.push([a, T]); };
// words on tape. o: x, y, t (colour), px (letter size), c (centred on x), slap: false for none
const put = (html, o = {}) => { const e = document.createElement('div'); e.className = 'w' + (o.c ? ' c' : ''); e.style.top = o.y + 'px'; e.innerHTML = tape(html, o.t ?? 'w'); const t = e.firstChild; t.style.fontSize = (o.px || 27) + 'px'; t.style.lineHeight = o.px > 34 ? 1.02 : 1.15; if (o.px > 34) t.style.padding = '3px 17px 7px'; $('#top').append(e); e.style.left = (o.c ? o.x - e.offsetWidth / 2 : o.r ? o.x - e.offsetWidth : o.x) + 'px';
  const r = e.getBoundingClientRect(); if (r.left < 8 || r.right > 352 || r.top < 74 || r.bottom > 492 || (r.bottom > 300 && r.right > 312)) throw Error(`"${t.textContent}" is outside the safe area: ${[r.left, r.top, r.right, r.bottom].map(Math.round)}`);
  const big = o.slap === false ? 1 : o.from || 1.08; if (r.left + r.width * big > 354) throw Error(`"${t.textContent}" leaves the picture as it pops`);
  if (o.slap !== false) play(e, [{ transform: `scale(${big})`, opacity: o.from ? 1 : 0 }, { transform: 'none', opacity: 1 }], { duration: o.ms || 200, easing: 'cubic-bezier(.2,1.5,.4,1)', delay: (o.wait || 0) * 1000 }); return e; };
// an outfit by the names in wardrobe.js
const wear = o => Object.fromEntries(Object.entries(o).map(([k, v]) => { const i = typeof v === 'number' ? v : LOOK[k].findIndex(x => (Array.isArray(x) ? x[0] : x) === v); if (i < 0) throw Error(`no ${k} called ${v}`); return [k, i]; }));
const off = (...l) => l.flat().forEach(e => e && e.remove());
// the points an answer really gets in the game
const worth = (id, text, tier, listed = text) => { const p = promptOf(BANK, id), j = judge(BANK, p, text); if (!('hit' in j) || p.a[j.hit][1] !== tier || p.a[j.hit][0] !== listed) throw Error(`${text} on ${id} isn't a ${tier}`); return TIERS[tier]; };
// x, w: which part of the page this gym fills
async function gymAt(x, w, look = {}) {
  const cv = document.createElement('canvas'), l = { ...LOOK0, ...look }; cv.className = 'g'; cv.style.left = x + 'px'; cv.style.width = w + 'px'; $('#gyms').append(cv); const g = GYM.makeScene(cv, l, {}, await GYM.open(l)); await g.ready(0); await g.finish(); gyms.push(g); g.cv = cv;
  // the camera: the game's own climbing view, plus how far it goes in on one hold
  const base = g.S.view.climb; g.cam2 = { on: 0, k: 0, h: 1, dx: 0, dy: 0, hold: 2.1, side: 0, up: 0, hy: 0 }; g.base = base; return g;
}
const views = new Map(); // look.js is one object shared by all gyms, so each asks for its own camera just before it's drawn
const camera = g => s => { const v = g.base(s, false), c = g.cam2, p = s.spots.length ? s.at(c.k) : [0, 0, 0], m = (a, b) => a + (b - a) * c.on; return { ...v, dir: [v.dir[0] + (c.lean || 0) + c.side * c.on, v.dir[1] + c.up * c.on, v.dir[2] ?? 1], at: [m(v.at[0] + c.dx, p[0]), m(v.at[1] + c.dy, p[1] - .1 + c.hy), .2], h: m(v.h * c.h, c.hold), w: m(v.w * c.h, c.hold * .6) }; };
// an answer goes up: land runs when the hold is on the wall, hand when her hand is on it. One that comes while she's still moving waits its turn, as it does in the game
const answer = (g, t, { land, hand } = {}) => { const s = g.sim, k = g.n++, t0 = T; s.ready(t); if (!s.answer(t, () => { LOG.push(`${t} on hold ${k}: asked ${t0.toFixed(2)}, lands ${T.toFixed(2)}`); snd(t ? 'clack' : 'miss', t); land && land(); }, () => { LOG.push(`  hand ${T.toFixed(2)}, hold ${s.i}`); if (s.i !== k) throw Error('the wrong hold'); if (t) snd('grab', t); hand && hand(); })) throw Error('she was busy'); return k; };
const wall = (g, tiers, seed, n = 7) => { g.load(n, tiers, seed); g.n = tiers.length; g.cam2.on = 0; for (let i = tweens.length; i--;) if (tweens[i].g === g) tweens.splice(i, 1); }; // also a hard cut: she's settled on the last of these holds
function step(dt, draw = true) {
  T += dt; for (;;) { const i = cues.findIndex(c => c[0] <= T + 1e-6); if (i < 0) break; cues.splice(i, 1)[0][1](); }
  for (let i = tweens.length; i--;) { const w = tweens[i], u = Math.min(1, (T - w.t) / w.dur); w.f(w.ease(u)); if (u >= 1) tweens.splice(i, 1); }
  for (const g of gyms) { if (g.cv.style.display === 'none') continue; g.S.view.climb = camera(g); g.draws ||= g.gl.render; g.gl.render = draw ? g.draws : () => {}; g.tick(dt); } for (const [a, t] of anims) a.currentTime = (T - t) * 1000;
  return T < END - 1e-6;
}
// The last shot: a whole route, seven holds, with the climber at the top of it. The grade is what the game gives for those holds
const routeShot = (g, tiers, seed, gap) => { const r0 = g.S.view.route.was || g.S.view.route; g.S.view.route = s => { const v = r0(s), c = g.cam2; return { ...v, at: [v.at[0], v.at[1] + c.dy, v.at[2]], h: v.h * c.h }; }; g.S.view.route.was = r0; g.load(7, tiers, seed); Object.assign(g.cam2, { on: 0, h: 1, dy: 0 }); g.look('route', gap, []); g.sim.top(); const sum = tiers.reduce((a, t) => a + TIERS[t].p, 0); return { sum, grade: gradeOf(sum, 700) }; };
const push = (g, to, dur, ease = io) => { const c = g.cam2, was = { ...c }; tween(dur, u => { for (const k in to) if (k !== 'k') c[k] = was[k] + (to[k] - was[k]) * u; }, ease, g); if ('k' in to) c.k = to.k; };
const warm = (s, dt = 1 / 60) => { for (let i = 0; i < s / dt; i++) for (const g of gyms) { g.S.view.climb = camera(g); const r = g.gl.render; g.gl.render = () => {}; g.tick(dt); g.gl.render = r; } }; // seconds before the film starts
