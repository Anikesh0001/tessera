// Save an SVG drawing as SVG, PNG or to the clipboard.
import { btn, save, copy, toast } from './ui.js'; import { canvasBlob } from './ws.js';
export async function svgPng(svg, w, h, k = 2) { const i = new Image(); i.src = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })); try { await i.decode(); const s = Math.min(k, 8000 / Math.max(w, h)), c = document.createElement('canvas'); c.width = Math.round(w * s); c.height = Math.round(h * s); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); return await canvasBlob(c); } finally { URL.revokeObjectURL(i.src); } }
// get() → { svg, w, h }
export const svgBtns = (get, name) => { const t = (f) => async () => { try { await f(get()); } catch (e) { toast(e.message || 'That did not work.', 1); } }; return [btn('', t(async (r) => copy(await svgPng(r.svg, r.w, r.h))), { ic: 'copy', title: 'Copy picture' }), btn('SVG', t((r) => save(r.svg, name + '.svg', 'image/svg+xml')), { ic: 'down' }), btn('PNG', t(async (r) => save(await svgPng(r.svg, r.w, r.h), name + '.png')), { ic: 'down', cls: 'pri', id: 'dl' })]; };
export const x = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const mg = document.createElement('canvas').getContext('2d'); export const FF = 'system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif';
export const tw = (s, px = 15, wt = 500) => { mg.font = `${wt} ${px}px ${FF}`; return mg.measureText(s).width; };
export function fold(s, max, px, wt) { const o = []; for (const p of String(s).split('\n')) { let l = ''; for (const w of p.split(' ')) { const t = l ? l + ' ' + w : w; if (l && tw(t, px, wt) > max) { o.push(l); l = w; } else l = t; } o.push(l); } return o; }
