// Builds src/catalog.json: the light index the shell needs (no tool code).
import fs from 'fs';
const files = ['image', 'docs', 'data', 'dev', 'text', 'design', 'calc', 'life'], out = [];
for (const f of files) for (const [id, name, cat, desc, kw, d] of (await import(`../src/tools/${f}.js`)).default) out.push([id, name, cat, desc, kw, f, typeof d.accept === 'string' ? d.accept : '', d.multi ? 1 : 0]);
const order = 'images pdf media social design text data developer security files study plan business utilities'.split(' ');
out.sort((a, b) => order.indexOf(a[2]) - order.indexOf(b[2]));
fs.writeFileSync(new URL('../src/catalog.json', import.meta.url), '[\n' + out.map((x) => JSON.stringify(x)).join(',\n') + '\n]\n');
console.log('catalog', out.length);
