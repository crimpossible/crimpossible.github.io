// C. One tense round: Route 2, played in the real game and cut to its best moments.
let T = 0, END = 1e9; const SOUND = [], cues = [], snd = (k, a = 0, at = T) => SOUND.push([+at.toFixed(4), k, a]), at = (t, f) => cues.push([t, f]), seen = new Map(), DAY = '2026-12-25';
const put = (html, o) => { const e = document.createElement('div'); e.className = 'w'; e.style.cssText = `left:${o.x}px;top:${o.y}px`; e.innerHTML = tape(html, o.t ?? 'w'); const t = e.firstChild; t.style.fontSize = o.px + 'px'; $('#top').append(e); const r = e.getBoundingClientRect(); if (r.left < 8 || r.right > 352 || r.top < 74 || r.bottom > 492 || (r.bottom > 300 && r.right > 312)) throw Error(`"${t.textContent}" is outside the safe area ${[r.left, r.top, r.right, r.bottom]}`);
  const big = o.from || 1.08; if (r.left + r.width * big > 354) throw Error(`"${t.textContent}" leaves the picture as it pops`);
  e.animate([{ transform: `scale(${big})`, opacity: o.from ? 1 : 0 }, { transform: 'none', opacity: 1 }], { duration: 200, fill: 'both', easing: 'cubic-bezier(.2,1.5,.4,1)', delay: (o.wait || 0) * 1000 }); return e; }, off = (...l) => l.flat().forEach(e => e && e.remove());
const ff = s => { const r = gym.gl.render; gym.gl.render = () => {}; for (let i = 0; i < s * 60; i++) { CLOCK.move(1000 / 60); gym.tick(1 / 60); } gym.gl.render = r; }; // what happens between cuts: played, not filmed
const gymOnly = s => { const r = gym.gl.render; gym.gl.render = () => {}; for (let i = 0; i < s * 60; i++) gym.tick(1 / 60); gym.gl.render = r; }; // the same, with the game's clock left alone
const clockAt = s => { const r = run(); r.dl = Date.now() + s * 1000; lastSec = -1; tick(); };
const type = (text, t0, gap = .06) => { for (let i = 1; i <= text.length; i++) at(t0 + i * gap, () => { const g = $('#guess'); g.value = text.slice(0, i); g.dispatchEvent(new Event('input', { bubbles: true })); snd('key'); }); };
const grab = () => $('#f').requestSubmit(), sure = (tier, name) => { const x = run().res[run().i]; if (!x || x.t !== tier || x.n !== name) throw Error(`expected ${name} at ${tier}, got ${JSON.stringify(x)}`); };
const offCamera = (text, tier) => { gym.sim.ready(tier); submit(text); sure(tier, run().res[run().i].n); ff(4); next(); ff(.8); }; // a move that isn't shown
// film only: the gym plays its own missed reach while the game turns the word down. In the game itself it only buzzes, and she stays put
const load = () => { const r = run(), x = r.res; gym.load(r.ids.length, x.map(x => x.t), r.n, x.map(x => x.f)); }, shake = () => $('.ask').animate([0, -11, 10, -8, 6, -3, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 420 });
const cam = { on: 0, hold: 1.1, h: .7, dx: 0, dy: 0 }, moves = [], push = (to, dur) => { const was = { ...cam }, t0 = T; moves.push(() => { const u = Math.min(1, (T - t0) / dur), e = u * u * (3 - 2 * u); for (const k in to) cam[k] = was[k] + (to[k] - was[k]) * e; return u >= 1; }); };
window.setup = () => { window.requestAnimationFrame = () => 1; // the film moves the gym itself, at the full rate
  document.body.insertAdjacentHTML('beforeend', '<div id="top"></div>'); S.seen.how = 1; for (const k in sfx) sfx[k] = a => snd(k, a || 0); acts.arch(DAY); if (run().ids.join() !== '504,202,714,808,413,115,614') throw Error('Route 2 has changed');
  const v = gym.S.view, climb = v.climb, route = v.route, m = (a, b) => a + (b - a) * cam.on; v.climb = s => { const c = climb(s, false), p = s.at(6); return { ...c, dir: [c.dir[0] + .35 * cam.on, c.dir[1] + .1 * cam.on, c.dir[2] ?? 1], at: [m(c.at[0] + cam.dx, p[0]), m(c.at[1] + cam.dy, p[1]), c.at[2]], h: m(c.h * cam.h, cam.hold), w: m(c.w * cam.h, cam.hold * .6) }; }; v.route = s => { const c = route(s), p = s.at(6); return { ...c, at: [m(c.at[0], p[0]), m(c.at[1], p[1] - .5), c.at[2]], h: m(c.h, 2.3), w: m(c.w, 1.4) }; };
  let hook = [], no; for (const [w, t] of [['pickle juice', 5], ['skate', 3], ['window cleaning', 5], ['warm up', 1], ['stolen hold', 5], ['patina', 5]]) offCamera(w, t); // the six moves before it, played but not filmed
  const miss = () => { load(); let n = 0, hit = false; gym.sim.ready(0); gym.sim.answer(0, () => { hit = true; }); return { go: f => { while (!hit && n < f) { ff(1 / 60); n++; } return n; } }; }, n = miss().go(200); miss().go(n - 18); // her hand misses 18 frames in, as the word is turned down
  clockAt(5.95); const g = $('#guess'); g.value = 'boredom'; g.dispatchEvent(new Event('input', { bubbles: true })); SOUND.length = 0; hook = [put('Last question', { x: 10, y: 75, px: 27, t: 'k', from: 1.05 })];
  // one unbroken run of the real clock, from 6 seconds to the catch
  at(.3, () => { grab(); if (!asking(run())) throw Error('it was let in'); push({ h: .6 }, .2); shake(); snd('thud'); snd('miss'); no = put('“boredom” doesn’t count', { x: 12, y: 307, px: 27, t: 0, from: 1.1 }); });;
  at(1.5, () => { off(no); load(); gymOnly(1); cam.h = .7; cam.dy = .24; push({ h: .6 }, 2.2); }); for (const t of [1.5, 2, 2.5, 3, 3.5]) at(t, () => { gym.sim.tremble = 1; });  type('ghost', 1.55, .36); at(3.75, () => { off(hook); window.LEFT = (run().dl - Date.now()) / 1000; if (!(LEFT > 2 && LEFT < 3)) throw Error('the clock says ' + LEFT); gym.sim.ready(5); grab(); sure(5, 'Ghost'); });
  at(4.6, () => push({ on: 1 }, .45));
  at(6.45, () => { off(hook); next(); document.body.classList.add('over'); const r = last.rec; window.FINAL = [r.score, recGrade(r), r.res.map(x => x.n + ' ' + x.p)]; gym.look('route', { x: 20, y: 262, w: 320, h: 330 }, []); cam.on = 1; push({ on: 0 }, 1.5); hook = [put('Grade ' + recGrade(r), { x: 10, y: 80, px: 76, t: 'k' }), put(`${r.score} points`, { x: 10, y: 170, px: 40, wait: .2 })]; });
  at(7.95, () => { off(hook); cam.on = .8; push({ on: 1 }, 2); gym.sim.top(); put('7 questions a day', { x: 10, y: 80, px: 42, t: 'k' }); put('crimpossible.github.io', { x: 10, y: 138, px: 29, wait: .1 }); snd('tap'); }); END = 9.45;
};
function step(dt, draw = true) {
  T += dt; gym.draws ||= gym.gl.render; gym.gl.render = draw ? gym.draws : () => {}; CLOCK.move(dt * 1000);
  for (;;) { const i = cues.findIndex(c => c[0] <= T + 1e-6); if (i < 0) break; cues.splice(i, 1)[0][1](); if (!draw) gym.gl.render = () => {}; }
  for (let i = moves.length; i--;) if (moves[i]()) moves.splice(i, 1);
  gym.tick(dt); // after the cues, so a cut is never shown a frame late
  for (const a of document.getAnimations()) { if (!seen.has(a)) { seen.set(a, T); a.pause(); } } for (const [a, t] of seen) a.currentTime = (T - t) * 1000;
  return T < END - 1e-6;
}
