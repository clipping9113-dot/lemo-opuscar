// The film runner: reads the story's script + word times, plays its shots, adds page texture, hook and captions.
import { W, H, C, setCtx, ctx, makePaper, text, rect, shape, cut, lerp, cl, sm, back, line, FX, FY } from './ink.js';
const q = new URLSearchParams(location.search), story = q.get('story') || document.documentElement.dataset.story, base = `../../stories/${story}`, here = new URL('.', import.meta.url);
const get = p => fetch(new URL(p, here)).then(r => r.json()); const [cfg, T] = await Promise.all([get(`../stories/${story}/script.json`), get(`../build/${story}/timing.json`)]);
const cv = document.getElementById('c'), G = cv.getContext('2d', { alpha: false }); cv.width = W; cv.height = H;
await Promise.all([document.fonts.load('800 80px "Grenze Gotisch"', 'Aa?'), document.fonts.load('900 80px "Alegreya Sans"', 'Aa?')]);
const { paper, wear } = makePaper(), bare = w => w.toLowerCase().replace(/[^a-z0-9']/g, '');
// when(line id, word, nth) → the second that word is spoken
export const when = (id, w, n = 0) => { const L = T.lines.find(l => l.id === id); if (!L) throw Error(`no line "${id}"`); if (!w) return L.t; const m = L.words.filter(x => bare(x.w) === bare(w)); if (!m[n]) throw Error(`"${w}" is not in line "${id}"`); return m[n].t; };
const { shots } = await import(`../stories/${story}/scenes.js`); const S = shots(when, T.duration).sort((a, b) => a.at - b.at); S[0].at = 0;

// ---- captions: 2 to 4 words, never across a sentence, broken at commas where possible ----
const SIZE = 94, MAXW = 800, CX = 478, CY = 1392; G.font = `900 ${SIZE}px "Alegreya Sans"`; const wid = s => G.measureText(s).width;
export const chunks = []; for (const l of T.lines) { const n = Math.max(...l.words.map(w => w.s)) + 1; for (let s = 0; s < n; s++) { const ws = l.words.filter(w => w.s === s), best = [0], from = [0]; for (let j = 1; j <= ws.length; j++) { best[j] = 1e9; for (let k = 1; k <= Math.min(4, j); k++) { const g = ws.slice(j - k, j), tw = wid(g.map(w => w.w).join(' ')); let c = best[j - k] + (k === 1 ? 60 : k === 2 ? 3 : k === 3 ? 0 : 2) + (tw > MAXW ? 40 + (tw - MAXW) / 4 : 0); if (!/[,.?!:]$/.test(ws[j - 1].w)) c += /^(a|an|the|of|to|in|on|and|or|its|as|by|that|at|were|was|had|so)$/i.test(ws[j - 1].w) ? 9 : 4; c += g.slice(0, -1).filter(w => /[,:]$/.test(w.w)).length * 7; if (c < best[j]) { best[j] = c; from[j] = j - k; } } } const cutAt = []; for (let j = ws.length; j > 0; j = from[j]) cutAt.unshift([from[j], j]); for (const [a, b] of cutAt) chunks.push({ words: ws.slice(a, b) }); } }
chunks.forEach((c, i) => { c.t = Math.max(0, c.words[0].t - .04); const nx = chunks[i + 1]; c.e = Math.min(c.words.at(-1).e + .35, nx ? nx.words[0].t - .04 : T.duration - .15); });
function captions(t) { const c = chunks.find(c => t >= c.t && t < c.e); if (!c) return; const g = ctx(); g.font = `900 ${SIZE}px "Alegreya Sans"`; const full = wid(c.words.map(w => w.w).join(" ")) + 15 * (c.words.length - 1), k = Math.min(1, MAXW / full), size = SIZE * k, pop = back((t - c.t) / .14), sp = (wid(' ') + 15) * k, f = { font: 'Alegreya Sans', weight: 900 };
  g.save(); g.translate(CX, CY); g.scale(.9 + .1 * pop, .9 + .1 * pop); g.font = `900 ${size}px "Alegreya Sans"`; const ww = c.words.map(w => wid(w.w)); let x = -(ww.reduce((a, b) => a + b, 0) + sp * (ww.length - 1)) / 2, act = 0; c.words.forEach((w, i) => { if (t >= w.t - .03) act = i; }); const xs = ww.map(w => { const a = x; x += w + sp; return a; });
  c.words.forEach((w, i) => { if (i !== act) text(w.w, xs[i] + ww[i] / 2, 0, size, { ...f, color: '#fff6df', stroke: size * .24 }); });
  const a = act, bx = xs[a] - 13, bw = ww[a] + 26; g.fillStyle = C.ink; g.beginPath(); g.roundRect(bx - 6, -size * .78 - 6, bw + 12, size * 1.08 + 12, 12); g.fill(); g.fillStyle = '#b3201a'; g.beginPath(); g.roundRect(bx, -size * .78, bw, size * 1.08, 9); g.fill(); text(c.words[a].w, xs[a] + ww[a] / 2, 0, size, { ...f, color: '#fff6df' }); g.restore(); }
function hook(t) { const h = cfg.hook; if (!h || t >= h.until) return; const k = 1 - sm(h.until - .14, h.until, t), g = ctx(); g.save(); g.globalAlpha = k; h.text.forEach((s, i) => { const size = 138, y = 400 + i * 122; text(s, CX, y, size, { stroke: 34, color: i ? '#fff6df' : '#fff6df', strokeColor: C.ink }); text(s, CX, y, size, { color: i ? '#fff6df' : '#fff6df' }); }); g.restore(); }

window.DUR = T.duration; window.SHOTS = S.map((s, i) => ({ name: s.name, at: s.at, end: S[i + 1]?.at ?? T.duration })); window.CHUNKS = chunks.map(c => ({ t: c.t, e: c.e, w: c.words.map(w => w.w).join(' ') }));
window.render = t => {
  t = Math.min(t, T.duration - 1e-3); const i = S.findLastIndex(s => t >= s.at), s = S[Math.max(0, i)], end = S[i + 1]?.at ?? T.duration, k = t - s.at, u = k / (end - s.at); setCtx(G, t);
  const pal = { ...C }; if (s.night) { C.ink = '#ecdfbf'; C.paper = '#17100c'; C.skin = '#2a1c14'; }   // the block printed in reverse
  G.setTransform(1, 0, 0, 1, 0, 0); G.fillStyle = C.paper; G.fillRect(0, 0, W, H); G.save(); const pop = i > 0 ? 1.035 - .035 * back(k / .22) : 1; G.translate(FX, FY); G.scale(pop, pop); G.translate(-FX, -FY); s.draw({ t, k, u, len: end - s.at }); G.restore(); Object.assign(C, pal);
  // page edge: bare paper margin with a cut rule
  G.fillStyle = C.paper; const m = 20; for (const [x, y, w, h] of [[0, 0, W, m], [0, H - m, W, m], [0, 0, m, H], [W - m, 0, m, H]]) G.fillRect(x, y, w, h); G.strokeStyle = C.ink; G.lineWidth = 9; G.strokeRect(m + 3, m + 3, W - m * 2 - 6, H - m * 2 - 6); G.lineWidth = 3; G.strokeRect(m + 15, m + 15, W - m * 2 - 30, H - m * 2 - 30);
  G.drawImage(wear, 0, 0); G.globalCompositeOperation = 'multiply'; G.drawImage(paper, 0, 0); G.globalCompositeOperation = 'source-over'; hook(t); captions(t);
};
window.render(0); window.READY = true;
