// Part 1: The Spill (look test: the opening line)
import * as THREE from 'three';
import { TALL, shot, light, mix3, add, scene, sky } from '../engine/stage.js'; import { fable, pose, glass, S } from '../engine/fable3d.js'; import { makeMap, ll } from '../engine/map3d.js'; import { study, desert } from '../engine/sets3d.js';
import { mesh, cl, lerp, sm } from '../kit.js'; import { cloud } from '../blox.js';
export const spring = (t, k = 8, w = 16) => t <= 0 ? 0 : 1 - Math.exp(-k * t) * Math.cos(w * t), dspr = (t, k = 6, w = 18) => t <= 0 ? 0 : Math.exp(-k * t) * Math.sin(w * t);
export const blink = (t, extra = []) => { let b = 0; for (let i = Math.floor(t / 2.6) - 1; i < t / 2.6 + 1; i++) b = Math.max(b, 1 - Math.abs(t - (i * 2.6 + ((Math.sin(i * 7.3) + 1) * .7))) / .08); for (const e of extra) b = Math.max(b, 1 - Math.abs(t - e) / .08); return cl(b * 1.4); };
export default async ({ at, voice, endOf }) => {
  const F = add(fable()), MP = add(makeMap()), ST = add(study()), DS = add(desert()), GL = glass(1), GH = glass(.0), clouds = [[-14, 11, -42, 1], [5, 15, -50, 2], [20, 11, -44, 3], [-26, 15, -52, 4]].map(([x, y, z, s]) => { const c = cloud(s); c.position.set(x, y, z); c.scale.setScalar(2.2); return add(c); });
  add(GL); F.userData.R.arms[1].hand.add(GH); const dn = 170, drops = new THREE.InstancedMesh(new THREE.BoxGeometry(.045, .045, .045), new THREE.MeshStandardMaterial({ color: '#49b6f5', roughness: .12 }), dn), O = new THREE.Object3D(); drops.frustumCulled = false; drops.castShadow = true; add(drops);
  const T1 = at('hook', 'biggest') - .08, T2 = at('hook', 'with') - .1, T3 = endOf('hook') && at('hook', 'and') - .62, TW = at('hook', "wasn't"), sp = ll(6, 24), study_ = v => { for (const o of [F, MP, ST]) o.visible = v; };
  return t => {
    GL.visible = drops.visible = GH.visible = false; const v = voice(t);
    const field = t >= T1 && t < T2; study_(!field); DS.visible = field; sky.visible = true; clouds.forEach((c, i) => { c.visible = field; c.position.x += 0; });
    if (t < T1) {   // the glass goes over, right above the Sahara
      const u = t / T1, k = t * .62; light([sp[0], 1, sp[2]], 3.2, { dir: [-4, 8, 4], env: .62 }); MP.userData.set({ t, spill: { lon: 6, lat: 24, r: .05 + 1.15 * Math.pow(cl(t / (T1 + .5)), 1.25) } }); F.position.set(0, 0, -2.0); F.visible = false; ST.visible = true;
      GL.visible = drops.visible = true; const gx = sp[0] + .34, gy = 2.05, gz = sp[2] - .04; GL.position.set(gx, gy, gz); GL.rotation.set(.1, 0, 1.75 + .25 * sm(0, T1, t)); GL.scale.setScalar(1.35); GL.userData.water.visible = t < .35;
      for (let i = 0; i < dn; i++) { const r = (i * .6180339) % 1, r2 = (i * .3819 + .3) % 1, ph = ((k * 2.1 + i / dn) % 1), y0 = gy - .02, y = y0 - ph * ph * (y0 - 1.12), w = .05 + ph * .05; O.position.set(gx - .44 - ph * .02 + (r - .5) * w * 1.6 + (1 - ph) * .1, y, gz + (r2 - .5) * w * 1.6); O.rotation.set(r * 6 + t * 3, r2 * 6, t * 2 + r); O.scale.setScalar((.7 + r * .7) * (1 - .3 * ph)); O.updateMatrix(); drops.setMatrixAt(i, O.matrix); } drops.instanceMatrix.needsUpdate = true;
      const z = TALL ? 1.25 : 1; shot(mix3([sp[0] - .5, 2.75, sp[2] + 2.5 * z], [sp[0] - .15, 2.45, sp[2] + 2.15 * z], sm(0, 1, u)), [sp[0] - .02, 1.33, sp[2] - .05], 40, { f: [sp[0], 1.2, sp[2]], ap: 22, mc: 7 });
    } else if (field) {   // the real Sahara: a wall of water, then green
      const u = (t - T1) / (T2 - T1), z = 1; light([0, 0, -3], 17, { dir: [-9, 13, 9], env: .6 }); DS.userData.set(lerp(-9, 13.5, Math.pow(u, .85)), t); shot(mix3([1.5, 6.2, 15.5], [2.4, 5.2, 13.2], u), mix3([.6, .6, -4], [1.6, .9, -4], u), TALL ? 50 : 34);
    } else {
      const g = t >= T3, k = t - T2, G = t - T3; light([0, 1.2, 0], 5.2, { dir: [-5, 8, 8], sun: 3.0, env: .5, rim: 1.5, glow: 7, glowAt: [1.35, 2.5, -2.0] }); MP.userData.set({ t, spill: { lon: 6, lat: 24, r: 1.3 } }); F.position.set(.0, 0, -2.0); F.rotation.y = 0; GH.visible = true; GH.position.set(0, .02, .17); GH.scale.setScalar(1.25);
      if (!g) { const s = spring(k + .12, 9, 13), up = sm(at('hook', 'glass') - .45, at('hook', 'glass') - .1, t); pose(F, { y: -.1 * (1 - s), arms: [[.35, .1], [1.55 + .5 * up, -.24]], roll: .035 * Math.sin(t * 3.2), tilt: -.09 * up + .04, turn: .22 * (1 - up) - .06, nod: .1, look: [lerp(.1, -.75, up * (1 - sm(.95, 1.1, k))), lerp(-.3, .15, up)], blink: blink(t, [T2 + .3]), brow: .35, browT: .38, smile: -.15, eye: 1, open: v.open, shape: v.shape, ear: -.12 }, t); GH.rotation.x = 1.55 + .5 * up;
        shot(mix3([.6, 2.5, TALL ? 4.5 : 2.6], [.4, 2.45, TALL ? 4.1 : 2.3], sm(0, 1.4, k)), [.02, TALL ? 1.62 : 1.78, -1.9], TALL ? 34 : 36, { f: [0, 2, -1.7], ap: 26, mc: 6 }); }
      else { const s = spring(G, 9, 15), gasp = 1 - sm(.42, .62, G), sh = sm(TW - .35, TW, t); pose(F, { hop: .05 * Math.max(0, dspr(G, 5, 12)), sq: .06 * dspr(G, 7, 16), arms: [[lerp(2.45, .5, sh) * s, lerp(-.62, .1, sh)], [lerp(2.3, 2.1, sh) * s, lerp(-.7, -.32, sh)]], lean: -.07 * gasp + .05 * sh, turn: .05 * Math.sin(t * 9) * sh, tilt: .1 * sh, look: [-.55 * sh * (1 - sm(TW + .55, TW + .7, t)), .1], blink: blink(t, [TW + .6]), eye: lerp(1.05, 1.36, gasp), brow: lerp(.5, 1.0, gasp), browT: .22, smile: lerp(.5, -.2, gasp), open: gasp > .3 ? 1.05 * gasp : v.open, shape: gasp > .3 ? 'o' : v.shape, ear: .22 * gasp }, t); GH.rotation.x = lerp(2.3, 2.1, sh) * s;
        const a = sm(0, .3, G); shot(mix3([.3, 2.45, TALL ? 4.2 : 2.3], [.12, 2.42, TALL ? 3.2 : 1.35], a), [.06, TALL ? 1.92 : 2.02, -1.9], TALL ? 34 : 36, { f: [0, 2.1, -1.7], ap: 30, mc: 7, roll: dspr(G, 6, 30) * .012 }); }
    }
  };
};
