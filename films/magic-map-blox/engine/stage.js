// Renderer, light, sky, camera and post for the blocky Magic Map look. Everything is a pure function of time.
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { DECALS, lerp } from '../kit.js';
const qs0 = new URLSearchParams(location.search);
export const W = innerWidth, H = innerHeight, TALL = H > W, qs = new URLSearchParams(location.search), FAST = qs.get('fast') === '1', RS = +(qs.get('rs') || .8), RW = Math.round(W * RS / 2) * 2, RH = Math.round(H * RS / 2) * 2;
export const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: qs0.get('alpha') === '1', alpha: qs0.get('alpha') === '1', preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(RW, RH, false); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = .95;
export const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, W / H, .1, 160); scene.fog = new THREE.Fog('#bfe0f7', 34, 120);
export const post = makePost(renderer, scene, cam, RW, RH, { ssaa: 1, ao: !FAST, aoRadius: .3, aoAmt: .6, aoScale: 1.5 });
if (post.dof.ao) { if (qs.get('ao') !== 'full') post.dof.ao.setSize(RW / 2, RH / 2); const r = post.dof.ao.render.bind(post.dof.ao); post.dof.ao.render = (...a) => { DECALS.forEach(d => d.visible = false); r(...a); DECALS.forEach(d => d.visible = true); }; }
post.bloom.strength = .18; post.bloom.threshold = 1.05; post.vig.uniforms.amt.value = .22; post.vig.uniforms.sat.value = 1.1; post.vig.uniforms.warm.value = .08;
const skyM = s => new THREE.ShaderMaterial({ side: 1, depthWrite: false, fog: false, uniforms: { k: { value: s } }, vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `varying vec3 p; uniform float k; void main(){ vec3 d = normalize(p); float h = d.y; vec3 c = mix(vec3(.95,.93,.84), vec3(.42,.72,.95), smoothstep(-.03,.13,h)); c = mix(c, vec3(.16,.45,.86), smoothstep(.12,.7,h)); vec3 s = normalize(vec3(-.55,.62,.55)); float a = max(dot(d,s),0.); c += vec3(1.,.8,.5) * (pow(a, 6.) * .25 + step(.985, a) * k); gl_FragColor = vec4(c, 1.); }` });
export const sky = new THREE.Mesh(new THREE.SphereGeometry(140, 32, 24), skyM(0)); scene.add(sky);
{ const es = new THREE.Scene(); es.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 24), skyM(14))); const box = (x, y, z, w, h, v) => { const b = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(v, v, v), side: 2 })); b.position.set(x, y, z); b.lookAt(0, 0, 0); es.add(b); }; box(14, 12, 16, 9, 14, 4); box(-18, 8, -6, 6, 14, 2.5); scene.environment = new THREE.PMREMGenerator(renderer).fromScene(es, .02).texture; }
export const sun = new THREE.DirectionalLight('#ffe2b4', 3.3), rim = new THREE.DirectionalLight('#a9d4ff', 1.1), glow = new THREE.PointLight('#ffd070', 0, 9, 1.6);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 4; sun.shadow.bias = -.0004; sun.shadow.normalBias = .025; rim.position.set(6, 5, -7); scene.add(sun, sun.target, rim, glow);
export const light = (p, r, o = {}) => { const d = o.dir || [-9, 12, 10]; sun.target.position.set(...p); sun.position.set(p[0] + d[0], p[1] + d[1], p[2] + d[2]); const c = sun.shadow.camera; c.left = c.bottom = -r; c.right = c.top = r; c.near = 1; c.far = 60; c.updateProjectionMatrix(); sun.intensity = o.sun ?? 3.3; sun.color.set(o.col || '#ffe2b4'); rim.intensity = o.rim ?? 1.1; scene.environmentIntensity = o.env ?? .62; glow.intensity = o.glow || 0; glow.visible = !!o.glow; if (o.glowAt) glow.position.set(...o.glowAt); };
const D = new THREE.Vector3(), F = new THREE.Vector3();
export function shot(p, q, fov, o = {}) { cam.fov = fov; cam.position.set(...p); cam.up.set(o.roll || 0, 1, 0); cam.lookAt(...q); cam.updateProjectionMatrix(); const d = F.set(...(o.f || q)).sub(cam.position).dot(cam.getWorldDirection(D)); post.dof.focus = d; post.dof.aper = (o.ap ?? 0) * .4 * Math.min(RW, RH) / 1080; post.dof.maxCoc = o.ap ? (o.mc ?? 9) * Math.min(RW, RH) / 1080 : 0; }
export const mix3 = (a, b, u) => a.map((x, i) => lerp(x, b[i], u));
export const add = (...o) => (scene.add(...o), o[0]);
export const frame = () => post.composer.render();
