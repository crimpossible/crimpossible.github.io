// node recap.test.cjs: the privacy rules and the SAMPLE mark hold.
const assert = require('assert'), { check } = require('./recap-check.cjs'), load = n => JSON.parse(require('fs').readFileSync(`${__dirname}/recap/sample-${n}.json`)), no = (f, why) => { const d = load(40); f(d); assert.throws(() => check(d), why); };
for (const n of [12, 40, 300]) { const c = check(load(n)); assert(c.mark && c.climbers === n && c.top.length === 3); }
no(d => { d.answers = []; }, /isn't part of the format/); no(d => { d.names[0].push('Piano'); }, /just \[name, score, grade\]/); // an answer can't sit beside a name
no(d => { d.picks.no = 'my friend Dave'; }, /own list of what doesn't count/); no(d => { d.picks.no = ''; }, /by hand/); no(d => { d.picks.hook = 'Gutter'; }, /nobody said/); no(d => { d.said[108]['Dave’s shed'] = 1; }, /isn't on that prompt/);
no(d => { d.climbers = 39; }, /more names than climbers/); no(d => { d.names[0][2] = '9c'; }, /grade/); no(d => { d.names[0][0] = 'call 07700900123'; }, /can't be shown/); no(d => { delete d.source; }, /source/);
const real = d => { d.source = 'crimpossible export'; d.exported = '2027-01-04T09:00:00Z'; }; no(real, /made-up players/); no(d => { real(d); d.exported = '2027-01-03T09:00:00Z'; }, /after the week/); // the made-up week can't lose its mark
{ const d = load(40); real(d); d.names = [['Test Name', 525, '8b'], ['Other Name', 525, '8b']]; const c = check(d); assert(!c.mark); assert.deepEqual(c.top.map(t => t.place), ['Joint 1st', 'Joint 1st']); }
console.log('recap rules hold');
