// node shoot.cjs a                     the whole film → a.mp4
// node shoot.cjs a 0,0.5,3             just those moments → a-00.50.png
const L = require('./lib.cjs'), [name, times, fps] = process.argv.slice(2);
(async () => { const o = await L.open(); await o.p.goto(o.U + '/tk/stage.html'); await o.p.addScriptTag({ url: `/tk/${name}.js` }); await o.p.evaluate(async () => { await document.fonts.load('900 20px Londrina'); await document.fonts.load('600 20px Figtree'); await setup(); });
  const t = await L.film(o, `${process.env.OUT || __dirname + "/out"}/${name}${times ? '' : '.mp4'}`, { only: times && times.split(',').map(Number), fps: +fps || 60 }); console.log(name, t, 's'); await o.done(); })().catch(e => { console.error(e); process.exit(1); });
