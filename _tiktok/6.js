// 6. First session v ten years in: the same prompt, two rounds, and the second goes the other way.
const ID = 402; window.setup = async () => {
  if (promptOf(BANK, ID).q !== 'Name something that annoys climbers at the gym.') throw Error('the prompt has changed'); END = 11.8;
  const L = window.L = await gymAt(0, 179, wear({ cut: 'Zip hoodie', print: 0, top: 'Lavender', top2: 'Cream', top3: 'Blush', fit: 'Shorts over leggings', legs: 'Blush', legs2: 'Lavender', hair: 'Bun', hairc: 5, skin: 4, bag: 'Strawberry', shoe: 'Velcro', shoes: 'Mint' }));
  const R = window.R = await gymAt(181, 179, wear({ cut: 'Vest', print: 'Basecamp 92', top: 'Amethyst', top2: 'Acid lime', top3: 'Hot pink', fit: 'Leggings', lprint: 'Bolt', legs: 'Teal', hair: 'Long', hairc: 3, skin: 1, hat: 'Bandana', shoe: 'High-top', bag: 'Canyon weave' })), cut = document.createElement('div'); cut.className = 'cut'; cut.style.left = '178px'; $('#gyms').append(cut);
  const X = new Map([[L, 8], [R, 185]]), up = new Map([[L, []], [R, []]]), pts = new Map([[L, 0], [R, 0]]);
  ['Name something that', 'annoys climbers at the gym.'].forEach((w, i) => put(w, { x: 8, y: 77 + i * 31, px: 24, slap: false })); const who = [put('First session', { x: 8, y: 142, px: 27, t: 'k', slap: false }), put('Ten years in', { x: 185, y: 142, px: 27, t: 'k', slap: false })];
  const words = (g, l, t) => l.map((w, i) => put(w, { x: X.get(g), y: 180 + i * 42, px: 36, t, slap: false })), say = (g, l) => { off(up.get(g)); up.set(g, words(g, l)); };
  const go = (g, l, tier, close, skip = 0) => { const p = worth(ID, l.join(' '), tier).p, k = answer(g, tier, { land: () => push(g, { k, on: 1, ...close }, .45), hand: () => { off(up.get(g)); pts.set(g, pts.get(g) + p); up.set(g, [...words(g, l, tier), put('+' + p, { x: X.get(g), y: 264, px: 46, t: tier, from: 1.2 })]); } }); };
  const round = tiers => { for (const g of [L, R]) { wall(g, tiers, 12); g.look('climb', g === L ? { x: 0, y: 312, w: 179, h: 250 } : { x: 0, y: 312, w: 122, h: 230 }, []); Object.assign(g.cam2, { h: g === L ? .62 : .5, lean: g === L ? .2 : 0 }); } warm(.4); };
  const E1 = { hold: 2.2 }, MONO = { hold: 1.4 }, MONOR = { hold: 1.3, side: .1, up: .1 };
  round([1, 3]); say(L, ['Smelly', 'feet']); say(R, ['Café', 'closed']); answer(L, 1); answer(R, 1); warm(.45); // the film starts with both of them on the move
  at(1.5, () => go(L, ['Smelly', 'feet'], 2, E1)); at(2.3, () => go(R, ['Café', 'closed'], 5, MONOR));
  at(5, () => { round([1, 3, 1]); say(L, ['Rental', 'shoes']); say(R, ['Wrong', 'grades']); snd('tap'); }); at(5.5, () => go(R, ['Wrong', 'grades'], 2, { hold: 2.2 })); at(6.3, () => go(L, ['Rental', 'shoes'], 5, MONO));
  at(9.3, () => { if (pts.get(L) !== 125 || pts.get(R) !== 125) throw Error('not a draw'); $('#top').replaceChildren(); put('It’s a draw', { x: 8, y: 78, px: 64, t: 'k' }); put('125 points each', { x: 8, y: 152, px: 44, wait: .1 }); put('7 questions a day', { x: 8, y: 212, px: 27, wait: .8 }); put('crimpossible.github.io', { x: 8, y: 247, px: 27, wait: .9 }); snd('top'); for (const g of [L, R]) push(g, { on: 0, h: .62, dy: .45, dx: g === R ? -.35 : 0 }, 1.2); });
};
