import { n as require_jsx_runtime } from "./_libs/react+tanstack__react-query.mjs";
import { _ as useSession, a as loadDB, c as resetDB, h as useDB, l as saveDB } from "./_ssr/auth-BreveHX-.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { D as Download, O as Database, d as ShieldCheck, m as RotateCcw, s as Upload } from "./_libs/lucide-react.mjs";
import { t as AppShell } from "./_ssr/AppShell-BGlTj6Ly.mjs";
import { a as TableShell, i as StatusBadge, r as PageHeader } from "./_ssr/ui-C3TZMJ9q.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_authenticated.pengaturan-C7AHPckD.js
var import_jsx_runtime = require_jsx_runtime();
function PengaturanPage() {
	const db = useDB();
	const me = useSession();
	function backup() {
		const blob = new Blob([JSON.stringify(loadDB(), null, 2)], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `bumdes-backup-${Date.now()}.json`;
		a.click();
		URL.revokeObjectURL(url);
		toast.success("Backup berhasil");
	}
	function restore(e) {
		const file = e.target.files?.[0];
		if (!file) return;
		const reader = new FileReader();
		reader.onload = () => {
			try {
				saveDB(JSON.parse(String(reader.result)));
				toast.success("Restore berhasil");
			} catch {
				toast.error("File tidak valid");
			}
		};
		reader.readAsText(file);
	}
	function reset() {
		if (!confirm("Reset seluruh data ke contoh awal?")) return;
		resetDB();
		toast.success("Data direset");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Pengaturan Sistem",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Pengaturan Sistem",
				subtitle: "Manajemen pengguna, hak akses, backup, dan restore data"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid lg:grid-cols-2 gap-4 mb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-card border border-border rounded-xl p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 mb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "w-4 h-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display font-semibold",
								children: "Backup & Restore"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Backup otomatis data lokal ke berkas JSON. Restore mengembalikan seluruh data."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2 mt-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: backup,
									className: "h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold inline-flex items-center gap-2 hover:bg-primary/90",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-4 h-4" }), " Backup"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "h-10 px-4 rounded-lg bg-muted text-foreground text-sm font-semibold inline-flex items-center gap-2 cursor-pointer hover:bg-accent",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4" }),
										" Restore",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "file",
											accept: "application/json",
											className: "hidden",
											onChange: restore
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: reset,
									className: "h-10 px-4 rounded-lg bg-destructive/10 text-destructive text-sm font-semibold inline-flex items-center gap-2 hover:bg-destructive/20",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4" }), " Reset Data"]
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-card border border-border rounded-xl p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 mb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display font-semibold",
							children: "Profil Saya"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Nama:"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: me?.nama })
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Email:"
								}),
								" ",
								me?.email
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Role:"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: "Aktif" }),
								" ",
								me?.role
							] })
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display font-semibold mb-3",
				children: "Manajemen Pengguna & Hak Akses"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableShell, {
				headers: [
					"Nama",
					"Email",
					"Role",
					"Status"
				],
				children: db.users.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "hover:bg-muted/40",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3 font-medium",
							children: u.nama
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3 text-muted-foreground",
							children: u.email
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: u.role
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: u.aktif ? "Aktif" : "Nonaktif" })
						})
					]
				}, u.id))
			})
		]
	});
}
//#endregion
export { PengaturanPage as component };
