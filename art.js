// Crimpossible art: the tape, and flat drawings of the holds, for lists and for browsers that can't show the 3D gym (gym/). Everything is drawn as SVG text. Nobody is drawn here: the climber only exists in 3D.
'use strict';
const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const f1 = v => Math.round(v * 10) / 10;
function blob(rx, ry, seed, n, j) {
  const r = rnd(seed), p = []; r(); let d = '';
  for (let i = 0; i < n; i++) { const a = i / n * 6.283, k = 1 - j / 2 + r() * j; p.push([Math.cos(a) * rx * k, Math.sin(a) * ry * k]); }
  for (let i = 0; i < n; i++) { const [a, b, c, e] = [p[(i - 1 + n) % n], p[i], p[(i + 1) % n], p[(i + 2) % n]]; if (!i) d = 'M' + b.map(f1); d += `C${f1(b[0] + (c[0] - a[0]) / 6)},${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)},${f1(c[1] - (e[1] - b[1]) / 6)} ${c.map(f1)}`; }
  return d + 'Z';
}
// ---- setter's tape: the strips words are written on. t is a tier (0 to 5, so the strip is the colour of that hold), 'w' white or 'k' ink. ----
// Each strip's torn ends are picked from its words, so they're always the same. The ends are cut off with a clip-path, which would cut a focus ring too: put the tape inside the button or link, not on it.
const TORN = [[1, 4, 0, 3, 5, 2, 4], [3, 0, 4, 2, 5, 1, 3], [4, 2, 5, 0, 3, 1, 5], [0, 3, 1, 5, 2, 4, 1]], tornEnd = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 9973; return h % 4; };
const tape = (html, t = 'w', cls = '') => { const words = String(html).replace(/<[^>]*>|&(?=\w+;)\w*/g, ''); return `<span class="tape t${t} e${tornEnd(words)}${cls && ' ' + cls}" style="--n:${words.length}">${html}</span>`; };
let clip = 0;
const HOLD = [null, [34, 24], [15, 31], [33, 19], [23, 8], [13, 13]], INKY = 'stroke="#1b1440" stroke-linejoin="round" stroke-linecap="round"';
// Shadow the way the 3D gym is painted: a flat wash of a darker colour with a few dry brush strokes left in it. k = how strong
const wash = (id, c, k = .8) => `<pattern id="${id}" width="34" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)"><path d="M0,0H34V26H0Z" fill="${c}" opacity="${k}"/><path d="M3,5h15M22,11h10M6,18h9M20,22h12" stroke="${c}" stroke-width="3.4" stroke-linecap="round" opacity="${f1(k * .6)}"/></pattern>`;
// t = tier 1 to 5; 0 is the bolt hole a missed move leaves, or one still waiting for its hold
function hold(t, x, y, s = 1, rot = 0, seed = 7) {
  if (!t) return `<g transform="translate(${f1(x)} ${f1(y)})"><circle r="${f1(6.4 * s)}" fill="#e4e4de" ${INKY} stroke-width="${f1(2 * s)}"/><circle r="${f1(3.4 * s)}" fill="#1b1440"/></g>`;
  const { hex, dark, light } = TIERS[t], w = HOLD[t][0] * s, h = HOLD[t][1] * s, b = blob(w, h, seed, t === 4 ? 8 : 9, .2), id = 'c' + clip++, by = t === 1 ? h * .42 : 0;
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${rot})"><clipPath id="${id}"><path d="${b}"/></clipPath>${wash(id + 'p', dark, .55)}<path d="${b}" fill="${hex}"/>` +
    `<g clip-path="url(#${id})"><path d="${b}" transform="translate(${f1(-w * .12)} ${f1(-h * .16)})" fill="none" stroke="${light}" stroke-width="${6 * s}" opacity=".6"/><path d="M${f1(-w * 1.2)},${f1(h * .62)}Q0,${f1(h * .95)} ${f1(w * 1.2)},${f1(h * .35)}V${h * 2}H${f1(-w * 1.2)}Z" transform="translate(0 ${f1(-h * .5)})" fill="url(#${id}p)"/></g><path d="${b}" fill="none" ${INKY} stroke-width="${f1(1.4 + 1.1 * s)}"/>` +
    (t === 1 ? `<path d="M${f1(-w * .62)},${f1(-h * .12)}Q0,${f1(-h * .75)} ${f1(w * .62)},${f1(-h * .12)}Q0,${f1(h * .22)} ${f1(-w * .62)},${f1(-h * .12)}Z" fill="${dark}"/>` : '') +
    (t === 5 ? `<circle r="${f1(w * .42)}" fill="${dark}"/>` : `<circle cy="${f1(by)}" r="${f1(Math.min(3.4 * s, h * .36))}" fill="${dark}"/><circle cy="${f1(by)}" r="${f1(Math.min(1.5 * s, h * .16))}" fill="${light}"/>`) + '</g>';
}
const holdIcon = (t, size = 34) => { const s = t === 1 || t === 3 ? .5 : t === 2 ? .5 : t === 4 ? .72 : t === 5 ? 1.05 : .8; return `<svg class="hi" width="${size}" height="${size}" viewBox="-20 -20 40 40" aria-hidden="true">${hold(t, 0, 0, s, t === 2 ? 14 : -6, 5 + t)}</svg>`; };
// Where the moves of a route go: left and right in turn, climbing from the bottom to the top. Same day, same line.
function routeSpots(n, w, h, seed, top = 60, bottom = 70) {
  const r = rnd(seed * 7919 + 13), cx = w / 2, gap = n > 1 ? (h - top - bottom) / (n - 1) : 0; r(); r();
  return Array.from({ length: n }, (_, i) => [f1(cx + (i % 2 ? 1 : -1) * (26 + r() * Math.min(48, w * .13)) + (r() - .5) * 20), f1(h - bottom - i * gap + (r() - .5) * gap * .25), Math.round((r() - .5) * 50), 2 + Math.floor(r() * 40)]);
}
// ---- what the climber can wear ----
const LOOK = {
  skin: ['#f6d2b5', '#e3a77c', '#c07a4d', '#8a4b2c', '#5a301d'], hairc: ['#1b1440', '#5a2e16', '#b4552a', '#e9b949', '#c9cdd6', '#f0438f', '#19b89a'],
  hair: ['Short', 'Ponytail', 'Bun', 'Curls', 'Long', 'Buzz cut', 'Hijab'],
  // new choices go on the end of a list, so saved climbers keep their look
  build: ['Shape 1', 'Shape 2', 'Shape 3', 'Shape 4'], face: ['Plain', 'Freckles', 'Beard', 'Glasses'], cut: ['T-shirt', 'Vest', 'Long sleeve', 'Hoodie'], print: ['Plain', 'Stripes', 'Block', 'Tape'], fit: ['Trousers', 'Shorts', 'Leggings', 'Joggers'],
  // unlockable: [name, colour, chalk needed]
  top: [['Tomato', '#ff4b3a', 0], ['Navy', '#2c3f8f', 0], ['Chalk', '#f5f3ec', 300], ['Moss', '#4d7a35', 700], ['Lilac', '#b69cff', 1200], ['Marigold', '#f7a61e', 2000], ['Hot pink', '#f0438f', 3500], ['Teal', '#0f8f83', 6000], ['Midnight', '#1b1440', 9000], ['Gold', '#d9a400', 20000]],
  legs: [['Ink', '#1b1440', 0], ['Denim', '#3f6db3', 0], ['Khaki', '#a08555', 500], ['Berry', '#8a0c49', 1600], ['Forest', '#04604f', 3000], ['Sherbet', '#ff9a5c', 7500]],
  shoes: [['Yellow', '#f7c51e', 0], ['Red', '#e2372a', 400], ['Mint', '#6fe0c5', 1500], ['White', '#ffffff', 4500], ['Violet', '#7f55ff', 12000]],
  hat: [['Nothing', '', 0], ['Beanie', '#f7c51e', 250], ['Cap', '#e2372a', 1000], ['Bandana', '#19b89a', 2500], ['Helmet', '#ffffff', 5000], ['Party hat', '#f0438f', 15000]],
};
const LOOK0 = { skin: 3, hairc: 0, hair: 1, top: 0, legs: 1, shoes: 0, hat: 0, build: 0, face: 0, cut: 0, print: 3, fit: 0 };
// ---- a wall with holds on it ----
const STAR = 'M' + Array.from({ length: 26 }, (_, i) => { const r = i % 2 ? 40 : i % 4 ? 66 : 57; return f1(Math.cos(i * .24166) * r) + ',' + f1(Math.sin(i * .24166) * r); }).join('L') + 'Z';
// Behind the route: plywood panels, a few quiet holds on other climbs, and one wooden volume, kept to the sides where no route, starburst included, ever goes (a test measures it). The panels run on past the edges, to fill any screen. Holds in .far are only there when it's wide.
const QUIET = w => [[14, 108, 24, 15, 20], [22, 146, 9, 7, 0], [w - 14, 214, 14, 23, -18], [w - 24, 252, 8, 7, 0], [w - 14, 74, 21, 9, -14]], FAR = w => [[-34, 330, 14, 24, 22], [-26, 288, 8, 7, 0], [w + 56, 128, 24, 11, -20], [w + 62, 236, 22, 16, 8], [w + 34, 262, 9, 8, 0]];
const quiet = ([x, y, w, h, a], i) => { const b = blob(w, h, 3 + i * 5, 8, .22); return `<g transform="translate(${x} ${y}) rotate(${a})"><path d="${b}" transform="translate(6 8)" fill="url(#shade)"/><path d="${b}" fill="${i % 2 ? '#efe9df' : '#d8d3cf'}" ${INKY} stroke-width="2.5"/>${w > 12 ? `<circle cx="${f1(w * .35)}" cy="${f1(h * .1)}" r="2.6" fill="#1b1440"/>` : ''}</g>`; };
const volume = (x, y) => `<g transform="translate(${x} ${y})"><path d="M10,62L66,50L52,12L78,66L14,76Z" fill="url(#shade)"/><g ${INKY} stroke-width="2.5"><path d="M0,58L40,0L62,48Z" fill="#ffe9c9"/><path d="M40,0L62,48L26,36Z" fill="#f3cf9f"/><path d="M0,58L26,36L62,48Z" fill="#e2b27c"/></g></g>`;
// The painted wall of the 3D gym, laid flat: pale plaster with brush marks, and blue shade falling across it
const PAINT = `<g class="paint" fill="none" stroke-linecap="round">${(r => Array.from({ length: 46 }, (_, i) => { const x = f1(-520 + r() * 1250), y = f1(-240 + r() * 1150), l = 50 + r() * 130; return `<path d="M${x},${y}q${f1(l * .5)},${f1(-l * .5)} ${f1(l)},${f1(-l * .62)}" stroke="${['#e2e4dc', '#b9b4cc', '#d9dfd6', '#bcc9cf'][i % 4]}" stroke-width="${f1(14 + r() * 26)}" opacity="${f1(.3 + r() * .3)}"/>`; }).join(''))(rnd(77))}</g><path d="M-1800,980L-1800,430L-700,396Q-420,250 -210,262Q-60,236 60,150Q170,64 300,82Q420,40 560,-60L2200,-900V-500L640,150Q520,250 410,262Q330,330 250,430Q160,520 60,560Q-60,700 -300,980Z" fill="#4f7fd6" opacity=".5"/>`;
// list: [tier, x, y, size, angle, seed]. Each hold has a painted shadow, and star is the one that has just been caught.
const wallSvg = (w, h, list, { star = -1, label = '', cls = '', act = '', near = [...QUIET(w)].map(quiet).join('') + volume(-34, h - 190) } = {}) => `<svg class="wall ${cls}" viewBox="0 0 ${w} ${h}" ${label ? `role="img" aria-label="${label}"` : act ? '' : 'aria-hidden="true"'} preserveAspectRatio="xMidYMid meet">${wash('shade', '#3f6cc4', .7)}<pattern id="ply" width="150" height="176" patternUnits="userSpaceOnUse" x="-18" y="-34"><path d="M0,0H150M0,0V176" stroke="#8f93a6" stroke-width="3"/><path d="M14,14h.1M136,14h.1M14,162h.1M136,162h.1" stroke="#3a3354" stroke-width="5" stroke-linecap="round"/></pattern><rect x="-1800" y="-900" width="${w + 3600}" height="${h + 1800}" fill="#ccd2d0"/>${PAINT}<rect x="-1800" y="-900" width="${w + 3600}" height="${h + 1800}" fill="url(#ply)"/><g class="far">${FAR(w).map(quiet).join('')}</g>${near}` +
  list.map(([t, x, y, s, a, seed], i) => (t ? `<ellipse cx="${f1(x + 9 * s)}" cy="${f1(y + 12 * s)}" rx="${f1(HOLD[t][0] * s)}" ry="${f1(HOLD[t][1] * s)}" transform="rotate(${t === 2 ? a : 0} ${f1(x)} ${f1(y)})" fill="url(#shade)"/>` : '') + `${i === star ? `<path class="star" d="${STAR}" transform="translate(${f1(x)} ${f1(y)}) scale(${s})" fill="#fff" ${INKY} stroke-width="3.5"/>` : ''}<g class="h${i === star ? ' new' : ''}" ${act && !i ? act : ''}>${hold(t, x, y, s, a, seed)}</g>`).join('') + '</svg>';
// tiers: numbers, or null for moves still to come
const routeSvg = ({ w, h, tiers, seed, hs = 1, top, bottom, ...o }) => wallSvg(w, h, routeSpots(tiers.length, w, h, +seed || 3, top, bottom).map(([x, y, a, sd], i) => [tiers[i] || 0, x, y, hs, tiers[i] === 2 ? a : a / 3, sd]), o);
// ---- the home wall's secrets, for when there's no 3D wall to hang them on ----
const EGGART = {
  nut: `<svg viewBox="-24 -24 48 48" aria-hidden="true"><path d="M18,-4L13,14L-5,18L-18,5L-13,-13L5,-18Z" fill="#fff" ${INKY} stroke-width="3.5"/><circle r="8" fill="#1b1440"/></svg>`,
  note: `<svg viewBox="0 0 60 84" aria-hidden="true"><path d="M30,16V8q0,-5 5,-5" fill="none" ${INKY} stroke-width="3.5"/><path d="M6,18H54V80H6Z" fill="#f58d6c" ${INKY} stroke-width="3.5"/><path d="M12,28H48V74H12Z" fill="#fff" ${INKY} stroke-width="2.5"/><path d="M20,12H40V24H20Z" fill="#fff" ${INKY} stroke-width="3"/><path d="M18,38H42M18,47H40M18,56H42M18,65H32" ${INKY} stroke-width="3"/></svg>`,
  bag: `<svg viewBox="0 0 90 120" aria-hidden="true">${wash('bagp', '#7d2d3a', .5)}<path d="M45,34V16q0,-9 9,-9" fill="none" ${INKY} stroke-width="4"/><path d="M14,40V100q0,14 31,14q31,0 31,-14V40Z" fill="#f58d6c" ${INKY} stroke-width="4"/><path d="M56,44H74V101q0,8 -18,11Z" fill="url(#bagp)"/><path d="M8,42q0,-12 37,-12q37,0 37,12q0,12 -37,12q-37,0 -37,-12Z" fill="#ffe9c9" ${INKY} stroke-width="4"/><path d="M22,42q0,-5 23,-5q23,0 23,5q0,5 -23,5q-23,0 -23,-5Z" fill="#1b1440"/><path d="M20,66H70M31,66v14" fill="none" ${INKY} stroke-width="3"/><circle cx="31" cy="83" r="5" fill="#fff" ${INKY} stroke-width="3"/></svg>`,
};
if (typeof module !== 'undefined') module.exports = { hold, blob, tape, TORN, wallSvg, routeSvg, LOOK, LOOK0 };
