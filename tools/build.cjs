// Turns bank/*.txt into bank.js (the game), prompts.js (bank.js without the answers, so the first screen doesn't wait for them) and bank.json (the Worker), and keeps schedule.json.
//   node tools/build.cjs                 rebuild the bank; days up to tomorrow (and up to FIXED) stay exactly as they are, later days are redrawn only if prompts were added or removed
//   node tools/build.cjs --start DATE    LAUNCH ONLY: start again with DATE as Daily #1
// Bank format: "# key | Topic name", then per prompt "@id[flags] text", five tier lines "1: Name|other wording; Name", optional "x: ruled out; ruled out".
// A wording or a ruled-out answer that starts with ~ is key words: "~bent arm" is anything that mentions both, like "their arms are always bent". A "no", "not" or "never" has to be there in both or in neither. Exact wordings always win. A ruled-out answer that starts with = is that spelling only: "=slim" leaves "slime" alone. One that starts with ! has to be there: "!up" turns down anything with no word ending in "up".
// Flags: * = good opener (every Daily starts with one), ! = complete list (never sent to the AI), p = people (surname is enough), s = needs a climber's knowledge, like naming routes (one to a Daily at most).
'use strict';
const fs = require('fs'), path = require('path'), E = require('../engine.js');
const ROOT = path.resolve(__dirname, '..'), at = f => path.join(ROOT, f), VERSION = '1.0';
const REST = 28, FIXED = '2027-01-05'; // days before a prompt can come back; the last day that was already settled when the prompts of January 2027 were added
const LATER = { 303: '2027-01-14', 404: '2027-01-14', 406: '2027-01-14' }; // not in a Daily before this day: their answers were shown on Reddit
const topics = [], prompts = [], ids = new Set(), warn = []; let cut = 0;
for (const f of ['holds', 'moves', 'gear', 'gym', 'body', 'world', 'people', 'talk']) {
  let p = null;
  for (const l of fs.readFileSync(at(`bank/${f}.txt`), 'utf8').split('\n').map(s => s.trim()).filter(Boolean)) {
    let m;
    if ((m = /^# (\w+) \| (.+)$/.exec(l))) topics.push([m[1], m[2]]);
    else if ((m = /^@(\d+)([*!ps]*) (.+)$/.exec(l))) {
      const id = +m[1]; if (ids.has(id)) throw Error('two prompts have id ' + id); ids.add(id);
      prompts.push(p = { id, t: f, f: m[2], q: m[3], a: [], x: [] });
    } else if ((m = /^([1-5]): (.+)$/.exec(l))) for (const g of m[2].split(';').map(s => s.trim()).filter(Boolean)) {
      const names = g.split('|').map(s => s.trim()).filter(Boolean), k = E.keyExact(E.words(names[0]));
      if (!k) throw Error(`empty answer "${g}" on ${p.id}`);
      const twin = p.a.find(a => a.some((x, j) => j !== 1 && E.keyExact(E.words(x)) === k));
      if (twin) { warn.push(`${p.id}: "${names[0]}" is already "${twin[0]}"`); twin.push(...names); } else p.a.push([names[0], +m[1], ...names.slice(1)]);
    } else if ((m = /^x: (.+)$/.exec(l))) p.x.push(...m[1].split(';').map(s => s.trim()));
    else throw Error(`can't read this line in ${f}.txt: ${l.slice(0, 80)}`);
  }
}
for (const p of prompts) { // drop repeated wordings, and check every tier has something to find
  p.all = p.a.map(a => [...a]);
  p.a = p.a.map(a => { const seen = new Set([E.keyExact(E.words(a[0]))]); return [a[0], a[1], ...a.slice(2).sort((x, y) => (y[0] === '~') - (x[0] === '~'))].filter((x, j) => { if (j < 2) return true; const e = E.keyExact(E.words(x)), k = (x[0] === '~' ? '~' : '') + e; if (!e || seen.has(k) || seen.has('~' + e)) return false; seen.add(k); return true; }); });
  // Leave out wordings the matcher finds anyway from another wording of the same answer (plurals, word order, filler words), so the download stays small. bank/*.txt keeps them all.
  const own = new Map(), add = (k, i) => own.set(k, (own.get(k) || new Set()).add(i)), keys = x => { const w = E.words(x); return ['e' + E.keyExact(w), 's' + E.keyStem(w), 'b' + E.bag(w)]; };
  p.a.forEach((a, i) => a.forEach((x, j) => { if (j !== 1) keys(x).forEach(k => add(k, i)); }));
  p.a = p.a.map((a, i) => { const kept = new Set(keys(a[0])), mine = k => own.get(k).size === 1; return a.filter((x, j) => { if (j < 2 || x[0] === '~') return true; const [e, s, b] = keys(x); if (mine(e) && mine(s) && (kept.has(s) || (b.length > 1 && mine(b) && kept.has(b)))) return false; [e, s, b].forEach(k => kept.add(k)); return true; }); });
  if (new Set(p.a.map(a => a[1])).size < 4) throw Error(`prompt ${p.id} needs answers on at least four tiers`);
}
// The same goes for wordings the key words (~) already lead to. Then every wording in the text files is looked up, and any that no longer finds its answer goes back in.
const said = new Set(prompts.flatMap(p => p.all.flatMap(a => a.flatMap((x, j) => (j === 1 ? [] : E.words(x))))));
const all = prompts.map(p => { const full = { ...p, ix: null, a: p.all }; return p.all.flatMap((a, i) => a.filter((x, j) => j !== 1 && x[0] !== '~' && E.find(full, E.words(x), null) === i).flatMap(x => { const one = E.keyExact(E.words(x)); return one !== x && said.has(one) ? [[x, i], [one, i]] : [[x, i]]; })); }); // each one as written, and run together ("kneebar")
// Real words that look like a typo of something on a list ("production" for "protection"): the matcher never corrects them.
const real = fs.readFileSync(at('tools/real-words.txt'), 'utf8').trim();
let B = { prompts, w: real }; prompts.forEach(p => { p.less = p.a.map((a, i) => a.filter((x, j) => j < 2 || x[0] === '~' || E.byKey(p, E.words(x), B) !== i)); });
for (let go = 0, bad; bad !== ''; go++) {
  if (go > 9) throw Error(`the matcher can never find these, so leave them out: ${bad}`);
  bad = ''; B = { w: real, prompts: prompts.map(p => ({ ...p, ix: null, a: p.less.map(a => [...a]) })) };
  B.prompts.forEach((q, k) => { for (const [x, i] of all[k]) if (E.find(q, E.words(x), B) !== i || !('hit' in E.judge(B, q, x))) { prompts[k].less[i].push(x); bad += `${q.id} ${x}; `; } });
}
for (const p of prompts) { cut += p.all.flat().length - p.less.flat().length; p.a = p.less; delete p.less; delete p.all; delete p.ix; }
// ---- schedule: explicit lists of days, so editing the bank can never change a day that has been played ----
const rng = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = (h + 0x6d2b79f5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const byId = new Map(prompts.map(p => [p.id, p])), args = process.argv.slice(2), startArg = args.includes('--start') && args[args.indexOf('--start') + 1];
let sch = !startArg && fs.existsSync(at('schedule.json')) ? JSON.parse(fs.readFileSync(at('schedule.json'), 'utf8')) : null;
const pool = prompts.map(p => p.id).sort((a, b) => a - b).join();
if (startArg && !/^\d{4}-\d\d-\d\d$/.test(startArg)) throw Error('--start needs a date like 2027-01-15');
if (!sch) sch = { start: startArg || E.dayKey(Date.now()), pool: '', days: [] };
const DAYS = Math.max(730, E.dayNo(sch.start, E.dayKey(Date.now())) + 400); // always more than a year ahead, so the list never has to start again
if (sch.pool !== pool || sch.days.length < DAYS) {
  const keep = startArg ? 0 : sch.pool === pool ? sch.days.length : Math.max(0, Math.min(sch.days.length, Math.max(E.dayNo(sch.start, E.dayKey(Date.now())) + 1, E.dayNo(sch.start, FIXED)))); // today and tomorrow are fixed
  const days = sch.days.slice(0, keep), last = new Map();
  days.forEach((d, i) => d.forEach(id => last.set(id, i)));
  for (let i = days.length; i < DAYS; i++) {
    const r = rng(`crimp|${sch.start}|${i}`), day = E.addDays(sch.start, i), age = id => (last.has(id) ? i - last.get(id) : 1000 + r()), is = (id, f) => byId.get(id).f.includes(f);
    // An opener first, then one prompt from each of the other topics but one; the topic left out is the one whose prompts have rested least.
    let ids = []; const free = l => l.map(p => p.id).filter(id => age(id) >= REST && !(LATER[id] > day) && !ids.includes(id) && !(is(id, 's') && ids.some(x => is(x, 's'))));
    const pick = list => { const s = list.map(id => [age(id), id]).sort((a, b) => b[0] - a[0]); return s[Math.floor(r() * Math.min(3, s.length))][1]; };
    const op = pick(free(prompts.filter(p => p.f.includes('*')))), rest = prompts.filter(p => !p.f.includes('*')); ids.push(op);
    const need = topics.map(([t]) => { const l = rest.filter(p => p.t === t); return [free(l).length / l.length + r() * 0.3, t]; }).filter(x => x[1] !== byId.get(op).t).sort((a, b) => b[0] - a[0]).map(x => x[1]);
    for (const t of [...need, ...need]) { const l = free(rest.filter(p => p.t === t)); if (ids.length < 7 && l.length) ids.push(pick(l)); }
    if (ids.length < 7) throw Error(`not enough rested prompts for ${day}: add prompts, or make REST smaller`);
    ids = ids.slice(1);
    for (let k = ids.length - 1; k > 0; k--) { const m = Math.floor(r() * (k + 1)); [ids[k], ids[m]] = [ids[m], ids[k]]; }
    ids = [op, ...ids]; ids.forEach(id => last.set(id, i));
    days.push(ids);
  }
  sch = { start: sch.start, pool, days };
  fs.writeFileSync(at('schedule.json'), JSON.stringify(sch).replace(/\],\[/g, '],\n[') + '\n');
}
for (const d of sch.days) for (const id of d) if (!byId.has(id)) throw Error(`the schedule uses prompt ${id}, which is gone: put it back (a played day must keep its prompts)`);
const made = '// Made by tools/build.cjs from bank/*.txt. Don\'t edit by hand.\n', out = { v: VERSION, start: sch.start, topics, days: sch.days, w: real, size: prompts.reduce((n, p) => n + p.a.length, 0), prompts: prompts.map(p => (p.x.length ? p : (({ x, ...r }) => r)(p))) };
// To keep the download small, each prompt's answers are packed into one string: a line for each run of answers on one tier ("1Jug|bucket;Pinch"), and a lone ~ for key words that are just the name.
const pack = p => p.a.map((a, i) => (i && p.a[i - 1][1] === a[1] ? ';' : (i ? '\n' : '') + a[1]) + [a[0], ...a.slice(2).map(x => (x[0] === '~' && E.words(x).join() === E.words(a[0]).join() ? '~' : x))].join('|')).join('');
const unpack = s => s.split('\n').flatMap(l => l.slice(1).split(';').map(a => { const [n, ...w] = a.split('|'); return [n, +l[0], ...w.map(x => (x === '~' ? '~' + n : x))]; }));
for (const p of prompts) if (JSON.stringify(unpack(pack(p)).map(a => a.map(x => (typeof x === 'string' ? E.words(x) : x)))) !== JSON.stringify(p.a.map(a => a.map(x => (typeof x === 'string' ? E.words(x) : x))))) throw Error(`the answers on ${p.id} don't unpack to what they were`);
fs.writeFileSync(at('bank.js'), made + 'const BANK = ' + JSON.stringify({ ...out, prompts: out.prompts.map(p => ({ ...p, a: pack(p) })) }) + `;\nBANK.prompts.forEach(p => { p.a = (${unpack})(p.a); });\nif (typeof module !== 'undefined') module.exports = BANK;\n`);
const { w, ...first } = out; first.prompts = prompts.map(({ id, t, f, q }) => ({ id, t, f, q }));
fs.writeFileSync(at('prompts.js'), made + 'const PROMPTS = ' + JSON.stringify(first) + ';\n');
// One prompt to a line, so the Worker reads only the line it needs: the free plan gives it 10 ms a request.
fs.writeFileSync(at('bank.json'), JSON.stringify({ v: VERSION, start: sch.start, days: sch.days }).slice(0, -1) + ',"p":[\n' + prompts.map(p => JSON.stringify({ id: p.id, q: p.q, f: p.f, a: p.a.map(a => [a[0], a[1]]), x: p.x })).join(',\n') + '\n]}\n');
if (args.includes('-v')) console.log(warn.join('\n'));
console.log(`${prompts.length} prompts, ${prompts.reduce((n, p) => n + p.a.length, 0)} answers, ${prompts.reduce((n, p) => n + p.a.reduce((m, a) => m + a.length - 1, 0), 0)} wordings, ${warn.length} repeats merged, ${cut} more wordings the matcher works out for itself; Daily #1 is ${sch.start}, ${sch.days.length} days`);
