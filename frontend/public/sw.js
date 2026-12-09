const CACHE_VERSION = 'haru-pwa-v3';
const SHELL_ASSETS = [
  '/',
  '/manifest.json',
  '/icons/haru-icon.svg',
  '/images/haru-sensei-chibi.jpg',
  '/flashcard',
  '/courses',
];

const CACHEABLE_API_PREFIXES = [
  '/api/courses',
  '/api/lessons',
  '/api/vocabulary',
  '/api/kanji',
  '/api/srs/due',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(SHELL_ASSETS).catch(() => undefined)),
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_VERSION)
          .map((key) => caches.delete(key)),
      ),
    ),
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Never cache authentication or payment state
  if (url.pathname.startsWith('/api/auth') || url.pathname.startsWith('/api/billing')) {
    return;
  }

  // Static Next.js assets, images & SVG icons: cache-first
  if (
    url.pathname.startsWith('/_next/static/') ||
    url.pathname.startsWith('/icons/') ||
    url.pathname.startsWith('/images/')
  ) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((res) => {
          if (res.ok) {
            const clone = res.clone();
            caches.open(CACHE_VERSION).then((c) => c.put(request, clone));
          }
          return res;
        });
      }),
    );
    return;
  }

  // Curriculum & SRS API reads: network-first with offline cache fallback
  const isCacheableApi = CACHEABLE_API_PREFIXES.some((prefix) =>
    url.pathname.startsWith(prefix),
  );
  if (isCacheableApi || request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res.ok) {
            const clone = res.clone();
            caches.open(CACHE_VERSION).then((c) => c.put(request, clone));
          }
          return res;
        })
        .catch(() =>
          caches.match(request).then((cached) => {
            if (cached) return cached;
            if (request.mode === 'navigate') {
              return caches.match('/').then((home) => home || new Response('Offline', { status: 503 }));
            }
            return new Response(
              JSON.stringify({ message: 'Đang ngoại tuyến, chưa có bản lưu cho mục này.' }),
              { status: 503, headers: { 'Content-Type': 'application/json' } },
            );
          }),
        ),
    );
  }
});

