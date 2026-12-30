// node scripts/shot.mjs <path> <out.png> [w] [h] [dark] — screenshot a page and report console errors
import { chromium } from 'playwright';
const [, , p, out, w = 1440, h = 900, dark] = process.argv; const b = await chromium.launch({ executablePath: process.env.HOME + '/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-arm64/chrome-headless-shell' });
const c = await b.newPage({ viewport: { width: +w, height: +h }, colorScheme: dark ? 'dark' : 'light', deviceScaleFactor: 1 }); c.on('console', (m) => m.type() === 'error' && console.log('ERR', m.text().slice(0, 300))); c.on('pageerror', (e) => console.log('PAGEERR', String(e.stack).slice(0, 500)));
await c.goto('http://localhost:5199' + p); await c.waitForTimeout(1800); if (process.env.JS) console.log(await c.evaluate(process.env.JS)); if (process.env.JS) await c.waitForTimeout(600); await c.screenshot({ path: out, fullPage: !!process.env.FULL }); await b.close();
