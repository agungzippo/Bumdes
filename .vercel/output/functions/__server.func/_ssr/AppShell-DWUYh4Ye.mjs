import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { d as signOut, g as useSession, h as useOnline, m as useDB, s as pendingCount } from "./auth-C7JK2QWa.mjs";
import { d as Link, i as useRouterState, p as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { M as Building2, N as Boxes, P as Bell, S as LayoutDashboard, T as FileChartColumnIncreasing, a as Users, b as Menu, c as Sun, d as Settings, i as Wallet, j as ChartLine, l as Store, m as RefreshCw, n as Wifi, r as WifiOff, v as Moon, x as LogOut, y as MessagesSquare } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/AppShell-DWUYh4Ye.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var nav = [
	{
		to: "/dashboard",
		icon: LayoutDashboard,
		label: "Dashboard"
	},
	{
		to: "/unit-usaha",
		icon: Store,
		label: "Unit Usaha"
	},
	{
		to: "/keuangan",
		icon: Wallet,
		label: "Keuangan"
	},
	{
		to: "/inventaris",
		icon: Boxes,
		label: "Inventaris"
	},
	{
		to: "/pelanggan",
		icon: Users,
		label: "Pelanggan"
	},
	{
		to: "/pelayanan",
		icon: MessagesSquare,
		label: "Pelayanan"
	},
	{
		to: "/monitoring",
		icon: ChartLine,
		label: "Monitoring"
	},
	{
		to: "/laporan",
		icon: FileChartColumnIncreasing,
		label: "Laporan"
	},
	{
		to: "/sinkronisasi",
		icon: RefreshCw,
		label: "Sinkronisasi"
	},
	{
		to: "/pengaturan",
		icon: Settings,
		label: "Pengaturan"
	}
];
function AppShell({ children, title }) {
	const user = useSession();
	const online = useOnline();
	const pending = pendingCount(useDB());
	const nav$ = useNavigate();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const [open, setOpen] = (0, import_react.useState)(false);
	const [dark, setDark] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		document.documentElement.classList.toggle("dark", dark);
	}, [dark]);
	function handleLogout() {
		signOut();
		toast.success("Berhasil logout");
		nav$({ to: "/login" });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background flex",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: `fixed lg:static z-40 inset-y-0 left-0 w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border transform transition-transform ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "h-16 flex items-center gap-3 px-5 border-b border-sidebar-border",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-10 h-10 rounded-lg bg-sidebar-primary flex items-center justify-center text-sidebar-primary-foreground font-bold",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "w-5 h-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display font-bold text-sm leading-tight",
						children: "BUMDes"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-sidebar-foreground/70 leading-tight",
						children: "Desa Benan"
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "p-3 space-y-1 overflow-y-auto h-[calc(100vh-4rem)]",
					children: nav.map((item) => {
						const active = pathname.startsWith(item.to);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: item.to,
							onClick: () => setOpen(false),
							className: `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${active ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm" : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "w-4 h-4 shrink-0" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex-1",
									children: item.label
								}),
								item.to === "/sinkronisasi" && pending > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-bold bg-primary text-primary-foreground rounded-full px-1.5 py-0.5",
									children: pending
								})
							]
						}, item.to);
					})
				})]
			}),
			open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 bg-black/40 z-30 lg:hidden",
				onClick: () => setOpen(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 flex flex-col min-w-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "h-16 sticky top-0 z-20 bg-card/95 backdrop-blur border-b border-border flex items-center px-4 lg:px-6 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setOpen(true),
								className: "lg:hidden p-2 -ml-2 rounded-md hover:bg-muted",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "w-5 h-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-lg font-display font-semibold truncate",
									children: title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-muted-foreground hidden sm:block",
									children: "Sistem Informasi BUMDes Desa Benan"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `hidden sm:flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-full ${online ? "bg-success/10 text-success" : "bg-warning/15 text-warning-foreground"}`,
								children: [online ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wifi, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-3.5 h-3.5" }), online ? "Online" : "Offline Mode"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setDark((d) => !d),
								className: "p-2 rounded-md hover:bg-muted",
								title: "Toggle theme",
								children: dark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-4 h-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "relative p-2 rounded-md hover:bg-muted",
								title: "Notifikasi",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-4 h-4" }), pending > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "hidden md:flex items-center gap-2 pl-3 border-l border-border",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold text-sm",
									children: user?.nama.charAt(0) ?? "U"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs leading-tight",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-semibold",
										children: user?.nama
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-muted-foreground",
										children: user?.role
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: handleLogout,
								className: "p-2 rounded-md hover:bg-muted text-muted-foreground",
								title: "Logout",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-4 h-4" })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
						className: "flex-1 p-4 lg:p-6",
						children
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
						className: "px-6 py-4 text-xs text-muted-foreground border-t border-border",
						children: [
							"© ",
							(/* @__PURE__ */ new Date()).getFullYear(),
							" BUMDes Desa Benan · Sistem Informasi berbasis Offline-Online"
						]
					})
				]
			})
		]
	});
}
//#endregion
export { AppShell as t };
