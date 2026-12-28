// profile.mjs WxH q t...: seconds per frame inside the page (drawing) and for the screenshot
import { openDemo, closeServer } from '../../../core/render/page.mjs';
const [sz, q, ...ts] = process.argv.slice(2), [w, h] = sz.split('x').map(Number), { browser, page } = await openDemo('films/magic-map-blox', { w, h, q });
for (const t of ts) { await page.evaluate(t => window.render(t), +t); let a = 0, b = 0; for (let i = 0; i < 2; i++) { let s = Date.now(); await page.evaluate(t => { window.render(t); const g = document.getElementById('gl').getContext('webgl2'); g.readPixels(0, 0, 1, 1, 6408, 5121, new Uint8Array(4)); }, +t + i / 30); a += Date.now() - s; s = Date.now(); await page.screenshot({ type: 'jpeg', quality: 95 }); b += Date.now() - s; } console.log(sz, q, t, 'draw', a / 2, 'shot', b / 2); }
await browser.close(); closeServer?.(); process.exit(0);
