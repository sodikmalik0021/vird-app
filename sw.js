/* Работа без интернета и напоминания */
const V = 'vird-app-8', PICS = 'vird-app-pics-5';
const SHELL = ['./', 'app.css', 'app.js', 'lang.js', 'foto.js', 'quran.js', 'dua.js', 'plus.js', 'start.js', 'manifest.json', 'icon.svg', 'icon-192.png', 'font/cyrillic.woff2', 'font/latin.woff2'];
self.addEventListener('install', e => e.waitUntil(Promise.race([caches.open(V).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).catch(() => { }), new Promise(r => setTimeout(r, 4000))]).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('vird-app-') && x !== V && x !== PICS).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (/\/(img|font|q)\//.test(u.pathname)) {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(x => { if (x.ok) { const c = x.clone(); caches.open(PICS).then(k => k.put(r, c)); } return x; })));
    return;
  }
  const key = r.mode === 'navigate' ? './' : r;
  const net = fetch(r, { cache: 'no-cache' }).then(x => { if (x.ok) { const c = x.clone(); caches.open(V).then(k => k.put(key, c)); } return x; });
  const slow = new Promise(res => setTimeout(res, 3500)).then(() => caches.match(key));
  e.respondWith(Promise.race([net, slow.then(m => m || net)]).catch(() => caches.match(key).then(m => m || Response.error())));
});
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch (_) {}
  e.waitUntil(self.registration.showNotification(d.title || 'Вирд', { body: d.body || '', icon: 'icon-192.png', badge: 'badge.png', tag: d.tag || 'vird-day', renotify: true, data: { url: './' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const url = self.registration.scope;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => { for (const c of l) if (c.url.startsWith(url)) return c.focus(); return self.clients.openWindow(url); }));
});
