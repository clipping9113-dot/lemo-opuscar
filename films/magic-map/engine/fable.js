// Fable the Otter: one rig, talks to camera. Mouth follows the recorded voice; eyes, brows, head and arms act.
import { g, C, P, L, O, B, at, figure, sin, cos, cl, lerp, pats, hash, sm } from './kit.js';
let T = 0, V = { open: 0, shape: 'a' }; export const tick = (t, v) => { T = t; V = v; };
const blinkAt = t => { let b = 0; for (let i = Math.floor(t / 2.7) - 1; i <= Math.floor(t / 2.7) + 1; i++) { const c = i * 2.7 + hash(i * 5.3) * 1.6, d = Math.abs(t - c); b = Math.max(b, 1 - d / .085); if (hash(i * 9.7) > .7) b = Math.max(b, 1 - Math.abs(t - c - .24) / .085); } return cl(b * 1.4); };
export const MOODS = { calm: { b: 0, tilt: 0, smile: .5, eye: 1 }, happy: { b: -8, tilt: 0, smile: 1, eye: 1.04 }, worry: { b: -10, tilt: .42, smile: -.5, eye: 1.08 }, shock: { b: -22, tilt: .1, smile: -.3, eye: 1.32 }, sly: { b: 5, tilt: -.3, smile: .8, eye: .82 }, sad: { b: 0, tilt: .5, smile: -.8, eye: .92 }, firm: { b: 9, tilt: -.36, smile: -.15, eye: .92 }, sleep: { b: 4, tilt: .1, smile: .5, eye: 1 } };
const mm = (a, b, k) => Object.fromEntries(Object.keys(a).map(q => [q, lerp(a[q], b[q], k)]));
export function head({ turn = 0, nod = 0, mood = 'calm', from, k = 1, look = [0, 0], talk = true, shut = false } = {}) {
  let m = MOODS[mood]; if (from) m = mm(MOODS[from], m, k); const tx = turn * 34, ty = nod * 16, sh = mood === 'sleep' || shut ? 1 : blinkAt(T), op = talk ? V.open : 0;
  for (const s of [-1, 1]) { const ex = s * 122 - turn * 20, ey = -92 + s * turn * 5; O(ex, ey, 42, 42, C.dark); O(ex + turn * 6, ey + 2, 20, 20, C.red, { in: 1 }); }
  P('M0 -152C98 -152 158 -92 160 -6C162 78 104 138 0 138C-104 138 -162 78 -160 -6C-158 -92 -98 -152 0 -152Z', C.dark);
  at(tx, ty, 1, 0, () => {
    P('M0 4C46 -18 116 -8 128 40C134 92 78 136 0 136C-78 136 -134 92 -128 40C-116 -8 -46 -18 0 4Z', pats.belly, { in: 1 });
    // mouth: closed smile, or open and shaped by the sound being said
    const my = 78, sm2 = m.smile; if (op < .09) { L(`M-40 ${my - sm2 * 9}Q-20 ${my + sm2 * 15} 0 ${my - 3}Q20 ${my + sm2 * 15} 40 ${my - sm2 * 9}`, 7, C.dark, { in: 1 }); }
    else { const w = V.shape === 'o' ? 19 : V.shape === 'e' ? 45 : V.shape === 'm' ? 26 : 36, h = (V.shape === 'o' ? 34 : V.shape === 'e' ? 24 : 40) * op + 5, c = sm2 * 9; P(`M${-w} ${my - c}Q0 ${my - 9 + c * .4} ${w} ${my - c}Q${w * .85} ${my + h} 0 ${my + h}Q${-w * .85} ${my + h} ${-w} ${my - c}Z`, C.dark, { in: 1 }); if (h > 17) P(`M${-w * .55} ${my + h * .72}Q0 ${my + h * .34} ${w * .55} ${my + h * .72}Q0 ${my + h * 1.05} ${-w * .55} ${my + h * .72}Z`, C.red, { in: 1 }); if (h > 13 && V.shape !== 'o') B(-9, my - 5, 18, 9, '#fffaf0', 3, { in: 1 }); }
    L(`M0 44V${my - 6}`, 6, C.dark, { in: 1 });
    P('M0 -18C34 -18 48 -4 42 16C36 36 14 46 0 46C-14 46 -36 36 -42 16C-48 -4 -34 -18 0 -18Z', C.dark, { in: 1 }); O(-13 + turn * 5, -3, 11, 6, '#7c5367', { rot: -.35, in: 1 });
    for (const s of [-1, 1]) { L(`M${s * 84} 46L${s * 142} ${38 + sin(T * 2) * 2}M${s * 82} 62L${s * 138} 70`, 4.5, C.dark, { in: 1 });
      const ex = s * 66, ey = -46, r = 31 * m.eye, near = 1 - s * turn * .1; if (sh > .85) L(`M${ex - 25} ${ey + 5}Q${ex} ${ey + 20} ${ex + 25} ${ey + 5}`, 8, C.cream, { in: 1 }); else { O(ex, ey, r * near, r * (1 - sh * .92), '#fffaf0', { in: 1 }); const px = ex + look[0] * 11 + turn * 7, py = ey + look[1] * 11 + 2; O(px, py, 17.5, 19 * (1 - sh * .9), C.dark, { in: 1 }); if (sh < .4) O(px + 6, py - 7, 5.6, 5.6, '#fffaf0', { in: 1 }); }
      const by = ey - 50 + m.b + (op > .5 ? -3 : 0); at(ex, by, 1, s * m.tilt, () => L('M-24 5Q0 -11 24 5', 10, C.cream, { in: 1 })); }
  });
}
const arm = (sx, sy, hx, hy, bend, w = 50) => { const mx = (sx + hx) / 2, my = (sy + hy) / 2, dx = hx - sx, dy = hy - sy, d = Math.hypot(dx, dy) || 1, b = Math.max(0, 190 - d) * .55 * bend + 14 * bend; const cx = mx - dy / d * b, cy = my + dx / d * b; L(`M${sx} ${sy}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${hx.toFixed(1)} ${hy.toFixed(1)}`, w, C.dark); O(hx, hy, 31, 30, C.dark); return Math.atan2(hy - cy, hx - cx); };
/* full figure. Feet at (0,0), about 640 tall. l / r: paw targets relative to the chest (0,0 = chest centre). */
export function fable({ x = 0, y = 0, s = 1, flip = 1, rot = 0, l = [-120, 110], r = [120, 110], legs = 'stand', holdL, holdR, bob = 1, sq = 0, halo = 9, behind, ...h } = {}) {
  if (h.talk !== false && bob) { l = [l[0] + sin(T * 2.1) * 6, l[1] + sin(T * 3.3 + 1) * 11]; r = [r[0] + sin(T * 2.3 + 2) * 6, r[1] + sin(T * 3.1) * 11]; rot += sin(T * 1.25) * .014; } const br = sin(T * 2.4) * 4 * bob, talkBob = V.open * -5 * bob; at(x, y, [s * flip * (1 + sq * .5), s * (1 - sq)], rot, () => { figure(() => {
    const step = legs === 'run' ? sin(T * 17) : legs === 'walk' ? sin(T * 9) : 0, sit = legs === 'sit', up = sit ? 70 : 0;
    P(`M-70 -90C-190 -40 -250 ${-60 + sin(T * 2) * 14} -300 ${-130 + sin(T * 2) * 26}C-322 ${-160 + sin(T * 2) * 26} -354 -118 -330 -84C-280 0 -160 20 -40 -10Z`, C.dark);
    if (sit) { for (const q of [-1, 1]) { P(`M${q * 40} -70C${q * 110} -90 ${q * 170} -60 ${q * 176} -24C${q * 176} 4 ${q * 120} 4 ${q * 60} -4Z`, C.dark); O(q * 178, -40, 27, 40, C.dark); L(`M${q * 178 - 9} -58V-40M${q * 178 + 9} -58V-40`, 6, C.red, { in: 1 }); } }
    else for (const q of [-1, 1]) { const f = step * q; L(`M${q * 58} -110L${q * 62 + f * 46} ${-22 - Math.max(0, f) * 34}`, 66, C.dark); O(q * 70 + f * 58, -16 - Math.max(0, f) * 40, 48, 20, C.dark); L(`M${q * 78 + f * 58} ${-22 - Math.max(0, f) * 40}h16`, 5, C.red, { in: 1 }); }
    at(0, up + br * .4, 1, 0, () => { P('M0 -420C90 -420 128 -340 142 -230C158 -110 118 -50 0 -50C-118 -50 -158 -110 -142 -230C-128 -340 -90 -420 0 -420Z', C.dark); P('M0 -368C58 -368 84 -300 92 -214C100 -122 74 -78 0 -78C-74 -78 -100 -122 -92 -214C-84 -300 -58 -368 0 -368Z', pats.belly, { in: 1 }); });
    behind?.(); const cy = -300 + up + br, a1 = arm(-104, cy - 34, l[0], cy + l[1], 1), a2 = arm(104, cy - 34, r[0], cy + r[1], -1);
    if (holdL) at(l[0], cy + l[1], 1, 0, () => holdL(a1)); if (holdR) at(r[0], cy + r[1], 1, 0, () => holdR(a2));
    for (const [p, q] of [[l, -1], [r, 1]]) if (!(q < 0 ? holdL : holdR)) L(`M${p[0] - 8} ${cy + p[1] - 14}v13M${p[0] + 8} ${cy + p[1] - 14}v13`, 5, C.red, { in: 1 });
    // scarf, then head
    at(0, -404 + up + br, 1, 0, () => { P('M-104 -20C-60 22 60 22 104 -20L110 18C60 66 -60 66 -110 18Z', C.yel); P(`M50 30L${104 + sin(T * 3) * 6} 118L${62 + sin(T * 3) * 6} 134L26 42Z`, C.org, { in: 0 }); });
    at((h.turn || 0) * 10, -508 + up + br + talkBob, 1, (h.tiltH || 0) + sin(T * 1.7) * .018, () => head(h));
  }, halo); });
}
// props he can hold
export const needle = (r = 0, c = C.sky) => () => at(0, 0, 1, r, () => { L('M0 60L0 -170', 13, c); P('M-7 -168L0 -214L7 -168Z', c); L('M0 44V22', 5, C.dark, { in: 1 }); });
export const scissors = (open, r = 0) => () => at(0, 0, 1, r, () => { for (const s of [-1, 1]) at(0, -40, 1, s * open, () => { P(`M${s * -10} 10L${s * 4} -150L${s * 14} 10Z`, C.cream); O(s * 26, 50, 27, 34, C.red); O(s * 26, 50, 13, 19, C.dark, { in: 1 }); }); O(0, -36, 8, 8, C.dark, { in: 1 }); });
