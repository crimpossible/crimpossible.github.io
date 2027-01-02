// 4. Which one scores 100? Three answers from the first frame, time to read and choose, then the lowest, the middle and the 100.
const ID = 413, A = [['A', 'Empty fridge', 4], ['B', 'Cat', 5], ['C', 'Dog', 3]]; window.setup = async () => {
  if (promptOf(BANK, ID).q !== "Name something you'd see in a climber's home.") throw Error('the prompt has changed'); END = 12;
  const g = window.g = await gymAt(0, 360, wear({ cut: 'Flannel over tee', print: 0, top: 'Berry', top2: 'Cream', top3: 'Mustard', fit: 'Rolled jeans', legs: 'Denim', hair: 'Long', hairc: 1, skin: 0, hat: 'Bucket hat', shoe: 'Lace-up', shoes: 'Chestnut' })), GAP = { x: 0, y: 325, w: 310, h: 235 };
  wall(g, [1, 2], 21); g.look('climb', GAP, []); Object.assign(g.cam2, { h: .68, lean: -.25, dx: -.3, dy: .5 }); warm(1); answer(g, 3); warm(.45); // the film starts with them on the move
  let title = put('Which one scores 100?', { x: 10, y: 77, px: 36, t: 'k', slap: false }), q = ['Name something you’d see', 'in a climber’s home.'].map((w, i) => put(w, { x: 10, y: 127 + i * 30, px: 23, slap: false })), rows = {};
  const row = ([l, w], i, t) => { off(rows[l]); rows[l] = [put(l, { x: 10, y: 192 + i * 47, px: 33, t: t ?? 'k', slap: false }), put(w, { x: 55, y: 192 + i * 47, px: 33, t: t ?? 'w', slap: false })]; }; A.forEach((a, i) => row(a, i)); push(g, { h: .62, dy: .58 }, 4.5);
  const dip = () => { if (T > 3.2) throw Error('too busy to chalk up'); if (g.sim.chalk()) { LOG.push('chalk ' + T.toFixed(2)); snd('chalk'); } else at(T + .05, dip); }; at(2.1, dip);
  at(2.9, () => { off(title); title = put('A, B or C?', { x: 10, y: 77, px: 36, t: 'k' }); snd('tap'); }); for (const t of [3.6, 4.3]) at(t, () => snd('tick', 1));
  const go = (t, i, before, skip) => at(t, () => { const [l, w, tier] = A[i], p = worth(ID, w, tier).p; if (before) { wall(g, before, 21); Object.assign(g.cam2, { dy: .3, dx: -.1 }); warm(.1); }
    const k = answer(g, tier, { land: () => push(g, tier === 5 ? { k, on: 1, hold: 1.1, side: .35, up: .1, hy: .1 } : { k, on: 1, hold: 1.9 }, .4), hand: () => {
      if (tier < 5) { row(A[i], i, tier); rows[l].push(put('+' + p, { x: rows[l][1].getBoundingClientRect().right + 4, y: 192 + i * 47, px: 33, t: tier, from: 1.3 })); return; }
      off(title, Object.values(rows).flat()); rows = { B: [put('B', { x: 10, y: 193, px: 62, t: tier, slap: false }), put(w, { x: 74, y: 193, px: 62, t: tier, slap: false }), put(`+${p} points`, { x: 10, y: 267, px: 54, t: tier, from: 1.15 })] }; } }); warm(skip); });
  go(4.8, 2, null, 0); go(6.5, 0, [1, 2, 3, 3], .2); go(8.1, 1, [1, 2, 3, 3, 4], .15);
  at(10.9, () => { off(q, Object.values(rows).flat()); put('7 questions a day', { x: 10, y: 80, px: 42, t: 'k' }); put('crimpossible.github.io', { x: 10, y: 138, px: 29, wait: .1 }); snd('tap'); push(g, { on: 0, h: .7, dx: 0, dy: .2 }, 1.1); });
};
