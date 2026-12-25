// Service worker: lưu toàn bộ app vào máy để mở được khi không có mạng (kể cả ở nước ngoài).
// Có mạng thì tải bản mới ở nền; lần mở sau dùng bản mới.
const VERSION = 'v1.1-a739e5a6';
const CACHE = 'son5-app-' + VERSION;
const FILES = ["./", "index.html", "app.css", "tranh-tu.js", "am-thanh.js", "app.js", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "fonts/fonts.css", "fonts/be-vietnam-pro-latin-400-normal.woff2", "fonts/be-vietnam-pro-latin-500-normal.woff2", "fonts/be-vietnam-pro-latin-600-normal.woff2", "fonts/be-vietnam-pro-latin-700-normal.woff2", "fonts/be-vietnam-pro-latin-ext-400-normal.woff2", "fonts/be-vietnam-pro-latin-ext-500-normal.woff2", "fonts/be-vietnam-pro-latin-ext-600-normal.woff2", "fonts/be-vietnam-pro-latin-ext-700-normal.woff2", "fonts/be-vietnam-pro-vietnamese-400-normal.woff2", "fonts/be-vietnam-pro-vietnamese-500-normal.woff2", "fonts/be-vietnam-pro-vietnamese-600-normal.woff2", "fonts/be-vietnam-pro-vietnamese-700-normal.woff2", "fonts/zen-kaku-gothic-new-400.woff2", "fonts/zen-kaku-gothic-new-500.woff2", "fonts/zen-kaku-gothic-new-700.woff2", "giao-dien.js", "fonts/jetbrains-mono-latin-400-normal.woff2", "fonts/jetbrains-mono-latin-600-normal.woff2", "fonts/jetbrains-mono-vietnamese-400-normal.woff2", "fonts/jetbrains-mono-vietnamese-600-normal.woff2", "fonts/klee-one-600.woff2", "fonts/newsreader-latin-400-normal.woff2", "fonts/newsreader-latin-600-normal.woff2", "fonts/newsreader-vietnamese-400-normal.woff2", "fonts/newsreader-vietnamese-600-normal.woff2", "fonts/shippori-mincho-600.woff2", "tranh.js"];
// cache:'reload' = luôn tải từ máy chủ, không lấy bản cũ trong bộ nhớ đệm (GitHub Pages cho giữ 10 phút) → không kẹt ở bản cũ
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('son5-app-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // âm thanh do am-thanh.js tự cất ở kho riêng (son5-am-thanh), cập nhật app không phải tải lại 35 MB
  if (new URL(req.url).pathname.includes('/audio/')) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const k = req.mode === 'navigate' ? new URL('./', self.registration.scope).href : req;
    const hit = await cache.match(k, { ignoreSearch: true });
    if (hit) return hit;
    try { const res = await fetch(req); if (res.ok) cache.put(req, res.clone()); return res; }
    catch (err) { return (await cache.match(new URL('./', self.registration.scope).href)) || Response.error(); }
  })());
});
