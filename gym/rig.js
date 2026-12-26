// From a body (body.mjs) to the bones the graphics chip bends the skin with. Every bone is only ever turned and moved, never stretched.
// The skin is bent with dual quaternions: a joint keeps its thickness when it bends or twists, where the usual way pinches it.
import * as T from 'three';
import { gunzipSync } from 'three/examples/jsm/libs/fflate.module.js';
import { add, sub, len, norm, mix, clamp, orth, dot, cross as X } from './vec.mjs';
import { RAD, on, into, neck, turn, swing, about, frame, skeleton } from './body.mjs';
import { handOf, fingers, GRIPS } from './hands.mjs';
// opens what tools/pack.py made: sorted bytes of the steps between numbers, back into one record a point
export function open(z) {
  const u = gunzipSync(new Uint8Array(z)), n = new DataView(u.buffer, u.byteOffset).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(u.subarray(4, 4 + n))), K = h.S / 2, v = h.v, b = new ArrayBuffer(v * h.S + h.i * 2 + 2), i16 = new Int16Array(b); let o = 4 + n;
  const col = (n, to, by) => { let a = 0; for (let i = 0; i < n; i++) { a = a + (u[o + i] | u[o + n + i] << 8) & 65535; i16[to + i * by] = a; } o += n * 2; }; for (let k = 0; k < K; k++) col(v, k, K); col(h.i, v * K, 1); if (h.ds) { h.D = new Int8Array(h.nd * 9); for (let k = 0; k < 9; k++) for (let i = 0, a = 0; i < h.nd; i++) h.D[i * 9 + k] = a = a + u[o++] & 255; } return { b, h };
}
export function loadBin(z) {
  const { b, h } = open(z), v = h.v, o = 0, S = 24;
  const P = new Float32Array(v * 3), N = new Int8Array(v * 4), U = new Uint16Array(v * 2), A = new Uint8Array(v * 4), J = new Uint8Array(v * 4), W = new Uint8Array(v * 4), i16 = new Int16Array(b, o, v * S / 2), i8 = new Int8Array(b, o, v * S), u8 = new Uint8Array(b, o, v * S), u16 = new Uint16Array(b, o, v * S / 2);
  for (let i = 0; i < v; i++) { const q = i * S, w = q >> 1; for (let k = 0; k < 3; k++) { P[i * 3 + k] = i16[w + k] / h.s; N[i * 4 + k] = i8[q + 8 + k]; } A[i * 4] = u8[q + 6]; A[i * 4 + 1] = u8[q + 7]; A[i * 4 + 2] = i8[q + 11] + 128; U[i * 2] = u16[w + 6]; U[i * 2 + 1] = u16[w + 7]; for (let k = 0; k < 4; k++) { J[i * 4 + k] = u8[q + 16 + k]; W[i * 4 + k] = u8[q + 20 + k]; } }
  const g = new T.BufferGeometry(), at = (k, a, n, z) => g.setAttribute(k, new T.BufferAttribute(a, n, z)); at('position', P, 3); at('normal', N, 4, true); at('uv', U, 2, true); at('ao', A, 4, false); at('bi', J, 4); at('bw', W, 4, true); g.setIndex(new T.BufferAttribute(new Uint16Array(b, v * S, h.i), 1)); return { g, h };
}
// GLSL: the two halves of a bone come from pair(); the result turns and moves a point
export const SKIN = `vec3 qr(vec4 q, vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); } void bend(vec4 a0, vec4 a1, vec4 b0, vec4 b1, vec4 c0, vec4 c1, vec4 d0, vec4 d1, vec4 w, inout vec3 p, inout vec3 n){ w.yzw*=sign(vec3(dot(a0,b0),dot(a0,c0),dot(a0,d0))+1e-9); vec4 r=a0*w.x+b0*w.y+c0*w.z+d0*w.w, d=a1*w.x+b1*w.y+c1*w.z+d1*w.w; float l=1./length(r); r*=l; d*=l; p=qr(r,p)+2.*(r.w*d.xyz-d.w*r.xyz+cross(r.xyz,d.xyz)); n=qr(r,n); }`;
const I = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], half = (A, C, t) => frame(norm(mix(A[1], C[1], t)), mix(A[2], C[2], t));
export function makeRig(h) {
  const J = h.joints, sk = skeleton(J), id = Object.fromEntries(h.bones.map((n, i) => [n, i])), has = n => n in id, dq = new Float32Array(h.bones.length * 8), M = {};
  // R0, p0: a bone's directions and place in the resting model. R1, p1: where they are now
  const put = (n, R0, p0, R1, p1) => {
    const m = [0, 0, 0, 0, 0, 0, 0, 0, 0]; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) m[r * 3 + c] = R1[0][r] * R0[0][c] + R1[1][r] * R0[1][c] + R1[2][r] * R0[2][c]; const t = [0, 1, 2].map(r => p1[r] - m[r * 3] * p0[0] - m[r * 3 + 1] * p0[1] - m[r * 3 + 2] * p0[2]); M[n] = { m, t };
    const tr = m[0] + m[4] + m[8]; let x, y, z, w; if (tr > 0) { const s = Math.sqrt(tr + 1) * 2; w = s / 4; x = (m[7] - m[5]) / s; y = (m[2] - m[6]) / s; z = (m[3] - m[1]) / s; } else if (m[0] > m[4] && m[0] > m[8]) { const s = Math.sqrt(1 + m[0] - m[4] - m[8]) * 2; w = (m[7] - m[5]) / s; x = s / 4; y = (m[1] + m[3]) / s; z = (m[2] + m[6]) / s; } else if (m[4] > m[8]) { const s = Math.sqrt(1 + m[4] - m[0] - m[8]) * 2; w = (m[2] - m[6]) / s; x = (m[1] + m[3]) / s; y = s / 4; z = (m[5] + m[7]) / s; } else { const s = Math.sqrt(1 + m[8] - m[0] - m[4]) * 2; w = (m[3] - m[1]) / s; x = (m[2] + m[6]) / s; y = (m[5] + m[7]) / s; z = s / 4; }
    const i = id[n] * 8; if (dq[i] * x + dq[i + 1] * y + dq[i + 2] * z + dq[i + 3] * w < 0) { x = -x; y = -y; z = -z; w = -w; } dq[i] = x; dq[i + 1] = y; dq[i + 2] = z; dq[i + 3] = w; dq[i + 4] = .5 * (t[0] * w + t[1] * z - t[2] * y); dq[i + 5] = .5 * (t[1] * w + t[2] * x - t[0] * z); dq[i + 6] = .5 * (t[2] * w + t[0] * y - t[1] * x); dq[i + 7] = -.5 * (t[0] * x + t[1] * y + t[2] * z);
  };
  const go = (n, p) => { const { m, t } = M[n]; return [0, 1, 2].map(r => m[r * 3] * p[0] + m[r * 3 + 1] * p[1] + m[r * 3 + 2] * p[2] + t[r]); };
  const rest = ['.L', '.R'].map(s => {
    const j = n => J[n + s], sh = j('upperarm01'), el = j('lowerarm01'), wr = j('wrist'), hj = j('upperleg01'), kn = j('lowerleg01'), an = j('foot'), d = (a, b) => norm(sub(b, a)), t1 = d(sh, el), t2 = d(el, wr), HD = handOf(J, s);
    const F = has('finger2-1' + s) && [1, 2, 3, 4, 5].map(i => [1, 2, 3].map(n => { const a = j(`finger${i}-${n}`), b = n < 3 ? j(`finger${i}-${n + 1}`) : J[`finger${i}-3${s}^`]; return { a, R: frame(d(a, b), HD.R[2]) }; }));
    return { s, sh, el, wr, hj, kn, an, toe: j('toe3-1'), t1, t2, e: orth(sub(el, mix(sh, wr, .5)), norm(sub(wr, sh))), HD, F, k1: d(hj, kn), k2: d(kn, an) };
  });
  let hairRoot = [0, 2.8, .1], head = I;
  // P: {B: the body, look: which way the eyes go, grip: finger angles for each hand, flex: how far each foot's toes are bent back, hair, bag}
  function update(P) {
    const { T: K, leg, arm } = P.B, up = K.P; for (const n of ['root', 'pelvis.L', 'pelvis.R']) put(n, I, sk.H0, K.P, K.H); sk.SP.forEach((n, i) => put(n, I, J[n], K.sp[i].R, K.sp[i].p));
    // the head looks where the climber looks, as far as a neck goes, and the neck shares the turn
    const [yaw, nod] = P.head || neck(K.R, P.look), tip = P.tip || 0, hd = v => on(K.R, turn(turn(turn(v, [0, 0, 1], tip), [1, 0, 0], nod), [0, 1, 0], -yaw)), HR = I.map(hd), n1 = half(K.R, HR, .3), n2 = half(K.R, HR, .62), p1 = add(K.p, on(K.R, sub(J.neck01, J.spine01))), p2 = add(p1, on(n1, sub(J.neck02, J.neck01))); put('neck01', I, J.neck01, n1, p1); put('neck02', I, J.neck02, n2, p2); const hp = add(p2, on(n2, sub(J.head, J.neck02))); put('head', I, J.head, HR, hp); head = HR;
    if (J.knot) hairRoot = go('head', J.knot); if (has('tail1')) { const h = P.hair, L = .47 / 3, R = [X([0, -1, 0], [0, 0, 1]), [0, -1, 0], [0, 0, 1]], bk = K.R[2], pts = [hairRoot]; for (let i = 1; i < 4; i++) { let q = h ? add(h[Math.min(i, h.length - 1)], sub(hairRoot, h[0])) : add(pts[i - 1], [0, -1, .1], L); if (i === 1) q = add(q, HR[2], .05); const d = dot(sub(q, K.C), bk), lim = .2; if (d < lim) q = add(q, bk, lim - d); pts.push(add(pts[i - 1], norm(sub(q, pts[i - 1])), L)); } for (let i = 0; i < 3; i++) put('tail' + (i + 1), R, [J.knot[0], J.knot[1] - i * L, J.knot[2] + .03], frame(norm(sub(pts[i + 1], pts[i])), HR[2]), pts[i]); }
    if (has('bag')) { const b = K.P, sw = (P.bag || 0) * 1.3; put('bag', I, J.bag, frame(norm(add(b[1], b[0], sw)), b[2]), add(K.H, on(b, sub(J.bag, sk.H0)))); }
    rest.forEach((r, i) => {
      const sg = i ? 1 : -1, s = r.s, A = arm[i], CL = I.map(v => on(K.R, turn(turn(v, [0, 0, 1], sg * A.lift), [0, 1, 0], sg * A.fwd))); put('clavicle' + s, I, J['clavicle' + s], CL, A.cl);
      // the upper arm swings from the shoulder blade, and its twist builds up along it, the way skin does
      const sv = v => swing(on(CL, r.t1), A.t1, on(CL, v)), z0 = orth(sv(r.e), A.t1), tw = about(z0, orth(A.e, A.t1), A.t1), R1 = frame(r.t1, r.e), up1 = k => frame(A.t1, turn(z0, A.t1, tw * k)), a01 = up1(.3), sw1 = I.map(v => on(a01, into(R1, v))); put('shoulder01' + s, I, r.sh, half(CL, sw1, .35), A.sh); put('upperarm01' + s, R1, r.sh, a01, A.sh); put('upperarm02' + s, R1, r.sh, up1(.85), A.sh);
      // the forearm shares out the hand's turn along its length
      const R2 = frame(r.t2, r.e), E = frame(A.t2, A.e), hf = orth(r.HD.R[2], r.t2), ph = about(on(E, into(R2, hf)), orth(A.R[2], A.t2), A.t2), fa = k => frame(A.t2, turn(E[2], A.t2, ph * k)); put('lowerarm01' + s, R2, r.el, fa(.22), A.el); put('lowerarm02' + s, R2, r.el, fa(.78), A.el);
      put('wrist' + s, r.HD.R, r.wr, A.R, A.wr); if (r.F) for (const b of fingers(r.HD, P.grip ? P.grip[i] : GRIPS.relax)) { const F = r.F[b.f][b.n], w = v => on(A.R, [v[0] * sg, v[1], v[2]]); put(`finger${b.f + 1}-${b.n + 1}${s}`, F.R, F.a, frame(w(b.t), w(b.z)), add(A.wr, w(b.a))); }
      // the thigh turns from the hip, the shin turns a little with the foot, and the ankle does the rest
      const L = leg[i], q0 = orth(swing(on(K.P, r.k1), L.t1, on(K.P, [0, 0, -1])), L.t1), pk = about(q0, orth(L.e, L.t1), L.t1), L0 = frame(r.k1, [0, 0, -1]), th = k => frame(L.t1, turn(q0, L.t1, pk * k)); put('upperleg01' + s, L0, r.hj, th(.5), L.hj); put('upperleg02' + s, L0, r.hj, th(.92), L.hj);
      const L2 = frame(r.k2, [0, 0, -1]), sb = frame(L.t2, L.e), z2 = on(L.F, orth([0, 0, -1], r.k2)), ts = clamp(about(sb[2], orth(z2, L.t2), L.t2), -.6, .6); put('lowerleg01' + s, L2, r.kn, sb, L.kn); put('lowerleg02' + s, L2, r.kn, frame(L.t2, turn(sb[2], L.t2, ts * .6)), L.kn);
      put('foot' + s, I, r.an, L.F, L.an); const fx = P.flex ? P.flex[i] : 0; put('toe' + s, I, r.toe, fx ? L.F.map(v => turn(v, L.F[0], fx)) : L.F, go('foot' + s, r.toe));
    });
  }
  return { dq, update, sk, J, H: rest.map(r => r.HD), get hairRoot() { return hairRoot; }, get head() { return head; }, joint: go };
}
