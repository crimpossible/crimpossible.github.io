// What the review page plays, found by climbing 800 routes. tests/climb.worker.mjs checks each one still comes out the same.
// Whole routes: the route's number, what's caught, what the setter had in mind.
export const ROUTES = {
  plain: [397, [4,2,4,4,4,2,2], 'Plain', 'Nothing special asked for, so it should look plain.'],
  balance: [156, [5,1,1,3,5,1,2], 'Balance', 'Lone footholds, and holds on the wrong side of the last one.'],
  reachy: [706, [4,3,3,5,5,3,4], 'Long reaches', 'Holds far apart, with footholds on both sides.'],
  sideways: [448, [4,5,4,3,3,5,2], 'Going sideways', 'The holds go out to the side, then back.'],
  steps: [586, [2,5,3,1,5,3,5], 'High feet', 'Few footholds, and some of them up by the hips.'],
  jump: [771, [4,2,1,4,5,3,2], 'One big gap', 'A gap too far to reach, with good holds at both ends.'],
  small: [771, [4,2,5,4,5,3,2], 'The same gap, on a mono', 'Too poor to jump for, so a small edge and a foothold go on.']
};
// Single moves: [the route's number, what's been caught so far, what's caught next]. Every one is a place where that move is the best way up by itself.
export const PLACES = {
  heel: [[238,[2,3,4,4,3],3],[214,[5,3,2,3],2],[711,[1,3,4,3,5],1]],
  drop: [[468,[4,5,5,5,3],4],[42,[3,2,3,2,4,3],4],[706,[4,3,3,5,5,3],4]],
  backstep: [[322,[2,3,3],3],[178,[3,4,2,3,3],5],[292,[5,3,4,4,4,3],4]],
  flag: [[709,[2,5],3],[298,[5,2],1],[531,[5,1,3,3,5,5],4]],
  inside: [[496,[2,1,3,1],5],[239,[1,2,4,3,2],5],[380,[2,4,2,0,5],5]],
  outside: [[535,[2,2,2,0],5],[233,[5,3],3],[126,[3,2,2],5]],
  high: [[64,[1,5,4,1],2],[63,[2,1],4],[304,[5,1],3]],
  smear: [[250,[2,1,3,0],4]],
  static: [[753,[3,1,1,4,3],5],[296,[2,4,1,4,5,4],5],[797,[4,1],3]],
  lock: [[541,[2,1,5],4],[372,[3,2,2],3],[315,[2,5,0,1,0],1]],
  cross: [[451,[2,2],5],[688,[3,2,2],5],[295,[2,5,5,0,2],4]],
  match: [[358,[4,1,3,3,3],2],[758,[4,1,2,2,3],3],[129,[1,4,3],1]],
  bump: [[20,[5,4,2,3],3],[338,[4,2,3,1,3],3],[574,[2,2,5,3],2]],
  via: [[132,[4,1,4,2],4],[619,[2,2,3],5],[436,[3,2,1,5],5]],
  side: [[282,[2,4,2,3,4,1],2],[404,[3,5,1,4,2,1],1],[75,[3,4,1,2,3,2],2]],
  gaston: [[284,[1,1,2,1],2],[667,[5,3,1],4],[439,[1,4],1]],
  under: [[472,[5,1],1],[771,[4,2,1],4],[764,[5,4],4]],
  dead: [[188,[5,4,5,4,3,2],4],[10,[3,5,1],1],[248,[4,3,2],1]],
  lunge: [[96,[1,2],4],[757,[5,2,2,4],4],[764,[5,4,4],4]],
  dyno: [[771,[4,2],1],[284,[1,1,2],1],[57,[2,2,2],1]],
  slap: [[280,[4,1],0],[230,[3,1,1],0],[360,[2,4,5,0,1],0]],
  barn: [[435,[4,3,1],0],[665,[1,5,0,1,1,1],0],[560,[2,1],0]],
  pop: [[400,[1,4,4],0],[35,[4,4,0,1,5,4],0],[465,[1,3,4,0],0]],
  short: [[345,[4,5,1],0],[555,[1,1,4],0],[685,[1,5,4],0]]
};
