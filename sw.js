// Service worker: lưu toàn bộ app vào máy để mở được khi không có mạng.
// Có mạng thì lặng lẽ tải bản mới; lần mở sau dùng bản mới (app báo "Đã có bản cập nhật").
const VERSION = '98aad788f2-light1';
const CACHE = 'tusach-' + VERSION;
const FILES = ["fonts/Nunito.ttf", "fonts/Lora.ttf", "./", "fonts/be-vietnam-pro-latin-400-normal.woff2", "fonts/be-vietnam-pro-latin-500-normal.woff2", "fonts/be-vietnam-pro-latin-600-normal.woff2", "fonts/be-vietnam-pro-latin-ext-400-normal.woff2", "fonts/be-vietnam-pro-latin-ext-500-normal.woff2", "fonts/be-vietnam-pro-latin-ext-600-normal.woff2", "fonts/be-vietnam-pro-vietnamese-400-normal.woff2", "fonts/be-vietnam-pro-vietnamese-500-normal.woff2", "fonts/be-vietnam-pro-vietnamese-600-normal.woff2", "fonts/fonts.css", "fonts/literata-latin-400-italic.woff2", "fonts/literata-latin-400-normal.woff2", "fonts/literata-latin-600-normal.woff2", "fonts/literata-latin-ext-400-italic.woff2", "fonts/literata-latin-ext-400-normal.woff2", "fonts/literata-latin-ext-600-normal.woff2", "fonts/literata-vietnamese-400-italic.woff2", "fonts/literata-vietnamese-400-normal.woff2", "fonts/literata-vietnamese-600-normal.woff2", "fonts/newsreader-latin-400-italic.woff2", "fonts/newsreader-latin-400-normal.woff2", "fonts/newsreader-latin-500-normal.woff2", "fonts/newsreader-latin-600-normal.woff2", "fonts/newsreader-latin-ext-400-italic.woff2", "fonts/newsreader-latin-ext-400-normal.woff2", "fonts/newsreader-latin-ext-500-normal.woff2", "fonts/newsreader-latin-ext-600-normal.woff2", "fonts/newsreader-vietnamese-400-italic.woff2", "fonts/newsreader-vietnamese-400-normal.woff2", "fonts/newsreader-vietnamese-500-normal.woff2", "fonts/newsreader-vietnamese-600-normal.woff2", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "index.html", "js/app.js", "js/formats.js", "js/marks.js", "js/scroller.js", "js/store.js", "js/views.js", "manifest.webmanifest", "vendor/jszip.min.js", "vendor/pdf.min.mjs", "vendor/pdf.worker.min.mjs", "js/giao-dien.js", "fonts/jetbrains-mono-latin-400-normal.woff2", "fonts/jetbrains-mono-latin-600-normal.woff2", "fonts/jetbrains-mono-vietnamese-400-normal.woff2", "fonts/jetbrains-mono-vietnamese-600-normal.woff2", "js/tranh.js"];

// Máy đang giữ bản Tủ Sách cũ (chưa biết có app Sổ từ N5) sẽ mở nhầm Tủ Sách ở địa chỉ so-tu-n5/.
// Gặp cửa sổ như vậy thì bản này nhận việc ngay và mở lại đúng app; các trường hợp khác vẫn chờ lần mở sau như cũ.
const lacVaoN5 = async () => (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).filter(c => c.url.startsWith(self.registration.scope + 'so-tu-n5/'));
self.addEventListener('install', e => {
  // cache:'reload' = luôn tải từ máy chủ, không lấy bản cũ trong bộ nhớ đệm (GitHub Pages cho giữ 10 phút) → không kẹt ở bản cũ
  e.waitUntil((async () => {
    await (await caches.open(CACHE)).addAll(FILES.map(f => new Request(f, { cache: 'reload' })));
    if ((await lacVaoN5()).length) await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('tusach-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
    // chỉ mở lại cửa sổ do chính service worker này đang giữ (tức là đang hiện nhầm Tủ Sách)
    for (const c of await self.clients.matchAll({ type: 'window' })) if (c.url.startsWith(self.registration.scope + 'so-tu-n5/')) c.navigate(c.url).catch(() => {});
  })());
});
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // app Trợ lý (tro-ly/) và Sổ từ N5 (so-tu-n5/) nằm ở thư mục con, có service worker riêng — không xử lý ở đây
  if (/\/(tro-ly|so-tu-n5)\//.test(new URL(req.url).pathname)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // mở app (điều hướng) luôn trả về trang chính đã lưu
    const key = req.mode === 'navigate' ? new URL('./', self.registration.scope).href : req;
    const hit = await cache.match(key, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res.ok) cache.put(req, res.clone());
      return res;
    } catch {
      return req.mode === 'navigate' ? (await cache.match('./index.html')) || Response.error() : Response.error();
    }
  })());
});
