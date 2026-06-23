const CACHE_NAME = "bumdes-sync-pro-v1";
const STATIC_ASSETS = ["/", "/manifest.json", "/icon.svg", "/icon-192.png", "/icon-512.png"];

// Install Event: Cache core files immediately
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => {
        console.log("[Service Worker] Pre-caching offline app shell");
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => self.skipWaiting()),
  );
});

// Activate Event: Clean up old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cache) => {
            if (cache !== CACHE_NAME) {
              console.log("[Service Worker] Clearing old cache:", cache);
              return caches.delete(cache);
            }
          }),
        );
      })
      .then(() => self.clients.claim()),
  );
});

// Fetch Event: Handle requests with specific strategies
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // 1. Navigation requests (HTML pages / routes)
  // Serve network-first, fallback to the root '/' shell if offline
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          // Keep a copy of the latest document in cache
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, responseClone);
          });
          return response;
        })
        .catch(() => {
          // If offline, serve the cached root / index shell
          return caches.match("/").then((cachedResponse) => {
            return cachedResponse || caches.match("/index.html");
          });
        }),
    );
    return;
  }

  // 2. Static assets & Third-party assets (fonts, styles, scripts)
  // Serve from cache first, fetch from network in background (Stale-While-Revalidate)
  const isStaticAsset =
    url.origin === self.location.origin &&
    (url.pathname.includes("/assets/") ||
      url.pathname.endsWith(".js") ||
      url.pathname.endsWith(".css") ||
      url.pathname.endsWith(".svg") ||
      url.pathname.endsWith(".png") ||
      url.pathname.endsWith(".jpg") ||
      url.pathname.endsWith(".jpeg") ||
      url.pathname.endsWith(".ico") ||
      url.pathname.endsWith(".woff2"));

  const isGoogleFont =
    url.hostname.includes("fonts.googleapis.com") || url.hostname.includes("fonts.gstatic.com");

  if (isStaticAsset || isGoogleFont) {
    event.respondWith(
      caches.match(request).then((cachedResponse) => {
        const fetchPromise = fetch(request)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200) {
              const responseClone = networkResponse.clone();
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(request, responseClone);
              });
            }
            return networkResponse;
          })
          .catch((err) => {
            console.warn("[Service Worker] Background fetch failed for asset:", url.pathname, err);
          });

        // Return cached response immediately if available, otherwise wait for network fetch
        return cachedResponse || fetchPromise;
      }),
    );
    return;
  }

  // 3. Default: Network-only for API requests and server functions
  // (Data updates are local-first in localStorage, so this remains lightweight)
});
