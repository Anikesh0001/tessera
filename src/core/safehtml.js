// Shows HTML from a file in a frame that can't run scripts or (by default) reach the network.
import DOMPurify from 'dompurify';
const P = DOMPurify();
P.addHook('afterSanitizeAttributes', (n) => { if (n.tagName === 'A' && n.hasAttribute('href') && /^(https?:|mailto:)/i.test(n.getAttribute('href'))) { n.setAttribute('target', '_blank'); n.setAttribute('rel', 'noopener noreferrer'); } });
export const safe = (html, x = {}) => P.sanitize(html, { WHOLE_DOCUMENT: false, FORBID_TAGS: ['form', 'input', 'button', 'iframe', 'object', 'embed', 'base', 'meta', 'link', 'script'], ADD_ATTR: ['target', 'epub:type'], ALLOWED_URI_REGEXP: /^(?:https?:|mailto:|tel:|blob:|data:image\/|cid:|#|[^a-z]|[a-z+.-]+(?:[^a-z+.\-:]|$))/i, ADD_URI_SAFE_ATTR: [], ...x });
export const csp = (net) => `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src blob: data:${net ? ' https: http:' : ''}; style-src 'unsafe-inline' blob:; font-src blob: data:${net ? ' https:' : ''}; media-src blob: data:; script-src 'none'; form-action 'none'; base-uri 'none'">`;
