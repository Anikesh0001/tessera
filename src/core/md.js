// Markdown ⇄ HTML, sanitised.
import { marked } from 'marked'; import DOMPurify from 'dompurify';
marked.setOptions({ gfm: true, breaks: false });
export const clean = (html, o = {}) => DOMPurify.sanitize(html, { ADD_ATTR: ['target'], FORBID_TAGS: ['style', 'form', ...(o.noimg ? ['img'] : [])], ...o.x });
const slug = (s) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s+/g, '-');
marked.use({ renderer: { heading({ tokens, depth, text }) { return `<h${depth} id="${slug(text)}">${this.parser.parseInline(tokens)}</h${depth}>\n`; } } });
export const md = (t) => clean(marked.parse(t.replace(/^---\n[\s\S]*?\n---\n/, '')));
export async function toMd(html) { const T = (await import('turndown')).default, { gfm } = await import('turndown-plugin-gfm'); const s = new T({ headingStyle: 'atx', codeBlockStyle: 'fenced', bulletListMarker: '-', emDelimiter: '*', hr: '---' }); s.use(gfm); s.remove(['script', 'style', 'noscript']); return s.turndown(clean(html)); }
