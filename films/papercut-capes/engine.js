// Film engine: shots keyed to the spoken words, one scene per shot, captions, PS2 picture pass.
// Episode file: export const shots = [[line, 'word' | 0, (S, K) => t => {…}, {opts}], …]. A shot starts on that word and runs to the next one.
import { THREE, clamp, lerp, TAU, reseed } from './ps2.js'; import { ss, eio, eo, hash } from '/core/lib.js';
const LW = 448, LH = 796, out = document.getElementById('c'), q = new URLSearchParams(location.search), ep = q.get('ep') || '1', FPS = 24;
const rn = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true }); rn.setSize(LW, LH, false); rn.outputColorSpace = THREE.SRGBColorSpace;
const T = await (await fetch(`ep/time${ep}.json`)).json(); window.DUR = T.dur; window.EV = [];
const norm = s => s.toLowerCase().replace(/[^a-z0-9']/g, '');
// seconds at which a phrase is said in a line (n = which time it comes up); end = when the phrase is over
export const said = (line, phrase, n = 1, end) => { const L = T.lines[line - 1]; if (!phrase) return end ? L.t1 : L.t0; const w = phrase.split(' ').map(norm), W = L.words.map(x => norm(x[0])); for (let i = 0; i + w.length <= W.length; i++) if (w.every((x, j) => W[i + j] === x) && !--n) return end ? L.words[i + w.length - 1][2] : L.words[i][1]; throw Error(`line ${line}: "${phrase}" is not said`); };
const { shots } = await import(`./ep/ep${ep}.js`);
const LIST = shots.map(([l, w, f, o = {}], i) => ({ i, f, o, l, t0: i ? said(l, w, o.n) + (o.off ?? -.12) : 0 })); LIST.forEach((s, i) => { s.t1 = i + 1 < LIST.length ? LIST[i + 1].t0 : T.dur; if (s.t1 <= s.t0) throw Error('shot order ' + i); });
let cur = null;
const load = s => { if (cur && cur.s === s) return cur; if (cur) cur.S.traverse(o => { if (o.geometry) o.geometry.dispose(); const m = o.material; for (const k of [m].flat()) if (k) { k.dispose(); } }); reseed(11 + s.i * 101); const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(46, LW / LH, .05, 420);
  const K = { S, cam, dur: s.t1 - s.t0, w: (p, n, e) => said(s.l, p, n, e) - s.t0, wl: (l, p, n, e) => said(l, p, n, e) - s.t0, over: null, glitch: 0, fade: 0, flash: 0, shake: 0,
    // camera: keys [[seconds, [x y z], [look at], fov]], eased between, with a little hand-held drift
    cam1: (t, keys, drift = 1) => { let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++; const a = keys[i], b = keys[i + 1] || a, u = a === b ? 0 : ss((t - a[0]) / (b[0] - a[0])), m = j => a[j].map((v, k) => lerp(v, b[j][k], u)), p = m(1), l = m(2), d = .012 * drift, sh = K.shake; cam.position.set(p[0] + Math.sin(t * .9) * d + (hash(t * 91) - .5) * sh, p[1] + Math.sin(t * 1.3 + 1) * d + (hash(t * 57) - .5) * sh, p[2]); cam.fov = lerp(a[3] || 46, b[3] || a[3] || 46, u); cam.updateProjectionMatrix(); cam.lookAt(l[0], l[1], l[2]); } };
  const up = s.f(S, K); return cur = { s, S, cam, K, up }; };
const lo = document.createElement('canvas'), sm = document.createElement('canvas'), cp = document.createElement('canvas'); lo.width = cp.width = LW; lo.height = cp.height = LH; sm.width = LW / 4; sm.height = LH / 4; const x = lo.getContext('2d', { willReadFrequently: true }), y = sm.getContext('2d'), cx = cp.getContext('2d'), o = out.getContext('2d'), B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function picture(K, t) {
  x.filter = 'none'; x.globalAlpha = 1; x.drawImage(rn.domElement, 0, 0); K.over && K.over(x);
  if (K.glitch > 0) { const g = K.glitch, f = Math.floor(t * 12); cx.drawImage(lo, 0, 0); for (let i = 0; i < 9; i++) { const Y = hash(f * 7 + i) * LH, h = 6 + hash(f + i * 3) * 46, d = (hash(f * 3 + i * 5) - .5) * 130 * g; x.drawImage(cp, 0, Y, LW, h, d, Y, LW, h); x.fillStyle = i % 2 ? `rgba(25,224,232,${.5 * g})` : `rgba(255,61,127,${.5 * g})`; x.fillRect(hash(i + f) * LW, Y, 60 + 120 * hash(i * 9 + f), 3 + h * .15); } }
  if (K.fade > 0) { x.fillStyle = `rgba(8,5,16,${clamp(K.fade)})`; x.fillRect(0, 0, LW, LH); } if (K.flash > 0) { x.fillStyle = `rgba(255,248,232,${clamp(K.flash)})`; x.fillRect(0, 0, LW, LH); }
  y.filter = 'brightness(.95) contrast(1.9)'; y.drawImage(lo, 0, 0, sm.width, sm.height); x.save(); x.globalCompositeOperation = 'screen'; x.globalAlpha = .24; x.filter = 'blur(5px)'; x.drawImage(sm, 0, 0, LW, LH); x.restore();
  const im = x.getImageData(0, 0, LW, LH), d = im.data; for (let j = 0, k = 0; j < LH; j++) for (let i = 0; i < LW; i++, k += 4) { const t = (B[(j & 3) * 4 + (i & 3)] / 16 - .5) * 8; for (let c = 0; c < 3; c++) d[k + c] = (clamp((d[k + c] + t) / 255) * 31 + .5 | 0) * 255 / 31; } x.putImageData(im, 0, 0);
  o.imageSmoothingEnabled = true; o.imageSmoothingQuality = 'low'; o.filter = 'saturate(1.08) contrast(1.05)'; o.drawImage(lo, 0, 0, out.width, out.height); o.filter = 'none'; o.fillStyle = 'rgba(0,0,0,.05)'; for (let j = 0; j < out.height; j += 4) o.fillRect(0, j, out.width, 2);
}
function caption(t) { const c = T.caps.find(c => t >= c.t0 && t < c.t1); if (!c) return; const px = 104, pop = .9 + .1 * eo((t - c.t0) / .12); o.save(); o.font = `400 ${px}px "Bangers"`; o.textAlign = 'left'; o.textBaseline = 'alphabetic'; o.lineJoin = 'round'; const sp = 24, ws = c.w.map(w => o.measureText(w[0]).width), W = ws.reduce((a, b) => a + b, 0) + sp * (ws.length - 1), k = Math.min(1, 960 / W) * pop; o.translate(540, 1410); o.scale(k, k); let X = -W / 2; c.w.forEach((w, i) => { const on = t >= w[1] - .04; o.lineWidth = 26; o.strokeStyle = '#1a0f33'; o.strokeText(w[0], X, 5); o.fillStyle = on && (i === c.w.length - 1 || t < c.w[i + 1][1] - .04) ? '#ffd23e' : '#fff'; o.fillText(w[0], X, 0); X += ws[i] + sp; }); o.restore(); }
window.render = t => { t = Math.min(t, T.dur - .001); let s = LIST[0]; for (const k of LIST) if (t >= k.t0 - 1e-6) s = k; const c = load(s), u = t - s.t0; c.K.shake = c.K.glitch = c.K.fade = c.K.flash = 0; c.K.over = null; c.up(u, t); rn.render(c.S, c.cam); picture(c.K, t); if (q.get('cap') !== '0') caption(t); };
window.SHOTS = LIST.map(s => [s.t0, s.t1, s.l]);
// sounds: each shot may list sfx: [[word or seconds, name, gain, line?], …]
for (const s of LIST) for (const [w, n, g = 1, l] of s.o.sfx || []) EV.push({ t: typeof w === 'number' ? (w < 0 ? s.t1 : s.t0) + w : said(l || s.l, w), type: n, g });
await document.fonts.load('78px "Bangers"'); window.READY = true;
