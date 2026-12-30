// node scripts/try.mjs text [filter]  — run each text/calc tool on its own sample and print the result
const [,, f, q] = process.argv; const m = (await import('../src/tools/' + f + '.js')).default;
for (const [id,,,,, d] of m) { if (q && !id.includes(q)) continue; if (!['text', 'calc', 'gen', 'css'].includes(d.e)) continue;
  const o = Object.fromEntries((d.f || []).filter(f => f.k).map((f) => [f.k, typeof f.v == 'function' ? f.v() : f.v])); if ('pw' in o) o.pw = 'x';
  try { const r = d.e == 'text' ? await d.run(typeof d.s == 'function' ? d.s() : d.s || '', o, d.s2 || '') : await d.run(o); console.log(id + ' → ' + JSON.stringify(r)?.slice(0, +process.env.N || 160)); } catch (e) { console.log('!!', id, e.message); } }
console.log(m.length);
