// What the pages load. makeScene() has the same shape as the game's own, so the real game can be photographed with the draft in it.
import { makeStage } from './scene.js';
import B from './look-b.js';
import { NAMES, MISS } from './route.mjs';
import { ROUTES, PLACES } from './places.mjs';
import { HOLD, CHIP } from './shapes.js'; import { makeRig, loadBin } from './rig.js'; export { HOLD, CHIP, makeRig, loadBin }; // for tests/skin.mjs
export { makeStage, B, NAMES, MISS, ROUTES, PLACES };
export function makeScene(cv, look, on) {
  const wait = [], sim = { busy: false, i: -1, step() {}, top() {}, answer() {}, tiers: [] }; let st = null; const get = f => fetch((window.DRAFT_FILES || '/draft-files/') + f).then(r => { if (!r.ok) throw Error(f); return r.arrayBuffer(); }), call = k => (...a) => { if (st) return st[k](...a); wait.push([k, a]); return k === 'where' ? [0, 0] : k === 'more' ? 0 : undefined; };
  const api = { get sim() { return st ? st.sim : sim; } }; for (const k of ['load', 'look', 'put', 'wear', 'turn', 'chalk', 'jug', 'still', 'tick', 'scale', 'snap', 'info', 'dispose', 'where']) api[k] = call(k); api.more = () => 0; api.softer = () => (st ? st.softer() : false);
  api.assets = makeStage(cv, B, get, on).then(async s => { await s.ready(); await s.finish(); st = s; api.st = s; for (const [k, a] of wait) if (k !== 'tick' && k !== 'softer') s[k](...a); wait.length = 0; }); api.assets.catch(e => console.error('stage', e.message, e.stack)); return api;
}
