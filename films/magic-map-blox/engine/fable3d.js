// Fable as a blocky avatar: plum plastic body, printed cream belly, chunky muzzle, round ears, yellow scarf, flat block tail.
import * as THREE from 'three';
import { mesh, rbox, cl, lerp, TAU, DECALS } from '../kit.js';
export const S = (c, r = .42) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
const PL = '#7a4460', PD = '#5b2f47', CR = '#fbe9c6', PK = '#f07f7c', YE = '#ffbe2e', OR = '#f2822f', INK = '#1c0f17', U = .42;
const add = (g, ...a) => { a.forEach(o => g.add(o)); return g; };
const ctex = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, t, x: c.getContext('2d') }; };
const decal = (geo, t, p) => { const m = mesh(geo, new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: .42, polygonOffset: true, polygonOffsetFactor: -2 }), p); m.castShadow = false; DECALS.push(m); return m; };
const HR = .37, HH = .58;
const headGeo = (R, H, b) => { const p = [[0, 0]]; for (let i = 0; i <= 8; i++) { const a = i / 16 * Math.PI; p.push([R - b + Math.sin(a) * b, b - Math.cos(a) * b]); } for (let i = 0; i <= 8; i++) { const a = i / 16 * Math.PI; p.push([R - b + Math.cos(a) * b, H - b + Math.sin(a) * b]); } p.push([0, H]); return new THREE.LatheGeometry(p.map(q => new THREE.Vector2(Math.max(q[0], 1e-4), q[1])), 56); };
export function fable() {
  const root = new THREE.Group(), body = new THREE.Group(), head = new THREE.Group(), pl = S(PL), pd = S(PD), cr = S(CR, .5), pk = S(PK), ye = S(YE, .5), or = S(OR, .5), R = { arms: [], legs: [] };
  add(root, body);
  for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.set(s * U * .54, .62, 0); add(g, mesh(rbox(U - .02, .6, U - .02, .035, 3), pl, [0, -.24, 0]), mesh(rbox(.44, .17, .66, .05, 3), pd, [s * .02, -.53, .12])); for (const q of [-1, 0, 1]) add(g, mesh(rbox(.085, .07, .05, .02, 2), pk, [s * .02 + q * .125, -.53, .455])); add(root, g); R.legs.push(g); }
  const T = new THREE.Group(); add(body, T); add(T, mesh(rbox(U * 2.1, U * 2.05, U * 1.15, .05, 3), pl, [0, U, 0]));
  const b = ctex(512, 512); { const { x } = b; x.fillStyle = CR; x.beginPath(); x.roundRect(86, 40, 340, 440, 120); x.fill(); x.fillStyle = '#eec98f'; for (let j = 0; j < 8; j++) for (let i = 0; i < 6; i++) { const X = 122 + i * 56 + (j % 2) * 28 - 6, Y = 92 + j * 50; if (Math.hypot((X - 256) / 150, (Y - 260) / 200) < .98) { x.beginPath(); x.arc(X, Y, 9, 0, TAU); x.fill(); } } b.t.needsUpdate = true; }
  add(T, decal(new THREE.PlaneGeometry(U * 2, U * 2), b.t, [0, U, U * .575 + .004]));
  for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.set(s * (U * 1.52), U * 1.9, 0); add(g, mesh(rbox(U * .92, U * 1.75, U * .92, .045, 3), pl, [0, -U * .72, 0]), mesh(rbox(U * .94, .1, U * .94, .04, 3), pd, [0, -U * 1.62, 0])); for (const q of [-1, 0, 1]) add(g, mesh(rbox(.07, .06, .04, .015, 2), pk, [q * .1, -U * 1.6, U * .46])); const hand = new THREE.Group(); hand.position.set(0, -U * 1.62, 0); add(g, hand); add(T, g); R.arms.push({ g, hand, s }); }
  // tail: flat blocks, getting thinner, swinging
  R.tail = []; let p = T, z = -.22, y = .1; for (let i = 0; i < 4; i++) { const g = new THREE.Group(); g.position.set(0, y, z); add(g, mesh(rbox(.46 - i * .07, .17 - i * .015, .42, .05, 3), i === 3 ? pd : pl, [0, 0, -.17])); add(p, g); R.tail.push(g); p = g; z = -.35; y = 0; }
  // scarf
  add(T, mesh(rbox(.86, .17, .66, .07, 4), ye, [0, U * 2.06, .01])); const sc = new THREE.Group(); sc.position.set(.2, U * 2.0, .33); add(sc, mesh(rbox(.2, .16, .12, .04, 3), ye, [0, 0, .01]), mesh(rbox(.18, .42, .07, .03, 3), or, [.02, -.24, 0]), mesh(rbox(.182, .06, .075, .02, 2), ye, [.02, -.37, 0])); add(T, sc); R.scarf = sc;
  head.position.y = U * 2.12; add(T, head); const sk = new THREE.Group(); sk.scale.set(1.2, 1, 1.02); add(head, sk); add(sk, mesh(headGeo(HR, HH, .15), pl));
  for (const s of [-1, 1]) { const e = new THREE.Group(); e.position.set(s * .43, HH - .17, -.02); e.rotation.z = -s * .35; e.scale.setScalar(.72); add(e, mesh(new THREE.CylinderGeometry(.13, .13, .13, 28), pl, [0, 0, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.CylinderGeometry(.075, .075, .02, 24), pk, [0, 0, .068], [Math.PI / 2, 0, 0])); add(head, e); (R.ears ??= []).push(e); }
  R.eyes = ctex(1024, 512); add(sk, decal(new THREE.CylinderGeometry(HR + .003, HR + .003, .4, 40, 1, true, -1.05, 2.1), R.eyes.t, [0, .385, 0]));
  add(head, mesh(rbox(.62, .27, .2, .1, 5), cr, [0, .15, .325])); for (const s of [-1, 1]) add(head, mesh(rbox(.31, .22, .16, .078, 5), cr, [s * .135, .185, .39])); R.nose = mesh(rbox(.2, .115, .1, .045, 4), S(INK, .25), [0, .285, .445]); add(head, R.nose);
  R.mouth = ctex(512, 320); add(head, decal(new THREE.PlaneGeometry(.46, .2875), R.mouth.t, [0, .125, .4735]));
  R.wh = []; for (const s of [-1, 1]) for (const q of [0, 1]) { const w = mesh(rbox(.24, .013, .013, .005, 1), cr, [s * .4, .2 - q * .07, .4], [0, s * .35, s * (.12 - q * .22)]); add(head, w); R.wh.push(w); }
  root.userData = { body, T, head, R }; return root;
}
function eyes(f, p) {
  const { x, c, t } = f, W = c.width, H = c.height; x.clearRect(0, 0, W, H); x.lineCap = 'round'; const [lx, ly] = p.look || [0, 0], bl = p.blink || 0, e = p.eye ?? 1, ey = H * .6;
  for (const s of [-1, 1]) { const ex = W / 2 + s * 188, rx = 88 * (1 + (e - 1) * .6), ry = 118 * e, k = 1 - bl;
    if (k < .18) { x.strokeStyle = CR; x.lineWidth = 20; x.beginPath(); x.moveTo(ex - 74, ey + 10); x.quadraticCurveTo(ex, ey + 48, ex + 74, ey + 10); x.stroke(); }
    else { x.save(); x.beginPath(); x.ellipse(ex, ey, rx, ry * k, 0, 0, TAU); x.fillStyle = '#fffaf0'; x.fill(); x.clip(); if (p.lid) { x.fillStyle = PL; } const px = ex + lx * 40 - s * 12, py = ey - ly * 44, pr = 58 / Math.max(1, e * .92); x.fillStyle = INK; x.beginPath(); x.ellipse(px, py, pr * .88, pr * 1.12, 0, 0, TAU); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.ellipse(px + 20, py - 26, 17, 21, 0, 0, TAU); x.fill(); x.beginPath(); x.arc(px - 18, py + 28, 8, 0, TAU); x.fill(); if (p.lid) { x.fillStyle = '#7a4460'; x.fillRect(ex - rx, ey - ry, rx * 2, ry * 2 * p.lid); } x.restore(); }
    const by = ey - 158 - (p.brow || 0) * 40 - (e - 1) * 60; x.save(); x.translate(ex, Math.max(20, by)); x.rotate(s * (p.browT || 0)); x.fillStyle = CR; x.beginPath(); x.roundRect(-56, -13, 112, 26, 12); x.fill(); x.restore(); }
  t.needsUpdate = true;
}
function mouth(f, p) {
  const { x, c, t } = f, W = c.width, H = c.height, cx = W / 2, o = p.open || 0, sm = p.smile ?? .6, my = H * .46; x.clearRect(0, 0, W, H); x.lineCap = x.lineJoin = 'round'; x.strokeStyle = INK;
  if (o < .08) { x.lineWidth = 15; x.beginPath(); x.moveTo(cx - 104, my - sm * 16); x.quadraticCurveTo(cx - 52, my + sm * 46, cx, my + 4); x.quadraticCurveTo(cx + 52, my + sm * 46, cx + 104, my - sm * 16); x.stroke(); }
  else { const sh = p.shape || 'a', w = (sh === 'o' ? 60 : sh === 'e' ? 118 : sh === 'm' ? 70 : 94) * (p.wide || 1), h = (sh === 'o' ? 128 : sh === 'e' ? 84 : 142) * o + 16, q = new Path2D(), c0 = sh === 'o' ? 0 : sm * 18; q.moveTo(cx - w, my - c0 - 10); q.quadraticCurveTo(cx, my - 16, cx + w, my - c0 - 10); q.bezierCurveTo(cx + w * .95, my + h * 1.1, cx - w * .95, my + h * 1.1, cx - w, my - c0 - 10); x.fillStyle = '#5a1420'; x.fill(q); x.save(); x.clip(q); x.fillStyle = '#ff7480'; x.beginPath(); x.ellipse(cx, my + h * .92, w * .66, h * .4, 0, 0, TAU); x.fill(); if (sh !== 'o') { x.fillStyle = '#fff'; x.beginPath(); x.roundRect(cx - 34, my - 22, 68, 32, 7); x.fill(); } x.restore(); x.lineWidth = 11; x.stroke(q); }
  t.needsUpdate = true;
}
/* p: y, sq (stretch), sway, lean, twist, roll, nod, turn, tilt, arms [[raise, out, twist] x2], legs [a, b], tail, + face: look, blink, eye, brow, browT, lid, open, shape, smile, wide */
export function pose(c, p, t = 0) {
  const { body, T, head, R } = c.userData, br = Math.sin(t * 2.4) * .008; const sq = (p.sq || 0) + br;
  body.position.set(p.sway || 0, .62 + (p.y || 0), 0); body.rotation.set(p.lean || 0, p.twist || 0, p.roll || 0); body.scale.set(1 - sq * .5, 1 + sq, 1 - sq * .5);
  R.legs.forEach((g, i) => { g.rotation.x = -(p.legs?.[i] || 0); g.position.y = .62 + (p.y || 0); });
  R.arms.forEach(({ g, s }, i) => { const [x, z, y = 0] = (p.arms || [[0, .08], [0, .08]])[i]; g.rotation.set(-x, -s * y, s * z, 'ZXY'); });
  R.tail.forEach((g, i) => { g.rotation.y = (i ? .16 : .75) + Math.sin(t * 3 - i * .6) * .13 * (p.wag ?? 1); g.rotation.x = i ? .22 : .25 + (p.tail || 0); });
  R.scarf.rotation.set(-.12 + Math.sin(t * 2.7) * .04, 0, Math.sin(t * 2.1) * .07 + (p.roll || 0)); R.ears.forEach((e, i) => { e.rotation.z = (i ? -1 : 1) * (.5 + (p.ear || 0)); });
  head.rotation.set(p.nod || 0, p.turn || 0, p.tilt || 0); head.position.y = U * 2.12 + (p.hop || 0); eyes(R.eyes, p); mouth(R.mouth, p);
}
// a little drinking glass, bottom at the origin; w = water level 0..1
export function glass(w = 1) { const g = new THREE.Group(), m = new THREE.MeshPhysicalMaterial({ color: '#dff4ff', roughness: .05, transparent: true, opacity: .34, clearcoat: 1, side: 2, depthWrite: false }); add(g, mesh(new THREE.CylinderGeometry(.15, .12, .36, 8, 1, true), m, [0, .18, 0]), mesh(new THREE.CylinderGeometry(.125, .125, .04, 8), S('#bfe6f7', .1), [0, .02, 0]), mesh(new THREE.TorusGeometry(.15, .012, 6, 8), S('#f4fcff', .1), [0, .36, 0], [Math.PI / 2, 0, Math.PI / 8])); const wa = mesh(new THREE.CylinderGeometry(.138, .118, .27, 8), S('#3fb4ee', .1), [0, .17, 0]); add(g, wa); g.traverse(o => o.castShadow = false); g.userData.water = wa; wa.visible = w > 0; return g; }
