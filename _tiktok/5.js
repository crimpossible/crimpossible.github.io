// 5. Does it count? Four strange answers to one prompt, typed one after another, each a little quicker than the last.
const ID = 418; window.setup = async () => {
  const p = promptOf(BANK, ID); if (p.q !== "Name something that would ruin a day's climbing outdoors.") throw Error('the prompt has changed'); END = 10.4;
  if (!judge(BANK, p, 'ice cream').out) throw Error('ice cream isn’t turned down'); // on the bank's own list of what doesn't count, so the game says no without asking its checker
  const g = window.g = await gymAt(0, 360, wear({ cut: 'T-shirt', print: 'Tie-dye', top: 'Sunflower', top2: 'Hot pink', top3: 'Aqua', fit: 'Wide-legs', lprint: 'Patchwork', legs: 'Denim', legs2: 'Cream', legs3: 'Terracotta', hair: 'Curls', hairc: 0, skin: 2, build: 1 }));
  const cut = before => { wall(g, before, 33); g.look('climb', { x: 0, y: 290, w: 310, h: 270 }, []); Object.assign(g.cam2, { h: .66, lean: .28 }); };
  const box = document.createElement('div'); box.className = 'box'; box.textContent = 'Cows'; $('#top').append(box); let q = ['Name something that would ruin', 'a day’s climbing outdoors.'].map((w, i) => put(w, { x: 10, y: 77 + i * 32, px: 24, slap: false }));
  let v; const ask = slap => { off(v); v = put('Does it count?', { x: 10, y: 212, px: 54, t: 'k', from: 1.02, ...slap }); };
  const yes = (text, tier) => { off(v); v = put(`+${worth(ID, text, tier).p} points`, { x: 10, y: 210, px: 60, t: tier, from: 1.12 }); };
  // film only: the picture goes grey, the word is struck out and the climber misses. In the game itself it says no and buzzes
  const no = () => { off(v); box.classList.add('no'); v = ['Doesn’t', 'count'].map((w, i) => put(w, { x: 10, y: 208 + i * 72, px: 68, t: 0, from: 1.12 })); snd('fail'); snd('thud'); g.cv.style.filter = 'grayscale(.85) brightness(.66)';
    for (const e of [g.cv, $('#top')]) play(e, [0, -14, 13, -11, 9, -6, 4, 0].map(x => ({ transform: `translateX(${x}px) scale(${x && e === g.cv ? 1.1 : 1})` })), { duration: 480 }); };
  const go = (text, tier, hand) => { const k = answer(g, tier, { land: () => tier ? push(g, { k, on: 1, hold: tier === 5 ? 1.3 : 1.7, side: -.2 }, .3) : (push(g, { h: .6, dy: .42, dx: -.12 }, .3), no()), hand: () => { if (tier) { if (!box.dataset.done) throw Error(text + ' is caught before it’s typed'); yes(text, tier); hand && hand(); } } }); };
  // t: a new shot. beat: how long "Does it count?" hangs there before the answer. skip: how far into the move the shot starts
  const shot = (t, text, tier, before, gap, skip, wait, hand) => { at(t, () => { off(v); v = null; box.className = 'box'; box.textContent = ''; box.dataset.done = ''; g.cv.style.filter = ''; cut(before); warm(.1); if (!wait) { go(text, tier, hand); warm(skip); } }); if (wait) at(t + wait, () => go(text, tier, hand));
    for (let i = 1; i <= text.length; i++) at(t + i * gap, () => { box.textContent = text.slice(0, i); snd('key'); if (i === text.length) { box.dataset.done = 1; ask(); } }); };
  cut([1, 3]); warm(1); box.dataset.done = 1; ask({ slap: false }); go('Cows', 4); warm(.12); // the film starts with the word in the box and the climber on the move
  shot(2.1, 'Ice cream', 0, [1, 3, 2, 4], .04, 0, .75); shot(4.35, 'Two left shoes', 5, [1, 3, 2, 4], .038, .2, 0); shot(6.05, 'Goat eating your lunch', 5, [1, 3, 2, 4, 5], .038, .15, 0, () => at(T + .55, () => { off(q); q = ['Rarer answer,', 'more points'].map((w, i) => put(w, { x: 10, y: 77 + i * 53, px: 48, t: 'k', from: 1.05 })); box.style.top = '186px'; off(v); v = put('+100 points', { x: 10, y: 246, px: 50, t: 5, slap: false }); snd('tap'); push(g, { hold: 1.1 }, 1.6); }));
  at(9.5, () => { $('#top').replaceChildren(); put('7 questions a day', { x: 10, y: 80, px: 42, t: 'k', slap: false }); put('crimpossible.github.io', { x: 10, y: 138, px: 29, slap: false }); snd('tap'); push(g, { on: 0, h: .7 }, 1); });
};
