// What the pages load. makeScene() has the same shape as the game's own, so the real game can be photographed with a draft in it.
import { makeStage } from './scene.js';
import A from './look-a.js';
import B from './look-b.js';
import C from './look-c.js';
export const LOOKS = { a: A, b: B, c: C }; export { makeStage };
export function makeScene(cv, look, on) {
  const wait = [], sim = { busy: false, i: -1, step() {}, top() {}, answer() {}, tiers: [] }; let st = null; const get = f => fetch((window.DRAFT_FILES || '/draft-files/') + f).then(r => { if (!r.ok) throw Error(f); return r.arrayBuffer(); }), call = k => (...a) => { if (st) return st[k](...a); wait.push([k, a]); return k === 'where' ? [0, 0] : k === 'more' ? 0 : undefined; };
  const api = { get sim() { return st ? st.sim : sim; } }; for (const k of ['load', 'look', 'put', 'wear', 'turn', 'chalk', 'jug', 'still', 'tick', 'softer', 'scale', 'snap', 'info', 'dispose', 'where', 'more']) api[k] = call(k); api.softer = () => (st ? st.softer() : false);
  api.assets = makeStage(cv, LOOKS[window.DRAFT || 'c'], get, on).then(async s => { await s.ready(); st = s; api.st = s; for (const [k, a] of wait) if (k !== 'tick' && k !== 'softer') s[k](...a); wait.length = 0; }); api.assets.catch(e => console.error('stage', e.message, e.stack)); return api;
}
