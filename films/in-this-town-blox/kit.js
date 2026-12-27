// Vinyl-toy town kit: materials, characters, shoes, houses. Everything is built in code.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export const TAU = Math.PI * 2, cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, u) => a + (b - a) * u;
export const sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const DECALS = [];   // flat face decals: hidden while ambient occlusion is computed
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ---- textures ----
function tex(w, h, draw, rep, color) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rep) t.repeat.set(...rep); t.anisotropy = 8; if (color) t.colorSpace = THREE.SRGBColorSpace; return t; }
const weave = tex(256, 256, (x, w) => { x.fillStyle = '#808080'; x.fillRect(0, 0, w, w); for (let j = 0; j < 32; j++) for (let i = 0; i < 32; i++) { const o = (i + j) % 2; x.fillStyle = o ? '#b4b4b4' : '#606060'; x.beginPath(); x.ellipse(i * 8 + 4, j * 8 + 4, o ? 4.4 : 2.6, o ? 2.6 : 4.4, 0, 0, TAU); x.fill(); } }, [5, 5]);
const knit = tex(256, 256, (x, w) => { x.fillStyle = '#555'; x.fillRect(0, 0, w, w); x.strokeStyle = '#ccc'; x.lineWidth = 7; for (let i = 0; i < 8; i++) for (let j = -1; j < 17; j++) { const a = i * 32 + 16, y = j * 16; x.beginPath(); x.moveTo(a - 13, y); x.lineTo(a, y + 12); x.lineTo(a + 13, y); x.stroke(); } }, [3, 3]);
const R0 = rng(4), speck = tex(256, 256, (x, w) => { x.fillStyle = '#808080'; x.fillRect(0, 0, w, w); for (let i = 0; i < 5000; i++) { const v = 90 + R0() * 80 | 0; x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(R0() * w, R0() * w, 2, 2); } }, [3, 3]);
const siding = tex(64, 512, (x, w, h) => { for (let i = 0; i < 16; i++) { const g = x.createLinearGradient(0, i * 32, 0, i * 32 + 32); g.addColorStop(0, '#111'); g.addColorStop(.12, '#777'); g.addColorStop(1, '#eee'); x.fillStyle = g; x.fillRect(0, i * 32, w, 32); } });
export const M = {
  skin: c => new THREE.MeshPhysicalMaterial({ color: c, roughness: .52, sheen: .6, sheenRoughness: .5, sheenColor: '#ff9a70', bumpMap: speck, bumpScale: .12, clearcoat: .12, clearcoatRoughness: .5 }),
  cloth: (c, k = 0) => new THREE.MeshPhysicalMaterial({ color: c, roughness: .92, bumpMap: k ? knit : weave, bumpScale: k ? 1.1 : .7, sheen: .7, sheenRoughness: .6, sheenColor: new THREE.Color(c).lerp(new THREE.Color('#fff'), .4) }),
  gloss: (c, r = .28) => new THREE.MeshPhysicalMaterial({ color: c, roughness: r, clearcoat: .9, clearcoatRoughness: .12 }),
  matte: (c, r = .85) => new THREE.MeshStandardMaterial({ color: c, roughness: r, bumpMap: null }),
  metal: (c, r = .25) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 1 }),
};
export function mesh(g, m, p, r, s) { const o = new THREE.Mesh(g, m); if (p) o.position.set(...p); if (r) o.rotation.set(...r); if (s) typeof s === 'number' ? o.scale.setScalar(s) : o.scale.set(...s); o.castShadow = o.receiveShadow = true; return o; }
export const rbox = (w, h, d, r = .08, seg = 5) => new RoundedBoxGeometry(w, h, d, seg, r);
const sph = new THREE.SphereGeometry(1, 40, 28), tor = (R, r) => new THREE.TorusGeometry(R, r, 16, 48);
const add = (g, ...a) => { a.forEach(o => g.add(o)); return g; };
function tube(pts, r, m, n = 24) { return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V(...p))), n, r, 10), m); }

// ---- shoe: unit size; opening (ankle) at y=.36, z=-.14 ----
const outline = u => { const c = Math.cos(u), s = Math.sin(u), z = .09 + .5 * s, wd = lerp(.165, .215, sm(-.4, .28, z)); return [Math.sign(c) * Math.abs(c) ** .72 * wd, z]; };
const topH = z => lerp(.335, .165, sm(-.03, .36, z)) + .03 * sm(-.2, -.42, z);
function grid(f, nu, nv, col) {
  const p = [], uv = [], ix = [], cs = []; const C = new THREE.Color();
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const q = f(i / nu * TAU, j / nv); p.push(...q); uv.push(i / nu * 4, j / nv); if (col) { C.set(col(q, j / nv)); cs.push(C.r, C.g, C.b); } }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; ix.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); if (col) g.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
export function shoe(o) {
  const g = new THREE.Group(), SO = .095;
  const upper = grid((u, v) => { const [x, z] = outline(u), k = (1 - v ** 2.7) ** (1 / 2.3), zz = .06 + (z - .06) * k; return [x * k, SO - .01 + topH(zz) * v ** .92, zz]; }, 96, 40);
  const mu = o.leather ? new THREE.MeshPhysicalMaterial({ color: o.color, roughness: .3, clearcoat: .8, clearcoatRoughness: .18, bumpMap: speck, bumpScale: .25, side: 2 }) : Object.assign(M.cloth(o.color), { side: 2 });
  add(g, mesh(upper, mu));
  const solef = (u, v) => { const [x, z] = outline(u), e = 1.05 + .035 * Math.sin(v * Math.PI), k = v > .9 ? lerp(e, .5, (v - .9) * 10) : v < .1 ? lerp(.5, e, v * 10) : e; return [x * k, SO * (v < .1 ? 0 : v > .9 ? 1 : (v - .1) / .8), .09 + (z - .09) * (1 + (k - 1) * .6)]; };
  add(g, mesh(grid(solef, 96, 20), o.leather ? M.gloss('#2a1610', .5) : M.gloss('#fbf6ea', .45)));
  if (!o.leather) {
    const st = grid((u, v) => { const [x, z] = outline(u), k = 1.092; return [x * k, .036 + v * .02, .09 + (z - .09) * 1.056]; }, 96, 2); add(g, mesh(st, Object.assign(M.gloss(o.trim || '#ffffff', .4), { side: 2 })));
    // toe cap: the front of the same surface, slightly larger
    const cap = grid((u, v) => { const [x, z] = outline(u), k = (1 - v ** 2.7) ** (1 / 2.3), zz = .06 + (z - .06) * k; const f = 1.035; return [x * k * f, SO - .008 + (topH(zz) * v ** .92) * f + .003, zz * 1.012]; }, 128, 64), cm = Object.assign(M.gloss('#fffaf0', .4), { side: 2 }); cm.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vL;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvL = position;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vL;').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vL.z < .315 + 1.6 * vL.x * vL.x) discard;'); }; add(g, mesh(cap, cm));
    const ed = []; for (let i = -14; i <= 14; i++) { const x = i / 14 * .2, z = .315 + 1.6 * x * x, q = Math.min(1, Math.abs(x) / .213) , y = SO + topH(z) * 1.03 * Math.max(.02, (1 - q ** 2.3) ** (1 / 2.7)); ed.push([x * 1.03, y, z]); } add(g, tube(ed, .009, M.gloss('#fffaf0', .5), 60));
  }
  // laces over the tongue
  const lm = M.cloth(o.lace || '#ffffff'); for (let i = 0; i < 4; i++) { const z = .03 + i * .068, y = SO + topH(z) * .985; add(g, tube([[-.105, y - .035, z], [-.05, y + .008, z + .008], [0, y + .016, z + .012], [.05, y + .008, z + .008], [.105, y - .035, z]], .0135, lm)); }
  const ty = SO + topH(-.02) + .012; for (const s of [-1, 1]) { add(g, tube([[0, ty + .01, .02], [s * .05, ty + .05, .03], [s * .1, ty + .025, .04], [s * .06, ty, .035], [0, ty + .01, .02]], .012, lm)); add(g, tube([[0, ty + .01, .02], [s * .05, ty + .005, .07], [s * .085, ty - .04, .12]], .011, lm)); }
  // ankle opening
  const ay = SO + .325, col = mesh(tor(.128, .036), o.leather ? mu : M.cloth(o.trim2 || o.color), [0, ay, -.15], [Math.PI / 2 - .06, 0, 0], [1, 1.18, 1]); add(g, col);
  add(g, mesh(new THREE.CircleGeometry(.13, 32), new THREE.MeshStandardMaterial({ color: '#1a0d0a', roughness: 1 }), [0, ay + .004, -.15], [-Math.PI / 2, 0, 0], [1, 1.18, 1]));
  return g;
}

// ---- face ----
function eye(iris) {
  const g = new THREE.Group(), look = new THREE.Group();
  add(g, mesh(sph, new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: .18, clearcoat: 1, clearcoatRoughness: .05 }), null, null, [.118, .15, .06]));
  const d = (r, z, m) => { const o = mesh(sph, m, [0, 0, z], null, [r, r * 1.08, .022]); o.castShadow = false; return o; };
  add(look, d(.074, .05, M.gloss(iris, .3)), d(.047, .06, M.gloss('#0b0708', .15)));
  const hi = new THREE.MeshBasicMaterial({ color: '#ffffff' }); add(look, mesh(sph, hi, [.026, .034, .079], null, [.018, .021, .008]), mesh(sph, hi, [-.022, -.028, .08], null, [.008, .009, .005]));
  add(g, look); g.userData.look = look; return g;
}
function lid(m) { const g = new THREE.Group(), h = mesh(new THREE.SphereGeometry(1, 32, 16, 0, TAU, 0, Math.PI / 2), Object.assign(m.clone(), { side: 2 })); add(g, h); g.scale.set(.126, .158, .122); return g; }
export function mouthTex() { const c = document.createElement('canvas'); c.width = 384; c.height = 256; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, t }; }
function drawMouth(o, open, smile, wide) {   // open 0..1, smile -1..1
  const x = o.c.getContext('2d'); x.clearRect(0, 0, 384, 256); const w = 78 * wide, cx = 192, cy = 120, up = smile * 34, d = open * 92; x.lineCap = 'round'; x.lineJoin = 'round';
  const L = [cx - w, cy - up * .6], R = [cx + w, cy - up * .6], top = cy + up * .55, bot = cy + up * .9 + d;
  if (open < .07) { x.strokeStyle = '#5a1f1c'; x.lineWidth = 13; x.beginPath(); x.moveTo(...L); x.quadraticCurveTo(cx, cy + up * 1.5, ...R); x.stroke(); }
  else {
    const p = new Path2D(); p.moveTo(...L); p.quadraticCurveTo(cx, top + up * .3, ...R); p.bezierCurveTo(R[0] - 6, bot, L[0] + 6, bot, ...L); p.closePath(); x.fillStyle = '#5b1620'; x.fill(p); x.save(); x.clip(p);
    x.fillStyle = '#ff7f86'; x.beginPath(); x.ellipse(cx, bot + 4, w * .62, 14 + d * .34, 0, 0, TAU); x.fill(); x.fillStyle = '#fffdf6'; x.beginPath(); x.roundRect(cx - w * .8, cy - 60, w * 1.6, 60 + up * .62 + Math.min(20, 5 + d * .22), 12); x.fill(); x.restore();
    x.strokeStyle = '#6b2422'; x.lineWidth = 9; x.stroke(p);
  }
  o.t.needsUpdate = true;
}
const HW = 1.02, HH = .9, HD = .9;
export function character(o) {
  const root = new THREE.Group(), body = new THREE.Group(), head = new THREE.Group(), sk = M.skin(o.skin), H = {};
  add(root, body); const pants = o.jeans ? M.cloth(o.pants) : M.cloth(o.pants), top = M.cloth(o.top, o.knit);
  // legs: from the hip to the shoe opening, re-aimed every frame
  H.legs = [-1, 1].map(s => { const l = mesh(new THREE.CylinderGeometry(.125, .118, 1, 28), pants), c = mesh(tor(.118, .03), pants); add(root, l, c); return { l, c, s }; });
  H.shoes = [-1, 1].map(s => { const g = shoe(o.shoe); add(root, g); return g; });
  const hips = mesh(rbox(.56, .3, .38, .13), pants, [0, .62, 0]); add(body, hips);
  const torso = mesh(rbox(.66, .66, .43, .17, 7), top, [0, .98, 0]); add(body, torso);
  // arms
  H.arms = [-1, 1].map(s => { const sh = new THREE.Group(), el = new THREE.Group(); sh.position.set(s * .345, 1.19, 0); add(sh, mesh(sph, top, null, null, .125), mesh(new THREE.CapsuleGeometry(.105, .2, 8, 20), top, [0, -.14, 0])); el.position.y = -.28;
    add(el, mesh(sph, top, null, null, .106), mesh(new THREE.CapsuleGeometry(.1, .15, 8, 20), top, [0, -.11, 0]), mesh(tor(.092, .03), o.cuff ? M.cloth(o.cuff) : top, [0, -.225, 0], [Math.PI / 2, 0, 0]));
    const hd = new THREE.Group(); hd.position.y = -.31; add(hd, mesh(sph, sk, null, null, [.095, .105, .085]), mesh(sph, sk, [-s * .075, .012, .045], null, [.036, .052, .036])); add(el, hd); add(sh, el); add(body, sh); return { sh, el, hd, s }; });
  add(body, mesh(new THREE.CylinderGeometry(.12, .14, .14, 24), sk, [0, 1.33, 0]));
  // head
  head.position.y = 1.36; add(body, head); const hm = mesh(rbox(HW, HH, HD, .27, 10), sk, [0, .47, 0]); add(head, hm); const F = HD / 2;
  for (const s of [-1, 1]) add(head, mesh(sph, sk, [s * HW * .505, .42, -.02], null, [.06, .1, .085]));
  add(head, mesh(sph, sk, [0, .37, F + .015], null, [.052, .042, .045]));
  H.eyes = [-1, 1].map(s => { const e = eye(o.iris), g = new THREE.Group(); g.position.set(s * .2, .515, F - .012); const ld = lid(sk), lo = lid(sk); add(g, e, ld, lo); add(head, g); return { g, e, ld, lo, s }; });
  const bm = o.browMat || M.matte(o.hair, .8); H.brows = [-1, 1].map(s => { const b = mesh(new THREE.CapsuleGeometry(o.brow || .022, .15, 8, 16), bm, [s * .2, .735, F + .02], [0, 0, Math.PI / 2]); const g = new THREE.Group(); g.position.copy(b.position); b.position.set(0, 0, 0); add(g, b); add(head, g); return { g, s }; });
  H.mt = mouthTex(); const mp = mesh(new THREE.PlaneGeometry(.56, .373), new THREE.MeshStandardMaterial({ map: H.mt.t, transparent: true, roughness: .5, polygonOffset: true, polygonOffsetFactor: -2 }), [0, .215, F + .006]); mp.castShadow = false; DECALS.push(mp); add(head, mp);
  for (const s of [-1, 1]) { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,95,80,.5)'); gr.addColorStop(1, 'rgba(255,95,80,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const b = mesh(new THREE.PlaneGeometry(.26, .2), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: .6 }), [s * .305, .3, F + .003]); b.castShadow = false; DECALS.push(b); add(head, b);
    if (o.freckles) for (const [fx, fy] of [[-.04, .02], [.03, .035], [0, -.025]]) { const f = mesh(sph, new THREE.MeshStandardMaterial({ color: '#a85f3c', roughness: .8 }), [s * .3 + fx, .325 + fy, F + .001], null, [.013, .012, .004]); f.castShadow = false; add(head, f); } }
  o.dress?.({ head, body, torso, top, sk, F, H });
  root.userData = { body, head, H, o };
  return root;
}
// pose p: {s:[l,r] shoe sizes, sq squash, y, lean, twist, nod, tilt, turn, arms:[[x,z,elbow],[..]], open, smile, wide, look:[x,y], blink, brow, browT}
export function pose(c, p) {
  const { body, head, H } = c.userData, S = p.s || [1, 1], sq = p.sq || 0, off = i => Math.max(.165, .235 * S[i] - .02), up = (i) => .36 * (S[i] - 1) * (1 + sq);
  const lift = Math.min(up(0), up(1)); body.position.set(p.sway || 0, lift + (p.y || 0), 0); body.rotation.set(p.lean || 0, p.twist || 0, p.roll || 0);
  H.shoes.forEach((g, i) => { const s = i ? 1 : -1, k = S[i]; g.position.set(s * off(i), 0, .15 * (k - 1) * .85 + .02); g.rotation.y = s * .1; g.scale.set(k * (1 - sq * .4), k * (1 + sq), k * (1 - sq * .25)); });
  body.updateMatrix(); H.legs.forEach(({ l, c: cu, s }, i) => { const a = V(s * .15, .6, 0).applyMatrix4(body.matrix), k = S[i], bx = s * Math.min(off(i), .165 + .1 * (k - 1) + .02), b = V(bx, .4 * k * (1 + sq) - (k > 1.5 ? .1 : 0), .02 - .13 + .02 * k), d = a.clone().sub(b); l.position.copy(a).add(b).multiplyScalar(.5); l.scale.y = d.length(); l.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); cu.position.copy(b).addScaledVector(d, .06); cu.quaternion.copy(l.quaternion).multiply(new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), Math.PI / 2)); });
  H.arms.forEach(({ sh, el, s }, i) => { const [x, z, e, y = 0] = (p.arms || [[0, .16, .25], [0, .16, .25]])[i]; sh.rotation.set(-x, -s * y, s * z, 'ZXY'); el.rotation.set(-e, 0, 0); });
  head.rotation.set(p.nod || 0, p.turn || 0, p.tilt || 0); head.scale.set(1 - (p.hsq || 0) * .5, 1 + (p.hsq || 0), 1 - (p.hsq || 0) * .5);
  const [lx, ly] = p.look || [0, 0], bl = p.blink || 0, wd = p.eye ?? 1;
  H.eyes.forEach(({ e, ld, lo, s }) => { e.scale.setScalar(wd > 1 ? 1 + (wd - 1) * .5 : 1); ld.scale.set(.126 * (wd > 1 ? wd : 1), .158 * (wd > 1 ? wd : 1), .122); e.userData.look.position.set(lx * .04 - s * .012, ly * .045, -Math.abs(lx) * .006); const o = lerp(-1.32 + (p.lid || 0), .12, bl); ld.rotation.x = o; lo.rotation.x = Math.PI + 1.3 - bl * .25 - (p.squint || 0); });
  H.brows.forEach(({ g, s }) => { g.position.y = .735 + (p.brow || 0) * .07 + (p.browD ? s * p.browD * .05 : 0); g.rotation.z = -s * (p.browT || 0); });
  drawMouth(H.mt, p.open || 0, p.smile ?? .6, p.wide || 1);
}

// ---- the cast ----
export function mayor() {
  return character({ skin: '#ffb795', top: '#24407f', pants: '#24407f', hair: '#8d8a88', iris: '#4b7fb5', brow: .034, cuff: '#ffffff', shoe: { color: '#8a4520', leather: true, lace: '#3a1a0c' }, dress({ head, body, F }) {
    const felt = M.cloth('#1d2030'), red = M.cloth('#c4202c'), gold = M.metal('#ffc34d', .28), grey = M.matte('#a5a19d', .7), white = M.cloth('#ffffff');
    // top hat with a slightly flared crown
    const hat = new THREE.Group(); hat.position.set(0, .93, -.02); hat.rotation.set(-.05, 0, .05); const pr = [[0, .62], [.36, .62], [.4, .6], [.39, .45], [.37, .2], [.385, .02], [.4, 0]].map(p => new THREE.Vector2(p[0] || .0001, p[1]));
    add(hat, mesh(new THREE.LatheGeometry(new THREE.SplineCurve(pr).getPoints(40).reverse(), 56), Object.assign(felt.clone(), { side: 2 })), mesh(new THREE.CylinderGeometry(.392, .4, .13, 56), red, [0, .085, 0])); const br = mesh(tor(.5, .032), felt, [0, 0, 0], [Math.PI / 2, 0, 0], [1.04, .98, 1]); add(hat, br, mesh(new THREE.CylinderGeometry(.51, .51, .035, 56), felt, [0, 0, 0], null, [1.02, 1, .97])); add(head, hat);
    for (const s of [-1, 1]) { for (const [x, y, z, r] of [[.5, .62, -.05, .15], [.51, .5, -.12, .14], [.49, .7, .1, .12], [.5, .39, -.16, .12]]) add(head, mesh(sph, grey, [s * x, y, z], null, [r * .62, r, r])); // side tufts
      add(head, tube([[0, .325, F + .05], [s * .09, .345, F + .085], [s * .2, .305, F + .07], [s * .29, .32, F + .035], [s * .325, .385, F + .02]], .046, grey, 30)); add(head, mesh(sph, grey, [s * .07, .328, F + .06], null, [.085, .058, .055])); }
    for (let i = 0; i < 5; i++) add(head, mesh(sph, grey, [(i - 2) * .2, .5, -.42], null, [.15, .3, .1]));
    // shirt, lapels, tie, sash, badge
    add(body, mesh(rbox(.24, .36, .06, .028), white, [0, 1.1, .2])); for (const s of [-1, 1]) add(body, mesh(rbox(.13, .42, .035, .016), M.cloth('#1a3068'), [s * .125, 1.07, .222], [0, 0, s * .28]), mesh(rbox(.13, .07, .06, .02), white, [s * .07, 1.285, .2], [0, 0, -s * .5]));
    add(body, mesh(sph, red, [0, 1.235, .245], null, [.045, .04, .035])); for (const s of [-1, 1]) add(body, mesh(new THREE.ConeGeometry(.075, .13, 20), red, [s * .085, 1.235, .24], [0, 0, s * Math.PI / 2], [1, 1, .55]));
    add(body, mesh(new THREE.CylinderGeometry(.068, .068, .028, 40), gold, [-.215, 1.0, .226], [Math.PI / 2, 0, 0]), mesh(tor(.068, .012), gold, [-.215, 1.0, .24])); for (const y of [.93, .82]) add(body, mesh(sph, gold, [.0, y, .225], null, [.026, .026, .016]));
  } });
}
export function kid() {
  return character({ skin: '#e59a70', top: '#ff7a22', knit: 0, pants: '#36588f', hair: '#3b2014', iris: '#7a4a22', freckles: true, shoe: { color: '#e2232c', trim: '#e2232c', trim2: '#b3141d' }, dress({ head, body, top, F }) {
    const hm = new THREE.MeshPhysicalMaterial({ color: '#40230f', roughness: .62, sheen: .7, sheenColor: '#b9743c', clearcoat: .1, clearcoatRoughness: .4 }), R = rng(12);
    const cap = mesh(rbox(1.1, .4, .99, .2, 8), hm, [0, .92, -.045]); add(head, cap, mesh(rbox(1.07, .62, .3, .14, 6), hm, [0, .6, -.36])); for (const s of [-1, 1]) add(head, mesh(rbox(.1, .36, .3, .048), hm, [s * .515, .66, .06]));
    for (let i = 0; i < 15; i++) { const x = -.47 + i * .067, l = .13 + R() * .055 + (i % 3 === 0 ? .03 : 0); add(head, mesh(sph, hm, [x, .975 - l * .2, F + .012 - Math.abs(x) * .07 + (i % 2) * .012], [.28, 0, -.5 + R() * .3 - x * .3], [.066, l, .06])); } // fringe locks
    for (let i = 0; i < 26; i++) { const a = R() * TAU, r = Math.sqrt(R()) * .4; add(head, mesh(sph, hm, [Math.cos(a) * r, 1.06 + R() * .035 - r * .08, Math.sin(a) * r * .9 - .05], [Math.sin(a) * .9, 0, -Math.cos(a) * .9 - .4], [.075, .16 + R() * .06, .07])); }
    add(body, mesh(tor(.255, .095), top, [0, 1.31, -.03], [Math.PI / 2 - .18, 0, 0], [1.14, .92, 1]), mesh(sph, top, [0, 1.2, -.24], null, [.3, .24, .14])); // hood
    const cord = M.cloth('#fff4e0'); for (const s of [-1, 1]) add(body, tube([[s * .09, 1.26, .215], [s * .1, 1.17, .25], [s * .09, 1.04, .235]], .015, cord), mesh(new THREE.CapsuleGeometry(.019, .035, 6, 12), M.metal('#cfd6dd'), [s * .09, 1.02, .235]));
    add(body, mesh(rbox(.42, .2, .06, .028), top, [0, .82, .205]), mesh(rbox(.63, .09, .45, .04), M.cloth('#e2621a', 1), [0, .68, 0]));
    // lightning bolt patch
    const sp = new THREE.Shape([[.03, .13], [-.075, -.015], [-.005, -.015], [-.03, -.13], [.075, .025], [.005, .025]].map(p => new THREE.Vector2(...p))); add(body, mesh(new THREE.ExtrudeGeometry(sp, { depth: .012, bevelSize: .006, bevelThickness: .006, bevelSegments: 2 }), M.cloth('#ffd83a'), [0, 1.03, .212]));
  } });
}

// ---- the town ----
export function mailbox() { const g = new THREE.Group(), b = M.gloss('#2f6fd0', .35); const s = new THREE.Shape(); s.moveTo(-.13, 0); s.lineTo(.13, 0); s.lineTo(.13, .15); s.absarc(0, .15, .13, 0, Math.PI); s.lineTo(-.13, 0);
  add(g, mesh(rbox(.075, .62, .075, .015), M.matte('#f6efe2'), [0, .31, 0])); add(g, mesh(new THREE.ExtrudeGeometry(s, { depth: .44, bevelSize: .014, bevelThickness: .014, bevelSegments: 4, curveSegments: 28 }), b, [0, .62, -.2])); add(g, mesh(sph, M.metal('#ffd27a'), [0, .85, .262], null, [.02, .02, .02]));
  const f = new THREE.Group(); f.position.set(.158, .74, -.02); add(f, mesh(rbox(.018, .24, .035, .008), M.gloss('#e8262f'), [0, .12, 0]), mesh(rbox(.018, .1, .13, .008), M.gloss('#e8262f'), [0, .21, .05])); add(g, f); g.userData.flag = f;
  const c = document.createElement('canvas'); c.width = 256; c.height = 96; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.font = "700 76px 'Fredoka'"; x.textAlign = 'center'; x.fillText('LEFT', 128, 74); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const p = mesh(new THREE.PlaneGeometry(.3, .112), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: .4 }), [-.1455, .73, .02], [0, -Math.PI / 2, 0]); p.castShadow = false; add(g, p); return g; }
export function pizza() { const g = new THREE.Group(), R = rng(3); add(g, mesh(new THREE.CylinderGeometry(.33, .32, .035, 48), M.matte('#e8a95a', .7)), mesh(tor(.32, .042), new THREE.MeshPhysicalMaterial({ color: '#d98a3d', roughness: .6, clearcoat: .3, clearcoatRoughness: .4 }), [0, .015, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.CylinderGeometry(.295, .295, .02, 48), new THREE.MeshPhysicalMaterial({ color: '#ffc83d', roughness: .35, clearcoat: .6 }), [0, .025, 0]));
  for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .235 * Math.sqrt((i + .3) / 9); add(g, mesh(new THREE.CylinderGeometry(.052, .052, .016, 28), new THREE.MeshPhysicalMaterial({ color: '#c42a20', roughness: .3, clearcoat: .7 }), [Math.cos(a) * r, .042, Math.sin(a) * r])); } for (let i = 0; i < 12; i++) { const a = R() * TAU, r = Math.sqrt(R()) * .26; add(g, mesh(sph, M.gloss('#3f8f35', .5), [Math.cos(a) * r, .045, Math.sin(a) * r], [0, a, 0], [.03, .006, .015])); } return g; }
function roofSide(W, L, m, R) { const nx = Math.round(W / .42), ny = Math.round(L / .3), g = rbox(.4, .06, .36, .024, 2), im = new THREE.InstancedMesh(g, m, (nx + 1) * ny), o = new THREE.Object3D(), C = new THREE.Color(); let k = 0;
  for (let j = 0; j < ny; j++) for (let i = 0; i <= nx; i++) { o.position.set((i - nx / 2 + (j % 2 ? .25 : -.25)) * .42, .04 + R() * .012, (j + .5) * .3); o.rotation.set(.1, (R() - .5) * .04, 0); o.updateMatrix(); im.setMatrixAt(k, o.matrix); im.setColorAt(k++, C.setScalar(.82 + R() * .3)); } im.castShadow = im.receiveShadow = true; return im; }
export function house(o) { const g = new THREE.Group(), { w = 4, h = 2.7, d = 3.4 } = o, R = rng(o.seed || 1), sd = siding.clone(); sd.repeat.set(1, h / 2.6); const wall = new THREE.MeshStandardMaterial({ color: o.wall, roughness: .8, bumpMap: sd, bumpScale: 3 }), trim = M.matte('#fffaf0', .6), rf = M.matte(o.roof, .8), rh = o.rh || 1.55;
  add(g, mesh(new THREE.BoxGeometry(w, h, d), wall, [0, h / 2, 0])); const s = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, rh)]), gb = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); const uv = gb.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) / h); add(g, mesh(gb, wall, [0, h, -d / 2]));
  const L = Math.hypot(w / 2, rh) + .35, a = Math.atan2(rh, w / 2); for (const q of [-1, 1]) { const e = new THREE.Group(); e.position.set(0, h + rh + .04, 0); e.rotation.set(0, q * Math.PI / 2, 0); const t = new THREE.Group(); t.rotation.x = a; add(t, mesh(new THREE.BoxGeometry(d + .5, .08, L), rf, [0, 0, L / 2]), roofSide(d + .4, L, rf, R)); add(e, t); add(g, e); add(g, mesh(rbox(L, .17, .1, .03), trim, [q * Math.cos(a) * L / 2, h + rh - Math.sin(a) * L / 2 - .07, d / 2 + .24], [0, 0, -q * a])); }
  const glass = new THREE.MeshPhysicalMaterial({ color: '#8ec7e6', roughness: .08, metalness: .1, clearcoat: 1 }); const win = (x, y, W = .72, H = .85) => { add(g, mesh(rbox(W + .18, H + .18, .1, .03), trim, [x, y, d / 2]), mesh(new THREE.BoxGeometry(W, H, .04), glass, [x, y, d / 2 + .045]), mesh(rbox(.05, H, .06, .01), trim, [x, y, d / 2 + .06]), mesh(rbox(W, .05, .06, .01), trim, [x, y, d / 2 + .06]), mesh(rbox(W + .3, .09, .22, .03), trim, [x, y - H / 2 - .1, d / 2 + .08])); for (const q of [-1, 1]) add(g, mesh(rbox(.22, H + .1, .06, .02), M.matte(o.door, .6), [x + q * (W / 2 + .22), y, d / 2 + .03]));
    if (o.flowers !== false) { add(g, mesh(rbox(W + .1, .17, .2, .03), M.matte('#a8683c'), [x, y - H / 2 - .02, d / 2 + .17])); for (let i = 0; i < 9; i++) add(g, mesh(sph, M.matte(['#ff6b8a', '#ffd34d', '#ffffff', '#59a83e'][i % 4]), [x - W / 2 + i * W / 8, y - H / 2 + .1 + R() * .06, d / 2 + .19 + R() * .06], null, .06 + R() * .03)); } };
  win(-w * .28, 1.35); win(w * .28, 1.35); add(g, mesh(rbox(.95, 1.75, .12, .04), trim, [0, .9, d / 2]), mesh(rbox(.75, 1.58, .1, .04), M.gloss(o.door, .4), [0, .84, d / 2 + .05]), mesh(sph, M.metal('#ffcf6b'), [.27, .82, d / 2 + .13], null, .045), mesh(rbox(1.5, .16, .8, .04), M.matte('#cfc6b8'), [0, .08, d / 2 + .4])); add(g, mesh(tor(.24, .05), trim, [0, h + rh * .36, d / 2]), mesh(new THREE.CylinderGeometry(.23, .23, .05, 32), glass, [0, h + rh * .36, d / 2], [Math.PI / 2, 0, 0]));
  add(g, mesh(rbox(.5, 1.3, .5, .03), M.matte('#b5583c'), [w * .27, h + rh * .85, -.4]), mesh(rbox(.62, .14, .62, .03), M.matte('#8c8078'), [w * .27, h + rh * .85 + .68, -.4])); return g; }
export function foliage(seed, r, m, n = 60) { const R = rng(seed), g = new THREE.IcosahedronGeometry(1, 2), im = new THREE.InstancedMesh(g, m, n), o = new THREE.Object3D(), C = new THREE.Color(); for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + .5) / n, a = i * 2.39996, q = Math.sqrt(1 - y * y), k = .72 + R() * .2; o.position.set(Math.cos(a) * q * r[0] * k, y * r[1] * k, Math.sin(a) * q * r[2] * k); o.scale.setScalar(Math.min(...r) * (.3 + R() * .14)); o.rotation.set(R() * 6, R() * 6, 0); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, C.setHSL(.27 + R() * .05, .1, .62 + y * .14 + R() * .1)); } im.castShadow = im.receiveShadow = true; const G = new THREE.Group(); add(G, im, mesh(sph, m, null, null, r.map(x => x * .82))); return G; }
export function tree(seed, h = 3) { const g = new THREE.Group(), lf = M.matte(seed % 2 ? '#5fae3c' : '#7dbb45', .85); add(g, mesh(new THREE.CylinderGeometry(.12, .2, h * .6, 16), M.matte('#7a5232'), [0, h * .3, 0])); for (const [x, y, z, r] of [[0, .82, 0, .8], [.45, .68, .15, .55], [-.45, .7, .1, .58], [.05, 1.06, -.05, .52]]) { const f = foliage(seed + x * 10 | 0, [r, r * .9, r], lf); f.position.set(x, h * y, z); add(g, f); } return g; }
export function grass(n, area, avoid, seed = 5) { const R = rng(seed), g = new THREE.ConeGeometry(.013, .15, 4, 2); g.translate(0, .075, 0); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setZ(i, p.getZ(i) + y * y * 2.2); } g.computeVertexNormals(); const m = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .75 }), im = new THREE.InstancedMesh(g, m, n), o = new THREE.Object3D(), C = new THREE.Color(); let k = 0; while (k < n) { const x = lerp(area[0], area[1], R()), z = lerp(area[2], area[3], 1 - R() ** 1.25); if (avoid(x, z)) continue; o.position.set(x, 0, z); o.rotation.set((R() - .5) * .5, R() * TAU, (R() - .5) * .5); o.scale.set(1.5, .4 + R() * .5, 1.5); o.updateMatrix(); im.setMatrixAt(k, o.matrix); im.setColorAt(k++, C.setHSL(.255 + R() * .05, .58, .3 + R() * .16)); } im.receiveShadow = true; return im; }
export function cloud(seed) { const R = rng(seed), g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, emissive: '#cfe2f5', emissiveIntensity: .35 }); for (let i = 0; i < 9; i++) { const x = (i - 4) * .62; const o = mesh(sph, m, [x, R() * .3, R() * .5], null, .5 + R() * .35 + (1 - Math.abs(i - 4) / 4) * .55); o.castShadow = o.receiveShadow = false; add(g, o); } g.scale.y = .72; return g; }
