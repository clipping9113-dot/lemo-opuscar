// Magic Map ep 2: ?part=p1&cut=long. Loads the timing, runs the part's shots, draws the captions.
import { W, H, TALL, qs, frame } from './stage.js'; import { cl } from '../kit.js';
const part = qs.get('part') || 'p1', cut = qs.get('cut') || (TALL ? 'short' : 'long'), base = `../build/${part}-${cut}/`, J = f => fetch(new URL(base + f, import.meta.url)).then(r => r.json());
const [T, Mo] = await Promise.all([J('timing.json'), J('mouth.json')]); await Promise.all(["40px 'Lilita One'"].map(f => document.fonts.load(f, 'Aa')));
const bare = s => s.toLowerCase().replace(/[^a-z0-9']/g, ''), ln = id => T.lines.find(l => l.id === id);
export const at = (id, w, n = 0) => w == null ? ln(id).t : (ln(id).words.filter(x => bare(x.w) === bare(w))[n] ?? (() => { throw Error(`no word ${w} #${n} in ${id}`); })()).t, has = id => !!ln(id), endOf = id => ln(id).e, DUR = T.duration;
export const voice = t => { const i = Math.max(0, Math.min(Mo.o.length - 1, Math.floor(t * 60))); return { open: Mo.o[i] || 0, shape: Mo.s[i] || 'a' }; };
const film = await (await import(`../ep2/${part}.js`)).default({ at, has, endOf, DUR, voice });
const ui = document.getElementById('ui'), g = ui.getContext('2d'); ui.width = W; ui.height = H; const Sx = TALL ? W / 1080 : H / 1080;
const KEY = /^(sahara|desert|amazon|hippos?|water|dust|phosphorus|map|whale|legs|green|earth|glass|gasp)$/, caps = []; for (const l of T.lines) { let c = []; const push = () => { if (c.length) caps.push(c); c = []; }; for (const w of l.words) { c.push(w); const n = c.map(x => x.w).join(' ').length; if (/[.!?,]$/.test(w.w) && (n > 7 || /[.!?]$/.test(w.w)) || c.length >= (TALL ? 3 : 5) || n > (TALL ? 15 : 26)) push(); } push(); }
function captions(t) {
  g.clearRect(0, 0, W, H); const i = caps.findIndex((c, i) => t >= c[0].t - .04 && t < Math.min(caps[i + 1]?.[0].t - .04 || 1e9, c.at(-1).e + .22)); if (i < 0) return; const c = caps[i], p = cl((t - c[0].t + .04) / .13), sc = p < 1 ? 1.14 - .14 * p + .05 * Math.sin(p * Math.PI) : 1, fs = TALL ? 104 : 74, tx = c.map(w => ({ s: w.w.toUpperCase(), k: KEY.test(bare(w.w)) }));
  g.save(); g.translate(W / 2, H * (TALL ? .745 : .905)); g.scale(sc * Sx, sc * Sx); g.font = `${fs}px 'Lilita One'`; g.textBaseline = 'middle'; g.lineJoin = 'round'; const sp = fs * .26, ww = tx.map(o => g.measureText(o.s).width), tot = ww.reduce((a, b) => a + b, 0) + sp * (tx.length - 1), f = Math.min(1, (TALL ? 940 : 1640) / tot); g.scale(f, f);
  for (const pass of [0, 1]) { let x = -tot / 2; tx.forEach((o, j) => { if (!pass) { g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 16; g.shadowOffsetY = 7; g.strokeStyle = '#1b1420'; g.lineWidth = fs * .23; g.strokeText(o.s, x, 0); } else { g.shadowColor = 'transparent'; const q = g.createLinearGradient(0, -fs * .43, 0, fs * .43); q.addColorStop(0, o.k ? '#fff07a' : '#fff'); q.addColorStop(1, o.k ? '#ffb81f' : '#e9eefc'); g.fillStyle = q; g.fillText(o.s, x, 0); } x += ww[j] + sp; }); } g.restore();
}
window.STG = await import("./stage.js"); window.WLD = await import("./world.js"); window.DUR = DUR; window.render = t => { t = Math.min(t, DUR - 1e-3); film(t); captions(t); frame(); }; window.render(0); window.READY = true;
