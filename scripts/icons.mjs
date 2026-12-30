// Draws the app icons into public/. node scripts/icons.mjs
import fs from 'node:fs'; import { launch } from '../tests/lib.mjs';
const art = (pad) => { const s = 24 + pad * 2; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${-pad} ${s} ${s}">${pad ? `<rect x="${-pad}" y="${-pad}" width="${s}" height="${s}" fill="#f2f5f5"/>` : ''}<path d="M0 0h11v11H0z" fill="#e4572e"/><path d="M13 0h11v11H13z" fill="#2f5ddb"/><path d="M0 13h11v11H0z" fill="#1b7f79"/><path d="M13 24V13h11A11 11 0 0 1 13 24z" fill="#e0a100"/></svg>`; };
fs.writeFileSync('public/icon.svg', art(0)); const b = await launch(), p = await (await b.newContext()).newPage();
for (const [n, px, pad] of [['icon-192', 192, 6], ['icon-512', 512, 6], ['icon-mask', 512, 10]]) { await p.setViewportSize({ width: px, height: px }); await p.setContent(`<style>*{margin:0}svg{display:block;width:100vw;height:100vh}</style>` + art(pad)); await p.screenshot({ path: `public/${n}.png` }); }
await b.close(); process.exit();
