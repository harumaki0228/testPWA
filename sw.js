const CACHE_NAME = 'listening-app-v1';
const urlsToCache = [
  './index.html',
  './manifest.json',
  './source/01_track_1.mp3' // 使う音声ファイル名に合わせる
];

// インストール時にファイルをキャッシュ
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

// オフライン時はキャッシュから返す
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) { return response; }
        return fetch(event.request);
      })
  );
});