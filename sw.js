// La Bàn Sĩ Quan Trẻ — Z181 · Service Worker v12.3
// Chiến lược: mỗi phiên bản cài TRỌN BỘ tệp vào một cache riêng (không trộn tệp giữa các phiên bản).
// Đổi CACHE_NAME khi phát hành bản mới → trình duyệt tải lại toàn bộ, xong mới kích hoạt.
const CACHE_NAME = 'la-ban-z181-v12.4';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.json',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
  './assets/hero.webp',
  './vendor/chart.umd.min.js',
  './vendor/lucide.min.js',
  './js/data.js',
  './js/content_tech.js',
  './js/content_career.js',
  './js/content_life_finance.js',
  './js/app.js',
  './js/v11_modules.js',
  './js/v12_modules.js',
  './js/v123_fixes.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      // cache: 'reload' → bỏ qua HTTP cache để chắc chắn lấy đúng tệp của phiên bản mới
      cache.addAll(ASSETS.map(url => new Request(url, { cache: 'reload' })))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k.startsWith('la-ban-z181-') && k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  let reqUrl;
  try {
    reqUrl = new URL(event.request.url);
  } catch (e) {
    return;
  }
  if (reqUrl.origin !== self.location.origin) return;

  // Cache-first trong phạm vi phiên bản hiện tại: mọi tệp đến từ cùng một bộ → không lệch phiên bản.
  event.respondWith(
    caches.open(CACHE_NAME).then(cache =>
      cache.match(event.request, { ignoreSearch: true }).then(cached => {
        if (cached) return cached;
        return fetch(event.request).then(res => {
          if (res && res.status === 200 && res.type === 'basic') cache.put(event.request, res.clone()).catch(() => {});
          return res;
        }).catch(() => {
          if (event.request.mode === 'navigate') return cache.match('./index.html');
          return Response.error();
        });
      })
    )
  );
});
