'use strict'; {
// One sample at a time: the old one is thrown away before the next is loaded. Each frame's length is kept, from the moment the climb can start.
const $ = s => document.querySelector(s), NAMES = { now: 'Today', a: 'A. Print, upgraded', b: 'B. Graphic novel', c: 'C. Realistic' }, TIER = [0, ['Jug', 10], ['Pinch', 25], ['Sloper', 45], ['Crimp', 70], ['Mono', 100]], ORDER = [4, 5, 2, 1, 3], BLANK = ['', 'Goats', 'Puffins', 'Kestrel', 'Scorpion', 'Pika'], LOOK0 = { skin: 3, hairc: 0, hair: 1, top: 0, legs: 1, shoes: 0, hat: 0, build: 0, face: 0, cut: 0, print: 3, fit: 0 };
const esc = s => s.replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), curl = s => s.replace(/(\w)'(\w)/g, '$1’$2');
let gym = null, key = '', turn = 0, raf = 0, last = 0, gaps = [], pace = [], script = 0, ticks = 0, info = '', loadS = 0, steps = 0, mode = 'ask', pts = 55, move = 3, clock = 25, auto = 0, moving = !matchMedia('(prefers-reduced-motion: reduce)').matches, land = null;
const loader = (k, mine, sum) => async name => { // bytes as they arrive, so a slow line shows it's working
  const r = await fetch('files/' + name); if (!r.ok) throw Error(name); const rd = r.body.getReader(), bits = []; let n = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; bits.push(value); n += value.length; sum.n += value.length; if (mine === turn) say(`Loading ${NAMES[k]}: ${(sum.n / 1048576).toFixed(1)} MB`); }
  const out = new Uint8Array(n); let o = 0; for (const b of bits) { out.set(b, o); o += b.length; } return out.buffer;
};
const say = t => { $('#wait').textContent = t; };
const script_ = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(Error(src)); document.head.append(s); });
function place() { // the climber goes wherever the words aren't
  if (!gym) return; const S = $('#stage').getBoundingClientRect(), w = $('#words').firstElementChild, b = w && w.getBoundingClientRect(), wide = S.width >= 700, gap = wide ? { x: S.width * .43, y: 0, w: S.width * .57, h: S.height } : { x: 0, y: mode === 'ask' && b ? b.height : 120, w: S.width, h: S.height - (mode === 'ask' && b ? b.height : 182) };
  const list = mode === 'ask' ? (b ? [b] : []) : [...document.querySelectorAll('#words .tape, #words .go')].map(e => e.getBoundingClientRect()); gym.look('climb', gap, list.map(r => ({ x: r.left - S.left, y: r.top - S.top, w: r.width, h: r.height }))); if (!raf) gym.still(0);
}
function ask() {
  mode = 'ask'; clock = 25; $('#words').innerHTML = `<div class="ask"><div class="bar"><h2>Move ${move} of 7</h2><b class="secs">25s</b></div><div class="grip"><i></i></div><p class="q">Name something that lives on cliffs or at crags.</p><form autocomplete="off"><input id="guess" aria-label="Your answer" placeholder="Your answer" maxlength="60" autocapitalize="none" spellcheck="false"><button class="go">Grab</button></form></div>`; $('form').onsubmit = e => { e.preventDefault(); grab($('#guess').value); }; $('#guess').oninput = () => { auto = 1e9; }; place();
}
function grab(typed) {
  if (!gym || mode !== 'ask') return; auto = 1e9; const t = ORDER[(move - 3) % 5], name = curl(typed.trim()) || BLANK[t]; mode = 'got'; const had = document.activeElement && document.activeElement.closest('#words');
  $('#words').innerHTML = `<div class="got"><div class="bar"><span class="tape e1">Move ${move} of 7</span><span class="tape e3"><span id="pts">${pts}</span> points</span></div><span class="tape e3 big t${t} hide">${esc(name)}</span><span class="tape e1 t${t} hide">${TIER[t][0]}, ${TIER[t][1]} points</span><button type="button" class="go"><span>Next move</span></button></div>`;
  const show = land = () => { if (land !== show) return; land = null; const h = document.querySelectorAll('#words .hide'); pts += TIER[t][1]; h.forEach(e => e.classList.remove('hide')); $('#pts').textContent = pts; };
  $('#words .go').onclick = next; if (had) $('#words .go').focus({ preventScroll: true }); place(); gym.sim.answer(t, () => {}, show); setTimeout(show, 4000);
  if (!moving) { for (let i = 0; i < 300 && gym.sim.busy; i++) gym.sim.step(1 / 30); show(); gym.still(0); } else wake();
}
function next() { if (land) land(); if (move >= 7) { move = 3; pts = 55; gym.load(7, [3, 1], 3); } else move++; ask(); if ($('#guess')) $('#guess').focus({ preventScroll: true }); }
const mid = a => { const b = [...a].sort((x, y) => x - y); return b[b.length >> 1]; };
function report() {
  if (!gaps.length) { $('#typ').textContent = $('#bad').textContent = '?'; } else { $('#typ').textContent = Math.round(mid(gaps)) + ' ms'; $('#bad').textContent = Math.round(Math.max(...gaps)) + ' ms'; }
  $('#more').textContent = `${info}${ticks ? ` Script takes ${(script / ticks).toFixed(1)} ms of each frame.` : ''}${steps ? ` This computer was falling behind, so the picture dropped to ${Math.round((gym && gym.scale ? gym.scale() : 1) * 100)}% size by itself.` : ''}${key === 'now' ? ' Today’s game stands still while the clock runs, so only the catch is timed.' : ''}${moving ? '' : ' Your computer asks for less movement, so this shows stills.'}`;
}
function frame(now) {
  raf = requestAnimationFrame(frame); const ms = now - last; last = now; if (!gym || document.hidden || ms > 3000) return;
  const run = key !== 'now' || gym.sim.busy || mode === 'got'; // today's version only moves during a catch
  if (run) { gaps.push(ms); if (gaps.length > 3600) gaps.shift(); const t = performance.now(); gym.tick(Math.min(.05, ms / 1000)); script += performance.now() - t; ticks++; pace.push(ms); if (pace.length > 45) { if (mid(pace) > 24 && gym.softer()) steps++; pace = []; } }
  if (mode === 'ask') { clock = Math.max(0, clock - ms / 1000); $('.secs').textContent = Math.ceil(clock) + 's'; $('.grip i').style.transform = `scaleX(${clock / 25})`; auto += ms; if (auto > 5000 && auto < 1e8) grab(''); }
  if (ticks % 15 === 0) report();
}
function wake() { if (raf || !moving) return; last = performance.now(); raf = requestAnimationFrame(frame); }
const reset = () => { gaps = []; pace = []; script = ticks = 0; last = performance.now(); report(); };
async function open(k) {
  const mine = ++turn; key = k; cancelAnimationFrame(raf); raf = 0; if (gym) { try { gym.dispose(); } catch (e) {} gym = null; } $('#words').innerHTML = ''; $('#view').innerHTML = ''; steps = 0; land = null; const sum = { n: 0 }; info = ''; reset(); say(`Loading ${NAMES[k]}`); document.querySelectorAll('#pick button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
  const cv = document.createElement('canvas'), t0 = performance.now(); $('#view').append(cv);
  try {
    let g; if (k === 'now') { if (!window.GYM) { await script_('files/today-art.js'); await script_('files/today.js'); } g = GYM.makeScene(cv, LOOK0, {}); g.load(7, [3, 1], 3); while (g.more()) { await new Promise(r => setTimeout(r)); if (mine !== turn) return g.dispose && g.dispose(); } } else { g = await STAGE.makeStage(cv, STAGE.LOOKS[k], loader(k, mine, sum), {}); say('Getting ready'); await new Promise(r => setTimeout(r, 30)); await g.ready(); }
    if (mine !== turn) return g.dispose && g.dispose(); gym = g; window.sample = g; move = 3; pts = 55; auto = 0; g.load(7, [3, 1], 3); ask(); g.still(0); const i = g.info ? g.info() : {}; loadS = (performance.now() - t0) / 1000; info = `${k === 'now' ? '' : (sum.n / 1048576).toFixed(1) + ' MB of art. '}Ready in ${loadS.toFixed(1)} s.${i.calls ? ` ${i.calls} drawing jobs and ${Math.round(i.triangles / 1000)} thousand triangles a frame.` : ''}`; say('');
    for (let i = 0; i < 3 && moving; i++) { g.tick(1 / 60); await new Promise(r => requestAnimationFrame(r)); } if (mine !== turn) return; reset(); wake();
  } catch (e) { if (mine === turn) { console.error(e); say('This draft couldn’t be shown in this browser.'); } }
}
$('#pick').innerHTML = Object.entries(NAMES).map(([k, n]) => `<button type="button" data-k="${k}" aria-pressed="false">${n}</button>`).join(''); $('#pick').onclick = e => { const b = e.target.closest('button'); if (b) open(b.dataset.k); };
$('#zero').onclick = reset; $('#again').onclick = () => { if (!gym) return; if (mode === 'got') next(); grab(''); }; addEventListener('resize', () => { place(); }); document.addEventListener('visibilitychange', () => { last = performance.now(); });

// ---------- the pictures
const SHOTS = [['home', 'Home'], ['hang', 'Hanging, mid-question'], ['catch', 'The catch'], ['catch-phone', 'The catch on a phone']], TEXT = window.DRAFT_TEXT;
$('#drafts').innerHTML = TEXT.map(d => `<section${d.k ? '' : ' id="say"'}><h2>${d.h}</h2>${d.p.map(p => `<p>${p}</p>`).join('')}${d.facts ? `<dl>${d.facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>` : ''}${d.k ? SHOTS.map(([s, n]) => `<div class="pair${s.endsWith('phone') ? ' tall' : ''}"><h3>${n}</h3>${['now', d.k].map(k => `<figure><button type="button" aria-label="${n}, ${k === 'now' ? 'today' : 'draft ' + k.toUpperCase()}: see it full size"><img loading="lazy" src="pics/${k}-${s}.webp" width="${s.endsWith('phone') ? 780 : 980}" height="${s.endsWith('phone') ? 1688 : 569}" alt="${n}, ${k === 'now' ? 'today’s version' : 'draft ' + k.toUpperCase()}"></button><figcaption>${k === 'now' ? 'Today' : 'Draft ' + k.toUpperCase()}</figcaption></figure>`).join('')}</div>`).join('') : ''}</section>`).join('');
$('#drafts').onclick = e => { const i = e.target.closest('.pair button'); if (i) { const b = $('#big'), m = i.querySelector('img'); b.querySelector('img').src = m.src; b.querySelector('img').alt = m.alt; b.showModal(); } }; $('#big').onclick = e => { if (e.target.closest('button') || e.target === $('#big')) $('#big').close(); };
const h = location.hash.slice(1); open(NAMES[h] ? h : 'b');
}
