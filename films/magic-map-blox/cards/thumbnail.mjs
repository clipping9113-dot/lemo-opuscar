// node cards/thumbnail.mjs : the episode thumbnail, drawn with the film's own set and cast
import fs from 'fs'; import { execFileSync } from 'child_process'; import { openDemo, closeServer } from '../../../core/render/page.mjs';
const { browser, page } = await openDemo('films/magic-map-blox', { w: 1280, h: 720, q: 'part=p2&cut=long&rs=1' }); page.on('pageerror', e => console.error('pageerror', e.message));
await page.evaluate(async () => {
  const W = window.WLD, { L, O, show, put, act, shot, S } = W, C = await import('./engine/common.js'), ST = window.STG, t = 6;
  W.need('F', 'desert', 'clouds', 'hippo', 'herd'); W.setVoice(() => ({ open: 1, shape: 'o' }));
  window.CUSTOM = () => { show('desert', 'clouds', 'F', 'hippo', 'herd'); L.out(11, [1, 0, 0]); O.desert.userData.set(7.2, t); C.herd(t, { n: 14, happy: 1 });
    put('hippo', 3.4, .02, 1.9, -.42, 1.2).userData.set?.({ open: 1, t }); put('F', .35, .02, 3.9, .15); act(t, 'shock', { arms: [[2.5, .75], [2.5, .75]], open: 1, shape: 'o', still: 1, blink: 0, look: [.7, .1], turn: .12 }); shot([1.9, 1.7, 8.4], [1.78, 1.92, 2], 30, { ap: 22, mc: 5, f: [1, 1.6, 3.2] }); };
  window.CUSTOM(); document.querySelectorAll('canvas').forEach(c => { if (c.id !== 'gl') c.style.display = 'none'; }); (window.STG.frame || (() => window.STG.post.composer.render()))();
  const d = document.createElement('div'); d.style.cssText = "position:fixed;left:0;right:0;top:-6px;text-align:center;font:190px 'Lilita One';color:#ffd42e;-webkit-text-stroke:34px #1b1420;paint-order:stroke fill;transform:rotate(-3deg);letter-spacing:4px"; d.textContent = 'OOPS!'; document.body.append(d); });
await page.screenshot({ path: 'films/magic-map-blox/build/st/thumb.png' }); await browser.close(); closeServer?.(); process.exit(0);
