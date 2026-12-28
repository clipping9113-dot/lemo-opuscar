// Scene kit shared by every new episode: camera, faces, labels, hills, weather, and the list-of-shots player.
export function kit({ M, at, D, open }) {
  const { cl, sm, pop, wob, mix, W, H, ST, P, scr, text } = M, G = document.getElementById('c').getContext('2d');
  const all = Object.values(ST).filter(s => s.id), at3 = {}, drift = c => M.setCam(...c);
  const big = (s, x, y, t, a, z = 170, c = '#ffd83d', till = 1e9) => { if (t >= a && t < till) text(s, x, y, Math.min(z, z * 960 / M.tw(s, z)), c, { k: pop((t - a) / .18), rot: -.03 }); };
  const glance = (id, to, n = 60) => [cl((ST[to].c[0] - ST[id].c[0]) / n, -1, 1), cl((ST[to].c[1] - ST[id].c[1]) / n, -1, 1)];
  const states = (t, o = {}) => { for (const k in at3) delete at3[k]; M.states(t, o); };
  const hills = (t, h, opt = {}) => { for (const id in h) at3[id] = M.mount(id, h[id], opt[id] || opt._ || {}); };   // faces then sit on the mountains
  const faces = (t, f) => { for (const s of all) { if (!M.shown(s)) continue; const o = typeof f === 'function' ? f(s.id) : f[s.id] || f._ || 0; if (!o) continue; const m = at3[s.id], [x, y] = m ? scr(m[0], m[1]) : scr(s.c, M.D3?.top(s.id)), r = s.r * M.cam.z; if (r < 13 || x < -150 || x > W + 150 || y < -150 || y > H + 150 || (t < 2.1 && y < 500)) continue; M.face(x + (o.dx || 0), y + (o.dy || 0), Math.min(r, 96) * (o.s || 1) * (m?.[2] ?? 1), t, { seed: s.c[0], ...o }); } };
  const snow = (t, a, n = 70, x0 = 0, x1 = W, y1 = 1150) => { if (t < a) return; M.flush(); for (let i = 0; i < n; i++) { const v = 260 + (i * 37) % 160, h = k => (Math.sin(i * k) * 43758.5453 % 1 + 1) % 1, y = ((h(12.9898) * (y1 + 80) + t * v) % (y1 + 80)) - 40, x = x0 + h(78.233) * (x1 - x0) + wob(t, .5, i) * 26; if (y > (t - a) * 900) continue; G.fillStyle = '#fff'; G.strokeStyle = 'rgba(36,23,38,.55)'; G.lineWidth = 3; G.beginPath(); G.arc(x, y, 6 + i % 5 * 2, 0, 7); G.fill(); G.stroke(); } };
  const confetti = (t, a) => { M.flush(); for (let i = 0; i < 60; i++) { const q = (t - a) * (.5 + (i % 5) * .12), x = ((Math.sin(i * 78.233) * 43758.5453 % 1 + 1) % 1) * W + wob(t, .6, i) * 30, y = -60 + q * 900 - ((Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1) * 520; if (y > 760 || y < -40) continue; G.save(); G.translate(x, y); G.rotate(t * 4 + i); G.fillStyle = ['#ffd83d', '#f0433f', '#59c9b5', '#fffaf0', '#b79af0'][i % 5]; G.fillRect(-11, -7, 22, 14); G.restore(); } };
  // shots: [line id or time, draw(t, u)]; fable: [time, pose or 0, x, height]
  const episode = (S, F, extra = {}) => { S = S.map(([a, f]) => [typeof a === 'string' ? Math.max(0, at(a) - .04) : a, f]).map((s, i) => i ? s : [0, s[1]]); return { shots: S.map(s => s[0]), ...extra,
    at: (i, t) => { const e = S[i + 1]?.[0] ?? D; S[i][1](t, cl((t - S[i][0]) / (e - S[i][0]))); }, draw(t) { this.at(S.findLastIndex(s => t >= s[0]), t); },
    fable: t => { const i = F.findLastIndex(f => t >= f[0]), f = F[i]; if (!f[1]) { const p = F[i - 1]; return p?.[1] ? { m: p[1], x: p[2], h: p[3], k: 1 - (t - f[0]) / .14 } : null; } return { m: f[1], x: f[2], h: f[3], k: i === 0 || F[i - 1]?.[1] ? 1 : (t - f[0]) / .22 }; } }; };
  return { G, all, drift, big, glance, states, hills, faces, snow, confetti, episode, ink: f => { G.save(); G.lineJoin = G.lineCap = 'round'; G.strokeStyle = '#241726'; G.lineWidth = 9; f(G); G.restore(); } };
}
