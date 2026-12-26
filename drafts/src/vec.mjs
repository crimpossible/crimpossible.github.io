// The small sums everything else is made of, called a hundred thousand times a second. The same as gym/grip.mjs, written the long way round because that's several times quicker,
// and with a plain square root, which every browser rounds the same way, so the same day always gives the same moves.
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], len = a => Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]);
export const dist = (a, b) => { const x = a[0] - b[0], y = a[1] - b[1], z = a[2] - b[2]; return Math.sqrt(x * x + y * y + z * z); }, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const norm = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, orth = (a, t) => { const d = dot(a, t); return norm([a[0] - t[0] * d, a[1] - t[1] * d, a[2] - t[2] * d]); };
export { mix, lerp, clamp, ease } from '../../gym/grip.mjs';
