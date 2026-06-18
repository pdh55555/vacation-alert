// sw.js — 최소 서비스워커 (PWA 설치용, 캐시 안 함 → 항상 최신 화면)
// 옛 버전이 캐시로 남아 생기는 문제를 막기 위해 네트워크 우선으로 동작합니다.

self.addEventListener('install', function (e) {
  self.skipWaiting(); // 새 버전 즉시 적용
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  // 항상 네트워크에서 받아오고, 오프라인일 때만 캐시 시도
  e.respondWith(
    fetch(e.request).catch(function () { return caches.match(e.request); })
  );
});
