// Reads one week's file for the recap film and stops if anything in it breaks the privacy rules, isn't in the answer bank or doesn't add up. The format is in RECAP.md.
'use strict';
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..'), { TIERS, gradeOf, judge, promptOf, addDays } = require('../engine.js'), BANK = require('../bank.js');
const nameOk = new Function(`const safeName = /^[A-Za-z0-9][A-Za-z0-9 _-]{1,17}$/;${fs.readFileSync(path.join(ROOT, 'worker/names.js'), 'utf8')};return nicknameOk`)(); // the board's own name filter
const DAY = /^\d{4}-\d\d-\d\d$/, KEYS = ['source', 'exported', 'from', 'to', 'climbers', 'names', 'said', 'picks'], SAMPLE = 'made up', REAL = 'crimpossible export';
exports.check = (d, sample = JSON.parse(fs.readFileSync(path.join(__dirname, 'recap/sample-40.json')))) => {
  const must = (ok, why) => { if (!ok) throw Error('Recap stopped: ' + why); }, int = n => Number.isInteger(n) && n > 0;
  for (const k in d) must(KEYS.includes(k), `“${k}” isn't part of the format`); // so nothing extra, such as a player's answers, can ride along
  must(DAY.test(d.from) && DAY.test(d.to) && addDays(d.from, 6) === d.to, 'from and to should be seven days');
  must([SAMPLE, REAL].includes(d.source), `source should be “${SAMPLE}” or “${REAL}”`);
  must(int(d.climbers), 'climbers should be a whole number'); must(Array.isArray(d.names) && d.names.length, 'there are no names'); must(d.names.length <= d.climbers, 'there are more names than climbers');
  for (const r of d.names) { must(Array.isArray(r) && r.length === 3, 'each name should be just [name, score, grade]'); const [n, s, g] = r; must(nameOk(n), `“${n}” can't be shown`); must(Number.isInteger(s) && s >= 0 && s <= 700 && g === gradeOf(s, 700), `${n}'s grade doesn't go with ${s}`); }
  must(new Set(d.names.map(r => r[0])).size === d.names.length, 'a name is there twice');
  // the SAMPLE mark comes off only for an export made after the week ended, with none of the made-up names in it
  const real = d.source === REAL; if (real) { must(!isNaN(Date.parse(d.exported)) && d.exported.slice(0, 10) > d.to, 'a real export is made after the week has ended'); must(!d.names.some(r => sample.names.some(q => q[0] === r[0] && q[1] === r[1])), 'made-up players in a real export'); }
  const k = d.picks || {}; for (const q in k) must(['prompt', 'hook', 'no'].includes(q), `“${q}” isn't a pick`); for (const q of ['prompt', 'hook', 'no']) must(k[q], `pick the ${q} by hand first`);
  const p = promptOf(BANK, k.prompt), count = d.said[k.prompt]; must(p && count, 'nobody was asked that prompt');
  const said = Object.entries(count).map(([name, n]) => { const a = p.a.find(a => a[0] === name); must(a, `“${name}” isn't on that prompt's list`); must(int(n), `how many said ${name}?`); return { name, n, tier: a[1], points: TIERS[a[1]].p }; });
  const hook = said.find(a => a.name === k.hook); must(hook, `nobody said “${k.hook}”`);
  const out = judge(BANK, p, k.no); must(out.out === true, `“${k.no}” isn't on the bank's own list of what doesn't count`); // never a player's own words
  const most = [...said].sort((a, b) => b.n - a.n || a.points - b.points)[0], rare = said.filter(a => a !== hook && a !== most).sort((a, b) => a.n - b.n || b.points - a.points)[0]; must(rare && rare.points > most.points && rare.n < most.n, 'there is no rarer answer worth more than the common one: pick another prompt');
  const sorted = [...d.names].sort((a, b) => b[1] - a[1]), top = sorted.slice(0, 3).map(([name, score, grade]) => { const r = 1 + sorted.filter(q => q[1] > score).length; return { name, score, grade, place: (sorted.filter(q => q[1] === score).length > 1 ? 'Joint ' : '') + ['', '1st', '2nd', '3rd'][r] }; });
  return { mark: !real, climbers: d.climbers, prompt: p.q, hook, most, rare, no: k.no, top };
};
if (require.main === module) console.log(exports.check(JSON.parse(fs.readFileSync(process.argv[2]))));
