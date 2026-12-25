'use strict'; {
// The review page for draft B: one climber, five holds, whole routes, and any one move on repeat. The names of moves and the reasons for them are for this page only, not the game.
const $ = s => document.querySelector(s), { NAMES: N, ROUTES, PLACES } = STAGE, HOLD = ['Miss', 'Jug', 'Pinch', 'Sloper', 'Crimp', 'Mono'], still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const GROUPS = [['Feet', 'heel drop backstep flag inside outside high smear'], ['Hands', 'static lock cross match bump via side gaston under'], ['Jumps', 'dead lunge dyno'], ['Misses', 'slap barn pop short']];
let gym = null, mode = '', view = 'climb', slow = false, last = 0, wait = 0, todo = [], turn = 0, seed = 5, list = [], one = '', road = 'plain', loads = { n: 0, first: 0, all: 0, t0: performance.now(), bytes: 0 };
const say = t => { $('#wait').textContent = t; };
// ---------- how long each frame took, counted by the millisecond so there's nothing to sort
let times, count, worst, script, pace, paceN; const reset = () => { times = new Uint32Array(1001); count = script = pace = paceN = 0; worst = { ms: 0 }; last = performance.now(); report(); };
function doing() { const s = gym.sim, h = s.lastHit; return (gym.left() ? 'while the last of the art was coming in, ' : '') + (h && s.t - h.at < .6 ? 'just after the hold landed' : s.busy ? 'in the middle of a move' : 'while hanging on'); }
function timed(ms, js) { if (!loads.worst && loads.all && !gym.left()) { loads.worst = Math.max(worst.ms, ms); reset(); return; } // the timing starts again once everything is in
  times[Math.min(1000, Math.round(ms))]++; count++; script += js; if (ms > worst.ms) worst = { ms, js, what: doing(), end: last }; pace += ms; if (++paceN === 45) { if (pace / 45 > 21 && !gym.left() && !gym.sim.busy) gym.softer(); pace = paceN = 0; } }
// a frame can be late because this page was busy, or because something outside it was: the graphics chip, or another program. The browser knows which
const long = []; try { new PerformanceObserver(l => { for (const e of l.getEntries()) { long.push([e.startTime, e.startTime + e.duration, e.styleAndLayoutStart ? e.startTime + e.duration - e.styleAndLayoutStart : 0]); if (long.length > 40) long.shift(); } }).observe({ type: 'long-animation-frame' }); long.on = 1; } catch (e) { /* an older browser: the reason is left out */ }
function blame() { if (!long.on || worst.ms < 50) return ''; const a = worst.end - worst.ms, l = long.filter(e => e[1] > a - 20 && e[0] < worst.end + 20); if (!l.length) return ' This page was idle meanwhile, so the wait was for the graphics chip or another program.'; const e = l.sort((p, q) => q[1] - q[0] - p[1] + p[0])[0]; return ` This page was at work for ${Math.round(e[1] - e[0])} ms of it, ${Math.round(e[2])} ms of that on layout.`; }
function report() {
  let k = 0, sum = 0; while (count && (sum += times[k]) < count / 2) k++; $('#typ').textContent = count ? k + ' ms' : '?'; $('#bad').textContent = count ? Math.round(worst.ms) + ' ms' : '?'; $('#big').textContent = gym ? Math.round(gym.scale() * 100) + '%' : '?'; if (!gym) return;
  const i = gym.info(), mb = n => (n / 1048576).toFixed(1); $('#more').textContent = `${still ? 'Your computer asks for less movement, so this shows stills. ' : ''}${count ? `Script takes ${(script / count).toFixed(1)} ms of each frame. The slowest frame came ${worst.what}, and script was ${worst.js.toFixed(0)} ms of it.${blame()} ` : ''}${gym.aside() ? 'The next move is worked out on a thread of its own. ' : 'The next move is worked out between frames, because this browser wouldn’t give it a thread of its own. '}The climb could start after ${loads.first.toFixed(1)} s, with ${mb(loads.n)} MB of art${loads.all ? `, and the rest was in after ${loads.all.toFixed(1)} s (${mb(loads.bytes)} MB)${loads.worst ? `. While it came in, the slowest frame was ${Math.round(loads.worst)} ms` : ''}` : ', and the rest is on its way'}. ${i.calls} drawing jobs and ${Math.round(i.triangles / 1000)} thousand triangles a frame.`;
}
// ---------- what's on the wall
function place() { if (!gym) return; const w = $('#stage').clientWidth, h = $('#stage').clientHeight, top = w < 700 ? 60 : 0; gym.look(view, { x: 0, y: top, w, h: h - top }, [...document.querySelectorAll('#names .tape')].map(e => { const r = e.getBoundingClientRect(), s = $('#stage').getBoundingClientRect(); return { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height }; })); }
// the move, why it's the one for these holds, and what would have been next best
function names(m, t) { const x = m.next; $('#names').innerHTML = `<span class="tape e1 big">${N[m.name]}</span>${m.why ? `<span class="tape e3 why">${m.why[0].toUpperCase() + m.why.slice(1)}</span>` : ''}${x ? `<span class="tape e1 why">Next best: ${N[x.name].toLowerCase()} (${x.why})</span>` : ''}${t === undefined ? '' : `<span class="tape e3 t${t || 0} hide">${t ? HOLD[t] : 'No hold'}</span>`}`; }
const show = () => document.querySelectorAll('#names .hide').forEach(e => e.classList.remove('hide'));
function load(n, tiers, s) { gym.load(n, tiers, s); if (gym.rig) place(); last = performance.now(); wait = .7; }
let tier = 0; function grab(t) { let landed = 0; const k = gym.sim.i + 1; if (k > 6) return false; tier = t; return gym.sim.answer(t, () => {}, () => { if (!landed++) show(); }); }
const moved = (m, k) => { names(m, tier); list.push(N[m.name]); said(k + 1); }; // she's off: by now it's settled which way
const said = k => { $('#list').textContent = `${mode === 'route' ? ROUTES[road][2] + '. ' + ROUTES[road][3] + ' ' : ''}${k ? `This is route ${gym.sim.seed}, hold ${k}.` : ''}${mode === 'route' && list.length ? ' So far: ' + list.join(', ') + '.' : ''}`; }; // k: which hold, so it can be looked up
const press = () => { $('#road').value = mode === 'route' ? road : ''; $('#one').value = mode === 'one' ? one : ''; };
const act = { // each says what happens once the climber is hanging still
  hold() { if (todo.length) { if (gym.sim.i >= 6) { seed += 2; load(7, [1 + seed % 5, 1 + (seed + 2) % 5], seed); return; } grab(todo.shift()); } },
  route() { if (!todo.length) { if (!list.done) { list.done = 1; gym.sim.top(); wait = 1.6; return; } const all = Object.keys(ROUTES); start('route', all[(all.indexOf(road) + 1) % all.length]); return; } grab(todo.shift()); wait = .5; },
  one() { if (todo.length) { grab(todo.shift()); wait = .9; return; } again(); }
};
function start(m, x) { mode = m; list = []; $('#names').innerHTML = ''; if (m === 'route') { road = x; const [s, tiers] = ROUTES[x]; load(7, [], s); todo = [...tiers]; said(); } else if (m === 'one') { one = x; turn = 0; again(); said(); } else said(); press(); if (still) stills(); }
function again() { const l = PLACES[one], [s, tiers, t] = l[turn++ % l.length]; load(7, [...tiers].map(Number), s); todo = [t]; }
function stills() { const from = gym.sim.t; for (let i = 0; i < 400 && (gym.sim.busy || todo.length); i++) { if (!gym.sim.busy && wait <= 0) act[mode](); gym.sim.step(1 / 30); wait -= 1 / 30; if (gym.sim.lastHit && gym.sim.lastHit.at >= from && gym.sim.t - gym.sim.lastHit.at > 1.6 && mode !== 'route') break; } show(); gym.still(0); report(); }
function frame(t) {
  requestAnimationFrame(frame); const ms = t - last; last = t; if (!gym || document.hidden || ms > 3000 || ms <= 0) return; const a = performance.now(), dt = Math.min(.05, ms / 1000) * (slow ? .25 : 1);
  if (!gym.sim.busy) { wait -= dt; if (wait <= 0 && act[mode]) { act[mode](); if (last > t) { gym.tick(dt); last = performance.now(); return; } } } // starting a route again isn't part of a climb, so that one frame isn't counted
  gym.tick(dt); timed(ms, performance.now() - a); if (count % 20 === 0) report();
}
// ---------- buttons
$('#holds').innerHTML = [1, 2, 3, 4, 5].map(t => `<button type="button" data-t="${t}"><span class="tape e${t % 2 ? 1 : 3} t${t}">${HOLD[t]}</span></button>`).join('');
$('#holds').onclick = e => { const b = e.target.closest('button'); if (!b || !gym) return; if (mode !== 'hold') { mode = 'hold'; todo = []; press(); said(); } todo = [+b.dataset.t]; wait = 0; if (still) stills(); };
$('#one').innerHTML = '<option value="">Choose a move</option>' + GROUPS.map(([g, l]) => `<optgroup label="${g}">${l.split(' ').map(k => `<option value="${k}">${N[k].replace('Miss: ', '')}</option>`).join('')}</optgroup>`).join(''); $('#road').innerHTML = '<option value="">Choose a route</option>' + Object.keys(ROUTES).map(k => `<option value="${k}">${ROUTES[k][2]}</option>`).join(''); $('#road').onchange = e => { if (gym && e.target.value) start('route', e.target.value); };
$('#one').onchange = e => { if (gym && e.target.value) start('one', e.target.value); };
$('#sides').innerHTML = [['climb', 'Behind'], ['left', 'Left side'], ['right', 'Right side']].map(([k, n]) => `<button type="button" data-v="${k}" aria-pressed="${k === 'climb'}">${n}</button>`).join(''); $('#sides').onclick = e => { const b = e.target.closest('button'); if (!b) return; view = b.dataset.v; document.querySelectorAll('#sides button').forEach(q => q.setAttribute('aria-pressed', q === b)); place(); if (still) gym.still(0); };
$('#slow').onclick = () => { slow = !slow; $('#slow').setAttribute('aria-pressed', slow); }; $('#zero').onclick = reset; addEventListener('resize', () => { place(); if (still && gym) gym.still(0); }); document.addEventListener('visibilitychange', () => { last = performance.now(); });
// ---------- loading: enough to climb first, the rest while the climber hangs on
async function get(name) { const r = await fetch('files/' + name); if (!r.ok) throw Error(name); const rd = r.body.getReader(), bits = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; bits.push(value); n += value.length; loads.bytes += value.length; if (!gym) { loads.n += value.length; say(`Loading: ${(loads.n / 1048576).toFixed(1)} MB`); } } const out = new Uint8Array(n); let o = 0; for (const b of bits) { out.set(b, o); o += b.length; } return out.buffer; }
(async () => {
  const cv = document.createElement('canvas'); $('#view').append(cv); reset(); names({ name: 'high', why: 'a high foot', next: { name: 'dead', why: 'a stretch' } }, 1); // drawn once now, behind the loading words, so the first catch isn't the first time
  const g = await STAGE.makeStage(cv, STAGE.B, get, { move: moved }); g.more.then(() => { loads.all = (performance.now() - loads.t0) / 1000; }); await g.ready(); window.sample = gym = g; loads.first = (performance.now() - loads.t0) / 1000; $('#names').innerHTML = ''; say(''); if (still) g.finish().then(() => { g.still(0); report(); }); const h = location.hash.slice(1); if (PLACES[h]) start('one', h); else start('route', ROUTES[h] ? h : 'plain'); reset(); if (!still) requestAnimationFrame(t => { last = t; requestAnimationFrame(frame); });
})().catch(e => { console.error(e); say('This draft couldn’t be shown in this browser.'); });
$('#drafts').innerHTML = window.DRAFT_TEXT.map(d => `<section><h2>${d.h}</h2>${(d.p || []).map(p => `<p>${p}</p>`).join('')}${d.l ? `<ul>${d.l.map(p => `<li>${p}</li>`).join('')}</ul>` : ''}</section>`).join('');
$('#read').innerHTML = 'Checked against: ' + window.DRAFT_READ.map(([n, u]) => `<a href="${u}">${n}</a>`).join(', ') + '.';
}
