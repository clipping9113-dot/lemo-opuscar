// Woodcut drawing kit: rough ink contours, wedge-shaped gouge shading, parchment. Everything is a pure function of its inputs.
export const W = 1080, H = 1920;
export const C = { ink: '#17100c', paper: '#ecdfbf', red: '#a01d18', skin: '#f3e8cc', dim: '#d8c69c' };
const DAY = { ...C };
// inside a night shot (block printed in reverse) draw people and props with the normal inks
export const day = fn => { const o = { ...C }; Object.assign(C, DAY); fn(); Object.assign(C, o); };
let g = null, boil = 0;
export const setCtx = (ctx, t = 0) => { g = ctx; boil = Math.floor(t * 7) % 5; };
export const ctx = () => g;
export const lerp = (a, b, k) => a + (b - a) * k, cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
export const back = k => { k = cl(k); return 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2; };
export const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const rng = s => { let a = (s * 2654435761) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
export const D = Math.PI / 180, TAU = Math.PI * 2;

// closed or open curve through points, sampled to a polyline
export function curve(p, closed = true, n = 7) {
  const o = [], N = p.length, at = i => closed ? p[(i + N) % N] : p[cl(i, 0, N - 1)];
  for (let i = 0; i < (closed ? N : N - 1); i++) { const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; o.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3))); } }
  if (!closed) o.push(p[N - 1]); return o;
}
const rough = (p, r) => r ? p.map(([x, y], i) => [x + (hash(i * 1.7 + boil * 9.1 + p.length) - .5) * r, y + (hash(i * 2.9 + boil * 5.3 + 7) - .5) * r]) : p;
export const trace = (p, closed = true) => { const q = new Path2D(); p.forEach(([x, y], i) => i ? q.lineTo(x, y) : q.moveTo(x, y)); if (closed) q.closePath(); return q; };
export function ell(x, y, rx, ry = rx, n = 22, rot = 0) { const c = Math.cos(rot), s = Math.sin(rot); return [...Array(n)].map((_, i) => { const a = i / n * TAU, u = Math.cos(a) * rx, v = Math.sin(a) * ry; return [x + u * c - v * s, y + u * s + v * c]; }); }

// gouge marks: parallel wedges that start at the shadow edge of the shape and run to a point
export function gouge(p, { a = 20, gap = 11, w = 5, depth = .5, color = C.ink, from = 1, seed = 1, both = false } = {}) {
  const c = Math.cos(a * D), s = Math.sin(a * D), q = p.map(([x, y]) => [x * c + y * s, -x * s + y * c]); let lo = 1e9, hi = -1e9; for (const [, v] of q) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
  const path = new Path2D(), pt = (u, v) => [u * c - v * s, u * s + v * c]; let k = Math.floor(lo / gap);
  for (let v = lo + gap * .6; v < hi; v += gap, k++) {
    const xs = []; for (let i = 0; i < q.length; i++) { const [ax, ay] = q[i], [bx, by] = q[(i + 1) % q.length]; if ((ay <= v) !== (by <= v)) xs.push(ax + (v - ay) / (by - ay) * (bx - ax)); } xs.sort((m, n) => m - n);
    for (let i = 0; i + 1 < xs.length; i += 2) { const L = xs[i + 1] - xs[i]; if (L < 4) continue; const d = L * cl(depth * (.75 + .5 * hash(k * 3.1 + seed + i)), 0, 1), e = from > 0 ? xs[i + 1] : xs[i], f = e - from * d, h = w * (.8 + .4 * hash(k * 1.3 + seed * 2)) / 2;
      if (both) { const m = (e + f) / 2; path.moveTo(...pt(e, v)); path.lineTo(...pt(m, v - h)); path.lineTo(...pt(f, v)); path.lineTo(...pt(m, v + h)); }
      else { path.moveTo(...pt(e, v - h)); path.lineTo(...pt(f, v)); path.lineTo(...pt(e, v + h)); } path.closePath(); }
  }
  g.fillStyle = color; g.fill(path);
}
// one cut shape: fill + gouges + contour that is heavier on the lower right
export function shape(p, o = {}) {
  const { fill = C.paper, w = 6, line = C.ink, r = 1.6, hatch, soft = false, closed = true } = o; if (soft) p = curve(p, closed, o.n || 6); p = rough(p, r); const q = trace(p, closed); g.lineJoin = g.lineCap = 'round';
  if (w && closed) { g.save(); g.translate(w * .34, w * .42); g.strokeStyle = line; g.lineWidth = w; g.stroke(q); g.restore(); }
  if (fill && closed) { g.fillStyle = fill; g.fill(q); } if (hatch) for (const h of [].concat(hatch)) gouge(p, h);
  if (w) { g.strokeStyle = line; g.lineWidth = w * (closed ? .8 : 1); g.stroke(q); } return p;
}
export const line = (p, w = 5, color = C.ink, soft = true) => shape(p, { fill: null, w, line: color, closed: false, soft, r: 1.2 });
// a cut that swells and ends in points
export function cut(p, w = 6, color = C.ink, soft = true) { const q = soft ? curve(p, false, 8) : p, n = q.length - 1, A = [], B = []; for (let i = 0; i <= n; i++) { const [x0, y0] = q[Math.max(0, i - 1)], [x1, y1] = q[Math.min(n, i + 1)], L = Math.hypot(x1 - x0, y1 - y0) || 1, h = w / 2 * Math.sin(Math.PI * cl(i / n, .04, .96)) ** .7, nx = -(y1 - y0) / L * h, ny = (x1 - x0) / L * h; A.push([q[i][0] + nx, q[i][1] + ny]); B.unshift([q[i][0] - nx, q[i][1] - ny]); } g.fillStyle = color; g.fill(trace([...A, ...B])); }
export const rect = (x, y, w, h, o) => shape([[x, y], [x + w / 2, y], [x + w, y], [x + w, y + h / 2], [x + w, y + h], [x + w / 2, y + h], [x, y + h], [x, y + h / 2]], o);
export const dot = (x, y, r, color = C.ink) => { g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
export function text(s, x, y, size, o = {}) { g.font = `${o.weight || 800} ${size}px ${o.font || 'Grenze Gotisch'}`; g.textAlign = o.align || 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round'; if (o.stroke) { g.strokeStyle = o.strokeColor || C.ink; g.lineWidth = o.stroke; g.strokeText(s, x, y); } g.fillStyle = o.color || C.ink; g.fillText(s, x, y); }

// static scenery is cut once and reused
const store = new Map();
export function cached(key, fn, k = 1.15) { if (!store.has(key)) { const c = document.createElement('canvas'); c.width = W * k * 1.3; c.height = H * k * 1.0; const x = c.getContext('2d'), old = g, b = boil; x.scale(k, k); x.translate(W * .15, 0); g = x; boil = 0; fn(); g = old; boil = b; store.set(key, c); } const c = store.get(key); g.drawImage(c, -W * .15, 0, W * 1.3, H); }

// parchment and worn-ink overlay
export function makePaper() {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), im = x.createImageData(W, H), d = im.data, R = rng(4);
  const grid = (n, m) => { const a = Float32Array.from({ length: (n + 2) * (m + 2) }, R); return (u, v) => { const X = u * n, Y = v * m, i = X | 0, j = Y | 0, f = X - i, h = Y - j, F = f * f * (3 - 2 * f), G = h * h * (3 - 2 * h), q = (p, r) => a[r * (n + 2) + p]; return (q(i, j) * (1 - F) + q(i + 1, j) * F) * (1 - G) + (q(i, j + 1) * (1 - F) + q(i + 1, j + 1) * F) * G; }; };
  const a = grid(5, 9), b = grid(18, 32), e = grid(70, 124), f = grid(300, 26);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const u = i / W, v = j / H, n = a(u, v) * .5 + b(u, v) * .3 + e(u, v) * .2, fib = f(u, v) - .5, r = Math.min(1, Math.hypot((u - .5) * 1.75, (v - .5) * 1.8)), vg = 1 - .22 * r ** 3.4, m = (.965 + .13 * n + .035 * fib + (R() - .5) * .035) * vg, k = (j * W + i) * 4; d[k] = 255 * Math.min(1, m * 1.0); d[k + 1] = 255 * Math.min(1, m * (.985 - .035 * r)); d[k + 2] = 255 * Math.min(1, m * (.955 - .1 * r)); d[k + 3] = 255; }
  x.putImageData(im, 0, 0);
  const s = document.createElement('canvas'); s.width = W; s.height = H; const y = s.getContext('2d'), im2 = y.createImageData(W, H), z = im2.data, n1 = grid(260, 460), n2 = grid(14, 24);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const v = n1(i / W, j / H) + (R() - .5) * .3, t = .885 - .1 * n2(i / W, j / H), k = (j * W + i) * 4; z[k] = 226; z[k + 1] = 208; z[k + 2] = 168; z[k + 3] = v > t ? 85 : 0; }
  y.putImageData(im2, 0, 0); return { paper: c, wear: s };
}

// camera: the point (x, y) sits at the middle of the area that app buttons never cover
export const FX = 480, FY = 800;
export function cam(x, y, z, rot = 0) { g.translate(FX, FY); g.rotate(rot); g.scale(z, z); g.translate(-x, -y); }
