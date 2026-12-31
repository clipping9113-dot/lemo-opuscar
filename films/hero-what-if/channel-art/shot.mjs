// node films/hero-what-if/channel-art/shot.mjs <out.png> icon|banner  (from the library root): one picture
import fs from 'fs'; import path from 'path';
import { chromium } from 'playwright-core'; import { serve } from '../../../core/render/serve.mjs'; import { EXE, ARGS } from '../../../core/render/browser.mjs';
const { port } = await serve(path.resolve('.')); const b = await chromium.launch({ executablePath: EXE, args: ARGS }), p = await b.newPage();
p.on('pageerror', e => { console.error(e.stack); process.exit(1); }); p.on('console', m => console.log(m.text()));
await p.goto(`http://127.0.0.1:${port}/films/hero-what-if/channel-art/index.html?m=${process.argv[3]}`);
const d = await p.evaluate(async () => { await window.READY; return document.getElementById('c').toDataURL('image/png'); });
fs.writeFileSync(process.argv[2], Buffer.from(d.split(',')[1], 'base64')); await b.close(); process.exit(0);
