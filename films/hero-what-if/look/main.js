// Look test for the superhero channel: thick cartoon ink + printed dots + dark deco city. One still, design space 1080x1920.
import * as T from './toon.js';
import { hash, TAU } from '/core/lib.js';
const K = 2, W = 1080 * K, H = 1920 * K, INK = '#140d24';
const out = document.getElementById('c').getContext('2d', { willReadFrequently: true });
const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d', { willReadFrequently: true }); return c; };
const cBg = mk(), cRob = mk(), cHero = mk();
let g;
const use = c => { g = T.init(c); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); T.reset(); T.scale(K); };
const { shape, stroke, spline, ell, rr, rect, noodle, quad, push, pop, translate, rotate, scale, tx } = T;

// ---- helpers ----
const poly = (pts, closed = true) => { const P = new Path2D(); pts.forEach((p, i) => { const [x, y] = tx(p[0], p[1]); i ? P.lineTo(x, y) : P.moveTo(x, y); }); if (closed) P.closePath(); return P; };
const off = (pts, dx, dy) => pts.map(p => [p[0] + dx, p[1] + dy]);
// 45 degree dot grid over the current clip; rf(x,y) = dot radius 0..1 in design px
function dots(col, step, rf, box = [0, 0, 1080, 1920]) {
  g.save(); g.setTransform(K, 0, 0, K, 0, 0); g.fillStyle = col; g.beginPath();
  const h = step / 2;
  for (let j = Math.floor(box[1] / h); j * h < box[3]; j++) for (let i = Math.floor(box[0] / step); i * step < box[2]; i++) {
    const x = i * step + (j & 1 ? h : 0), y = j * h, r = rf(x, y) * step * .56; if (r > .5) { g.moveTo(x + r, y); g.arc(x, y, r, 0, TAU); }
  }
  g.fill(); g.restore();
}
const bbox = pts => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const p of pts) { const [x, y] = tx(p[0], p[1]); a = Math.min(a, x / K); b = Math.min(b, y / K); c = Math.max(c, x / K); d = Math.max(d, y / K); } return [a - 10, b - 10, c + 10, d + 10]; };
// form: dark side, dotted edge, base colour, thin rim light. s = shadow offset [x,y] in local px (points toward the light)
function vol(pts, { base, dark, rim, s = [-22, -12], r = 9, lw, step = 9, more }) {
  return shape(pts, { fill: dark, lw, line: INK, shade: () => {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = base; g.fill(poly(off(pts, s[0], s[1])));
    g.save(); g.clip(poly(off(pts, s[0], s[1])));
    const e = new Path2D(); e.addPath(poly(off(pts, s[0] * 1.95, s[1] * 1.95))); e.rect(0, 0, W, H); g.clip(e, 'evenodd');
    dots(dark, step, () => .62, bbox(pts)); g.restore();
    if (rim) { const q = new Path2D(); q.addPath(poly(pts)); q.addPath(poly(off(pts, -r, r * .35))); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = rim; g.fill(q, 'evenodd');
      g.save(); g.clip(poly(off(pts, -r, r * .35))); g.restore(); }
    more && more();
  } });
}
const line = (p, w, col = INK) => stroke(p, w * K, { line: col });
const flat = (p, c) => T.fillOnly(p, c);

// ---- background ----
function sky() {
  g.setTransform(K, 0, 0, K, 0, 0);
  const cols = ['#120c33', '#1a1145', '#281659', '#421c6b', '#6b2474', '#a5326f', '#e0525f', '#ff8a57'];
  const ys = [0, 330, 560, 740, 880, 1000, 1100, 1190, 1920];
  cols.forEach((c, i) => { g.fillStyle = c; g.fillRect(0, ys[i], 1080, ys[i + 1] - ys[i] + 1); });
  for (let i = 1; i < 8; i++) { const h = Math.min(150, (ys[i] - ys[i - 1]) * .8); dots(cols[i], 14, (x, y) => Math.max(0, 1 - (ys[i] - y) / h) * .95, [0, ys[i] - h, 1080, ys[i]]); }
  beam(60, 1240, .3, 1500, 80, '#ffe9b0'); beam(1010, 1250, .03, 1400, 70, '#ffe9b0');
  // moon
  const mx = 270, my = 600, R = 255;
  dots('#8f3f8e', 16, (x, y) => { const d = Math.hypot(x - mx, y - my) - R; return d < 0 ? 0 : Math.max(0, .8 - d / 150); }, [0, 200, 720, 1010]);
  g.setTransform(K, 0, 0, K, 0, 0); g.fillStyle = '#ffe9b0'; g.beginPath(); g.arc(mx, my, R, 0, TAU); g.fill();
  g.save(); g.clip(); dots('#ffc873', 13, (x, y) => Math.max(0, Math.min(.95, (Math.hypot(x - mx + 80, y - my + 90) - 170) / 170)), [0, 330, 540, 870]); 
  g.setTransform(K, 0, 0, K, 0, 0); g.fillStyle = '#ffd58a'; for (const [x, y, r] of [[170, 500, 34], [235, 730, 48], [110, 640, 22], [330, 440, 24]]) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); } g.restore();
}
function stars() {
  for (let i = 0; i < 60; i++) { if (Math.hypot(hash(i * 3.1) * 1080 - 270, hash(i * 7.7) * 640 - 600) < 300) continue; const x = hash(i * 3.1) * 1080, y = hash(i * 7.7) * 640, r = 1.6 + hash(i * 1.9) * 2.4; g.setTransform(K, 0, 0, K, 0, 0); g.fillStyle = '#cfc4ff'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
}
function beam(x, y, a, len, w, col) { g.save(); g.setTransform(K, 0, 0, K, 0, 0); g.translate(x, y); g.rotate(a); g.globalAlpha = .26; g.fillStyle = col; g.beginPath(); g.moveTo(-8, 0); g.lineTo(-w, -len); g.lineTo(w, -len); g.lineTo(8, 0); g.fill(); g.restore(); }
// stepped deco tower
function tower(x, w, top, base, steps, col, edge, win, seed, spire = 60, ink = 0) {
  const p = [], sh = 44; const cx = x + w / 2; let L = [], hw = w * .16;
  for (let i = 0; i < steps; i++) { const y = top + i * sh; const nw = w / 2 * (.34 + .66 * (i + 1) / steps); L.push([hw, y]); L.push([nw, y]); hw = nw; }
  L.push([w / 2, base]);
  const R = L.map(q => [cx + q[0], q[1]]), Q = L.map(q => [cx - q[0], q[1]]).reverse();
  const body = [...Q, ...R];
  const sp = [[cx - 7, top + 2], [cx, top - spire], [cx + 7, top + 2]];
  flat(sp, col);
  T.shape(body, { fill: col, boil: .5, stroke: !!ink, lw: ink * K, line: INK, shade: () => {
    g.setTransform(K, 0, 0, K, 0, 0); g.fillStyle = edge; g.fillRect(cx - w / 2, top, w * .1, base - top);
    const cw = 13, ch = 22, gx = 25, gy = 40, n = Math.floor((w - 34) / gx), x0 = cx - (n - 1) * gx / 2 - cw / 2;
    for (let j = 0; top + 60 + j * gy < base; j++) for (let i = 0; i < n; i++) { const r = hash(seed + i * 5.3 + j * 11.9); if (r < .42) { g.fillStyle = r < .08 ? '#fff1c2' : win; g.fillRect(x0 + i * gx, top + 60 + j * gy, cw, ch); } }
  } });
}
function city() {
  const far = [[-30, 130, 930, 3], [90, 110, 1010, 3], [190, 130, 900, 4], [310, 100, 1040, 3], [400, 120, 980, 3], [510, 100, 1060, 2], [930, 160, 860, 4]];
  far.forEach(([x, w, t, s], i) => tower(x, w, t, 1500, s, '#5a2470', '#8b3578', '#ff9d62', i * 31, 60));
}
function nearCity() {
  const near = [[-60, 200, 1050, 4], [120, 150, 1190, 3], [560, 150, 1230, 3], [690, 170, 1160, 4], [850, 120, 1270, 2], [945, 190, 1060, 4]];
  near.forEach(([x, w, t, s], i) => tower(x, w, t, 1700, s, '#1d1240', '#3b1f63', '#ffc04d', i * 47 + 9, 80));
  g.setTransform(K, 0, 0, K, 0, 0); 
}

// ---- giant robot, waiting politely ----
function robot() {
  const M = { base: '#6f62b8', dark: '#352a72', rim: '#ff8f6b' }, D = { base: '#4d418f', dark: '#251b55', rim: '#ff8f6b' };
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
  // forearm lifted across the moon, wrist toward its eyes
  vol(noodle([480, 850], [236, 1050], -20, 124, 112), { ...D, s: [-18, -14], step: 11 });
  vol(ell(490, 830, 104, 108), { ...M, s: [-34, -22], r: 12, step: 12 });
  vol(spline([[142, 1060], [160, 800], [258, 800], [300, 1050], [226, 1120]]), { ...M, s: [-28, -4], r: 10, step: 11 });
  push(); translate(206, 716); rotate(-.08);
  vol(rr(-64, -56, 128, 112, 34), { ...D, s: [-22, -10] });
  for (let i = 0; i < 4; i++) vol(rr(-66 + i * 33, -84, 31, 74, 14), { ...M, s: [-8, -6], step: 8, r: 6 });
  vol(rr(20, -14, 78, 36, 17), { ...M, s: [-8, -6], step: 8, r: 6 });
  pop();
  // watch
  push(); translate(208, 806); rotate(-.04);
  shape(rr(-72, -30, 144, 60, 10), { fill: '#d8405a', lw: 6 * K, line: INK });
  vol(ell(0, 0, 58, 58), { base: '#fff4d6', dark: '#e9b98a', s: [-8, -8], step: 8, lw: 7 * K });
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line([[Math.cos(a) * 40, Math.sin(a) * 40], [Math.cos(a) * 47, Math.sin(a) * 47]], 4); }
  line([[0, 0], [0, -34]], 6); line([[0, 0], [22, 12]], 7); flat(ell(0, 0, 6, 6), '#d8405a'); pop();
}

// ---- roof ledge ----
function ledge() {
  T.S.lw = 8 * K;
  vol(rect(-30, 1600, 1140, 400), { base: '#3a2468', dark: '#1c1140', s: [0, 0], r: 0, more: () => dots('#1c1140', 14, (x, y) => Math.max(0, Math.min(1.35, (x - 330) / 420)), [0, 1590, 1080, 1920]) });
  for (let i = 0; i < 6; i++) { const x = 20 + i * 208; // deco fans
    push(); translate(x + 90, 1850); for (const r of [92, 68, 44, 20]) line(T.arc(0, 0, r, r, Math.PI, TAU, 22), 5, i > 3 ? '#4a2f7c' : '#7d4a9c'); pop(); }
  vol(rr(-40, 1552, 1160, 66, 8), { base: '#8a5ab0', dark: '#4a2c80', rim: null, s: [0, 0], more: () => dots('#4a2c80', 12, (x, y) => Math.max(0, Math.min(1.35, (x - 480) / 380)), [0, 1540, 1080, 1630]) });
  flat(rect(-40, 1558, 560, 8), '#ffb37a'); line([[-20, 1640], [1100, 1640]], 5);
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
    vol(noodle([s * 62, -44], [k, 12], s * -10, 104, 122), { ...SU, s: [-20, -8], r: 8 });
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
function finger(a, b, w, c = GL) { vol(noodle(a, b, 0, w, w * .88), { ...c, s: [-7, -5], r: 5, step: 7, lw: 7 * K }); }
function armR() { // raised: one minute
  vol(noodle([198, -352], [326, -214], -14, 118, 96), { ...SU, s: [-20, -16], r: 9 });
  vol(noodle([326, -214], [330, -388], -10, 98, 74), { ...SU, s: [-20, -4], r: 9 });
  vol([[278, -408], [386, -408], [374, -350], [288, -350]], { ...GL, s: [-16, -4], r: 6 });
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
  for (const x of [-52, 54]) { shape(ell(x, -14, 40, 35), { fill: '#fffaf0', lw: 7 * K, line: INK, shade: () => { flat(ell(x + 20, -14, 12, 14), INK); flat(rect(x - 60, -70, 120, 48), '#d8404a'); } }); line([[x - 39, -21], [x + 39, -21]], 8); }
  line(quad([-92, 30], [-52, 46], [-18, 26], 10), 5); line(quad([20, 26], [54, 46], [90, 30], 10), 5);
  // brows
  shape(spline([[-104, -66], [-56, -84], [-10, -70], [-14, -54], [-56, -64], [-100, -48]]), { fill: INK, lw: 4 * K, line: INK });
  shape(spline([[12, -88], [58, -112], [106, -84], [102, -66], [58, -90], [16, -70]]), { fill: INK, lw: 4 * K, line: INK });
  // nose
  vol(spline([[-14, -10], [14, -8], [26, 30], [12, 48], [-20, 46], [-28, 28]]), { base: '#d98a54', dark: '#8c4540', s: [-9, -5], r: 0, step: 7, lw: 6 * K });
  // hair: one big wave
  vol(spline([[-120, -40], [-134, -110], [-100, -168], [-30, -196], [50, -206], [128, -178], [150, -118], [122, -40], [106, -88], [60, -112], [10, -92], [-40, -112], [-92, -92]]), { base: '#3b2a66', dark: '#1b1038', rim: '#ff8f6b', s: [-22, -16], r: 8, step: 9 });
  line(quad([-82, -128], [-10, -180], [74, -160], 14), 6, '#7a5fb8'); line(quad([-60, -114], [0, -150], [60, -138], 14), 5, '#7a5fb8');
  // mouth + noodles
  shape(ell(14, 84, 25, 15), { fill: '#4a1230', lw: 7 * K, line: INK });
  const end = [[-140, 290], [-120, 286], [-162, 292], [-100, 284]];
  [[4, 84], [14, 88], [-2, 88], [22, 86]].forEach((a, i) => { const q = quad(a, [0 + i * 9, 220], end[i], 20); line(q, 17); line(q, 9, '#ffc94d'); });
  pop();
}

// ---- comic caption box ----
function caption() {
  T.reset(); T.scale(K); push(); translate(540, 176); rotate(-.022);
  flat(rect(-436, -72, 896, 172), INK); shape(rect(-452, -90, 896, 172), { fill: '#ffd84f', lw: 8 * K, line: INK, shade: () => dots('#ffae3d', 13, (x, y) => Math.max(0, (y - 170) / 110), [40, 60, 1060, 300]) });
  T.text('WHAT IF THE HERO', -4, -40, { font: '400 84px "Bangers"', fill: INK }); T.text('TOOK A LUNCH BREAK?', -4, 40, { font: '400 84px "Bangers"', fill: INK }); pop();
}

// colour plates printed slightly out of line
function misprint(src, d) {
  const plate = (col, dx, dy) => { const c = mk(), x = c.getContext('2d'); x.drawImage(src, 0, 0); x.drawImage(src, dx * K, dy * K); x.globalCompositeOperation = 'multiply'; x.fillStyle = col; x.fillRect(0, 0, W, H); return c; };
  const c = mk(), x = c.getContext('2d'); x.globalCompositeOperation = 'lighter'; x.drawImage(plate('#f00', -d, 0), 0, 0); x.drawImage(plate('#0f0', 0, 0), 0, 0); x.drawImage(plate('#00f', d, d * .3), 0, 0); return c;
}
function contour(src, r, col) { const c = mk(), x = c.getContext('2d'); for (let i = 0; i < 28; i++) { const a = i / 28 * TAU; x.drawImage(src, Math.cos(a) * r * K, Math.sin(a) * r * K); } x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, W, H); return c; }

function render(t = 0) {
  use(cBg); T.frame(t, { amp: 2.2 });
  use(cBg); sky(); T.reset(); T.scale(K); city();
  use(cRob); robot(); T.S.lw = 8 * K; nearCity();
  use(cHero); ledge(); const at = () => { T.reset(); T.scale(K); translate(420, 1560); scale(1.0); };
  const cH = mk(); 
  out.setTransform(1, 0, 0, 1, 0, 0); out.globalAlpha = 1;
  const rob = mk(), rx = rob.getContext('2d'); rx.fillStyle = '#000'; rx.drawImage(misprint(cBg, 3.5), 0, 0); const g0 = g; g = rx; stars(); g = g0; rx.setTransform(1, 0, 0, 1, 0, 0); rx.drawImage(contour(cRob, 4, INK), 0, 0); rx.drawImage(cRob, 0, 0);
  out.drawImage(misprint(rob, 1.8), 0, 0);
  out.drawImage(cHero, 0, 0);
  use(cH); at(); heroBack(); hero();
  out.drawImage(contour(cH, 7, INK), 0, 0); out.drawImage(cH, 0, 0);
  const cC = mk(); use(cC); caption(); out.drawImage(cC, 0, 0);
}
window.render = render;
window.READY = document.fonts.load('94px "Bangers"').then(() => document.fonts.ready).then(() => { render(0); return true; });
