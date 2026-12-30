const M = import.meta.glob('../custom/*.js');
export default async function custom(root, def, ctx) { const f = M[`../custom/${def.m}.js`]; if (!f) throw new Error(`The “${def.m}” workspace is missing.`); const m = await f(); await m.default(root, def.o || {}, ctx); }
