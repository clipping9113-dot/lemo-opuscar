// node films/map-rules/art/make.mjs <out folder>
import fs from 'fs'; import { openDemo, closeServer } from '../../../core/render/page.mjs';
const out = process.argv[2], { browser, page } = await openDemo('films/map-rules/art', { w: 2560, h: 1440 }); fs.mkdirSync(out, { recursive: true });
const save = (f, u) => fs.writeFileSync(`${out}/${f}`, Buffer.from(u.split(',')[1], 'base64'));
save('youtube-banner.jpg', await page.evaluate(() => { window.banner(); return document.getElementById('c').toDataURL('image/jpeg', .93); })); save('profile-picture.png', await page.evaluate(() => window.pfp())); await browser.close(); closeServer?.(); process.exit(0);
