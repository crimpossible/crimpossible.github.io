// Reads what "Copy as text" on the Videos tab gives, plus the picks made by hand, and stops if anything breaks the privacy rules, isn't in the answer bank or doesn't add up. RECAP.md has the steps.
'use strict';
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..'), { TIERS, GRADES, gradeOf, maxFor, dailyFor, judge, promptOf, addDays, dayKey } = require('../engine.js'), BANK = require('../bank.js');
const nameOk = new Function(`const safeName = /^[A-Za-z0-9][A-Za-z0-9 _-]{1,17}$/;${fs.readFileSync(path.join(ROOT, 'worker/names.js'), 'utf8')};return nicknameOk`)(), renamed = /^([A-Z][a-z]+ ){2}\d\d$/; // the board's own name filter, and the longer names the stats page gives out
const must = (ok, why) => { if (!ok) throw Error('Recap stopped: ' + why); }, MADE = 'MADE UP', BEST = /^BEST OF THE 7 DAYS, (\S+) to (\S+)$/, HEAD = 'Place, name, score, grade', num = (l, k) => { const m = new RegExp(`^${k}: (\\d+)$`).exec(l || ''); must(m, `expected “${k}: …” and got “${l}”`); return +m[1]; };
const PER = 36; exports.PER = PER; // names on one screen
// Every line has to be one the export writes, so nothing extra, such as who gave an answer, can ride along
const read = text => {
  const L = text.replace(/\r/g, '').split('\n').map(l => l.trimEnd()).filter(Boolean), out = { made: L[0] === MADE, routes: [], best: null }; if (out.made) L.shift();
  const people = () => { const l = []; for (let m; (m = /^(\d+), ([^,]+), (\d+), (\S+)$/.exec(L[0] || '')); L.shift()) l.push({ place: +m[1], name: m[2], score: +m[3], grade: m[4] }); return l; };
  while (L.length) { const h = L.shift(), b = BEST.exec(h), m = /^ROUTE (\d+), (\d{4}-\d\d-\d\d)$/.exec(h);
    if (b) { must(!out.best, 'two lists of the week'); out.best = { from: b[1], to: b[2], climbers: num(L.shift(), 'Climbers'), board: num(L.shift(), 'On the leaderboard') }; must(L.shift() === HEAD, 'the list of names has changed'); out.best.people = people(); continue; }
    must(m, `“${h}” isn't part of the export`); const r = { day: m[2], climbers: num(L.shift(), 'Finishers'), board: num(L.shift(), 'On the leaderboard'), prompts: [] }; must(L.shift() === HEAD, 'the list of names has changed'); r.people = people(); must(L.shift() === 'ANSWER TOTALS', 'something that isn’t a name is in the list of names');
    const D = dailyFor(BANK, r.day); must(D && D.n === +m[1], `route ${m[1]} wasn't on ${r.day}`); r.max = maxFor(BANK, D.ids);
    if (/^Left out: fewer than \d+ finished$/.test(L[0] || '')) { L.shift(); r.few = true; }
    else for (const id of D.ids) { const p = promptOf(BANK, id), q = { id, said: [], nobody: [] }; must(L.shift() === p.q, `“${p.q}” should be next`); const on = n => { const a = p.a.find(a => a[0] === n); must(a, `“${n}” isn't on that prompt's list`); return { name: n, tier: a[1], points: TIERS[a[1]].p }; };
      for (let x; (x = /^ {2}(.+)$/.exec(L[0] || '')); L.shift()) { const none = /^Nobody caught: (.+)$/.exec(x[1]), one = /^(.+): (\d+)$/.exec(x[1]);
        if (none) { const l = [...none[1].matchAll(/(.+?) \((\d+) points\)(?:, |$)/g)]; must(l.map(i => i[0]).join('') === none[1], 'that list of what nobody caught can’t be read'); for (const i of l) { const a = on(i[1]); must(a.points === +i[2], `${a.name} is worth ${a.points}`); q.nobody.push(a); } } else { must(one, `“${L[0]}” isn't part of the export`); q.said.push({ ...on(one[1]), n: +one[2] }); } }
      r.prompts.push(q); }
    out.routes.push(r); }
  must(out.routes.length, 'there’s no route in it'); return out;
};
exports.check = (text, k, { now = Date.now(), sample = fs.readFileSync(path.join(__dirname, 'recap/sample-40.txt'), 'utf8') } = {}) => {
  const d = read(text), week = d.routes.length > 1; for (const q in k) must(['real', 'prompt', 'opens', 'nobody', 'no'].includes(q), `“${q}” isn't a pick`); for (const q of ['prompt', 'opens', 'nobody', 'no']) must(k[q], `pick “${q}” by hand first`);
  must(!week || d.best, 'this is more than one route, and the export doesn’t say who did best over all of them. Use one route, or add the list RECAP.md asks for to the export');
  const last = d.routes.map(r => r.day).sort().at(-1); if (d.best) must(week && addDays(d.best.from, 6) === d.best.to && d.best.to === last && d.routes.every(r => r.day >= d.best.from), 'the list of the week is for other days');
  const from = d.best || d.routes[0], max = d.best ? 0 : from.max, l = from.people; must(l.length, 'nobody can be named'); must(l.length <= from.board, 'there are more names than people on the board'); must(new Set(l.map(p => p.name)).size === l.length, 'a name is there twice');
  l.forEach((p, i) => { must(nameOk(p.name) || renamed.test(p.name) && nameOk(p.name.slice(0, -3)), `“${p.name}” can't be shown`); must(p.score <= 700 && (max ? p.grade === gradeOf(p.score, max) : GRADES.some(g => g[1] === p.grade)), `${p.name}'s grade doesn't go with ${p.score}`);
    const q = l[i - 1]; must(!q || (q.score === p.score ? q.place === p.place : q.score > p.score && p.place > q.place), `${p.name}'s place doesn't go with ${p.score}`); must(p.place > i - l.slice(0, i).filter(x => x.score === p.score).length && p.place <= from.board, `${p.name}'s place doesn't add up`); });
  // the sample mark comes off only when told this is real, the scores are final, and nobody made up is in it
  const real = k.real === true; if (real) { must(!d.made, 'made-up players can’t be marked real'); must(addDays(last, 1) < dayKey(now), 'scores can still go up until the end of the day after a route'); const fake = new Set(read(sample).routes[0].people.map(p => p.name + p.score)); must(!l.some(p => fake.has(p.name + p.score)) && !l.some(p => /^Sample (Gecko|Goat|Ibex|Otter)$/.test(p.name)), 'there are made-up players in it'); }
  const r = d.routes.find(r => r.prompts.some(q => q.id === k.prompt)); must(r, d.routes.some(r => r.few) ? 'too few people finished to give any answers' : 'that prompt wasn’t on the route'); const q = r.prompts.find(q => q.id === k.prompt), p = promptOf(BANK, k.prompt);
  const no1 = n => q.nobody.find(a => a.name === n), nobody = no1(k.nobody); must(nobody, `the export doesn’t say nobody caught “${k.nobody}”`); must(nobody.points === 100, `${k.nobody} is worth ${nobody.points}, not 100`);
  const opens = no1(k.opens) || q.said.find(a => a.name === k.opens); must(opens && opens !== nobody, `“${k.opens}” has to be another answer nobody caught, or one the export gives a number for`);
  const most = q.said[0]; must(most && most.points < 100 && q.said.every(a => a.n <= most.n), 'there’s no common answer to show: pick another prompt'); must(most !== opens, 'the opening answer is also the one said most');
  const out = judge(BANK, p, k.no); must(out.out === true, `“${k.no}” isn't on the bank's own list of what doesn't count`); // never a player's own words
  const th = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'), top = l.slice(0, 3).map(t => ({ ...t, place: (l.filter(x => x.score === t.score).length > 1 ? 'Joint ' : '') + th(t.place) }));
  // names in screens of up to 36, and the times that depend on how many there are
  const each = Math.ceil(l.length / Math.ceil(l.length / PER)), pages = []; for (let i = 0; i < l.length; i += each) pages.push(l.slice(i, i + each).map(({ name, score }) => [name, score]));
  const names = 10.7, reveal = +(names + .4 + (top.length - 1) * 1.25 + 2).toFixed(2), wall = +(reveal + 1.15).toFixed(2), page = pages.length > 2 ? 2.4 : Math.max(2.2, +(each * .105).toFixed(2)), end = +(wall + page * pages.length).toFixed(2);
  return { mark: !real, climbers: Math.max(from.climbers, from.board), prompt: p.q, opens, most, nobody, no: k.no, top, pages, at: { names, reveal, wall, page, end, stop: +(end + 1.7).toFixed(2) } };
};
exports.load = f => exports.check(fs.readFileSync(f.replace(/\.(txt|json)$/, '') + '.txt', 'utf8'), JSON.parse(fs.readFileSync(f.replace(/\.(txt|json)$/, '') + '.json')));
if (require.main === module) console.dir(exports.load(process.argv[2]), { depth: 4 });
