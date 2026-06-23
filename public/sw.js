// BUMDes Desa Benan — Service Worker v2
// Strategi: Cache-First untuk aset statis, Network-First untuk navigasi halaman.

const CACHE_VERSION = "v2";
const CACHE_NAME = `bumdes-sync-pro-${CACHE_VERSION}`;

const PRECACHE_ASSETS = [
  "/",
  "/login",
  "/manifest.json",
  "/icon.svg",
  "/icon-192.png",
  "/icon-512.png",
];

// ─── INSTALL ───────────────────────────────────────────────────────────────────
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => {
        console.log("[SW] Pre-caching core assets");
        // addAll akan gagal jika salah satu asset tidak ditemukan,
        // jadi kita tambahkan satu per satu untuk ketahanan.
        return Promise.allSettled(PRECACHE_ASSETS.map((url) => cache.add(url).catch(() => {})));
      })
      .then(() => self.skipWaiting()),
  );
});

// ─── ACTIVATE ──────────────────────────────────────────────────────────────────
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter((name) => name !== CACHE_NAME)
            .map((name) => {
              console.log("[SW] Menghapus cache lama:", name);
              return caches.delete(name);
            }),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

// ─── FETCH ─────────────────────────────────────────────────────────────────────
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Abaikan request non-GET dan request ke luar origin
  if (request.method !== "GET") return;
  if (!url.origin.includes(self.location.hostname) && !isAllowedThirdParty(url)) return;

  // 1. Navigasi halaman → Network First, fallback ke cache root "/"
  if (request.mode === "navigate") {
    event.respondWith(networkFirstWithFallback(request));
    return;
  }

  // 2. Aset statis (JS, CSS, gambar, font) → Cache First (Stale-While-Revalidate)
  if (isStaticAsset(url)) {
    event.respondWith(cacheFirstWithRevalidate(request));
    return;
  }

  // 3. Font Google → Cache First
  if (isGoogleFont(url)) {
    event.respondWith(cacheFirstWithRevalidate(request));
    return;
  }

  // 4. Default: Network only (untuk API calls, SSR endpoints, dsb.)
});

// ─── HELPERS ───────────────────────────────────────────────────────────────────

function isStaticAsset(url) {
  return (
    url.origin === self.location.origin &&
    (url.pathname.startsWith("/assets/") ||
      /\.(js|css|svg|png|jpg|jpeg|ico|woff|woff2|ttf|webp|gif)$/.test(url.pathname))
  );
}

function isGoogleFont(url) {
  return (
    url.hostname.includes("fonts.googleapis.com") || url.hostname.includes("fonts.gstatic.com")
  );
}

function isAllowedThirdParty(url) {
  return isGoogleFont(url);
}

async function networkFirstWithFallback(request) {
  try {
    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch {
    // Offline: sajikan dari cache, atau fallback ke root "/"
    const cached =
      (await caches.match(request)) || (await caches.match("/")) || (await caches.match("/login"));
    if (cached) return cached;
    // Jika benar-benar tidak ada cache sama sekali
    return new Response(
      "<h1>Aplikasi sedang offline</h1><p>Silakan hubungkan internet dan coba lagi.</p>",
      {
        status: 503,
        headers: { "Content-Type": "text/html; charset=utf-8" },
      },
    );
  }
}

async function cacheFirstWithRevalidate(request) {
  const cached = await caches.match(request);
  const fetchPromise = fetch(request)
    .then(async (networkResponse) => {
      if (networkResponse && networkResponse.status === 200) {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, networkResponse.clone());
      }
      return networkResponse;
    })
    .catch(() => null);

  return cached || (await fetchPromise);
}
