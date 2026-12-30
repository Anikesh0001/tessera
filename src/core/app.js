// App-wide facts shared by the shell and the engines.
import raw from '../catalog.json';
export const NAME = 'Tessera';
export const COFFEE = 'https://buymeacoffee.com/anikeshop'; // support link in the footer
export const BASE = import.meta.env.BASE_URL;
export const TOOLS = raw.map(([id, name, cat, desc, kw, f, accept, multi]) => ({ id, name, cat, desc, kw, f, accept, multi, hay: ' ' + (name + ' ' + id.replace(/-/g, ' ')).toLowerCase(), more: ' ' + (kw + ' ' + desc).toLowerCase() }));
export const BY = new Map(TOOLS.map((t) => [t.id, t]));
export const CATS = { images: ['Images', 'Edit, convert, compress and clean up pictures'], pdf: ['PDF', 'Merge, split, sign, convert and protect documents'], media: ['Audio & Video', 'Cut, convert, record and fix sound and video'], social: ['Social', 'Posts, banners and captions at the right size'], design: ['Design', 'CSS effects, colour, type and SVG'], text: ['Text', 'Clean, count, compare and rewrite text'], data: ['Data', 'CSV, JSON, Excel and SQL without the spreadsheet'], developer: ['Developer', 'Encode, format, test and generate code'], security: ['Security', 'Passwords, hashes, keys and private photos'], files: ['Files', 'ZIP, rename, compare and identify files'], study: ['Study & Play', 'Learn, practise and take a break'], plan: ['Plan', 'Boards, timelines, maps and decisions'], business: ['Business', 'Invoices, resumes, margins and tax'], utilities: ['Everyday', 'Calculators, converters, QR codes, timers and dates'] };
export const url = (id) => BASE + 'tools/' + id + '/';
export const curl = (c) => BASE + 'c/' + c + '/';
export const hash = (s) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const pop = 'image-compress pdf-merge image-convert qr-generator pdf-compress pdf-editor json-studio remove-background image-resize video-trim password-generator word-counter pdf-to-jpg images-to-pdf video-compress invoice-generator unit-converter csv-studio photo-editor screen-recorder pdf-split heic-to-jpg audio-trimmer color-tools'.split(' ');
export const POPULAR = pop.filter((x) => BY.has(x));
export function search(q, n = 9) {
  const ws = q.toLowerCase().replace(/[^\p{L}\p{N}+#.%/]+/gu, ' ').trim().split(' ').filter((w) => w && !/^(to|a|an|the|my|for|of|in|into|and|from|how|i|convert)$/.test(w)); if (!ws.length) { ws.push(...q.toLowerCase().trim().split(/\s+/).filter(Boolean)); if (!ws.length) return []; }
  const full = q.toLowerCase().trim(), r = [];
  for (const t of TOOLS) { let s = 0; for (const w of ws) { const a = t.hay.includes(' ' + w), b = t.hay.includes(w), c = t.more.includes(' ' + w); if (a) s += 10 + (t.hay.includes(' ' + w + ' ') || t.hay.endsWith(' ' + w) ? 5 : 0); else if (b) s += 5; else if (c) s += 3; else if (w.length > 3 && near(t, w)) s += 2; else { s = -1; break; } }
    if (s < 0) continue; const nm = t.name.toLowerCase(); if (nm === full) s += 40; else if (nm.startsWith(full)) s += 14; else if (nm.includes(full)) s += 8; const p = POPULAR.indexOf(t.id); if (p >= 0) s += 4 - p / 8; s -= nm.length / 40; r.push([s, t]); }
  return r.sort((a, b) => b[0] - a[0]).slice(0, n).map((x) => x[1]);
}
const near = (t, w) => (t.hay + t.more).split(' ').some((x) => x[0] === w[0] && Math.abs(x.length - w.length) < 2 && ed1(x, w));
const ed1 = (a, b) => { if (a === b) return true; let i = 0; while (i < a.length && a[i] === b[i]) i++; let j = 1; while (j <= Math.min(a.length, b.length) - i && a.at(-j) === b.at(-j)) j++; const ra = a.length - i - j + 1, rb = b.length - i - j + 1; return (ra <= 1 && rb <= 1) || (ra === 2 && rb === 2 && a[i] === b[i + 1] && a[i + 1] === b[i]); };
