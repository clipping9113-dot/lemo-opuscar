// Cut-paper engine for Papercut Capes: layered card, pale cut edges, brass pins, soft shadows. (From the approved paper sample.)
import * as T from './toon.js';
import { GRAIN } from './paper.js';
import { hash, vnoise, TAU } from '/core/lib.js';
export const DW = 1080, DH = 1920, INK = '#2a1a3a';
export const { spline, ell, rr, rect, noodle, quad, arc, push, pop, translate, rotate, scale, tx } = T;
export { hash, vnoise, TAU };
export let K = 2, W = DW * K, H = DH * K, out, g, SIL = false, seed = 0;
export const mk = (w = W, h = H) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
export function setup(canvas, k) { K = k; W = canvas.width = DW * k; H = canvas.height = DH * k; out = canvas.getContext('2d'); }
export const use = c => { g = T.init(c); g.setTransform(1, 0, 0, 1, 0, 0); T.reset(); T.scale(K); };
export const setSeed = s => { seed = s; };
const Q = () => T.zoom();                       // px per local unit: shadows and edges follow the figure's size
export const off = (pts, dx, dy) => pts.map(p => [p[0] + dx, p[1] + dy]);
function cut(pts, amp = 1.1) {
  const s = pts.map(p => tx(p[0], p[1])), o = [], id = seed++ * 17.3; let d = 0;
  for (let i = 0; i < s.length; i++) { const a = s[i], b = s[(i + 1) % s.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = Math.max(1, Math.round(L / 26)), nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L;
    for (let j = 0; j < n; j++) { const u = j / n, w = (vnoise(id + (d + L * u) / 45) - .5) * 2 * amp * K; o.push([a[0] + (b[0] - a[0]) * u + nx * w, a[1] + (b[1] - a[1]) * u + ny * w]); } d += L; }
  return o;
}
const toP = (s, P = new Path2D()) => { s.forEach((p, i) => i ? P.lineTo(p[0], p[1]) : P.moveTo(p[0], p[1])); P.closePath(); return P; };
export const poly = pts => toP(pts.map(p => tx(p[0], p[1])));
export const grain = c => { const p = c.createPattern(GRAIN, 'repeat'); p.setTransform(new DOMMatrix().scale(.85 * K)); return p; };
// one sheet of card. z = height above what is behind it; hole = window cut through it
export function piece(pts, col, { z = 12, shade, edge = 1.6, amp, hole } = {}) {
  const s = cut(pts, amp), P = toP(s); if (hole) toP(cut(hole, amp), P);
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (SIL) { g.fillStyle = '#000'; g.fill(P); return; }
  const q0 = Math.max(.45 * K, Math.min(1.6 * K, Q())), fr = hole ? 'evenodd' : 'nonzero'; edge *= q0;
  g.save(); g.fillStyle = col;
  g.shadowColor = 'rgba(18,6,34,.50)'; g.shadowBlur = z * 1.7 * q0; g.shadowOffsetX = z * .62 * q0; g.shadowOffsetY = z * .95 * q0; g.fill(P, fr);
  g.shadowColor = 'rgba(18,6,34,.55)'; g.shadowBlur = 4 * q0; g.shadowOffsetX = 1.6 * q0; g.shadowOffsetY = 2.6 * q0; g.fill(P, fr); g.restore();
  g.save(); g.clip(P, fr); if (shade) shade();
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const p of s) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); }
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = grain(g); g.globalAlpha = .75; g.fillRect(x0, y0, x1 - x0, y1 - y0); g.globalAlpha = 1;
  const q = g.createLinearGradient(x0, y0, x0 + (x1 - x0) * .7, y1); q.addColorStop(0, 'rgba(255,240,210,.17)'); q.addColorStop(.5, 'rgba(255,240,210,0)'); q.addColorStop(1, 'rgba(20,0,50,.17)'); g.fillStyle = q; g.fillRect(x0, y0, x1 - x0, y1 - y0);
  g.lineJoin = 'round'; g.save(); g.translate(.75 * edge, .95 * edge); g.lineWidth = edge * 2; g.strokeStyle = 'rgba(255,250,236,.78)'; g.stroke(P); g.restore();
  g.save(); g.translate(-.6 * edge, -.75 * edge); g.lineWidth = edge * 1.3; g.strokeStyle = 'rgba(30,8,50,.30)'; g.stroke(P); g.restore();
  g.restore();
}
export const flat = (p, c) => { if (SIL) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = c; g.fill(poly(p)); g.restore(); };
// card with a darker tone printed along the shadow side
export const vol = (pts, { base, dark, s = [-16, -9], more, z, edge }) => piece(pts, dark, { z, edge, shade: () => { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = base; g.fill(poly(off(pts, s[0], s[1]))); more && more(); } });
export const line = (p, w, col = INK) => { if (SIL) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const P = new Path2D(); p.forEach((q, i) => { const [x, y] = tx(q[0], q[1]); i ? P.lineTo(x, y) : P.moveTo(x, y); }); g.lineWidth = w * Q(); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = col; g.stroke(P); g.restore(); };
export function pin(x, y, r = 9) { if (SIL) return; const [a, b] = tx(x, y), k = Q(); g.save(); g.setTransform(k, 0, 0, k, a, b); g.shadowColor = 'rgba(18,6,34,.6)'; g.shadowBlur = 6 * k; g.shadowOffsetX = 2 * k; g.shadowOffsetY = 3 * k;
  const q = g.createRadialGradient(-r * .35, -r * .4, 1, 0, 0, r); q.addColorStop(0, '#fff6c8'); q.addColorStop(.35, '#f0c04c'); q.addColorStop(.85, '#b67a1e'); q.addColorStop(1, '#7c4c12'); g.fillStyle = q; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); g.restore(); }
export const star = (x, y, r, n = 5, d = .45) => { const p = []; for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + i / (n * 2) * TAU, q = i & 1 ? r * d : r; p.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); } return p; };
export const thread = (x, y, y0 = -10) => line([[x, y0], [x, y]], 1.5, 'rgba(255,236,205,.5)');
export const cloud = (x, y, s) => spline([[-120, 26], [-128, -6], [-92, -30], [-60, -26], [-34, -62], [12, -66], [40, -38], [72, -46], [108, -20], [124, 10], [112, 30], [0, 32]].map(p => [x + p[0] * s, y + p[1] * s]));
export const at = (x, y, k = 1, r = 0) => { T.reset(); T.scale(K); translate(x, y); rotate(r); scale(k); };
export const layer = (fn, { blur = 0, alpha = 1, filter = '' } = {}) => { const c = mk(); use(c); fn(); out.save(); out.globalAlpha = alpha; if (blur || filter) out.filter = `${blur ? `blur(${blur * K}px)` : ''} ${filter}`; out.drawImage(c, 0, 0); out.restore(); };
// whole figure on a cream backing card, so it reads as one cut-out standing off the scene
export function figure(fn, { border = 8, z = 22, filter } = {}) {
  const c0 = mk(), c1 = mk(), s0 = seed; SIL = true; use(c0); fn(); SIL = false; seed = s0; use(c1); fn();
  const b = mk(), x = b.getContext('2d'); if (border) for (const r of [border, border * .6]) for (let i = 0; i < 28; i++) { const a = i / 28 * TAU; x.drawImage(c0, Math.cos(a) * r * K, Math.sin(a) * r * K); }
  x.globalCompositeOperation = 'source-in'; x.fillStyle = '#fff6e2'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-atop'; x.fillStyle = grain(x); x.fillRect(0, 0, W, H); x.drawImage(c1, 0, 0);
  out.save(); if (filter) out.filter = filter; out.shadowColor = 'rgba(14,4,30,.6)'; out.shadowBlur = z * 1.8 * K; out.shadowOffsetX = z * .7 * K; out.shadowOffsetY = z * K; out.drawImage(b, 0, 0); out.restore();
}
export const sheets = (mx, my, k, cols, back) => { if (back) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = back; g.fillRect(0, 0, W, H); }
  const ring = (r, q) => Array.from({ length: 160 }, (_, i) => { const a = i / 160 * TAU, R = r * k * (1 + .026 * Math.sin(a * 5 + q) + .02 * Math.sin(a * 3 + q * 2.3)); return [mx + Math.cos(a) * R, my + Math.sin(a) * R]; });
  cols.forEach(([c, r, q]) => piece(rect(-60, -60, DW + 120, DH + 120), c, { hole: ring(r, q), z: 20 })); };
export function word(str, x0, y, px, col, sd = 1, sp = 3) { if (SIL) return; const F = `400 ${px}px "Bangers"`; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.font = F; const w = [...str].map(c => g.measureText(c).width + sp); g.restore(); let x = x0 - w.reduce((a, b) => a + b, 0) / 2; const k = Q();
  [...str].forEach((c, i) => { if (c !== ' ') { const [a, b] = tx(x + w[i] / 2, y); g.save(); g.setTransform(k, 0, 0, k, a, b); g.rotate((hash(sd + i) - .5) * .09); g.font = F; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.shadowColor = 'rgba(40,10,40,.5)'; g.shadowBlur = px * .07 * k; g.shadowOffsetX = px * .035 * k; g.shadowOffsetY = px * .045 * k; g.fillText(c, 0, (hash(sd + i * 3) - .5) * px * .05); g.restore(); } x += w[i]; }); }
export function banner(a, b, y = 176) { const torn = (w, h, m, sd) => { const p = [], N = 130; for (const [yy, d] of [[-h, 1], [h, -1]]) for (let i = 0; i <= N; i++) { const u = (i / N * 2 - 1) * d; p.push([u * w, yy + (vnoise(i * .55 + sd + yy) - .5) * m + (vnoise(i * 1.9 + sd + yy) - .5) * m * .5]); } return p; };
  push(); translate(540, y); rotate(-.022); piece(torn(476, 104, 20, 3), '#fff8e6', { z: 20, amp: .5 }); piece(torn(466, 90, 16, 3.3), '#ffcf45', { z: 1.5, edge: .4, amp: .4 }); word(a, 0, -38, 80, '#33205e', 4); word(b, 0, 46, 80, '#d8324f', 40); pop(); }
export function glow(a = 1) { out.save(); out.globalCompositeOperation = 'soft-light'; const q = out.createRadialGradient(W * .5, H * .4, 0, W * .5, H * .45, W); q.addColorStop(0, `rgba(255,226,170,${.5 * a})`); q.addColorStop(.55, 'rgba(255,226,170,.05)'); q.addColorStop(1, `rgba(20,0,60,${.6 * a})`); out.fillStyle = q; out.fillRect(0, 0, W, H); out.restore(); }
