// The magic map: about 2,500 land blocks cut from real country shapes, on a wooden table. State in, picture out.
import * as THREE from 'three';
import { mesh, rbox, cl, lerp, sm, TAU } from '../kit.js'; import { S } from './fable3d.js';
const G = await fetch(new URL('../ep2/mapgrid.json', import.meta.url)).then(r => r.json());
export const CELL = .05, MW = G.nx * CELL, MD = G.ny * CELL, TOP = 1.0;
export const ll = (lon, lat, y = 0) => [((lon - G.x0) / G.st - G.nx / 2) * CELL, TOP + .08 + y, ((G.y1 - lat) / G.st - G.ny / 2) * CELL];
const h2 = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); }, C = c => new THREE.Color(c);
const COL = { S: ['#f3c566', '#eab650', '#f8d27c'], s: ['#d9c257', '#c6bd50', '#e0c65f'], a: ['#edbf6b', '#e2b05a', '#f0c878'], A: ['#1f9a4a', '#178540', '#2bab55'], g: ['#7cc64f', '#6bb844', '#8ad05b'], n: ['#f3f7fa', '#e4eef5', '#ffffff'] };
for (const k in COL) COL[k] = COL[k].map(C); const GREEN = ['#58c03c', '#4bb033', '#69cd48'].map(C), WATER = ['#2f9fe8', '#3fb0f2', '#56c2fa'].map(C), BROWN = ['#9a6a34', '#87592a', '#a97a40'].map(C), LAKE = C('#2b9be6');
const SEA = C('#2f7fd0');
export function makeMap() {
  const g = new THREE.Group(), cells = []; G.rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') cells.push({ c, i, j, x: (i + .5 - G.nx / 2) * CELL, z: (j + .5 - G.ny / 2) * CELL, r: h2(i, j), v: Math.floor(h2(j, i) * 3) }); }));
  const wood = S('#8d5530', .55), dark = S('#6a3c22', .6), gold = S('#ffc93c', .3);
  g.add(mesh(rbox(MW + .7, .14, MD + .6, .04, 3), wood, [0, TOP - .07, 0]), mesh(rbox(MW + .2, .05, MD + .2, .02, 2), gold, [0, TOP + .015, 0])); const sea = mesh(new THREE.BoxGeometry(MW + .08, .05, MD + .08), S(SEA, .55), [0, TOP + .035, 0]); g.add(sea);
  for (const a of [-1, 1]) for (const b of [-1, 1]) g.add(mesh(rbox(.24, TOP, .24, .03, 2), dark, [a * (MW / 2 + .15), TOP / 2 - .05, b * (MD / 2 + .1)]));
  const n = cells.length, body = new THREE.InstancedMesh(rbox(CELL * .97, .12, CELL * .97, .007, 1), new THREE.MeshStandardMaterial({ roughness: .45 }), n), stud = new THREE.InstancedMesh(new THREE.CylinderGeometry(CELL * .28, CELL * .28, .014, 10), new THREE.MeshStandardMaterial({ roughness: .45 }), n);
  for (const m of [body, stud]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; g.add(m); }
  const o = new THREE.Object3D(), k = new THREE.Color();
  /* dried 0..1.6: sand returns from the edges inwards. st: spill {lon, lat, r (map units), h}, green 0..1, brown 0..1 (Amazon), glowS 0..1, t */
  g.userData.set = (st = {}) => {
    const t = st.t || 0, sp = st.spill, [sx, , sz] = sp ? ll(sp.lon, sp.lat) : [0, 0, 0], am = ll(-60, -4);
    cells.forEach((q, i) => {
      let y = q.c === 'n' ? .012 : q.c === 'S' ? .004 + q.r * .012 : q.c === 'A' ? .02 + q.r * .03 : .006 + q.r * .01; k.copy(COL[q.c][q.v]); const dry = q.c === 'S' || q.c === 's' && q.r > .35;
      if (sp && dry) { const d = Math.hypot(q.x - sx, (q.z - sz) * 1.25) - (q.r - .5) * .16 - .05 * Math.sin(Math.atan2(q.z - sz, q.x - sx) * 5), u = sp.r - d; if (u > 0) { const e = Math.min(1, u / .05), crest = Math.exp(-u * 9); k.lerp(WATER[(q.v + Math.floor(t * 5 + q.r * 7)) % 3], e); if (crest > .55) k.lerp(C('#e9f8ff'), (crest - .55) * 1.6); y += .012 * e + crest * .085 + Math.sin(t * 9 - d * 26 + q.r * 2) * .009 * e; } }
      if (st.green && dry && !(st.dried > (Math.hypot(q.x - ll(8, 23)[0], q.z - ll(8, 23)[2]) * .62 + q.r * .12 - 1.35) * -1)) { const lake = Math.sin(q.x * 9 + 1) * Math.cos(q.z * 11 + .6) > .55, e = cl(st.green * 1.6 - q.r * .6); k.lerp(lake ? LAKE : GREEN[q.v], e); y += lake ? -.012 * e : .018 * q.r * e; }
      if (st.brown && q.c === 'A') { const d = Math.hypot(q.x - am[0], q.z - am[2]) + q.r * .08, e = cl((st.brown * .75 - d) * 14); k.lerp(BROWN[q.v], e); y -= .022 * e; }
      o.position.set(q.x, TOP + .06 + y, q.z); o.updateMatrix(); body.setMatrixAt(i, o.matrix); body.setColorAt(i, k); o.position.y += .066; o.updateMatrix(); stud.setMatrixAt(i, o.matrix); stud.setColorAt(i, k);
    }); for (const m of [body, stud]) { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; }
  };
  return g;
}
