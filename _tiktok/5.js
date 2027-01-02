// 5. Does it count? Four strange answers to one prompt, typed one after another, each a little quicker than the last.
const ID = 418; window.setup = async () => {
  const p = promptOf(BANK, ID); if (p.q !== "Name something that would ruin a day's climbing outdoors.") throw Error('the prompt has changed'); END = 11.7;
  if (!judge(BANK, p, 'ice cream').out) throw Error('ice cream isn’t turned down'); // on the bank's own list of what doesn't count, so the game says no without asking its checker
  const g = window.g = await gymAt(0, 360, wear({ cut: 'T-shirt', print: 'Tie-dye', top: 'Sunflower', top2: 'Hot pink', top3: 'Aqua', fit: 'Wide-legs', lprint: 'Patchwork', legs: 'Denim', legs2: 'Cream', legs3: 'Terracotta', hair: 'Short', hairc: 2, skin: 2, build: 1 }));
  const cut = before => { wall(g, before, 33); g.look('climb', { x: 0, y: 290, w: 310, h: 270 }, []); Object.assign(g.cam2, { h: .66, lean: .28 }); };
  cut([1, 3]); warm(1); answer(g, 2); warm(.45); push(g, { h: .6 }, 2.5); // the film starts with them on the move
  const box = document.createElement('div'); box.className = 'box empty'; box.textContent = 'Your answer'; $('#top').append(box); ['Name something that would ruin', 'a day’s climbing outdoors.'].forEach((w, i) => put(w, { x: 10, y: 77 + i * 32, px: 24, slap: false }));
  let v = put('Does it count?', { x: 10, y: 212, px: 54, t: 'k', slap: false });
  // ask: seconds after t that the climber starts to move. The word is always finished before the hold lands. skip: how far into the move a new shot starts
  const go = (t, text, tier, before, gap, ask, skip = 0) => { let typed = false; for (let i = 1; i <= text.length; i++) at(t + i * gap, () => { box.className = 'box'; box.textContent = text.slice(0, i); typed = i === text.length; snd('key'); });
    if (before) at(t, () => { off(v); box.className = 'box empty'; box.textContent = 'Your answer'; cut(before); warm(.1); });
    at(t + ask, () => { const show = tier ? () => { off(v); v = put(`+${worth(ID, text, tier).p} points`, { x: 10, y: 210, px: 60, t: tier, from: 1.12 }); } : () => { off(v); v = put('Doesn’t count', { x: 10, y: 210, px: 52, t: 0, from: 1.05 }); snd('no'); play(box, [0, -11, 10, -8, 6, -3, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 420 }); };
      const k = answer(g, tier, { land: () => { if (!typed) throw Error(text + ' lands before it’s typed'); if (tier) push(g, { k, on: 1, hold: tier === 5 ? 1.3 : 1.7, side: -.2 }, .3); else show(); }, hand: () => tier && show() }); warm(skip); }); };
  go(1.9, 'Cows', 4, null, .11, .4); go(4.6, 'Ice cream', 0, [1, 3, 2, 4], .05, .35); go(6.2, 'Two left shoes', 5, [1, 3, 2, 4], .032, 0, .3); go(7.9, 'Goat eating your lunch', 5, [1, 3, 2, 4, 5], .018, 0, .4);
  at(10.4, () => { $('#top').replaceChildren(); put('7 questions a day', { x: 10, y: 80, px: 42, t: 'k' }); put('crimpossible.github.io', { x: 10, y: 138, px: 29, wait: .1 }); snd('tap'); push(g, { on: 0, h: .7 }, 1.2); });
};
