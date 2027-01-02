// 一度読んだものを端末に残し、次から速く開く。版(1.8.1)が変わると入れ替える
const NAME = 'crossroads-1.8.1', CORE = ['./', 'index.html', 'css/style.css', 'js/game.js', 'vendor/three.min.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('crossroads-') && k !== NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const keep = r => { if (r.ok && r.status === 200) { const z = r.clone(); e.waitUntil(caches.open(NAME).then(c => c.put(e.request, z)).catch(() => {})); } return r; };
  // ページそのものは新しいほうを優先し、つながらないときだけ手元のものを使う
  if (e.request.mode === 'navigate') return e.respondWith(fetch(e.request).then(keep).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
  e.respondWith(caches.open(NAME).then(c => c.match(e.request)).then(r => r || fetch(e.request).then(keep)));
});
