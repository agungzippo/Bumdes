import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { a as loadDB, h as useOnline, i as getSession, u as signIn } from "./auth-C7JK2QWa.mjs";
import { p as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { M as Building2, n as Wifi, r as WifiOff } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-2KEq1Xaw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LoginPage() {
	const nav = useNavigate();
	const online = useOnline();
	const [email, setEmail] = (0, import_react.useState)("admin@benan.id");
	const [password, setPassword] = (0, import_react.useState)("password");
	const [loading, setLoading] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (getSession()) nav({ to: "/dashboard" });
		loadDB();
	}, [nav]);
	function submit(e) {
		e.preventDefault();
		setLoading(true);
		setTimeout(() => {
			const user = signIn(email, password);
			setLoading(false);
			if (!user) {
				toast.error("Email tidak ditemukan atau akun nonaktif");
				return;
			}
			toast.success(`Selamat datang, ${user.nama}`);
			nav({ to: "/dashboard" });
		}, 400);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen grid lg:grid-cols-2 bg-background",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "hidden lg:flex flex-col justify-between p-12 bg-secondary text-secondary-foreground relative overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-primary-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "w-6 h-6" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display font-bold text-lg leading-tight",
						children: "BUMDes Desa Benan"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs opacity-80",
						children: "Sistem Informasi Terintegrasi"
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-display text-4xl font-bold leading-tight",
							children: [
								"Pelayanan & Administrasi BUMDes ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-primary",
									children: "Tanpa Batas"
								}),
								" ",
								"Koneksi."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm opacity-80 max-w-md",
							children: "Sistem berbasis Offline-Online memastikan pencatatan unit usaha, keuangan, inventaris, dan pelayanan masyarakat tetap berjalan meski internet tidak tersedia, dengan sinkronisasi otomatis ketika kembali online."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-8 grid grid-cols-2 gap-3 max-w-md text-xs",
							children: [
								"Unit Usaha",
								"Keuangan",
								"Inventaris",
								"Pelayanan"
							].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "px-3 py-2 rounded-lg bg-sidebar-accent/40 border border-white/5",
								children: f
							}, f))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 text-xs opacity-70",
					children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" Pemerintah Desa Benan"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-primary/20 blur-3xl" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-20 -left-20 w-80 h-80 rounded-full bg-primary/10 blur-3xl" })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex items-center justify-center p-6 lg:p-12",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:hidden flex items-center gap-3 mb-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-primary-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display font-bold",
							children: "BUMDes Desa Benan"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs text-muted-foreground",
							children: "Sistem Informasi"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full mb-4 ${online ? "bg-success/10 text-success" : "bg-warning/15 text-warning-foreground"}`,
						children: [online ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wifi, { className: "w-3 h-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-3 h-3" }), online ? "Internet tersedia" : "Mode Offline aktif"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl font-display font-bold",
						children: "Masuk ke Sistem"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground mt-1",
						children: "Gunakan akun BUMDes Anda untuk melanjutkan."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: submit,
						className: "mt-6 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-medium text-foreground",
								children: "Email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "email",
								required: true,
								value: email,
								onChange: (e) => setEmail(e.target.value),
								className: "mt-1 w-full h-11 rounded-lg border border-input bg-card px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring",
								placeholder: "anda@benan.id"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-medium text-foreground",
									children: "Password"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "password",
									required: true,
									value: password,
									onChange: (e) => setPassword(e.target.value),
									className: "mt-1 w-full h-11 rounded-lg border border-input bg-card px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring",
									placeholder: "••••••••"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => toast.info("Tautan reset dikirim ke email (simulasi)"),
									className: "mt-1 text-xs text-primary hover:underline",
									children: "Lupa password?"
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								disabled: loading,
								className: "w-full h-11 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition disabled:opacity-60",
								children: loading ? "Memproses..." : "Masuk"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 p-4 rounded-lg bg-muted text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-semibold mb-2",
							children: "Akun demo (password apa saja):"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-1",
							children: [
								"admin@benan.id",
								"direktur@benan.id",
								"operator@benan.id",
								"desa@benan.id",
								"pendamping@benan.id"
							].map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setEmail(a),
								className: "text-left text-muted-foreground hover:text-primary font-mono",
								children: a
							}, a))
						})]
					})
				]
			})
		})]
	});
}
//#endregion
export { LoginPage as component };
