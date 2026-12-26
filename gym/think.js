// Works out the climber's next move on a thread of its own, so the picture never waits for it. It starts on the likeliest answers, turns to the player's own as soon as it hears it, and then rests until she's hanging on again.
// The page sends { at, n } when she's hanging on and { want } when an answer comes, and gets back { n, t, A } for each answer as it's ready.
import { makePlanner } from './plan.mjs';
import { wallZ } from './route.mjs';
let pl = null, job = null, n = 0, todo = [], got = {}, on = 0; const ch = new MessageChannel(), go = () => ch.port2.postMessage(0);
function pick(t) { while (t === undefined && todo.length) { const x = todo.shift(); if (!got[x]) t = x; } job = t === undefined ? null : { t, g: pl.planOne(t) }; }
ch.port1.onmessage = () => { on = 0; if (!job) return; const t0 = performance.now(); let r; do r = job.g.next(); while (!r.done && performance.now() - t0 < 6); if (r.done) { got[job.t] = 1; postMessage({ n, t: job.t, A: r.value }); pick(); } if (job) { on = 1; go(); } };
onmessage = e => { const m = e.data; if (m.J) { pl = makePlanner(m.J, wallZ); postMessage({ hello: 1 }); return; } if (m.at) { n = m.n; Object.assign(pl.at, m.at, { force: null }); todo = [1, 3, 4, 2, 5, 0]; got = {}; pick(); } if (m.want !== undefined && m.n === n) { todo = []; if (got[m.want]) job = null; else if (!job || job.t !== m.want) pick(m.want); } // the other answers can't come up any more. Working them out during the move kept the graphics waiting on a computer with two cores
  if (job && !on) { on = 1; go(); } };
