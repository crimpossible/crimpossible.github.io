// B. The rule: the same prompt and the same wall, two answers side by side, twice.
const ID = 206; window.setup = async () => {
  if (promptOf(BANK, ID).q !== 'Name a reason someone might fall off a climb.') throw Error('the prompt has changed'); END = 10.1;
  const L = window.L = await gymAt(0, 179), R = window.R = await gymAt(181, 179), cut = document.createElement('div'); cut.className = 'cut'; cut.style.left = '178px'; $('#gyms').append(cut);
  const X = new Map([[L, 8], [R, 185]]), up = new Map([[L, []], [R, []]]); let q;
  const ask = () => ['Name a reason someone', 'might fall off a climb.'].map((w, i) => put(w, { x: 8, y: 77 + i * 31, px: 24, slap: false }));
  const say = (g, lines) => { off(up.get(g)); up.set(g, lines.map((w, i) => put(w, { x: X.get(g), y: 142 + i * 46, px: 40, slap: false }))); };
  const go = (g, lines, tier, close) => { const w = worth(ID, lines.join(' '), tier), k = answer(g, tier, { land: () => push(g, { k, on: 1, ...close }, .45), hand: () => { off(up.get(g)); up.set(g, [...lines.map((w, i) => put(w, { x: X.get(g), y: 142 + i * 46, px: 40, t: tier, slap: false })), put(`+${w.p}`, { x: X.get(g), y: 142 + lines.length * 46, px: 54, t: tier, from: 1.5 })]); } }); };
  const round = tiers => { for (const g of [L, R]) { wall(g, tiers, 5); g.look('climb', { x: 0, y: 290, w: 179, h: 280 }, []); g.cam2.h = .68; } warm(.4); };
  round([2, 3]); say(L, ['Sweaty', 'hands']); say(R, ['Hiccups']); q = ask(); go(L, ['Sweaty', 'hands'], 1, { hold: 1.7 }); warm(.3); // the film starts with both of them on the move
  go(R, ['Hiccups'], 4, { hold: 1.7 }); warm(.15);
  at(1.8, () => { push(L, { hold: 1.5 }, 1.5); push(R, { hold: 1.5 }, 1.5); });
  at(3.3, () => { round([2, 3, 1]); say(L, ['Tired']); say(R, ['Phone', 'rang']); snd('tap'); go(L, ['Tired'], 1, { hold: 1.7 }); });
  at(3.7, () => go(R, ['Phone', 'rang'], 5, { hold: 1.0, side: .35, up: .1 }));
  at(5.9, () => { push(R, { hold: .88, side: .15 }, 2.3); push(L, { hold: 1.5 }, 2.3); off(q); q = [put('Rarer answer, harder hold,', { x: 8, y: 77, px: 25, t: 'k' }), put('more points', { x: 8, y: 109, px: 25, t: 'k', wait: .35 })]; snd('tap'); });
  at(8.2, () => { off(q, up.get(L), up.get(R)); cut.remove(); R.cv.remove(); gyms.splice(1, 1); L.cv.style.width = '360px'; wall(L, [2, 3, 1, 4], 5); L.look('climb', { x: 0, y: 262, w: 330, h: 300 }, []); Object.assign(L.cam2, { h: .7, dy: .2 }); warm(.1); answer(L, 5); put('7 questions a day', { x: 10, y: 80, px: 42, t: 'k', from: 1.15 }); put('crimpossible.github.io', { x: 10, y: 138, px: 29, wait: .1 }); snd('tap'); });
};
