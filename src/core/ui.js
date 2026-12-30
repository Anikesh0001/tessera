// Tiny DOM toolkit shared by every engine.
export function h(tag, props, ...kids) {
  const svg = tag === 'svg' || tag === 'path' || tag === 'g' || tag === 'circle' || tag === 'rect' || tag === 'line' || tag === 'polyline' || tag === 'text:svg';
  const el = svg ? document.createElementNS('http://www.w3.org/2000/svg', tag.replace(':svg', '')) : document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.setAttribute('class', v);
    else if (k === 'style' && typeof v === 'object') for (const [p, x] of Object.entries(v)) p.startsWith('--') ? el.style.setProperty(p, x) : (el.style[p] = x);
    else if (k === 'html') el.innerHTML = v;
    else if (!svg && k in el && !['list', 'form', 'type', 'width', 'height', 'role'].includes(k)) el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  add(el, kids);
  return el;
}
function add(el, kids) { for (const k of kids) Array.isArray(k) ? add(el, k) : k != null && k !== false && el.append(k); }
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const put = (el, ...kids) => { el.replaceChildren(); add(el, kids); return el; };

const P = {
  copy: 'M9 9h10v10H9zM5 15V5h10', down: 'M12 4v11m-5-5 5 5 5-5M5 20h14', x: 'M6 6l12 12M18 6 6 18', plus: 'M12 5v14M5 12h14', search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm5 12 4 4',
  coffee: 'M5 9h12v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM17 10h1.500a2.500 2.500 0 0 1 0 5H17M9 3v3M13 3v3',
  star: 'm12 4 2.5 5.2 5.5.8-4 4 1 5.8-5-2.8-5 2.8 1-5.8-4-4 5.5-.8z', sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19', moon: 'M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z',
  up: 'm6 14 6-6 6 6', dn: 'm6 10 6 6 6-6', left: 'm14 6-6 6 6 6', right: 'm10 6 6 6-6 6', rot: 'M19 12a7 7 0 1 1-2-5m2-3v4h-4', undo: 'M8 5 4 9l4 4M4 9h10a6 6 0 0 1 0 12h-3', redo: 'm16 5 4 4-4 4m4-4H10a6 6 0 0 0 0 12h3', trash: 'M5 7h14M10 4h4M7 7l1 13h8l1-13', swap: 'M7 4v15m-3-3 3 3 3-3M17 20V5m-3 3 3-3 3 3', play: 'M7 5v14l12-7z', pause: 'M8 5v14M16 5v14', dice: 'M5 5h14v14H5zM9 9h.01M15 15h.01M12 12h.01', link: 'M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1m2 4a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1', next: 'M4 12h15m-6-6 6 6-6 6', dup: 'M8 8h11v11H8zM5 16V5h11', full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', menu: 'M4 7h16M4 12h16M4 17h16',
};
export const icon = (n) => h('svg', { viewBox: '0 0 24 24', class: 'i', 'aria-hidden': 'true' }, h('path', { d: P[n] || '' }));
export const btn = (label, onclick, { ic, cls = '', title, disabled, id } = {}) => h('button', { type: 'button', class: 'btn ' + cls + (label ? '' : ' sq'), onclick, title: title || null, 'aria-label': label ? null : title, disabled, id }, ic && icon(ic), label && h('span', {}, label));

let tb;
export function toast(msg, bad) {
  tb ||= document.body.appendChild(h('div', { class: 'toasts', role: 'status', 'aria-live': 'polite' }));
  const t = tb.appendChild(h('div', { class: 'toast' + (bad ? ' bad' : '') }, msg));
  setTimeout(() => t.remove(), bad ? 6000 : 2200);
}
export async function copy(text, what = 'Copied') {
  try { text instanceof Blob ? await navigator.clipboard.write([new ClipboardItem({ [text.type]: text })]) : await navigator.clipboard.writeText(text); }
  catch { if (text instanceof Blob) return toast('This browser blocked copying the image. Download it instead.', 1);
    const a = document.body.appendChild(h('textarea', { value: text, style: { position: 'fixed', opacity: 0 } })); a.select(); document.execCommand('copy'); a.remove(); }
  toast(what);
}
export const copyBtn = (get, label = 'Copy', cls = '') => btn(label, async () => copy(await get()), { ic: 'copy', cls, title: label || 'Copy' });
export function save(data, name, type = 'text/plain') {
  const b = data instanceof Blob ? data : new Blob([data], { type });
  const a = h('a', { href: URL.createObjectURL(b), download: name }); document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  window.dispatchEvent(new CustomEvent('tessera:saved', { detail: { blob: b, name } }));
}
export const bytes = (n) => { if (n < 1000) return n + ' B'; const u = ['KB', 'MB', 'GB', 'TB']; let i = -1; do { n /= 1000; i++; } while (n >= 999.5 && i < 3); return (n < 10 ? n.toFixed(2) : n < 100 ? n.toFixed(1) : Math.round(n)) + ' ' + u[i]; };
export const stem = (n) => n.replace(/\.[^.\/]+$/, '') || n;
export const debounce = (f, ms = 160) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => f(...a), ms); }; };
export const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('tessera:' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('tessera:' + k, JSON.stringify(v)); } catch { /* storage full or blocked */ } } };
export const readText = (f) => f.text();
export async function zip(files, name) { const { zipSync } = await import('fflate'); const o = {}; for (const f of files) { let n = f.name, i = 1; while (o[n]) n = stem(f.name) + '-' + ++i + (f.name.match(/\.[^.]+$/)?.[0] || ''); o[n] = [new Uint8Array(await f.blob.arrayBuffer()), { level: /\.(txt|csv|json|svg|html|css|xml|md)$/i.test(n) ? 6 : 0 }]; } save(new Blob([zipSync(o)], { type: 'application/zip' }), name); }

// ---------- option fields ----------
let uid = 0;
export function colorField(v, oninput, label) {
  const hex = h('input', { type: 'text', value: v, class: 'hex', maxLength: 9, 'aria-label': label + ' hex value', spellcheck: false });
  const pick = h('input', { type: 'color', value: v.slice(0, 7), 'aria-label': label });
  pick.oninput = () => { hex.value = pick.value; oninput(pick.value); };
  hex.oninput = () => { let x = hex.value.trim(); if (!x.startsWith('#')) x = '#' + x; if (/^#[0-9a-f]{3}$/i.test(x)) x = '#' + [...x.slice(1)].map((c) => c + c).join(''); if (/^#([0-9a-f]{6}|[0-9a-f]{8})$/i.test(x)) { pick.value = x.slice(0, 7); oninput(x); } };
  return h('span', { class: 'colorf' }, pick, hex);
}
export function field(f, o, change) {
  const id = 'f' + ++uid, set = (v, done) => { o[f.k] = v; change(f.k, done); };
  let c, out;
  const opts = (f.o || []).map((x) => (Array.isArray(x) ? x : [x, x]));
  switch (f.t) {
    case 'num': c = h('input', { id, type: 'number', inputMode: 'decimal', value: o[f.k] ?? '', min: f.min, max: f.max, step: f.step || 'any', oninput: (e) => set(e.target.value === '' ? NaN : +e.target.value) }); break;
    case 'rng': out = h('output', {}, o[f.k] + (f.u || ''));
      c = h('input', { id, type: 'range', min: f.min ?? 0, max: f.max ?? 100, step: f.step || 1, oninput: (e) => { out.textContent = e.target.value + (f.u || ''); set(+e.target.value); }, onchange: (e) => set(+e.target.value, true) }); c.value = o[f.k]; break;
    case 'sel': c = h('select', { id, onchange: (e) => set(opts[e.target.selectedIndex][0], true) }, opts.map(([v, l]) => h('option', { value: v, selected: v === o[f.k] }, l))); break;
    case 'seg': c = h('div', { class: 'seg', role: 'radiogroup', 'aria-label': f.l, id }, opts.map(([v, l]) => h('button', { type: 'button', role: 'radio', 'aria-checked': String(v === o[f.k]), onclick: (e) => { for (const b of c.children) b.setAttribute('aria-checked', b === e.currentTarget); set(v, true); } }, l))); break;
    case 'chk': return h('label', { class: 'fld chk', 'data-k': f.k }, h('input', { type: 'checkbox', checked: !!o[f.k], onchange: (e) => set(e.target.checked, true) }), h('span', {}, f.l));
    case 'area': c = h('textarea', { id, rows: f.rows || 4, value: o[f.k] ?? '', placeholder: f.ph || '', spellcheck: false, oninput: (e) => set(e.target.value) }); break;
    case 'col': c = colorField(o[f.k], set, f.l); break;
    case 'dice': c = h('span', { class: 'inrow' }, h('input', { id, type: 'number', value: o[f.k], oninput: (e) => set(+e.target.value || 0) }), btn('', (e) => { const v = Math.floor(Math.random() * 1e6); e.currentTarget.previousSibling.value = v; set(v, true); }, { ic: 'dice', title: 'Another random one' })); break;
    case 'cols': { c = h('div', { class: 'stops', id }); const dr = () => put(c, o[f.k].map((s, i) => h('div', {}, colorField(s.c, (v) => { s.c = v; set(o[f.k]); }, 'Colour ' + (i + 1)), f.nop ? h('span') : h('input', { type: 'range', min: 0, max: 100, value: s.p, 'aria-label': `Colour ${i + 1} position`, oninput: (e) => { s.p = +e.target.value; set(o[f.k]); } }), btn('', () => { if (o[f.k].length > 2) { o[f.k].splice(i, 1); dr(); set(o[f.k], true); } }, { ic: 'x', cls: 'ghost', title: 'Remove colour ' + (i + 1), disabled: o[f.k].length < 3 }))), btn('Add colour', () => { const l = o[f.k].at(-1); o[f.k].push({ c: '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0'), p: Math.min(100, l.p + 10) }); dr(); set(o[f.k], true); }, { ic: 'plus', cls: 'sm', disabled: o[f.k].length > 9 })); dr(); break; }
    case 'looks': c = h('div', { class: 'looks', id, role: 'group', 'aria-label': f.l }); import('./img.js').then((m) => { for (const [k, [n]] of Object.entries(m.FILTERS)) c.append(h('button', { type: 'button', 'data-look': k, 'aria-pressed': String(o[f.k] === k), onclick: (e) => { for (const b of c.children) b.setAttribute('aria-pressed', b === e.currentTarget); set(k, true); } }, h('canvas', { width: 80, height: 80 }), h('span', {}, n))); c.dispatchEvent(new Event('looks', { bubbles: true })); }); break;
    case 'file': c = h('input', { id, type: 'file', accept: f.accept, onchange: (e) => set(e.target.files[0] || null, true) }); break;
    default: c = h('input', { id, type: f.t === 'txt' ? 'text' : f.t, value: o[f.k] ?? '', placeholder: f.ph || '', autocomplete: 'off', spellcheck: false, oninput: (e) => set(e.target.value) });
  }
  if (f.t === 'password') { const p = c; c = h('span', { class: 'inrow' }, p, btn('Show', (e) => { const s = p.type === 'password'; p.type = s ? 'text' : 'password'; e.currentTarget.textContent = s ? 'Hide' : 'Show'; }, { cls: 'sm' })); }
  return h('div', { class: 'fld f-' + f.t + (f.w ? ' wide' : ''), 'data-k': f.k }, h('label', { htmlFor: id }, f.l, out), f.u && f.t === 'num' ? h('span', { class: 'unit' }, c, h('i', {}, f.u)) : c, f.hint && h('small', {}, f.hint));
}
export const defaults = (fs) => Object.fromEntries((fs || []).filter((f) => f.k).map((f) => [f.k, typeof f.v === 'function' ? f.v() : f.v]));
export function form(fs, o, change) {
  const els = fs.map((f) => (f.k ? field(f, o, (k, d) => { vis(); change(k, d); }) : h('p', { class: 'fhead' }, f.l)));
  const vis = () => fs.forEach((f, i) => f.if && (els[i].hidden = !f.if(o)));
  vis();
  return h('div', { class: 'fields' }, els);
}
// ---------- files ----------
export function dropzone({ accept, multi, onfiles, label = 'Drop a file here', hint = '' }) {
  const inp = h('input', { type: 'file', accept: accept || null, multiple: !!multi, class: 'vh', tabIndex: -1, 'aria-label': 'Choose file', onchange: () => { inp.files.length && onfiles([...inp.files]); inp.value = ''; } });
  return h('div', { class: 'drop', onclick: (e) => e.target !== inp && !e.target.closest('button') && inp.click() }, inp, h('strong', {}, label), h('span', {}, hint || 'or paste it, or choose from your device'), btn('Choose ' + (multi ? 'files' : 'file'), () => inp.click(), { cls: 'pri' }));
}
export function matches(file, accept) {
  if (!accept) return true;
  const n = file.name.toLowerCase(), t = file.type;
  return accept.split(',').some((a) => { a = a.trim().toLowerCase(); return a[0] === '.' ? n.endsWith(a) : a.endsWith('/*') ? t.startsWith(a.slice(0, -1)) : t === a; });
}
export function busy(el, label = 'Working…') { const b = h('div', { class: 'busy', role: 'status' }, h('i', {}), h('span', {}, label)); el.append(b); return { say: (t) => (b.lastChild.textContent = t), done: () => b.remove() }; }
export const errBox = (e) => h('p', { class: 'err', role: 'alert' }, typeof e === 'string' ? e : e?.message || 'Something went wrong with this input.');
export const table = (head, rows, cls = '') => h('div', { class: 'tblw' }, h('table', { class: cls }, head && h('thead', {}, h('tr', {}, head.map((x) => h('th', {}, x)))), h('tbody', {}, rows.map((r) => h('tr', {}, r.map((x) => h('td', {}, x instanceof Node ? x : x == null ? '' : String(x))))))));
export const rowsOut = (rows) => h('dl', { class: 'rows' }, rows.map(([k, v, raw]) => h('div', {}, h('dt', {}, k), h('dd', {}, v instanceof Node ? v : String(v)), !(v instanceof Node) && btn('', () => copy(String(raw ?? v)), { ic: 'copy', cls: 'ghost', title: 'Copy ' + k }))));
