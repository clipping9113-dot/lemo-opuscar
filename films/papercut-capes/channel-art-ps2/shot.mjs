// node films/papercut-capes/channel-art-ps2/shot.mjs <outdir> [icon banner]  (from the library root)
import fs from 'fs'; import path from 'path';
import { chromium } from 'playwright-core'; import { serve } from '../../../core/render/serve.mjs'; import { EXE, ARGS } from '../../../core/render/browser.mjs';
const { port } = await serve(path.resolve('.')), b = await chromium.launch({ executablePath: EXE, args: ARGS }), dir = process.argv[2], list = process.argv.slice(3); let bad = 0;
for (const s of list.length ? list : ["icon", "banner"]) { const p = await b.newPage(); p.on('console', m => console.log(m.text())); p.on('requestfailed', r => console.log('fail', r.url())); p.on('response', r => r.status() >= 400 && console.log(r.status(), r.url())); p.on('pageerror', e => { console.error(e.stack); bad = 1; }); await p.goto(`http://127.0.0.1:${port}/films/papercut-capes/channel-art-ps2/index.html?s=${s}`); await p.waitForFunction(() => window.READY, null, { timeout: 60000 });
  const d = await p.evaluate(async () => { await window.READY; return document.getElementById('c').toDataURL('image/png'); }); fs.writeFileSync(`${dir}/art-${s}.png`, Buffer.from(d.split(',')[1], 'base64')); await p.close(); }
await b.close(); process.exit(bad);
