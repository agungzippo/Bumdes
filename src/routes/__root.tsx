import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Halaman tidak ditemukan</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Halaman yang Anda cari tidak tersedia atau telah dipindahkan.
        </p>
        <div className="mt-6">
          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Ke Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Halaman gagal dimuat
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">Terjadi kesalahan. Coba muat ulang.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Coba lagi
          </button>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#F97316" },
      { title: "SI BUMDes Desa Benan" },
      {
        name: "description",
        content:
          "Sistem Informasi BUMDes Desa Benan berbasis Offline-Online untuk pelayanan dan administrasi terintegrasi.",
      },
      { property: "og:title", content: "SI BUMDes Desa Benan" },
      {
        property: "og:description",
        content: "Sistem Informasi BUMDes Desa Benan berbasis Offline-Online.",
      },
      { property: "og:type", content: "website" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "default" },
      { name: "apple-mobile-web-app-title", content: "BUMDes Benan" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap",
      },
      { rel: "manifest", href: "/manifest.json" },
      { rel: "apple-touch-icon", href: "/icon-192.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;

    const registerSW = async () => {
      try {
        const registration = await navigator.serviceWorker.register("/sw.js");
        console.log("[SW] Registered, scope:", registration.scope);

        // Dengarkan jika ada SW baru yang terpasang
        registration.addEventListener("updatefound", () => {
          const newWorker = registration.installing;
          if (!newWorker) return;
          newWorker.addEventListener("statechange", () => {
            if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
              // SW baru siap — reload untuk mendapatkan versi terbaru
              console.log("[SW] Update tersedia, memuat ulang...");
              window.location.reload();
            }
          });
        });

        // Prefetch semua halaman di background agar tersedia offline
        // Dilakukan 5 detik setelah halaman selesai dimuat agar tidak
        // mengganggu performa loading halaman utama
        if (navigator.onLine) {
          setTimeout(() => prefetchRoutesForOffline(), 5000);
        }
      } catch (error) {
        console.error("[SW] Registrasi gagal:", error);
      }
    };

    if (document.readyState === "complete") {
      registerSW();
    } else {
      window.addEventListener("load", registerSW, { once: true });
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
      <Toaster position="top-right" richColors />
    </QueryClientProvider>
  );
}

/**
 * Prefetch semua route HTML secara diam-diam di background saat user online.
 * Service Worker akan menangkap setiap response dan menyimpannya ke cache.
 * Setelah ini, semua halaman dapat diakses tanpa internet.
 */
async function prefetchRoutesForOffline() {
  // Daftar semua halaman aplikasi yang perlu di-cache untuk offline
  const APP_ROUTES = [
    "/",
    "/login",
    "/dashboard",
    "/keuangan",
    "/inventaris",
    "/pelanggan",
    "/pelayanan",
    "/monitoring",
    "/laporan",
    "/sinkronisasi",
    "/pengguna",
    "/pengaturan",
    "/unit-usaha",
  ];

  console.log("[PWA] Memulai prefetch semua halaman untuk offline support...");

  for (const route of APP_ROUTES) {
    try {
      // fetch dengan custom header agar SW mengenali ini sebagai request HTML yang harus di-cache
      await fetch(route, {
        method: "GET",
        headers: { "x-pwa-prefetch": "1" },
        credentials: "include",
      });
      console.log("[PWA] Halaman di-cache:", route);
    } catch {
      // Jika gagal (mungkin butuh autentikasi), lanjut ke halaman berikutnya
    }
    // Jeda kecil agar tidak terlalu membebani bandwidth
    await new Promise((resolve) => setTimeout(resolve, 200));
  }

  console.log("[PWA] Prefetch selesai — semua halaman siap untuk offline.");
}
