// IN THIS TOWN, the Roblox-style look: 5 s vertical. render(t) is a pure function of time.
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { DECALS, mailbox, pizza, mesh, rbox, M, cl, lerp, sm, rng, TAU } from './kit.js';
import { mayor, kid, pose, tree, hedge as hedgeBlock, P, house, cloud, lamp, plate } from './blox.js';
import { DUR, SPEED, START, CUT, CHUNK, KEY } from './timing.js';
const W = innerWidth, H = innerHeight, qs = new URLSearchParams(location.search), Q = +(qs.get('ss') || 1);
const glc = document.getElementById('gl'), ui = document.getElementById('ui'); ui.width = W; ui.height = H; const g2 = ui.getContext('2d');
const renderer = new THREE.WebGLRenderer({ canvas: glc, antialias: false, preserveDrawingBuffer: true }); renderer.setPixelRatio(1); renderer.setSize(W * Q, H * Q, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = .92;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, W / H, .1, 140); scene.fog = new THREE.Fog('#cfe6f5', 26, 95);
const post = makePost(renderer, scene, cam, W, H, { ssaa: Q, ao: true, aoRadius: .32, aoAmt: .7, aoScale: 1.6 }); { const r = post.dof.ao.render.bind(post.dof.ao); post.dof.ao.render = (...a) => { DECALS.forEach(d => d.visible = false); r(...a); DECALS.forEach(d => d.visible = true); }; }
post.bloom.strength = .16; post.bloom.threshold = 1.1; post.vig.uniforms.amt.value = .22; post.vig.uniforms.sat.value = 1.1; post.vig.uniforms.warm.value = .1;
await Promise.all(['700 40px Fredoka', "40px 'Lilita One'"].map(f => document.fonts.load(f, 'Aa')));
const words = await Promise.all(START.map((s, i) => fetch(`voice/l${i + 1}.json`).then(r => r.json()).then(w => w.map(x => ({ w: x.w, t: s + (x.t - .07) / SPEED, e: s + (x.e - .07) / SPEED })))));
const at = (l, w) => words[l].find(x => x.w.toLowerCase().startsWith(w)).t;

// ---- sky, light ----
const skyM = s => new THREE.ShaderMaterial({ side: 1, depthWrite: false, fog: false, uniforms: { k: { value: s } }, vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `varying vec3 p; uniform float k; void main(){ vec3 d = normalize(p); float h = d.y; vec3 c = mix(vec3(.93,.93,.86), vec3(.42,.72,.95), smoothstep(-.02,.30,h)); c = mix(c, vec3(.16,.45,.86), smoothstep(.25,.9,h)); if (h < -.02) c = mix(c, vec3(.62,.56,.44), smoothstep(-.02,-.2,h)); vec3 s = normalize(vec3(-.55,.62,.55)); float a = max(dot(d,s),0.); c += vec3(1.,.8,.5) * (pow(a, 6.) * .25 + step(.985, a) * k); gl_FragColor = vec4(c, 1.); }` });
const sky = new THREE.Mesh(new THREE.SphereGeometry(120, 48, 32), skyM(0)); scene.add(sky);
{ const es = new THREE.Scene(), e = new THREE.Mesh(new THREE.SphereGeometry(50, 48, 32), skyM(14)); es.add(e); const box = (x, y, z, w, h, v) => { const b = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(v, v, v), side: 2 })); b.position.set(x, y, z); b.lookAt(0, 0, 0); es.add(b); }; box(14, 12, 16, 9, 14, 4); box(-18, 8, -6, 6, 14, 2.5); scene.environment = new THREE.PMREMGenerator(renderer).fromScene(es, .02).texture; scene.environmentIntensity = .62; }
const sun = new THREE.DirectionalLight('#ffe2b4', 3.5); sun.castShadow = true; sun.shadow.mapSize.set(3072, 3072); sun.shadow.radius = 5; sun.shadow.bias = -.0004; sun.shadow.normalBias = .025; scene.add(sun, sun.target);
const rim = new THREE.DirectionalLight('#a9d4ff', 1.1); rim.position.set(6, 5, -7); scene.add(rim);
const aimSun = (x, y, z, r) => { sun.target.position.set(x, y, z); sun.position.set(x - 9, y + 12, z + 10); const c = sun.shadow.camera; c.left = -r; c.right = r; c.top = r; c.bottom = -r; c.near = 1; c.far = 45; c.updateProjectionMatrix(); };

// ---- town ----
const add = (...o) => (scene.add(...o), o[0]), put = (o, x, y, z, ry = 0, s = 1) => { o.position.set(x, y, z); o.rotation.y = ry; o.scale.setScalar(s); return add(o); };
const ground = mesh(new THREE.PlaneGeometry(200, 200), P('#4fae3a', .5), [0, -.05, 0], [-Math.PI / 2, 0, 0]); ground.castShadow = false; add(ground);
const concrete = M.matte('#d9d0c2', .9), road = M.matte('#6a6f7a', .95); add(mesh(new THREE.BoxGeometry(80, .04, 3.6), road, [0, 0, -5.4]), mesh(new THREE.BoxGeometry(80, .1, .22), concrete, [0, .03, -3.5]), mesh(new THREE.BoxGeometry(80, .1, .22), concrete, [0, .03, -7.3]));
for (let i = -12; i < 13; i++) { add(mesh(rbox(1.2, .02, .13, .008), M.matte('#ffe9a8'), [i * 2.4, .026, -5.4])); add(mesh(rbox(1.52, .08, 1.3, .03), concrete, [i * 1.58, .01, -2.7])); add(mesh(rbox(1.52, .08, 1.2, .03), concrete, [i * 1.58, .01, -8.1])); }
[['#ffd7a0', '#b4473a', '#2f7d8c', -10.4], ['#f7efe0', '#4a6c93', '#d8433b', -5.1], ['#a9dbd0', '#a8503f', '#f2a43a', .1], ['#ffc3b4', '#5b5f86', '#3f8f6a', 5.3], ['#c7d9f5', '#b4473a', '#f2c23a', 10.6]].forEach(([wall, roof, door, x], i) => { put(house({ wall, roof, door, seed: i + 3, w: 3.9, h: 2.6 + (i % 2) * .35, rh: 1.5 + (i % 3) * .2 }), x, 0, -12.2 - (i % 2) * .5); for (let k = 0; k < 6; k++) add(mesh(rbox(.75, .05, .5, .02), concrete, [x, .02, -8.9 - k * .2])); });
for (let i = -4; i < 5; i++) put(house({ wall: ['#ffe7b8', '#d5e8f7', '#ffd0c2'][(i + 9) % 3], roof: ['#7a5a76', '#a8503f', '#4a6c93'][(i + 10) % 3], door: '#ffffff', seed: i + 30, w: 4.2, h: 3, flowers: false }), i * 5.4 + 2.6, .4, -21);
[[-7.7, -10.2, 2, 3.3], [-2.55, -10.4, 5, 2.9], [2.75, -10.3, 8, 3.2], [7.9, -10.1, 11, 3], [-5.2, -1.6, 13, 3.1], [5.6, -1.9, 16, 3.3]].forEach(([x, z, s, h]) => put(tree(s, h), x, 0, z, s));
const hedge = M.matte('#4f9a38', .9); [[-3.2, -9.6], [-1.6, -9.6], [1.7, -9.6], [3.5, -9.6], [-6.6, -9.6], [6.7, -9.6]].forEach(([x, z], i) => put(hedgeBlock(1.3), x, .33, z));
{ const fm = P('#ffffff', .5); for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const x = s * (2.7 + i * .42); add(mesh(rbox(.2, .72, .1, .012, 2), fm, [x, .34, -1.6])); if (i < 8) for (const y of [.26, .54]) add(mesh(rbox(.42, .1, .06, .01, 2), fm, [x + s * .21, y, -1.64])); } }
for (const x of [-3.3, 4.1]) put(lamp(), x, 0, -7.7);
const clouds = [[-9, 13, -46, 1], [6, 18, -52, 2], [15, 12, -48, 3], [-19, 20, -55, 4], [1, 25, -60, 5]].map(([x, y, z, s]) => put(cloud(s), x, y, z, 0, 1.9));
const lawn = P('#4fae3a', .5); add(plate(-14.07, 14.1, -2.0 + .1, 8, -.05, lawn), plate(-14.07, 14.1, -11, -8.95, -.05, lawn));

// ---- cast ----
const MA = add(mayor()), KI = add(kid()), PZ = pizza(), MB = add(mailbox()); add(PZ);
const spring = (t, k = 9, w = 17) => t <= 0 ? 0 : 1 - Math.exp(-k * t) * Math.cos(w * t);   // 0 → 1 with overshoot
const dspr = (t, k = 7, w = 20) => t <= 0 ? 0 : Math.exp(-k * t) * Math.sin(w * t);
const blink = (t, ...ts) => Math.max(0, ...ts.map(b => 1 - Math.abs(t - b) / .07));
const say = (l, t) => { for (const w of words[l]) if (t >= w.t - .02 && t < w.e) { const n = Math.max(1, Math.round((w.e - w.t) / .11)), u = (t - w.t) / (w.e - w.t); return .16 + .5 * Math.abs(Math.sin(u * n * Math.PI)) * (/[mpb]/i.test(w.w[0]) && u < .18 ? .1 : 1); } return 0; };
function shot(p, q, fov, o = {}) { cam.fov = fov; cam.position.set(...p); cam.up.set(o.roll || 0, 1, 0); cam.lookAt(...q); cam.updateProjectionMatrix(); const f = o.f || q, d = new THREE.Vector3(...f).sub(cam.position).dot(cam.getWorldDirection(new THREE.Vector3())); post.dof.focus = d; post.dof.aper = (o.ap ?? 60) * .4; post.dof.maxCoc = o.mc ?? 13; }
const mix3 = (a, b, u) => a.map((x, i) => lerp(x, b[i], u)), hh = (t, s) => Math.sin(t * 2.1 + s) * .6 + Math.sin(t * 3.7 + s * 2) * .4;
const T_LIE = at(0, 'lie'), T_BIG = at(0, 'bigger') - .1, T_NEV = at(1, 'never'), T_ONE = CUT[3] + .1;
window.EV = [{ t: T_BIG, type: 'grow' }, { t: T_ONE, type: 'grow2' }];
function world(t) {
  const n = CUT.filter(c => t >= c).length - 1, k = t - CUT[n], u = k / ((CUT[n + 1] || DUR) - CUT[n]), br = Math.sin(t * 3) * .006;
  MA.visible = n < 2; KI.visible = n >= 2; PZ.visible = MB.visible = false;
  if (n === 0) {
    const w = Math.sin(t * 13) * .25; aimSun(0, 1, -2, 7.5); MA.position.set(0, 0, 0); MA.rotation.y = -.16 + .1 * u;
    pose(MA, { s: [1.3, 1.3], y: br, arms: [[.05, .06, .15], [.1, 2.75 + w * .7, 0]], tilt: .06 * Math.sin(t * 5), roll: .02 * Math.sin(t * 5), look: [0, 0], open: .28 + say(0, t) * .4, smile: 1, wide: 1.05, blink: blink(t, .75), brow: .4, eye: 1.08 });
    shot(mix3([1.3, 1.5, 9.4], [.9, 1.55, 8.5], sm(-.2, 1.1, u)), [.06, 1.42, 0], 28, { f: [0, 2, .3], ap: 60 });
  } else if (n === 1) {
    const G = t - T_BIG, on = G > 0, g = on ? spring(G, 7, 15) : 0, s = 1.3 + 1.75 * g, pre = on ? 0 : sm(-.16, -.02, G), sq = on ? -.2 * dspr(G, 8, 15) : -.1 * pre, wob = on ? dspr(G, 4, 13) * .1 : 0;
    aimSun(0, 1.2, 0, 6.5); MA.position.set(0, 0, 0); MA.rotation.y = lerp(.12, -.1, sm(0, .3, G));
    pose(MA, { s: [s, s], sq, y: br + (on ? Math.max(0, dspr(G, 5, 11)) * .12 : 0), roll: wob, lean: -wob * .5, arms: on ? [[.1, 1.75 + wob * 4, .1], [.1, 1.75 - wob * 4, .1]] : [[.05, .06, .15], [.05, .06, .15]], nod: on ? .28 : 0, turn: on ? 0 : .14, look: on ? [0, -.9] : [lerp(-.2, .9, sm(T_LIE, T_LIE + .1, t)), 0], open: on ? .72 : 0, smile: on ? -.25 : .9, wide: on ? .6 : 1, eye: 1.08 + on * .2, brow: on ? .9 : .1, browT: on ? .22 : -.14, browD: on ? 0 : .8, lid: on ? 0 : .32, blink: blink(t, T_LIE - .12) });
    const z = sm(0, .32, G); shot(mix3([.35, 1.95, 5.5], [2.6, 1.75, 10.2], z), mix3([0, 1.95, 0], [0, 1.55, .2], z), lerp(27, 29, z), { f: mix3([0, 2.05, .3], [0, 1.6, .8], z), ap: lerp(50, 60, z), roll: dspr(G, 6, 34) * .01 });
  } else if (n === 2) {
    const v = sm(T_NEV, T_NEV + .15, t), l = at(1, 'lie'), away = sm(l + .02, l + .14, t); aimSun(0, 1.2, 0, 5); KI.position.set(0, 0, 0); KI.rotation.y = -.14 + .06 * u;
    pose(KI, { y: br, arms: [[.05, .05, .12], [.1, 2.95 + .05 * Math.sin(k * 9), 0]], tilt: .06 * Math.sin(k * 5), turn: -.1 * v * Math.sin((t - T_NEV) * 13) * (1 - away) - away * .16, look: [away * .95, away * .1], open: say(1, t), smile: .95 - away * .3, wide: 1 - away * .2, brow: .1, browT: .1, blink: blink(t, CUT[2] + .42), eye: 1.08 });
    shot(mix3([.8, 1.9, 7.2], [.5, 1.95, 6.4], sm(-.1, 1.1, u)), [.14, 1.56, 0], 27, { f: [0, 2, .3], ap: 40 });
  } else {
    const G = t - T_ONE, on = G > 0, g = on ? spring(G, 7, 14) : 0, s = 1 + 2.2 * g, pre = on ? 0 : sm(-.1, 0, G), sq = on ? -.2 * dspr(G, 7, 14) : -.1 * pre, wob = on ? dspr(G, 3.6, 12) * .12 : 0, end = sm(T_ONE + .5, T_ONE + .66, t);
    aimSun(0, 1.2, 0, 6.5); KI.position.set(0, 0, 0); KI.rotation.y = lerp(-.14, .1, sm(0, .3, G));
    pose(KI, { s: [s, s], sq, y: br + (on ? Math.max(0, dspr(G, 5, 11)) * .12 : 0), roll: wob, lean: -wob * .5, arms: on ? [[.1, lerp(1.9, .55, end) + wob * 4, .1], [.1, lerp(1.9, .55, end) - wob * 4, .1]] : [[.05, .05, .1], [.05, .05, .1]], nod: on ? lerp(.28, 0, end) : 0, look: on ? [0, lerp(-.9, 0, end)] : [.9, 0], open: on ? lerp(.75, 0, end) : 0, smile: on ? lerp(-.2, .9, end) : .5, wide: on ? lerp(.62, 1, end) : .8, eye: lerp(on ? 1.28 : 1.08, 1.08, end), brow: on ? lerp(.7, 0, end) : 0, browT: on ? .22 : 0, tilt: end * .1, blink: blink(t, T_ONE + .5) });
    const z = sm(-.02, .32, G); shot(mix3([-.3, 1.7, 7.2], [-2.4, 1.6, 11], z), mix3([0, 1.35, 0], [0, 1.6, .2], z), lerp(27, 28.5, z), { f: mix3([0, 1.9, .3], [0, 1.7, .8], z), ap: 60, roll: dspr(G, 6, 34) * .012 });
  }
}
function captions(t) {
  g2.clearRect(0, 0, W, H); const S = W / 1080;
  for (let l = 0; l < words.length; l++) { let i = 0; for (const c of CHUNK[l]) { const ws = words[l].slice(i, i + c), nx = words[l][i + c]; i += c; if (!ws.length) continue; const a = ws[0].t, b = nx ? nx.t : l < words.length - 1 ? Math.min(START[l + 1], ws.at(-1).e + .3) : ws.at(-1).e + .35; const cut = CUT.find(x => x > a + .12) ?? DUR; if (t < a || t >= Math.min(b, cut)) continue;
      const p = cl((t - a) / .12), sc = p < 1 ? 1.16 - .16 * p + .05 * Math.sin(p * Math.PI) : 1; g2.save(); g2.translate(W / 2, H * .775); g2.scale(sc * S, sc * S); g2.font = "104px 'Lilita One'"; g2.textBaseline = 'middle'; g2.lineJoin = 'round'; const tx = ws.map(w => ({ s: w.w.toUpperCase() + (/^me$/i.test(w.w) ? '?' : ''), k: KEY.includes(w.w.toLowerCase()) })), sp = 26, ww = tx.map(o => g2.measureText(o.s).width), tot = ww.reduce((x, y) => x + y, 0) + sp * (tx.length - 1); const f = Math.min(1, 940 / tot); g2.scale(f, f); let x = -tot / 2;
      for (const pass of [0, 1]) { x = -tot / 2; tx.forEach((o, j) => { if (!pass) { g2.shadowColor = 'rgba(0,0,0,.35)'; g2.shadowBlur = 18; g2.shadowOffsetY = 9 * S; g2.strokeStyle = '#1b1420'; g2.lineWidth = 24; g2.strokeText(o.s, x, 0); } else { g2.shadowColor = 'transparent'; const q = g2.createLinearGradient(0, -45, 0, 45); q.addColorStop(0, o.k ? '#fff07a' : '#ffffff'); q.addColorStop(1, o.k ? '#ffb81f' : '#e9eefc'); g2.fillStyle = q; g2.fillText(o.s, x, 0); } x += ww[j] + sp; }); }
      g2.restore(); return; } }
}
window.DUR = DUR; window.render = t => { t = Math.min(t, DUR - 1e-3); world(t); captions(t); post.composer.render(); };
window.render(0); window.READY = true;
