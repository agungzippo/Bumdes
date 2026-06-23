import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { T as redirect, c as lazyRouteComponent, d as Link, l as createFileRoute, m as useRouter, n as Scripts, o as createRouter, r as HeadContent, s as Outlet, u as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-CegyH2MV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-DWKYBU-f.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Halaman tidak ditemukan"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Halaman yang Anda cari tidak tersedia atau telah dipindahkan."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/dashboard",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Ke Dashboard"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "Halaman gagal dimuat"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Terjadi kesalahan. Coba muat ulang."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90",
						children: "Coba lagi"
					})
				})
			]
		})
	});
}
var Route$14 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{
				name: "theme-color",
				content: "#F97316"
			},
			{ title: "SI BUMDes Desa Benan" },
			{
				name: "description",
				content: "Sistem Informasi BUMDes Desa Benan berbasis Offline-Online untuk pelayanan dan administrasi terintegrasi."
			},
			{
				property: "og:title",
				content: "SI BUMDes Desa Benan"
			},
			{
				property: "og:description",
				content: "Sistem Informasi BUMDes Desa Benan berbasis Offline-Online."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "apple-mobile-web-app-capable",
				content: "yes"
			},
			{
				name: "apple-mobile-web-app-status-bar-style",
				content: "default"
			},
			{
				name: "apple-mobile-web-app-title",
				content: "BUMDes Benan"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
			},
			{
				rel: "manifest",
				href: "/manifest.json"
			},
			{
				rel: "apple-touch-icon",
				href: "/icon-192.png"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "id",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$14.useRouteContext();
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
		const registerSW = async () => {
			try {
				const registration = await navigator.serviceWorker.register("/sw.js");
				console.log("[SW] Registered, scope:", registration.scope);
				registration.addEventListener("updatefound", () => {
					const newWorker = registration.installing;
					if (!newWorker) return;
					newWorker.addEventListener("statechange", () => {
						if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
							console.log("[SW] Update tersedia, memuat ulang...");
							window.location.reload();
						}
					});
				});
				if (navigator.onLine) setTimeout(() => prefetchRoutesForOffline(), 5e3);
			} catch (error) {
				console.error("[SW] Registrasi gagal:", error);
			}
		};
		if (document.readyState === "complete") registerSW();
		else window.addEventListener("load", registerSW, { once: true });
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
			position: "top-right",
			richColors: true
		})]
	});
}
/**
* Prefetch semua route HTML secara diam-diam di background saat user online.
* Service Worker akan menangkap setiap response dan menyimpannya ke cache.
* Setelah ini, semua halaman dapat diakses tanpa internet.
*/
async function prefetchRoutesForOffline() {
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
		"/unit-usaha"
	];
	console.log("[PWA] Memulai prefetch semua halaman untuk offline support...");
	for (const route of APP_ROUTES) {
		try {
			await fetch(route, {
				method: "GET",
				headers: { "x-pwa-prefetch": "1" },
				credentials: "include"
			});
			console.log("[PWA] Halaman di-cache:", route);
		} catch {}
		await new Promise((resolve) => setTimeout(resolve, 200));
	}
	console.log("[PWA] Prefetch selesai — semua halaman siap untuk offline.");
}
var $$splitComponentImporter$13 = () => import("./login-BCpvSp6l.mjs");
var Route$13 = createFileRoute("/login")({ component: lazyRouteComponent($$splitComponentImporter$13, "component") });
var $$splitComponentImporter$12 = () => import("../_authenticated-DfBGVNXp.mjs");
var Route$12 = createFileRoute("/_authenticated")({ component: lazyRouteComponent($$splitComponentImporter$12, "component") });
var $$splitComponentImporter$11 = () => import("./routes-DTEZEvkE.mjs");
var Route$11 = createFileRoute("/")({
	beforeLoad: () => {
		throw redirect({ to: "/dashboard" });
	},
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("../_authenticated.unit-usaha-0oK4tptJ.mjs");
var Route$10 = createFileRoute("/_authenticated/unit-usaha")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
var $$splitComponentImporter$9 = () => import("../_authenticated.sinkronisasi-C82i65Lz.mjs");
var Route$9 = createFileRoute("/_authenticated/sinkronisasi")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("../_authenticated.pengguna-CkuKLZ0Z.mjs");
var Route$8 = createFileRoute("/_authenticated/pengguna")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("../_authenticated.pengaturan-C7AHPckD.mjs");
var Route$7 = createFileRoute("/_authenticated/pengaturan")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
var $$splitComponentImporter$6 = () => import("../_authenticated.pelayanan-Ks17-Lz_.mjs");
var Route$6 = createFileRoute("/_authenticated/pelayanan")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
var $$splitComponentImporter$5 = () => import("../_authenticated.pelanggan-DU48LexZ.mjs");
var Route$5 = createFileRoute("/_authenticated/pelanggan")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("../_authenticated.monitoring-D7P7z60b.mjs");
var Route$4 = createFileRoute("/_authenticated/monitoring")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("../_authenticated.laporan-DffZhWuG.mjs");
var Route$3 = createFileRoute("/_authenticated/laporan")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("../_authenticated.keuangan-CHuOzoJF.mjs");
var Route$2 = createFileRoute("/_authenticated/keuangan")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("../_authenticated.inventaris-Db1IsjaU.mjs");
var Route$1 = createFileRoute("/_authenticated/inventaris")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("../_authenticated.dashboard-D-H42XVV.mjs");
var Route = createFileRoute("/_authenticated/dashboard")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var LoginRoute = Route$13.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$14
});
var AuthenticatedRoute = Route$12.update({
	id: "/_authenticated",
	getParentRoute: () => Route$14
});
var IndexRoute = Route$11.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$14
});
var AuthenticatedUnitUsahaRoute = Route$10.update({
	id: "/unit-usaha",
	path: "/unit-usaha",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedSinkronisasiRoute = Route$9.update({
	id: "/sinkronisasi",
	path: "/sinkronisasi",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedPenggunaRoute = Route$8.update({
	id: "/pengguna",
	path: "/pengguna",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedPengaturanRoute = Route$7.update({
	id: "/pengaturan",
	path: "/pengaturan",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedPelayananRoute = Route$6.update({
	id: "/pelayanan",
	path: "/pelayanan",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedPelangganRoute = Route$5.update({
	id: "/pelanggan",
	path: "/pelanggan",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedMonitoringRoute = Route$4.update({
	id: "/monitoring",
	path: "/monitoring",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedLaporanRoute = Route$3.update({
	id: "/laporan",
	path: "/laporan",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedKeuanganRoute = Route$2.update({
	id: "/keuangan",
	path: "/keuangan",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedInventarisRoute = Route$1.update({
	id: "/inventaris",
	path: "/inventaris",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedRouteChildren = {
	AuthenticatedDashboardRoute: Route.update({
		id: "/dashboard",
		path: "/dashboard",
		getParentRoute: () => AuthenticatedRoute
	}),
	AuthenticatedInventarisRoute,
	AuthenticatedKeuanganRoute,
	AuthenticatedLaporanRoute,
	AuthenticatedMonitoringRoute,
	AuthenticatedPelangganRoute,
	AuthenticatedPelayananRoute,
	AuthenticatedPengaturanRoute,
	AuthenticatedPenggunaRoute,
	AuthenticatedSinkronisasiRoute,
	AuthenticatedUnitUsahaRoute
};
var rootRouteChildren = {
	IndexRoute,
	AuthenticatedRoute: AuthenticatedRoute._addFileChildren(AuthenticatedRouteChildren),
	LoginRoute
};
var routeTree = Route$14._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
