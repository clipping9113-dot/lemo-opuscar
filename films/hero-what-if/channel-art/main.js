// Profile picture (?m=icon) and banner (?m=banner) for the superhero channel, same engine as look-paper: layered card, white cut edges, brass pins, real-looking shadows.
import * as T from './toon.js';
import { GRAIN } from './paper.js';
import { hash, vnoise, TAU } from '/core/lib.js';
const MODE = new URLSearchParams(location.search).get('m') || 'icon', DW = MODE === 'icon' ? 1024 : 1280, DH = MODE === 'icon' ? 1024 : 720;
const K = 2, W = DW * K, H = DH * K, INK = '#2a1a3a';
document.getElementById('c').width = W; document.getElementById('c').height = H;
const out = document.getElementById('c').getContext('2d', { willReadFrequently: true });
const mk = (w = W, h = H) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d', { willReadFrequently: true }); return c; };
let g, SIL = false, Z = 12, EDGE = 1.6, seed = 0;
const use = c => { g = T.init(c); g.setTransform(1, 0, 0, 1, 0, 0); T.reset(); T.scale(K); };
const { spline, ell, rr, rect, noodle, quad, push, pop, translate, rotate, scale, tx } = T;
const off = (pts, dx, dy) => pts.map(p => [p[0] + dx, p[1] + dy]);
// scissor-cut outline: resampled, very slightly uneven
function cut(pts, amp = 1.1) {
  const s = pts.map(p => tx(p[0], p[1])), o = [], id = seed++ * 17.3; let d = 0;
  for (let i = 0; i < s.length; i++) { const a = s[i], b = s[(i + 1) % s.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = Math.max(1, Math.round(L / 26)), nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L;
    for (let j = 0; j < n; j++) { const u = j / n, w = (vnoise(id + (d + L * u) / 45) - .5) * 2 * amp * K; o.push([a[0] + (b[0] - a[0]) * u + nx * w, a[1] + (b[1] - a[1]) * u + ny * w]); } d += L; }
  return o;
}
const toP = (s, P = new Path2D()) => { s.forEach((p, i) => i ? P.lineTo(p[0], p[1]) : P.moveTo(p[0], p[1])); P.closePath(); return P; };
const poly = pts => toP(pts.map(p => tx(p[0], p[1])));
const pat = {}; const grain = c => { const p = c.createPattern(GRAIN, 'repeat'); p.setTransform(new DOMMatrix().scale(1.7)); return p; };
// one sheet of card. z = height above what is behind it (shadow size). hole = window cut through it
function piece(pts, col, { z = Z, shade, edge = EDGE, amp, hole, rule } = {}) {
  const s = cut(pts, amp), P = toP(s); if (hole) toP(cut(hole, amp), P);
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (SIL) { g.fillStyle = '#000'; g.fill(P); return; }
  const fr = 'evenodd', fillR = hole ? fr : 'nonzero';
  g.save(); g.fillStyle = col;   // two shadows: soft and far, tight and near
  g.shadowColor = 'rgba(18,6,34,.50)'; g.shadowBlur = z * 1.7 * K; g.shadowOffsetX = z * .62 * K; g.shadowOffsetY = z * .95 * K; g.fill(P, fillR);
  g.shadowColor = 'rgba(18,6,34,.55)'; g.shadowBlur = 4 * K; g.shadowOffsetX = 1.6 * K; g.shadowOffsetY = 2.6 * K; g.fill(P, fillR); g.restore();
  g.save(); g.clip(P, fillR);
  if (shade) shade();
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = grain(g); g.globalAlpha = .75; g.fillRect(0, 0, W, H); g.globalAlpha = 1;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const p of s) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); }
  const q = g.createLinearGradient(x0, y0, x0 + (x1 - x0) * .7, y1); q.addColorStop(0, 'rgba(255,240,210,.17)'); q.addColorStop(.5, 'rgba(255,240,210,0)'); q.addColorStop(1, 'rgba(20,0,50,.17)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  // cut edge: the pale core of the card catches the light on the upper left, darkens lower right
  g.lineJoin = 'round'; g.save(); g.translate(1.2 * K, 1.5 * K); g.lineWidth = edge * 2 * K; g.strokeStyle = 'rgba(255,250,236,.78)'; g.stroke(P); g.restore();
  g.save(); g.translate(-1 * K, -1.2 * K); g.lineWidth = edge * 1.3 * K; g.strokeStyle = 'rgba(30,8,50,.30)'; g.stroke(P); g.restore();
  g.restore();
}
const flat = (p, c) => { if (SIL) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = c; g.fill(poly(p)); g.restore(); };
const shape = (p, o) => o.stroke === false ? flat(p, o.fill) : piece(p, o.fill, { shade: o.shade, z: o.z });
// card with a second, darker tone printed along the shadow side
const vol = (pts, { base, dark, s = [-22, -12], more, z }) => piece(pts, dark, { z, shade: () => { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = base; g.fill(poly(off(pts, s[0] * .8, s[1] * .8))); more && more(); } });
const line = (p, w, col = INK) => { if (SIL) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const P = new Path2D(); p.forEach((q, i) => { const [x, y] = tx(q[0], q[1]); i ? P.lineTo(x, y) : P.moveTo(x, y); }); g.lineWidth = w * .8 * K; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = col; g.stroke(P); g.restore(); };
const dots = () => {};
// brass paper fastener
function pin(x, y, r = 13) { if (SIL) return; const [a, b] = tx(x, y); g.save(); g.setTransform(K, 0, 0, K, a / K * K, b / K * K); g.shadowColor = 'rgba(18,6,34,.6)'; g.shadowBlur = 8 * K; g.shadowOffsetX = 3 * K; g.shadowOffsetY = 4 * K;
  const q = g.createRadialGradient(-r * .35, -r * .4, 1, 0, 0, r); q.addColorStop(0, '#fff6c8'); q.addColorStop(.35, '#f0c04c'); q.addColorStop(.85, '#b67a1e'); q.addColorStop(1, '#7c4c12'); g.fillStyle = q; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); g.restore(); }
const star = (x, y, r) => { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i / 10 * TAU, q = i & 1 ? r * .45 : r; p.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); } return p; };
const thread = (x, y) => { line([[x, -10], [x, y]], 1.8, 'rgba(255,236,205,.55)'); };
const cloud = (x, y, s) => spline([[-120, 26], [-128, -6], [-92, -30], [-60, -26], [-34, -62], [12, -66], [40, -38], [72, -46], [108, -20], [124, 10], [112, 30], [0, 32]].map(p => [x + p[0] * s, y + p[1] * s]));

// ---- background: sheets with a hole, stacked in front of the moon ----
function sky() {
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#ffb070'; g.fillRect(0, 0, W, H);
  const mx = 270, my = 610, big = rect(-60, -60, 1200, 2040);
  const ring = (r, k) => { const p = []; for (let i = 0; i < 160; i++) { const a = i / 160 * TAU, q = r * (1 + .028 * Math.sin(a * 5 + k) + .02 * Math.sin(a * 3 + k * 2.3)); p.push([mx + Math.cos(a) * q, my + Math.sin(a) * q]); } return p; };
  piece(big, '#f47a63', { hole: ring(318, 1), z: 14 });
  const moon = ell(mx, my, 232, 232, 80); piece(moon, '#ffe7ae', { z: 26, shade: () => { for (const [x, y, r] of [[-98, -104, 34], [-30, 128, 48], [-160, 34, 22], [72, -160, 24], [96, 40, 18]]) { flat(ell(mx + x, my + y, r, r), '#e9b873'); flat(ell(mx + x + 5, my + y + 6, r - 3, r - 3), '#ffd996'); } } });
  [['#cf4a72', 400, 2], ['#93357e', 500, 3.4], ['#5c2a7c', 625, 5], ['#3a2068', 790, 6.1], ['#251550', 985, 7.7]].forEach(([c, r, k]) => piece(big, c, { hole: ring(r, k), z: 22 }));
  for (const [x, y, r] of [[60, 96, 15], [1010, 330, 20], [955, 455, 11], [1035, 560, 13], [560, 335, 12], [36, 300, 11]]) { thread(x, y - r); piece(star(x, y, r), '#ffe08a', { z: 16, edge: 1 }); }
}
function tower(x, w, top, base, steps, col, win, sd, spire, z) {
  const sh = 44, cx = x + w / 2; let L = [[5, top - spire + 6], [7, top]], hw = 0;
  for (let i = 0; i < steps; i++) { const y = top + i * sh, nw = w / 2 * (.34 + .66 * (i + 1) / steps); L.push([hw || 7, y], [nw, y]); hw = nw; } L.push([w / 2, base]);
  const body = [...L.map(q => [cx - q[0], q[1]]).reverse(), [cx, top - spire], ...L.map(q => [cx + q[0], q[1]])];
  piece(body, col, { z, amp: .7 });
  const cw = 13, ch = 22, gx = 25, gy = 40, n = Math.floor((w - 34) / gx), x0 = cx - (n - 1) * gx / 2 - cw / 2;
  for (let j = 0; top + steps * sh + 24 + j * gy < base; j++) for (let i = 0; i < n; i++) { const r = hash(sd + i * 5.3 + j * 11.9); if (r > .5) continue;
    const X = x0 + i * gx, Y = top + steps * sh + 24 + j * gy; g.save(); g.setTransform(K, 0, 0, K, 0, 0); g.shadowColor = win; g.shadowBlur = 12 * K; g.fillStyle = r < .1 ? '#fff3cc' : win; g.fillRect(X, Y, cw, ch); g.shadowColor = 'transparent';
    g.fillStyle = 'rgba(40,8,50,.55)'; g.fillRect(X, Y, cw, 2.6); g.fillRect(X, Y, 2.2, ch); g.restore(); }   // the hole's own inner shadow
}
const far = () => [[-30, 130, 960, 3], [90, 110, 1040, 3], [190, 130, 930, 4], [310, 100, 1060, 3], [400, 120, 1000, 3], [930, 160, 880, 4]].forEach(([x, w, t, s], i) => tower(x, w, t, 1620, s, i & 1 ? '#7a3384' : '#6b2d7c', '#ffb35e', i * 31, 60, 16));
const near = () => [[120, 150, 1210, 3], [560, 150, 1250, 3], [850, 120, 1290, 2], [-60, 200, 1070, 4], [690, 170, 1180, 4], [945, 190, 1080, 4]].forEach(([x, w, t, s], i) => tower(x, w, t, 1700, s, i < 3 ? '#3a2468' : '#2b1a55', '#ffc85a', i * 47 + 9, 80, 20));

// ---- giant robot, waiting politely ----
function robot() {
  const M = { base: '#7f8fd0', dark: '#5563ac' }, D = { base: '#5563ac', dark: '#3c4788' };
  T.S.lw = 7 * K;
  // torso
  vol([[420, 1500], [440, 830], [520, 730], [640, 690], [820, 690], [960, 725], [1050, 830], [1060, 1500]], { ...M, s: [-60, -10], r: 12, step: 13 });
  for (const y of [1010, 1050, 1090]) line([[590, y], [900, y]], 6);
  // chest dial
  vol(ell(750, 900, 74, 74), { base: '#ffb63d', dark: '#d9612f', s: [-12, -10], step: 9 }); flat(ell(750, 900, 48, 48), '#2b1d55');
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; line([[750 + Math.cos(a) * 14, 900 + Math.sin(a) * 14], [750 + Math.cos(a) * 40, 900 + Math.sin(a) * 40]], 4, '#ffb63d'); }
  // neck
  for (let i = 0; i < 3; i++) vol(rr(658 - i * 8, 640 + i * 24, 164 + i * 16, 30, 13), { ...D, s: [-30, -5], step: 9 });
  // head
  push(); translate(740, 500); rotate(-.09);
  vol(rr(-196, -40, 44, 110, 14), { ...D, s: [-6, -8] }); vol(rr(152, -40, 44, 110, 14), { ...D, s: [-6, -8] });
  vol([[-26, -190], [-14, -300], [14, -300], [26, -190]], { base: '#ffb63d', dark: '#d9612f', s: [-10, 0], step: 8 });
  const head = [...T.arc(0, -40, 162, 170, Math.PI, TAU, 26), [162, 90], [134, 160], [-134, 160], [-162, 90]];
  vol(head, { ...M, s: [-44, -12], r: 12, step: 12 });
  vol([[-30, -210], [30, -210], [18, -92], [-18, -92]], { ...D, s: [-10, 0] });
  // brow + visor
  shape(rr(-138, -62, 276, 96, 44), { fill: '#1a1040', lw: 7 * K, line: INK });
  for (const x of [-66, 66]) { shape(ell(x, -12, 46, 40), { fill: '#ffd84f', lw: 5 * K, line: INK, shade: () => { flat(rect(x - 60, -70, 120, 48), '#1a1040'); flat(ell(x - 16, 12, 14, 14), '#1a1040'); } }); line([[x - 46, -23], [x + 46, -23]], 6); }
  // mouth: flat, unimpressed grille
  shape(rr(-72, 78, 144, 40, 12), { fill: '#1a1040', lw: 6 * K, line: INK }); for (let i = -2; i <= 2; i++) line([[i * 25, 84], [i * 25, 112]], 5, '#8b7dd6');
  for (const x of [-128, 128]) { flat(ell(x, 74, 8, 8), INK); }
  pop();
  // far shoulder + arm hanging
  vol(ell(1040, 830, 118, 124), { ...M, s: [-36, -22], r: 12, step: 12 });
  // near shoulder
  vol(ell(490, 830, 104, 108), { ...M, s: [-34, -22] }); return;   // no watch arm here
  // forearm lifted across the moon, wrist toward its eyes
  vol(noodle([480, 850], [236, 1050], -20, 124, 112), { ...D, s: [-18, -14], step: 11 });
  vol(ell(490, 830, 104, 108), { ...M, s: [-34, -22], r: 12, step: 12 });
  vol(spline([[142, 1060], [160, 800], [258, 800], [300, 1050], [226, 1120]]), { ...M, s: [-28, -4], r: 10, step: 11 });
  push(); translate(206, 716); rotate(-.08);
  vol(rr(-64, -56, 128, 112, 34), { ...D, s: [-22, -10] });
  for (let i = 0; i < 4; i++) vol(rr(-66 + i * 33, -84, 31, 74, 14), { ...M, s: [-8, -6], step: 8, r: 6 });
  vol(rr(20, -14, 78, 36, 17), { ...M, s: [-8, -6], step: 8, r: 6 });
  pop();
  pin(490, 830, 17);
  // watch
  push(); translate(208, 806); rotate(-.04);
  shape(rr(-72, -30, 144, 60, 10), { fill: '#d8405a', lw: 6 * K, line: INK });
  vol(ell(0, 0, 58, 58), { base: '#fff4d6', dark: '#e9b98a', s: [-8, -8], step: 8, lw: 7 * K });
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line([[Math.cos(a) * 40, Math.sin(a) * 40], [Math.cos(a) * 47, Math.sin(a) * 47]], 4); }
  line([[0, 0], [0, -34]], 6); line([[0, 0], [22, 12]], 7); flat(ell(0, 0, 6, 6), '#d8405a'); pop();
}

// ---- our hero: Big Tuesday ----
const SK = { base: '#c97b4a', dark: '#7d3a3c', rim: '#ffd9a0' }, SU = { base: '#25c2ac', dark: '#0c6078', rim: '#c9ffe6' }, GL = { base: '#fff0d2', dark: '#d99a7d', rim: '#ffffff' }, CA = { base: '#ff5a4d', dark: '#9c1f56', rim: '#ffc08a' };
function heroBack() {
  T.S.lw = 9 * K;
  const cape = spline([[-190, -420], [0, -450], [190, -425], [330, -330], [430, -170], [560, -130], [640, -30], [520, -48], [470, 10], [380, -40], [300, 14], [150, 0], [-150, 4], [-240, 10], [-262, -190]]);
  vol(cape, { ...CA, s: [-34, -30], r: 10, step: 12, more: () => { for (const q of [[[190, -350], [300, -200], [350, -60]], [[230, -370], [390, -210], [500, -80]]]) { const a = q[0], c = q[1], b = q[2]; flat([...quad(a, c, b), ...quad(b, [c[0] - 50, c[1] + 44], a)], '#6e1450'); } } });
}
function hero() {
  T.S.lw = 9 * K;
  // legs, dangling
  for (const s of [-1, 1]) {
    const k = s * 142;
    vol(noodle([k, 30], [k + s * 6, 205], 0, 104, 76), { ...SU, s: [-18, -4], r: 7 });
    vol(spline([[k - 44, 168], [k + 52, 168], [k + 50, 236], [k + s * 20 + 58, 282], [k + s * 20 + 46, 316], [k + s * 20 - 46, 316], [k + s * 20 - 58, 282], [k - 42, 236]]), { ...GL, s: [-16, -8], r: 7 });
    line([[k - 41, 196], [k + 49, 196]], 6);
    vol(noodle([s * 62, -44], [k, 12], s * -10, 104, 122), { ...SU, s: [-20, -8], r: 8 }); pin(k, 22);
  }
  // torso
  const torso = spline([[-120, -20], [-134, -120], [-196, -270], [-214, -366], [-150, -424], [0, -436], [150, -424], [214, -366], [196, -270], [134, -120], [120, -20], [0, 0]]);
  vol(torso, { ...SU, s: [-48, -16], r: 10, step: 11, more: () => {
    flat(spline([[-150, -238], [-70, -206], [0, -226], [66, -208], [140, -240], [60, -186], [0, -206], [-66, -184]]), SU.dark);
  } });
  line([[-46, -128], [-42, -90]], 5); line([[40, -128], [38, -90]], 5); line([[0, -190], [0, -84]], 5);
  // belt
  vol([[-128, -66], [128, -66], [124, -18], [-124, -18]], { ...GL, s: [-34, -4], r: 6 });
  vol(rr(-34, -76, 68, 66, 8), { base: '#ffb63d', dark: '#d9612f', s: [-8, -8], step: 8, r: 0 });
  // chest badge: a tear-off calendar page
  push(); translate(48, -296); rotate(.04);
  vol(rr(-66, -62, 132, 124, 12), { ...GL, s: [-10, -6], r: 0, step: 8, lw: 8 * K }); shape(rr(-66, -62, 132, 40, 10), { fill: '#ff5a4d', lw: 7 * K, line: INK });
  for (const x of [-32, 32]) line([[x, -76], [x, -50]], 9);
  T.text('TUE', 0, 22, { font: '400 62px "Bangers"', fill: INK }); pop();
  // cape collar
  vol(spline([[-196, -400], [-120, -452], [0, -410], [120, -452], [196, -400], [120, -382], [0, -368], [-120, -382]]), { ...CA, s: [-14, -10], r: 6, step: 9 });
  // neck
  head();
  armL(); armR();
}
function finger(a, b, w, c = GL) { vol(noodle(a, b, 0, w, w * .88), { ...c, s: [-7, -5], z: 6 }); }
function armR() { // raised: one minute
  vol(noodle([198, -352], [326, -214], -14, 118, 96), { ...SU, s: [-20, -16], r: 9 });
  vol(noodle([326, -214], [330, -388], -10, 98, 74), { ...SU, s: [-20, -4], r: 9 });
  vol([[278, -408], [386, -408], [374, -350], [288, -350]], { ...GL, s: [-16, -4], r: 6 });
  pin(198, -352, 14); pin(326, -214);
  push(); translate(332, -462); rotate(.04);
  finger([-26, -30], [-32, -152], 40);
  vol(rr(-58, -58, 118, 118, 38), { ...GL, s: [-20, -12], r: 7 });
  for (let i = 0; i < 3; i++) finger([4 + i * 24 - 2, -44 + i * 7], [2 + i * 23, 2 + i * 4], 33);
  finger([-46, 24], [18, 14], 36);
  pop();
}
function armL() { // holding the noodle box
  // box
  push(); translate(-150, -196); rotate(-.09);
  for (const [x, a] of [[34, .3], [52, .42]]) { push(); translate(x - 10, -60); rotate(a); shape(rr(-5, -120, 11, 150, 4), { fill: '#ffb63d', lw: 5 * K, line: INK }); pop(); }
  flat(spline([[-60, -60], [-30, -84], [0, -76], [30, -88], [62, -60], [0, -44]]), '#ffc94d'); line(spline([[-62, -58], [-32, -84], [0, -74], [30, -88], [64, -58]], false), 7);
  vol([[-78, -62], [78, -62], [58, 72], [-58, 72]], { base: '#fff4de', dark: '#e0a78a', s: [-18, -4], r: 0, step: 8 });
  shape([[-74, -38], [74, -38], [70, -14], [-70, -14]], { fill: '#ff5a4d', stroke: false });
  pop();
  vol(noodle([-198, -352], [-326, -124], 16, 118, 96), { ...SU, s: [-16, -16], r: 8 });
  vol(noodle([-326, -124], [-226, -142], 8, 98, 76), { ...SU, s: [-8, -16], r: 6 });
  pin(-198, -352, 14); pin(-326, -124);
  push(); translate(-34, 54);
  vol([[-226, -246], [-184, -250], [-172, -158], [-218, -146]], { ...GL, s: [-10, -8], r: 0 });
  vol(rr(-188, -254, 62, 96, 26), { ...GL, s: [-10, -10], r: 0 });
  for (let i = 0; i < 4; i++) finger([-150, -240 + i * 25], [-94 + (i === 0 || i === 3 ? -8 : 0), -240 + i * 26], 29);
  pop();
}
function head() {
  vol(rr(-52, -470, 104, 80, 22), { ...SK, dark: '#5c2738', s: [-60, 40], r: 0, step: 8 });
  push(); translate(6, -560); rotate(.05);
  // ears
  vol(ell(-116, -4, 24, 34), { ...SK, s: [-6, -6], r: 0 }); vol(ell(118, -4, 24, 34), { ...SK, s: [-10, -6], r: 5 });
  const face = spline([[-108, -100], [0, -132], [108, -100], [116, -10], [124, 52], [98, 112], [44, 138], [-44, 138], [-98, 112], [-126, 52], [-116, -10]]);
  vol(face, { ...SK, s: [-30, -14], r: 8, step: 9, more: () => {
    flat(spline([[-124, 48], [-70, 78], [0, 62], [70, 78], [124, 48], [130, 160], [-130, 160]]), 'rgba(70,30,60,.34)');
  } });
  // stuffed cheek
  vol(ell(-58, 62, 44, 37), { base: '#d98a54', dark: '#8c4540', s: [-8, -7], r: 0, step: 7, lw: 6 * K });
  // mask
  shape(spline([[-118, -52], [-50, -66], [0, -46], [50, -66], [118, -52], [120, 8], [62, 34], [0, 6], [-62, 34], [-120, 8]]), { fill: '#ff5a4d', lw: 8 * K, line: INK, shade: () => flat(spline([[50, -80], [130, -70], [130, 40], [60, 40], [92, 0]]), '#9c1f56') });
  // eyes: half shut, looking back at the robot
  for (const x of [-52, 54]) { shape(ell(x, -14, 40, 35), { fill: '#fffaf0', z: 4 }); piece(ell(x + 19, -8, 13, 15), INK, { z: 3, edge: .7 }); piece([...T.arc(x, -16, 45, 38, Math.PI, TAU, 20)], '#d8404a', { z: 8 }); }
  // brows
  shape(spline([[-104, -66], [-56, -84], [-10, -70], [-14, -54], [-56, -64], [-100, -48]]), { fill: INK, lw: 4 * K, line: INK });
  shape(spline([[12, -88], [58, -112], [106, -84], [102, -66], [58, -90], [16, -70]]), { fill: INK, lw: 4 * K, line: INK });
  // nose
  vol(spline([[-14, -10], [14, -8], [26, 30], [12, 48], [-20, 46], [-28, 28]]), { base: '#d98a54', dark: '#8c4540', s: [-9, -5], r: 0, step: 7, lw: 6 * K });
  // hair: one big wave
  vol(spline([[-120, -40], [-134, -110], [-100, -168], [-30, -196], [50, -206], [128, -178], [150, -118], [122, -40], [106, -88], [60, -112], [10, -92], [-40, -112], [-92, -92]]), { base: '#4a3478', dark: '#2f2056', s: [-22, -16], r: 8, step: 9 });
  line(quad([-82, -128], [-10, -180], [74, -160], 14), 6, '#7a5fb8'); line(quad([-60, -114], [0, -150], [60, -138], 14), 5, '#7a5fb8');
  // mouth + noodles
  shape(ell(14, 84, 25, 15), { fill: '#4a1230', lw: 7 * K, line: INK });
  const end = [[-140, 290], [-120, 286], [-162, 292], [-100, 284]];
  [[4, 84], [14, 88], [-2, 88], [22, 86]].forEach((a, i) => { const q = quad(a, [0 + i * 9, 220], end[i], 20); const n = q.map((p, k) => { const o = q[Math.max(0, k - 1)], e = q[Math.min(q.length - 1, k + 1)], L = Math.hypot(e[0] - o[0], e[1] - o[1]) || 1; return [-(e[1] - o[1]) / L * 5, (e[0] - o[0]) / L * 5]; }); piece([...q.map((p, k) => [p[0] + n[k][0], p[1] + n[k][1]]), ...q.map((p, k) => [p[0] - n[k][0], p[1] - n[k][1]]).reverse()], i & 1 ? '#ffd76a' : '#f7bb3c', { z: 5, edge: .8, amp: .4 }); });
  pop();
}


// ---- roof ledge, clouds, title ----
function ledge() {
  piece(rect(-40, 1600, 1160, 420), '#5a3a8c', { z: 20 });
  for (let i = 0; i < 6; i++) { const x = 94 + i * 180; [[84, '#7a4ea6'], [60, '#9a62b8'], [36, '#c07fc4'], [15, '#ffb37a']].forEach(([r, c]) => piece([...T.arc(x, 1880, r, r, Math.PI, TAU, 24)], c, { z: 7 })); }
  piece(rect(-40, 1866, 1160, 160), '#442a74', { z: 12 });
  piece(rect(-40, 1552, 1160, 66), '#a56cc0', { z: 18 }); piece(rect(-40, 1552, 1160, 16), '#ffb37a', { z: 5 });
}
function title() {
  use(cTop); push(); translate(540, 176); rotate(-.022);
  // torn strip: pale torn fibre edge, then the coloured face
  const torn = (w, h, a, sd) => { const p = [], N = 130; for (const [y, d] of [[-h, 1], [h, -1]]) for (let i = 0; i <= N; i++) { const u = (i / N * 2 - 1) * d; p.push([u * w, y + (vnoise(i * .55 + sd + y) - .5) * a + (vnoise(i * 1.9 + sd + y) - .5) * a * .5]); } return p; };
  piece(torn(466, 104, 20, 3), '#fff8e6', { z: 20, amp: .5 }); piece(torn(456, 90, 16, 3.3), '#ffcf45', { z: 1.5, edge: .4, amp: .4 });
  // letters cut out one by one
  const F = '400 88px "Bangers"', word = (str, y, col, sd) => { g.font = F; const w = [...str].map(c => g.measureText(c).width + 3); let x = -w.reduce((a, b) => a + b, 0) / 2 - 3;
    [...str].forEach((c, i) => { if (c !== ' ') { const [a, b] = tx(x + w[i] / 2, y); g.save(); g.setTransform(K, 0, 0, K, a, b); g.rotate(-.022 + (hash(sd + i) - .5) * .09); g.font = F; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = col; g.shadowColor = 'rgba(40,10,40,.55)'; g.shadowBlur = 7 * K; g.shadowOffsetX = 3 * K; g.shadowOffsetY = 4 * K; g.fillText(c, 0, (hash(sd + i * 3) - .5) * 5); g.shadowColor = 'transparent';
      g.restore(); } x += w[i]; }); };
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.restore(); word('WHAT IF THE HERO', -38, '#33205e', 4); word('TOOK A LUNCH BREAK?', 46, '#d8324f', 40); pop();
}
const cTop = mk();
// whole-figure backing card with a white border, so the character reads as one cut-out standing off the scene
function figure(fn, border, z) {
  const c0 = mk(), c1 = mk(); let s0 = seed; SIL = true; use(c0); fn(); SIL = false; seed = s0; use(c1); fn();
  const b = mk(), x = b.getContext('2d'); for (const r of [border, border * .6]) for (let i = 0; i < 32; i++) { const a = i / 32 * TAU; x.drawImage(c0, Math.cos(a) * r * K, Math.sin(a) * r * K); }
  x.globalCompositeOperation = 'source-in'; x.fillStyle = '#fff6e2'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-atop'; x.fillStyle = grain(x); x.fillRect(0, 0, W, H);
  // keep inner shadows on the card, not outside it
  x.globalCompositeOperation = 'source-atop'; x.drawImage(c1, 0, 0);
  out.save(); out.shadowColor = 'rgba(14,4,30,.62)'; out.shadowBlur = z * 1.8 * K; out.shadowOffsetX = z * .7 * K; out.shadowOffsetY = z * K; out.drawImage(b, 0, 0);
  out.shadowColor = 'rgba(14,4,30,.5)'; out.shadowBlur = 5 * K; out.shadowOffsetX = 2 * K; out.shadowOffsetY = 3 * K; out.drawImage(b, 0, 0); out.restore();
}
function sheets(mx, my, k, cols) {   // moon at the back, then sheets with ever larger holes in front
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#ffb070'; g.fillRect(0, 0, W, H); const big = rect(-60, -60, DW + 120, DH + 120);
  const ring = (r, q) => Array.from({ length: 160 }, (_, i) => { const a = i / 160 * TAU, R = r * k * (1 + .026 * Math.sin(a * 5 + q) + .02 * Math.sin(a * 3 + q * 2.3)); return [mx + Math.cos(a) * R, my + Math.sin(a) * R]; });
  cols.forEach(([c, r, q]) => piece(big, c, { hole: ring(r, q), z: 20 }));
}
function word(str, x0, y, px, col, sd, sp = 3) { const F = `400 ${px}px "Bangers"`; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.font = F; const w = [...str].map(c => g.measureText(c).width + sp); g.restore(); let x = x0 - w.reduce((a, b) => a + b, 0) / 2;
  [...str].forEach((c, i) => { if (c !== ' ') { g.save(); g.setTransform(K, 0, 0, K, (x + w[i] / 2) * K, y * K); g.rotate((hash(sd + i) - .5) * .09); g.font = F; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.shadowColor = 'rgba(40,10,40,.55)'; g.shadowBlur = px * .07 * K; g.shadowOffsetX = px * .035 * K; g.shadowOffsetY = px * .045 * K; g.fillText(c, 0, (hash(sd + i * 3) - .5) * px * .05); g.restore(); } x += w[i]; }); }
const COLS = [['#f47a63', 318, 1], ['#cf4a72', 400, 2], ['#93357e', 500, 3.4], ['#5c2a7c', 625, 5], ['#3a2068', 790, 6.1]];
const layer = (fn, blur = 0) => { const c = mk(); use(c); fn(); out.save(); if (blur) out.filter = `blur(${blur * K}px)`; out.drawImage(c, 0, 0); out.restore(); };
const at = (x, y, k) => { T.reset(); T.scale(K); translate(x, y); scale(k); };
function render() {
  seed = 0;
  if (MODE === 'icon') {
    layer(() => sheets(512, 470, 1.12, COLS.slice(0, 4)), 1.5); Z = 24; EDGE = 2.6;
    figure(() => { at(500, 548 + 560 * 1.86, 1.86); heroBack(); hero(); }, 17, 34);
  } else {
    layer(() => { sheets(640, 300, .82, COLS); [[70, 90, 15], [215, 150, 11], [420, 70, 13], [905, 110, 12], [1215, 120, 16], [880, 210, 9]].forEach(([x, y, r]) => { thread(x, y - r); piece(star(x, y, r), '#ffe08a', { z: 14, edge: 1 }); }); }, 1);
    layer(() => [[330, 90, 420, 3], [420, 100, 470, 3], [520, 90, 430, 4], [620, 110, 480, 3], [735, 90, 440, 3], [830, 110, 410, 4], [-20, 110, 330, 4], [60, 90, 420, 3]].forEach(([x, w, t, s], i) => tower(x, w, t, 760, s, i & 1 ? '#7a3384' : '#6b2d7c', '#ffb35e', i * 31, 50, 12)), .6);
    figure(() => { at(1085, 335, .56); translate(-740, -500); robot(); }, 6, 24);
    layer(() => { [[-40, 130, 470, 3], [250, 120, 520, 3], [360, 130, 560, 3], [480, 150, 530, 4], [640, 130, 565, 3], [760, 130, 520, 3], [870, 110, 570, 2], [1190, 130, 500, 4]].forEach(([x, w, t, s], i) => tower(x, w, t, 760, s, i & 1 ? '#3a2468' : '#2b1a55', '#ffc85a', i * 47 + 9, 50, 16));
      piece(rect(-40, 655, 1360, 120), '#5a3a8c', { z: 16 }); piece(rect(-40, 632, 1360, 36), '#a56cc0', { z: 14 }); piece(rect(-40, 632, 1360, 9), '#ffb37a', { z: 4 }); });
    layer(() => { const torn = (w, h, a, sd) => { const p = [], N = 110; for (const [y, d] of [[-h, 1], [h, -1]]) for (let i = 0; i <= N; i++) { const u = (i / N * 2 - 1) * d; p.push([640 + u * w, 358 + y + (vnoise(i * .55 + sd + y) - .5) * a + (vnoise(i * 1.9 + sd + y) - .5) * a * .5]); } return p; };
      piece(torn(306, 84, 14, 3), '#fff8e6', { z: 18, amp: .5 }); piece(torn(299, 75, 11, 3.3), '#ffcf45', { z: 1.5, edge: .4, amp: .4 });
      word('PAPERCUT CAPES', 657, 338, 90, '#33205e', 4); word('WHAT IF HEROES HAD REAL PROBLEMS?', 662, 405, 33, '#d8324f', 40, 1.6); });
    figure(() => { at(165, 646, .55); heroBack(); hero(); }, 6, 22);
  }
  out.save(); out.globalCompositeOperation = 'soft-light'; const q = out.createRadialGradient(W * .4, H * .35, 0, W * .45, H * .45, W * .75); q.addColorStop(0, 'rgba(255,226,170,.5)'); q.addColorStop(.55, 'rgba(255,226,170,.06)'); q.addColorStop(1, 'rgba(20,0,60,.55)'); out.fillStyle = q; out.fillRect(0, 0, W, H); out.restore();
}
window.render = render;
window.READY = document.fonts.load('78px "Bangers"').then(() => document.fonts.ready).then(() => { render(); return true; });
