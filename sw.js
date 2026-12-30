/* Работа без интернета и напоминания */
const V = 'vird-app-18', PICS = 'vird-app-pics-6';
const SHELL = ['./', 'app.css', 'app.js', 'lang.js', 'foto.js', 'quran.js', 'audio.js', 'mushaf.js', 'dua.js', 'plus.js', 'sovet.js', 'day.js', 'start.js', 'manifest.json', 'icon.svg', 'icon-192.png', 'font/cyrillic.woff2', 'font/latin.woff2'];
self.addEventListener('install', e => e.waitUntil(Promise.race([caches.open(V).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).catch(() => { }), new Promise(r => setTimeout(r, 4000))]).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('vird-app-') && x !== V && x !== PICS).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (/\/(au|az)\//.test(u.pathname)) { e.respondWith(sound(r, u)); return; }
  if (/\/(img|font|q)\//.test(u.pathname)) {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(x => { if (x.ok) { const c = x.clone(); caches.open(PICS).then(k => k.put(r, c)); } return x; })));
    return;
  }
  const key = r.mode === 'navigate' ? './' : r;
  const net = fetch(r, { cache: 'no-cache' }).then(x => { if (x.ok) { const c = x.clone(); caches.open(V).then(k => k.put(key, c)); } return x; });
  const slow = new Promise(res => setTimeout(res, 3500)).then(() => caches.match(key));
  e.respondWith(Promise.race([net, slow.then(m => m || net)]).catch(() => caches.match(key).then(m => m || Response.error())));
});
/* Звук из памяти телефона. iPhone просит файл кусками, поэтому отдаём именно тот кусок, который он попросил. */
async function sound(r, u) {
  const key = u.origin + u.pathname; let m = await caches.match(key);
  if (!m) { const au = u.pathname.match(/\/au\/(.+)$/); m = await fetch(au ? 'https://cdn.mp3quran.net/audio/' + au[1].replace('/', '/r1/') : key); if (m.status !== 200) return m; const c = m.clone(); if (!au) caches.open(PICS).then(k => k.put(key, c)); }
  const g = /bytes=(\d+)-(\d*)/.exec(r.headers.get('range') || ''), b = await m.blob(), n = b.size, H = { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes' };
  if (!g) return new Response(b, { headers: { ...H, 'Content-Length': n } });
  const x = +g[1], y = g[2] ? Math.min(+g[2], n - 1) : n - 1; if (x >= n) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + n } });
  return new Response(b.slice(x, y + 1), { status: 206, headers: { ...H, 'Content-Range': `bytes ${x}-${y}/${n}`, 'Content-Length': y - x + 1 } });
}
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch (_) {}
  e.waitUntil(self.registration.showNotification(d.title || 'Вирд', { body: d.body || '', icon: 'icon-192.png', badge: 'badge.png', tag: d.tag || 'vird-day', renotify: true, data: { url: './' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const url = self.registration.scope, go = e.notification.tag === 'vird-y' ? 'yasin' : '';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => { for (const c of l) if (c.url.startsWith(url)) { if (go) c.postMessage({ go }); return c.focus(); } return self.clients.openWindow(url + (go ? '#' + go : '')); }));
});
