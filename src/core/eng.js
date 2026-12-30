// Pieces the simple engines share.
import { h, store, defaults } from './ui.js';
export const opts = (id, fs, fixed) => { const o = { ...defaults(fs), ...(store.get('o:' + id, {})) }; for (const f of fs || []) { const d = typeof f.v === 'function' ? f.v() : f.v; if (f.t === 'password' || f.t === 'file' || f.t === 'date' || f.t === 'datetime-local') o[f.k] = d; else if (o[f.k] === null) o[f.k] = f.t === 'num' ? NaN : d; else if (/sel|seg/.test(f.t) && !(f.o || []).some((x) => (Array.isArray(x) ? x[0] : x) === o[f.k])) o[f.k] = d; } return Object.assign(o, fixed); };
export const keep = (id, fs, o) => { const s = {}; for (const f of fs || []) if (f.k && !/password|file|date|dice/.test(f.t)) s[f.k] = o[f.k]; store.set('o:' + id, s); };
export const statRow = (s) => h('div', { class: 'stats' }, s.map(([l, v]) => h('span', {}, l + ' ', h('b', {}, String(v)))));
let hl; const LG = { js: 'javascript', jsx: 'javascript', ts: 'typescript', tsx: 'typescript', html: 'xml', svg: 'xml', xml: 'xml', py: 'python', sh: 'bash', yml: 'yaml', md: 'markdown', cs: 'csharp', rs: 'rust', kt: 'kotlin' };
export async function highlight(el, code, lang) { lang = LG[lang] || lang; if (!lang || code.length > 120000) return; hl ||= (await import('highlight.js/lib/common')).default; if (el._v !== code || !hl.getLanguage(lang)) return; el.innerHTML = hl.highlight(code, { language: lang }).value; }
export function setCode(el, code, lang) { el._v = code; el.textContent = code.length > 400000 ? code.slice(0, 400000) + '\n\n… Only the first 400,000 characters are shown. Copy and Download give you everything.' : code; highlight(el, code, lang); }
export const COLS = ['#2f5ddb', '#e4572e', '#1b7f79', '#e0a100', '#c43e9b', '#5b3fa8', '#7a9a01', '#6b7a8f', '#c2273d', '#1c9bd1'];
