// ================================================================
// BUMDes Desa Contoh — Service Worker v4 (Dynamic HTML Caching)
//
// STRATEGI YANG BENAR untuk TanStack Start SSR + Offline:
//
// 1. NAVIGASI (HTML pages):
//    - Online  → ambil dari server, simpan ke cache, return ke browser
//    - Offline → cari di cache, jika ada return HTML yg tersimpan
//    - Tidak ada cache → kembalikan offline.html
//
// 2. STATIC ASSETS (JS/CSS/Font/Image):
//    - Cache-First + Stale-While-Revalidate
//    - Semua bundle di-precache saat install
//
// MENGAPA STRATEGI SEBELUMNYA (App Shell) GAGAL:
// TanStack Start menggunakan React.hydrateRoot(document, ...) yang
// memerlukan HTML dari server persis sama strukturnya dengan yang
// akan dirender React. App Shell buatan kita ≠ HTML SSR server →
// hydration mismatch → React crash → blank page.
// ================================================================

const CACHE_VERSION = "v5";
const CACHE_NAME = `bumdes-pwa-${CACHE_VERSION}`;

// ─── INSTALL ────────────────────────────────────────────────────────────────────
// Pre-cache semua static assets agar tersedia saat offline.
// HTML pages akan di-cache secara dinamis saat user mengunjunginya online.
self.addEventListener("install", (event) => {
  console.log("[SW v4] Installing...");

  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      // Daftar semua static assets yang wajib di-cache
      // (sesuai dengan output build Vite yang ada di /assets/)
      const PRECACHE_LIST = [
        // Fallback offline page
        "/offline.html",
        // Icons & manifest
        "/manifest.json",
        "/icon.svg",
        "/icon-192.png",
        "/icon-512.png",
        // CSS bundle utama
        "/assets/styles-CS6cBxnS.css",
        // JS bundle utama (entry point React app)
        "/assets/index-DxORjuPe.js",
        // Core utilities
        "/assets/useNavigate-32fiAMWF.js",
        "/assets/routes-DJ7LAi8J.js",
        "/assets/auth-DPmLWZh0.js",
        "/assets/wifi-mShN6W8E.js",
        // Layout & shared components
        "/assets/AppShell-BwL1I5t-.js",
        "/assets/ui-_5v_VPDR.js",
        // Icons
        "/assets/shield-check-B6Whnt81.js",
        "/assets/trash-2-d_jyFrEn.js",
        "/assets/download-CTCDydYi.js",
        // Route-level chunks (setiap halaman)
        "/assets/_authenticated-BzHDqF6C.js",
        "/assets/_authenticated.dashboard-CPMWcMUQ.js",
        "/assets/_authenticated.keuangan-D2Eqk6xa.js",
        "/assets/_authenticated.inventaris-DHjUhEqC.js",
        "/assets/_authenticated.pelanggan-CTdiPKs6.js",
        "/assets/_authenticated.pelayanan-cSVUsR91.js",
        "/assets/_authenticated.monitoring-DuH4afo9.js",
        "/assets/_authenticated.laporan-Da0MNdSI.js",
        "/assets/_authenticated.sinkronisasi-tWBP0VM8.js",
        "/assets/_authenticated.pengaturan-8_oBkz0I.js",
        "/assets/_authenticated.unit-usaha-CIiQNkt8.js",
        "/assets/login-TUcfa6CO.js",
        // Chart library (recharts)
        "/assets/BarChart-Dwlx0Vfh.js",
      ];

      // Fetch dan cache satu per satu dengan error handling per-file
      // menggunakan cache.put() yang di-await dengan benar
      const results = await Promise.allSettled(
        PRECACHE_LIST.map(async (url) => {
          try {
            const response = await fetch(url, { cache: "no-cache" });
            if (response.ok) {
              // PENTING: await cache.put() agar benar-benar selesai tersimpan
              await cache.put(url, response);
              console.log("[SW v4] Cached:", url);
            }
          } catch (err) {
            console.warn("[SW v4] Gagal cache:", url, err.message);
          }
        }),
      );

      const failed = results.filter((r) => r.status === "rejected").length;
      console.log(
        `[SW v4] Install selesai. ${PRECACHE_LIST.length - failed}/${PRECACHE_LIST.length} assets berhasil di-cache.`,
      );
    }),
  );
  // skipWaiting hanya dipanggil setelah SEMUA caching selesai
  // (sudah dijamin oleh event.waitUntil di atas)
  self.skipWaiting();
});

// ─── ACTIVATE ───────────────────────────────────────────────────────────────────
self.addEventListener("activate", (event) => {
  console.log("[SW v4] Activating...");
  event.waitUntil(
    Promise.all([
      // Hapus semua cache versi lama
      caches.keys().then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter((name) => name !== CACHE_NAME)
            .map((name) => {
              console.log("[SW v4] Menghapus cache lama:", name);
              return caches.delete(name);
            }),
        ),
      ),
      // Ambil alih semua tab yang sedang buka segera
      self.clients.claim(),
    ]),
  );
});

// ─── FETCH ──────────────────────────────────────────────────────────────────────
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Hanya handle GET requests
  if (request.method !== "GET") return;
  // Abaikan non-HTTP protocols (chrome-extension, etc.)
  if (!url.protocol.startsWith("http")) return;

  // ── NAVIGASI & PREFETCH (request untuk halaman HTML) ────────────────────────
  // Ini yang paling kritis untuk offline support.
  // Gunakan "Network First, Cache Fallback" strategy:
  //   Online → ambil dari server (fresh SSR HTML) → simpan ke cache → return
  //   Offline → cari HTML yang sudah dicache → jika tidak ada → offline.html
  const isNavigate = request.mode === "navigate";
  const isPrefetch = request.headers.get("x-pwa-prefetch") === "1";

  if (isNavigate || isPrefetch) {
    event.respondWith(handleNavigationRequest(request));
    return;
  }

  // ── STATIC ASSETS (JS, CSS, image, font dari origin sendiri) ────────────────
  // Gunakan "Cache First, Network Fallback" strategy:
  //   Ada di cache → return dari cache (cepat!) + update cache di background
  //   Tidak ada di cache → fetch dari network → simpan ke cache → return
  if (isStaticAsset(url)) {
    event.respondWith(handleStaticAsset(request));
    return;
  }

  // ── GOOGLE FONTS (third-party) ───────────────────────────────────────────────
  // Cache First agar font tetap tampil saat offline
  if (isGoogleFont(url)) {
    event.respondWith(handleStaticAsset(request));
    return;
  }

  // Semua request lain: biarkan browser handle secara normal
});

// ─── HANDLER: Navigation (HTML pages) ──────────────────────────────────────────
async function handleNavigationRequest(request) {
  const cache = await caches.open(CACHE_NAME);

  try {
    // 1. Coba ambil dari network (fresh SSR HTML dari Vercel)
    const networkResponse = await fetch(request);

    if (networkResponse.ok) {
      // Simpan response SSR HTML ke cache untuk offline use nanti
      // Gunakan request.url sebagai key agar konsisten dengan cache.match
      await cache.put(request.url, networkResponse.clone());
      console.log("[SW v5] Cached navigation/prefetch:", request.url);
      return networkResponse;
    }

    // Jika server error (5xx), coba cache
    const cachedResponse = await cache.match(request);
    if (cachedResponse) return cachedResponse;

    return networkResponse;
  } catch {
    // OFFLINE: Tidak bisa reach server
    console.log("[SW v5] Offline — mencari cache untuk:", request.url);

    // 2. Coba cari HTML halaman ini di cache (exact URL match)
    // Gunakan ignoreVary: true karena Vercel SSR mungkin menambahkan Vary: Accept
    const exactCached = await cache.match(request.url, { ignoreVary: true, ignoreSearch: true });
    if (exactCached) {
      console.log("[SW v5] Serving cached page:", request.url);
      return exactCached;
    }

    // 3. Coba cari dengan URL tanpa query string/hash
    const cleanUrl = new URL(request.url);
    cleanUrl.search = "";
    cleanUrl.hash = "";
    const cleanCached = await cache.match(cleanUrl.toString(), {
      ignoreVary: true,
      ignoreSearch: true,
    });
    if (cleanCached) {
      console.log("[SW v5] Serving cached clean URL:", cleanUrl.toString());
      return cleanCached;
    }

    // 4. Last resort: sajikan offline.html
    console.log("[SW v5] Halaman tidak di-cache, menampilkan offline.html");
    const offlinePage = await cache.match("/offline.html", {
      ignoreVary: true,
      ignoreSearch: true,
    });
    if (offlinePage) return offlinePage;

    // 5. Jika offline.html juga tidak ada (edge case), return minimal HTML
    return new Response(
      `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8">
       <meta name="viewport" content="width=device-width,initial-scale=1">
       <title>Offline</title></head><body style="font-family:sans-serif;
       display:flex;align-items:center;justify-content:center;min-height:100vh;
       background:#0f172a;color:#f8fafc;text-align:center;padding:20px">
       <div><h2>🔌 Tidak Ada Koneksi</h2>
       <p style="color:#94a3b8;margin:12px 0">Buka aplikasi saat online terlebih dahulu
       agar halaman tersimpan di cache.</p>
       <button onclick="location.reload()" style="background:#f97316;color:#fff;
       border:none;padding:10px 20px;border-radius:8px;cursor:pointer;font-size:14px">
       Coba Lagi</button></div></body></html>`,
      { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } },
    );
  }
}

// ─── HANDLER: Static Assets (JS, CSS, images) ──────────────────────────────────
async function handleStaticAsset(request) {
  const cache = await caches.open(CACHE_NAME);

  // Cek cache dulu (Cache First)
  const cachedResponse = await cache.match(request);

  if (cachedResponse) {
    // Ada di cache → return segera (cepat!)
    // Update cache di background (Stale-While-Revalidate)
    fetch(request)
      .then(async (networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          await cache.put(request, networkResponse);
        }
      })
      .catch(() => {
        // Offline: tidak apa-apa, sudah serve dari cache
      });
    return cachedResponse;
  }

  // Tidak ada di cache → fetch dari network
  try {
    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      // Simpan ke cache untuk request berikutnya
      await cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch {
    // Offline dan tidak ada di cache
    // Jika file JS yang diminta (biasanya file lama dari cache sebelumnya),
    // jangan kembalikan text error karena akan membuat browser crash (SyntaxError)
    if (request.url.endsWith(".js")) {
      return new Response("/* JS lama tidak tersedia saat offline */", {
        status: 200,
        headers: { "Content-Type": "application/javascript" },
      });
    }

    return new Response("Asset tidak tersedia offline.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
}

// ─── HELPERS ────────────────────────────────────────────────────────────────────
function isStaticAsset(url) {
  return (
    url.origin === self.location.origin &&
    (url.pathname.startsWith("/assets/") ||
      /\.(js|mjs|css|svg|png|jpg|jpeg|ico|woff2?|ttf|webp|gif|json)$/.test(url.pathname))
  );
}

function isGoogleFont(url) {
  return (
    url.hostname.includes("fonts.googleapis.com") || url.hostname.includes("fonts.gstatic.com")
  );
}
