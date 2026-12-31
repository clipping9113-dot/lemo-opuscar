// The Papercut Capes cast: our own characters. Origin = middle of the hips; y goes up as negative.
import { spline, ell, rr, rect, noodle, quad, arc, push, pop, translate, rotate, scale, piece, vol, flat, line, pin, word, INK, star } from './kit.js';
const c2 = (base, dark) => ({ base, dark });
export const COL = { cream: c2('#fff0d2', '#d99a7d'), red: c2('#f0483f', '#9c1f3f'), brass: c2('#ffbe45', '#d07a26'), white: c2('#fffaf0', '#d6c3c8') };
const pol = (p, a, l, s) => [p[0] + Math.sin(a) * l * s, p[1] + Math.cos(a) * l];   // a: 0 = straight down, + = outward
function hand(p, a, skin, type, s) {
  if (type === 'none') return;
  push(); translate(p[0], p[1]); scale(s, 1); rotate(-a);
  if (type === 'open') { for (const [x, r] of [[-17, .28], [-3, .05], [12, -.2]]) vol(noodle([x, 14], [x - Math.sin(r) * 38, 48], 0, 17, 15), { ...skin, s: [-4, -3], z: 4 }); vol(noodle([-14, 6], [-38, 22], 4, 17, 14), { ...skin, s: [-4, -3], z: 4 }); }
  vol(rr(-26, -16, 52, 48, 19), { ...skin, s: [-8, -5], z: 7 });
  if (type === 'fist') { for (let i = 0; i < 3; i++) line([[-10 + i * 12, 12], [-10 + i * 12, 27]], 3, skin.dark); vol(noodle([-22, 2], [4, 6], -4, 17, 15), { ...skin, s: [-4, -3], z: 4 }); }
  pop();
}
export function person(o) {
  const { skin, top, leg = top, shoe = COL.cream, sw = 88, hw = 62, th = 215, up = 104, fo = 98, aw = 52, ll = 95, lw = 58, hs = 1, pose: p = {}, face = {} } = o;
  const sh = -th + 30, arm = side => { const s = side === 'l' ? -1 : 1, [a, b] = p[side] || [.25, .15], S = [s * (sw - 14), sh], E = pol(S, a, up, s), D = pol(E, b, fo, s); return { s, a, b, S, E, D }; };
  const drawArm = side => { const { s, b, S, E, D } = arm(side), sl = o.sleeve || top;
    vol(noodle(S, E, 0, aw + 8, aw), { ...sl, s: [-10, -8] }); if (o.bare) vol(noodle(E, D, 0, aw * .8, aw * .62), { ...skin, s: [-8, -6] }); else { vol(noodle(E, D, 0, aw, aw * .82), { ...sl, s: [-10, -8] }); }
    pin(...S, 8); pin(...E, 8); push(); hand(D, b + (p[side + 'w'] || 0), o.glove || skin, (p.hands || {})[side] || 'fist', s); pop(); };
  const front = p.front || ['l', 'r'];
  o.back && o.back();
  for (const s of 'lr') if (!front.includes(s)) drawArm(s);
  if (o.legs !== false) for (const s of [-1, 1]) { const q = (p.legs || [[.05, 0], [.05, 0]])[s < 0 ? 0 : 1], A = [s * hw * .5, -14], B = pol(A, q[0], ll, s), C = pol(B, q[1], ll, s);
    vol(noodle(B, C, 0, lw * .9, lw * .68), { ...(o.shin || leg), s: [-9, -4] }); o.sock && o.sock(s, C); vol(noodle(A, B, 0, lw + 6, lw), { ...leg, s: [-10, -5] }); pin(...B, 8);
    vol([[C[0] - 24, C[1] - 16], [C[0] + 24, C[1] - 16], [C[0] + 26, C[1] + 6], ...arc(C[0] + s * 10, C[1] + 26, 42, 24, 0, -Math.PI, 14).map(q => [q[0], q[1] - 0]).reverse().reverse(), [C[0] - 26, C[1] + 6]].slice(0, 3).concat([[C[0] + (s > 0 ? 54 : 32), C[1] + 24], [C[0] + (s > 0 ? 54 : 32), C[1] + 38], [C[0] - (s < 0 ? 54 : 32), C[1] + 38], [C[0] - (s < 0 ? 54 : 32), C[1] + 24], [C[0] - 26, C[1] + 6]]), { ...shoe, s: [-8, -6] }); }
  vol(noodle([0, -th + 14], [0, -th - 34], 0, 50, 46), { base: skin.dark, dark: '#4a2238', s: [-12, 0] });
  vol(spline([[-hw, 0], [-hw - 4, -60], [-sw + 8, -th * .6], [-sw, -th + 34], [-sw * .7, -th + 4], [0, -th - 4], [sw * .7, -th + 4], [sw, -th + 34], [sw - 8, -th * .6], [hw + 4, -60], [hw, 0], [0, 8]]), { ...top, s: [-24, -8], more: o.body });
  o.chest && o.chest();
  push(); translate(0, -th - 108 * hs); rotate(p.tilt || 0); scale(hs); head(o, face); pop();
  for (const s of front) { if (p.hold && p.hold.with === s) { const q = arm(s); push(); translate(...q.D); p.hold.draw(q); pop(); } drawArm(s); }
  p.over && p.over(arm);
}
function head(o, f) {
  const { skin } = o, [lx, ly] = f.look || [0, 0];
  o.hairB && o.hairB();
  for (const s of [-1, 1]) vol(ell(s * 96, 6, 20, 27), { ...skin, s: [-6, -4] });
  vol(spline(o.skull || [[-88, -78], [0, -108], [88, -78], [96, 0], [96, 46], [70, 92], [0, 112], [-70, 92], [-96, 46], [-96, 0]]), { ...skin, s: [-20, -10], more: o.jaw });
  if (f.blush !== false) for (const s of [-1, 1]) flat(ell(s * 62, 46, 18, 11), 'rgba(240,80,80,.28)');
  o.mask && o.mask();
  const lid = f.lid ?? .15, er = f.wide ? 33 : 28;
  for (const s of [-1, 1]) { const ex = s * 42; piece(ell(ex, 0, er * .92, er), '#fffaf0', { z: 4 }); piece(ell(ex + lx * 13, ly * 13, f.wide ? 10 : 13, f.wide ? 11 : 15), INK, { z: 2, edge: .5 }); flat(ell(ex + lx * 13 - 4, ly * 13 - 5, 4, 4), '#fff');
    if (lid > 0) piece([...arc(ex, 0, er + 2, er + 4, Math.PI + (1 - lid) * .0, 2 * Math.PI, 18).map(q => [q[0], Math.min(q[1], -er + lid * er * 2)])], o.lidCol || skin.base, { z: 5, edge: 1 });
    const [bi, bo] = f.brow || [0, 0]; if (!(o.noBrow === s)) vol(noodle([ex - s * 20, -44 - bi], [ex + s * 24, -44 - bo], s * -5, 12, 9), { base: o.brow || INK, dark: o.brow || INK, z: 3, edge: .8 }); }
  o.glasses && o.glasses();
  vol(ell(4, 27, 14, 17), { base: skin.light || skin.base, dark: skin.dark, s: [-5, -4], z: 5 });
  const m = f.mouth || 'smile', y = 66;
  if (m === 'smile') line(quad([-26, y - 4], [0, y + 20], [28, y - 8], 12), 6); if (m === 'flat') line([[-22, y], [22, y - 3]], 6); if (m === 'sad') line(quad([-20, y + 8], [0, y - 9], [22, y + 6], 12), 6);
  if (m === 'o') { piece(ell(2, y + 6, 15, 18), '#4a1230', { z: 1.5 }); flat(ell(2, y + 16, 9, 6), '#e8606a'); }
  if (m === 'yell') { piece(spline([[-36, y - 14], [0, y - 20], [38, y - 16], [30, y + 18], [0, y + 28], [-28, y + 18]]), '#4a1230', { z: 1.5 }); flat(rr(-26, y - 15, 54, 10, 4), '#fffaf0'); flat(ell(2, y + 18, 18, 8), '#e8606a'); }
  if (m === 'puff') { for (const s of [-1, 1]) vol(ell(s * 62, 58, 30, 26), { base: skin.light, dark: skin.dark, s: [-6, -4], z: 5 }); }
  o.hairF && o.hairF();
}

// ---- Nia, the intern: no powers, always answers the phone ----
const NS = { base: '#b9693f', dark: '#74323a', light: '#cf8050' };
export const nia = (pose = {}, face = {}) => person({
  skin: NS, top: c2('#ffc93f', '#e08a2c'), leg: c2('#3f5bb5', '#2a3580'), shin: c2('#3f5bb5', '#2a3580'), shoe: c2('#f4f0ea', '#b9a9bd'), bare: true, sw: 78, hw: 58, th: 195, hs: 1.22, up: 92, fo: 90, ll: 72, aw: 48, brow: '#3b1a34', pose, face,
  sock: (s, C) => vol(rr(C[0] - 21, C[1] - 46, 42, 40, 6), s < 0 ? c2('#ff5a8a', '#a82a63') : c2('#4fd08a', '#1f8a62')),
  hairB: () => { for (const s of [-1, 1]) { vol(star(s * 92, -92, 66, 11, .84), { base: '#4a2146', dark: '#2c1233', s: [-10, -9] }); vol(rr(s * 74 - 15, -84, 30, 24, 8), c2('#ff5a8a', '#a82a63')); } },
  hairF: () => { vol(spline([[-98, -8], [-104, -70], [-58, -122], [0, -130], [58, -122], [104, -70], [98, -8], [80, -52], [40, -76], [4, -62], [-34, -80], [-76, -54]]), { base: '#4a2146', dark: '#2c1233', s: [-12, -10] });
    piece([...arc(0, -10, 122, 134, Math.PI * 1.02, Math.PI * 1.98, 30), ...arc(0, -10, 104, 114, Math.PI * 1.02, Math.PI * 1.98, 30).reverse()], '#23b7b0', { z: 7 });
    for (const s of [-1, 1]) { vol(rr(s * 108 - 24, -40, 48, 82, 20), { ...c2('#23b7b0', '#0d6d7c'), s: [-8, -6] }); vol(ell(s * 110, 0, 13, 20), { ...COL.brass, z: 4 }); }
    line(quad([-108, 36], [-96, 92], [-44, 88], 12), 7, '#0d6d7c'); vol(ell(-40, 88, 13, 10), { base: '#33205e', dark: '#1a1040', z: 5 }); },
  body: () => { flat(spline([[-50, -198], [0, -150], [50, -198], [30, -215], [-30, -215]]), '#fff4dc'); },
  chest: () => { line([[-34, -186], [6, -92]], 6, '#e0405a'); line([[34, -186], [6, -92]], 6, '#e0405a'); push(); translate(6, -66); rotate(.06); vol(rr(-32, -32, 64, 66, 7), { ...COL.white, z: 7 }); flat(rect(-32, -32, 64, 17), '#e0405a'); word('INTERN', 0, 8, 21, '#33205e', 3, .5); pop(); },
});
// ---- Big Tuesday: strongest person alive, afraid of breaking things ----
export const tuesday = (pose = {}, face = {}) => { const S = { base: '#c97b4a', dark: '#7d3a3c', light: '#d98a54' }, U = c2('#25c2ac', '#0c6078'), C = c2('#ff5a4d', '#9c1f56');
  return person({ skin: S, top: U, glove: COL.cream, shoe: COL.cream, sw: 150, hw: 84, th: 285, up: 125, fo: 115, aw: 78, ll: 105, lw: 78, hs: 1.02, pose, face, lidCol: '#d8404a',
    back: () => vol(spline([[-130, -262], [0, -290], [130, -262], [200, -90], [230, 90], [170, 120], [90, 84], [0, 126], [-90, 84], [-170, 120], [-230, 90], [-200, -90]]), { ...C, s: [-24, -14] }),
    mask: () => piece(spline([[-100, -34], [-42, -46], [0, -30], [42, -46], [100, -34], [102, 14], [50, 38], [0, 12], [-50, 38], [-102, 14]]), '#ff5a4d', { z: 5 }),
    hairF: () => { vol(spline([[-100, -26], [-112, -90], [-84, -138], [-24, -162], [42, -170], [106, -146], [124, -96], [102, -30], [88, -72], [50, -92], [8, -76], [-34, -92], [-76, -76]]), { base: '#4a3478', dark: '#2f2056', s: [-14, -12] }); line(quad([-66, -106], [-8, -148], [62, -132], 12), 5, '#7a5fb8'); },
    chest: () => { vol(rect(-90, -48, 180, 34), COL.cream); vol(rr(-24, -54, 48, 46, 6), COL.brass); vol(spline([[-130, -258], [-70, -300], [0, -272], [70, -300], [130, -258], [70, -244], [0, -234], [-70, -244]]), C); push(); translate(34, -168); rotate(.04); vol(rr(-46, -42, 92, 86, 9), COL.cream); flat(rect(-46, -42, 92, 26), '#ff5a4d'); word('TUE', 0, 16, 44, INK, 3, 1); pop(); } }); };
// ---- Already: fastest person alive, bored of waiting ----
export const already = (pose = {}, face = {}) => { const S = { base: '#f0b98a', dark: '#b8685a', light: '#f7c79c' };
  return person({ skin: S, top: c2('#ff8f3a', '#c4481f'), leg: c2('#2f3d78', '#1b2350'), shoe: c2('#c7f04a', '#6fa02a'), sw: 80, hw: 52, th: 235, aw: 46, lw: 48, ll: 112, pose, face, brow: '#8a3a1e',
    hairF: () => { vol(spline([[-100, -20], [-102, -84], [-40, -124], [40, -124], [102, -84], [100, -20], [84, -50], [0, -62], [-84, -50]]), c2('#c7f04a', '#6fa02a')); vol(rr(-104, -66, 208, 26, 12), c2('#2f3d78', '#1b2350')); for (const s of [-1, 1]) vol(ell(s * 40, -76, 33, 24), { ...c2('#7fe3ff', '#3a86c4'), s: [-9, -7] }); vol(spline([[100, -60], [168, -84], [178, -62], [104, -36]]), c2('#c7f04a', '#6fa02a')); },
    body: () => flat([[-90, -120], [90, -186], [90, -160], [-90, -94]], '#fff0d2'), chest: () => { vol([[-88, -210], [-66, -226], [66, -44], [46, -30]], c2('#7a4ea6', '#472873')); vol(rr(28, -62, 78, 66, 9), c2('#7a4ea6', '#472873')); } }); };
// ---- Unkillable Steve: cannot die, hates the fuss ----
export const steve = (pose = {}, face = {}) => { const S = { base: '#f2c3a0', dark: '#bb7468', light: '#f8d2b4' };
  return person({ skin: S, top: c2('#8c4a8e', '#542a63'), leg: c2('#8d8478', '#564c50'), shoe: c2('#8a5232', '#4f2a26'), sw: 90, hw: 72, th: 215, pose, face, brow: '#8d8d9a', noBrow: 1,
    hairB: () => { for (const s of [-1, 1]) vol(star(s * 88, -8, 40, 8, .8), c2('#d8d6de', '#8d8d9a')); }, glasses: () => { for (const s of [-1, 1]) { const p = [...arc(s * 42, 2, 40, 39, 0, 6.283, 26), ...arc(s * 42, 2, 31, 30, 6.283, 0, 26)]; piece(p, '#c8973a', { z: 5, edge: 1 }); } line([[-4, 0], [4, 0]], 6, '#c8973a'); },
    hairF: () => { push(); translate(38, -84); rotate(.5); vol(rr(-26, -9, 52, 18, 8), { ...c2('#ffd9a6', '#d99a6a'), z: 4 }); flat(rect(-8, -7, 16, 14), '#fff0d2'); pop(); line(quad([-12, -104], [-20, -136], [0, -142], 8), 5, '#8d8d9a'); },
    body: () => { flat([[-34, -230], [34, -230], [0, -96]], '#fff4dc'); flat([[-8, -196], [8, -196], [12, -120], [0, -104], [-12, -120]], '#d8405a'); line([[0, -98], [0, 0]], 4, '#542a63'); }, chest: () => { for (const y of [-74, -36]) pin(14, y, 7); } }); };
// ---- Madame Volume: hears everything on Earth, wants quiet ----
export const volume = (pose = {}, face = {}) => { const S = { base: '#8a5138', dark: '#532a34', light: '#a0654a' };
  return person({ skin: S, top: c2('#3f8f5e', '#1f5548'), sw: 76, hw: 60, th: 230, aw: 46, legs: false, pose, face, brow: '#e6e2ee',
    back: () => { vol([[-62, -60], [62, -60], [122, 196], [-122, 196]], { ...c2('#3f8f5e', '#1f5548'), s: [-22, -6] }); },
    hairB: () => vol(ell(0, -138, 56, 50), c2('#e6e2ee', '#9a92b4')), hairF: () => { vol(spline([[-98, -6], [-104, -74], [-50, -124], [0, -130], [50, -124], [104, -74], [98, -6], [70, -62], [0, -84], [-70, -62]]), { ...c2('#e6e2ee', '#9a92b4'), s: [-10, -9] });
      piece([...arc(0, -4, 128, 142, Math.PI * 1.02, Math.PI * 1.98, 30), ...arc(0, -4, 104, 116, Math.PI * 1.02, Math.PI * 1.98, 30).reverse()], '#d63a7a', { z: 7 }); for (const s of [-1, 1]) vol(star(s * 122, 8, 56, 12, .88), c2('#ff6fa4', '#a82a63')); },
    chest: () => { for (let i = -3; i <= 3; i++) vol(ell(i * 17, -196 + (9 - i * i) * 3, 10, 10), { ...COL.brass, z: 4 }); } }); };
