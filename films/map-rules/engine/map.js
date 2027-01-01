// Living map: states as chunky pieces with faces, stretchy arms, camera. Everything is a pure function of time.
export const W = globalThis.ART?.w || 1080, H = globalThis.ART?.h || 1920; export let G; export const setG = g => { G = g; };
export const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), sm = x => { x = cl(x); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
export const pop = x => { x = cl(x); return x >= 1 ? 1 : 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2; }, wob = (t, f = 1, p = 0) => Math.sin(t * f * 6.2832 + p);
const PAL = [['#f6c445', '#b9831a'], ['#7ccf5f', '#418a35'], ['#ff9358', '#bd5426'], ['#59c9b5', '#25877a'], ['#f27f9b', '#ad4460'], ['#b79af0', '#7458b5']];
const FIPS = { '01': 'AL', '02': 'AK', '04': 'AZ', '05': 'AR', '06': 'CA', '08': 'CO', '09': 'CT', 10: 'DE', 11: 'DC', 12: 'FL', 13: 'GA', 15: 'HI', 16: 'ID', 17: 'IL', 18: 'IN', 19: 'IA', 20: 'KS', 21: 'KY', 22: 'LA', 23: 'ME', 24: 'MD', 25: 'MA', 26: 'MI', 27: 'MN', 28: 'MS', 29: 'MO', 30: 'MT', 31: 'NE', 32: 'NV', 33: 'NH', 34: 'NJ', 35: 'NM', 36: 'NY', 37: 'NC', 38: 'ND', 39: 'OH', 40: 'OK', 41: 'OR', 42: 'PA', 44: 'RI', 45: 'SC', 46: 'SD', 47: 'TN', 48: 'TX', 49: 'UT', 50: 'VT', 51: 'VA', 53: 'WA', 54: 'WV', 55: 'WI', 56: 'WY' };
const FACE = { TX: [-98.7, 31.3, 1.1], CA: [-120.3, 37.6, .9], NE: [-99.6, 41.5, 1], KS: [-98.3, 38.5, 1], OK: [-97.2, 35.5, .85], ID: [-114.4, 43.7, .85], NV: [-117, 39.6, 1], NH: [-71.55, 43.75, .95], VT: [-72.7, 44.2, .95], FL: [-81.6, 28.4, .7], MI: [-84.7, 43.4, .8], LA: [-92.4, 31, .75], MD: [-76.9, 39.2, .5], MA: [-71.9, 42.3, .7], WV: [-80.9, 38.6, .8], KY: [-85.2, 37.4, .8], AK: null };
export const mount = (...a) => D3?.mount(...a);   // a cartoon mountain, 3D look only
export const shown = s => cam.z < 1.6 || dir.inset || (s.id !== 'AK' && s.id !== 'HI');
export let ST = {}, proj, land, lakes, pat, cloud; const INK = '#241726';
export async function load() {
  const b = new URL('../', import.meta.url), [us, wd, gl] = await Promise.all(['data/states-10m.json', 'data/countries-50m.json', 'data/great-lakes.json'].map(f => fetch(new URL(f, b)).then(r => r.json())));
  proj = d3.geoAlbersUsa().scale(1300).translate([487.5, 305]); flatP = d3.geoAlbers().scale(1300).translate([487.5, 305]); const pth = d3.geoPath(proj), geo = us.objects.states.geometries, fs = topojson.feature(us, us.objects.states).features, nb = topojson.neighbors(geo), col = [];
  fs.forEach((f, i) => { const used = new Set(nb[i].map(j => col[j])); let c = (i * 5) % 6; while (used.has(c)) c = (c + 1) % 6; col[i] = c; });
  fs.forEach((f, i) => { const id = FIPS[f.id]; if (!id || id === 'DC') return; const d = pth(f); if (!d) return; const F = FACE[id], c = F ? proj([F[0], F[1]]) : pth.centroid(f), a = pth.area(f); ST[id] = { id, geo: f, name: f.properties.name.toUpperCase(), path: new Path2D(d), c, r: Math.min(26, Math.sqrt(a) * .27) * (F ? F[2] : .85), a, col: PAL[col[i]] }; });
  land = new Path2D(d3.geoPath(flatP)(topojson.feature(wd, { type: 'GeometryCollection', geometries: wd.objects.countries.geometries.filter(g => ['Canada', 'Mexico', 'Cuba', 'Bahamas', 'Guatemala', 'Belize'].includes(g.properties.name)) })));
  lakes = new Path2D(d3.geoPath(flatP)(gl));
  ST.shape = new Path2D(d3.geoPath(proj)(topojson.merge(us, geo.filter(g => g.id !== '02' && g.id !== '15'))));
  const n = document.createElement('canvas'); n.width = n.height = 256; const x = n.getContext('2d'); let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  x.lineCap = 'round'; for (let i = 0; i < 260; i++) { x.strokeStyle = R() > .5 ? 'rgba(255,250,225,.075)' : 'rgba(60,20,90,.05)'; x.lineWidth = 3 + R() * 9; const a = R() * 256, c = R() * 256, l = 18 + R() * 46, q = -.45 + (R() - .5) * .35; for (const dx of [-256, 0, 256]) for (const dy of [-256, 0, 256]) { x.beginPath(); x.moveTo(a + dx, c + dy); x.quadraticCurveTo(a + dx + l * .5, c + dy + q * l * .5 - 4, a + dx + l, c + dy + q * l); x.stroke(); } }
  cloud = document.createElement('canvas'); cloud.width = 900; cloud.height = 520; const y = cloud.getContext('2d'); const puff = (c, dx, dy, k) => { y.fillStyle = c; y.beginPath(); for (const [a, b, r] of [[170, 330, 78], [285, 240, 112], [440, 190, 140], [590, 250, 118], [715, 330, 86], [330, 330, 92], [450, 330, 100], [570, 330, 92]]) { y.moveTo(a + dx + r * k, b + dy); y.arc(a + dx, b + dy, r * k, 0, 7); } y.fill(); }; y.filter = 'blur(2px)'; puff('#8fb3e6', 6, 26, 1); puff('#dbe9fb', 0, 8, 1); puff('#ffffff', -8, -10, .9); pat = G.createPattern(n, 'repeat');
}
// ---- camera: [lon, lat, zoom] keyframes, screen <-> map
export let cam = { x: 0, y: 0, z: 1, r: 0 };
let flatP; export const P = (lon, lat) => proj([lon, lat]), far = (lon, lat) => proj([lon, lat]) || flatP([lon, lat]); export const ss = x => { x = cl(x); return x * x * x * (x * (x * 6 - 15) + 10); };
export let D3 = null; export const use3d = d => { D3 = d; }; export const flush = () => D3?.flush();
export const scr = ([x, y], up = 0) => { if (D3) return D3.project(x, y, up); const a = (x - cam.x) * cam.z, b = (y - cam.y) * cam.z, c = Math.cos(cam.r), s = Math.sin(cam.r); return [W / 2 + a * c - b * s, H * .43 + a * s + b * c]; };
// director: film.js sets these. from = camera we glide out of, kick = [x, y, roll] impact shake, probe = only ask a shot for its camera
export const dir = { from: null, k: 1, kick: [0, 0, 0], creep: 0, probe: false, inset: false, sea: 0 };
export const near = (a, b) => { const z = Math.sqrt(a.z * b.z); return Math.hypot(a.x - b.x, a.y - b.y) * z < 900 && Math.max(a.z / b.z, b.z / a.z) < 2.3; };
const settle = () => { if (dir.creep) cam = { ...cam, z: cam.z * (1 + dir.creep) }; if (dir.probe) return; if (dir.from && dir.k < 1) { const a = dir.from, k = ss(dir.k); cam = { x: mix(a.x, cam.x, k), y: mix(a.y, cam.y, k), z: a.z * (cam.z / a.z) ** k, r: mix(a.r, cam.r, k) }; } const q = dir.kick; if (q[0] || q[1]) cam = { x: cam.x + q[0] / cam.z, y: cam.y + q[1] / cam.z, z: cam.z, r: cam.r + q[2] }; };
export function setCam(lon, lat, z, r = 0) { const p = far(lon, lat); cam = { x: p[0], y: p[1], z, r }; settle(); }
export function lerpCam(a, b, k) { const p = P(a[0], a[1]), q = P(b[0], b[1]); cam = { x: mix(p[0], q[0], k), y: mix(p[1], q[1], k), z: a[2] * (b[2] / a[2]) ** k, r: mix(a[3] || 0, b[3] || 0, k) }; settle(); }
export const PROBE = { probe: 1 };
export const setRaw = c => { cam = c; };
export const inMap = f => { if (D3 && !D3.painting()) return D3.overlay(f); G.save(); G.translate(W / 2, H * .43); G.rotate(cam.r); G.scale(cam.z, cam.z); G.translate(-cam.x, -cam.y); f(); G.restore(); };
export function base(t) {
  if (dir.probe) throw PROBE;
  if (D3) return D3.begin(t);
  flat(t);
}
export function flat(t) {
  const g = G.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2b9be0'); g.addColorStop(1, '#1667b5'); G.fillStyle = g; G.fillRect(-2 * W, -2 * H, 5 * W, 5 * H);
  G.strokeStyle = 'rgba(255,255,255,.16)'; G.lineWidth = 5; G.lineCap = 'round'; for (let i = 0; i < 46; i++) { const x = ((i * 397 + t * 26 - cam.x * cam.z * .9) % 1240 + 1240) % 1240 - 80, y = ((i * 233 - cam.y * cam.z * .9) % 2000 + 2000) % 2000; G.beginPath(); G.moveTo(x, y); G.quadraticCurveTo(x + 17, y - 13, x + 34, y); G.quadraticCurveTo(x + 51, y + 13, x + 68, y); G.stroke(); }
  if (dir.sea < 1) inMap(() => { G.globalAlpha = 1 - dir.sea; G.lineJoin = 'round'; G.strokeStyle = 'rgba(255,255,255,.25)'; G.lineWidth = 9; G.stroke(land); G.fillStyle = '#8fbfa6'; G.fill(land); G.strokeStyle = '#74a78c'; G.lineWidth = .8; G.stroke(land); G.fillStyle = '#2f94dc'; G.strokeStyle = 'rgba(235,248,255,.6)'; G.lineWidth = 1.6; G.stroke(lakes); G.fill(lakes, 'evenodd'); G.globalAlpha = 1; });
}
// o: {ID: {dx,dy,s,rot,dim,hl}}
export function states(t, o = {}) {
  if (D3) return D3.states(t, o);
  flatStates(t, o);
}
export function flatStates(t, o = {}) {
  inMap(() => {
    const u = 1 / cam.z; G.lineJoin = 'round'; G.save(); G.translate(0, 12 * u); G.strokeStyle = 'rgba(8,40,80,.35)'; G.lineWidth = 16 * u; G.stroke(ST.shape); G.fillStyle = '#4a3a63'; G.strokeStyle = INK; G.lineWidth = 15 * u; G.stroke(ST.shape); G.fill(ST.shape); G.restore();
    const L = Object.values(ST).filter(s => s.id && shown(s)), top = L.filter(s => o[s.id]?.up); for (const s of [...L.filter(s => !o[s.id]?.up), ...top]) {
      const q = o[s.id] || {}, up = q.up || 0; G.save(); if (q.dx || q.dy || q.s || q.rot || up) { G.translate(s.c[0] + (q.dx || 0) * u, s.c[1] + ((q.dy || 0) - up * 16) * u); G.rotate(q.rot || 0); G.scale((q.s || 1) * (q.sx || 1), (q.s || 1) / (q.sx || 1)); G.translate(-s.c[0], -s.c[1]); }
      if (up) { G.save(); G.translate(14 * up * u, 46 * up * u); G.fillStyle = 'rgba(30,14,60,.28)'; G.fill(s.path); G.restore(); G.save(); G.translate(0, 20 * up * u); G.fillStyle = s.col[1]; G.strokeStyle = INK; G.lineWidth = 7 * u; G.stroke(s.path); G.fill(s.path); G.restore(); }
      G.fillStyle = q.fill || s.col[0]; G.fill(s.path); G.fillStyle = pat; G.fill(s.path); G.save(); G.clip(s.path); G.translate(-3 * u, -5 * u); G.strokeStyle = 'rgba(70,20,95,.2)'; G.lineWidth = 34 * u; G.stroke(s.path); G.translate(8 * u, 13 * u); G.strokeStyle = 'rgba(255,248,215,.34)'; G.lineWidth = 15 * u; G.stroke(s.path); G.restore(); if (q.dim) { G.fillStyle = `rgba(24,44,84,${q.dim})`; G.fill(s.path); }
      G.strokeStyle = INK; G.lineWidth = (q.up ? 9 : 5.5) * u; G.stroke(s.path); G.restore();
    }
  });
}
// smooth line through lon/lat points
const cache = {}; export function route(id, pts) { if (cache[id]) return cache[id]; const p = pts.map(q => P(...q)), o = []; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)]; for (let k = 0; k < 14; k++) { const t = k / 14, f = j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3); o.push([f(0), f(1)]); } } o.push(p.at(-1)); let L = [0]; for (let i = 1; i < o.length; i++) L.push(L[i - 1] + Math.hypot(o[i][0] - o[i - 1][0], o[i][1] - o[i - 1][1])); return cache[id] = { o, L, len: L.at(-1) }; }
export function along(R, k) { const s = cl(k) * R.len; let i = 1; while (i < R.L.length - 1 && R.L[i] < s) i++; const a = R.o[i - 1], b = R.o[i], u = (s - R.L[i - 1]) / Math.max(1e-6, R.L[i] - R.L[i - 1]); return { p: [mix(a[0], b[0], u), mix(a[1], b[1], u)], i, a: Math.atan2(b[1] - a[1], b[0] - a[0]) }; }
export function arm(id, pts, k, t, { w = 40, col, river, wig = 1 } = {}) {   // w in screen px
  if (k <= 0) return; if (D3) return D3.arm(id, pts, k, t, { w, col, river }); const R = route(id, pts), e = along(R, k), u = 1 / cam.z, c = col || ST[id]?.col || ['#4db8ff', '#2a7fc4'];
  const line = () => { G.beginPath(); for (let i = 0; i < e.i; i++) { const s = river ? 0 : wob(t, 1.1, i * .35) * 3.2 * u * wig * Math.min(1, i / 8) * (1 - .6 * k); i ? G.lineTo(R.o[i][0] + s, R.o[i][1]) : G.moveTo(...R.o[0]); } G.lineTo(...e.p); };
  inMap(() => { G.lineJoin = 'round'; G.lineCap = 'round'; if (!river) { G.save(); G.translate(10 * u, 30 * u); line(); G.strokeStyle = 'rgba(30,14,60,.22)'; G.lineWidth = w * u; G.stroke(); G.restore(); G.save(); G.translate(0, 9 * u); line(); G.strokeStyle = INK; G.lineWidth = (w + 14) * u; G.stroke(); G.strokeStyle = c[1]; G.lineWidth = (w + 2) * u; G.stroke(); G.restore(); } line(); G.strokeStyle = river ? '#fffaf0' : INK; G.lineWidth = (w + 10) * u; G.stroke(); G.strokeStyle = c[0]; G.lineWidth = w * u; G.stroke(); if (!river) { G.save(); G.translate(-w * .2 * u, -w * .16 * u); G.strokeStyle = 'rgba(255,250,225,.4)'; G.lineWidth = w * .2 * u; G.stroke(); G.restore(); } if (river) { G.strokeStyle = 'rgba(255,255,255,.55)'; G.lineWidth = w * .18 * u; G.setLineDash([w * .8 * u, w * 1.1 * u]); G.lineDashOffset = t * 60 * u; G.stroke(); G.setLineDash([]); } });
  return { p: scr(e.p), a: e.a };
}
export function beach([x, y], s, t, k = 1) { if (k <= 0) return; flush(); G.save(); G.translate(x, y); G.scale(s * pop(k), s * pop(k)); G.fillStyle = INK; G.beginPath(); G.ellipse(0, 6, 56, 38, 0, 0, 7); G.fill(); G.fillStyle = '#ffe3a1'; G.beginPath(); G.ellipse(0, 0, 51, 33, 0, 0, 7); G.fill(); G.rotate(.12 + wob(t, .5) * .04); G.strokeStyle = '#7a5230'; G.lineWidth = 6; G.lineCap = 'round'; G.beginPath(); G.moveTo(0, 6); G.lineTo(0, -56); G.stroke(); for (let i = 0; i < 4; i++) { G.fillStyle = i % 2 ? '#fffaf0' : '#f0433f'; G.beginPath(); G.moveTo(0, -84); G.arc(0, -50, 46, Math.PI * (1 + i / 4), Math.PI * (1 + (i + 1) / 4)); G.closePath(); G.fill(); } G.strokeStyle = INK; G.lineWidth = 5; G.beginPath(); G.arc(0, -50, 46, Math.PI, 0); G.closePath(); G.stroke(); G.restore(); }
// mood: happy sad angry shock smug worry sleep ; look [-1..1,-1..1]
export function face(x, y, r, t, { mood = 'happy', look = [0, 0], open = 0, seed = 0, tears = 0, arms = 0 } = {}) {
  flush();
  G.save(); G.translate(x, y); const per = .9 + Math.abs(Math.sin(seed * 12.9)) * 1.4, b = Math.floor(((t + Math.abs(seed) * 3.7) % per) * 30), bl = mood === 'sleep' ? .1 : t > .4 ? [.5, .08, .08, .5][b] ?? 1 : 1, big = mood === 'shock' ? 1.22 : 1, k = r / 50; G.scale(k, k);
  for (const s of [-1, 1]) { G.save(); G.translate(s * 34, -12); if (bl < .2) { G.strokeStyle = INK; G.lineWidth = 9; G.lineCap = 'round'; G.beginPath(); G.arc(0, -16, 30, .5, 2.64); G.stroke(); G.restore(); continue; } G.scale(big, big * bl); G.fillStyle = '#fff'; G.strokeStyle = INK; G.lineWidth = 7; G.beginPath(); G.ellipse(0, 0, 29, 33, 0, 0, 7); G.fill(); G.stroke(); const pr = mood === 'shock' ? 8 : 14; G.fillStyle = INK; G.beginPath(); G.arc(look[0] * 13, look[1] * 15, pr, 0, 7); G.fill(); G.fillStyle = '#fff'; G.beginPath(); G.arc(look[0] * 13 - pr * .35, look[1] * 15 - pr * .4, pr * .32, 0, 7); G.fill();
    if (mood === 'smug' || mood === 'angry') { G.save(); G.beginPath(); G.ellipse(0, 0, 32, 36, 0, 0, 7); G.clip(); G.fillStyle = 'rgba(35,26,51,.9)'; G.rotate(mood === 'angry' ? -s * .32 : 0); G.fillRect(-44, -50, 88, mood === 'angry' ? 27 : 36); G.restore(); } G.restore();
    const br = { angry: .42, sad: -.4, worry: -.3, shock: -.12, happy: -.05, smug: .02, sleep: -.12 }[mood]; G.save(); G.translate(s * 34, mood === 'shock' ? -72 : mood === 'angry' ? -50 : -60); G.rotate(-s * br); G.strokeStyle = INK; G.lineWidth = 11; G.lineCap = 'round'; G.beginPath(); G.moveTo(-20, 0); G.lineTo(20, 0); G.stroke(); G.restore(); }
  G.translate(0, 40); G.fillStyle = '#7b2033'; G.strokeStyle = INK; G.lineWidth = 7; G.lineCap = 'round'; const o = mood === 'shock' ? Math.max(open, .55) : open; G.beginPath();
  if (o > .1) { G.ellipse(0, 4, 20 - 5 * o, 5 + 21 * o, 0, 0, 7); G.fill(); G.stroke(); G.save(); G.clip(); G.fillStyle = '#ff7d8f'; G.beginPath(); G.ellipse(0, 16 + 14 * o, 14, 10, 0, 0, 7); G.fill(); G.restore(); } else { if (mood === 'happy' || mood === 'smug') G.arc(mood === 'smug' ? 6 : 0, -10, 19, .35, 2.8); else G.arc(0, 21, 17, Math.PI + .45, -.45); G.stroke(); }
  if (tears) for (const s of [-1, 1]) { const q = (t * .9 + (s + 1) * .25) % 1; G.fillStyle = '#7fd4ff'; G.strokeStyle = INK; G.lineWidth = 4; G.globalAlpha = 1 - q * q; G.beginPath(); G.ellipse(s * 52, -14 + q * 62, 9, 13, 0, 0, 7); G.fill(); G.stroke(); G.globalAlpha = 1; }
  G.restore();
}
export function text(s, x, y, z, fill = '#fffaf0', { st = .24, a = 'center', rot = 0, k = 1, back = INK } = {}) { flush(); G.save(); G.translate(x, y); G.rotate(rot); G.scale(k, k); G.font = `${z}px Lil`; G.textAlign = a; G.textBaseline = 'middle'; G.lineJoin = 'round'; G.strokeStyle = back; G.lineWidth = z * st; G.strokeText(s, 0, z * .06); G.strokeText(s, 0, 0); G.fillStyle = fill; G.fillText(s, 0, 0); G.restore(); }
export const tw = (s, z) => { G.font = `${z}px Lil`; return G.measureText(s).width; };

export function clouds(t, k = 1) { const z = k; if (z <= 0 || cam.z > 3.2) return; G.save(); for (const [x, y, s, v] of [[-330, 1240, 1, 16], [820, 1560, 1.15, -13], [-420, 1640, 1.25, 11]]) { G.globalAlpha = z; G.drawImage(cloud, x + (t - 20) * v * .5 - (cam.x - 480) * .5, y + (cam.z - 1.1) * 330, 900 * s, 520 * s); } G.restore(); }
const LIT = { day: ['#fff3cf', .3, '#5a3fa8', .2], golden: ['#ffc070', .62, '#6a3aa0', .42], storm: ['#a9b8ff', .3, '#241a70', .62], night: ['#a9b8ff', .25, '#1a1466', .66] };
export function light(a, b, k) { for (const [n, q] of [[a, 1 - k], [b, k]]) { if (q <= 0) continue; const [s, sa, d, da] = LIT[n]; G.save(); G.globalCompositeOperation = 'soft-light'; G.globalAlpha = sa * q; let g = G.createLinearGradient(0, 0, W, H); g.addColorStop(0, s); g.addColorStop(1, d); G.fillStyle = g; G.fillRect(0, 0, W, H); G.globalCompositeOperation = 'multiply'; G.globalAlpha = da * q; g = G.createRadialGradient(W / 2, H * .42, H * .24, W / 2, H * .45, H * .68); g.addColorStop(0, '#fff'); g.addColorStop(1, d); G.fillStyle = g; G.fillRect(0, 0, W, H); if (n !== 'day') { G.globalAlpha = q * .3; G.fillStyle = n === 'night' ? '#4a4fb0' : n === 'storm' ? '#8f95e8' : '#ffd2a0'; G.fillRect(0, 0, W, H); } G.restore(); } }
