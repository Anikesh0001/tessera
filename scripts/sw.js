// Offline support. finish.mjs fills in the three constants at build time.
const APP = 'tessera-app-__VERSION__', LIB = 'tessera-lib-__LIB__', PRE = __PRECACHE__;
const ROOT = new URL(self.registration.scope).pathname;
const BIG = /^(tex|models|vision|ocr|pdfjs|fonts)\//;
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(APP).then(async (c) => { await c.add(new Request(ROOT, { cache: 'reload' })); if (navigator.connection?.saveData) return; await Promise.all(PRE.map((u) => c.add(ROOT + u).catch(() => {}))); }));
});
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  // keep one older app cache so a tab opened before an update can still load its parts
  const all = await caches.keys(), app = all.filter((k) => k.startsWith('tessera-app-')).sort();
  await Promise.all([...app.slice(0, -2), ...all.filter((k) => k.startsWith('tessera-lib-') && k !== LIB)].map((k) => caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(ROOT) || r.headers.has('range')) return;
  if (r.mode === 'navigate') { const p = u.pathname.slice(ROOT.length); if (/\.\w+$/.test(p) && p !== 'index.html') return; e.respondWith(fetch(r).catch(async () => (await caches.match(ROOT)) || Response.error())); return; }
  const p = u.pathname.slice(ROOT.length), lib = BIG.test(p); if (!lib && !p.startsWith('assets/')) return;
  e.respondWith((async () => { const hit = await caches.match(r.url); if (hit) return hit; const x = await fetch(r); if (x.status === 200 && !/text\/html/.test(x.headers.get('content-type') || '')) { const y = x.clone(); e.waitUntil(caches.open(lib ? LIB : APP).then((c) => c.put(r.url, y)).catch(() => {})); } return x; })());
});
