// ============================================================
// BUMDes Desa Benan — Service Worker v3 (Offline-First Hybrid)
// Strategi: App Shell Architecture dengan HTML yang di-embed
// langsung di dalam SW sehingga tidak butuh jaringan sama sekali.
// ============================================================

const CACHE_VERSION = "v3";
const CACHE_NAME = `bumdes-sync-pro-${CACHE_VERSION}`;

// App Shell HTML yang di-embed — ini adalah halaman fallback
// yang akan di-serve saat offline untuk SEMUA navigasi.
// Browser kemudian akan menjalankan JS dan TanStack Router
// akan membaca localStorage + URL dan merender halaman yang benar.
const APP_SHELL_HTML = `<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#F97316" />
    <title>SI BUMDes Desa Benan</title>
    <link rel="manifest" href="/manifest.json" />
    <link rel="stylesheet" href="/assets/styles-CS6cBxnS.css" />
    <style>
      /* Loading screen sementara sambil JS di-load */
      #pwa-loading {
        position: fixed; inset: 0; background: #fff;
        display: flex; flex-direction: column;
        align-items: center; justify-content: center;
        font-family: Inter, sans-serif; z-index: 9999;
      }
      .dark #pwa-loading { background: #0f172a; }
      #pwa-loading svg { width: 56px; height: 56px; margin-bottom: 20px; }
      #pwa-loading p { color: #64748b; font-size: 14px; margin-top: 8px; }
      @keyframes spin { to { transform: rotate(360deg); } }
      #pwa-spinner {
        width: 32px; height: 32px; border: 3px solid #f1f5f9;
        border-top-color: #F97316; border-radius: 50%;
        animation: spin 0.8s linear infinite; margin-top: 16px;
      }
    </style>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" />
  </head>
  <body>
    <div id="pwa-loading">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
        <defs>
          <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FB923C"/>
            <stop offset="100%" stop-color="#EA580C"/>
          </linearGradient>
        </defs>
        <rect width="512" height="512" rx="112" fill="url(#bg)"/>
        <rect x="128" y="340" width="256" height="32" rx="8" fill="#fff"/>
        <rect x="160" y="240" width="24" height="84" rx="4" fill="#fff"/>
        <rect x="244" y="240" width="24" height="84" rx="4" fill="#fff"/>
        <rect x="328" y="240" width="24" height="84" rx="4" fill="#fff"/>
        <path d="M256 120L396 224H116Z" fill="#fff"/>
      </svg>
      <p>BUMDes Desa Benan</p>
      <div id="pwa-spinner"></div>
      <p style="font-size:12px;margin-top:6px;">Memuat aplikasi...</p>
    </div>
    <script type="module" async>import("/assets/index-zwJXJThV.js")</script>
  </body>
</html>`;

// ─── INSTALL ───────────────────────────────────────────────────────────────────
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(async (cache) => {
        console.log("[SW v3] Install — pre-caching assets");

        // 1. Simpan App Shell HTML secara manual (tidak butuh network)
        await cache.put(
          new Request("/__app-shell"),
          new Response(APP_SHELL_HTML, {
            headers: { "Content-Type": "text/html; charset=utf-8" },
          }),
        );

        // 2. Pre-cache aset statis yang kita tahu pasti ada
        const staticAssets = ["/manifest.json", "/icon.svg", "/icon-192.png", "/icon-512.png"];

        await Promise.allSettled(
          staticAssets.map((url) =>
            fetch(url)
              .then((res) => {
                if (res.ok) cache.put(url, res);
              })
              .catch(() => {}),
          ),
        );

        // 3. Pre-cache semua JS/CSS bundle utama
        const mainBundles = [
          "/assets/styles-CS6cBxnS.css",
          "/assets/index-zwJXJThV.js",
          "/assets/useNavigate-32fiAMWF.js",
          "/assets/AppShell-B-8yD3i8.js",
          "/assets/auth-DPmLWZh0.js",
          "/assets/login-DsmkSYHd.js",
          "/assets/wifi-mShN6W8E.js",
        ];

        await Promise.allSettled(
          mainBundles.map((url) =>
            fetch(url)
              .then((res) => {
                if (res.ok) cache.put(url, res);
              })
              .catch(() => {}),
          ),
        );

        // 4. Pre-cache semua route chunk JS
        const routeChunks = [
          "/assets/_authenticated-CFFd4hZD.js",
          "/assets/_authenticated.dashboard-Dlt7CEQn.js",
          "/assets/_authenticated.keuangan-CthCN6Xd.js",
          "/assets/_authenticated.inventaris-DZ2uvKSf.js",
          "/assets/_authenticated.pelanggan-DZljHxF4.js",
          "/assets/_authenticated.pelayanan-c0LkNfaY.js",
          "/assets/_authenticated.monitoring-D8pxDtF5.js",
          "/assets/_authenticated.laporan-DgsKUot5.js",
          "/assets/_authenticated.sinkronisasi-t9iKrYhC.js",
          "/assets/_authenticated.pengaturan-BnBUbE34.js",
          "/assets/_authenticated.unit-usaha-CaKkC_Jn.js",
          "/assets/BarChart-Dwlx0Vfh.js",
          "/assets/routes-DJ7LAi8J.js",
          "/assets/shield-check-B6Whnt81.js",
          "/assets/trash-2-d_jyFrEn.js",
          "/assets/download-CTCDydYi.js",
          "/assets/ui-_5v_VPDR.js",
        ];

        await Promise.allSettled(
          routeChunks.map((url) =>
            fetch(url)
              .then((res) => {
                if (res.ok) cache.put(url, res);
              })
              .catch(() => {}),
          ),
        );

        console.log("[SW v3] Install selesai");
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
              console.log("[SW v3] Menghapus cache lama:", name);
              return caches.delete(name);
            }),
        ),
      )
      .then(() => {
        console.log("[SW v3] Aktif — mengklaim semua client");
        return self.clients.claim();
      }),
  );
});

// ─── FETCH ─────────────────────────────────────────────────────────────────────
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Hanya tangani request GET
  if (request.method !== "GET") return;

  // Abaikan chrome-extension dan protokol non-http
  if (!url.protocol.startsWith("http")) return;

  // ── 1. NAVIGASI HALAMAN (dokumen HTML) ──────────────────────────────────────
  // Strategi: Network First. Jika online, ambil dari server dan cache.
  // Jika offline, SELALU sajikan App Shell HTML yang sudah di-embed di SW.
  // App Shell + TanStack Router akan membaca URL dan merender halaman yg benar.
  if (request.mode === "navigate") {
    event.respondWith(handleNavigation(request));
    return;
  }

  // ── 2. ASET STATIS (JS, CSS, Gambar, Font lokal) ────────────────────────────
  // Strategi: Cache First → jika ada di cache langsung sajikan,
  // update cache di background (Stale-While-Revalidate).
  const isLocalAsset =
    url.origin === self.location.origin &&
    (url.pathname.startsWith("/assets/") ||
      /\.(js|css|svg|png|jpg|jpeg|ico|woff2?|ttf|webp|gif)$/.test(url.pathname));

  if (isLocalAsset) {
    event.respondWith(cacheFirstSWR(request));
    return;
  }

  // ── 3. GOOGLE FONTS ─────────────────────────────────────────────────────────
  // Cache First supaya font tetap tampil saat offline
  const isGoogleFont =
    url.hostname.includes("fonts.googleapis.com") || url.hostname.includes("fonts.gstatic.com");

  if (isGoogleFont) {
    event.respondWith(cacheFirstSWR(request));
    return;
  }

  // ── 4. DEFAULT: Network Only ─────────────────────────────────────────────────
  // API calls, Vercel serverless functions, dll.
});

// ─── HANDLER FUNCTIONS ─────────────────────────────────────────────────────────

async function handleNavigation(request) {
  try {
    // Coba network dulu
    const networkResponse = await fetch(request.clone(), {
      // Timeout 5 detik agar tidak terlalu lama menunggu
      signal: AbortSignal.timeout ? AbortSignal.timeout(5000) : undefined,
    });

    if (networkResponse.ok) {
      // Simpan response ke cache untuk penggunaan mendatang (tidak kita pakai saat offline,
      // karena kita pakai App Shell, tapi berguna untuk inspeksi)
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, networkResponse.clone()).catch(() => {});
      return networkResponse;
    }

    return networkResponse;
  } catch {
    // OFFLINE: Sajikan App Shell HTML yang sudah di-embed di SW
    // (tidak perlu network, tidak ada redirect loop)
    console.log("[SW v3] Offline — menyajikan App Shell untuk:", request.url);
    return serveAppShell();
  }
}

async function serveAppShell() {
  // Coba ambil dari cache dulu (untuk versi yang sudah di-update)
  const cached = await caches.match("/__app-shell");
  if (cached) return cached;

  // Fallback: buat response dari string yang sudah di-embed
  return new Response(APP_SHELL_HTML, {
    status: 200,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}

async function cacheFirstSWR(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);

  // Update cache di background tanpa menunggu
  const fetchAndUpdate = fetch(request)
    .then((networkResponse) => {
      if (networkResponse && networkResponse.status === 200) {
        cache.put(request, networkResponse.clone()).catch(() => {});
      }
      return networkResponse;
    })
    .catch(() => null);

  // Jika ada di cache, sajikan langsung (cepat) + update di background
  if (cached) {
    fetchAndUpdate; // fire and forget
    return cached;
  }

  // Jika tidak ada di cache, tunggu network
  const networkResponse = await fetchAndUpdate;
  return networkResponse || new Response("Asset tidak tersedia offline", { status: 503 });
}
