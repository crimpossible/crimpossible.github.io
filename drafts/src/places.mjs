// What the review page plays, found by climbing 800 routes. tests/climb.worker.mjs checks each one still comes out the same.
// Whole routes: the route's number, what's caught, what the setter had in mind.
export const ROUTES = {
  plain: [397, [4,2,4,4,4,2,2], 'Plain', 'Nothing special asked for, so it should look plain.'],
  balance: [261, [4,5,1,2,5,5,4], 'Balance', 'Lone footholds, and holds on the wrong side of the last one.'],
  reachy: [706, [4,3,3,5,5,3,4], 'Long reaches', 'Holds far apart, with footholds on both sides.'],
  sideways: [689, [3,1,3,3,2,2,2], 'Going sideways', 'The holds go out to the side, then back.'],
  steps: [586, [2,5,3,1,5,3,5], 'High feet', 'Few footholds, and some of them up by the hips.'],
  jump: [771, [4,2,1,4,5,3,2], 'One big gap', 'A gap too far to reach, with good holds at both ends.'],
  small: [771, [4,2,5,4,5,3,2], 'The same gap, on a mono', 'Too poor to jump for, so a small edge and a foothold go on.']
};
// Single moves: [the route's number, what's been caught so far, what's caught next]. Every one is a place where that move is the best way up by itself.
export const PLACES = {
  heel: [[214,[5,3,2,3],2],[711,[1,3,4,3,5],1],[116,[1,2,4,4,5],3]],
  drop: [[468,[4,5,5,5,3],4],[42,[3,2,3,2,4,3],4],[313,[3,2,5,5,3],5]],
  backstep: [[178,[3,4,2,3,3],5],[128,[2,5,3,2,3],5],[292,[5,3,4,4,4,3],4]],
  flag: [[709,[2,5],3],[579,[3,2],1],[298,[5,2],1]],
  inside: [[391,[3,3,3,2,5],1],[546,[3,1,2],2],[456,[3,2,1],2]],
  outside: [[535,[2,2,2,0],5],[515,[2],2],[678,[1],2]],
  high: [[5,[2,5],3],[16,[3,3,1],3],[27,[5,2],4]],
  smear: [[250,[2,1,3,0],4]],
  static: [[69,[2,5,1,4],2],[753,[3,1,1,4,3],5],[345,[4],5]],
  lock: [[372,[3,2,2],3],[633,[1,2,2],1],[694,[4,5,4,1,2],5]],
  cross: [[49,[3,5,5,2,2,2],3],[95,[2,3,3,1,2,5],5],[104,[5,4,1,5],2]],
  match: [[534,[3,3,3,3],2],[358,[4,1,3,3,3],2],[129,[1,4,3],1]],
  bump: [[782,[1,1,4,4,3],3],[131,[4,2,4,3,5,3],3],[519,[4,3,4,4],2]],
  via: [[2,[4,3,2,2],4],[38,[1,1,2,2],3],[46,[5,3],4]],
  side: [[12,[1,2,5,3,4],2],[45,[1,4,2,1],4],[67,[4,2,5,2],4]],
  gaston: [[10,[3,5,1,1],4],[31,[2,3,5],2],[93,[4,5,3,1,3],1]],
  under: [[53,[5,1,1,1,3,2],4],[208,[5,4,5,1,3],1],[291,[1,4,4,1,5],1]],
  dead: [[10,[3,5,1],1],[248,[4,3,2],1],[764,[5,4,4],4]],
  lunge: [[60,[4,4],2],[757,[5,2,2,4],4],[353,[3,1],2]],
  dyno: [[771,[4,2],1],[284,[1,1,2],1],[57,[2,2,2],1]],
  slap: [[35,[4,4],0],[45,[1,4,2,1,4,3],0],[50,[2,4,5,4],0]],
  barn: [[70,[1,4],0],[85,[5,3,2,4,2,4],0],[130,[5,3,4,1,3],0]],
  pop: [[5,[2,5,3,3,1],0],[30,[2,4,3,5,3],0],[35,[4,4,0,1,5,4],0]],
  short: [[345,[4,5,1],0],[555,[1,1,4],0],[685,[1,5,4],0]]
};
