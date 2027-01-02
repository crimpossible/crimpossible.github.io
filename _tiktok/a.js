// A. Play along: she slips, you get three seconds, then three answers and three holds.
const ID = 518; window.setup = async () => {
  if (promptOf(BANK, ID).q !== "Name something you say or think when you're scared on a wall.") throw Error('the prompt has changed'); END = 13;
  const g = window.g = await gymAt(0, 360); wall(g, [2, 3], 8, 8); g.look('climb', { x: 0, y: 262, w: 330, h: 300 }, []); g.cam2.h = .62; g.cam2.dy = .1; warm(1);
  let q = [], n, got = []; answer(g, 0); warm(.66); // the film starts as her hand misses
  at(0, () => { q = ['Name something you', 'say or think when you’re', 'scared on a wall.'].map((w, i) => put(w, { x: 10, y: 78 + i * 44, px: 32, slap: false })); n = put('3', { x: 10, y: 216, t: 'k', px: 92, from: 1.15 }); snd('tick', 1); push(g, { h: .56 }, 3); });
  for (const i of [2, 1]) at(3 - i, () => { off(n); n = put(String(i), { x: 10, y: 216, t: 'k', px: 92, from: 1.35 }); snd('tick', 4 - i); });
  const dip = () => { if (T > 2.2) throw Error('too busy to chalk up'); if (g.sim.chalk()) { LOG.push('chalk ' + T.toFixed(2)); snd('chalk'); } else at(T + .05, dip); }; at(1.4, dip);
  at(2.95, () => { off(n, q); q = ['Name something you say or think', 'when you’re scared on a wall.'].map((w, i) => put(w, { x: 10, y: 77 + i * 31, px: 22, slap: false })); push(g, { h: .78, dy: 0 }, .6); });
  const go = (t, text, tier, before, close) => { const w = worth(ID, text, tier), said = text.replace("'", '’'); at(t, () => { off(got); got = [put(said, { x: 10, y: 143, px: 38 })]; snd('tap'); if (before) { wall(g, before, 8, 8); warm(.1); }
    const k = answer(g, tier, { land: () => close && push(g, { k, on: 1, hold: 1.1, side: .35, up: .1, hy: .1 }, .4), hand: () => { off(got); got = [put(said, { x: 10, y: 143, t: tier, px: 38, from: 1.12 }), put(`+${w.p} points`, { x: 10, y: 193, t: tier, px: 46, from: 1.3 })]; if (close) got.push(put('Rarer answer, harder hold', { x: 10, y: 254, px: 28, wait: .35 })); else push(g, { k, on: 1, hold: 2.1 }, .45); } }); }); };
  go(3, "Don't look down", 1); go(5.35, 'Why am I doing this', 2, [2, 3, 0, 1]); go(7.25, 'I left the oven on', 5, [2, 3, 0, 1, 2], 1);
  at(10.2, () => { off(got, q); got = [put('7 questions a day', { x: 10, y: 80, px: 40, t: 'k' }), put('25 seconds each', { x: 10, y: 134, px: 40, t: 'k', wait: .1 })]; snd('tap'); push(g, { on: 0, h: .7 }, .5); });
  at(11.4, () => { off(got); got = [put('What did', { x: 10, y: 80, px: 66, from: 1.15 }), put('you say?', { x: 10, y: 156, px: 66, from: 1.15 }), put('crimpossible.github.io', { x: 10, y: 236, px: 25, wait: .1 })]; snd('tap'); push(g, { dy: .45 }, .01); answer(g, 1); });
};
