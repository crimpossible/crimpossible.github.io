// The climbing gym in 3D, drawn like a printed comic: ink outlines, flat colour, dots for shadow. tools/build-gym.cjs packs this folder into ../gym.js, which game.js loads as GYM.
import * as T from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { makeSim } from './sim.mjs';
import { add, norm, mix, lerp, clamp, take, stand as onHold, smear } from './grip.mjs';
import { makeFigure, stand, anyLook } from './figure.js';
const COL = [0, 0xf6c21c, 0xff7a2b, 0x1fb898, 0xf0428f, 0x5c2bdf], INK = 0x1c1340, EDGE = 1.32, WALL = '#a9dcf0', HALL = 0xffe9c9, CORAL = 0xf58d6c, NAVY = 0x2c4a7c, // the gym is four printing inks, sky, coral, cream and ink, with navy mats. The colours in COL are for holds only
  POW = [.5, .55, .65, .75, .95, 1.4];
const wallZ = (x, y) => { const k = y - 3.3; return k < -.4 ? 0 : k > .4 ? k * .17 : .17 * (k + .4) * (k + .4) / 1.6; };
let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647, R = (a, b) => a + rnd() * (b - a);
const canvas = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4; return t; };

const TOP = 15.5, MOVES = 10; // the wall's height, and the longest route
export function makeScene(cv, look, on = {}) {
  sd = 7; const gl = new T.WebGLRenderer({ canvas: cv, antialias: true }), full = Math.min(devicePixelRatio || 1, 2); let dpr = full; gl.setPixelRatio(dpr); gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap;
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(33, 1, .5, 60); sc.background = new T.Color(HALL); // no fog: a printed comic can't fade
  // ---------- the print: flat colour, with ink dots that grow where the light falls away
  const uDot = { value: 4.6 * dpr };
  // how much further away something counts as being, without moving in the picture. The wall and the starburst use it, so they never hide the far edge of a hold or its outline
  const sunk = (s, by) => { s.uniforms.uS = { value: by }; s.vertexShader = s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\ngl_Position = projectionMatrix * vec4(mvPosition.xyz * (1. + uS / length(mvPosition.xyz)), 1.);').replace('void main', 'uniform float uS;\nvoid main'); };
  function mat(color, o = {}) {
    const { map, sink = 0, ...x } = o, m = new T.MeshLambertMaterial({ color, ...(map && { map }), ...x }); m.onBeforeCompile = s => {
      s.uniforms.uDot = uDot; sunk(s, sink); s.fragmentShader = 'uniform float uDot;\n' + s.fragmentShader.replace('#include <opaque_fragment>', `
        float lum = dot(outgoingLight, vec3(.333)) / max(.02, dot(diffuseColor.rgb, vec3(.333)));
        vec2 g = mat2(.7071, -.7071, .7071, .7071) * gl_FragCoord.xy / uDot; float d = length(fract(g) - .5);
        float ink = clamp((.86 - lum) * 1.25, 0., .74); float k = smoothstep(ink + .07, ink - .07, d);
        vec3 sh = diffuseColor.rgb * (diffuseColor.a < .9 ? vec3(.62, .4, .36) : vec3(.42, .36, .62)); // skin (marked by its alpha, which is never seen) darkens to a warmer brown, because violet would turn it green
         outgoingLight = mix(diffuseColor.rgb, sh, k) + totalEmissiveRadiance;
        #include <opaque_fragment>`);
    }; return m;
  }
  const lines = {}; function line(w, map) { if (!map && lines[w]) return lines[w]; const m = new T.MeshBasicMaterial({ color: map ? 0xffffff : INK, side: T.BackSide, ...(map && { map, alphaTest: .5 }) }); m.onBeforeCompile = s => { s.uniforms.uW = { value: w }; s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position + normalize(normal) * uW;').replace('void main', 'uniform float uW;\nvoid main'); if (map) s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight = vec3(.0116, .0065, .0513);\n#include <opaque_fragment>'); }; m.customProgramCacheKey = () => 'line' + !!map; if (!map) lines[w] = m; return m; }
  const kit = { mat, line };
  // a corner or a seam opens up once its sides are pushed out, so an outline is pushed from corners that share one direction
  const smooth = g => { const q = g.clone(); q.deleteAttribute('normal'); q.deleteAttribute('uv'); const m = mergeVertices(q); m.computeVertexNormals(); return m; };
  const mesh = (geo, m, p, par = sc, o = {}) => { const x = new T.Mesh(geo, m); if (p) x.position.set(...p); x.castShadow = o.cast !== false; x.receiveShadow = true; if (o.line !== false) x.add(new T.Mesh(o.w ? smooth(geo) : geo, line(o.w || .02))); par.add(x); return x; };
  const ball = (r, d = 20) => new T.SphereGeometry(r, d, Math.round(d * .75)), box = (a, b, c) => new T.BoxGeometry(a, b, c), pill = (r, l) => new T.CapsuleGeometry(r, l, 5, 12);
  const hemi = new T.HemisphereLight(0xffffff, 0xffffff, 1.35), sun = new T.DirectionalLight(0xffffff, 2.5); Object.assign(sun.shadow.camera, { left: -4.5, right: 4.5, top: 4.5, bottom: -4.5, near: 1, far: 24 }); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .02; sc.add(hemi, sun, sun.target);
  // ---------- the wall
  const seam = 1.65, wallMap = canvas(512, 512, (g, w) => {
    g.fillStyle = WALL; g.fillRect(0, 0, w, w);
    for (let i = 0; i < 9; i++) { g.strokeStyle = 'rgba(28,19,64,.13)'; g.lineWidth = R(3, 7); g.lineCap = 'round'; const x = R(40, w - 60), y = R(40, w - 40); g.beginPath(); g.moveTo(x, y); g.lineTo(x + R(8, 34), y + R(-14, 14)); g.stroke(); }
    for (let a = 0; a < 6; a++) for (let b = 0; b < 6; b++) { const x = (a + .5) * w / 6, y = (b + .5) * w / 6; g.fillStyle = 'rgba(28,19,64,.42)'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.arc(x, y + 5, 3, 0, 7); g.fill(); }
    g.strokeStyle = 'rgba(28,19,64,.3)'; g.lineWidth = 5; g.strokeRect(0, 0, w, w); for (const [x, y] of [[18, 18], [w - 18, 18], [18, w - 18], [w - 18, w - 18]]) { g.fillStyle = 'rgba(28,19,64,.45)'; g.beginPath(); g.arc(x, y, 4.5, 0, 7); g.fill(); }
  }); wallMap.colorSpace = T.SRGBColorSpace;
  const grit = canvas(256, 256, (g, w) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, w); for (let i = 0; i < 260; i++) { g.fillStyle = rnd() < .8 ? 'rgba(28,19,64,.32)' : 'rgba(28,19,64,.6)'; g.beginPath(); g.arc(R(0, w), R(0, w), R(.8, 2.3), 0, 7); g.fill(); } }); grit.colorSpace = T.SRGBColorSpace;
  const NX = 46, NY = 84, X0 = -14, Y0 = -.6, Y1 = TOP, wg = new T.PlaneGeometry(1, 1, NX, NY), wp = wg.attributes.position, wu = wg.attributes.uv;
  for (let i = 0; i < wp.count; i++) { const x = lerp(X0, EDGE, Math.pow(wp.getX(i) + .5, .5)), y = lerp(Y0, Y1, wp.getY(i) + .5); wp.setXYZ(i, x, y, wallZ(x, y)); wu.setXY(i, (x - EDGE) / seam, y / seam); } wg.computeVertexNormals(); const wz = Float32Array.from({ length: wp.count }, (_, i) => wp.getZ(i));
  mesh(wg, mat(0xffffff, { map: wallMap, side: T.DoubleSide, sink: .26 }), null, sc, { line: false });
  const ply = mat(HALL, { sink: .26 }); const edge = new T.Group(); sc.add(edge); for (let j = 0; j < 32; j++) { const y = Y0 + j * .5 + .25, e = mesh(box(.09, .52, .3), ply, [EDGE + .03, y, wallZ(0, y) - .12], edge, { line: false }); e.rotation.x = y > 3.5 ? Math.atan(.17) : 0; } { const pts = []; for (let y = Y0; y < Y1; y += .3) pts.push(new T.Vector3(EDGE + .08, y, wallZ(0, y) + .04)); mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 40, .025, 5), new T.MeshBasicMaterial({ color: INK }), null, sc, { line: false }); }
  const bent = (geo, f) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, ...f(p.getX(i), p.getY(i), p.getZ(i))); geo.computeVertexNormals(); return geo; };
  const back = y => (y > 0 ? y / (1 + y * 4.2) : y); // the far side of a jug runs along the wall, not into it
  const shapes = {
    1: q => [[bent(new T.SphereGeometry(.34, q + 4, q / 2 | 0, 0, 6.2832, 1.5, 1.6416), (x, y, z) => [x, y, -back(-z)]), [1.16, 1.2, .86], [0, .06, .14], [.42, 0, 0]], [bent(new T.TorusGeometry(.33, .062, q / 2.3 | 0, q + 8), (x, y, z) => { const c = y / Math.hypot(x, y) * .33; return [x, back(c) + y - c, z]; }), [1.16, .86, 1], [0, .06, .14], [-1.15, 0, 0]]],
    2: q => { const g = ball(.3, q), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) / .3; p.setXYZ(i, p.getX(i) * (.36 + .38 * y * y), p.getY(i) * 1.45, p.getZ(i) * (.95 + .1 * y)); } g.computeVertexNormals(); return [[g, [1, 1, 1], [0, 0, .12]]]; },
    3: q => [[ball(.4, q), [1.12, .8, .62], [0, 0, .06]]],
    4: q => { const g = ball(.34, q), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setXYZ(i, p.getX(i) * 1.3, y > 0 ? y * .28 : y * .55, p.getZ(i) * (y > 0 ? .85 : .6)); } g.computeVertexNormals(); return [[g, [1, 1, 1], [0, 0, .05]]]; },
    5: q => [[ball(.31, q), [1, 1, .7], [0, 0, .04]], [new T.TorusGeometry(.115, .055, 12, 24), [1, 1, 1], [0, 0, .24]]],
  };
  const parts = {}; function holdMesh(t, par) { const g = new T.Group(); for (const [geo, s, p, r] of (parts[t] ||= shapes[t](28))) { const m = mesh(geo, parts['m' + t] ||= mat(COL[t], { map: grit }), p, g, { w: .02 }); m.scale.set(...s); if (r) m.rotation.set(...r); } const dk = (parts.dk ||= mat(INK)); if (t === 5) mesh(new T.CircleGeometry(.095, 20), dk, [0, 0, .262], g, { line: false, cast: false }); else { const b = mesh(new T.CylinderGeometry(.05, .05, .03, 14), dk, t === 1 ? [0, -.2, .392] : t === 4 ? [0, -.05, .24] : t === 2 ? [0, 0, .4] : [0, .02, .31], g, { line: false, cast: false }); b.rotation.x = 1.57; } if (t === 1) { const c = mesh(bent(new T.CircleGeometry(.31, 28), (x, y, z) => [x, back(y), z]), parts.in1 ||= mat(0xb07a10), [0, .05, .14], g, { line: false, cast: false }); c.scale.set(1.16, .86, 1); c.rotation.x = -1.15; } par.add(g); return g; }
  // everything that never moves is joined up by material, so a phone draws a few big things instead of hundreds of small ones
  const join = g => { g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), by = new Map(); g.traverse(o => { if (!o.isMesh) return; const k = o.material.uuid + o.castShadow, e = by.get(k) || by.set(k, { m: o.material, c: o.castShadow, r: o.receiveShadow, l: [] }).get(k), q = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); q.applyMatrix4(inv.clone().multiply(o.matrixWorld)); e.l.push(q); }); g.clear(); for (const e of by.values()) { const m = new T.Mesh(mergeGeometries(e.l), e.m); m.castShadow = e.c; m.receiveShadow = e.r; g.add(m); e.l.forEach(q => q.dispose()); } return g; };
  // ---------- everything on the wall that isn't the climb: quiet holds in sky tones, set in groups the way a route setter would, and a few volumes. Each is one item, so look() can clear whatever would sit behind the words
  const SKY = [0x8fcbe4, 0x7cb9d6, 0xc4e6f3].map(c => mat(c, { map: grit })), dkM = parts.dk ||= mat(INK), items = [], item = (g, x, y, r) => { g.position.set(x, y, wallZ(x, y)); if (y > 3.3) g.rotation.x = .168; sc.add(g); join(g); items.push({ g, p: [x, y, wallZ(x, y)], r }); return g; };
  const QUIET = [ // [shape, how far it reaches, where the bolt goes: none means it's hidden]
    [() => bent(ball(.3, 18), (x, y, z) => [x * (1.05 - y * 1.5), y * 1.5, z * .6 * (1.1 - y)]), .5, [0, -.2, .27]], // teardrop
    [() => bent(pill(.1, .95).rotateZ(1.57), (x, y, z) => [x, y + x * x * .45 - .06, z * 1.15]), .62, [.33, -.03, .12]], // rail
    [() => ball(.11, 12).scale(1.15, .85, .8), .15, null], // button
    [() => bent(ball(.34, 20), (x, y, z) => [x * 1.25, y > 0 ? y * .4 : y * .9, z * (y > 0 ? 1 : .55)]), .42, [-.16, .03, .33]], // ledge
    [() => bent(ball(.28, 20), (x, y, z) => { const k = .72 + .5 * Math.abs(x / .28) ** 1.5; return [x * 1.75, y * k, z * k * .75]; }), .5, null], // peanut
    [() => bent(ball(.36, 24), (x, y, z) => { const k = 1 + .2 * Math.cos(3 * Math.atan2(y, x) + .5); return [x * k, y * k, z * .6]; }), .44, [.1, .1, .2]], // guitar pick
    [() => bent(ball(.4, 22), (x, y, z) => [x * (1 + .13 * Math.sin(y * 9)), y * (1 + .1 * Math.cos(x * 8)), z * .42]), .46, [-.13, .15, .15]], // pancake
    [() => bent(ball(.3, 18), (x, y, z) => [x * .62 + y * y * 1.5 - .05, y * 1.35, z * .7]), .46, [.02, -.05, .2]], // crescent
  ], shaped = [];
  // [shape, tone, x, y, turn, size]. Any route may use the wall between x -.66 and .66, and a starburst reaches .87 further, so nothing here comes near that (a test measures it)
  for (const [k, c, x, y, turn, z] of [
    [1, 0, -1.6, 1.15, .3, .9], [2, 0, -1.2, 1.7, 0, 1], [7, 0, -2.05, 1.55, .4, .8], [2, 0, 1.08, 1.5, 0, 1], [5, 0, 1.02, 2.45, 1.1, .6],
    [2, 2, -1.52, 3.95, 0, 1.1], [3, 2, -2.2, 4.1, -.25, 1.05], [3, 2, -2.35, 4.85, .35, .7],
    [2, 1, -1.5, 5.75, 0, 1.2], [6, 1, -2.25, 6.15, .2, 1], [2, 1, -1.85, 6.85, 0, .9],
    [2, 2, -1.52, 7.55, 0, 1.1], [4, 2, -2.3, 7.75, -.7, 1], [0, 2, -3.2, 7.5, 2.4, .85],
    [2, 1, -1.5, 9.35, 0, 1.2], [5, 1, -2.2, 10.15, .3, 1], [5, 1, -2.9, 10.5, 1.3, .7], [1, 0, -2.25, 11.6, -.5, .85], [6, 2, -2.1, 12.8, .8, .8],
    [0, 0, -3.3, 1.3, 1.9, 1], [7, 0, -4.1, 1.75, .8, 1], [2, 0, -3.6, 2.15, 0, 1.2], [4, 0, -4.7, 2.7, .5, .9], [1, 2, -5.8, 1.2, .2, 1], [6, 2, -6.9, 1.6, 0, 1.1], [2, 2, -6.15, 1.95, 0, 1.2],
    [3, 1, -3.7, 5.9, .3, 1], [2, 1, -3.2, 6.5, 0, 1.2], [0, 1, -4.5, 6.9, .7, .9], [5, 1, -4.2, 8.2, 2, 1], [4, 2, -6.4, 6.6, .9, 1], [7, 2, -7.3, 7.3, .2, 1.1], [6, 0, -4.6, 11.2, 0, 1.1], [1, 0, -5.8, 11.9, .6, 1],
  ]) { const [make, reach, bolt] = QUIET[k], g = new T.Group(), b = new T.Group(); mesh(shaped[k] ||= make(), SKY[c], null, b); if (bolt) mesh(new T.CylinderGeometry(.045, .045, .06, 12), dkM, bolt, b, { line: false, cast: false }).rotation.x = 1.57; b.rotation.z = turn; b.scale.setScalar(z); b.position.z = .09 * z; g.add(b); item(g, x, y, reach * z); }
  // volumes: plywood pyramids, with every edge inked as thick as an outline
  const birch = mat(HALL), inkM = new T.MeshBasicMaterial({ color: INK });
  for (const [x, y, r, a] of [[-2.35, 2.75, .7, .4], [-2.75, 9, .85, 1.5], [-5.1, 4.5, 1.05, 2.2]]) { const g = new T.Group(), c = new T.ConeGeometry(r, r * .55, 3).toNonIndexed().rotateX(1.57).rotateZ(a).translate(0, 0, r * .275 + .014); c.computeVertexNormals(); mesh(c, birch, null, g, { line: false }); const e = new T.EdgesGeometry(c).attributes.position; for (let i = 0; i < e.count; i += 2) { const A = new T.Vector3().fromBufferAttribute(e, i), B = new T.Vector3().fromBufferAttribute(e, i + 1), t = mesh(pill(.02, A.distanceTo(B)), inkM, null, g, { line: false, cast: false }); t.position.copy(A).lerp(B, .5); t.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), B.sub(A).normalize()); } item(g, x, y, r); }
  join(edge);
  // a move still to come is a bolt hole in the wall
  const holds = Array.from({ length: MOVES }, () => { const g = new T.Group(); sc.add(g); const nut = new T.Group(); mesh(new T.CircleGeometry(.05, 18), inkM, [0, 0, .014], nut, { line: false, cast: false }); mesh(new T.RingGeometry(.05, .072, 18), SKY[1], [0, 0, .012], nut, { line: false, cast: false }); g.add(nut); return { g, nut, t: 0, h: null }; });
  // two secrets for the home wall: a bolt with its nut on crooked, and the setter's clipboard on a hook. put() moves them to wherever the page wants them
  const props = { nut: new T.Group(), note: new T.Group() }; { const steel = mat(0xe3ecf1), n = props.nut, c = props.note; mesh(new T.CylinderGeometry(.1, .1, .03, 20), steel, [0, 0, .02], n, { w: .024 }).rotation.x = 1.57; mesh(new T.CylinderGeometry(.034, .034, .26, 12), dkM, [0, 0, .13], n, { line: false }).rotation.x = 1.57; const h = mesh(new T.CylinderGeometry(.085, .085, .07, 6), steel, [.004, .006, .15], n, { w: .024 }); h.rotation.set(1.3, 0, .28); for (let i = 0; i < 3; i++) mesh(new T.TorusGeometry(.036, .007, 5, 14), steel, [0, 0, .2 + i * .024], n, { line: false });
    const paper = canvas(128, 160, (g, w, q) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, q); g.fillStyle = '#1c1340'; for (const [y, l] of [[34, 78], [58, 92], [82, 60], [106, 84], [130, 44]]) g.fillRect(16, y, l, 7); }); paper.colorSpace = T.SRGBColorSpace;
    const hang = new T.Group(); hang.position.set(0, .3, 0); hang.rotation.z = -.07; c.add(hang); const plate = (a, b, d, m, p) => { mesh(box(a, b, d), m, p, hang, { line: false }); mesh(box(a + .044, b + .044, d), dkM, [p[0], p[1], p[2] - .008], hang, { line: false }); }; plate(.46, .62, .035, mat(CORAL), [0, -.36, .05]); // flat things get their line from an ink sheet behind them
    mesh(new T.PlaneGeometry(.38, .48), mat(0xffffff, { map: paper }), [0, -.4, .07], hang, { line: false, cast: false }); plate(.2, .07, .05, steel, [0, -.09, .08]); mesh(new T.TorusGeometry(.045, .012, 6, 18), dkM, [0, -.02, .06], hang, { line: false }); mesh(new T.CylinderGeometry(.016, .016, .14, 8), dkM, [0, .3, .06], c, { line: false }).rotation.x = 1.57; mesh(pill(.016, .05), dkM, [0, .325, .13], c, { line: false }); for (const g of [n, c]) { sc.add(g); g.visible = false; } }
  const flying = new T.Group(); sc.add(flying); let flyT = 0;
  const burst = t => 1.38 + .27 * POW[t], starT = canvas(256, 256, g => { g.translate(128, 128); g.fillStyle = '#fff'; g.strokeStyle = '#1c1340'; g.lineWidth = 7; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i < 26; i++) { const r = i % 2 ? 68 + (i * 7 % 11) : 98 + (i * 37 % 25), a = (i + (i * 5 % 3) * .13) / 26 * 6.283; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); g.stroke(); }); starT.colorSpace = T.SRGBColorSpace;
  const star = new T.Mesh(new T.PlaneGeometry(1, 1, 20, 20), new T.MeshBasicMaterial({ map: starT, alphaTest: .5 })), flat = star.geometry.attributes.position.clone(); star.frustumCulled = false; star.material.onBeforeCompile = s => sunk(s, .26); sc.add(star);
  // ---------- chalk
  const N = 320, P = Array.from({ length: N }, () => ({ p: [0, -99, 0], v: [0, 0, 0], a: 2, l: 1, s: 0, c: [1, 1, 1] })); let pi = 0;
  const pg = new T.BufferGeometry(), pa = new T.BufferAttribute(new Float32Array(N * 3), 3), pb = new T.BufferAttribute(new Float32Array(N * 4), 4), pc = new T.BufferAttribute(new Float32Array(N * 3), 3); pg.setAttribute('position', pa); pg.setAttribute('b', pb); pg.setAttribute('c', pc);
  const uH = { value: 800 }, dust = new T.Points(pg, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uH }, vertexShader: 'attribute vec4 b; attribute vec3 c; varying vec4 vb; varying vec3 vc; varying float px; uniform float uH; void main(){ vb=b; vc=c; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; px=gl_PointSize=b.x*uH*1.69/-m.z; if(px<9.) gl_Position=vec4(2.,2.,2.,1.); }', fragmentShader: `varying vec4 vb; varying vec3 vc; varying float px; void main(){ vec2 q=gl_PointCoord-.5; float d=length(q); if(d>.5||vb.y<.02) discard; float w=.5-2.5/px; gl_FragColor=vec4(mix(vc,vec3(.0116,.0065,.0513),vb.z*smoothstep(w-.02,w,d)),1.);\n#include <colorspace_fragment>\n }` })); dust.frustumCulled = false; sc.add(dust);
  const c0 = new T.Color(); const puff = (p, n, sp, size, color = 0xffffff, up = .4, life = .9, dir = [0, 0, .1], ring = 0) => { for (let i = 0; i < n; i++) { const o = P[pi++ % N], a = Math.random() * 6.283, k = Math.sqrt(Math.random()) * sp + ring; o.p = add(p, [Math.cos(a), Math.sin(a), 0], ring); o.v = [Math.cos(a) * k + dir[0], Math.sin(a) * k + up + dir[1], Math.random() * dir[2] * sp]; o.a = 0; o.l = life * (.6 + Math.random() * .8); o.s = size * (.5 + Math.random()); c0.set(color); o.c = [c0.r, c0.g, c0.b]; } };
  // ---------- the gym behind
  const hall = new T.Group(); sc.add(hall); const far = o => ({ line: false, cast: false, ...o });
  mesh(new T.PlaneGeometry(60, 30), mat(HALL), [4, 9, -11], hall, far()); const matT = canvas(256, 256, (g, w) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, w); g.fillStyle = 'rgba(28,19,64,.42)'; for (let i = 0; i < 16; i++) for (let j = 0; j < 7; j++) { g.beginPath(); g.arc((i + (j % 2) * .5 + .25) * 16, w - 8 - j * 11, 5.4 - j * .75, 0, 7); g.fill(); } g.fillStyle = '#1c1340'; g.fillRect(0, 0, w, 5); g.fillRect(0, 0, 5, w); }); matT.colorSpace = T.SRGBColorSpace; matT.repeat.set(24, 16); matT.offset.x = .42;
  const fl = mesh(new T.PlaneGeometry(60, 40), mat(NAVY, { map: matT }), [0, 0, 7], hall, far()); fl.rotation.x = -1.57; mesh(box(60, .07, .05), new T.MeshBasicMaterial({ color: INK }), [0, .03, -10.95], hall, far());
  const winM = new T.MeshBasicMaterial({ color: 0xffffff }), frame = new T.MeshBasicMaterial({ color: INK }); for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) { mesh(new T.PlaneGeometry(1.5, 1.7), winM, [2.6 + i * 3.6, 4.6 + j * 2.1, -10.9], hall, far()); mesh(box(1.7, .1, .12), frame, [2.6 + i * 3.6, 3.7 + j * 2.1, -10.85], hall, far()); mesh(box(.08, 1.8, .12), frame, [2.6 + i * 3.6, 4.6 + j * 2.1, -10.85], hall, far()); }
  const fw = new T.Group(); fw.position.set(5.4, 7.6, -7.2); fw.rotation.set(.1, -.42, 0); hall.add(fw); const fwb = new T.Group(); fw.add(fwb); mesh(box(4.4, 17, .6), mat(CORAL), null, fwb, { cast: false }); const farHold = mat(0xd8684a); for (let i = 0; i < 26; i++) { const h = mesh(ball(R(.1, .2), 10), farHold, [R(-2, 2), -7.5 + i * .6, .34], fwb, far()); h.scale.set(R(.9, 1.7), R(.5, .9), .6); h.rotation.z = R(-1, 1); }
  const rail = frame, slab = mat(0xffffff), FLOOR = [2.81, 7.41]; for (const f of FLOOR) { mesh(box(9, .22, 2), slab, [5.9, f - .11, -3.6], hall, { cast: false }); mesh(pill(.045, 8.6), rail, [5.9, f + 1.01, -2.72], hall, { cast: false }).rotation.z = 1.57; for (let i = 0; i < 18; i++) mesh(new T.CylinderGeometry(.018, .018, 1.1, 6), rail, [1.55 + i * .5, f + .49, -2.72], hall, far()); }
  for (let i = 0; i < 3; i++) { const x = 1.95 + i * 2.6; mesh(new T.CylinderGeometry(.012, .012, 4, 5), frame, [x, 14.1, -2.4], hall, far()); mesh(new T.ConeGeometry(.42, .34, 20, 1, true), mat(i === 1 ? 0xffffff : CORAL, { side: T.DoubleSide }), [x, 12.1, -2.4], hall, far()); mesh(ball(.14), new T.MeshBasicMaterial({ color: 0xfff6d8 }), [x, 11.95, -2.4], hall, far()); }
  { const st = new T.Group(); for (const o of [...hall.children]) if (o !== fw) st.add(o); hall.add(st); join(st); join(fwb); }
  // everyone in the gym is dressed from the same wardrobe. Each has a few poses, drawn once and swapped like comic frames.
  const folk = [], M = { ink: mat(INK) }, climbJ = a => ({ H: [0, 1.5, .46], C: [a * .04, 2.24, .5], hs: [1, a * .12, 0], ss: [1, -a * .16, 0], hands: [-1, 1].map(s => take({ p: [s * .42, 2.95 + s * a * .3, -.2], a: 0, b: 0, t: 1 }, s)), feet: [-1, 1].map(s => (s === a ? smear(s * .42, .62 - s * a * .22, 0, 0, s) : onHold({ p: [s * .42, .5 - s * a * .22, -.1], a: 0, b: 0, t: 4 }, s))), look: norm([.2, .6, -.6]), face: {} });
  function person(x, y, z, kind, par = hall, seed = folk.length + 3) {
    let r = 0; const rr = () => { const x = Math.sin(++r * 127.1 + seed * 311.7) * 43758.5; return x - Math.floor(x); }, lk = anyLook(rr); lk.hat = rr() < .55 ? 0 : 1 + Math.floor(rr() * 3); if (lk.cut === 1) lk.cut = 0; const act = REACT[folk.length % REACT.length], f = makeFigure(kit, lk, true), g = new T.Group(); g.position.set(x, y, z); g.scale.setScalar(.74); par.add(g);
    const js = kind === 'climb' ? [climbJ(1), climbJ(-1)] : kind === 'walk' ? [stand('down', 0), stand('down', 2)] : [stand(kind, seed), stand(act, seed, { a: 1 }), stand(act, seed + 1, { a: -1 })]; if (kind === 'walk') js.forEach((j, i) => { const w = i ? 1 : -1; j.feet[0].p[2] += w * .24; j.feet[1].p[2] -= w * .24; j.hands[0].p = [-.4, 1.2, w * -.3]; j.hands[1].p = [.4, 1.2, w * .3]; });
    const pose = js.map((j, i) => { f.update({ ...j, face: { mouth: i && js.length > 2 ? (/shout|head/.test(act) ? 'oh' : 'grin') : seed % 3 ? 'calm' : 'grin' } }); const m = f.bake(); m.castShadow = y < 1 && kind !== 'climb'; g.add(m); return m; }); f.root.removeFromParent(); folk.push({ g, pose, kind, act, late: rr() * .55, rate: 2.4 + rr() * 4, dull: .22 + rr() * .3, ph: seed * 1.7, x, y }); }
  // built one at a time (see more), so a phone never stops to dress the whole gym at once
  const REACT = ['clap', 'up', 'point', 'shout', 'fist', 'head'], todo = [[1.95, FLOOR[0], -3.1, 'rail'], [2.72, FLOOR[0], -3.2, 'rail'], [2.5, 0, -1.2, 'belay'], [3.5, 0, .1, 'hip'], [-1.15, -1.9, .3, 'climb', fw], [.6, .4, .3, 'climb', fw], [3.6, FLOOR[0], -3.1, 'rail'], [2.05, FLOOR[1], -3.1, 'rail'], [3, FLOOR[1], -3.2, 'rail'], [-1.2, 4, .3, 'climb', fw], [5, 0, -4, 'walk'], [3, 0, -5.5, 'walk'], [4.6, FLOOR[0], -3.2, 'rail'], [6.2, FLOOR[0], -3.1, 'rail'], [4.3, FLOOR[1], -3.1, 'rail']], more = () => { if (todo.length) person(...todo.shift()); return todo.length; };
  const dog = new T.Group(); dog.position.set(2.28, 2.83, -2.98); hall.add(dog); const dm = mat(0xe8a85c), dw = mat(0xfff3e0); mesh(pill(.13, .26), dm, [.12, .28, -.1], dog).rotation.set(1.0, 0, 0); [-.07, .07].forEach(s => mesh(pill(.04, .2), dw, [.12 + s, .13, .02], dog)); const dh = new T.Group(); dh.position.set(.12, .5, .06); dog.add(dh); mesh(ball(.13, 16), dm, null, dh); mesh(ball(.08, 14), dw, [0, -.035, .1], dh); mesh(ball(.028, 10), M.ink, [0, -.01, .175], dh, { line: false }); [-1, 1].forEach(s => { mesh(ball(.018, 8), M.ink, [s * .052, .035, .118], dh, { line: false, cast: false }); const e = mesh(pill(.036, .08), mat(0xb8743a), [s * .115, .03, -.01], dh); e.rotation.z = s * .35; }); const dt = new T.Group(); dt.position.set(.12, .24, -.28); dog.add(dt); mesh(pill(.03, .2), dm, [0, .12, 0], dt);
  // ---------- the climber
  const sim = makeSim(wallZ, {
    hit: (k, t, pw, p) => { const q = add(p, [0, 0, .12]); puff(q, 10 + pw * 12, 1 + pw, .1 + pw * .05, 0xffffff, .2, .8, [0, 0, .1], .72); puff(q, 6 + pw * 8, 1.6 + pw, .05, COL[t], .2, .7, [0, 0, .1], .78); },
    grab: (k, t, pw, p) => puff(add(p, [0, -.24, .1]), 5 + pw * 5, .5, .08, 0xffffff, -.5, .8), step: p => puff(p, 3, .4, .05, 0xffffff, .1, .5), miss: (k, p) => puff(p, 16, 1.2, .08, 0xffffff, -.6, 1), chalk: p => { puff(p, 7, .5, .11, 0xffffff, .5, 1.1); on.chalk && on.chalk(); },
  });
  const LX = -1.4; // where the climber stands in the locker: well along the wall, so there's nothing but wall behind the arrows
  let me = null, dress = false, spin = 0, spun = 0, clock = 0; const seats = [.0, .0];
  function climbing() {
    const s = sim, t = s.t, { yaw, pit } = s, c = Math.sqrt(1 - pit * pit);
    const mouth = s.dangle > .4 ? 'oh' : s.tremble > .3 ? 'grit' : s.pump || s.smile > .6 ? 'grin' : s.fly && s.fly.t >= 4 ? 'oh' : 'calm';
    return { ...s.body(), arch: .035 + s.dangle * .03, bag: s.bag.p[0], look: [Math.sin(yaw) * c, pit, -Math.cos(yaw) * c], hair: s.hair.map(o => o.p), face: { blink: s.blink, mouth, brow: s.flash + s.dangle - s.tremble * .6, gx: s.lookTo === 'cam' ? 1 : clamp(Math.sin(t * .8) * .5, -1, 1), gy: 0 } };
  }
  let cheerF = 0, cheerAt = 0, cheerWas = 0, frozen = false;
  function figure() {
    const s = sim, t = s.t; if (dress) { me.root.position.set(LX, 0, 1.75); me.root.rotation.y = Math.PI + spin; const J = stand('hip', clock, { blink: s.blink, mouth: clock - cheerF < 1.1 ? 'grin' : 'calm', brow: clock - cheerF < 1.1 ? .6 : 0, look: [Math.sin(clock * .5) * .16 + clamp(Math.sin(spin), -.6, .6) * .9 * clamp(Math.cos(spin) * 2), .02, -1] }); me.update(J); }
    else { me.root.position.set(0, 0, 0); me.root.rotation.y = 0; me.update(climbing()); s.hairRoot = me.hairRoot; }
    holds.forEach((o, k) => { const ty = s.tiers[k] || 0, v = s.holds[k]; if (k >= s.spots.length) return; if (o.t !== ty) { if (o.h) o.g.remove(o.h); o.h = ty ? holdMesh(ty, o.g) : null; o.t = ty; } o.nut.visible = !ty && !o.hid; if (o.h && v) { const z = v.size.p[0]; o.h.scale.set(z * 1.05, z * 1.05, 2 - z); o.h.rotation.set(Math.sin(t * 34 + k) * v.wob * .14, Math.cos(t * 29 + k) * v.wob * .12, v.spin.p[0] + s.spots[k][2] * .017); } });
    if (s.fly) { const f = s.fly; if (flyT !== f.t) { flying.clear(); holdMesh(f.t, flying); flyT = f.t; } const u = clamp((t - f.t0) / f.dur), e = u * u * (2 - u) * .4 + u * .6; flying.visible = t > f.t0; const p = mix(f.from, f.to, e); p[1] += Math.sin(u * 3.14) * 1.1; flying.position.set(...p); flying.rotation.set((1 - u) * 5, (1 - u) * 3, (1 - u) * 9); if (Math.random() < .5) puff(p, 1, .1, .06, COL[f.t], 0, .4, [0, 0, 0]); } else { flying.visible = false; flyT = 0; }
    // the wall takes the hit: a ripple runs out through the panels
    const hit = s.lastHit, age = hit ? t - hit.at : 9, push = (x, y) => { const r = Math.hypot(x - hit.p[0], y - hit.p[1]); return r < 4 ? -.13 * POW[hit.t] * Math.exp(-age * 4 - r * .7) * Math.cos(r * 3.4 - age * 17) * clamp(age * 7 - r + 1) : 0; };
    if (age < 1.1 || ripple) { ripple = age < 1.1; for (let i = 0; i < wp.count; i++) wp.setZ(i, wz[i] + (ripple ? push(wp.getX(i), wp.getY(i)) : 0)); wp.needsUpdate = true; wg.computeVertexNormals(); }
    // the starburst is bent to the wall, lean, ripple and all, so the wall never cuts through it
    star.visible = age < .5; if (star.visible) { const c = Math.cos(hit.at), n = Math.sin(hit.at), k = burst(hit.t) * (age < .1 ? .55 + age * 4.5 : 1), p = star.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const u = flat.getX(i) * k, v = flat.getY(i) * k, x = hit.p[0] + u * c - v * n, y = hit.p[1] + u * n + v * c; p.setXYZ(i, x, y, wallZ(x, y) + push(x, y) + .035); } p.needsUpdate = true; }
    if (s.cheer > cheerWas + .05) cheerAt = clock; cheerWas = s.cheer;
    for (const f of folk) { const c = f.kind === 'climb' || f.kind === 'walk' || (!frozen && clock - cheerAt < f.late) ? 0 : Math.max(0, s.cheer - f.dull), w = clock * 1.2 + f.ph; let n = 0; if (f.kind === 'climb') { n = Math.floor(w * .45) % 2; f.g.position.y = f.y + .16 * Math.sin(w * .5); } else if (f.kind === 'walk') { n = Math.floor(w * 1.7) % 2; f.g.position.x = f.x + Math.sin(w * .12) * 4; f.g.rotation.y = Math.cos(w * .12) > 0 ? -1.57 : 1.57; f.g.position.y = Math.abs(Math.sin(w * 1.7 * 3.14)) * .03; } else { n = c > .02 ? 1 + Math.floor(clock * f.rate + f.ph) % 2 : 0; f.g.position.y = f.y + (/up|fist/.test(f.act) ? Math.abs(Math.sin(clock * f.rate * 1.6 + f.ph)) * c * .25 : 0); f.g.rotation.set(0, Math.PI + .5 + Math.sin(w * .4) * .16, Math.sin(w * .7) * .025); } f.pose.forEach((p, i) => { p.visible = i === n; }); }
    { const lo = me && C0()[1] > FLOOR[1] + .5; dog.position.y = (lo ? FLOOR[1] : FLOOR[0]) + .02 + Math.abs(Math.sin(clock * 11)) * Math.max(0, s.dog - .3) * .16; } dt.rotation.z = Math.sin(clock * (7 + s.dog * 12)) * (.35 + s.dog * .5); dt.rotation.x = -.6; dh.lookAt(C0()[0], C0()[1], 3); dh.rotateZ(Math.sin(clock * .8) * .14);
  }
  const C0 = () => (view === 'dress' ? [LX, 2, 0] : sim.chest.p); let ripple = false, W = 0, Hh = 0, gap = null;
  function size(w = cv.clientWidth, h = cv.clientHeight) { if ((w === W && h === Hh) || !w || !h) return; W = w; Hh = h; gl.setSize(w, h, false); cam.aspect = w / h; uH.value = h * dpr; }
  // Each view says what to look at and how much of it must fit. gap is the part of the picture the page leaves clear: the camera shifts so the view sits in the middle of it.
  const off = [-.22, .015, 1], VIEW = {
    home: () => ({ at: [sim.cam.p[0] + .2, sim.cam.p[1] - .15, 0], h: 3.9, w: 2.7, dir: off }),
    icon: () => ({ at: [sim.cam.p[0] - .2, sim.cam.p[1] + .52, 0], h: 2.3, w: 2.1, dir: off }), // the app icon: head, shoulders and the hold
    climb: () => ({ at: [sim.cam.p[0] + .1, sim.cam.p[1] + .07, 0], h: 4.05, w: 2.7, dir: off }),
    route: () => { const n = sim.spots.length, lo = 1.4, hi = Math.max(sim.spots[n - 1][1] + 1.2, 6); return { at: [.1, (lo + hi) / 2, .2], h: hi - lo, w: 3, dir: off }; },
    dress: () => ({ at: [LX, 1.47, 1.75], h: 3.25, w: 1.18, dir: [-.05, .02, 1] }) };
  let view = 'home'; const eye = new T.Vector3();
  let posing = false, words = [], tall = 4; function aimCam() {
    if (!posing) size(); const s = sim, t = s.t, tan = Math.tan(cam.fov * Math.PI / 360), v = VIEW[view](), g = gap || { x: 0, y: 0, w: W, h: Hh }; tall = Math.max(v.h * Hh / g.h, v.w * Hh / g.w) * (view === 'climb' ? 1 - s.zoom * .06 : 1); const D = tall / (2 * tan), mv = dress ? 0 : 1;
    const sh = s.shake * .05 * mv, jx = (Math.sin(t * 71) + Math.sin(t * 113)) * sh, jy = (Math.cos(t * 83) + Math.sin(t * 97)) * sh, x = v.at[0] + jx, y = v.at[1] + jy;
    cam.position.set(x + v.dir[0] * D + Math.sin(t * .23) * .2 * mv, y + v.dir[1] * D + Math.sin(t * .31) * .1 * mv, v.at[2] + D); cam.lookAt(x, y, v.at[2]); cam.rotation.z += s.kick.p[0] * .012 * mv; cam.setViewOffset(W, Hh, W / 2 - g.x - g.w / 2, Hh / 2 - g.y - g.h / 2, W, Hh); cam.far = D + 60; cam.updateProjectionMatrix(); return v;
  }
  // quiet holds, volumes and bolt holes that would end up behind the page's words are taken off the wall
  function clear() {
    if (!posing) size(); if (!W || !sim.cam) return; const s = sim, was = s.cam.p; s.cam.p = [was[0], s.view[1], was[2]]; aimCam(); cam.updateMatrixWorld(); const hid = (p, r) => { const [x, y] = where(p), d = r * 1.2 * Hh / tall + 5; return words.some(w => x + d > w.x && x - d < w.x + w.w && y + d > w.y && y - d < w.y + w.h); };
    for (const o of items) o.g.visible = !dress && !hid(o.p, o.r); holds.forEach((o, k) => { o.hid = k < s.spots.length && hid(s.at(k), .08); }); s.cam.p = was;
  }
  function draw(dtR) {
    const s = sim, v = aimCam();
    const cy = dress ? 1.4 : v.at[1], dim = dress ? 0 : s.dim, reach = clamp(tall / 2 + .8, 4.2, 9), sc2 = sun.shadow.camera; if (Math.abs(sc2.top - reach) > .4) { sc2.left = sc2.bottom = -reach; sc2.right = sc2.top = reach; sc2.updateProjectionMatrix(); }
    hemi.intensity = 1.35 * (1 - dim * .25); sun.intensity = 2.5 * (1 - dim * .2); const lx = dress ? LX : 0; sun.position.set(lx - 4.5, cy + 7, dress ? 9.5 : 7.5); sun.target.position.set(lx, cy - .3, dress ? 1 : 0); sc.background.set(HALL).multiplyScalar(1 - dim * .5);
    P.forEach((o, i) => { if (o.a > 1) { pb.setXYZW(i, 0, 0, 0, 0); return; } const d = dtR * s.slow; o.a += d / o.l; o.v = o.v.map(v => v * Math.exp(-d * 2.6)); o.v[1] -= d * .5; o.p = add(o.p, o.v, d); const u = clamp(o.a); pa.setXYZ(i, ...o.p); pb.setXYZW(i, o.s * (u < .2 ? u * 5 : 1) * (1 - Math.max(0, u - .4) / .6), 1 - u + .03, 1, i); pc.setXYZ(i, ...o.c); }); pa.needsUpdate = pb.needsUpdate = pc.needsUpdate = true;
    gl.render(sc, cam);
  }
  const quality = q => { dpr = q; gl.setPixelRatio(dpr); uDot.value = 4.6 * dpr; uH.value = Hh * dpr; };
  const where = p => { eye.set(...(p === 'climber' ? add(C0(), [0, -.35, 0]) : Array.isArray(p) ? p : sim.at(p))).project(cam); return [(eye.x + 1) / 2 * W, (1 - eye.y) / 2 * Hh]; };
  const still = (dt = 0) => { frozen = true; figure(); if (me.tail && !dress) { sim.rest(); me.update(climbing()); } draw(dt); frozen = false; }, api = { sim, still, more, items, burst, fig: () => me, ready: () => (gl.compileAsync ? gl.compileAsync(sc, cam) : Promise.resolve()),
    // a route with its results so far. The climber is already in place, at rest
    load(n, tiers, seed) { sim.load(n, tiers, seed); holds.forEach((o, k) => { const p = sim.spots[k]; o.g.visible = !!p && !dress; if (p) { o.g.position.set(p[0], p[1], wallZ(p[0], p[1])); o.g.rotation.x = p[1] > 3.3 ? .168 : 0; } }); P.forEach(o => { o.a = 2; }); clear(); if (me && !dress) for (let i = 0; i < 48; i++) { sim.step(1 / 60); if (i % 8 === 0) figure(); } },
    // v: which view. g: the part of the picture the page leaves clear. w: the boxes its words sit in
    look(v, g, w = []) { view = v; gap = g; words = w; const d = v === 'dress'; if (d !== dress) { dress = d; spin = d ? .35 : 0; cheerF = -9; } holds.forEach((o, k) => { o.g.visible = !d && k < sim.spots.length; }); for (const k in props) props[k].visible = false; clear(); },
    // hang a secret on the wall behind this point of the page. unit: how many pixels one unit of it should be
    put(k, x, y, unit) { aimCam(); cam.updateMatrixWorld(); const o = cam.position, d = eye.set(x / W * 2 - 1, 1 - y / Hh * 2, .5).unproject(cam).sub(o); let u = -o.z / d.z; for (let i = 0; i < 4; i++) u = (wallZ(0, o.y + d.y * u) - o.z) / d.z; const p = props[k], Y = o.y + d.y * u; p.position.set(o.x + d.x * u, Y, wallZ(0, Y)); p.rotation.x = Y > 3.3 ? .168 : 0; p.scale.setScalar(unit * tall / Hh); p.visible = true; },
    wear(l) { const old = me; me = makeFigure(kit, l); sc.add(me.root); if (old) old.dispose(); if (dress && old) cheerF = clock; },
    tick(real) { sim.step(dress ? 0 : real); clock += real; if (dress) { sim.blink = Math.max(0, sim.blink - real * 7); if (clock > spun) { sim.blink = 1; spun = clock + 2 + Math.random() * 3; } } figure(); draw(real); },
    turn(a) { spin += a; }, chalk: () => sim.chalk(), jug() { if (sim.holds[0]) sim.holds[0].spin.v[0] = 60; },
    // where something is in the picture, in page pixels from its top left corner
    where,
    // slower phones get a softer picture before anything else
    softer() { if (dpr <= 1) return false; quality(Math.max(1, dpr * .72)); return true; },
    // one picture at a set size, drawn straight on to another canvas
    snap(ctx, w, h, v, g, over = []) { const was = [W, Hh, view, gap, dpr, dress, words]; quality(1); words = over; uDot.value = h / 180; posing = true; for (const k in props) props[k].visible = false; dress = v === 'dress'; view = v; gap = g; size(w, h); while (more()); clear(); figure(); draw(0); ctx.drawImage(cv, 0, 0, w, h); [, , view, gap, , dress, words] = was; posing = false; quality(was[4]); W = 0; size(was[0], was[1]); clear(); if (was[0]) still(); },
    info: () => ({ ...gl.info.render, ...gl.info.memory }), dispose() { me.dispose(); gl.dispose(); gl.forceContextLoss(); } };
  api.wear(look); return api;
}
