// prints the time 60% into every shot of an episode
import { openDemo, closeServer } from '../../core/render/page.mjs';
const { browser, page } = await openDemo('films/papercut-capes', { w: 1080, h: 1920, q: `ep=${process.argv[2]}` }); console.log((await page.evaluate(() => window.SHOTS)).map(([a, b]) => (a + (b - a) * (+(globalThis.U || .6))).toFixed(2)).join(' ')); await browser.close(); closeServer();
