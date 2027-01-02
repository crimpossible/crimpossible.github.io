// B. The rule: the same prompt and the same wall, two answers side by side, twice.
const ID = 206; window.setup = async () => {
  if (promptOf(BANK, ID).q !== 'Name a reason someone might fall off a climb.') throw Error('the prompt has changed'); END = 10.1;
  const L = window.L = await gymAt(0, 179), R = window.R = await gymAt(181, 179), cut = document.createElement('div'); cut.className = 'cut'; cut.style.left = '178px'; $('#gyms').append(cut);
  const X = new Map([[L, 8], [R, 185]]), up = new Map([[L, []], [R, []]]); let q;
  const ask = () => ['Name a reason someone', 'might fall off a climb.'].map((w, i) => put(w, { x: 8, y: 77 + i * 31, px: 24, slap: false }));
  const say = (g, lines) => { off(up.get(g)); up.set(g, lines.map((w, i) => put(w, { x: X.get(g), y: 142 + i * 46, px: 40, slap: false }))); };
  const go = (g, lines, tier, close) => { const w = worth(ID, lines.join(' '), tier), k = answer(g, tier, { land: () => push(g, { k, on: 1, ...close }, .45), hand: () => { off(up.get(g)); up.set(g, [...lines.map((w, i) => put(w, { x: X.get(g), y: 142 + i * 46, px: 40, t: tier, slap: false })), put(`+${w.p}`, { x: X.get(g), y: 142 + lines.length * 46, px: 54, t: tier, from: 1.25 })]); } }); };
  const round = tiers => { for (const g of [L, R]) { wall(g, tiers, 5); g.look('climb', g === L ? { x: 0, y: 290, w: 179, h: 280 } : { x: 0, y: 285, w: 128, h: 250 }, []); // the right half sits left of TikTok's buttons
    g.cam2.h = g === L ? .68 : .5; } warm(.4); };
  round([2, 3]); say(L, ['Sweaty', 'hands']); say(R, ['Hiccups']); q = ask(); go(L, ['Sweaty', 'hands'], 1, { hold: 2.28 }); warm(.3); // the film starts with both of them on the move
  go(R, ['Hiccups'], 4, { hold: 1.73 }); warm(.15);
  at(1.8, () => { push(L, { hold: 2.1 }, 1.5); push(R, { hold: 1.6 }, 1.5); /* the two halves at the same scale, so the small hold looks as small as it is */ });
  at(3.3, () => { round([2, 3, 1]); say(L, ['Tired']); say(R, ['Phone', 'rang']); snd('tap'); go(L, ['Tired'], 1, { hold: 1.8 }); });
  at(3.7, () => go(R, ['Phone', 'rang'], 5, { hold: 1.25, side: .1, up: .1 }));
  at(5.9, () => { // the rule gets the screen: the prompt goes, and the two answers step down
    push(R, { hold: 1.1 }, 2.3); push(L, { hold: 1.5 }, 2.3); off(q, up.get(L), up.get(R)); q = []; ['Rarer answer,', 'harder hold,', 'more points'].forEach((w, i) => at(5.9 + i * .35, () => { q.push(put(w, { x: 8, y: 77 + i * 53, px: 48, t: 'k' })); snd('tap'); }));
    for (const [g, w, p, t] of [[L, 'Tired', 10, 1], [R, 'Phone rang', 100, 5]]) up.set(g, [put(w, { x: X.get(g), y: 241, px: 23, t, slap: false }), put('+' + p, { x: X.get(g), y: 272, px: 25, t, slap: false })]); });
  at(8.2, () => { off(q, up.get(L), up.get(R)); cut.remove(); R.cv.remove(); gyms.splice(1, 1); L.cv.style.width = '360px'; wall(L, [2, 3, 1, 4], 5); L.look('climb', { x: 0, y: 262, w: 330, h: 300 }, []); Object.assign(L.cam2, { h: .7, dy: .2 }); warm(.1); answer(L, 5); put('7 questions a day', { x: 10, y: 80, px: 42, t: 'k' }); put('crimpossible.github.io', { x: 10, y: 138, px: 29, wait: .1 }); snd('tap'); });
};
