// Crimpossible: screens, rounds and saved progress. The rules live in engine.js, the pictures in art.js.
'use strict';
const VERSION = '1.15.1', KEY = 'crimpossible.v1', B = typeof PROMPTS === 'undefined' ? BANK : PROMPTS, N = 7;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], app = $('#app');
// The bank keeps plain quote marks, because changing a prompt's wording wipes its saved AI verdicts, so they turn curly here, as they're drawn.
const curl = s => String(s == null ? '' : s).replace(/(^|[\s(])"/g, '$1“').replace(/"/g, '”').replace(/(^|[\s(])'(?=[a-z]{3})/gi, '$1‘').replace(/'/g, '’');
const esc = s => curl(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
const plural = (n, w, ws) => `${n.toLocaleString('en-GB')} ${n === 1 ? w : ws || w + 's'}`;
const niceDay = (d, o = { weekday: 'short', day: 'numeric', month: 'short' }) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { ...o, timeZone: 'UTC' });
const say = t => { const l = $('#live'); l.textContent = ''; setTimeout(() => { l.textContent = t; }, 40); };
let toastT; const toast = t => { const e = $('#toast'); e.textContent = t; e.className = 'on'; clearTimeout(toastT); toastT = setTimeout(() => { e.className = ''; }, 3800); };

// ---------------- saved progress ----------------
const blank = () => ({ v: 1, days: {}, open: {}, runs: [], best: {}, c: { moves: 0, tiers: [0, 0, 0, 0, 0, 0], ai: 0, boulders: 0, projects: 0, clean: 0, shares: 0, un: 0 }, tp: {}, chalk: 0, tg: { d: '', done: [] }, tr: {}, eggs: [], look: { ...LOOK0 }, fits: [], set: { snd: 0, rm: 0, mute: 0, flat: 0, still: 0, vid: 1 }, gear: 0, lb: null, auto: null, seen: {}, first: '' });
let store = null; try { store = window.localStorage; store.getItem(KEY); } catch (e) { store = null; }
let warned = false;
const isSave = o => o && typeof o === 'object' && o.v === 1 && o.days && typeof o.days === 'object' && !Array.isArray(o.days);
let kept = null; // the save as this tab last read or wrote it. If the one in the browser is different, another tab has saved since
const FITS = 5, whole = l => { const o = { ...l }; for (const k in LOOK0) if (!Number.isInteger(o[k]) || !LOOK[k][o[k]]) o[k] = LOOK0[k]; return o; }; // an outfit with every part there. One saved before a part existed gets the plain one
function read() {
  const base = blank(); let raw = null;
  try { raw = kept = store && store.getItem(KEY); if (!raw) return base; const o = JSON.parse(raw); if (!isSave(o)) throw 0; if (o.gear == null && o.set) o.set.still = 0; /* before 1.9 a slow phone turned this on for good. Everybody gets a fresh try */ for (const k in base) if (o[k] == null) o[k] = base[k]; else if (base[k] && base[k].constructor === Object) o[k] = { ...base[k], ...o[k] }; if (o.set.mute) o.set.vid = 0; /* a device that isn't counted is never in a video */ o.look = whole(o.look); o.fits = (Array.isArray(o.fits) ? o.fits : []).filter(l => l && typeof l === 'object').slice(0, FITS).map(whole); Object.values(o.open).forEach(mend); return o; }
  catch (e) { try { if (raw) store.setItem(KEY + '.broken', raw); } catch (_) {} return base; }
}
// The parts of an unfinished climb that it can do without are made again if they're missing or broken.
function mend(r) {
  if (!r) return; const num = Number.isFinite; r.rej = Array.isArray(r.rej) ? r.rej.filter(x => Array.isArray(x) && typeof x[0] === 'string' && typeof x[1] === 'string') : [];
  if (!num(r.asks)) r.asks = 0; if (!num(r.at)) r.at = 0; if (r.secs && !num(r.dl)) r.dl = Date.now() + r.secs * 1000; for (const k of ['left', 'wait', 'away']) if (!num(r[k])) delete r[k];
}
let S = read();
// Two tabs share one save, so each takes in what the other has done before it changes anything: on every press, when a reply comes back, when the clock runs out and when the tab is looked at again.
// False means what was on screen has gone (the climb moved on in another tab, or everything was deleted), so whatever was about to happen shouldn't.
const sameMove = (a, b) => !!a && !!b && a.at === b.at && a.i === b.i && a.res.length === b.res.length && String(a.ids) === String(b.ids);
function sync() {
  let raw; try { if (!store) return true; raw = store.getItem(KEY); } catch (e) { return true; } if (raw === kept) return true; if (!raw) { gone(); return false; }
  const o = read(), on = cur.s === 'play' && run(); o.gear = S.gear; // how fast this tab draws is its own
  for (const k of ['daily', 'other']) { const mine = S.open[k], r = o.open[k]; if (!sameMove(mine, r)) continue; for (const f of ['left', 'wait', 'away']) if (!(f in r)) delete mine[f]; o.open[k] = Object.assign(mine, r); } // still the same object, because a check on its way back is holding it
  S = o; if (!on || run() === on) return true;
  cur = { s: 'home', a: null }; if ($('#dlg').open) $('#dlg').close(); go('home', null, true); toast('This climb carried on in another tab.'); return false;
}
function save() { try { if (!store) throw 0; if (store.getItem(KEY) !== kept) return void sync(); /* never over another tab's save */ const raw = JSON.stringify(S); store.setItem(KEY, raw); kept = raw; } catch (e) { if (!warned) { warned = true; toast('This browser won’t save your progress. It will be lost when you close the page.'); } } }
// What's typed so far. Each open climb has its own, and ask() empties it as a move starts.
const draftGet = (at = slot) => { try { return (store && store.getItem(KEY + '.draft.' + at)) || ''; } catch (e) { return ''; } }, draftSet = (t, at = slot) => { try { store && store.setItem(KEY + '.draft.' + at, t); } catch (e) {} };
// A copy from a file has to be whole before it replaces anything. Missing parts are fine, because read() fills them in. Broken ones aren't.
function isWhole(o) {
  const obj = x => !!x && typeof x === 'object' && !Array.isArray(x), num = Number.isFinite, base = blank();
  const moves = l => Array.isArray(l) && l.every(x => obj(x) && Number.isInteger(x.id == null ? 0 : x.id) && Number.isInteger(x.t) && x.t >= 0 && x.t < 6 && num(x.p)), rec = x => obj(x) && moves(x.res) && x.res.length > 0 && num(x.score) && num(x.max) && x.max > 0;
  if (!isSave(o)) return false; for (const k in base) if (o[k] != null && base[k] != null && (Array.isArray(base[k]) !== Array.isArray(o[k]) || typeof base[k] !== typeof o[k])) return false;
  if (o.lb != null && !(obj(o.lb) && typeof o.lb.key === 'string')) return false; if (o.c && o.c.tiers != null && !(Array.isArray(o.c.tiers) && o.c.tiers.length === 6 && o.c.tiers.every(num))) return false;
  if (o.tg && o.tg.done != null && !Array.isArray(o.tg.done)) return false; if (![o.best, o.tp].every(m => Object.values(m || {}).every(Array.isArray))) return false;
  return Object.values(o.days).every(rec) && (o.runs || []).every(rec) && Object.values(o.open || {}).every(r => r == null || (obj(r) && Array.isArray(r.ids) && r.ids.length > 0 && r.ids.every(Number.isInteger) && moves(r.res) && Number.isInteger(r.i) && r.i >= 0 && r.i < r.ids.length && (r.res.length === r.i || r.res.length === r.i + 1) && num(r.secs)));
}

const today = () => dayKey(Date.now()), daily = d => dailyFor(B, d || today()), routeNo = d => dayNo(B.start, d);
const sysRM = matchMedia('(prefers-reduced-motion: reduce)'), calm = () => sysRM.matches || !!S.set.rm;

// ---------------- sound (off until switched on) ----------------
let ac; function tone(f, at = 0, len = .12, type = 'triangle', vol = .12, to) {
  if (!S.set.snd) return;
  try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len); } catch (e) {}
}
const sfx = { clack: t => { tone(150, 0, .07, 'square', .08); tone([0, 262, 330, 392, 523, 784][t], .06, .3); }, miss: () => tone(300, 0, .5, 'sine', .14, 70), no: () => tone(140, 0, .12, 'square', .05), top: () => [392, 494, 587, 784].forEach((f, i) => tone(f, i * .11, .35)), tick: () => tone(900, 0, .04, 'square', .04), chalk: () => tone(1800, 0, .15, 'sawtooth', .02, 300) };

// ---------------- the Worker: answer checks, counts, leaderboard ----------------
async function call(path, body, ms = 6000) {
  if (!API) return null;
  const c = new AbortController(), t = setTimeout(() => c.abort(), ms);
  try { const r = await fetch(API + path, { method: 'POST', headers: { 'content-type': 'text/plain' }, body: JSON.stringify(body), signal: c.signal }), v = await r.json(); return r.status === 429 ? { ...v, v: 'slow' } : v; } catch (e) { return null; } finally { clearTimeout(t); sync(); }
}
// call('/', {}) says nothing: it wakes the Worker as a climb starts, so the first check is quick
const ping = b => { if (!S.set.mute) return call('/ping', b); return Promise.resolve(null); };

// ---------------- the answers ----------------
// The page starts with prompts.js, which has no answers. bank.js, by far the biggest file, comes once the first screen is up. No climb starts or carries on without it, so a right answer is never turned away for want of the list.
// Just after an update a phone can hold some old files and some new, so each works with the other's: bank.js is always the whole bank, and an old page that starts with it still works.
let coming = null, begin = null, waitT = 0, asks = typeof isName !== 'undefined'; // a saved engine.js from before 1.6.0 can't tell whether to ask "Did you mean", so then the game doesn't
const ready = () => !!B.prompts[0].a;
const getAnswers = () => coming = coming || new Promise((ok, no) => { if (ready() || typeof BANK !== 'undefined') return ok(); const s = document.createElement('script'); s.src = 'bank.js?v=' + VERSION; s.onload = ok; s.onerror = no; document.head.append(s); }).then(() => {
  if (!ready()) Object.assign(B, BANK, { byId: null, V: null });
  (window.requestIdleCallback || setTimeout)(() => { vocab(B); if (asks) proper(B); }); tidy(); if (cur.s === 'result') render(); // the list of real words takes a moment to make, so it's done before the first guess
});
// The wait is a pop-up, so the climb only starts if the player is still there for it: closing it, or leaving, calls it off. It gives back false so the pop-up before it doesn't close this one.
const waiting = () => begin && $('#dlg').open && $('#wait');
function withAnswers(f) {
  begin = f; clearTimeout(waitT); dialog('Putting the holds up…', '<p id="wait" role="status">The answers are on their way. The climb starts when they’re here.</p>', null, 'Cancel');
  const no = t => { if (!waiting()) return; const f = begin; dialog(t, '<p id="wait">Check your connection and try again. Nothing is lost.</p>', () => { coming = null; return withAnswers(f); }, 'Try again', 'Cancel'); };
  waitT = setTimeout(() => no('The holds are slow to load'), 12000); // it can still arrive by itself while this shows
  getAnswers().then(() => { if (!waiting()) return; clearTimeout(waitT); const b = begin; begin = null; $('#dlg').close(); b(); }, () => { clearTimeout(waitT); coming = null; no('The holds didn’t load'); });
  return false;
}

// ---------------- rounds ----------------
// run = {m: 'daily' | 'archive' | 'boulder' | 'project', day, n, ids, secs, i, res, dl, left, rej, asks, wait, fin, got}. fin and got: the climb is finished and saved, and only the last hold is still showing. S.open.daily and S.open.other survive a reload.
let slot = 'other', timer = 0; const busy = new Set(); // climbs with an answer at the checker
const run = () => S.open[slot], showing = r => cur.s === 'play' && run() === r;
const known = r => !!r && r.ids.every(id => promptOf(B, id)); // a phone can hold an older list than the climb came from. The climb waits for the right one
const nameOf = m => (m === 'archive' ? 'route from the Archive' : m === 'project' ? 'project session' : m === 'daily' ? 'Daily' : 'bouldering session');
const prompt = r => promptOf(B, r.ids[r.i]);
const asking = r => r.res.length === r.i;
const krab = s => String(s).replace(/\bbiner/gi, m => (m[0] === 'B' ? 'Krab' : 'krab')); // Noah doesn't want "biner" shown: the list has no such name now, but a save, another player's score or an answer the AI let in can
function start(m, o) {
  if (!ready()) return withAnswers(() => start(m, o));
  tidy(); const old = S.open.other; if (m !== 'daily' && !o.over && old && (old.res.length || draftGet('other').trim()) && !old.fin && known(old)) return swapDialog(old, () => start(m, { ...o, over: 1 }));
  const seen = $('[data-lb]'); slot = m === 'daily' ? 'daily' : 'other'; // a Daily only goes on the leaderboard if the box was on the screen it started from
  const secs = o.secs != null ? o.secs : 25;
  S.open[slot] = { m, day: o.day || '', n: o.n || 0, ids: o.ids, secs, i: 0, res: [], dl: 0, rej: [], ...(m === 'daily' && { lb: seen && wants() ? 1 : 0, vid: seen && S.set.vid ? 1 : 0 }) }; // vid: the words about videos were on the screen too. Without that, the server never lets this score be used with a name
  if (m === 'daily' && seen) S.seen.vid = 1;
  if (!S.first) S.first = today();
  ask(); call('/', {}); if (m === 'daily') ping({ d: o.day, e: 'start' });
}
function ask() { const r = run(); r.dl = r.secs ? Date.now() + r.secs * 1000 : 0; r.at = Date.now(); r.rej = []; r.asks = 0; delete r.left; delete r.wait; delete r.away; draftSet(''); save(); go('play'); }
function startDaily() {
  const d = today(), D = daily(d); if (!D || S.days[d]) return go('home');
  tidy(); if (known(S.open.daily)) return resume('daily');
  const begin = () => start('daily', { day: d, n: D.n, ids: D.ids });
  if (S.seen.how) return begin();
  S.seen.how = 1; save(); howDialog(begin);
}
function resume(which) {
  const r = S.open[which]; if (r && r.fin) return topOut(which); if (!ready()) return withAnswers(() => resume(which)); slot = which; if (!known(r)) return go('home');
  call('/', {}); if (r.left && !busy.has(r)) { r.dl = Date.now() + r.left; delete r.left; save(); } go('play');
}
// With no clock, only the time a prompt is on screen counts as time spent on it. submit() takes off the time at the checker, so that isn't taken off here as well.
function leave() { const r = run(); if (cur.s === 'play' && r && !r.secs && asking(r) && !r.away) { r.away = Date.now(); save(); } }
function back(r) { if (!r.away || document.hidden) return; if (!busy.has(r)) r.wait = (r.wait || 0) + Date.now() - r.away; delete r.away; save(); }
const swapDialog = (r, ok) => { dialog('Leave the climb you’re on?', `<p>You’re on ${r.m === 'archive' ? 'move' : 'problem'} ${r.i + 1} of ${r.ids.length} of a ${nameOf(r.m)}. Starting this one replaces it.</p>${link('Carry on with that one', 'resume')}`, ok, 'Replace it', 'Cancel'); return false; };
// A Daily that was started can be finished for an hour after its day ends, whether or not the page was closed. After that it can still be climbed from the Archive.
const shut = r => r.day !== today() && r.day !== dayKey(Date.now() - 36e5);
function tidy() {
  if (!sync()) return;
  for (const k of ['daily', 'other']) { const r = S.open[k]; if (r && !r.fin && r.res.length === r.ids.length && ready() && known(r)) complete(r, k); } // left on its last hold by a version before 1.10, which only saved at Top out
  const r = S.open.daily; if (!r || !shut(r) || (cur.s === 'play' && slot === 'daily')) return;
  if (!r.fin) { if (r.res.length === r.ids.length) return; ping({ d: r.day, e: 'left', n: r.res.length }); } delete S.open.daily; save();
}
const scoreOf = r => r.res.reduce((s, x) => s + x.p, 0);

const ASKS = 5; // answers the AI checker will test on one move, or guessing is free and uses up everybody's checks
async function submit(text, final) {
  const r = run(), at = slot; if (!r || !asking(r) || busy.has(r)) return;
  if (sug && (final || String(text).trim() === sug.text)) return final || Date.now() - sug.at >= 400 ? land(sug.a[1], sug.a[0], sug.text) : 0; // Enter again means yes, but a double press doesn't
  const p = prompt(r), done = (t, n, g, ai, why) => land(t, n, g, ai, why, at), credit = i => { if (final || !asks || isName(B, p, i, text)) return done(p.a[i][1], p.a[i][0], text); if (showing(r)) return suggest(p.a[i], text); r.rej = r.rej.filter(x => x[1] !== k); r.rej.push([text, k, '', p.a[i][0]]); save(); /* they've left the screen: it asks when they're back and press Grab */ }; text = String(text).slice(0, 120).trim(); let j = judge(B, p, text);
  if (final && j.multi) { text = text.split(/[,;\/\n]|\s(?:or|and|&)\s/i)[0].trim(); j = judge(B, p, text); }
  const k = keyStem(words(text)); if ('hit' in j) return credit(j.hit);
  if (j.empty) return final ? land(0, null, '') : tell('Type an answer first.');
  if (j.multi) return final ? land(0, null, text) : tell('One hold at a time. Give a single answer.');
  const had = r.rej.find(x => x[1] === k), was = had && had[3] ? p.a.findIndex(a => a[0] === had[3]) : -1; if (was >= 0) return credit(was); if (had && !had[2]) return final ? land(0, null, text) : retry(`You’ve already tried “${text}”.`); // one that couldn't be tested is asked again
  const no = (msg, why, keep) => { r.rej = r.rej.filter(x => x[1] !== k); r.rej.push(why ? [text, k, why] : [text, k]); save(); if (final) return done(0, null, text, 0, why); if (!showing(r)) { if (!keep) draftSet('', at); return; } sfx.no(); retry(msg, keep); };
  if (j.out) return no(`“${text}” doesn’t count here. Try another hold.`);
  if (/!/.test(p.f)) return no(`“${text}” isn’t on this list, and the list is complete. Try another.`);
  if (!API) return no(`“${text}” isn’t on our list. Try another hold.`);
  if (r.asks >= ASKS) { const why = `You’ve used your ${ASKS} AI checks on this move, so “${text}” couldn’t be tested.`; return no(why + ' Answers on our list still count.', why); }
  // Not on the list: the clock stops while the AI checker looks at it.
  const left = r.dl ? Math.max(1000, r.dl - Date.now()) : 0, t0 = Date.now(), me = r.i; busy.add(r); r.left = left; save(); testing(text);
  const ask = () => call('/check', { id: p.id, a: text, m: r.m }, 2000); let v = await ask(); if (final && (!v || v.v === 'late')) v = await ask(); // out of time, there's no trying again by hand. The Worker is still on the first one, so this is mostly the wait for it
  busy.delete(r); if (S.open[at] !== r || r.i !== me || !asking(r)) return; // from here the verdict belongs to this move, wherever the player has gone. Only what's on screen depends on that
  if (showing(r)) { const inp = $('#guess'); if (inp) inp.disabled = false; }
  if (r.dl) r.dl = Date.now() + (final ? 0 : left); else { r.wait = (r.wait || 0) + Date.now() - t0; if (r.away) r.away = Date.now(); } delete r.left; if (v && /^(match|new|wrong)$/.test(v.v)) r.asks = (r.asks || 0) + 1; save();
  if (v && v.v === 'match') { const i = p.a.findIndex(a => a[0] === v.n); if (i >= 0) return credit(i); }
  if (v && v.v === 'new') return done(3, krab(text.charAt(0).toUpperCase() + text.slice(1)), text, 1);
  if (v && v.v === 'wrong') return no(`“${text}” spins. It doesn’t fit the prompt, so try another.`);
  if (v && v.v === 'slow') { const why = `Too many answers have been checked on your connection in the last minute, so “${text}” couldn’t be tested.`; return no(`${why} Try it again in ${plural(v.wait || 60, 'second')}. Answers on our list still count.`, why, true); }
  const limit = v && v.v === 'limit', why = limit ? `The checker has reached its limit for ${r.m === 'daily' ? 'today' : 'practice today'}, so “${text}” couldn’t be tested.` : `“${text}” isn’t on our list, and ${v && v.v === 'late' ? 'the checker took too long' : 'we couldn’t reach the checker'}.`;
  no(why + (limit ? ' Try another.' : ' That didn’t use up a check, so press Grab to try it again.'), why, !limit);
}
const testing = t => { tell(`Testing “${t}”…`, 'wait'); const i = $('#guess'); if (i) i.disabled = true; };
// They said one thing and it matched an answer with another name, so ask before it counts. It looks the same whatever that answer is worth, and the clock keeps running.
let sug = null;
function suggest(a, text) {
  sug = { a, text, at: Date.now() }; const i = $('#guess'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); }
  tell(`Did you mean ${a[0]}?`, 'dym', ` <span class="sr">Press Enter for yes, or change your answer.</span><span class="yn">${btn('Yes, use it', 'yes', 'small')}${btn('No, try another', 'no', 'small')}</span>`);
}
function answered(yes) {
  if (!sug || Date.now() - sug.at < 400) return; const { a, text } = sug, r = run(); sug = null; if (yes) return land(a[1], a[0], text);
  const k = keyStem(words(text)); r.rej = r.rej.filter(x => x[1] !== k); r.rej.push([text, k, '', a[0]]); save(); retry('OK. Try another answer.'); // kept for "Tell us": it may be a different thing
}
const retry = (msg, keep) => { tell(msg); const i = $('#guess'); if (i) { if (!keep) { i.value = ''; draftSet(''); } i.focus(); } };
function land(t, name, typed, ai, why, at = slot) {
  const r = S.open[at]; if (!r || !asking(r)) return; const p = prompt(r), pts = TIERS[t].p, x = { id: p.id, q: p.q, g: typed || '', n: name, t, p: pts }, on = showing(r);
  if (ai) x.ai = 1; if (why) x.u = why; x.ms = Math.max(0, r.secs ? r.secs * 1000 - (r.dl - Date.now()) : Date.now() - r.at - (r.wait || 0)); x.s = Math.round(x.ms / 1000); // time spent on the answer. Waiting for the checker isn't counted
  r.res.push(x); if (on) clearInterval(timer); draftSet('', at);
  // One that couldn't be checked isn't a fall: it's kept out of the falls, the catch rate and the topic averages.
  if (why) S.c.un++; else { S.c.moves++; S.c.tiers[t]++; } if (ai) S.c.ai++;
  const b = S.best[p.id]; S.best[p.id] = [(b ? b[0] : 0) + 1, Math.max(b ? b[1] : 0, t), today(), (!t && !why) || (b && b[3] !== 0) ? 1 : 0]; // the last part: 0 means it has never been a real try. Saves from before 1.10 don't have it
  if (!why) { const tp = S.tp[p.t] || [0, 0]; S.tp[p.t] = [tp[0] + 1, tp[1] + TIERS[t].p]; }
  if (r.res.length === r.ids.length) complete(r, at); // saved now, so nothing can be lost between the last hold and Top out
  save(); if (!on) return; // the sound comes with the hold, the tape goes up when the hand is on it, and the score changes with it
  landing = { hit: () => { t ? sfx.clack(t) : sfx.miss(); if (t === 5) buzz(); }, show: () => { const g = $('.got.wait'), e = $('#pts'); if (g) g.classList.remove('wait'); if (e) e.textContent = scoreOf(r); } };
  go('play', null, true);
  say(t ? `${name}. ${TIERS[t].n}, ${plural(pts, 'point')}.` : `No hold. ${why || 'You came off that move.'} No points.`);
}
const buzz = () => { try { if (!calm()) navigator.vibrate && navigator.vibrate(30); } catch (e) {} };
function next() { const r = run(); if (!r || asking(r)) return; if (r.i + 1 >= r.ids.length) return topOut(slot); if (r.m === 'daily' && shut(r)) { toast('That route has closed for the day. You can climb it from the Archive.'); return go('home'); } r.i++; ask(); }
// The last hold finishes the climb: everything is worked out and saved here, once. Top out only shows it.
function complete(r, at) {
  if (r.fin) return; const score = scoreOf(r), max = maxFor(B, r.ids), rec = { m: r.m, day: r.day, n: r.n, res: r.res, score, max, at: Date.now() };
  const daily = r.m === 'daily', wasStreak = streak().now, bestBefore = Math.max(0, ...dayRecs().map(d => 100 * d.score / d.max));
  if (daily) S.days[r.day] = rec; else if (r.m === 'archive' && !S.days[r.day]) { rec.late = 1; S.days[r.day] = rec; } else { S.runs.unshift(rec); S.runs.length = Math.min(S.runs.length, 60); }
  if (r.m === 'boulder') S.c.boulders++; if (r.m === 'project') S.c.projects++;
  if (r.res.every(x => x.t) && r.res.length >= N) S.c.clean++;
  const got = { chalk: daily ? score : Math.round(score / 4), from: S.chalk, tg: checkTargets(rec), pb: daily && dayRecs().length > 1 && 100 * score / max > bestBefore };
  got.base = got.chalk; got.chalk += got.tg.length * 50; S.chalk += got.chalk;
  got.tr = checkTrophies(rec); got.unl = unlocked(got.from, S.chalk);
  got.lvl = level(S.chalk) !== level(got.from) ? level(S.chalk) : ''; got.up = streak().now > wasStreak;
  r.fin = rec.at; r.got = got; save();
  if (daily) {
    ping({ d: r.day, e: 'done', s: score, t: r.res.map(x => x.t), u: r.res.flatMap((x, i) => (x.u ? [i] : [])), k: streak().now, a: r.res.map(x => (x.t && !x.ai ? x.n : null)) }).then(c => { if (c && c.n > 1) { rec.cmp = [c.below, c.n]; if (S.days[r.day]) S.days[r.day].cmp = rec.cmp; save(); if (cur.s === 'result' && last && last.rec.at === rec.at) { last.rec.cmp = rec.cmp; const e = $('#cmp'); if (e) e.textContent = cmpText(rec); } } });
    // On the board only if the box was ticked at the start and still is. A climb already open when the box arrived has no lb: only somebody who had joined goes on.
    rec.lb = (r.lb != null ? r.lb : named()) && wants() ? 1 : 0; rec.vid = r.vid; save(); if (rec.lb) list(r.day);
  }
}
function topOut(which) {
  const r = S.open[which]; slot = which; if (r && !r.fin) tidy(); const rec = r && all().find(x => x.at === r.fin && x.m === r.m); if (!rec) return go('home');
  last = { rec, got: r.got, fresh: true }; delete S.open[which]; save(); sfx.top(); go('result');
}
const cmpText = r => r.cmp ? `You beat ${Math.round(100 * r.cmp[0] / (r.cmp[1] - 1))}% of the ${plural(r.cmp[1] - 1, 'other climber')} who had finished this route, on the leaderboard or not.` : '';

// ---------------- streaks, targets, trophies, levels ----------------
const dayRecs = () => Object.entries(S.days).filter(([, r]) => !r.late).map(([d, r]) => ({ d, ...r })).sort((a, b) => (a.d < b.d ? -1 : 1));
// Climbers need rest days: one missed day in any seven doesn't break a streak.
function streak() {
  const on = d => S.days[d] && !S.days[d].late, recs = dayRecs(); if (!recs.length) return { now: 0, best: 0, rest: '' };
  let best = 0, now = 0, n = 0, lastRest = '', rest = '';
  for (let d = recs[0].d, t = today(); d <= t; d = addDays(d, 1)) {
    if (on(d)) n++; else if (d === t) { /* still time today */ } else if (n && (!lastRest || dayNo(lastRest, d) > 7)) { lastRest = d; } else { n = 0; lastRest = ''; }
    best = Math.max(best, n); now = n; rest = lastRest;
  }
  return { now, best, rest: now ? rest : '' };
}
const LEVELS = [[0, 'First-timer'], [250, 'Top-roper'], [900, 'Gym regular'], [2200, 'Boulderer'], [4500, 'Lead climber'], [8000, 'Crag rat'], [14000, 'Crusher'], [22000, 'Route setter'], [35000, 'Guidebook author'], [60000, 'Local legend']];
const level = c => LEVELS.reduce((a, l) => (c >= l[0] ? l[1] : a), '');
const quick = x => !!x.t && (x.ms != null ? x.ms < 1e4 : x.s < 10); // saves from before 1.10 only have whole seconds
const TARGETS = [ // [id, wording, test on a finished climb]
  [['clean', 'Finish a route with no missed moves', r => r.res.length >= N && r.res.every(x => x.t)], ['slope', 'Catch two slopers in one climb', r => r.res.filter(x => x.t === 3).length > 1], ['quick', 'Catch three holds in under 10 seconds each', r => r.res.filter(quick).length > 2], ['boulder', 'Finish a bouldering session', r => r.m === 'boulder']],
  [['crimp', 'Catch a crimp or a mono', r => r.res.some(x => x.t > 3)], ['mix', 'Use four kinds of hold in one climb', r => new Set(r.res.filter(x => x.t).map(x => x.t)).size > 3], ['nojug', 'Catch five holds that aren’t jugs', r => r.res.filter(x => x.t > 1).length > 4], ['first', 'Catch a sloper or smaller on your first move', r => r.res[0].t > 2]],
  [['mono', 'Catch a mono', r => r.res.some(x => x.t === 5)], ['three', 'Catch three crimps or monos in one climb', r => r.res.filter(x => x.t > 3).length > 2], ['last', 'Finish on a crimp or a mono', r => r.res[r.res.length - 1].t > 3], ['grade', 'Climb 6b or harder on today’s route', r => r.m === 'daily' && 100 * r.score / r.max >= 33]],
];
// Sixteen sets of three before one comes round again. Days before 2027 keep the four sets they had.
const targets = d => { const n = dayNo('2026-01-01', d); return TARGETS.map((l, i) => l[(d < '2027-01-01' ? n * (i + 1) + i : n + i * Math.floor(n / 4) + i) % l.length]); };
// A Daily counts towards its own day's targets, even if it's finished just after midnight, so the day before is kept as well (y).
const hitOn = d => (S.tg.d === d ? S.tg.done : S.tg.y && S.tg.y.d === d ? S.tg.y.done : []);
function checkTargets(rec) {
  const d = rec.m === 'daily' ? rec.day : today(); if (d > S.tg.d) S.tg = { d, done: [], y: { d: S.tg.d, done: S.tg.done } }; else if (d < S.tg.d && !(S.tg.y && S.tg.y.d === d)) S.tg.y = { d, done: [] };
  const done = hitOn(d), won = targets(d).filter(t => !done.includes(t[0]) && t[2](rec)); done.push(...won.map(t => t[0])); return won.map(t => t[1]);
}
const EGGS = 5;
const TROPHIES = [ // [id, name, how, test]
  ['one', 'Off the ground', 'Finish a Daily', () => dayRecs().length > 0], ['clean', 'Clean ascent', 'Finish a seven-move climb with no misses', () => S.c.clean > 0], ['mono', 'One-finger wonder', 'Catch a mono', () => S.c.tiers[5] > 0], ['mono10', 'Pocket money', 'Catch 10 monos', () => S.c.tiers[5] >= 10], ['mono50', 'Mono poly', 'Catch 50 monos', () => S.c.tiers[5] >= 50],
  ['crimp25', 'Crimp my style', 'Catch 25 crimps', () => S.c.tiers[4] >= 25], ['slop50', 'Slippery customer', 'Catch 50 slopers', () => S.c.tiers[3] >= 50], ['jug50', 'Jug life', 'Catch 50 jugs', () => S.c.tiers[1] >= 50], ['all', 'Full set', 'Use all five hold types in one climb', () => all().some(r => new Set(r.res.filter(x => x.t).map(x => x.t)).size === 5)],
  ['g6', 'Sixth sense', 'Climb a Daily at 6b or harder', () => dayRecs().some(r => r.score / r.max >= .33)], ['g7', 'Lucky sevens', 'Climb a Daily at 7a or harder', () => dayRecs().some(r => r.score / r.max >= .45)], ['g8', 'Eight-a day', 'Climb a Daily at 8a or harder', () => dayRecs().some(r => r.score / r.max >= .63)], ['g9', 'Off the scale', 'Climb a Daily at 9a or harder', () => dayRecs().some(r => r.score / r.max >= .87)],
  ['s3', 'Warmed up', 'A 3-day streak', () => streak().best >= 3], ['s7', 'Week on the wall', 'A 7-day streak', () => streak().best >= 7], ['s30', 'Season pass', 'A 30-day streak', () => streak().best >= 30], ['s100', 'Part of the wall', 'A 100-day streak', () => streak().best >= 100],
  ['b10', 'Mat rat', 'Finish 10 bouldering sessions', () => S.c.boulders >= 10], ['pr', 'Unfinished business', 'Turn a fall into a crimp or mono on a later try', () => !!S.seen.redeem], ['seen', 'Read the guidebook', 'Try every prompt in the game', () => Object.keys(S.best).length >= B.prompts.length],
  ['ai', 'New hold bolted on', 'Find a right answer that isn’t on our list', () => S.c.ai > 0], ['fast', 'Speed climber', 'Catch seven holds in under 10 seconds each', () => all().some(r => r.res.length >= N && r.res.every(quick))], ['egg', 'Off route', 'Find all five secrets on the home wall', () => S.eggs.length >= EGGS],
];
const all = () => [...Object.values(S.days), ...S.runs];
// rec: the climb just finished. Its catches are held against the falls from before it, however long ago they were.
function checkTrophies(rec) {
  const fell = S.seen.fell = S.seen.fell || {}, note = r => { for (const x of r.res) if (x.t === 0 && !x.u) fell[x.id] = 1; };
  for (const r of all().slice(0, 400)) if (r !== rec) note(r);
  if (rec) { if (rec.res.some(x => x.t > 3 && fell[x.id])) S.seen.redeem = 1; note(rec); }
  const won = TROPHIES.filter(t => !S.tr[t[0]] && t[3]()); for (const t of won) S.tr[t[0]] = today(); return won;
}

// ---------------- the 3D gym ----------------
// gym.js draws it on one canvas behind the page, and each screen leaves a #gap to see it through. gym is undefined while it loads, and false where there's no 3D at all or the player chose simple pictures: then the flat drawings in art.js are used.
// Where it's too slow to move, it's still the same gym, drawn one still picture at a time like the panels of a comic. A computer with no graphics chip starts that way (soft). Any other gets there a step at a time (gear), between moves: 1 is a slower crowd, 2 and 3 a softer picture, 4 stills. Each visit starts a step higher than the last one ended, so nothing is for good, and it never touches the player's own switch for stills in Settings. (Tests set CRIMP_ANY to skip that.)
const webgl = any => { try { const c = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: !any }), x = c && c.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); return !!c; } catch (e) { return false; } };
let soft = false; const can3d = () => webgl(window.CRIMP_ANY) || (soft = webgl(true));
let gym = S.set.flat || !can3d() ? false : undefined, kitbag = null, cv = null, raf = 0, was = 0, worn = '', landing = null, topped = false, lost = 0, pace = [], late = 0, typed = 0;
S.gear = Math.max(0, S.gear - 1); const STILL_CLOCK = false; // true stops all movement while a move's clock is running
const wide = matchMedia('(min-width: 900px), (min-width: 560px) and (max-height: 520px)'); // words on the left, gym on the right: the same line as in styles.css
const VIEW = { home: 'home', play: 'climb', result: 'route', locker: 'dress' }, viewNow = () => VIEW[cur.s] || (wide.matches ? 'home' : ''), flat = () => gym === false, onClock = () => cur.s === 'play' && !!run() && asking(run()), inMove = () => STILL_CLOCK && onClock();
const stills = () => soft || S.gear > 3 || !!S.set.still, moving = () => !!gym && !!VIEW[cur.s] && !calm() && !stills() && !document.hidden && !inMove();
function loadGym() {
  if (gym) return; if (!can3d()) { gym = false; toast('This browser can’t show the 3D gym.'); return; } gym = undefined;
  const no = () => { if (gym === undefined) { gym = false; render(); } }, open = () => (GYM.open ? GYM.open(S.look) : Promise.resolve({})).then(f => { kitbag = f; if (gym === undefined) showGym(); }).catch(no); // the climber and small pictures. The rest comes after
  const load = go => { if (window.GYM) return open(); const s = document.createElement('script'); s.src = 'gym.js'; s.onload = open; s.onerror = () => { s.remove(); if (go > 2) no(); else setTimeout(load, 500 * 2 ** go, go + 1); }; document.head.append(s); }; load(0); // the same goes as get() in scene.js
}
// The gym's files aren't part of what's saved for playing offline until a device has shown it can draw them.
const keepArt = () => { if (navigator.serviceWorker) navigator.serviceWorker.ready.then(r => r.active.postMessage('art')).catch(() => {}); };
function dropGym() { const g = gym, c = cv; gym = false; cv = null; worn = ''; if (c) { c.remove(); try { g ? g.dispose() : c.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext(); } catch (e) {} } }
// the 3D picture broke or was taken away: draw it again, but don't fight over it. After that it's the flat drawings.
function lostGym() { dropGym(); if (++lost < 4) { gym = undefined; setTimeout(showGym, 300); } else render(); }
function makeGym() {
  cv = document.createElement('canvas'); cv.id = 'gym'; cv.setAttribute('aria-hidden', 'true'); cv.style.opacity = 0; document.body.prepend(cv); document.body.classList.add('g3'); const mine = cv, no = () => { if (cv === mine) { dropGym(); render(); } };
  try { const g = GYM.makeScene(cv, S.look, { chalk: () => onClock() || sfx.chalk() }, kitbag); // everything a climb can show is drawn once, unseen, before the picture goes up
    g.ready(S.gear).then(() => { if (cv !== mine) return; gym = g; worn = JSON.stringify(S.look); cv.style.opacity = ''; if (cur.s === 'locker') gym.load(N, [1, 3, 2], 3); /* the locker never loads a route itself, and drawing without one fails */ showGym(); crowd(); keepArt(); }).catch(no); }
  catch (e) { no(); return; }
  mine.addEventListener('webglcontextlost', () => { if (cv === mine) lostGym(); }); // a phone can do this while the game is in the background, or when it runs short of memory
}
// the people watching are slow to make, so they're made one at a time: between frames, or here when there aren't any frames
const crowd = () => { if (!gym || moving()) return; if (inMove()) return setTimeout(crowd, 400); if (gym.more()) setTimeout(crowd, 20); else if (viewNow()) gym.still(); };
const wear = () => { const l = cur.s === 'locker' && trying ? trying : S.look, k = JSON.stringify(l); if (k !== worn) { gym.wear(l); worn = k; } };
const dressGym = () => { try { wear(); if (!moving()) gym.still(); } catch (e) { lostGym(); } };
// Dressing the climber is slow, so the new words show first, and fast tapping only ever draws the latest outfit.
let dressing = false; const dressSoon = () => { if (dressing) return; dressing = true; requestAnimationFrame(() => setTimeout(() => { dressing = false; if (gym) dressGym(); })); };
// Points the camera at the part of the picture this screen leaves clear, keeps the wall clear behind its words, then places whatever sits on top of the picture.
function place(draw = true) {
  const g = $('#gap'); if (!g) return; const a = g.getBoundingClientRect(), v = viewNow(), c = gym && v && cv.getBoundingClientRect(), box = e => { const r = e.getBoundingClientRect(); return { x: r.left - c.left, y: r.top - c.top, w: r.width, h: r.height }; };
  if (c) {
    const b = box(g); gym.look(v, { ...b, w: Math.max(110, b.w), h: Math.max(110, b.h) }, $$('.tape, .egg, .sheet', app).map(box).filter(r => r.w && r.y < c.height));
    if (cur.s === 'home') for (const [k, u] of [['nut', 170], ['note', 95]]) { const r = box($('.e-' + k)); if (r.w) gym.put(k, r.x + r.w / 2, r.y + r.h / 2, u); }
    if (draw && (cur.s !== 'result' || !moving())) gym.still();
  }
  if (c && cur.s === 'home') for (const [id, p] of [['#at-jug', 0], ['#at-climber', 'climber']]) { const e = $(id); if (e) { const q = gym.where(p), o = e.offsetParent.getBoundingClientRect(); e.style.left = Math.min(q[0] + c.left, innerWidth - e.offsetWidth / 2) - o.left + 'px'; e.style.top = q[1] + c.top - o.top + 'px'; } }
}
// On a wide screen the gym shows beside every screen, even the ones that don't use it.
const aside = () => { const g = $('.aside'); if (!wide.matches) { if (g) g.remove(); } else if (!$('#gap')) app.insertAdjacentHTML('beforeend', `<div class="gap aside" id="gap" aria-hidden="true">${flat() ? hero() : ''}</div>`); };
wide.addEventListener('change', () => { aside(); showGym(); });
function showGym() {
  clearTimeout(panelT); const hit = landing; landing = null; if (gym === undefined && kitbag && !cv && viewNow() && !onClock()) makeGym();
  const v = viewNow(), D = daily(), rec = S.days[today()]; document.body.classList.toggle('g3', !!cv && !!v); document.body.classList.toggle('hang', gym === undefined && !!v); const load = (r, t = r.res.map(x => x.t), n = r.res.length) => { gym.load(n, t, r.n || 3, r.res.map(x => x.f), moving()); if (!gym.sim.busy) feet(r, t.length); };
  if (gym && v) try {
    if (cur.s === 'result') { const r = last.rec; load(r); if (topped && !calm() && !stills()) gym.sim.top(); topped = false; }
    else if (cur.s === 'play') { const r = run(), t = r.res.map(x => x.t), go = hit && !calm(); load(r, go ? t.slice(0, -1) : t, r.ids.length); if (go) return reach(t[t.length - 1], hit, r); }
    else if (v === 'home') rec ? load(rec) : gym.load(N, [1, 3, 2], D ? D.n : 3);
    wear(); place(); wake();
  } catch (e) { lostGym(); } else place();
  if (hit) { hit.hit(); hit.show(); }
}
// The climber goes for a hold. A slow phone gets two still pictures of it: the reach, then the catch.
// Where the climber's hands and feet are goes in the save with the latest catch, so a climb picked up later carries on exactly as it was.
function feet(r, n) { const x = r.res[n - 1], s = gym && gym.sim; if (!x || x.f || !s || !s.feet || s.i !== n - 1) return; for (const y of r.res) delete y.f; x.f = s.feet(); save(); }
let panelT = 0; function reach(t, on, r) {
  let at = 0; const n = r.res.length, sim = gym.sim, hit = () => { if (at < 1) { at = 1; on.hit(); } }, show = () => { if (at < 2) { hit(); at = 2; on.show(); feet(r, n); } }, to = (n, more = 2) => { for (let i = 0; i < 300 && at < n && sim.busy; i++) sim.step(1 / 30); while (more-- && at <= n) sim.step(1 / 30); gym.still(.1); if (n > 1) for (let i = 0; i < 300 && sim.busy; i++) sim.step(1 / 30); /* and she settles, ready for the next picture */ };
  if (stills() && sim.ready) sim.ready(t); sim.answer(t, hit, show); wear(); place(false); if (!stills()) { setTimeout(show, 5000); return wake(); }
  to(1, t === 5 ? 12 : 9); panelT = setTimeout(() => { if (!gym) return show(); to(2); show(); }, 450);
}
function wake() { if (!raf && moving()) { was = performance.now(); raf = requestAnimationFrame(frame); } }
function frame(now) {
  raf = 0; if (!moving()) return; raf = requestAnimationFrame(frame); const ms = now - was, act = gym.sim.busy; if (ms < (act ? 4 : 30)) return; was = now; // calm moments run at half speed, to save the battery
  if (cv.getBoundingClientRect().bottom < 40) return; if (!act) { if (late) slower(); else if (now - typed > 600) gym.more(); if (!moving()) return; } gym.tick(Math.min(.05, ms / 1000));
  if (act && ms < 400) { pace.push(ms); if (pace.length > 26) { const m = pace.sort((a, b) => a - b)[13]; pace = []; late = m > [27, 36, 36, 60][S.gear] ? 1 : 0; } } // 33 is a computer saving its battery, not a slow one
}
function slower() { late = 0; S.gear++; save(); if (!gym.softer()) { gym.still(); crowd(); } }
addEventListener('input', () => { typed = performance.now(); });
let sizeT; addEventListener('resize', () => { clearTimeout(sizeT); sizeT = setTimeout(() => place(), 120); });
{ let px = null; addEventListener('pointerdown', e => { px = e.target.closest('#mirror') && !e.target.closest('button') ? e.clientX : null; }); addEventListener('pointermove', e => { if (px === null || !gym || cur.s !== 'locker') return; gym.turn((e.clientX - px) * .012); px = e.clientX; if (!moving()) gym.still(); }); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { px = null; }); }

// ---------------- screens ----------------
// Words sit on tape (tape() in art.js) or on the screen's one sheet. The solid ink strip, .go, is the one way on from each screen, and everything else is a link.
let cur = { s: 'home', a: null }, last = null;
const btn = (t, act, c = '', extra = '') => `<button type="button" class="${c}" data-act="${act}" ${extra}>${t}</button>`, link = (t, act) => btn(t, act, 'link');
const DOWN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8l8 8 8-8"/></svg>', ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4L7 12l8 8"/></svg>', DIALS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/></svg>', TURN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 8a8 8 0 1 0 1 6M20 3v6h-6"/></svg>';
const bar = t => `<header class="bar">${btn(tape(ARROW), 'go:home', 'ico', 'aria-label="Back"')}<h1 tabindex="-1">${tape(t)}</h1></header>`;
function go(s, a = null, stay) {
  clearInterval(timer); clearTimeout(idleT); sug = null; if (s !== 'play') leave();
  const push = !stay && (cur.s !== s || cur.a !== a); cur = { s, a };
  if (push) try { history.pushState({ s, a }, ''); } catch (e) {}
  render(); if (!stay || s === 'play') { scrollTo(0, 0); const h = $('h1', app); if (s !== 'play' && h) h.focus({ preventScroll: true }); }
}
function render() {
  document.body.dataset.screen = cur.s; document.body.classList.toggle('rm', calm());
  (screens[cur.s] || screens.home)(cur.a); aside(); showGym();
}
addEventListener('popstate', e => { if ($('#dlg').open) $('#dlg').close(); const st = e.state || { s: 'home' }; if (st.s !== 'play') leave(); cur = { s: (st.s === 'play' && !(known(run()) && ready() && !run().fin)) || !screens[st.s] ? 'home' : st.s, a: st.a || null }; clearInterval(timer); render(); scrollTo(0, 0); });
const countdown = () => { const m = Math.ceil(toMidnight(Date.now()) / 6e4); return m > 59 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`; };
const tierLine = x => x.t ? `${TIERS[x.t].n}, ${plural(x.p, 'point')}` : 'No hold, 0 points';
// How far off the next grade was, going by what the holds on these prompts can add up to. Some grades can't be reached: seven monos are 700 and the next best is 670, so no Daily is ever 9b.
const toNext = r => {
  if (!ready() || !r.res.every(x => promptOf(B, x.id))) return ''; let sums = new Set([0]); for (const x of r.res) { const pts = [0, ...new Set(promptOf(B, x.id).a.map(a => TIERS[a[1]].p))]; sums = new Set([...sums].flatMap(s => pts.map(p => s + p))); }
  const g = s => gradeOf(s, r.max, !r.day), to = Math.min(...[...sums].filter(s => s > r.score && s <= r.max && g(s) !== g(r.score))); return to < 1 / 0 ? `<p>${plural(to - r.score, 'more point')} would have been ${g(to)}.</p>` : '';
};
const dots = res => res.map(x => holdIcon(x.t, 26)).join('');
const recGrade = r => gradeOf(r.score, r.max, !r.day);
const beat = (() => { const m = /[?&]beat=(\d{1,5})-(\d{1,4})\b/.exec(location.search); return m ? { n: +m[1], s: +m[2] } : null; })();

// with no 3D, the route behind the first screen climbs up the right, clear of the headline
const HERO = [[1, 74, 372, 1.15, -8, 3], [3, 172, 330, 1.05, 6, 5], [2, 92, 268, 1, 18, 4], [4, 188, 236, 1.1, -6, 6], [5, 196, 138, 1, 0, 2], [0, 218, 60, 1, 0, 1]], hero = (act = '') => wallSvg(240, 430, HERO, { act, near: '' });
const screens = {
  home() {
    tidy(); const d = today(), D = daily(d), rec = S.days[d], open = !rec && known(S.open.daily) ? S.open.daily : null, st = streak(), oth = known(S.open.other) ? S.open.other : null, art = flat(), days = st.now ? ` You’re on a ${st.now}-day streak.` : '';
    let cta; const wall = `<div class="gap" id="gap">${!art ? '' : rec ? routeSvg({ w: 240, h: 430, tiers: rec.res.map(x => x.t), seed: rec.n, top: 50, bottom: 50, near: '' }) : hero('role="button" tabindex="0" data-act="egg:spin" aria-label="A yellow jug"')}</div>`;
    const spots = art ? '' : (rec ? '' : '<button type="button" class="spot" id="at-jug" data-act="egg:spin" aria-label="A yellow jug"></button>') + '<button type="button" class="spot tall" id="at-climber" data-act="egg:chalk" aria-label="The climber"></button>';
    if (!D) cta = `<h2>The wall opens on ${niceDay(B.start, { weekday: 'long', day: 'numeric', month: 'long' })}</h2><p>Warm up with some bouldering until then.</p>${btn('Go bouldering', 'go:practice', 'go')}`;
    else if (rec) cta = `<div class="done"><b class="grade">${recGrade(rec)}</b><div><h2>Route ${rec.n} climbed</h2><p>${plural(rec.score, 'point')}. Next route in <span class="cd">${countdown()}</span>.${days}</p></div></div>${btn('See your route', 'day:' + d, 'go')}`;
    else cta = `${beat && beat.n === D.n ? `<p class="beat"><b>Someone scored ${beat.s} on this route. Your turn.</b></p>` : ''}${st.now || S.first ? `<p>Route ${D.n} is up: seven new prompts, 25 seconds each.${days}</p>` : '<p>A daily climbing quiz. Seven prompts, 25 seconds each: the rarer your right answer, the smaller the hold and the bigger the score.</p>'}${open ? '' : videoNote() + listBox()}${btn(open ? open.fin ? 'See yesterday’s route' : `Carry on from move ${Math.min(N, open.i + 1)}${open.day === d ? '' : ' of yesterday’s route'}` : 'Climb today’s route', 'daily', 'go')}`;
    app.innerHTML = `<section class="top"><header class="brand"><h1 tabindex="-1" class="mark">${tape('Crimpossible', 'k')}</h1>${btn(tape(DIALS), 'go:settings', 'ico', 'aria-label="Settings"')}</header>
      <div class="stage">${rec ? '' : `<p class="head">${['Find the hold', 'nobody else', 'grabs.'].map(t => tape(t, 'w', 'big')).join(' ')}</p>`}${wall}${spots}${eggButtons()}</div>
      <div class="sheet cta">${cta}<div class="links">${[['practice', 'Bouldering'], ['archive', 'Archive'], ['log', 'Logbook'], ['locker', 'Locker'], ...(API ? [['board', 'Leaderboard']] : []), ['guide', 'How to play']].map(([s, t]) => link(t, 'go:' + s)).join('')}${D && (st.now || S.first) ? link('Targets', 'targets') : ''}</div>${oth ? `<div class="rule"><p>${oth.fin ? `You’ve finished a ${nameOf(oth.m)}. ${link('See how it went', 'resume')}` : `You’re halfway up a ${nameOf(oth.m)}. ${link('Carry on', 'resume')}`}</p></div>` : ''}</div></section>
      <footer class="floor">${dogArt()}${st.now || S.first ? '' : '<h2>What is Crimpossible?</h2><p>Crimpossible is a free daily rock climbing game. Everyone gets the same seven prompts, with 25 seconds for each. Any right answer catches a hold, and rarer ones score more. Your total becomes a climbing grade.</p><p>It’s like Krillion, but for climbing. It’s a separate game, not made by or affiliated with Krillion.</p>'}<p>Crimpossible is free, with no sign-up. Hold sizes are our own estimate of how rare an answer is, not live player data.</p><p><a href="climbing-holds/">Types of climbing holds</a> <a href="climbing-terms/">Climbing terms</a> <a href="climbing-grades/">Climbing grades</a> <a href="climbing-quiz/">Climbing quiz</a> <a href="how-to-play.html">How to play</a> <a href="privacy.html">Privacy</a></p><p>Found a bug, or a right answer we missed? ${mail}</p></footer>`;
    idle();
  },
  play() {
    const r = run(); if (!r) return go('home', null, true); const p = prompt(r), n = r.ids.length, x = r.res[r.i], what = r.m === 'boulder' || r.m === 'project' ? 'Problem' : 'Move', count = `${what} ${r.i + 1} of ${n}`;
    const gap = `<div class="gap" id="gap">${flat() ? routeSvg({ w: 390, h: 340, tiers: r.ids.map((_, i) => (r.res[i] ? r.res[i].t : null)), seed: r.n || 3, hs: .9, top: 56, bottom: 40, star: x && x.t ? r.i : -1 }) : ''}</div>`;
    if (asking(r)) {
      back(r); app.innerHTML = `<div class="play"><div class="sheet ask"><header class="bar">${btn(ARROW, 'go:home', 'ico', `aria-label="Leave this climb. Your place is saved${r.secs ? ', but the clock keeps going' : ''}."`)}<h1 tabindex="-1">${count}</h1><b class="secs" id="secs" ${r.secs ? 'aria-hidden="true"' : ''}>${r.secs ? '' : 'No clock'}</b></header>
        <div class="grip" aria-hidden="true"><i id="grip"></i></div>
        <p class="q" id="q">${esc(p.q)}</p>
        <form id="f" autocomplete="off"><label class="sr" for="guess">Your answer</label><input id="guess" maxlength="120" enterkeyhint="go" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-describedby="q" placeholder="Your answer"><button class="go">Grab</button></form>
        <div class="under"><p id="msg" role="status"></p>${btn(`Skip this ${what.toLowerCase()}`, 'skip', 'link skip')}</div></div>${gap}</div>`;
      const g = $('#guess'); g.value = draftGet(); g.focus({ preventScroll: true }); if (r.i === 0 || !r.spoke || r.spoke !== r.i + 1) { r.spoke = r.i + 1; say(p.q); }
      if (busy.has(r)) testing(draftGet()); else if (sug) suggest(sug.a, sug.text); if (r.secs) { lastSec = -1; clearInterval(timer); tick(); timer = setInterval(tick, 200); }
    } else {
      const late = landing && gym && !calm(), nm = x.t ? esc(krab(x.n)) : x.u ? 'Not checked' : 'Slipped!', mean = meaning(x.n), same = x.n && keyExact(words(x.g)) === keyExact(words(x.n)), best = p.a.filter(a => a[1] > 3 && a[0] !== x.n && meaning(a[0]))[(r.i + p.id) % 5];
      const said = x.t ? (x.ai ? '<p>That wasn’t on our list, so the AI checker tested it. It holds.</p>' : same ? '' : `<p>You said “${esc(x.g)}”.</p>`) : `<p>${x.u ? esc(x.u) : x.g ? `You ended on “${esc(x.g)}”.` : 'You let go of that one.'}</p>`;
      app.innerHTML = `<div class="play reveal"><div class="first"><header class="bar"><h1 tabindex="-1">${tape(count)}</h1><b class="secs">${tape(`<span id="pts">${scoreOf(r) - (late ? x.p : 0)}</span> points`)}</b></header>
        <div class="got${late ? ' wait' : ''}"><h2>${tape(nm, x.t, 'big')}</h2><p class="tl">${tape(tierLine(x), x.t)}</p></div>${gap}</div>
        <div class="sheet others"><p class="asked"><b>${esc(p.q)}</b> ${btn('Other answers ' + DOWN, 'others', 'link down')}</p>${said}${mean ? `<p class="mean">${mean}</p>` : ''}
        <section><h2 id="others" tabindex="-1">What else was up there</h2>${othersHtml(p, x.n)}${best ? `<p class="mean"><b>${esc(best[0])}:</b> ${meaning(best[0])}</p>` : ''}
        <details><summary>Every answer on our list</summary>${fullList(p)}</details>${API && r.rej.length + (x.t ? 0 : x.g ? 1 : 0) ? link('We got an answer wrong? Tell us', 'report') : ''}</section></div>
        <div class="stick">${btn(`More below ${DOWN}`, 'more', 'link more', 'id="more" hidden')}${btn(r.i + 1 < n ? `Next ${what.toLowerCase()}` : 'Top out', 'next', 'go', 'id="next"')}</div></div>`;
      if (!wide.matches) { const t = $('.others').getBoundingClientRect().top, b = $$('.others > p').map(e => e.getBoundingClientRect().bottom - t), y = Math.max(b[0], ...b.filter(y => y < 100)); $('.first').style.minHeight = `calc(${CSS.supports('height: 1svh') ? '100svh' : '100vh'} - ${Math.round(y + 12 + $('.stick').offsetHeight)}px)`; } // a phone's first screen ends just under a whole line, never across one
      $('#next').focus({ preventScroll: true }); moreBelow();
    }
  },
  result() {
    if (!last) return go('home', null, true); const { rec, got } = last, day = rec.day, tiers = rec.res.map(x => x.t), st = streak(), title = rec.m === 'boulder' ? 'Bouldering session' : rec.m === 'project' ? 'Project session' : `Route ${rec.n}`;
    const misses = again(rec, 0).length, jugs = again(rec, 1).length, vs = beat && beat.n === rec.n && rec.m === 'daily' ? rec.score - beat.s : null, label = `Your route, bottom to top: ${rec.res.map(x => TIERS[x.t].n.toLowerCase()).join(', ')}.`;
    const notes = [rec.late || rec.m === 'archive' ? 'Climbed from the Archive.' : '', got && got.pb ? '<b>Your hardest route yet.</b>' : '', rec.m === 'daily' && st.now > 1 ? `You’re on a ${st.now}-day streak.` : '', vs === null ? '' : `<b>${vs > 0 ? `You beat their ${beat.s} by ${vs}.` : vs ? `Their ${beat.s} still stands, by ${-vs}.` : 'A dead heat.'}</b>`].filter(Boolean);
    app.innerHTML = `${bar(title)}<div class="wallroute"><div class="gap" id="gap" ${flat() ? '' : `role="img" aria-label="${label}"`}>${flat() ? routeSvg({ w: 390, h: 560, tiers, seed: rec.n || 3, top: 60, bottom: 50, label }) : ''}</div></div>
      <div class="sheet"><div class="sum"><b class="grade">${recGrade(rec)}</b><p class="pts">${plural(rec.score, 'point')}</p>${toNext(rec)}${notes.length ? `<p>${notes.join(' ')}</p>` : ''}<p id="cmp">${cmpText(rec)}</p></div>
      <h2 class="sr">Move by move</h2><ol class="strips moves">${rec.res.map(moveStrip).join('')}</ol><p class="hint">Tap a strip for its prompt and the rest of the list.</p>
      ${btn('Share result', 'share', 'go')}<section>${link('Save it as a picture', 'picture')}${got && last.fresh ? rewards(got) : ''}</section>
      ${got || day === today() ? targetList() : ''}${rec.m === 'daily' && API ? boardJoin(day) : ''}
      <section><h2>${rec.m === 'daily' ? `Next route in <span class="cd">${countdown()}</span>` : 'Keep climbing'}</h2><div class="links">${misses ? link(`Work the ${plural(misses, 'move')} that beat you`, 'work:0') : ''}${jugs ? link('Find something rarer', 'work:1') : ''}${link(rec.m === 'boulder' ? 'Another session' : 'Go bouldering', 'go:practice')}${link('Home', 'go:home')}</div></section></div>`;
    topped = last.fresh; if (last.fresh) say(`${title} finished. Grade ${recGrade(rec)}, ${plural(rec.score, 'point')}.`); last.fresh = false;
    if (rec.m === 'daily' && API) loadBoard(day);
  },
  practice() {
    const P = S.seen.pr || { t: [], secs: 25, n: 5 }, radio = (name, now, l) => `<div class="opts row">${l.map(([v, t]) => `<label><input type="radio" name="${name}" value="${v}" ${now === v ? 'checked' : ''}>${t}</label>`).join('')}</div>`, miss = projIds(0), jug = projIds(1).filter(id => S.best[id][1] === 1);
    app.innerHTML = `${bar('Bouldering')}<div class="sheet"><p>Short sessions on the topics you choose. Prompts you haven’t seen come up first. Nothing here touches your streak.</p>
      <form id="pf"><fieldset><legend>Topics</legend><div class="opts">${B.topics.map(([k, n]) => `<label><input type="checkbox" name="t" value="${k}" ${P.t.includes(k) ? 'checked' : ''}>${esc(n)}</label>`).join('')}</div><p class="hint">Leave them all off for a mix of everything.</p></fieldset>
      <fieldset><legend>Problems</legend>${radio('n', P.n, [3, 5, 7, 10].map(n => [n, n]))}</fieldset><fieldset><legend>Clock</legend>${radio('s', P.secs, [[25, '25 seconds'], [45, '45 seconds'], [0, 'No clock']])}</fieldset>
      <button class="go">Start climbing</button></form>
      <section><h2>Projects</h2>${miss.length + jug.length ? `<p>${miss.length ? `${plural(miss.length, 'prompt')} threw you off.` : 'Nothing has thrown you off.'} ${jug.length ? `${plural(jug.length, 'prompt')} only ever gave you a jug.` : ''} Go back for up to seven at a time, with no clock.</p><div class="links">${miss.length ? link('Retry the falls', 'proj:0') : ''}${jug.length ? link('Find something rarer', 'proj:1') : ''}</div>` : '<p>Prompts you miss, or only find a jug for, turn up here so you can come back and beat them.</p>'}</section>
      <section><p>Rather have a full route? Every past Daily is in the Archive.</p>${link('Open the Archive', 'go:archive')}</section></div>`;
  },
  archive(a) {
    const d0 = today(), n = Math.max(0, routeNo(d0) - 1), show = a || 30; let rows = '';
    for (let i = 1; i <= Math.min(n, show); i++) { const d = addDays(d0, -i), r = S.days[d], D = daily(d); rows += `<li>${btn(`<b>Route ${D.n}</b><span>${niceDay(d)}</span>${r ? `<span class="ticked" aria-hidden="true"></span><i>${recGrade(r)}</i>` : '<i class="do">Climb</i>'}`, (r ? 'day:' : 'arch:') + d, 'arow')}</li>`; }
    app.innerHTML = `${bar('Archive')}<div class="sheet"><p>Climb any past route. It earns a little chalk and goes in your Logbook, but only today’s route counts for your streak.</p>${n ? `<ul class="arch">${rows}</ul>${n > show ? link('Show older routes', 'older:' + (show + 60)) : ''}` : '<p><b>No past routes yet.</b> Today’s is the first. It will be here tomorrow.</p>'}</div>`;
  },
  log() {
    const D = dayRecs(), st = streak(), c = S.c, best = D.reduce((a, r) => (!a || r.score / r.max > a.score / a.max ? r : a), null), lv = LEVELS.findIndex(l => l[1] === level(S.chalk)), nx = LEVELS[lv + 1], mx = Math.max(1, ...c.tiers.slice(1)), W = week();
    const tp = B.topics.filter(([k]) => S.tp[k] && S.tp[k][0] > 4).map(([k, n]) => [S.tp[k][1] / S.tp[k][0], esc(n)]).sort((a, b) => b[0] - a[0]), won = TROPHIES.filter(t => S.tr[t[0]]), rest = TROPHIES.filter(t => !S.tr[t[0]]), trophy = t => `<li><b>${t[1]}</b><small>${t[2]}${S.tr[t[0]] ? `. Won ${niceDay(S.tr[t[0]], { day: 'numeric', month: 'short' })}` : ''}</small></li>`;
    app.innerHTML = `${bar('Logbook')}<div class="sheet"><p>${D.length ? `You’ve climbed <b>${plural(D.length, 'Daily route')}</b>, the hardest at <b>${recGrade(best)}</b>. ${st.now ? `You’re on a <b>${st.now}-day streak</b>${st.best > st.now ? `, and your longest is ${st.best}` : ''}.` : `Your longest streak is ${plural(st.best, 'day')}.`}` : 'Nothing here yet. Climb today’s route and it will be the first line in your Logbook.'} ${S.chalk.toLocaleString('en-GB')} chalk makes you a <b>${level(S.chalk).toLowerCase()}</b>${nx ? `, and ${(nx[0] - S.chalk).toLocaleString('en-GB')} more will make you a ${nx[1].toLowerCase()}` : ', and there’s nowhere left to climb'}.</p>
      <p class="hint">${st.rest ? `You used your rest day on ${niceDay(st.rest)}. You get one in any seven days.` : 'One missed day in any seven is a rest day. It won’t break your streak.'}</p>
      ${D.length > 2 ? topo(D.slice(-14)) : D.length ? '' : listBox() + btn('Climb today’s route', 'daily', 'go')}
      ${W ? `<p>Last week you climbed ${W.n} of 7 routes for ${W.pts.toLocaleString('en-GB')} points, the hardest at ${W.best}.${W.top ? ` Your best hold was <b>${esc(krab(W.top.n))}</b>.` : ''}</p>${link('Save last week as a picture', 'weekpic')}` : ''}
      ${!c.moves ? '' : `<section><h2>Holds you’ve caught</h2><ul class="strips caught">${[1, 2, 3, 4, 5].map(t => `<li style="--w:${Math.round(100 * c.tiers[t] / mx)}%">${tape(`${TIERS[t].n} <b>${c.tiers[t]}</b>`, t)}</li>`).join('')}</ul><p class="hint">You’ve caught ${Math.round(100 * (c.moves - c.tiers[0]) / c.moves)}% of the ${plural(c.moves, 'move')} you’ve tried${c.un ? `, not counting ${c.un} we couldn’t check` : ''}${c.ai ? `, ${c.ai} of them with an answer that wasn’t on our list` : ''}.${tp.length > 1 ? ` Your best topic is ${tp[0][1]}, and your weakest is ${tp[tp.length - 1][1]}.` : ''}</p></section>`}
      <section><h2>Trophies</h2>${won.length ? `<ul class="wins">${won.map(trophy).join('')}</ul>` : '<p>None yet. The first is for finishing a Daily.</p>'}${rest.length ? `<details><summary>${won.length ? `${rest.length} still to win` : 'See them all'}</summary><ul class="wins">${rest.map(trophy).join('')}</ul></details>` : ''}</section>
      ${all().length ? `<section><h2>Recent climbs</h2><ul class="arch">${all().sort((a, b) => b.at - a.at).slice(0, 8).map(r => `<li>${btn(`<b>${r.day ? 'Route ' + r.n : r.m === 'project' ? 'Projects' : 'Boulders'}</b><span class="dots">${dots(r.res)}</span><i>${recGrade(r)}</i>`, 'rec:' + r.at, 'arow')}</li>`).join('')}</ul></section>` : ''}</div>`;
  },
  locker() {
    trying = { ...S.look }; cameIn = { ...S.look }; const tab = (k, t) => btn(t, 'rack:' + k, rack === k ? 'on' : '', `aria-pressed="${rack === k}"`);
    app.innerHTML = `<div class="fit">${bar('Locker')}${flat() ? '' : `<div class="mirror" id="mirror"><div class="gap" id="gap"></div>${btn(TURN, 'turn', 'ico', 'aria-label="Turn round"')}</div>`}<div class="sheet rack"><div class="tabs" role="group" aria-label="What to change">${Object.entries(RACK).map(([k, r]) => tab(k, r.name)).join('')}</div><div id="shelf"></div><p class="fitnote" id="fitnote"></p><div class="links">${link('Random outfit', 'surprise')}${link('Undo changes', 'undo')}</div></div></div>`;
    shelf(); showFit();
  },
  board(d) {
    if (!API) return go('home', null, true); d = d || today(); const t = today();
    app.innerHTML = `${bar('Leaderboard')}<div class="sheet"><div class="tabs">${[[t, 'Today'], [addDays(t, -1), 'Yesterday']].filter(x => routeNo(x[0]) > 0).map(([k, n]) => btn(n, 'board:' + k, k === d ? 'on' : '', `aria-pressed="${k === d}"`)).join('')}</div><h2>Route ${routeNo(d)}</h2><div id="bd"><p>Loading…</p></div>${d === t ? boardJoin(d) : ''}<section><p class="hint">A finished Daily goes on the board under a random name, unless you untick the box beside “Climb today’s route”. Names are checked and scores are worked out again by our server. Others on the board can compare answers with you, but see nothing else about you. Names and scores may appear in our videos: you can turn that off in Settings.</p></section></div>`;
    loadBoard(d);
  },
  guide() {
    app.innerHTML = `${bar('How to play')}<div class="sheet"><p>Each day brings a new route: seven climbing prompts, 25 seconds each. Any right answer gets you a hold. The one everyone says is a big easy jug. The one hardly anyone thinks of is a one-finger mono, and it’s worth ten times as much.</p>${tierList()}<p>Wrong answers cost nothing but time, so keep trying until the clock runs out. Your first right answer locks in, and whatever’s in the box at zero is checked. Miss a move and you score nothing for it.</p>
      <section><h2>Grades</h2><p>Your score, as a share of the most you could have scored, becomes a climbing grade. Routes run from 3 to 9c, like real sport climbs. Bouldering sessions run from VB to V17.</p><p class="hint">Hold sizes are our own estimate of how rare an answer is. They aren’t live player data.</p></section>
      <section><h2>Answers that aren’t on our list</h2><p>${plural(Math.floor((B.size || 1e4) / 100) * 100, 'answer')} are built in, and spelling slips are fine. If yours isn’t there, an AI checker tests it while the clock is stopped, up to five times on each move. A right answer that’s new to us counts as a sloper.${API ? '' : ' The checker isn’t switched on yet.'}</p><p>If your answer is on our list under another name, we ask “Did you mean…?” before it counts. Press Enter again for yes, or say no and try something else. The clock keeps running.</p><p>Only the prompt and what you typed are sent. Don’t type anything personal. <a href="privacy.html">Privacy</a></p></section>
      <section><h2>Streaks and rest days</h2><p>Climb the Daily every day to build a streak. Climbers need rest, so one missed day in any seven won’t break it. A new route goes up at midnight, London time. If you’ve started the old one, you have an hour to finish it.</p></section>
      <section><h2>Get in touch</h2><p>Found a bug, think we’re missing an answer, or just have something to say? Email ${mail}.</p></section>${btn('Back to the wall', 'go:home', 'go')}</div>`;
  },
  settings() {
    const tog = (k, t, h) => `<label class="tick"><input type="checkbox" data-set="${k}" ${S.set[k] ? 'checked' : ''} ${k === 'vid' && S.set.mute ? 'disabled' : ''}><span><b>${t}</b><small>${h}</small></span></label>`;
    app.innerHTML = `${bar('Settings')}<div class="sheet"><section>${tog('snd', 'Sound', 'Clacks, falls and a tune at the top')}${tog('rm', 'Less movement', 'Turns off every animation')}${tog('still', 'Still pictures', 'Draws the gym one picture at a time. A slow phone may do this by itself for a while')}${tog('flat', 'Simple pictures', 'Swaps the 3D gym for plain drawings of the holds')}${API ? tog('mute', 'Don’t count this device', 'Leaves your climbs out of the player totals, and you out of our videos') : ''}</section>
      ${API ? `<section><h2>Leaderboard</h2>${listBox()}${tog('vid', 'Show me in videos', 'Your leaderboard name, score, grade and place may appear in our TikTok videos, never with your answers. Turning this off takes you out of new videos. Turning it back on only counts for later climbs.')}${named() ? `<p class="hint">Unticking “List my score” stops new scores going up. Leaving also takes down your name and every score you’ve listed, and takes you out of new videos.</p><div class="links">${link('Leave the leaderboard', 'unjoin')}</div>` : ''}</section>` : ''}
      <section><h2>Your progress</h2><p>Everything is saved in this browser only. Save a copy if you’re changing phone or clearing your browser.</p><div class="links">${link('Save a copy', 'backup')}<label class="link">Load a copy<input type="file" id="restore" accept="application/json,.json" class="sr"></label></div></section>
      <section><h2>Keep it handy</h2><p>${installEvt ? 'Put Crimpossible on your home screen.' : 'Use your browser’s “Add to Home Screen” to keep Crimpossible as an app.'}</p><p id="off" role="status"></p>${installEvt ? link('Install', 'install') : ''}</section>
      <section><h2>Get in touch</h2><p>Found a bug, think we’re missing an answer, or just have something to say? Email ${mail}.</p></section>
      <section><h2>Start again</h2><p>Deletes your Logbook, streak, chalk and kit from this browser. There’s no undo.</p>${link('Delete everything', 'wipe')}<p class="hint">Version ${VERSION}. <a href="privacy.html">Privacy</a></p></section></div>`;
    offline().then(y => { const e = $('#off'); if (e && y != null) e.textContent = y ? 'Saved on this device, so it plays without a signal.' : 'Not saved for playing without a signal yet. Leave the game open for a minute on a good connection.'; });
  },
};
// The files needed to play are saved all together or not at all (sw.js), so finding the answers means the rest are there.
const offline = async () => { try { return !!await caches.match(new URL('bank.js', location.href).href, { cacheName: 'crimpossible-' + VERSION }); } catch (e) { return null; } };

// ---------------- pieces of screens ----------------
const mail = '<a href="mailto:crimpossible.game@gmail.com">crimpossible.game@gmail.com</a>';
const tierList = () => `<ul class="strips sizes">${[1, 2, 3, 4, 5].map(t => `<li>${tape(`${TIERS[t].n} <b>${TIERS[t].p}</b>`, t)}<small>${TIERS[t].d}</small></li>`).join('')}</ul>`;
const othersHtml = (p, mine) => `<dl class="oth">${[5, 4, 3, 2, 1].map(t => { const l = p.a.filter(a => a[1] === t && a[0] !== mine).map(a => a[0]); if (!l.length) return ''; const k = (p.id * 7 + routeNo(today())) % l.length; return `<div><dt>${TIERS[t].n}</dt><dd>${[...l.slice(k), ...l.slice(0, k)].slice(0, 3).map(a => tape(esc(a), t)).join(' ')}</dd></div>`; }).join('')}</dl>`;
const fullList = p => [5, 4, 3, 2, 1].map(t => { const l = p.a.filter(a => a[1] === t); return l.length ? `<p><b>${TIERS[t].n}${t === 2 ? 'es' : 's'}:</b> ${l.map(a => esc(a[0])).join(', ')}.</p>` : ''; }).join('');
// one move of a finished route: a strip of tape that opens for its prompt, and for the rest of the list once the answers are here
const moveStrip = x => { const p = ready() && promptOf(B, x.id); return `<li><details><summary>${tape(`<span>${x.t ? esc(krab(x.n)) : x.g ? `“${esc(x.g)}” ${x.u ? 'couldn’t be checked' : 'didn’t hold'}` : 'No answer'}</span> <b>${x.p}</b>`, x.t)}<span class="sr"> points</span></summary><p><b>${esc(x.q)}</b></p><p>${tierLine(x)}.</p>${p ? `<div class="rest">${fullList(p)}</div>` : ''}</details></li>`; };
// The last routes as one line going up a wall, like the line of a climb drawn on a photo in a guidebook. Only the first, hardest and latest are labelled.
function topo(l) {
  const W = 360, H = 210, r = rnd(41), at = l.map((x, i) => [30 + i * 300 / (l.length - 1), H - 34 - (H - 84) * Math.min(1, x.score / x.max / .9)]), top = l.reduce((b, x, i) => (x.score / x.max > l[b].score / l[b].max ? i : b), 0);
  const line = at.slice(1).reduce((d, [x, y], i) => { const [a, b] = at[i], w = () => (r() - .5) * 9; return d + `C${f1(a + (x - a) * .35 + w())},${f1(b + (y - b) * .2 + w())} ${f1(a + (x - a) * .7 + w())},${f1(b + (y - b) * .85 + w())} ${f1(x)},${f1(y)}`; }, 'M' + at[0].map(f1));
  return `<div class="topo"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Your last ${plural(l.length, 'route')}. ${l.map(x => `Route ${x.n}: ${recGrade(x)}, ${plural(x.score, 'point')}`).join('. ')}.">${wash('td', '#2c4a7c', .5)}<path d="M0,${H - 18}H${W}V${H}H0Z" fill="#2c4a7c"/><path d="M0,${H - 18}H${W}" stroke="#1b1440" stroke-width="3"/><path d="${line}L${f1(at[at.length - 1][0])},${H - 19}L30,${H - 19}Z" fill="url(#td)" opacity=".55"/><path d="${line}" fill="none" stroke="#1b1440" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>` +
    at.map(([x, y], i) => `<g><title>Route ${l[i].n}, ${niceDay(l[i].d)}: ${recGrade(l[i])}</title><circle cx="${f1(x)}" cy="${f1(y)}" r="11" fill="transparent"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${i === top ? 7 : 4.5}" fill="#fff" stroke="#1b1440" stroke-width="3"/>${[0, top, l.length - 1].includes(i) && (i === top || Math.abs(i - top) > 1) ? `<text x="${f1(x)}" y="${f1(y - 15)}">${recGrade(l[i])}</text>` : ''}</g>`).join('') + `</svg></div><p class="hint">Your last ${plural(l.length, 'route')}. The higher the line, the harder the grade.</p>`;
}
// moves of a finished climb worth another go. 0: the ones that beat you (not ones we couldn't check). 1: the ones that only gave a jug.
const again = (r, t) => r.res.filter(x => x.t === t && !x.u && promptOf(B, x.id)).map(x => x.id);
const targetRows = () => { const d = today(), done = hitOn(d); return `<ul class="targets">${targets(d).map(t => `<li class="${done.includes(t[0]) ? 'done' : ''}"><span class="${done.includes(t[0]) ? 'ticked' : ''}" aria-hidden="true"></span><span>${t[1]}<span class="sr">${done.includes(t[0]) ? ', done' : ', not done'}</span></span></li>`).join('')}</ul><p class="hint">Any climb counts today. Each one earns 50 chalk.</p>`; }, targetList = () => (daily() ? `<section><h2>Today’s targets</h2>${targetRows()}</section>` : '');
const projIds = lim => Object.entries(S.best).filter(([id, b]) => b[1] <= lim && (b[1] || b[3] !== 0) && promptOf(B, +id)).sort((a, b) => a[1][1] - b[1][1] || (a[1][2] < b[1][2] ? -1 : 1)).map(x => +x[0]);
const rewards = g => `<p>You earned <b>${g.chalk} chalk</b>${g.tg.length ? `: ${g.base} for the climb and ${g.tg.length * 50} for hitting ${plural(g.tg.length, 'target')}` : ''}${g.lvl ? `, which makes you a <b>${g.lvl.toLowerCase()}</b>` : ''}.${g.tr.length ? ` New ${g.tr.length > 1 ? 'trophies' : 'trophy'}: <b>${g.tr.map(t => t[1]).join(', ')}</b>.` : ''}${g.unl.length ? ` New kit: <b>${g.unl.slice(0, 4).join(', ')}</b>${g.unl.length > 4 ? ` and ${g.unl.length - 4} more` : ''}.` : ''}</p>${g.unl.length ? link('Open your locker', 'go:locker') : ''}`;
// ---- the locker. Body and hair are free, and so is plenty to wear. The rest unlocks with chalk (wardrobe.js says when).
let rack = 'top', trying = null, cameIn = null; // trying: what the climber in the mirror has on, which can include kit that's still locked. cameIn: what they had on when the locker opened
// each tab: its parts, as [what it changes, its name], and which one is showing
const RACK = {
  top: { name: 'Top', parts: [['cut', 'Style'], ['print', 'Pattern'], ['top', 'Main'], ['top2', 'Second'], ['top3', 'Accent']], at: 0 }, legs: { name: 'Legs', parts: [['fit', 'Style'], ['lprint', 'Pattern'], ['legs', 'Main'], ['legs2', 'Second'], ['legs3', 'Accent']], at: 0 },
  hat: { name: 'Hat', parts: [['hat', 'Style'], ['hatc', 'Colour']], at: 0 }, shoes: { name: 'Shoes', parts: [['shoe', 'Style'], ['shoes', 'Main'], ['shoe2', 'Second']], at: 0 }, bag: { name: 'Bag', parts: [['bag', 'Style'], ['bagc', 'Main'], ['bag2', 'Second']], at: 0 },
  body: { name: 'Climber', parts: [['hair', 'Hair'], ['hairc', 'Colour'], ['face', 'Face'], ['skin', 'Skin'], ['build', 'Shape']], at: 0 }, saved: { name: 'Saved', parts: [], at: 0 } };
const HAIRC = ['Ink', 'Brown', 'Copper', 'Blonde', 'Silver', 'Pink', 'Green'], WHAT = { cut: 'top', print: 'top pattern', top: 'top colour', top2: 'second top colour', top3: 'top accent', fit: 'legs', lprint: 'leg pattern', legs: 'leg colour', legs2: 'second leg colour', legs3: 'leg accent', hat: 'headwear', hatc: 'hat colour', shoe: 'shoes', shoes: 'shoe colour', shoe2: 'second shoe colour', bag: 'chalk bag', bagc: 'bag colour', bag2: 'second bag colour', hair: 'hair', hairc: 'hair colour', face: 'face', skin: 'skin', build: 'shape' };
const PICS = ['cut', 'fit', 'hat', 'hair', 'face', 'build', 'shoe', 'bag'], CLOTHES = Object.keys(WHAT).slice(0, 18), dyed = k => /^(top|legs|shoes|shoe2|bag.|hatc)/.test(k), auto = k => /([23]|gc|tc)$/.test(k), comma = n => n.toLocaleString('en-GB');
// a choice: its name, its colour if it has one, and the chalk it takes. A second or accent colour left on Matched shows the one that goes with the main colour
const kit = (k, i = trying[k]) => { const o = LOOK[k][i] || LOOK[k][0], row = Array.isArray(o), mate = auto(k) && !i; return { n: k === 'skin' ? 'Tone ' + (i + 1) : k === 'hairc' ? HAIRC[i] : row ? o[0] : o, col: mate ? WARDROBE.auto(trying, k) : k === 'skin' || k === 'hairc' ? o : row && dyed(k) ? o[1] : '', need: row ? o[2] : 0 }; };
const has = (k, i) => kit(k, i).need <= S.chalk;
// what this much more chalk opened up. A colour opens for tops and legs together, so it's only named once
const NEWS = { cut: '', fit: '', print: ' pattern', lprint: ' pattern for legs', hat: '', shoe: ' shoes', shoes: ' shoes', bag: ' chalk bag', top: ' dye' }, news = Object.keys(NEWS).flatMap(k => (k === 'shoes' ? LOOK[k].slice(0, 5) : LOOK[k]).map(o => [o[2], o[0] + NEWS[k]]));
const unlocked = (from, to) => news.filter(o => o[0] > from && o[0] <= to).map(o => o[1]);
const nextKit = () => news.filter(x => x[0] > S.chalk).sort((a, b) => a[0] - b[0])[0];
// colours sit in families, so neighbours look right together. The rest is in the order it unlocks
const order = k => { const l = LOOK[k].map((_, i) => i), F = WARDROBE.FAMILIES; return dyed(k) ? l.sort((a, b) => F.indexOf(LOOK[k][a][3]) - F.indexOf(LOOK[k][b][3]) || a - b) : PICS.includes(k) || /print/.test(k) ? l.sort((a, b) => kit(k, a).need - kit(k, b).need || a - b) : l; };
const LOCK = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 6V4a2.5 2.5 0 0 1 5 0v2" fill="none"/><path d="M1.5 5.5h9V12h-9z"/></svg>', TICK = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6.5l3 3L10.500 3" fill="none"/></svg>', short = n => (n >= 1000 ? +(n / 1000).toFixed(1) + 'k' : n);
const pics = () => (window.GYM_FILES ? 'data:image/webp;base64,' + GYM_FILES['rack.webp'] : 'gym/files/rack.webp?v=' + VERSION);
// the choices for one part: pictures of clothes, squares of pattern, or colours
function shelf() {
  const r = RACK[rack], el = $('#shelf'); if (!el) return; if (rack === 'saved') return savedFits(el); const [k] = r.parts[r.at], n = k === 'hairc' || k === 'skin' || dyed(k);
  el.innerHTML = `<div class="parts${r.parts.length < 4 ? ' few' : ''}" role="group" aria-label="Which part">${r.parts.map(([p, t], i) => btn((dyed(p) ? `<i data-c="${p}"></i>` : '') + (p === 'hairc' && trying.hair === 6 ? 'Hijab colour' : t), 'part:' + i, i === r.at ? 'on' : '', `aria-pressed="${i === r.at}"`)).join('')}</div><div class="shelf ${n ? 'dyes' : 'tiles'}" data-k="${k}">${order(k).map(i => { const o = kit(k, i), shut = !has(k, i), row = PICS.indexOf(k); return `<button type="button" data-act="pick:${k}:${i}" aria-label="${o.n}${shut ? `, locked until ${comma(o.need)} chalk` : ''}">${n ? `<i style="background:${o.col}">${auto(k) && !i ? 'Auto' : ''}</i>` : `${row < 0 ? '<canvas width="112" height="112"></canvas>' : `<i style="background-image:url(${pics()});background-position:${i % 10 * 100 / 9}% ${(SHEET[k] + Math.floor(i / 10)) * 100 / (SHEET.rows - 1)}%"></i>`}<span>${o.n}</span>`}<em>${shut ? LOCK + short(o.need) : TICK}</em></button>`; }).join('')}</div>`;
  $$('canvas', el).forEach((c, j) => WARDROBE.swatch(c, trying, k === 'print' ? 'top' : 'legs', order(k)[j]));
}
const SHEET = { cut: 0, fit: 2, hat: 4, hair: 6, face: 7, build: 8, shoe: 9, bag: 10, rows: 11 }; // which row of rack.webp each part starts on, ten to a row. tools/rack.cjs makes it
// up to five whole outfits, kept with the save
function savedFits(el) {
  const l = S.fits, free = l.length < FITS; el.innerHTML = `<div class="shelf fits">${l.map((f, i) => `<div><button type="button" data-act="fit:${i}" aria-label="Wear outfit ${i + 1}: ${kit('cut', f.cut).n}, ${kit('fit', f.fit).n}"><canvas width="168" height="240"></canvas></button>${link('Remove', 'unfit:' + i)}</div>`).join('')}${free ? btn('<b>+</b><span>Save this outfit</span>', 'savefit', 'add') : ''}</div>`;
  $$('canvas', el).forEach((c, i) => { const f = l[i], g = c.getContext('2d'), T = WARDROBE.pal(f, 'top'), L = WARDROBE.pal(f, 'legs'); [T.A, T.B, T.C, L.A, L.B, L.C].forEach((h, j) => { g.fillStyle = h; g.fillRect(0, [0, 80, 100, 120, 200, 220][j], 168, [80, 20, 20, 80, 20, 20][j]); }); });
  if (gym) requestAnimationFrame(() => setTimeout(() => { try { $$('.fits canvas').forEach((c, i) => { if (S.fits[i]) { gym.wear(S.fits[i]); gym.snap(c.getContext('2d'), 168, 240, 'dress', { x: 0, y: 4, w: 168, h: 232 }); } }); worn = ''; dressGym(); } catch (e) { lostGym(); } }));
}
function showFit(k) {
  const el = $('#fitnote'); if (!el) return;
  for (const b of $$('.shelf [data-act^="pick:"]')) { const [, p, i] = b.dataset.act.split(':'), on = trying[p] === +i; b.classList.toggle('on', on); b.classList.toggle('shut', !has(p, +i)); b.setAttribute('aria-pressed', on); }
  if (!k) { const s = $('.shelf'), on = $('.shelf > .on'); if (on) { const a = s.getBoundingClientRect(), b = on.getBoundingClientRect(); s.scrollLeft += b.left + b.width / 2 - a.left - a.width / 2; s.scrollTop += b.top + b.height / 2 - a.top - a.height / 2; } } // a shelf opens at what's being worn
  for (const i of $$('.parts i')) i.style.background = kit(i.dataset.c).col; const dk = $('.dyes') && $('.dyes').dataset.k; if (dk && auto(dk)) $('.dyes [data-act$=":0"] i').style.background = kit(dk, 0).col;
  const shut = Object.keys(WHAT).filter(p => !has(p)), p = shut.includes(k) ? k : shut[0], o = p && kit(p), nx = nextKit();
  el.innerHTML = p ? `Just trying on. <b>${o.n}</b> (${WHAT[p]}) unlocks at ${comma(o.need)} chalk. You have ${comma(S.chalk)}.` : `<b>${comma(S.chalk)} chalk.</b> ${nx ? `Next: ${nx[1]} at ${comma(nx[0])}.` : 'Everything is unlocked.'} It’s never spent.${k === 'hatc' && !trying.hat ? ' Pick a hat to see its colour.' : ''}`;
  if (k) { const o = kit(k); say(`${WHAT[k]}: ${o.n}${has(k) ? '' : `. Locked until ${comma(o.need)} chalk`}`); } if (!flat()) dressSoon();
}
const keepFit = () => { for (const k in LOOK) if (has(k)) S.look[k] = trying[k]; save(); };
// a random outfit that somebody might really wear: one loud thing at a time, and mostly the colours that go together
const LOUD = 850, randomFit = () => { const one = l => l[Math.floor(Math.random() * l.length)], any = (k, f = () => 1) => one(LOOK[k].map((_, i) => i).filter(i => has(k, i) && f(LOOK[k][i], i))), o = { ...trying }; for (const k of CLOTHES) o[k] = any(k); const loud = Math.random(); o.print = loud < .5 ? any('print', x => x[0] !== 'Plain') : loud < .7 ? 0 : any('print', x => x[2] < LOUD); o.lprint = loud < .5 ? (Math.random() < .7 ? 0 : any('lprint', x => x[2] < LOUD)) : loud < .8 ? any('lprint') : 0; for (const k of ['top2', 'top3', 'legs2', 'legs3', 'shoe2', 'bagc', 'bag2', 'hatc']) if (Math.random() < .7) o[k] = 0; if (Math.random() < .5) o.hat = 0; return o; };
const dogArt = () => btn(`<svg viewBox="100 20 230 90" aria-hidden="true">${wash('dogp', '#8a4f1f', .5)}<g id="dog" stroke="#1b1440" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M158,62q-20,3 -26,-9q-2,-6 5,-5q8,7 22,2Z" fill="#e8a85c" class="tail"/><path d="M150,68q-5,-29 28,-31q24,-2 40,4q16,8 14,27Z" fill="#e8a85c"/><path d="M152,67q0,-9 5,-15q30,18 72,4q3,5 3,11Z" fill="url(#dogp)" stroke="none"/><path d="M160,68q2,-15 18,-15q15,1 16,15Z" fill="#e8a85c"/><path d="M206,68q0,-7 8,-7h22q7,0 7,7Z" fill="#fff3e0"/><path d="M222,55q-3,-25 20,-26q20,0 24,15q12,1 12,11q-1,11 -14,11h-26q-14,0 -16,-11Z" fill="#e8a85c"/><path d="M262,45q16,-1 16,10q-1,11 -14,11h-12q-3,-17 10,-21Z" fill="#fff3e0"/><path d="M230,32q-13,3 -11,24q9,5 15,-6q4,-10 2,-17Z" fill="#b8743a"/><path d="M244,48q4,4 9,0M262,59q5,2 9,-1" fill="none"/><ellipse cx="274" cy="49" rx="4.4" ry="3.6" fill="#1b1440"/></g><path d="M284,38h9l-9,10h9M298,24h12l-12,13h12" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>`, 'egg:dog', 'dog', 'aria-label="A dog asleep on the crash mat"');

// ---- week summary: the last full Monday to Sunday ----
function week() {
  const t = today(), dow = (new Date(t + 'T12:00:00Z').getUTCDay() + 6) % 7, from = addDays(t, -dow - 7), D = dayRecs().filter(r => r.d >= from && r.d < addDays(from, 7)); if (D.length < 2) return null;
  const mv = D.flatMap(r => r.res), top = mv.filter(x => x.t).sort((a, b) => b.t - a.t || a.s - b.s)[0], b = D.reduce((a, r) => (r.score / r.max > a.score / a.max ? r : a));
  return { label: `${niceDay(from)} to ${niceDay(addDays(from, 6))}`, n: D.length, pts: D.reduce((a, r) => a + r.score, 0), best: recGrade(b), hard: b, tiers: [0, 1, 2, 3, 4, 5].map(k => mv.filter(x => x.t === k).length), top };
}

// ---- leaderboard ----
// S.auto: 1 list my Dailies, 0 don't, null never touched, which means yes unless this device isn't counted. A finished route's lb: 0 not listed, 1 should be but the server hasn't said so yet, 2 listed. (No lb: it was finished before the box existed.)
const wants = () => !!API && (S.auto == null ? !S.set.mute : !!S.auto), named = () => !!(S.lb && S.lb.on);
const listBox = () => (API ? `<div id="lbx"><label class="tick"><input type="checkbox" data-lb autocomplete="off" ${wants() ? 'checked' : ''}><span><b>List my score ${named() ? `as ${esc(S.lb.name)}` : 'under a random name'}</b><small>${S.set.vid ? 'Your name and score may appear in our videos. Change your name or untick to climb privately.' : 'You’re not in our videos. Untick to climb privately.'} Others listed can compare answers with you.</small></span></label>${link(named() ? 'Change name' : 'Pick a name', 'rename')}</div>` : '');
// Once, for somebody who played before videos and is still listing their scores. It sits above the box, in the way of nothing, until they start a Daily or press Got it.
const videoNote = () => (API && (S.first || Object.keys(S.days).length) && !S.seen.vid && wants() && S.set.vid ? `<div id="vn"><p><b>New: we’re making TikTok videos about recent routes.</b> From your next climb, your leaderboard name, score, grade and place may be in one. They never show who gave which answer.</p><div class="links">${link('Keep me out of videos', 'novids')}${link('Got it', 'gotit')}</div></div>` : '');
// The server hears first, so the switch never says something that isn't so.
async function film(on) {
  if (S.lb) { const v = await call('/videos', { key: S.lb.key, on }); if (!S.lb) return false; if (!v || !v.ok) { toast('Couldn’t reach the leaderboard, so nothing has changed. Try again in a minute.'); return false; } }
  S.set.vid = on; if (!on) for (const r of [...Object.values(S.days), S.open.daily]) if (r) delete r.vid; save(); return true;
}
let listing = false, listErr = '';
const boardJoin = d => {
  const r = S.days[d], done = r && !r.late, card = h => `<section id="bj" tabindex="-1">${h}</section>`;
  if (done && r.lb === 1 && d >= addDays(today(), -1)) return card(listing ? '<p>Adding your score to the leaderboard…</p>' : `<h2>Not on the board yet</h2><p>${esc(listErr || 'We couldn’t reach the leaderboard.')} Your score is safe on this device. You can add it until the end of ${d === today() ? 'tomorrow' : 'today'}.</p>${link('Try again', 'list:' + d)}`);
  if (done && r.lb === 1) return card(`<h2>Not confirmed</h2><p>We never heard back about putting this score on the leaderboard, so it may not be there. Scores can only go up until the end of the next day. It’s safe on this device.</p>`);
  if (done && (r.lb === 2 || (r.lb == null && named()))) return card(`<h2>Leaderboard</h2><div id="mb"><p>You’re on it as <b>${esc(S.lb ? S.lb.name : '')}</b>.</p></div><div class="links">${cur.s === 'board' ? '' : link('See the leaderboard', 'go:board')}${link('Change name', 'rename')}${link('Leave the leaderboard', 'unjoin')}</div>`);
  if (d !== today()) return ''; const once = (wants() ? '' : ' This lists today’s score only.') + (r && r.vid && S.set.vid ? ' Your name and score may appear in our videos.' : '');
  if (done && named()) return card(`<h2>Put it on the board</h2><p>This score isn’t listed.${once}</p>${link(`Add it as ${esc(S.lb.name)}`, 'list:' + d)}`);
  return card(`<h2>${done ? 'Put it on the board' : 'Get on the board'}</h2>${done ? `<p>Pick a name, or leave it blank and we’ll give you one. Please don’t use your real name.${once}</p><form id="jf" class="inline" data-d="${d}"><label class="sr" for="nm">Leaderboard name</label><input id="nm" maxlength="18" autocomplete="off" placeholder="Like Crimpy Gecko"><button class="small">Join</button></form><p id="jm" role="status"></p>` : S.open.daily && S.open.daily.day === d ? `<p>Finish today’s route first.</p>${link('Carry on', 'daily')}` : `<p>Finish today’s route and your score goes up.</p>${listBox()}${btn('Climb today’s route', 'daily', 'go')}`}`); };
// Lists a finished Daily, and shows how that went wherever its card is on screen.
async function list(d) {
  if (listing || !S.days[d]) return; const show = () => { const e = $('#bj'), at = cur.s === 'board' ? cur.a || today() : cur.s === 'result' && last ? last.rec.day : ''; if (!e || at !== d) return; const f = e.contains(document.activeElement); e.outerHTML = boardJoin(d); if (f) ($('#bj button') || $('#bj')).focus({ preventScroll: true }); loadBoard(d); };
  S.days[d].lb = 1; save(); listing = true; show(); let v; /* wait: the server is still writing down a verdict from this climb */ for (let i = 0; i < 4; i++) { v = await join(d); if (!v || !v.wait) break; await new Promise(f => setTimeout(f, 1500)); } listing = false; listErr = (v && v.e) || ''; show(); if (cur.s !== 'play') say(v && v.name ? `You’re on the leaderboard as ${v.name}.` : 'Your score isn’t on the leaderboard yet.');
}
async function join(d, name) {
  const r = S.days[d]; if (!r || r.late) return null;
  if (!S.lb) { S.lb = { key: uuid(), name: '', on: 0 }; save(); } // saved before it's sent, so an entry can always be changed or deleted from here
  const v = await call('/join', { d, key: S.lb.key, name: name || S.lb.name || '', a: r.res.map(x => (x.t ? [krab(x.n), x.ai ? 1 : 0, x.g] : null)), ...(S.set.vid ? r.vid && { vid: 1 } : { vid: 0 }) }, 15000); // vid: see join() in worker/src.mjs
  if (v && v.name && S.lb && S.days[d]) { S.lb.name = v.name; S.lb.on = 1; S.days[d].lb = 2; if (v.off) S.set.vid = 0; save(); } return v;
}
const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c => (+c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (+c / 4)))).toString(16)));
async function loadBoard(d) {
  const e = $('#bd') || $('#mb'), sent = () => S.days[d] && S.days[d].lb === 1 && !listing; if (!e && !sent()) return; const v = await call('/board', { d, key: (S.lb && S.lb.key) || '' });
  if (v && v.me && sent()) { S.days[d].lb = 2; S.lb.name = v.me.name; S.lb.on = 1; save(); const c = $('#bj'); if (c && e === $('#bd')) c.outerHTML = boardJoin(d); if (!e) { if (c) { c.outerHTML = boardJoin(d); loadBoard(d); } return; } } // it did arrive, and only the reply was lost
  if (!e || !e.isConnected) return;
  if (!v || !v.top) { e.innerHTML = '<p>The leaderboard isn’t answering. Try again in a minute.</p>'; return; }
  if (e.id === 'mb') { if (v.me) e.innerHTML = `<p>You’re <b>${ordinal(v.me.rank)}</b> of ${v.n} as <b>${esc(v.me.name)}</b>.</p>`; return; }
  e.innerHTML = v.top.length ? `<ol class="board">${v.top.map(p => `<li class="${v.me && p.id === v.me.id ? 'me' : ''}"><b>${p.rank}</b><span>${esc(p.name)}</span><em>${p.score}</em>${v.me && p.id === v.me.id ? '' : btn('Compare', `cmp:${d}:${p.id}`, 'link', `aria-label="Compare with ${esc(p.name)}"`)}</li>`).join('')}</ol>${v.me && !v.top.some(p => p.id === v.me.id) ? `<p>You’re <b>${ordinal(v.me.rank)}</b> of ${v.n} with ${v.me.score}.</p>` : `<p class="hint">${plural(v.n, 'climber')} on the board.</p>`}` : '<p>Nobody has put their name up yet. First on the board?</p>';
}
const ordinal = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
async function compare(d, id) {
  const mine = S.days[d]; if (!mine) return dialog('Climb it first', '<p>You can compare answers once you’ve finished this route yourself.</p>');
  const v = await call('/compare', { d, id: +id, key: (S.lb && S.lb.key) || '' });
  if (!v || !v.a) return dialog('Can’t compare yet', `<p>${v && v.e === 'join' ? 'Put your own score on the board first, then you can see everyone’s holds.' : 'The leaderboard isn’t answering. Try again in a minute.'}</p>`);
  dialog(`You and ${esc(v.name)}`, `<table class="vs"><thead><tr><th scope="col">Move</th><th scope="col">You</th><th scope="col">${esc(v.name)}</th></tr></thead><tbody>${mine.res.map((x, i) => `<tr><th scope="row">${i + 1}</th><td>${holdIcon(x.t, 28)} ${x.t ? esc(krab(x.n)) : 'No hold'}</td><td>${holdIcon(v.a[i] ? v.a[i][1] : 0, 28)} ${v.a[i] ? esc(krab(v.a[i][0])) : 'No hold'}</td></tr>`).join('')}</tbody><tfoot><tr><th scope="row">Total</th><td>${mine.score}</td><td>${v.score}</td></tr></tfoot></table>${btn('Report this name', 'badname:' + id, 'link')}<p id="bnm" role="status"></p>`);
}

// ---- dialogs ----
let dlgOk = null, dlgFrom = null;
{ const d = $('#dlg'); if (!d.showModal) { // iOS 15.0 to 15.3 has no pop-ups of its own, so the page behind is switched off by hand
  const behind = off => { app.style.pointerEvents = off ? 'none' : ''; if (off) app.setAttribute('aria-hidden', 'true'); else app.removeAttribute('aria-hidden'); };
  d.setAttribute('aria-modal', 'true'); d.showModal = () => { d.open = true; d.setAttribute('open', ''); behind(true); };
  d.close = () => { d.open = false; d.removeAttribute('open'); behind(false); d.dispatchEvent(new Event('close')); };
  document.addEventListener('focusin', e => { if (d.open && !d.contains(e.target)) $('#dlg-h').focus(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && d.open) { e.stopImmediatePropagation(); d.close(); } });
} }
function dialog(title, html, ok, okText = 'OK', cancel) {
  const d = $('#dlg'); dlgOk = ok || null; if (!d.open) dlgFrom = document.activeElement; d.innerHTML = `<h2 id="dlg-h" tabindex="-1">${title}</h2><div class="dbody">${html}</div><div class="btns">${btn(okText, 'dlg-ok', 'go')}${cancel ? btn(cancel, 'dlg-no', 'go alt') : ''}</div>`;
  if (!d.open) d.showModal(); d.scrollTop = 0; $('#dlg-h').focus();
}
$('#dlg').addEventListener('close', () => { if ($('#dlg').open) return; /* another has opened since */ dlgOk = null; if (dlgFrom && dlgFrom.isConnected) dlgFrom.focus({ preventScroll: true }); });
$('#dlg').addEventListener('click', e => { if (e.target.id === 'dlg') e.target.close(); });
const howDialog = begin => dialog('Before you leave the ground', `<p>You’ll get seven prompts, 25 seconds each. Any right answer is a hold, but <b>the obvious one is only worth 10</b>. Think of something other climbers won’t.</p><p>Say you had to name a fruit. Apple might be a jug for 10, and quince a mono for 100. <b>Your first right answer locks in.</b></p><ul class="strips sizes">${[1, 2, 3, 4, 5].map(t => `<li>${tape(`${TIERS[t].n} <b>${TIERS[t].p}</b>`, t)}</li>`).join('')}</ul><p>The rarer it is, the smaller the hold and the bigger the score. Wrong guesses are free. When the clock runs out, whatever’s in the box is checked.</p>`, begin, 'Start climbing', 'Not yet');

// ---- clock ----
let lastSec = 0;
function tick() {
  const r = run(), e = $('#secs'); if (!r || !r.secs || !e || busy.has(r) || !asking(r)) return; const ms = r.dl - Date.now(), s = Math.max(0, Math.ceil(ms / 1000));
  if (s !== lastSec) { lastSec = s; e.textContent = s + 's'; e.classList.toggle('low', s <= 5); if (s === 10 || s === 5) say(s + ' seconds'); if (s <= 5 && s > 0) sfx.tick(); }
  const g = $('#grip'); if (g) { const f = Math.max(0, Math.min(1, ms / (r.secs * 1000))); g.style.transform = `scaleX(${f})`; g.className = f < .22 ? 'low' : ''; }
  if (ms <= 0) { clearInterval(timer); if (sync()) submit($('#guess') ? $('#guess').value : draftGet(), true); }
}
let tellT = 0;
const tell = (t, c = '', more = '') => { const m = $('#msg'); clearTimeout(tellT); if (m) { m.textContent = ''; m.className = c; tellT = setTimeout(() => { m.textContent = curl(t); m.insertAdjacentHTML('beforeend', more); const v = window.visualViewport, under = m.getBoundingClientRect().bottom + 6 - (v ? v.offsetTop + v.height : innerHeight); if (t && under > 0) scrollBy(0, under); }, 30); } };
// A small phone's keyboard covers half the screen: squeeze the top so the answer box and the message under it still show.
if (window.visualViewport) visualViewport.addEventListener('resize', () => { const h = visualViewport.height * visualViewport.scale, on = h < 400 && innerHeight - h > 120; if (on !== document.body.classList.contains('kb')) { document.body.classList.toggle('kb', on); place(); } });

// On a wide screen the list of other answers can run on under the Next strip. A white band says so, and covers whatever row would have been cut in half.
function moreBelow() {
  const m = $('#more'); if (!m) return; const low = innerHeight - $('#next').offsetHeight, on = wide.matches && $('.others').getBoundingClientRect().bottom > low + 6; m.hidden = !on; if (!on) return;
  const h = low - Math.max(...$$('.others :is(p, h2, .tape, summary)').map(e => e.getBoundingClientRect().bottom + 3).filter(y => y < low - 56)); m.style.height = (h < 170 ? h : 56) + 'px';
}
addEventListener('scroll', moreBelow, { passive: true }); addEventListener('resize', moreBelow);

// On the home wall the climber stops to chalk up now and then.
let idleT = 0; const chalkUp = () => { if (gym && !calm() && !stills()) gym.chalk(); };
function idle() { clearTimeout(idleT); if (flat() || calm()) return; idleT = setTimeout(() => { if (cur.s === 'home' && !document.hidden && scrollY < 300) chalkUp(); idle(); }, 6500); }
document.addEventListener('visibilitychange', () => { if (!sync()) return; if (document.hidden) { clearTimeout(idleT); leave(); } else { if (cur.s === 'play' && run()) back(run()); if (cur.s === 'home') render(); else if (cur.s === 'play' && run() && asking(run())) tick(); wake(); } });

// ---- secrets on the home wall ----
const FACTS = ['Climbing made its Olympic debut at Tokyo 2020, which was held in 2021.', 'Lynn Hill was the first person to free climb the Nose on El Capitan, in 1993.', 'John Gill, a mathematician and gymnast, brought gymnasts’ chalk to climbing in the 1950s.', 'Adam Ondra’s 2017 route Silence was the first ever graded 9c.', 'Beth Rodden made the first ascent of the Yosemite crack Meltdown in 2008.', 'Wolfgang Güllich trained for Action Directe on the first campus board.'];
const EGG = {
  spin: ['A yellow jug', () => { if (gym && !calm() && !stills()) gym.jug(); const h = $('.wall .h'); if (h) { h.classList.remove('spin'); void h.getBoundingClientRect(); h.classList.add('spin'); } return 'Spinner! Somebody tell the setter.'; }], chalk: ['The climber', () => { if (!gym) sfx.chalk(); chalkUp(); return 'Chalk: 1% friction, 99% stalling.'; }],
  nut: ['A shiny T-nut', () => 'You found the cross-threaded T-nut. Every wall has one. Nobody ever fixes it.'], note: ['A clipboard hanging on the wall', () => FACTS[(S.seen.fact = ((S.seen.fact || 0) + 1) % FACTS.length)]], dog: ['', () => { const d = $('.dog'); d.classList.remove('wag'); void d.offsetWidth; d.classList.add('wag'); tone(420, 0, .12, 'square', .06, 200); return 'Good dog. Terrible spotter.'; }],
};
// In 3D these buttons are clear, over the nut and the clipboard that place() hangs on the wall behind them.
const eggButtons = () => [['nut', 'nut'], ['note', 'note'], ...(flat() ? [['bag', 'chalk']] : [])].map(([k, act]) => `<button type="button" class="egg e-${k}" data-act="egg:${act}" aria-label="${k === 'bag' ? 'A chalk bag on a hook' : EGG[k][0]}">${flat() ? EGGART[k] : ''}</button>`).join('');
function egg(k) { toast(EGG[k][1]()); if (!S.eggs.includes(k)) { S.eggs.push(k); const w = checkTrophies(); if (w.length) setTimeout(() => toast(`Trophy: ${w[0][1]}!`), 2200); } save(); }

// ---- sharing ----
const site = () => (/^http/.test(location.protocol) ? location.origin + location.pathname.replace(/index\.html$/, '') : 'https://crimpossible.github.io/');
const shareText = r => `Crimpossible ${r.day ? '#' + r.n : r.m === 'project' ? 'projects' : 'boulders'}: ${recGrade(r)}, ${r.score} points\n${r.res.map(x => TIERS[x.t].e).join('')}\n${site()}${r.day ? `?beat=${r.n}-${r.score}` : ''}`;
async function share(text) {
  S.c.shares++; save(); if (last && last.rec.m === 'daily') ping({ d: last.rec.day, e: 'share' });
  try { if (navigator.share && matchMedia('(pointer:coarse)').matches) return await navigator.share({ text }); } catch (e) { if (e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(text); toast('Copied. Paste it anywhere.'); } catch (e) { dialog('Copy your result', `<textarea readonly rows="4" aria-label="Your result">${esc(text)}</textarea>`); $('#dlg textarea').select(); }
}
const pic = (svg, w, h) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg', `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"`)); });
// lines: [words, colour of the tape, size]
async function picture(lines, res, seed, name) {
  try {
    await document.fonts.load('900 80px Londrina'); const c = document.createElement('canvas'), W = 1080, H = 1350, x = c.getContext('2d'), tiers = res.map(r => r.t); c.width = W; c.height = H;
    if (gym) { gym.wear(S.look); if (gym.finish) await gym.finish(); gym.load(tiers.length, tiers, seed); gym.snap(x, W, H, 'route', { x: 430, y: 50, w: 560, h: 1130 }, [{ x: 0, y: 0, w: 480, h: H }]); worn = ''; showGym(); }
    else { x.fillStyle = '#ccd2d0'; x.fillRect(0, 0, W, H); x.drawImage(await pic(routeSvg({ w: 390, h: 620, tiers, seed, hs: 1.1, top: 90, bottom: 60 }).replace(/viewBox="[^"]*"/, 'viewBox="-274 -91 658 823"'), W, H), 0, 0, W, H); }
    const strip = (t, col, size, X, Y) => { x.font = `900 ${size}px Londrina`; if (!col) { x.fillStyle = '#1b1440'; x.fillText(t, X, Y + size * .8); return size * .92; } const w = x.measureText(t).width + size * .95, h = size * 1.2, k = size / 30, a = TORN[tornEnd(t)], b = TORN[(tornEnd(t) + 1) % 4]; x.beginPath(); a.forEach((d, i) => x[i ? 'lineTo' : 'moveTo'](X + d * k, Y + h * i / 6)); b.forEach((d, i) => x.lineTo(X + w - d * k, Y + h * (6 - i) / 6)); x.closePath(); x.fillStyle = col === 'w' ? '#fff' : col === 'k' ? '#1b1440' : TIERS[col].hex; x.fill(); x.fillStyle = col === 'k' || col === 5 ? '#fff' : '#1b1440'; x.fillText(t, X + size * .47, Y + size * .95); return h; };
    let y = 56; for (const [t, col, size = 60] of lines) y += strip(t, col, size, 48, y) + 12; strip('Find the hold nobody else grabs.', 'k', 62, 48, H - 130);
    const png = await new Promise(r => c.toBlob(r, 'image/png')), file = new File([png], name, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] }) && matchMedia('(pointer:coarse)').matches) try { return await navigator.share({ files: [file] }); } catch (e) { if (e.name === 'AbortError') return; }
    download(png, name); toast('Picture saved.');
  } catch (e) { toast('This browser couldn’t make the picture.'); }
}
const download = (b, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };

// ---------------- what buttons do ----------------
const boulderIds = (topics, n) => { // unseen first, then the longest rested
  const l = B.prompts.filter(p => !topics.length || topics.includes(p.t)).map(p => [S.best[p.id] ? S.best[p.id][2] : '', Math.random(), p.id]).sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] - b[1])), D = daily(), skip = D && !S.days[today()] ? D.ids : []; // never spoil a Daily that hasn't been climbed
  return l.filter(x => !skip.includes(x[2])).slice(0, n).map(x => x[2]);
};
const saveCopy = (o, name) => { download(new Blob([JSON.stringify(o)], { type: 'application/json' }), `${name}-${today()}.json`); toast('Copy saved to your downloads.'); };
const caught = n => [5, 4, 3, 2, 1].filter(n).map(t => [plural(n(t), TIERS[t].n.toLowerCase(), t === 2 ? 'pinches' : 0), t]); // strips of tape for a picture: 2 monos, 1 crimp
// Everything deleted, here or in another tab: no climb, clock or late reply may write it back.
const forget = () => { clearInterval(timer); S = blank(); kept = null; last = null; begin = null; sug = null; busy.clear(); };
let installEvt = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; });
const acts = {
  go: s => go(s), daily: startDaily, resume: () => { const d = $('#dlg'); if (d.open) d.close(); resume('other'); }, others: () => { const h = $('#others'); h.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' }); h.focus({ preventScroll: true }); }, next, yes: () => answered(true), no: () => answered(false), skip: () => { if (!busy.has(run())) land(0, null, ''); },
  day: d => { const o = S.open.daily; if (o && o.fin && o.day === d) return topOut('daily'); last = { rec: { ...S.days[d] }, got: null }; go('result'); }, rec: at => { last = { rec: all().find(r => r.at === +at), got: null }; go('result'); },
  arch: d => { const D = daily(d); start('archive', { day: d, n: D.n, ids: D.ids }); }, more: () => scrollBy({ top: innerHeight * .5, behavior: calm() ? 'auto' : 'smooth' }), older: n => { go('archive', +n, true); },
  targets: () => dialog('Today’s targets', targetRows()),
  proj: k => { const ids = (+k ? projIds(1).filter(id => S.best[id][1] === 1) : projIds(0)).slice(0, N); if (ids.length) start('project', { ids, secs: 0 }); },
  work: k => { const ids = again(last.rec, +k); if (ids.length) start('project', { ids, secs: 0 }); },
  board: d => go('board', d), cmp: (d, id) => compare(d, id), badname: async id => { const m = $('#bnm'); m.textContent = 'Sending…'; const v = await call('/badname', { id: +id }); if (!m.isConnected) return; if (!v || !v.ok) { m.textContent = 'Couldn’t send that. Try again.'; return; } $('#dlg').close(); toast('Thanks. We’ll look at that name.'); },
  share: () => share(shareText(last.rec)), picture: () => { const r = last.rec; picture([['Crimpossible', 'k', 70], [r.day ? `Route ${r.n}` : r.m === 'project' ? 'Projects' : 'Bouldering', 'w'], [recGrade(r), '', 270], [plural(r.score, 'point'), 'w'], ...caught(t => r.res.filter(x => x.t === t).length)], r.res, r.n || 3, `crimpossible-${r.n || (r.m === 'project' ? 'projects' : 'boulders')}.png`); },
  weekpic: () => { const W = week(); picture([['Crimpossible', 'k', 70], ['My week on the wall', 'w', 48], [W.best, '', 270], [`${W.pts.toLocaleString('en-GB')} points`, 'w'], [`${W.n} of 7 routes`, 'w'], ...caught(t => W.tiers[t]), [`Here: ${niceDay(W.hard.d)}`, 'w', 44]], W.hard.res, W.hard.n || 3, 'crimpossible-week.png'); },
  rack: k => { if ((k === 'bag') !== (rack === 'bag') && gym && Math.cos(gym.turn(0)) > 0 === (k === 'bag')) acts.turn(); rack = k; /* a chalk bag hangs behind, so its tab turns them round */ for (const b of $$('.rack > .tabs button')) { const on = b.dataset.act === 'rack:' + k; b.className = on ? 'on' : ''; b.setAttribute('aria-pressed', on); } shelf(); showFit(); }, part: i => { RACK[rack].at = +i; shelf(); showFit(); $(`[data-act="part:${i}"]`).focus({ preventScroll: true }); }, turn: () => { if (gym) { gym.turn(Math.PI); if (!moving()) gym.still(); } },
  pick: (k, i) => { trying[k] = +i; keepFit(); showFit(k); },
  surprise: () => { trying = randomFit(); keepFit(); shelf(); showFit(); say(`New outfit: ${kit('cut').n}, ${kit('fit').n}.`); }, undo: () => { trying = { ...cameIn }; keepFit(); shelf(); showFit(); say('Back to what you came in wearing.'); },
  savefit: () => { if (S.fits.length < FITS) S.fits.push({ ...S.look }); save(); shelf(); say('Outfit saved.'); const b = $(`[data-act="fit:${S.fits.length - 1}"]`); if (b) b.focus({ preventScroll: true }); }, fit: i => { trying = whole(S.fits[i]); keepFit(); showFit(); say(`Wearing outfit ${+i + 1}.`); }, unfit: i => { S.fits.splice(+i, 1); save(); shelf(); say('Outfit removed.'); const b = $('.fits button'); if (b) b.focus({ preventScroll: true }); },
  report: () => { const r = run(), p = prompt(r), l = [...new Set([...r.rej.map(x => x[0]), r.res[r.i].t ? '' : r.res[r.i].g].filter(Boolean))]; dialog('Which one should have counted?', `<p>${esc(p.q)}</p><div class="opts one">${l.map((a, i) => `<label><input type="radio" name="rep" value="${i}" ${i ? '' : 'checked'}>${esc(a)}</label>`).join('')}</div><p id="repm" role="status"></p>`, async () => { const m = $('#repm'), a = l[+$('#dlg [name=rep]:checked').value]; const v = await call('/report', { id: p.id, a }); if (!v || !v.ok) { m.textContent = 'Couldn’t send that. Try again.'; return false; } toast('Thanks. We’ll take a look.'); }, 'Send', 'Cancel'); },
  gotit: () => { S.seen.vid = 1; save(); render(); }, novids: async () => { if (await film(0)) { render(); toast('You won’t be in our videos. You can change this in Settings.'); } },
  rename: () => dialog(named() ? 'Change your name' : 'Pick a name', '<p>Up to 18 letters or numbers. Leave it blank for a random one. Please don’t use your real name.</p><label class="sr" for="nn">New name</label><input id="nn" maxlength="18" autocomplete="off"><p id="nnm" role="status"></p>', async () => { if (!S.lb) { S.lb = { key: uuid(), name: '', on: 0 }; save(); } const v = await call('/rename', { key: S.lb.key, name: $('#nn').value.trim() }); if (v && v.name && S.lb) { S.lb.name = v.name; S.lb.on = 1; save(); render(); toast(`You’re now ${v.name}.`); } else { $('#nnm').textContent = v && v.e ? v.e : 'The leaderboard isn’t answering.'; return false; } }, 'Save', 'Cancel'),
  list: d => list(d),
  unjoin: () => dialog('Leave the leaderboard?', '<p>Your name and every score you’ve listed come off the board now, and new ones stay off it. You won’t be in any new videos. To join in again, tick “List my score” on the home screen.</p>', async () => { const v = await call('/leave', { key: S.lb.key }); if (!v || !v.ok) { toast('Couldn’t reach the leaderboard. Try again later.'); return; } S.lb = null; S.auto = 0; for (const k in S.days) if (S.days[k].lb) S.days[k].lb = 0; save(); render(); }, 'Leave', 'Stay'),
  backup: () => dialog('Keep this file private', `<p>It holds everything you’ve typed${S.lb ? ', and the key to your name on the leaderboard' : ''}. Use it to move to another phone or browser. To show off a climb, share its picture.</p><p>Reporting a problem? ${link('Save a copy without those', 'support')}</p>`, () => saveCopy(S, 'crimpossible'), 'Save a copy', 'Cancel'),
  support: () => { $('#dlg').close(); saveCopy(JSON.parse(JSON.stringify({ ...S, lb: null, open: {} }, (k, v) => (k === 'g' ? '' : v && typeof v === 'object' && v.res ? { ...v, res: v.res.map(x => ({ ...x, ...(x.ai && { n: 'An answer the AI let in' }), ...(x.u && { u: 'Not checked' }) })) } : v))), 'crimpossible-support'); },
  install: async () => { if (installEvt) { installEvt.prompt(); await installEvt.userChoice; installEvt = null; render(); } },
  wipe: () => dialog('Delete everything?', `<p>Your ${plural(dayRecs().length, 'route')}, streak, chalk and kit will be gone for good.${S.lb ? ' Your leaderboard name goes too, and you won’t be in any new videos.' : ''}</p>`, async () => { if (S.lb) { const v = await call('/leave', { key: S.lb.key }); if (!v || !v.ok) { toast('Couldn’t reach the leaderboard to remove your name, so nothing was deleted. Try again later.'); return; } } forget(); try { for (const k of ['', '.draft', '.draft.daily', '.draft.other', '.broken']) store.removeItem(KEY + k); } catch (e) {} go('home'); toast('All gone. Fresh start.'); }, 'Delete it all', 'Keep it'),
  egg: k => egg(k), 'dlg-no': () => $('#dlg').close(), 'dlg-ok': async () => { const r = dlgOk ? await dlgOk() : null; if (r === false) return; $('#dlg').close(); const g = $('#guess'); if (g) g.focus({ preventScroll: true }); },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b || !sync()) return; const [k, ...a] = b.dataset.act.split(':'); if (acts.hasOwnProperty(k)) acts[k](...a); });
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target; if (!sync()) return;
  if (f.id === 'f') submit($('#guess').value, false);
  if (f.id === 'pf') { const v = new FormData(f), t = v.getAll('t'), n = +v.get('n'), secs = +v.get('s'); S.seen.pr = { t, n, secs }; const ids = boulderIds(t, n); start('boulder', { ids, secs }); }
  if (f.id === 'jf') { const b = $('button', f); b.disabled = true; join(f.dataset.d, $('#nm').value.trim()).then(v => { b.disabled = false; if (v && v.name) { toast(`You’re on the board as ${v.name}.`); render(); } else $('#jm').textContent = v && v.e ? v.e : 'The leaderboard isn’t answering. Try again in a minute.'; }); }
});
document.addEventListener('input', e => { if (e.target.id !== 'guess') return; draftSet(e.target.value); if (sug) { sug = null; tell(''); } });
document.addEventListener('mousedown', e => { if (e.target.closest('.yn')) e.preventDefault(); }); // the box keeps the cursor, so a phone's keyboard stays up
document.addEventListener('change', async e => {
  const t = e.target; if (!sync()) return; const k = t.dataset.set; if ('lb' in t.dataset) { S.auto = t.checked ? 1 : 0; save(); }
  if (k === 'vid' || (k === 'mute' && t.checked && S.set.vid)) { // these two have to reach the server before they count
    const on = t.checked; if (film.busy) { t.checked = !on; return; } film.busy = true; const done = await film(k === 'vid' && on ? 1 : 0); film.busy = false; if (!done) { t.checked = !on; return; }
  }
  if (k && k !== 'vid') { S.set[k] = t.checked ? 1 : 0; save(); document.body.classList.toggle('rm', calm()); if (k === 'snd') sfx.clack(4); if (k === 'flat') { dropGym(); if (!t.checked) loadGym(); } }
  if (k === 'mute' || k === 'vid') { const v = $('[data-set=vid]'), b = $('#lbx'); if (v) { v.checked = !!S.set.vid; v.disabled = !!S.set.mute; } if (b) b.outerHTML = listBox(); }
  if (t.id === 'restore' && t.files[0]) t.files[0].text().then(x => { let o; try { o = JSON.parse(x); } catch (_) {} if (isSave(o)) for (const k in o.days) if (!/^\d{4}-\d\d-\d\d$/.test(k)) delete o.days[k]; if (!isSave(o)) return dialog('That isn’t a Crimpossible copy', '<p>Choose the file you saved from this page. It’s called crimpossible, then a date.</p>'); if (!isWhole(o)) return dialog('That copy is damaged', '<p>Part of it is missing or broken, so it wasn’t loaded. Nothing here has changed.</p>'); dialog('Load this copy?', `<p>It has ${plural(Object.keys(o.days).length, 'route')} in it. It replaces everything saved in this browser.</p>`, () => loadCopy(JSON.stringify(o).replace(/[<>]/g, '')), 'Load it', 'Cancel'); t.value = ''; });
});
// It only counts as loaded once it has been read back and drawn. If anything goes wrong, the save that was here goes back.
function loadCopy(raw) {
  let was = null; try { was = store.getItem(KEY); store.setItem(KEY, raw); if (store.getItem(KEY) !== raw) throw 0; forget(); S = read(); draftSet('', 'daily'); draftSet('', 'other'); go('home'); toast('Progress loaded.'); if (!S.set.vid) film(0); /* a copy from when videos were off: the server hears too */ }
  catch (e) { try { if (was === null) store.removeItem(KEY); else store.setItem(KEY, was); } catch (_) {} S = was === null ? S : read(); go('settings'); dialog('Couldn’t load that copy', '<p>This browser wouldn’t save it. It may be out of space. What you had before is still here.</p>'); return false; }
}
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.repeat && e.target.id === 'guess') return e.preventDefault(); if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role=button]')) { e.preventDefault(); const [k, a] = e.target.dataset.act.split(':'); if (sync()) acts[k](a); } if (e.key === 'Escape' && !$('#dlg').open && !['home', 'play'].includes(cur.s)) go('home'); });
const gone = () => { forget(); if ($('#dlg').open) $('#dlg').close(); go('home', null, true); toast('Your progress was deleted in another tab.'); };
const heard = () => { if (sync() && cur.s !== 'play') render(); }; // another tab saved
addEventListener('pageshow', e => { if (e.persisted) heard(); }); // a page brought back by the Back button never heard about it
addEventListener('storage', e => { if (e.key === null || e.key === KEY) heard(); });
setInterval(() => { $$('.cd').forEach(e => { e.textContent = countdown(); }); if (cur.s === 'home' && render.day && render.day !== today()) render(); render.day = today(); }, 15000);

{ const e = $('[data-lb]'); if (e && !e.checked && S.auto == null && API) { S.auto = 0; save(); } } // unticked in index.html's own first screen, before the game had loaded
tidy(); try { history.replaceState({ s: 'home', a: null }, ''); } catch (e) {}
render(); document.fonts.ready.then(() => place());
// The answers, then the 3D gym. Together, on a slow phone, they would both arrive last.
setTimeout(() => getAnswers().catch(() => { coming = null; }).then(() => { if (!flat()) loadGym(); }), 0);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
