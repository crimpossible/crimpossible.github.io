// Crimpossible rules: tiers, London dates, the schedule and the answer matcher.
// Pure functions only (no page, no storage). The game loads it as a script; the tests and tools require() it.
'use strict';
const TIERS = [ // hex, dark (text on white), light
  { k: 'fall', n: 'No hold', p: 0, hex: '#8fa5b1', dark: '#46545e', light: '#d5e2e9', e: '⚫', d: 'No answer, or none that counted.' },
  { k: 'jug', n: 'Jug', p: 10, hex: '#f7c51e', dark: '#7a4d00', light: '#ffeb94', e: '🟡', d: 'A big friendly bucket. The answer everybody grabs first.' },
  { k: 'pinch', n: 'Pinch', p: 25, hex: '#ff7a2f', dark: '#9c3600', light: '#ffc49b', e: '🟠', d: 'You have to squeeze a bit. Common, but not the first thing people say.' },
  { k: 'sloper', n: 'Sloper', p: 45, hex: '#19b89a', dark: '#04604f', light: '#96f0dc', e: '🟢', d: 'Nothing to pull on, only friction. Most people slide straight past it.' },
  { k: 'crimp', n: 'Crimp', p: 70, hex: '#f0438f', dark: '#8a0c49', light: '#ffb0d2', e: '🔴', d: 'A fingertip edge. Very few people find it.' },
  { k: 'mono', n: 'Mono', p: 100, hex: '#5b2be0', dark: '#2a0a86', light: '#bba3ff', e: '🟣', d: 'A one-finger pocket. Hardly anybody else is holding on.' },
];
// The grade of a finished climb: share of the points that were there to be had. Routes get a French grade, boulders a V grade.
const GRADES = [[0, '3', 'VB'], [4, '4', 'V0'], [9, '5a', 'V1'], [15, '5c', 'V2'], [21, '6a', 'V3'], [27, '6a+', 'V4'], [33, '6b', 'V5'], [39, '6c', 'V6'], [45, '7a', 'V7'], [51, '7b', 'V8'], [57, '7c', 'V9'], [63, '8a', 'V10'], [69, '8a+', 'V11'], [75, '8b', 'V12'], [81, '8c', 'V13'], [87, '9a', 'V14'], [92, '9a+', 'V15'], [96, '9b', 'V16'], [99.5, '9c', 'V17']];
const gradeOf = (score, max, v) => { const pc = max ? 100 * score / max : 0; let g = GRADES[0]; for (const x of GRADES) if (pc >= x[0]) g = x; return g[v ? 2 : 1]; };

// ---- London days ----
const LDN = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' });
const dayKey = ms => LDN.format(new Date(ms));
const dayNo = (start, day) => Math.round((Date.parse(day + 'T12:00:00Z') - Date.parse(start + 'T12:00:00Z')) / 864e5) + 1; // 1 = first Daily
const addDays = (day, n) => new Date(Date.parse(day + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);
// Milliseconds until the next London midnight (steps by the minute, so clock changes are right).
const toMidnight = ms => { const d = dayKey(ms); let lo = ms, hi = ms + 26 * 36e5; while (hi - lo > 500) { const m = (lo + hi) / 2; if (dayKey(m) === d) lo = m; else hi = m; } return hi - ms; };
// days[i] = seven prompt ids. Past the end of the list it starts again, so the Daily can never break.
const dailyFor = (B, day) => { const n = dayNo(B.start, day); if (n < 1) return null; return { n, ids: B.days[(n - 1) % B.days.length] }; };

// ---- matcher ----
// __proto__: null, or "constructor" is found in every one of these
const NUM = { __proto__: null, one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10', fifteen: '15', twenty: '20' };
const SPELL = { __proto__: null, colour: 'color', grey: 'gray', centre: 'center', fibre: 'fiber', fibreglass: 'fiberglass', mould: 'mold', tyre: 'tire', karabiner: 'carabiner', carabina: 'carabiner', biner: 'carabiner', krab: 'carabiner', aluminium: 'aluminum', moustache: 'mustache', doughnut: 'donut', metre: 'meter', practise: 'practice', pyjama: 'pajama', trainer: 'trainer', arete: 'arete', arrete: 'arete', fav: 'favourite', favorite: 'favourite', mum: 'mom', mums: 'moms', prussik: 'prusik', prussic: 'prusik', prusick: 'prusik', prussick: 'prusik', yogurt: 'yoghurt', grigris: 'grigri', carabeener: 'carabiner', caribeener: 'carabiner', karabina: 'carabiner', ur: 'your', thier: 'their' };
const ARTICLE = new Set(['a', 'an', 'the', 'my', 'your', 'his', 'her', 'their', 'our', 'some', 'of']);
// Words that change nothing about an answer. "no", "not", "without" and "never" are never dropped.
const FILLER = new Set(('to in on at with for from by and is are was it its that this them they you i we me be being been get getting got have having has use using do doing go going make making put putting ' +
  'really very quite just maybe probably think like eg example would could can might something thing things type kind sort name climb when if up about own too so super mega extremely totally absolutely lot bunch pair few').split(' '));
// Describing words that can go if nothing else matched: "big old bucket" is a bucket. Only ever dropped from what was typed, never from a listed answer.
const SOFT = new Set('big large huge giant massive small little tiny mini old new different various other extra nice lovely favourite coloured colored colourful colorful bit bits piece pieces chunk chunks'.split(' '));
const fold = s => String(s).replace(/[łŁ]/g, 'l').replace(/[øØ]/g, 'o').replace(/ß/g, 'ss').replace(/ı/g, 'i').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
// "III" is a grade, and not "II"
const split = s => fold(s).replace(/([a-z])\1{2,}/g, (m, c, at, all) => (m === 'iii' && /(^|[^a-z])x?v?$/.test(all.slice(Math.max(0, at - 3), at)) && !/[a-z]/.test(all[at + 3] || '') ? m : c + c)).replace(/['’‘`"“”]/g, '').replace(/&/g, ' and ').replace(/\bplus\b/g, '+').replace(/([0-9a-d]) \+/g, '$1+')
  .replace(/[^a-z0-9+.]+/g, ' ').replace(/(\d\.(?=\d)|[0-9a-d]\+)|[.+]/g, (m, keep) => keep || ' ') // only 5.12 and 6a+ keep theirs. No lookbehind: before iOS 16.4 it stops the whole game
  .split(' ').filter(Boolean);
const spell = w => { w = (NUM[w] || w).replace(/^(\w{4,})iz(e|es|ed|er|ing|ation)$/, '$1is$2'); if (SPELL[w]) return SPELL[w]; const one = w.replace(/s$/, ''); return SPELL[one] ? SPELL[one] + 's' : w; };
const words = s => split(s).map(spell);
// Plurals and past tenses that don't follow the rules.
const ODD = { __proto__: null, feet: 'foot', teeth: 'tooth', mice: 'mouse', calves: 'calf', broke: 'break', broken: 'break', lost: 'lose', forgot: 'forget', forgotten: 'forget', froze: 'freeze', frozen: 'freeze', bent: 'bend', held: 'hold', hung: 'hang', swung: 'swing', torn: 'tear', tore: 'tear', worn: 'wear', fell: 'fall', fallen: 'fall', tied: 'tie', tying: 'tie', untied: 'untie', untying: 'untie', lying: 'lie', dying: 'die', died: 'die', dies: 'die', slept: 'sleep', ran: 'run', stood: 'stand', threw: 'throw', thrown: 'throw', ate: 'eat', eaten: 'eat', took: 'take', taken: 'take', shook: 'shake', shaken: 'shake', slid: 'slide', spun: 'spin', wrote: 'write', written: 'write', bitten: 'bite', children: 'child', men: 'man', women: 'woman', knives: 'knife', shelves: 'shelf', geese: 'goose' };
const single = w => { // "pins" is "pin", but "pine" stays "pine"
  w = ODD[w] || w;
  if (/\d/.test(w) || w.length < 4) return w;
  if (/ies$/.test(w) && w.length > 4) return w.slice(0, -3) + 'y';
  if (/(ch|sh|x|ss|zz)es$/.test(w)) return w.slice(0, -2);
  return /s$/.test(w) && !/(ss|us|is)$/.test(w) ? w.slice(0, -1) : w;
};
const stem = w => {
  w = single(w);
  if (/\d/.test(w) || w.length < 4 || /^fast(ing|ed)$/.test(w)) return w; // fasting isn't being fast
  const m = /^(.*[aeiouy].*)(ing|ed)$/.exec(w);
  if (m && m[1].length > 2 && !/eed$/.test(w)) { w = m[1]; if (/([bdfgmnprt])\1$/.test(w)) w = w.slice(0, -1); }
  return w.length > 3 && !/^(ande|fore)$/.test(w) ? w.replace(/[^aeiou]ie$/, x => x[0] + 'y').replace(/e$/, '') : w; // the Andes aren't "and", nor "fore" "for"
};
const plain = ws => ws.filter(w => !ARTICLE.has(w));
const keyExact = ws => (plain(ws).join('') || ws.join(''));
const keyStem = ws => plain(ws).map(stem).join('');
const bag = (ws, drop) => { const b = plain(ws).map(stem).filter(w => !FILLER.has(w) && !(drop && drop.has(w))); return b.length ? [...new Set(b)].sort().join(' ') : ''; };
// Edits between two strings, counting a swap of neighbouring letters as one; stops counting past max.
function edits(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let p2 = null, p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const c = [i]; let low = i;
    for (let j = 1; j <= b.length; j++) {
      let v = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1);
      c[j] = v; if (v < low) low = v;
    }
    if (low > max) return max + 1;
    p2 = p; p = c;
  }
  return p[b.length];
}
const slack = n => (n < 5 ? 0 : n < 8 ? 1 : n < 13 ? 2 : 3);

// p = {id, q, f: flags, a: [[name, tier, alias, ...], ...], x: [ruled-out wordings]}. Compiled once, when first played. A ruled-out "=slim" is only ever that spelling, so "slime" still counts. "!up" turns down anything with no word ending in "up".
// A wording that starts with ~ is a set of key words: "~bent arm" is anything that mentions both, in any order. It's only tried when nothing else fits.
function compile(p) {
  if (p.ix) return p.ix;
  const E = new Map(), S = new Map(), L = new Map(), G = new Map(), drop = new Set(plain(words(p.q)).map(stem));
  // A wording two answers share goes to the commoner one, so nobody gets a windfall from an ambiguous word.
  const put = (m, k, i) => { if (k && (!m.has(k) || p.a[i][1] < p.a[m.get(k)][1])) m.set(k, i); };
  p.a.forEach((a, i) => { for (let j = 0; j < a.length; j++) if (j !== 1) put(E, keyExact(words(a[j])), i); });
  p.a.forEach((a, i) => { for (let j = 0; j < a.length; j++) if (j !== 1) { const w = words(a[j]); put(S, keyStem(w), i); put(S, stem(keyExact(w)), i); put(L, bag(w), i); put(G, bag(w, drop), i); } });
  if (/p/.test(p.f || '')) { // people: a surname is enough, and so is the first name of the best known
    const firsts = new Map(); p.a.forEach(a => { const f = words(a[0])[0]; firsts.set(f, (firsts.get(f) || 0) + 1); });
    const sur = new Map();
    p.a.forEach((a, i) => { const w = words(a[0]); if (w.length < 2) return; const l = w[w.length - 1]; if (l.length > 2) put(sur, l, i); if (a[1] <= 2 && firsts.get(w[0]) === 1) put(sur, w[0], i); });
    for (const [k, i] of sur) if (!E.has(k)) E.set(k, i);
  }
  const X = new Set((p.x || []).filter(s => !/^[~=!]/.test(s)).map(s => keyStem(words(s)))), O = new Set((p.x || []).filter(s => s[0] === '=').map(s => keyExact(words(s)))), K = [], key = (s, i) => { if (s[0] !== '~') return; const w = plain(words(s)); const h = [...new Set(w.filter(x => !NEG.test(x)).map(stem))]; if (h.length) K.push({ i, neg: w.some(x => NEG.test(x)), w: h }); };
  p.a.forEach((a, i) => a.forEach((x, j) => { if (j > 1) key(x, i); })); (p.x || []).forEach(x => key(x, -1));
  const F = /p/.test(p.f || '') ? new Set(p.a.filter(a => words(a[0]).length > 1).map(a => stem(words(a[0])[0]))) : null; // first names
  const U = !p.a.some(a => a.some((x, j) => j !== 1 && words(x).some(w => UNDO.test(w))));
  const N = (p.x || []).filter(s => s[0] === '!').map(s => new RegExp(s.slice(1) + 's?$'));
  return (p.ix = { E, S, L, G, X, O, K, F, U, N, drop, q: keyExact(words(p.q)) });
}
// Every word in the bank: a real word is never read as a typo of another real word.
const vocab = B => B.V || (B.V = wordSet([B.w || '', ...B.prompts.flatMap(p => [...p.a.flatMap(a => a.filter((x, j) => j !== 1)), ...(p.x || [])])]));
// All the words in a list, and their stems. Read in one go: one at a time takes a slow phone more than a second.
const wordSet = list => { const s = new Set(); for (const x of new Set(split(list.join(' | ')))) { const w = spell(x); s.add(w).add(stem(w)); } return s; };
const UNDO = /^(forg[eo]t|skip|ignor|neglect)/; // "forget my harness" isn't a harness, except on a prompt about mistakes, where some answer is about forgetting too
const TITLE = /^(mr|mrs|ms|miss|sir|dame|dr|saint|legend|climber|boulderer|alpinist|mountaineer|soloist|setter|athlete|champion|guy|man|woman|girl|boy|person|dude|king|queen|god|goat|star|hero|called|named|famou|great|amazing|brilliant|incredible|pro|british|english|scottish|welsh|irish|american|french|german|austrian|italian|spanish|swis|czech|japanese|slovenian|korean|canadian|australian)$/; // stems of what people put before a surname that isn't another first name
const NEG = /^(no|not|non|never|without|dont|cant|didnt|isnt|wont|doesnt|stop|avoid)$/;

// The answer whose key words are all there: the one with most key words, then ruled out (-1), then the commoner answer. null is none.
function byKey(p, ws, B) {
  const { K, F, U } = compile(p); if (!B || !K.length || ws.length > 9) return null;
  const V = vocab(B), neg = ws.some(w => NEG.test(w)), t = plain(ws).map(stem), undo = U && t.some(x => UNDO.test(x)), tier = k => (k.i < 0 ? 0 : p.a[k.i][1]); let b = null;
  const has = w => t.some(x => x === w || (w.length > 4 && x[0] === w[0] && !V.has(x) && edits(x, w, 1) < 2));
  const other = i => F && i >= 0 && t.some(x => F.has(x) && !p.a[i].some((a, j) => j !== 1 && words(a).map(stem).includes(x))); // "Tom Honnold" isn't Alex Honnold, if there's a Tom on the list
  // "Larry Honnold" isn't either: the word before a surname has to be that person's own, or say nothing about who it is
  const wrong = k => { if (!F || k.i < 0) return false; const l = words(p.a[k.i][0]).map(stem), at = l.length > 1 && k.w.includes(l[l.length - 1]) ? t.indexOf(l[l.length - 1]) : 0, x = t[at - 1]; return at > 0 && !FILLER.has(x) && !SOFT.has(x) && !TITLE.test(x) && !p.a[k.i].some((a, j) => j !== 1 && words(a).map(stem).some(w => w === x || (w.length > 2 && x.length > 2 && (x.startsWith(w) || w.startsWith(x) || (w[0] === x[0] && edits(x, w, 1) < 2))))); };
  for (const k of K) if (k.neg === neg && !(undo && k.i >= 0) && !wrong(k) && (!b || k.w.length > b.w.length || (k.w.length === b.w.length && tier(k) < tier(b))) && k.w.every(has) && !other(k.i)) b = k;
  return b && b.i;
}
const ruled = (p, ws) => compile(p).X.has(keyStem(ws)) || compile(p).O.has(keyExact(ws)) || compile(p).N.some(n => !ws.some(w => n.test(w))) || keyExact(ws) === compile(p).q; // the question itself isn't an answer
function find(p, ws, B) { const i = same(p, ws, B); if (i !== null) return i; const k = ruled(p, ws) ? null : byKey(p, ws, B); return k === -1 ? null : k; }
function same(p, ws, B) {
  const ix = compile(p), e = keyExact(ws), s = keyStem(ws);
  if (!e || ruled(p, ws)) return null;
  for (const [m, k] of [[ix.E, e], [ix.S, s], [ix.L, bag(ws)], [ix.G, bag(ws, ix.drop)]]) if (k && m.has(k)) return m.get(k);
  const hard = ws.filter(w => !SOFT.has(w)); if (hard.length && hard.length < ws.length) for (const [m, k] of [[ix.E, keyExact(hard)], [ix.L, bag(hard)], [ix.G, bag(hard, ix.drop)]]) if (k && m.has(k)) return m.get(k);
  if (!B || /\d/.test(e)) return null;
  const V = vocab(B); if (ws.every(w => V.has(w) || V.has(stem(w)) || w.length < 3)) return null;
  const neg = ws.some(w => NEG.test(w)), cap = slack(e.length); let best = cap + 1, hit = null, tie = false;
  if (!cap) return null;
  for (const [k, i] of ix.E) {
    if (k[0] !== e[0] && !(k[0] === e[1] && k[1] === e[0])) continue;
    const d = edits(e, k, Math.min(cap, slack(k.length))); if (d > cap || d > slack(k.length)) continue;
    if (d < best) { best = d; hit = i; tie = false; } else if (d === best && i !== hit) tie = true;
  }
  if (hit === null || tie) return null;
  const an = p.a[hit].some((x, j) => j !== 1 && words(x).some(w => NEG.test(w)));
  return neg === an ? hit : null;
}
// What a typed guess is: {hit: answer index} | {multi: true} | {empty: true} | {} (not on the list) | {out: true} (ruled out)
function judge(B, p, text) {
  const ws = words(text);
  if (!plain(ws).length) return { empty: true };
  const ix = compile(p), whole = find(p, ws, B);
  if (ruled(p, ws) || (whole === null && byKey(p, ws, B) === -1)) return { out: true };
  const exact = ix.E.has(keyExact(ws)) || ix.S.has(keyStem(ws));
  if (!exact) {
    const parts = String(text).split(/[,;\/\n]|\s(?:or|and|&)\s/i).map(words).filter(w => plain(w).length);
    if (parts.length > 1) { const hits = new Set(parts.map(w => find(p, w, null)).filter(i => i !== null)); if (hits.size > 1 || parts.length > 3) return { multi: true }; }
    if (ws.length > 2 && whole === null) { // several answers typed with no commas
      const seen = new Set(); let i = 0, ok = true;
      while (i < ws.length && ok) { ok = false; for (let j = Math.min(ws.length, i + 5); j > i; j--) { const k = keyExact(ws.slice(i, j)); if (ix.E.has(k)) { seen.add(ix.E.get(k)); i = j; ok = true; break; } } }
      if (ok && seen.size > 2) return { multi: true };
    }
  }
  return whole === null ? {} : { hit: whole };
}
// Whether what was typed is plainly that answer's own name: the same words, whatever the capitals, plurals, word order, spelling or small words, or a small slip in typing the name (or a wording that only says the name again). If it isn't, the game asks "Did you mean ...?" before it counts.
const SHORT = /\b(krab|biner)s?\b/i; // names words() reads as "carabiner"
const letters = s => fold(s).replace(/[^a-z0-9]/g, '');
const sameWords = (a, b) => { if (letters(a) === letters(b)) return true; const [x, y] = [a, b].map(s => words(s.replace(/mantle\b/i, 'mantel').replace(/\b(i['’]?m|am|(i|you|we|they)['’]?ve|(you|we|they)['’]?re)\b/gi, ' '))), k = bag(x); return SHORT.test(a) === SHORT.test(b) && (keyExact(x) === keyExact(y) || keyStem(x) === keyStem(y) || stem(keyExact(x)) === stem(keyExact(y)) || (k !== '' && k === bag(y))); };
// Words spelled properly: the wordings also hold common misspellings, which are slips.
const proper = B => B.N || (B.N = wordSet([B.w || '', ...B.prompts.flatMap(q => q.a.map(a => a[0]))]));
function isName(B, p, i, text) {
  const N = proper(B);
  const name = p.a[i][0], gap = (x, y) => { const a = keyExact(words(x)), b = keyExact(words(y)), cap = Math.min(slack(a.length), slack(b.length)), d = edits(a, b, cap); return d > cap ? 99 : d; };
  const slip = x => { const ws = words(x); return !/\d/.test(x) && !ws.every(w => N.has(w) || N.has(stem(w)) || w.length < 3); }, says = x => sameWords(x, name) || (slip(x) && gap(x, name) < 99);
  if (sameWords(text, name)) return true; if (!slip(text)) return false;
  const near = p.a.flatMap((a, k) => a.filter((x, j) => j !== 1 && x[0] !== '~').map(x => [gap(text, x), k === i && says(x)])), best = Math.min(...near.map(x => x[0]));
  return best < 99 && near.every(x => x[0] > best || x[1]); // the wording they were typing only says the name again, and no other is as close
}
const maxFor = (B, ids) => ids.reduce((s, id) => s + TIERS[Math.max(...promptOf(B, id).a.map(a => a[1]))].p, 0);
const promptOf = (B, id) => (B.byId || (B.byId = new Map(B.prompts.map(p => [p.id, p])))).get(id);
if (typeof module !== 'undefined') module.exports = { TIERS, GRADES, gradeOf, dayKey, dayNo, addDays, toMidnight, dailyFor, words, single, stem, keyExact, keyStem, bag, edits, compile, find, byKey, judge, isName, vocab, proper, maxFor, promptOf };
