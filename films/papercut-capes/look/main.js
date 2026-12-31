// Episode 1 look: three still frames. ?s=1|2|3
import * as k from '../kit.js'; import { nia, tuesday, already, steve, volume, COL } from '../cast.js';
const { piece, vol, flat, line, pin, spline, ell, rr, rect, noodle, quad, arc, push, pop, translate, rotate, scale, at, layer, figure, sheets, star, thread, cloud, hash, vnoise, TAU, word, banner, glow, DW } = k;
const S = +new URLSearchParams(location.search).get('s') || 1, c2 = (base, dark) => ({ base, dark });
k.setup(document.getElementById('c'), 2);
const phone = (up = 0, r = 0) => { vol([[-96, 52], [-64, -34], [64, -34], [96, 52]], { ...COL.red, s: [-14, -8] }); vol(ell(0, 10, 36, 34), { ...COL.cream, z: 5 }); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; flat(ell(Math.cos(a) * 24, 10 + Math.sin(a) * 23, 5, 5), '#7a2a44'); }
  push(); translate(0, -48 - up); rotate(r); vol(spline([[-112, 20], [-112, -26], [-60, -42], [0, -46], [60, -42], [112, -26], [112, 20], [66, 22], [54, -8], [0, -14], [-54, -8], [-66, 22]]), { ...COL.red, s: [-10, -8] }); pop(); };
const cape = (col, w = 1) => { vol(spline([[-46, -110], [0, -122], [46, -110], [74 * w, 0], [104 * w, 116], [60, 96], [28, 128], [-10, 98], [-48, 124], [-100 * w, 108], [-70 * w, 0]]), { ...col, s: [-16, -8], more: () => { flat([...quad([14, -90], [34, 10], [26, 110]), [40, 100], [50, 0]], col.dark); } }); vol(rr(-52, -128, 104, 26, 12), { ...COL.brass, z: 5 }); };
const tower = (x, w, top, base, col, win, sd, z) => { piece([[x, base], [x, top + 90], [x + w * .16, top + 90], [x + w * .16, top + 44], [x + w * .34, top + 44], [x + w * .34, top], [x + w / 2 - 4, top], [x + w / 2, top - 60], [x + w / 2 + 4, top], [x + w * .66, top], [x + w * .66, top + 44], [x + w * .84, top + 44], [x + w * .84, top + 90], [x + w, top + 90], [x + w, base]], col, { z, amp: .7 });
  for (let y = top + 116; y < base - 30; y += 40) for (let X = x + 16; X < x + w - 22; X += 26) if (hash(sd + X * 3.1 + y * 7.7) < .42) flat(rect(X, y, 13, 21), win); };

const scenes = {
  1() { // hook: the capes are empty, the intern has the coffees
    layer(() => { sheets(540, 760, 1.15, [['#f47a63', 330, 1], ['#cf4a72', 420, 2], ['#93357e', 530, 3.4], ['#5c2a7c', 660, 5]], '#ffc27a');
      piece(ell(540, 760, 250, 250, 80), '#ffe7ae', { z: 24 }); }, { blur: 1 });
    layer(() => [[330, 120, 760, '#93406f'], [470, 130, 690, '#7a3384'], [620, 130, 790, '#93406f']].forEach(([x, w, t, c], i) => tower(x, w, t, 1250, c, '#ffc85a', i * 31, 14)), { blur: .5 });
    layer(() => { // window wall of the meeting room
      const hole = [...arc(540, 720, 392, 392, Math.PI, TAU, 40), [932, 1190], [148, 1190]]; piece(rect(-60, -60, 1200, 2040), '#33205e', { hole, z: 26 }); const h2 = [...arc(540, 720, 420, 420, Math.PI, TAU, 40), [960, 1220], [120, 1220]]; piece(h2, '#a56cc0', { hole, z: 10 });
      piece(rect(530, 300, 20, 900), '#a56cc0', { z: 12 }); piece(rect(130, 800, 820, 18), '#a56cc0', { z: 12 });
      for (const x of [62, 1018]) { vol(rect(x - 22, 420, 44, 1000), c2('#5c2a7c', '#3a2068')); vol(star(x, 620, 38, 8, .62), COL.brass); } });
    // empty chairs
    layer(() => [[150, 1235], [340, 1190], [740, 1190], [930, 1235]].forEach(([x, y], i) => { at(x, y, 1, 0); vol([...arc(0, -150, 78, 78, Math.PI, TAU, 20), [84, 90], [-84, 90]], { ...c2(['#d8405a', '#2a9d9a', '#e88a34', '#5a78d8'][i], ['#8a1f4a', '#11596c', '#9c4522', '#33408f'][i]), s: [-16, -8] }); vol(star(0, -140, 26), COL.brass); }));
    // empty costumes dropping
    const drop = [[150, 500, .92, -.35, c2('#ff5a4d', '#9c1f56')], [905, 470, .98, .3, c2('#25c2ac', '#0c6078')], [265, 805, .78, .22, c2('#ffb63d', '#c4601f')], [930, 850, .82, -.2, c2('#7f8fe8', '#4048a0')]];
    for (const [x, y, s, r, c] of drop) figure(() => { at(x, y, s, r); cape(c); }, { border: 6, z: 26 });
    figure(() => { at(720, 575, .8, -.25); piece(spline([[-100, -34], [-42, -46], [0, -30], [42, -46], [100, -34], [102, 14], [50, 38], [0, 12], [-50, 38], [-102, 14]]), '#ff5a4d', { hole: ell(-44, 0, 24, 18) }); flat(ell(46, 0, 24, 18), '#33205e'); }, { border: 5, z: 20 });
    // Nia with the tray
    figure(() => { at(540, 1360, 1.42); nia({ l: [.9, -.45], r: [.9, -.45], hands: { l: 'none', r: 'none' }, tilt: -.03, front: [], hold: null }, { wide: true, lid: 0, look: [.45, -.6], brow: [12, 6], mouth: 'o' }); });
    figure(() => { at(540, 1275, 1.35); for (const x of [-96, -34, 30, 94]) { push(); translate(x, -36); vol([[-25, -44], [25, -44], [19, 26], [-19, 26]], { ...COL.white, s: [-8, -2] }); vol(rr(-29, -54, 58, 14, 6), { base: '#8a5232', dark: '#4f2a26', z: 4 }); flat([[-23, -22], [23, -22], [21, 4], [-21, 4]], '#23b7b0'); pop(); } vol(rr(-160, -12, 320, 26, 12), { ...c2('#c9d2ea', '#7a83b8'), s: [-10, -6] });
      for (const s of [-1, 1]) { push(); translate(s * 126, 8); vol(rr(-26, -18, 52, 44, 18), { base: '#b9693f', dark: '#74323a', s: [-8, -5] }); for (let i = 0; i < 3; i++) line([[-12 + i * 12, 6], [-12 + i * 12, 20]], 3, '#74323a'); pop(); } }, { border: 6, z: 16 });
    // the big table and the red phone
    layer(() => { piece(ell(540, 1690, 700, 260, 80), '#7c3a3e', { z: 30 }); piece(ell(540, 1672, 690, 246, 80), '#c4703f', { z: 6 }); piece(ell(540, 1672, 610, 200, 80), '#d98a4c', { z: 3 }); vol(star(540, 1690, 150, 5, .5), { ...COL.brass, s: [-10, -8], z: 4 });
      for (const [x, y, r] of [[170, 1610, -.3], [900, 1600, .25], [255, 1790, .2]]) { push(); translate(x, y); rotate(r); piece(rr(-62, -34, 124, 68, 4), '#fff6e2', { z: 6 }); for (let i = 0; i < 3; i++) line([[-44, -14 + i * 14], [40 - i * 14, -14 + i * 14]], 4, '#b9a9bd'); pop(); } });
    figure(() => { at(560, 1660, 1.55, .03); phone(30, -.12); }, { border: 6, z: 20 });
    layer(() => { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const R = 210 + i * 34, a = s > 0 ? -.55 : Math.PI - .15; const p = arc(560, 1590, R, R * .8, a, a + .7, 14); piece([...p, ...arc(560, 1590, R - 13, (R - 13) * .8, a, a + .7, 14).reverse()], '#ffcf45', { z: 6, edge: 1 }); } banner('WHAT IF EVERY HERO', 'VANISHED?', 170); });
    glow();
  },
  2() { // day forty: the lizard that hates trumpets
    layer(() => { sheets(620, 560, 1.2, [['#ffa25e', 300, 1], ['#f4766a', 400, 2], ['#cf4f86', 520, 3.4], ['#8a3a90', 660, 5], ['#56308a', 820, 6]], '#ffd98a'); piece(ell(620, 560, 240, 240, 80), '#fff0c0', { z: 22 }); for (const [x, y, s] of [[170, 420, 1.1], [980, 330, .9]]) { thread(x, y - 40); piece(cloud(x, y, s), '#ffd9c0', { z: 18 }); } }, { blur: 1 });
    layer(() => [[-30, 150, 900, '#8a3a7e'], [110, 120, 980, '#9c4682'], [880, 130, 930, '#8a3a7e'], [985, 140, 860, '#9c4682']].forEach(([x, w, t, c], i) => tower(x, w, t, 1500, c, '#ffd070', i * 17, 14)), { blur: .5 });
    const wave = (y, col, ph, a = 22) => { const p = [[1140, 2000], [-60, 2000]]; for (let i = 0; i <= 80; i++) { const x = -60 + i * 15; p.push([x, y - Math.abs(Math.sin(x / 74 + ph)) * a * 1.6]); } piece(p, col, { z: 18 }); };
    const G = c2('#ff7fa0', '#c23a78'), Y = '#ffd45e';
    layer(() => wave(1330, '#3a55a8', .4));
    figure(() => { at(540, 1000, 1.12); // tail, body, hands over its ears
      vol(spline([[-330, 480], [-440, 260], [-470, 80], [-410, 0], [-388, 60], [-360, 230], [-220, 420]]), G);
      for (let i = 0; i < 7; i++) { const a = Math.PI * (1.12 + i * .127); vol([[Math.cos(a - .1) * 250, -80 + Math.sin(a - .1) * 270], [Math.cos(a) * 372, -80 + Math.sin(a) * 392], [Math.cos(a + .1) * 250, -80 + Math.sin(a + .1) * 270]], { ...c2('#ffb63d', '#d9612f'), s: [-10, -6] }); }
      vol(spline([[-280, 520], [-300, 330], [-220, 170], [0, 130], [220, 170], [300, 330], [280, 520]]), { ...G, s: [-40, -10] });
      vol(spline([[-150, 520], [-160, 350], [-90, 250], [0, 230], [90, 250], [160, 350], [150, 520]]), { ...c2('#ffe2b8', '#e9a08a'), s: [-20, -6], z: 5 }); for (let i = 0; i < 4; i++) line(quad([-120, 330 + i * 46], [0, 350 + i * 46], [120, 330 + i * 46]), 6, '#e9a08a');
      vol(spline([[-270, -90], [-230, -240], [-90, -300], [90, -300], [230, -240], [270, -90], [330, 40], [270, 160], [90, 215], [-90, 215], [-270, 160], [-330, 40]]), { ...G, s: [-36, -18], more: () => { for (const [x, y, r] of [[-120, -230, 26], [-60, -262, 16], [150, -222, 30], [92, -256, 14], [-250, 40, 20], [262, 60, 22]]) flat(ell(x, y, r, r * .85), Y); } });
      for (const s of [-1, 1]) { vol(ell(s * 118, -120, 92, 96), { ...G, z: 8 }); piece(ell(s * 118, -116, 72, 74), '#fffaf0', { z: 5 }); piece(ell(s * 118 + 6, -78, 24, 28), '#2a1a3a', { z: 2 }); flat(ell(s * 118 - 2, -90, 8, 8), '#fff'); piece([...arc(s * 118, -116, 78, 80, Math.PI, TAU, 24).map(q => [q[0], Math.min(q[1], -140 - s * 0)])], '#e85a8c', { z: 6 }); vol(noodle([s * 60, -232], [s * 190, -190], s * -12, 24, 18), { ...c2('#c23a78', '#8a1f5e'), z: 5 }); flat(ell(s * 34, 24, 10, 7), '#8a1f5e'); }
      const M = []; for (let i = 0; i <= 24; i++) { const x = -210 + i * 17.5; M.push([x, 110 + (i & 1 ? 14 : -10) - Math.cos((i / 24 - .5) * 3) * 26]); } line(M, 9, '#8a1f5e'); for (const x of [-150, 130]) vol([[x - 16, 92], [x + 16, 92], [x, 132]], { ...COL.white, z: 4 });
      flat(ell(-262, -10, 0.1, 0.1), Y); vol(spline([[196, -20], [214, -58], [234, -20], [215, 4]]), { base: '#9fe4ff', dark: '#4a9fd8', z: 5 });
      for (const s of [-1, 1]) { vol(noodle([s * 250, 330], [s * 430, 190], s * 20, 110, 92), { ...G }); vol(noodle([s * 430, 190], [s * 318, -10], s * 16, 92, 76), { ...G }); pin(s * 262, 320, 16); pin(s * 428, 190, 16); for (let i = 0; i < 3; i++) vol(noodle([s * 318, -20], [s * (262 + i * 26), -112 + i * 4], 0, 38, 30), { ...G, s: [-8, -5], z: 6 }); vol(ell(s * 318, -14, 52, 48), { ...G, z: 6 }); } }, { border: 12, z: 30 });
    layer(() => { wave(1440, '#2f6fc0', 1.2); at(215, 1452, .9, -.12); vol([[-80, 0], [80, 0], [52, 46], [-56, 46]], COL.red); vol(rect(-5, -110, 10, 112), c2('#fff0d2', '#d99a7d')); vol([[10, -104], [74, -14], [10, -14]], COL.white); at(0, 0); wave(1530, '#2a93c8', 2.1); wave(1630, '#46bcd0', .2); });
    layer(() => { piece([[330, 1960], [370, 1700], [760, 1700], [800, 1960]], '#a8643e', { z: 26 }); for (let i = 0; i < 5; i++) line([[366 - i * 8, 1740 + i * 50], [764 + i * 8, 1740 + i * 50]], 6, '#6e3434'); for (const x of [352, 778]) { vol(rect(x - 20, 1650, 40, 300), c2('#8a4c34', '#54282c')); vol(ell(x, 1652, 24, 10), COL.cream); } });
    figure(() => { at(565, 1545, .98); nia({ l: [.75, -.9], r: [2.33, 3.65], tilt: .02, front: ['l', 'r'], hands: { l: 'fist', r: 'fist' }, legs: [[.18, .02], [.18, .02]] }, { lid: .82, look: [0, 0], brow: [-4, 8], mouth: 'puff' });
      push(); translate(0, -243); rotate(-.62); vol(rr(10, -9, 220, 18, 8), COL.brass); vol(rr(70, -8, 104, 44, 20), { ...COL.brass, z: 5 }); flat(rr(84, 4, 76, 20, 10), '#74323a'); for (let i = 0; i < 3; i++) vol(rr(92 + i * 24, -30, 13, 30, 5), { ...COL.white, z: 4 }); vol([[214, -10], [268, -30], [306, -78], [318, -78], [318, 78], [306, 78], [268, 30], [214, 10]], { ...COL.brass, s: [-10, -8] }); vol(ell(316, 0, 20, 80), { base: '#c4601f', dark: '#7c3a1a', z: 4 }); for (let i = 0; i < 3; i++) vol(noodle([94 + i * 22, 34], [96 + i * 22, -26], 0, 19, 17), { base: '#b9693f', dark: '#74323a', s: [-4, -3], z: 4 }); pop(); }, { border: 7 });
    layer(() => { for (const [x, y, s, r, c] of [[905, 1190, 1, .2, '#ffcf45'], [985, 1330, .8, -.2, '#fff6e2'], [845, 1060, .7, .1, '#23b7b0']]) { at(x, y, s, r); piece([[-6, 20], [-6, -96], [58, -112], [58, 4], [46, 4], [46, -80], [6, -70], [6, 20]], c, { z: 10 }); piece(ell(-20, 22, 28, 20), c, { z: 10 }); piece(ell(34, 6, 28, 20), c, { z: 10 }); } });
    layer(() => { push(); translate(540, 150); rotate(.015); piece(rr(-250, -74, 500, 148, 8), '#fff6e2', { z: 20 }); piece(rr(-238, -62, 476, 124, 6), '#33205e', { z: 2 }); word('DAY FORTY', 0, 4, 104, '#ffcf45', 9); pop(); });
    glow(.8);
  },
  3() { // the turn: everyone she looked for, stuck inside one second
    layer(() => { sheets(540, 760, 1, [['#1f4f8a', 560, 1], ['#233a78', 660, 2], ['#241f5c', 790, 3], ['#1a1444', 930, 4]], '#2a78a8'); }, { blur: 1 });
    const gear = (x, y, r, n, c, z = 14) => { const p = []; for (let i = 0; i < n * 4; i++) { const a = i / (n * 4) * TAU, q = (i & 2) ? r : r * .86; p.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); } piece(p, c, { z, hole: ell(x, y, r * .5, r * .5, 40) }); };
    layer(() => { gear(60, 330, 210, 14, '#3a3a86'); gear(1030, 1180, 240, 16, '#33307a'); gear(1000, 260, 130, 10, '#4a4a9c'); gear(70, 1240, 150, 11, '#4a4a9c'); });
    layer(() => { piece(ell(540, 760, 486, 486, 100), '#d99a3a', { z: 34 }); piece(ell(540, 760, 468, 468, 100), '#ffcf6a', { z: 4 }); piece(ell(540, 760, 432, 432, 100), '#a8e2f4', { z: 3 }); piece(ell(540, 760, 432, 432, 100), '#d9f4fa', { hole: ell(540, 760, 390, 390, 90), z: 12 });
      for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, b = i % 3 ? 7 : 12; push(); translate(540 + Math.cos(a) * 411, 760 + Math.sin(a) * 411); rotate(a); vol(rr(-17, -b, 34, b * 2, 5), { base: '#33205e', dark: '#1a1040', z: 3 }); pop(); } });
    // the heroes, mid-argument, frosted
    const ice = 'saturate(.62) hue-rotate(-6deg) brightness(1.08)', clipTo = fn => { k.out.save(); k.out.beginPath(); k.out.arc(540 * k.K, 760 * k.K, 390 * k.K, 0, TAU); k.out.clip(); fn(); k.out.restore(); };
    clipTo(() => { figure(() => { at(585, 900, .82); tuesday({ l: [.6, 2.5], r: [.5, 2.6], hands: { l: 'open', r: 'open' } }, { look: [-.3, .2], lid: .2, brow: [14, 4], mouth: 'yell' }); }, { filter: ice });
      figure(() => { at(845, 1010, .84); volume({ l: [.4, 2.75], r: [.3, .5], hands: { l: 'fist' }, front: ['r', 'l'] }, { look: [-.7, -.2], lid: .45, brow: [-6, 8], mouth: 'flat' }); }, { filter: ice });
      figure(() => { at(245, 985, .84); already({ l: [.7, 1.9], r: [1.0, 1.75], hands: { r: 'open', l: 'fist' } }, { look: [.7, -.3], lid: .1, brow: [-4, 10], mouth: 'yell' }); }, { filter: ice });
      figure(() => { at(530, 1130, .86); steve({ l: [.5, .2], r: [.3, 2.6], hands: { r: 'open', l: 'open' }, tilt: .05 }, { look: [.2, -.6], lid: .35, brow: [4, 4], mouth: 'sad' }); }, { filter: ice });
      const o = k.out; o.fillStyle = 'rgba(120,205,240,.22)'; o.fillRect(0, 0, o.canvas.width, o.canvas.height); });
    layer(() => { for (const [a, b] of [[250, 60], [345, 26]]) { const p = [[a, 400], [a + b, 400], [a + b - 340, 1120], [a - 340, 1120]]; k.g.save(); k.g.beginPath(); k.g.setTransform(1, 0, 0, 1, 0, 0); k.g.arc(540 * k.K, 760 * k.K, 390 * k.K, 0, TAU); k.g.clip(); flat(p.map(q => [q[0] + 190, q[1]]), 'rgba(255,255,255,.20)'); k.g.restore(); }
      push(); translate(540, 760); rotate(-.5); vol([[-9, 40], [-5, -372], [5, -372], [9, 40]], { base: '#f0483f', dark: '#9c1f3f', z: 12 }); pop(); pin(540, 760, 24); });
    // floor, lever, Nia with the phone
    layer(() => { piece(rect(-40, 1590, 1160, 400), '#2b2468', { z: 26 }); piece(rect(-40, 1590, 1160, 26), '#6f74cc', { z: 8 }); for (let i = 0; i < 7; i++) line([[i * 200 - 60, 1640], [i * 230 - 180, 1930]], 5, '#1a1444'); });
    figure(() => { at(815, 1640, 1.15); vol(noodle([0, -10], [-42, -238], 0, 30, 24), { ...c2('#c9d2ea', '#7a83b8') }); vol(ell(-44, -262, 42, 42), { ...COL.red, s: [-12, -10] }); vol(rr(-104, -40, 208, 96, 14), { ...COL.brass, s: [-14, -8] }); piece(rr(-70, -26, 140, 24, 10), '#33205e', { z: 2 }); for (const x of [-86, 86]) pin(x, 34, 9); }, { border: 7 });
    figure(() => { at(465, 1610, 1.12); nia({ r: [1.75, 1.62], l: [.75, 2.72], hands: { r: 'open', l: 'fist' }, tilt: .07, front: ['r', 'l'], hold: { with: 'l', draw: () => { push(); translate(6, -4); rotate(-1.32); vol(spline([[-82, 16], [-82, -20], [-44, -32], [0, -35], [44, -32], [82, -20], [82, 16], [48, 18], [40, -6], [0, -10], [-40, -6], [-48, 18]]), { ...COL.red, s: [-8, -6] }); pop(); } } }, { look: [.55, -.55], lid: .28, brow: [14, -3], mouth: 'smile' });
      vol(spline([[84, -282], [96, -308], [107, -282], [95, -268]]), { base: '#9fe4ff', dark: '#4a9fd8', z: 4 }); });
    layer(() => { for (let i = 0; i < 22; i++) { const a = hash(i) * TAU, r = 500 + hash(i + 9) * 300, x = 540 + Math.cos(a) * r * .9, y = 760 + Math.sin(a) * r; piece(star(x, y, 6 + hash(i + 4) * 9, 4, .35), '#d9f4fa', { z: 6, edge: .5 }); } });
    glow(.9);
  }
};
window.READY = document.fonts.load('78px "Bangers"').then(() => { scenes[S](); return true; });
