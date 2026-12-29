// Fable's YouTube art: window.banner() 2560x1440, window.pfp() 1024x1024. Same map, faces and Fable pictures as the Shorts.
import * as M from '../engine/map.js'; import { kit } from '../engine/kit.js'; import { make } from '../engine/map3d.js';
const { W, H, ST } = M, cv = document.getElementById('c'), G = cv.getContext('2d', { alpha: false }); cv.width = W; cv.height = H; M.setG(G);
await document.fonts.load('40px Lil', 'A0'); await M.load(); M.use3d(make(M));
const K = kit({ M, at: () => 0, D: 60, open: () => 0 }), img = {}; for (const m of ['happy_40', 'happy_85', 'happy_0']) { img[m] = new Image(); img[m].src = new URL(`../assets/${m}.png`, import.meta.url); await img[m].decode(); }
const otter = (g, i, x, y, h, rot = 0, line = 0) => { const w = h / 1.2, o = document.createElement('canvas'); o.width = o.height = 2 * h; const q = o.getContext('2d'); q.translate(h, h); q.rotate(rot); if (line) for (let a = 0; a < 48; a++) q.drawImage(i, -w / 2 + Math.cos(a / 48 * 6.2832) * line, -h / 2 + Math.sin(a / 48 * 6.2832) * line, w, h); if (line) { q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#fffaf0'; q.fillRect(0, 0, 2 * h, 2 * h); q.globalCompositeOperation = 'source-over'; q.translate(h, h); q.rotate(rot); } q.drawImage(i, -w / 2, -h / 2, w, h); g.drawImage(o, x - h, y - h); };
window.banner = () => { const t = 5; G.setTransform(1, 0, 0, 1, 0, 0); M.setCam(-96, 38.6, 2.05); M.base(t);
  const up = { TX: 1, CA: 1, FL: 1, NY: 1, CO: 1, MI: 1 }; K.states(t, Object.fromEntries(Object.keys(up).map(k => [k, { up: 1 }]))); const moods = ['happy', 'happy', 'smug', 'happy', 'shock'];
  const bare = id => { const [x, y] = M.scr(ST[id].c, 9); return !(x > 640 && x < 1150 && y > 540 && y < 1060) && !(x > 1080 && x < 1880 && y > 470 && y < 905); };   // no half-hidden faces behind Fable or the name
  K.faces(t, id => bare(id) && ({ mood: moods[(id.charCodeAt(0) * 3 + id.charCodeAt(1)) % 5], s: 1.12, look: M.cl ? [M.cl((M.P(-96, 38)[0] - ST[id].c[0]) / 160, -1, 1), M.cl((M.P(-96, 38)[1] - ST[id].c[1]) / 110, -1, 1)] : [0, 0] }));
  M.flush(); M.light('day', 'day', 1);
  M.text('FABLE', 1450, 640, 210, '#ffd83d', { rot: -.02 }); M.text('THE OTTER', 1450, 800, 118, '#fffaf0', { rot: -.02 });
  otter(G, img.happy_40, 905, 735, 640, 0, 7); };
window.pfp = () => { const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d'), b = g.createRadialGradient(512, 420, 60, 512, 512, 760); b.addColorStop(0, '#6cc9f7'); b.addColorStop(1, '#1667b5'); g.fillStyle = b; g.fillRect(0, 0, 1024, 1024);
  otter(g, img.happy_40, 535, 815, 2240, 0, 16); return c.toDataURL('image/png'); };
window.render = () => {}; window.READY = true;
