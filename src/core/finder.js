import { h, put, icon, btn, copy } from './ui.js';
import { search, BY, POPULAR, url } from './app.js';
import { answer } from './answer.js';
export const tile = (t, x = {}) => h(x.href ? 'a' : 'i', { class: 't', 'data-c': t.cat || t, 'data-r': x.r || null, 'aria-hidden': 'true', ...x });
let n = 0;
export function finder({ go, onq, ph = 'Search tools, or try 20% of 450', kbd, openEmpty }) {
  const lid = 'fl' + ++n; let items = [], cur = 0;
  const inp = h('input', { type: 'search', placeholder: ph, autocomplete: 'off', spellcheck: false, role: 'combobox', 'aria-expanded': 'false', 'aria-controls': lid, 'aria-label': 'Search tools', 'aria-autocomplete': 'list', enterkeyhint: 'go' });
  const pop = h('div', { class: 'pop', id: lid, role: 'listbox', 'aria-label': 'Results', hidden: true }), root = h('div', { class: 'find' }, h('div', { class: 'box' }, icon('search'), inp, kbd && h('kbd', {}, kbd)), pop);
  const close = () => { pop.hidden = true; inp.setAttribute('aria-expanded', 'false'); inp.removeAttribute('aria-activedescendant'); };
  const mark = () => { [...pop.querySelectorAll('[role=option]')].forEach((o, i) => { o.setAttribute('aria-selected', i === cur); if (i === cur) { inp.setAttribute('aria-activedescendant', o.id); if (o.offsetTop + o.offsetHeight > pop.scrollTop + pop.clientHeight || o.offsetTop < pop.scrollTop) pop.scrollTop = o.offsetTop - 60; } }); };
  const pick = (i) => { const t = items[i]; if (!t) return; const a = t.ans; close(); inp.value = ''; onq?.(''); inp.blur(); go(a ? a.id : t.id, a?.text ? { text: a.text } : {}); };
  const draw = () => { const q = inp.value, a = answer(q); onq?.(q); if (!q.trim() && !openEmpty) return close(); const r = q.trim() ? (a?.go ? [] : search(q)) : POPULAR.slice(0, 8).map((x) => BY.get(x)); cur = 0; items = [...(a && BY.has(a.id) ? [{ ans: a }] : []), ...r];
    put(pop, items.map((t, i) => { const x = t.ans ? BY.get(t.ans.id) : t, o = { class: 'opt', role: 'option', id: lid + '-' + i, 'aria-selected': 'false', onmousedown: (e) => e.preventDefault(), onclick: (e) => { if (e.target.closest('.btn')) return; if (e.metaKey || e.ctrlKey) return window.open(url(x.id)); pick(i); } };
      return t.ans ? h('div', { ...o, class: 'opt ans' }, t.ans.sw ? h('span', { class: 'sw', style: { background: t.ans.sw, flex: 'none' } }) : tile(x), h('span', {}, h('small', {}, t.ans.l), h('strong', {}, t.ans.v)), !t.ans.go && btn('Copy', () => copy(t.ans.v), { cls: 'sm', ic: 'copy' })) : h('div', o, tile(x), h('span', {}, h('b', {}, x.name), h('small', {}, x.desc))); }), !items.length && h('p', { class: 'none' }, 'No tool matches that. Try a simpler word, like “pdf” or “resize”.'));
    pop.hidden = false; inp.setAttribute('aria-expanded', 'true'); mark(); };
  inp.oninput = draw; inp.onfocus = () => (inp.value || openEmpty) && draw(); inp.onblur = () => setTimeout(() => root.contains(document.activeElement) || close(), 120);
  inp.onkeydown = (e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (pop.hidden) return draw(); cur = (cur + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % (items.length || 1); mark(); } else if (e.key === 'Enter') { e.preventDefault(); if (!pop.hidden) pick(cur); } else if (e.key === 'Escape' && inp.value) { e.stopPropagation(); e.preventDefault(); inp.value = ''; onq?.(''); close(); } };
  return { el: root, inp, draw };
}
