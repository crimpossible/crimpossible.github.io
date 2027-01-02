// 4. Which one scores 100? Three answers from the first frame, time to read and choose, then the lowest, the middle and the 100.
const ID = 413, A = [['A', 'Empty fridge', 4], ['B', 'Cat', 5], ['C', 'Dog', 3]]; window.setup = async () => {
  if (promptOf(BANK, ID).q !== "Name something you'd see in a climber's home.") throw Error('the prompt has changed'); END = 99;
  const g = window.g = await gymAt(0, 360, wear({ cut: 'Flannel over tee', print: 0, top: 'Berry', top2: 'Cream', top3: 'Mustard', fit: 'Rolled jeans', legs: 'Denim', hair: 'Long', hairc: 1, skin: 0, hat: 'Bucket hat', shoe: 'Lace-up', shoes: 'Chestnut' })), GAP = { x: 0, y: 325, w: 310, h: 235 };
  wall(g, [1, 2], 21); g.look('climb', GAP, []); Object.assign(g.cam2, { h: .68, lean: -.25, dx: -.3, dy: .5 }); warm(1); answer(g, 3); warm(.7); // the film starts with them on the move
  let title = put('Which one scores 100?', { x: 10, y: 77, px: 36, t: 'k', slap: false }), q = ['Name something you’d see', 'in a climber’s home.'].map((w, i) => put(w, { x: 10, y: 127 + i * 30, px: 23, slap: false })), rows = {};
  const row = ([l, w], i, t) => { off(rows[l]); rows[l] = [put(l, { x: 10, y: 192 + i * 47, px: 33, t: t ?? 'k', slap: false }), put(w, { x: 55, y: 192 + i * 47, px: 33, t: t ?? 'w', slap: false })]; }; A.forEach((a, i) => row(a, i)); push(g, { h: .58, dy: .5, lean: .2 }, 4.2);
  const idle = (f, k) => { const go = () => { if (T > 2.6) throw Error('too busy to ' + k); if (g.sim[f]()) { LOG.push(k + ' ' + T.toFixed(2)); if (f === 'chalk') snd('chalk'); } else at(T + .05, go); }; return go; }; at(.9, idle('chalk', 'chalk up'));
  let n; for (const i of [3, 2, 1]) at(4 - i * .75, () => { off(n); n = put(String(i), { x: 218, y: 242, t: 'k', px: 66, from: 1.25 }); snd('tick', 4 - i); });
  const pts = (i, px = 36) => { const [l, w, tier] = A[i]; row(A[i], i, tier); rows[l].push(put('+' + worth(ID, w, tier).p, { x: rows[l][1].getBoundingClientRect().right + 4, y: 192 + i * 47, px, t: tier, from: 1.1 })); };
  at(2.45, () => { const k = answer(g, 3, { land: () => push(g, { k, on: 1, hold: 2 }, .4), hand: () => { off(n); pts(2); } }); });
  at(4.75, () => { off(title); title = put('A or B?', { x: 10, y: 77, px: 36, t: 'k', from: 1.2 }); snd('tap'); wall(g, [1, 2, 3, 3], 21); Object.assign(g.cam2, { h: .6, dy: .3, dx: -.1, lean: .05 }); warm(.1); });
  // one reach settles both: the 100 is named as the hand arrives, the 70 just behind it, so neither gives the other away
  at(4.75, () => { const k = answer(g, 5, { land: () => push(g, { k, on: 1, hold: 1.25, side: .35, up: .1, hy: .1 }, .4), hand: () => { off(title); title = null; pts(1); const t = T; at(t + .25, () => { pts(0, 33); snd('tap'); });
    at(t + .95, () => { off(q, Object.values(rows).flat()); rows = { B: [put('Cat', { x: 10, y: 77, px: 62, t: 5, slap: false }), put('+100', { x: 136, y: 77, px: 62, t: 5, slap: false })] }; snd('tap'); q = ['Rarer answer,', 'more points'].map((w, i) => put(w, { x: 10, y: 156 + i * 55, px: 50, t: 'k', from: 1.05 })); push(g, { hold: 1.05 }, 1.6); });
    at(t + 2.75, () => { off(q, rows.B); put('Did you', { x: 10, y: 78, px: 66, slap: false }); put('get it?', { x: 10, y: 154, px: 66, from: 1.1 }); put('crimpossible.github.io', { x: 10, y: 234, px: 25, wait: .15 }); snd('tap'); push(g, { on: 0, h: .7, dx: 0, dy: .45 }, 1.1); END = T + 1.5; }); } }); warm(.3); });
};
