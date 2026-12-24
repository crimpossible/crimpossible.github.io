// What real players might type, and which answer each should land on. Run: node tests/answers.test.cjs
// tests/answers/*.txt: "@prompt", then "Answer = typed, typed" and "! typed, typed" for the ones that must not be accepted. If an answer is renamed or merged on purpose, change it there too.
const fs = require('fs'), path = require('path'), E = require('../engine.js'), B = require('../bank.js'), dir = path.join(__dirname, 'answers');
let n = 0, bad = 0, seen = new Set(); const fail = m => { bad++; console.error('FAIL ' + m); process.exitCode = 1; };
for (const f of fs.readdirSync(dir)) { let p = null;
  for (const l of fs.readFileSync(path.join(dir, f), 'utf8').split('\n').filter(Boolean)) { const m = /^@(\d+)/.exec(l); if (m) { p = E.promptOf(B, +m[1]); seen.add(p.id); continue; }
    const no = l[0] === '!', [want, list] = no ? [null, l.slice(1)] : [l.slice(0, l.indexOf(' = ')), l.slice(l.indexOf(' = ') + 3)];
    for (const t of list.split(',').map(s => s.trim()).filter(Boolean)) { n++; const j = E.judge(B, p, t), got = 'hit' in j ? p.a[j.hit][0] : null; if (got !== want) fail(`${p.id} "${t}" should be ${want || 'refused'}, got ${got || (j.multi ? 'more than one answer' : 'nothing')}`); } } }
console.log(bad ? `${bad} FAILED of ${n}` : `answers: ${n} typed answers land where they should, ${seen.size} prompts`);
