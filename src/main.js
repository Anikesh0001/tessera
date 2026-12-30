import './styles.css';
import { h, $, put, icon, btn, toast, store, matches, debounce, bytes, errBox } from './core/ui.js';
import { NAME, BASE, COFFEE, TOOLS, BY, CATS, POPULAR, url, curl, search, hash } from './core/app.js';
import { finder, tile } from './core/finder.js';
const FILES = { image: () => import('./tools/image.js'), docs: () => import('./tools/docs.js'), data: () => import('./tools/data.js'), dev: () => import('./tools/dev.js'), text: () => import('./tools/text.js'), design: () => import('./tools/design.js'), calc: () => import('./tools/calc.js'), life: () => import('./tools/life.js') };
const EM = import.meta.glob('./engines/*.js'), ENG = (e) => EM[`./engines/${e}.js`]();
const app = $('#app'); let clean = [], cur = null, seq = 0;
const reduce = matchMedia('(prefers-reduced-motion:reduce)');
export const go = (id, pass) => nav(url(id), pass);
function nav(u, pass) { history.pushState({}, '', u); render(pass); }
// ---------- header ----------
const logo = () => h('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, h('rect', { width: 11, height: 11, fill: '#e4572e' }), h('rect', { x: 13, width: 11, height: 11, fill: '#2f5ddb' }), h('rect', { y: 13, width: 11, height: 11, fill: '#1b7f79' }), h('path', { d: 'M13 24V13h11A11 11 0 0 1 13 24z', fill: '#e0a100' }));
const isDark = () => (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light')) === 'dark';
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', (e) => { if (!store.get('theme')) document.documentElement.dataset.theme = e.matches ? 'dark' : 'light'; });
const themeBtn = () => { const b = btn('', () => { const t = isDark() ? 'light' : 'dark'; document.documentElement.dataset.theme = t; store.set('theme', t); b.replaceChildren(icon(t === 'dark' ? 'sun' : 'moon')); }, { ic: isDark() ? 'sun' : 'moon', cls: 'ghost', title: 'Switch between light and dark' }); return b; };
const mac = /Mac|iPhone|iPad/.test(navigator.platform);
const top = () => h('header', { class: 'top' }, h('a', { class: 'skip', href: '#main' }, 'Skip to content'), h('a', { class: 'logo', href: BASE, 'aria-label': NAME + ' home' }, logo(), h('span', {}, NAME)), finder({ go, kbd: mac ? '⌘K' : 'Ctrl K' }).el, h('nav', { 'aria-label': 'Main' }, h('a', { href: curl('images') }, 'Images'), h('a', { href: curl('pdf') }, 'PDF'), h('a', { href: curl('media') }, 'Audio & Video'), h('a', { href: BASE + 'all/' }, 'All tools'), themeBtn()));
// on a computer show the code to scan as well; a phone goes straight to the page
function coffee(e) {
  if (!matchMedia('(hover:hover) and (min-width:800px)').matches || e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault();
  const d = h('dialog', { class: 'cof', 'aria-label': 'Buy me a coffee', onclose: () => d.remove(), onclick: (x) => x.target === d && d.close() }, h('div', { class: 'dlg' }, h('h2', {}, 'Buy me a coffee'), h('p', {}, `${NAME} is free. If it saved you some time, you can support it here.`), h('img', { src: BASE + 'coffee-qr.png', width: 260, height: 260, alt: 'QR code for ' + COFFEE.replace('https://', '') }), h('p', { class: 'note' }, 'Scan with your phone, or open the page here.'), h('div', { class: 'bar' }, btn('Close', () => d.close()), h('a', { class: 'btn pri', href: COFFEE, target: '_blank', rel: 'noopener' }, 'Open the page')))); document.body.append(d); d.showModal();
}
const foot = (home) => h('footer', {}, h('div', { class: 'wrap' }, h('p', {}, `${NAME} does its work inside your browser. Files you open stay on your device. Nothing contacts a server unless you ask it to, as with the HTTP Client or the remote pictures in an email.`), h('span', {}, h('a', { href: BASE + 'all/' }, `All ${TOOLS.length} tools`), ' · ', h('a', { href: BASE + 'licences.txt', target: '_blank' }, 'Open source licences')), h('a', { class: 'btn', href: COFFEE, target: '_blank', rel: 'noopener', onclick: coffee }, icon('coffee'), 'Buy me a coffee'), home && h('small', { class: 'cred' }, 'Some tool ideas came from Fantassi Tools and JellyKit.')));
const title = (t, d) => { document.title = t; $('meta[name=description]')?.setAttribute('content', d); };
// ---------- home ----------
function wall(go2) {
  const read = h('p', { class: 'read', 'aria-hidden': 'true' }), F = finder({ go, onq: debounce((q) => light(q), 60) }), hint = `Drop a file anywhere to see what you can do with it.`; read.textContent = hint;
  const cut = h('div', { class: 'cut' }, h('h1', {}, 'Every small tool, in one place.'), h('p', {}, `${TOOLS.length} tools for images, PDFs, video, text, data and code. They all run on your own device, so nothing gets uploaded.`), F.el, read);
  const el = h('section', { class: 'wall' + (reduce.matches ? '' : ' in') }), tiles = new Map(); let key = '';
  const over = (e) => { const t = e.target.dataset?.id && BY.get(e.target.dataset.id); t ? put(read, h('b', {}, t.name), ' ' + t.desc) : (read.textContent = hint); };
  el.addEventListener('mouseover', over); el.addEventListener('mouseleave', () => (read.textContent = hint));
  function light(q) { el.classList.toggle('q', !!q.trim()); if (!q.trim()) { read.textContent = hint; return; } const on = new Set(search(q, 600).map((t) => t.id)); tiles.forEach((x, id) => x.classList.toggle('on', on.has(id))); read.textContent = on.size + (on.size === 1 ? ' tool matches' : ' tools match'); }
  function lay() {
    const W = el.clientWidth || innerWidth, small = W < 760, N = TOOLS.length; let cols, rows, cc, cr, list = TOOLS, x0, y0;
    if (small) { cols = Math.round(W / 26); rows = 9; const n = cols * rows; list = Array.from({ length: n }, (_, i) => TOOLS[Math.floor((i * N) / n)]); cc = cr = 0; }
    else { // pick the cell size and opening that leave the fewest empty cells
      const H = Math.min(Math.max(innerHeight - 110, 560), 820); let best = 1e9; for (let c = 20; c < 80; c++) { const s = Math.ceil(W / c), r = Math.round(H / s), [a, b] = cutN(W, s); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) for (let q = -1; q < 2; q++) { const R = r + q, sp = c * R - N - (a + i) * (b + j); if (b + j > R - 3 || sp < 0) continue; const v = sp * 3 + i + j * 2 + Math.abs(q); if (v < best) { best = v; cols = c; rows = R; cc = a + i; cr = b + j; } } }
      x0 = 1 + Math.max(1, Math.round((cols - cc) * 0.14)); y0 = 1 + Math.max(1, Math.round((rows - cr) / 2)); }
    const k = [cols, rows, cc, cr].join(); if (k === key) return; key = k; const px = Math.ceil(W / cols); el.style.gridTemplateColumns = `repeat(${cols},${px}px)`; el.style.gridTemplateRows = small ? 'auto' : `repeat(${rows},${px}px)`; tiles.clear();
    const mk = (t, i) => { const a = tile(t, { href: url(t.id), tabIndex: -1, 'data-id': t.id, 'data-r': /images|pdf|design|business/.test(t.cat) ? hash(t.id) % 4 : null, style: { '--d': Math.round(((i * 7919) % 97) * 4) + 'ms' } }); tiles.set(t.id, a); return a; };
    if (small) { el.style.display = 'block'; put(el, cut, h('div', { style: { display: 'grid', gridTemplateColumns: `repeat(${cols},${px}px)`, gridTemplateRows: `repeat(${rows},${px}px)`, width: cols * px + 'px', gridAutoFlow: 'column' } }, list.map(mk))); }
    else { el.style.display = ''; cut.style.gridArea = `${y0}/${x0}/span ${cr}/span ${cc}`; const spare = cols * rows - cc * cr - N; put(el, cut, list.map(mk)); for (let i = 0; i < spare; i++) el.append(h('i', { style: { background: 'var(--sf2)' } })); }
  }
  const cutN = (W, s) => { const c = Math.ceil(Math.min(W * 0.6, 860) / s), r = Math.ceil((W < 1100 ? 350 : W < 1500 ? 365 : 390) / s); return [c, r, c * r]; };
  const ro = new ResizeObserver(debounce(lay, 80)); ro.observe(el); go2.push(() => ro.disconnect()); queueMicrotask(lay); setTimeout(() => el.classList.remove('in'), 1100); return el;
}
const chip = (t) => h('a', { class: 'chip', href: url(t.id), title: t.desc }, tile(t), t.name);
function home() {
  title(`${NAME}: every small tool, in one place`, `${TOOLS.length} free tools for images, PDFs, video, text, data and code. They run on your own device.`);
  const fav = store.get('fav', []).map((x) => BY.get(x)).filter(Boolean), rec = store.get('recent', []).map((x) => BY.get(x)).filter((x) => x && !fav.includes(x)).slice(0, 8);
  put(app, top(), h('main', { id: 'main' }, wall(clean), h('div', { class: 'wrap' }, fav.length > 0 && h('section', { class: 'sec' }, h('h2', {}, 'Favourites'), h('div', { class: 'chips' }, fav.map(chip))), rec.length > 0 && h('section', { class: 'sec' }, h('h2', {}, 'Recently used'), h('div', { class: 'chips' }, rec.map(chip))),
    h('div', { class: 'cats' }, Object.entries(CATS).map(([c, [n]]) => { const all = TOOLS.filter((t) => t.cat === c), P = POPULAR.filter((x) => BY.get(x).cat === c), l = [...P.map((x) => BY.get(x)), ...all.filter((t) => !P.includes(t.id))].slice(0, 9); return h('section', { class: 'catb', 'data-c': c }, h('header', {}, tile(c), h('h2', {}, h('a', { href: curl(c) }, n)), h('span', {}, all.length + ' tools')), h('ul', {}, l.map((t) => h('li', {}, h('a', { href: url(t.id), title: t.desc }, t.name)))), h('a', { class: 'all', href: curl(c) }, `See all ${all.length}`, icon('next'))); })))), foot(1));
  const s = () => document.body.classList.toggle('scrolled', scrollY > 420); addEventListener('scroll', s, { passive: true }); clean.push(() => removeEventListener('scroll', s)); s();
}
// ---------- lists ----------
const grid = (l) => h('div', { class: 'grid' }, l.map((t) => h('a', { href: url(t.id), 'data-c': t.cat }, h('b', {}, t.name), h('span', {}, t.desc))), h('i', {}), h('i', {}), h('i', {}));
function listPage(head, desc, l, c) {
  const box = h('div', {}, grid(l)), f = h('input', { class: 'inp', type: 'search', placeholder: `Filter ${l.length} tools`, 'aria-label': 'Filter tools', oninput: () => { const q = f.value.trim(), ids = new Set(l.map((t) => t.id)), r = q ? search(q, 600).filter((t) => ids.has(t.id)) : l; put(box, r.length ? grid(r) : h('p', { class: 'empty' }, 'Nothing here matches that. Try the main search.')); } });
  title(`${head} tools | ${NAME}`, desc + '.');
  put(app, top(), h('main', { id: 'main', class: 'wrap', 'data-c': c }, h('header', { class: 'hd' }, c && tile(c), h('div', {}, h('h1', {}, head), h('p', {}, desc))), c && h('nav', { class: 'chips', style: { margin: '0 0 20px' }, 'aria-label': 'Categories' }, Object.entries(CATS).filter(([k]) => k !== c).map(([k, [n]]) => h('a', { class: 'chip', href: curl(k) }, tile(k), n))), h('div', { class: 'filt' }, f), box), foot());
}
function allPage() { title(`All tools | ${NAME}`, 'Every tool, by category.'); put(app, top(), h('main', { id: 'main', class: 'wrap' }, h('header', { class: 'hd' }, h('div', {}, h('h1', {}, `All ${TOOLS.length} tools`), h('p', {}, 'Grouped by what they work on.'))), Object.entries(CATS).map(([c, [n]]) => h('section', { class: 'sec', id: c, 'data-c': c }, h('h2', { style: { marginBottom: '14px' } }, n), grid(TOOLS.filter((t) => t.cat === c))))), foot()); }
function lost() { title(`Page not found | ${NAME}`, ''); put(app, top(), h('main', { id: 'main', class: 'wrap' }, h('header', { class: 'hd' }, h('div', {}, h('h1', {}, 'There is no page here'), h('p', {}, 'The link may be old. Search above, or start from the full list.'))), h('a', { class: 'btn pri', href: BASE + 'all/' }, 'See all tools')), foot()); }
// ---------- tool ----------
const related = (t) => { const w = new Set((t.name + ' ' + t.kw).toLowerCase().split(/[^a-z0-9]+/).filter((x) => x.length > 2)); return TOOLS.filter((x) => x !== t).map((x) => [[...new Set((x.name + ' ' + x.kw).toLowerCase().split(/[^a-z0-9]+/))].filter((y) => w.has(y)).length + (x.cat === t.cat ? 1.5 : 0) + (POPULAR.includes(x.id) ? 0.4 : 0), x]).sort((a, b) => b[0] - a[0]).slice(0, 8).map((x) => x[1]); };
async function toolPage(t, pass = {}) {
  const my = ++seq; title(`${t.name} | ${NAME}`, t.desc);
  const fav = () => store.get('fav', []).includes(t.id), star = btn('', () => { const l = store.get('fav', []), on = l.includes(t.id); store.set('fav', on ? l.filter((x) => x !== t.id) : [t.id, ...l]); star.classList.toggle('on', !on); star.setAttribute('aria-pressed', !on); toast(on ? 'Removed from favourites' : 'Added to favourites'); }, { ic: 'star', cls: 'star' + (fav() ? ' on' : ''), title: 'Favourite' }); star.setAttribute('aria-pressed', fav());
  const work = h('div', { class: 'work', id: 'work' }, h('div', { class: 'pn' }, h('div', { class: 'busy' }, h('i', {}), h('span', {}, 'Opening…')))), nx = h('div', {});
  put(app, top(), h('main', { id: 'main', class: 'wrap tool', 'data-c': t.cat }, h('header', { class: 'hd' }, tile(t), h('div', {}, h('a', { class: 'crumb', href: curl(t.cat) }, CATS[t.cat][0]), h('h1', {}, t.name), h('p', {}, t.desc)), star), work, nx, h('section', { class: 'rel' }, h('h2', {}, 'Related tools'), grid(related(t)))), foot());
  const ctx = { tool: t, go, files: pass.files || null, text: pass.text ?? null, clean: (f) => clean.push(f), onfiles: null, accept: t.accept };
  cur = ctx; store.set('recent', [t.id, ...store.get('recent', []).filter((x) => x !== t.id)].slice(0, 12));
  const saved = (e) => { const { blob, name } = e.detail; const f = new File([blob], name, { type: blob.type }), l = suggest([f]).filter((x) => x.id !== t.id).slice(0, 5); if (l.length) put(nx, h('div', { class: 'next' }, h('strong', {}, `Saved ${name} (${bytes(blob.size)}).`), ' Keep going with it:', h('div', { class: 'chips' }, l.map((x) => h('button', { type: 'button', class: 'chip', onclick: () => go(x.id, { files: [f] }) }, tile(x), x.name))))); };
  addEventListener('tessera:saved', saved); clean.push(() => removeEventListener('tessera:saved', saved));
  try { const def = (await FILES[t.f]()).default.find((x) => x[0] === t.id)[5], eng = await ENG(def.e); if (my !== seq) return; work.replaceChildren(); await eng.default(work, def, ctx); if (my !== seq) return; work.dataset.ready = '1'; }
  catch (e) { if (my !== seq) return; console.error(e); put(work, errBox(/import|fetch|module/i.test(e?.message) ? 'This tool could not load. Check your connection and reload the page.' : e)); work.dataset.ready = 'error'; }
}
// ---------- files from anywhere ----------
const RANK = 'image-compress image-convert image-resize remove-background photo-editor image-crop image-to-text images-to-pdf image-metadata pdf-compress pdf-editor pdf-split pdf-merge pdf-to-jpg pdf-to-text pdf-sign video-trim video-compress video-to-gif extract-audio video-converter audio-trimmer audio-converter normalize-audio csv-studio csv-chart csv-to-json xlsx-to-csv json-studio markdown-editor markdown-to-pdf docx-to-pdf pptx-to-pdf xlsx-to-pdf html-to-pdf svg-optimizer svg-to-png zip-tool font-inspector subtitle-editor decrypt-file file-inspector file-hash encrypt-file hex-viewer zip-create'.split(' ');
function suggest(fs) { const ok = TOOLS.filter((t) => t.accept && fs.every((f) => t.accept === '*' || matches(f, t.accept)) && (fs.length === 1 || t.multi || t.f === 'image')); const s = (t) => { const i = RANK.indexOf(t.id); return (t.accept === '*' ? 200 : 0) + (i < 0 ? 100 : i); }; return ok.sort((a, b) => s(a) - s(b)); }
function offer(fs) {
  const l = suggest(fs).slice(0, 18), d = h('dialog', { onclose: () => d.remove() }, h('div', { class: 'dlg' }, h('h2', {}, fs.length > 1 ? `What next with these ${fs.length} files?` : `What next with ${fs[0].name}?`), h('div', { style: { maxHeight: '56vh', overflow: 'auto' } }, l.map((t) => h('button', { type: 'button', class: 'opt', onclick: () => { d.close(); go(t.id, { files: fs }); } }, tile(t), h('span', {}, h('b', {}, t.name), h('small', {}, t.desc))))), h('div', { class: 'bar' }, btn('Cancel', () => d.close())))); document.body.append(d); d.showModal();
}
function take(fs) { fs = [...fs]; if (!fs.length) return; if (cur?.onfiles && fs.some((f) => !cur.accept || cur.accept === '*' || matches(f, cur.accept))) return cur.onfiles(cur.accept && cur.accept !== '*' ? fs.filter((f) => matches(f, cur.accept)) : fs); offer(fs); }
let ov; const hasF = (e) => [...(e.dataTransfer?.types || [])].includes('Files'), offOv = () => { ov?.remove(); ov = null; document.body.classList.remove('dragging'); };
addEventListener('dragover', (e) => { if (!hasF(e)) return; e.preventDefault(); if (!ov) { document.body.classList.add('dragging'); ov = document.body.appendChild(h('div', { class: 'dropall', 'data-c': cur?.tool.cat || 'images' }, cur?.onfiles ? `Drop to open in ${cur.tool.name}` : 'Drop to see what you can do')); } });
addEventListener('dragleave', (e) => !e.relatedTarget && offOv()); addEventListener('drop', (e) => { if (!hasF(e)) return; e.preventDefault(); offOv(); take(e.dataTransfer.files); });
addEventListener('paste', (e) => { const f = [...(e.clipboardData?.files || [])]; if (f.length) { e.preventDefault(); take(f); } });
// ---------- routing ----------
function cmd() { if ($('dialog.cmd')) return; const F = finder({ go: (...a) => { d.close(); go(...a); }, openEmpty: 1 }), d = h('dialog', { class: 'cmd', 'aria-label': 'Search tools', onclose: () => d.remove(), onclick: (e) => e.target === d && d.close() }, F.el); document.body.append(d); d.showModal(); F.inp.focus(); F.draw(); }
addEventListener('keydown', (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); cmd(); } else if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !document.activeElement.isContentEditable && cur?.tool.id !== 'keyboard-tester') { e.preventDefault(); cmd(); } });
document.addEventListener('click', (e) => { const a = e.target.closest?.('a'); if (!a || a.target || a.hasAttribute('download') || e.metaKey || e.ctrlKey || e.shiftKey || e.button || a.origin !== location.origin || !a.pathname.startsWith(BASE) || a.getAttribute('href')[0] === '#') return; e.preventDefault(); nav(a.href); });
addEventListener('popstate', () => render());
function render(pass) {
  for (const f of clean.splice(0)) try { f(); } catch (e) { console.error(e); } cur = null; seq++; $('dialog[open]')?.close(); document.body.classList.remove('home', 'scrolled');
  const p = decodeURIComponent(location.pathname).slice(BASE.length).split('/').filter(Boolean); scrollTo(0, 0);
  if (!p.length || p[0] === 'index.html') { document.body.classList.add('home'); home(); } else if (p[0] === 'tools' && BY.has(p[1])) toolPage(BY.get(p[1]), pass); else if (p[0] === 'c' && CATS[p[1]]) listPage(CATS[p[1]][0], CATS[p[1]][1], TOOLS.filter((t) => t.cat === p[1]), p[1]); else if (p[0] === 'all') allPage(); else lost();
}
render();
if ('serviceWorker' in navigator && import.meta.env.PROD) addEventListener('load', () => navigator.serviceWorker.register(BASE + 'sw.js').catch(() => {}));
