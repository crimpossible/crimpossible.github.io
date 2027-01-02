// node recap.test.cjs: the privacy rules and the sample mark hold, for one route and for a week.
const assert = require('assert'), fs = require('fs'), { check, PER } = require('./recap-check.cjs'), text = n => fs.readFileSync(`${__dirname}/recap/sample-${n}.txt`, 'utf8'), picks = n => JSON.parse(fs.readFileSync(`${__dirname}/recap/sample-${n}.json`));
const T = text(40), P = picks(40), now = Date.parse('2027-01-02T12:00:00Z'), no = (t, k, why, o) => { assert(t !== T || k !== P || o, 'nothing was changed'); assert.throws(() => check(t, k, { now, ...o }), why); }, put = (a, b) => { assert(T.includes(a), a); return T.replace(a, b); };
for (const n of [12, 40, 300]) { const c = check(text(n), picks(n)), named = text(n).split('\n').filter(l => /^\d+, [^,]+, \d+, /.test(l)).map(l => l.split(', ')[1]); assert(c.mark && c.climbers === n); assert.deepEqual(c.pages.flat().map(p => p[0]), named); assert(c.pages.every(p => p.length <= PER)); } // everyone who can be named, and nobody else
// nothing but what the export writes
no(put('1, Fabled Yak, 530, 8b', '1, Fabled Yak, 530, 8b, Piano'), P, /isn’t a name/); no(T + 'Typed: my friend Dave\n', P, /isn't part/); no(put('  Door frame: 12', '  Dave’s shed: 12'), P, /isn't on that prompt/); no(put('Piano (100', 'Piano (70'), P, /worth 100/);
no(put('530, 8b', '530, 9c'), P, /grade/); no(put('2, Crimpy Caracal', '1, Crimpy Caracal'), P, /place/); no(put('Crimpy Caracal', 'call 07700900123'), P, /can't be shown/); no(put('board: 39', 'board: 30'), P, /more names/);
// the picks
no(T, { ...P, no: 'my friend Dave' }, /own list/); no(T, { ...P, no: '' }, /by hand/); no(T, { ...P, nobody: 'Door frame' }, /nobody caught/); no(T, { ...P, opens: 'Boiler' }, /nobody caught, or one/); // somebody caught Boiler, too few to say how many
assert.equal(check(T, { ...P, opens: 'Fireplace' }).opens.n, 3);
// the mark
const real = { ...P, real: true }, R = T.replace('MADE UP\n', '').split('\n').map(l => (/^\d+, [^,]+, \d+, /.test(l) ? null : l)).filter(l => l !== null).join('\n').replace('score, grade\n', 'score, grade\n1, Other Name, 530, 8b\n4, Test Name 42, 480, 8a\n');
no(T, real, /made-up/); no(T.replace('MADE UP\n', ''), real, /made-up/); no(R, real, /still go up/, { now: Date.parse('2026-12-29T12:00:00Z') }); no(R.replace('Other Name', 'Sample Gecko'), real, /made-up/); assert(check(R, P, { now }).mark); { const c = check(R, real, { now }); assert(!c.mark); assert.deepEqual(c.top.map(t => t.place), ['1st', '4th']); }
// a week needs its own list of who did best
const two = R + '\nROUTE 6, 2026-12-29\nFinishers: 3\nOn the leaderboard: 0\nPlace, name, score, grade\nANSWER TOTALS\nLeft out: fewer than 10 finished\n'; no(two, real, /more than one route/); { const c = check(two + 'BEST OF THE 7 DAYS, 2026-12-23 to 2026-12-29\nClimbers: 41\nOn the leaderboard: 39\nPlace, name, score, grade\n2, Other Name, 530, 8b\n', real, { now }); assert(c.climbers === 41 && c.top[0].place === '2nd'); }
console.log('recap rules hold');
