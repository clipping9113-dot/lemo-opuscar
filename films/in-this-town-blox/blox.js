// Blocky avatars: 2x2x1 torso, 1x2x1 limbs, round head, printed face and clothes, smooth plastic.
import * as THREE from 'three';
import { M, mesh, rbox, cl, lerp, rng, TAU, DECALS } from './kit.js';
const U = .42, add = (g, ...a) => { a.forEach(o => g.add(o)); return g; }, V = (x, y, z) => new THREE.Vector3(x, y, z);
export const P = (c, r = .38) => new THREE.MeshPhysicalMaterial({ color: c, roughness: r, clearcoat: .35, clearcoatRoughness: .25 });
const sph = new THREE.SphereGeometry(1, 32, 24);
function canvasTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, t, x: c.getContext('2d') }; }
const decal = (geo, t, p) => { const m = mesh(geo, new THREE.MeshPhysicalMaterial({ map: t, transparent: true, roughness: .38, clearcoat: .35, clearcoatRoughness: .25, polygonOffset: true, polygonOffsetFactor: -2 }), p); m.castShadow = false; DECALS.push(m); return m; };
// blocky shoe; origin under the leg, inner edge at x = 0 (s = side), unit: one leg wide
export function shoe(o, s) {
  const g = new THREE.Group(), w = .46, x = s * w / 2, up = P(o.color, .35), sole = P(o.sole, .5), lace = P(o.lace, .5), b = .02;
  add(g, mesh(rbox(w + .05, .085, 1.0, b, 3), sole, [x, .043, .2]), mesh(rbox(w, .13, .42, b, 3), P(o.cap || o.color, .35), [x, .15, .46]), mesh(rbox(w, .2, .5, b, 3), up, [x, .185, .1]), mesh(rbox(w, .32, .52, b, 3), up, [x, .245, -.005]));
  if (o.stripe) add(g, mesh(rbox(w + .058, .024, 1.008, .008, 2), P(o.stripe, .5), [x, .046, .2]));
  for (const [y, z] of [[.292, .305]]) add(g, mesh(rbox(.34, .03, .042, .01, 2), lace, [x, y, z]));
  for (const y of [.33, .38]) add(g, mesh(rbox(.34, .03, .03, .01, 2), lace, [x, y, .258]));
  return g;
}
function drawFace(f, p, o) {
  const { x, c, t } = f, W = c.width, H = c.height, cx = W / 2; x.clearRect(0, 0, W, H); x.lineCap = x.lineJoin = 'round';
  const [lx, ly] = p.look || [0, 0], bl = p.blink || 0, e = p.eye ?? 1, ey = H * .4, ink = '#17110f';
  for (const s of [-1, 1]) {
    const ex = cx + s * 150, rw = 66 * (1 + (e - 1) * .7), rh = 92 * e, k = Math.max(.04, 1 - bl);
    if (k < .2) { x.strokeStyle = ink; x.lineWidth = 15; x.beginPath(); x.moveTo(ex - rw, ey + 12); x.quadraticCurveTo(ex, ey + 38, ex + rw, ey + 12); x.stroke(); }
    else { const px = ex + lx * 34, py = ey - ly * 34, a = 50 * (1 + (e - 1) * .5), b = 84 * e * k; x.save(); if (p.lid) { x.beginPath(); x.rect(0, py - b + b * 1.5 * p.lid, W, H); x.clip(); } x.fillStyle = ink; x.beginPath(); x.ellipse(px, py, a, b, 0, 0, TAU); x.fill(); if (k > .5) { x.fillStyle = '#fff'; x.beginPath(); x.ellipse(px + 15 + lx * 8, py - b * .36, 16, 23, 0, 0, TAU); x.fill(); } x.restore(); }
    const by = ey - 122 * (1 + (e - 1) * .7) - (p.brow || 0) * 26 - (p.browD ? s * p.browD * 22 : 0), a = s * (p.browT || 0) * 1.5; x.save(); x.translate(ex, by); x.rotate(a); x.fillStyle = o.browC; x.beginPath(); x.roundRect(-64, -14, 128, 28 , 12); x.fill(); x.restore();
  }
  if (o.freckles) { x.fillStyle = 'rgba(140,70,35,.6)'; for (const s of [-1, 1]) for (const [a, b] of [[-26, 0], [4, 16], [30, -6]]) { x.beginPath(); x.arc(cx + s * 218 + a, H * .565 + b, 8.5, 0, TAU); x.fill(); } }
  const open = p.open || 0, up = (p.smile ?? .6) * 36, w = 92 * (p.wide || 1), my = H * (o.mouthY || .7), d = open * 118;
  if (open < .07) { x.strokeStyle = ink; x.lineWidth = 15; x.beginPath(); x.moveTo(cx - w, my - up * .6); x.quadraticCurveTo(cx, my + up * 1.5, cx + w, my - up * .6); x.stroke(); }
  else { const q = new Path2D(), top = my + up * .5, bot = my + up * .9 + d; q.moveTo(cx - w, my - up * .6); q.quadraticCurveTo(cx, top + up * .3, cx + w, my - up * .6); q.bezierCurveTo(cx + w - 6, bot, cx - w + 6, bot, cx - w, my - up * .6); q.closePath(); x.fillStyle = '#4c0f18'; x.fill(q); x.save(); x.clip(q); x.fillStyle = '#ff6d78'; x.beginPath(); x.ellipse(cx, bot + 6, w * .62, 18 + d * .32, 0, 0, TAU); x.fill(); x.fillStyle = '#fff'; x.fillRect(cx - w, my - 70, w * 2, 70 + up * .6 + Math.min(24, 6 + d * .22)); x.restore(); x.strokeStyle = ink; x.lineWidth = 12; x.stroke(q); }
  t.needsUpdate = true;
}
const HR = .285, HHH = .56;
const headGeo = (R, H, b) => { const pts = [V(0, 0, 0)]; for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI / 2; pts.push(V(R - b + Math.sin(a) * b, b - Math.cos(a) * b, 0)); } for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI / 2; pts.push(V(R - b + Math.cos(a) * b, H - b + Math.sin(a) * b, 0)); } pts.push(V(0, H, 0)); return new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(Math.max(p.x, 1e-4), p.y)), 72); };
export function avatar(o) {
  const root = new THREE.Group(), low = new THREE.Group(), body = new THREE.Group(), head = new THREE.Group(), H = {}, sk = P(o.skin, .42), top = P(o.top, .42), pa = P(o.pants, .42);
  add(root, low, body); H.low = low; H.shoes = [-1, 1].map(s => { const g = shoe(o.shoe, s); add(root, g); return g; });
  for (const s of [-1, 1]) add(low, mesh(rbox(U - .006, U * 2, U - .01, .03, 4), pa, [s * U / 2, U, 0]));
  const T = new THREE.Group(); T.position.y = 0; add(body, T); add(T, mesh(rbox(U * 2, U * 2, U, .035, 4), top, [0, U, 0]));
  add(T, mesh(rbox(U * 2 - .03, .3, U - .03, .06, 4), pa, [0, .06, 0])); const pr = canvasTex(1024, 1024); o.print(pr.x, 1024); pr.t.needsUpdate = true; add(T, decal(new THREE.PlaneGeometry(U * 2 - .06, U * 2 - .06), pr.t, [0, U, U / 2 + .003]));
  H.arms = [-1, 1].map(s => { const sh = new THREE.Group(), el = new THREE.Group(); sh.position.set(s * (U * 1.5 + .004), U * 2 - .13, 0); add(sh, mesh(rbox(U - .006, U * 1.5, U - .01, .03, 4), top, [0, .13 - U * .75, 0]), mesh(rbox(U - .008, U * .5, U - .012, .03, 4), sk, [0, .13 - U * 1.75, 0])); if (o.cuff) add(sh, mesh(rbox(U + .012, .05, U + .008, .012, 3), P(o.cuff), [0, .13 - U * 1.5, 0])); const hd = new THREE.Group(); add(sh, el); add(T, sh); return { sh, el, hd, s }; });
  head.position.y = U * 2; add(T, head); add(head, mesh(headGeo(HR, HHH, .1), sk)); H.face = canvasTex(1024, 832); const th = 2.3; add(head, decal(new THREE.CylinderGeometry(HR + .002, HR + .002, HHH - .06, 48, 1, true, -th / 2, th), H.face.t, [0, HHH / 2, 0]));
  o.dress({ head, body: T, sk }); root.userData = { body, head, H, o }; return root;
}
export function pose(c, p) {
  const { body, head, H, o } = c.userData, S = p.s || [1, 1], sq = p.sq || 0, lift = .3 * (Math.min(...S) - 1) * (1 + sq) + .03;
  H.low.position.set(0, lift + Math.max(0, p.y || 0), 0); H.low.rotation.z = (p.roll || 0) * .35; body.position.set(p.sway || 0, lift + U * 2 + (p.y || 0), 0); body.rotation.set(p.lean || 0, p.twist || 0, p.roll || 0);
  H.shoes.forEach((g, i) => { const k = S[i]; g.position.set((i ? 1 : -1) * .012 * (k - 1), 0, 0); g.rotation.y = (i ? 1 : -1) * .075; g.scale.set(k * (1 - sq * .4), k * (1 + sq), k * (1 - sq * .25)); });
  H.arms.forEach(({ sh, el, s }, i) => { const [x, z, e, y = 0] = (p.arms || [[0, .03, .05], [0, .03, .05]])[i]; sh.rotation.set(-x, -s * y, s * z, 'ZXY');  });
  head.rotation.set(p.nod || 0, p.turn || 0, p.tilt || 0); drawFace(H.face, p, o);
}
const strip = (x, c, pts) => { x.fillStyle = c; x.beginPath(); pts.forEach((q, i) => i ? x.lineTo(...q) : x.moveTo(...q)); x.closePath(); x.fill(); };
export function mayor() {
  return avatar({ skin: '#ffc9a3', skinDark: '#eeb089', top: '#2450a8', pants: '#1d3f88', iris: '#3f86c9', browC: '#8c8a8a', mouthY: .8, cuff: '#ffffff', shoe: { color: '#8a4a22', sole: '#2b1710', lace: '#3a1d0e' },
    print(x, W) { strip(x, '#ffffff', [[340, 0], [684, 0], [512, 560]]); strip(x, '#c4242e', [[470, 110], [554, 110], [578, 430], [512, 510], [446, 430]]); strip(x, '#a01a24', [[466, 90], [558, 90], [540, 150], [484, 150]]); strip(x, '#1a3c82', [[230, 0], [345, 0], [512, 575], [470, 640], [250, 260], [320, 215]]); strip(x, '#1a3c82', [[794, 0], [679, 0], [512, 575], [554, 640], [774, 260], [704, 215]]); x.fillStyle = '#17336f'; x.fillRect(508, 600, 8, 424); for (const y of [700, 850]) { x.fillStyle = '#ffcf4a'; x.beginPath(); x.arc(550, y, 24, 0, TAU); x.fill(); } x.fillStyle = '#17336f'; x.fillRect(120, 760, 200, 14); x.fillRect(704, 760, 200, 14); },
    dress({ head, body }) { const felt = P('#20222c', .55), red = P('#d0242e', .4), grey = P('#a9a6a3', .6), gold = new THREE.MeshStandardMaterial({ color: '#ffc84a', roughness: .25, metalness: 1 });
      const hat = new THREE.Group(); hat.position.set(0, HHH - .03, 0); hat.rotation.set(-.04, 0, .04); add(hat, mesh(new THREE.CylinderGeometry(.47, .47, .04, 64), felt, [0, .02, 0]), mesh(new THREE.CylinderGeometry(.315, .3, .46, 64), felt, [0, .26, 0]), mesh(new THREE.CylinderGeometry(.312, .309, .1, 64), red, [0, .09, 0])); add(head, hat);
      for (const s of [-1, 1]) add(head, mesh(rbox(.09, .2, .26, .035), grey, [s * .275, .36, -.05]), mesh(rbox(.17, .062, .07, .028), grey, [s * .083, .185, .285], [0, s * .3, -s * .12]), mesh(rbox(.085, .05, .055, .022), grey, [s * .185, .205, .245], [0, s * .75, s * .5])); add(head, mesh(rbox(.44, .2, .12, .05), grey, [0, .36, -.25]));
      add(body, mesh(new THREE.CylinderGeometry(.062, .062, .03, 6), gold, [-.27, .62, .222], [Math.PI / 2, 0, 0]), mesh(new THREE.CylinderGeometry(.04, .04, .036, 32), gold, [-.27, .62, .226], [Math.PI / 2, 0, 0])); } });
}
export function kid() {
  return avatar({ skin: '#e8a878', skinDark: '#d09060', top: '#ff7a1e', pants: '#3f6bb5', iris: '#9a5a28', browC: '#3a1e0f', freckles: true, mouthY: .73, shoe: { color: '#e3242d', sole: '#ffffff', lace: '#ffffff', cap: '#ffffff', stripe: '#e3242d', tongue: '#c21a23' },
    print(x) { x.strokeStyle = '#d95f0c'; x.lineWidth = 14; x.beginPath(); x.moveTo(250, 980); x.lineTo(300, 720); x.lineTo(724, 720); x.lineTo(774, 980); x.stroke(); x.fillStyle = '#e4680f'; x.fillRect(0, 975, 1024, 49); strip(x, '#ffd92e', [[560, 250], [400, 500], [500, 500], [440, 690], [640, 420], [530, 420], [610, 250]]); x.lineCap = 'round'; x.strokeStyle = '#fff'; x.lineWidth = 24; for (const q of [380, 650]) { x.beginPath(); x.moveTo(q, 20); x.lineTo(q, 290); x.stroke(); } },
    dress({ head, body }) { const h = P('#4a2812', .5), R = rng(8), or = P('#ff7a1e', .42);
      add(body, mesh(rbox(.66, .13, .5, .06, 5), or, [0, U * 2 + .015, -.02]), mesh(rbox(.56, .34, .16, .07, 5), or, [0, .7, -.27]));
      add(head, mesh(headGeo(.315, .27, .1), h, [0, .385, -.012])); add(head, mesh(rbox(.5, .42, .17, .06), h, [0, .36, -.215])); for (const s of [-1, 1]) add(head, mesh(rbox(.075, .22, .17, .03), h, [s * .285, .33, .02]));
      for (let i = 0; i < 7; i++) { const a = (i - 3) * .36, l = .12 + (i % 2) * .05; add(head, mesh(new THREE.ConeGeometry(.085, l + .1, 4), h, [Math.sin(a) * .29, .5 - l * .3, Math.cos(a) * .285], [Math.PI - .12, a, .22], [1, 1, .55])); }
      for (let i = 0; i < 11; i++) { const a = i / 11 * TAU + .2, r = i % 2 ? .2 : .11; add(head, mesh(new THREE.ConeGeometry(.095, .25, 4), h, [Math.cos(a) * r, .7, Math.sin(a) * r], [Math.sin(a) * .75 + .25, a, -Math.cos(a) * .75])); } } });
}
// simple block props
export function tree(seed, h = 3) { const g = new THREE.Group(), R = rng(seed), a = P(seed % 2 ? '#4fb53a' : '#5fc544', .6), b = P(seed % 2 ? '#43a332' : '#52b53b', .6); add(g, mesh(rbox(.38, h * .55, .38, .04), P('#80502c', .6), [0, h * .27, 0]), mesh(rbox(1.75, .95, 1.75, .03), a, [0, h * .66, 0], [0, 0, 0]), mesh(rbox(1.3, .75, 1.3, .03), b, [.06, h * .66 + .75, 0], [0, 0, 0]), mesh(rbox(.75, .5, .75, .03), a, [0, h * .66 + 1.28, 0], [0, 0, 0])); return g; }
export const hedge = (w) => mesh(rbox(w, .66, .6, .03), P('#45a835', .6));
// round studs, one per stud of ground
const studG = new THREE.CylinderGeometry(U * .3, U * .3, .05, 24);
export function studs(list, m) { const im = new THREE.InstancedMesh(studG, m, list.length), o = new THREE.Object3D(); list.forEach((p, i) => { o.position.set(p[0], p[1] + .02, p[2]); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; return im; }
export function plate(x0, x1, z0, z1, y, m) { const l = []; for (let x = x0; x <= x1; x += U) for (let z = z0; z <= z1; z += U) l.push([x, y, z]); return studs(l, m); }
let brickT; const bricks = () => { if (brickT) return brickT; const { x, t } = canvasTex(512, 512); x.fillStyle = '#fff'; x.fillRect(0, 0, 512, 512); x.fillStyle = 'rgba(40,40,70,.2)'; for (let r = 0; r < 4; r++) { x.fillRect(0, r * 128, 512, 5); for (let k = 0; k < 2; k++) x.fillRect((k * 256 + (r % 2) * 128) % 512, r * 128, 5, 128); } t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; return brickT = t; };
export function house(o) {
  const g = new THREE.Group(), { w = 4, h = 2.7, d = 3.4 } = o, tx = bricks().clone(); tx.repeat.set(w / 1.7, h / 1.7); tx.needsUpdate = true; const wall = new THREE.MeshPhysicalMaterial({ color: o.wall, map: tx, roughness: .5, clearcoat: .2 }), trim = P('#ffffff', .5), rf = P(o.roof, .45), glass = P('#7cc4ee', .12), st = [];
  add(g, mesh(new THREE.BoxGeometry(w, h, d), wall, [0, h / 2, 0])); const n = 5, sh = .3;
  for (let i = 0; i < n; i++) { const ww = (w + .5) * (1 - i / n), y = h + sh * i; add(g, mesh(rbox(ww, sh, d + .5, .02, 2), rf, [0, y + sh / 2, 0])); const nx = (w + .5) * (1 - (i + 1) / n); for (const q of [-1, 1]) for (let z = -1.6; z < 1.95; z += U) st.push([q * (ww + (i < n - 1 ? nx : 0)) / 4, y + sh, z]); }
  add(g, studs(st, rf));
  for (const x of [-w * .29, w * .29]) add(g, mesh(rbox(.98, .98, .12, .015, 2), trim, [x, 1.45, d / 2]), mesh(new THREE.BoxGeometry(.8, .8, .06), glass, [x, 1.45, d / 2 + .05]), mesh(new THREE.BoxGeometry(.07, .8, .08), trim, [x, 1.45, d / 2 + .06]), mesh(new THREE.BoxGeometry(.8, .07, .08), trim, [x, 1.45, d / 2 + .06]));
  add(g, mesh(rbox(1.0, 1.85, .12, .015, 2), trim, [0, .92, d / 2]), mesh(rbox(.8, 1.7, .12, .015, 2), P(o.door, .4), [0, .85, d / 2 + .05]), mesh(new THREE.BoxGeometry(.09, .09, .08), P('#ffd23f', .3), [.26, .85, d / 2 + .14]), mesh(rbox(1.4, .16, .7, .015, 2), P('#b9bcc4', .5), [0, .08, d / 2 + .4]), mesh(rbox(.5, 1.1, .5, .02, 2), P('#b5483a', .5), [w * .27, h + 1.05, -.5])); return g;
}
export function cloud(seed) { const R = rng(seed), g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: '#fff', roughness: 1, emissive: '#d5e6f7', emissiveIntensity: .4 }); [[0, 0, 4.4, .8], [-.5, .6, 2.6, .7], [.5 + R() * .6, 1.1, 1.3, .6], [1.3, .5, 1.3, .6]].forEach(([x, y, w, h]) => { const o = mesh(rbox(w, h, 1.3, .05, 3), m, [x, y, 0]); o.castShadow = o.receiveShadow = false; add(g, o); }); return g; }
export function lamp() { const g = new THREE.Group(), p = P('#30343c', .4); return add(g, mesh(rbox(.16, 3.1, .16, .01, 2), p, [0, 1.55, 0]), mesh(rbox(.42, .42, .42, .02, 2), P('#fff2c0', .2), [0, 3.3, 0]), mesh(rbox(.54, .1, .54, .01, 2), p, [0, 3.56, 0])); }
