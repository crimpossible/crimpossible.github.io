'use strict'; {
// The review page for draft B: one climber, five holds, whole routes, and any one move on repeat. The names of moves are for this page only, not the game.
const $ = s => document.querySelector(s), N = STAGE.NAMES, MISS = STAGE.MISS, HOLD = ['Miss', 'Jug', 'Pinch', 'Sloper', 'Crimp', 'Mono'], still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const GROUPS = [['Feet', 'heel toe drop backstep flag inside outside high swap smear'], ['Hands', 'static lock cross match bump side gaston under'], ['Jumps', 'dead lunge dyno cut campus'], ['Misses', 'slap barn pop short']];
// ten routes that between them show every move: the route's number, then what's caught (0 is a miss)
const ROUTES = [[154, [3, 2, 4, 5, 1, 3, 5]], [134, [1, 5, 2, 2, 0, 3, 5]], [219, [5, 5, 3, 0, 2, 3, 1]], [27, [5, 3, 4, 1, 2, 1, 1]], [111, [2, 1, 0, 1, 4, 1, 3]], [19, [3, 5, 4, 2, 1, 1, 1]], [57, [5, 4, 2, 0, 5, 3, 4]], [2, [4, 2, 3, 5, 1, 2, 2]], [9, [4, 3, 5, 2, 1, 3, 3]], [12, [2, 5, 2, 0, 1, 4, 4]]];
let gym = null, mode = '', view = 'climb', slow = false, last = 0, wait = 0, todo = [], turn = 0, seed = 5, list = [], one = '', loads = { n: 0, first: 0, all: 0, t0: performance.now(), bytes: 0 };
const say = t => { $('#wait').textContent = t; };
// ---------- how long each frame took, counted by the millisecond so there's nothing to sort
let times, count, worst, script, pace, paceN; const reset = () => { times = new Uint32Array(1001); count = script = pace = paceN = 0; worst = { ms: 0 }; last = performance.now(); report(); };
function doing() { const s = gym.sim, h = s.lastHit; return (gym.left() ? 'while the last of the art was coming in, ' : '') + (h && s.t - h.at < .6 ? 'just after the hold landed' : s.busy ? 'in the middle of a move' : 'while hanging on'); }
function timed(ms, js) { times[Math.min(1000, Math.round(ms))]++; count++; script += js; if (ms > worst.ms) worst = { ms, js, what: doing(), at: count }; pace += ms; if (++paceN === 45) { if (pace / 45 > 21 && !gym.left()) gym.softer(); pace = paceN = 0; } }
function report() {
  let k = 0, sum = 0; while (count && (sum += times[k]) < count / 2) k++; $('#typ').textContent = count ? k + ' ms' : '?'; $('#bad').textContent = count ? Math.round(worst.ms) + ' ms' : '?'; $('#big').textContent = gym ? Math.round(gym.scale() * 100) + '%' : '?'; if (!gym) return;
  const i = gym.info(), mb = n => (n / 1048576).toFixed(1); $('#more').textContent = `${still ? 'Your computer asks for less movement, so this shows stills. ' : ''}${count ? `Script takes ${(script / count).toFixed(1)} ms of each frame. The slowest frame came ${worst.what}, and script was ${worst.js.toFixed(0)} ms of it. ` : ''}The climb could start after ${loads.first.toFixed(1)} s, with ${mb(loads.n)} MB of art${loads.all ? `, and the rest was in after ${loads.all.toFixed(1)} s (${mb(loads.bytes)} MB)` : ', and the rest is on its way'}. ${i.calls} drawing jobs and ${Math.round(i.triangles / 1000)} thousand triangles a frame.`;
}
// ---------- what's on the wall
function place() { if (!gym) return; const w = $('#stage').clientWidth, h = $('#stage').clientHeight, top = w < 700 ? 60 : 0; gym.look(view, { x: 0, y: top, w, h: h - top }, [...document.querySelectorAll('#names .tape')].map(e => { const r = e.getBoundingClientRect(), s = $('#stage').getBoundingClientRect(); return { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height }; })); }
function names(type, t) { $('#names').innerHTML = `<span class="tape e1 big">${N[type]}</span>${t === undefined ? '' : `<span class="tape e3 t${t || 0} hide">${t ? HOLD[t] : 'No hold'}</span>`}`; }
const show = () => document.querySelectorAll('#names .hide').forEach(e => e.classList.remove('hide'));
function load(n, tiers, s) { gym.load(n, tiers, s); if (gym.rig) place(); last = performance.now(); wait = .7; }
function grab(t) { let landed = 0; const k = gym.sim.i + 1; if (k > 6) return false; if (!gym.sim.answer(t, () => {}, () => { if (!landed++) show(); })) return false; names(gym.sim.move, t); list.push(N[gym.sim.move]); if (mode === 'route') said(); return true; }
const said = () => { $('#list').textContent = mode === 'route' ? 'This route: ' + list.join(', ') + '.' : ''; };
const press = () => { document.querySelectorAll('#holds button').forEach(b => b.setAttribute('aria-pressed', mode === 'route' ? b.dataset.t === 'r' : 'false')); $('#one').value = mode === 'one' ? one : ''; };
const act = { // each says what happens once the climber is hanging still
  hold() { if (todo.length) { if (gym.sim.i >= 6) { seed += 2; load(7, [1 + seed % 5, 1 + (seed + 2) % 5], seed); return; } grab(todo.shift()); } },
  route() { if (!todo.length) { if (!list.done) { list.done = 1; gym.sim.top(); wait = 1.6; return; } start('route'); return; } grab(todo.shift()); wait = .5; },
  one() { if (todo.length) { grab(todo.shift()); wait = .9; return; } again(); }
};
function start(m, x) { mode = m; list = []; $('#names').innerHTML = ''; if (m === 'route') { const [s, tiers] = ROUTES[turn++ % ROUTES.length]; load(7, [], s); todo = [...tiers]; said(); } else if (m === 'one') { one = x; turn = 0; again(); } else said(); press(); if (still) stills(); }
function again() { const f = STAGE.find(one, 7, turn++ % 3) || STAGE.find(one); load(7, f.tiers, f.seed); todo = [f.t]; }
function stills() { for (let i = 0; i < 400 && (gym.sim.busy || todo.length); i++) { if (!gym.sim.busy && wait <= 0) act[mode](); gym.sim.step(1 / 30); wait -= 1 / 30; if (gym.sim.lastHit && gym.sim.t - gym.sim.lastHit.at > 1.6 && mode !== 'route') break; } show(); gym.still(0); report(); }
function frame(t) {
  requestAnimationFrame(frame); const ms = t - last; last = t; if (!gym || document.hidden || ms > 3000 || ms <= 0) return; const a = performance.now(), dt = Math.min(.05, ms / 1000) * (slow ? .25 : 1);
  if (!gym.sim.busy) { wait -= dt; if (wait <= 0 && act[mode]) { act[mode](); if (last > t) { gym.tick(dt); last = performance.now(); return; } } } // starting a route again isn't part of a climb, so that one frame isn't counted
  gym.tick(dt); timed(ms, performance.now() - a); if (count % 20 === 0) report();
}
// ---------- buttons
$('#holds').innerHTML = [1, 2, 3, 4, 5].map(t => `<button type="button" data-t="${t}"><span class="tape e${t % 2 ? 1 : 3} t${t}">${HOLD[t]}</span></button>`).join('') + '<button type="button" data-t="r" aria-pressed="false">Play a whole route</button>';
$('#holds').onclick = e => { const b = e.target.closest('button'); if (!b || !gym) return; if (b.dataset.t === 'r') return start('route'); if (mode !== 'hold') { mode = 'hold'; todo = []; press(); said(); } todo = [+b.dataset.t]; wait = 0; if (still) stills(); };
$('#one').innerHTML = '<option value="">Choose a move</option>' + GROUPS.map(([g, l]) => `<optgroup label="${g}">${l.split(' ').map(k => `<option value="${k}">${N[k].replace('Miss: ', '')}</option>`).join('')}</optgroup>`).join(''); $('#one').onchange = e => { if (gym && e.target.value) start('one', e.target.value); };
$('#sides').innerHTML = [['climb', 'Behind'], ['left', 'Left side'], ['right', 'Right side']].map(([k, n]) => `<button type="button" data-v="${k}" aria-pressed="${k === 'climb'}">${n}</button>`).join(''); $('#sides').onclick = e => { const b = e.target.closest('button'); if (!b) return; view = b.dataset.v; document.querySelectorAll('#sides button').forEach(q => q.setAttribute('aria-pressed', q === b)); place(); if (still) gym.still(0); };
$('#slow').onclick = () => { slow = !slow; $('#slow').setAttribute('aria-pressed', slow); }; $('#zero').onclick = reset; addEventListener('resize', () => { place(); if (still && gym) gym.still(0); }); document.addEventListener('visibilitychange', () => { last = performance.now(); });
// ---------- loading: enough to climb first, the rest while the climber hangs on
async function get(name) { const r = await fetch('files/' + name); if (!r.ok) throw Error(name); const rd = r.body.getReader(), bits = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; bits.push(value); n += value.length; loads.bytes += value.length; if (!gym) { loads.n += value.length; say(`Loading: ${(loads.n / 1048576).toFixed(1)} MB`); } } const out = new Uint8Array(n); let o = 0; for (const b of bits) { out.set(b, o); o += b.length; } return out.buffer; }
(async () => {
  const cv = document.createElement('canvas'); $('#view').append(cv); reset(); names('high', 1); // drawn once now, behind the loading words, so the first catch isn't the first time
  const g = await STAGE.makeStage(cv, STAGE.B, get); g.more.then(() => { loads.all = (performance.now() - loads.t0) / 1000; }); await g.ready(); window.sample = gym = g; loads.first = (performance.now() - loads.t0) / 1000; $('#names').innerHTML = ''; say(''); if (still) g.finish().then(() => { g.still(0); report(); }); const h = location.hash.slice(1); if (N[h]) start('one', h); else start('route'); reset(); if (!still) requestAnimationFrame(t => { last = t; requestAnimationFrame(frame); });
})().catch(e => { console.error(e); say('This draft couldn’t be shown in this browser.'); });
$('#drafts').innerHTML = window.DRAFT_TEXT.map(d => `<section><h2>${d.h}</h2>${(d.p || []).map(p => `<p>${p}</p>`).join('')}${d.l ? `<ul>${d.l.map(p => `<li>${p}</li>`).join('')}</ul>` : ''}${(d.pics || []).map(([n, a, b, tall]) => `<div class="pair${tall ? ' tall' : ''}"><h3>${n}</h3>${[[a, 'Today'], [b, 'Draft B']].map(([f, c]) => `<figure><img loading="lazy" src="pics/${f}.webp" width="${tall ? 780 : 980}" height="${tall ? 1688 : 569}" alt="${n}, ${c}"><figcaption>${c}</figcaption></figure>`).join('')}</div>`).join('')}</section>`).join('');
$('#read').innerHTML = 'Checked against: ' + window.DRAFT_READ.map(([n, u]) => `<a href="${u}">${n}</a>`).join(', ') + '.';
}
