// C: the real game, played on a past route from the Archive, on a clock that only moves when told to. game.cjs [times] [fps]
const L = require('./lib.cjs'), fs = require('fs'), [times, fps] = process.argv.slice(2);
(async () => {
  const o = await L.open(), { p } = o;
  await p.addInitScript(() => { // time stands still while it loads, then step() moves it
    let s = 20270102; Math.random = () => (s = (s * 16807) % 2147483647) / 2147483647; const D = Date, base = +new D('2027-01-02T12:00:00Z'), st = window.setTimeout.bind(window), si = window.setInterval.bind(window), ct = window.clearTimeout.bind(window), ci = window.clearInterval.bind(window); let v = 0, id = 1e6, live = false, raf = [], q = new Map();
    window.Date = class extends D { constructor(...a) { a.length ? super(...a) : super(base + v); } static now() { return base + v; } }; performance.now = () => v; window.requestAnimationFrame = f => { raf.push(f); return raf.length; }; window.cancelAnimationFrame = () => {};
    window.setTimeout = (f, ms = 0, ...a) => live ? (q.set(++id, { t: v + ms, f: () => f(...a) }), id) : st(f, ms, ...a); window.setInterval = (f, ms, ...a) => live ? (q.set(++id, { t: v + ms, f: () => f(...a), every: ms }), id) : si(f, ms, ...a); window.clearTimeout = window.clearInterval = i => { q.delete(i); ct(i); ci(i); };
    window.CLOCK = { live() { live = true; }, move(ms) { const to = v + ms; for (let n = 0; n < 500; n++) { let k = null; for (const [i, c] of q) if (c.t <= to + 1e-6 && (k === null || c.t < q.get(k).t)) k = i; if (k === null) break; const c = q.get(k); v = Math.max(v, c.t); if (c.every) c.t += c.every; else q.delete(k); c.f(); } v = to; raf.splice(0).forEach(f => f(v)); } };
  });
  await p.goto(o.U + '/'); await p.evaluate(() => getAnswers()); await p.waitForFunction('!!gym', null, { polling: 50 }).catch(async e => { console.error(await p.evaluate(() => [String(gym), !!kitbag, cur.s])); throw e; });
  await p.evaluate(() => gym.finish()); await p.addStyleTag({ path: __dirname + '/game.css' }); await p.addScriptTag({ path: __dirname + '/c.js' }); await p.evaluate(async () => { await document.fonts.load('900 20px Londrina'); await document.fonts.load('600 20px Figtree'); CLOCK.live(); setup(); });
  const t = await L.film(o, `${process.env.OUT || __dirname + "/out"}/c${times ? '' : '.mp4'}`, { only: times && times.split(',').map(Number), fps: +fps || 60 }); console.log('c', t, 's', await p.evaluate(() => JSON.stringify([window.LEFT, window.FINAL]))); await o.done();
})().catch(e => { console.error(e); process.exit(1); });
