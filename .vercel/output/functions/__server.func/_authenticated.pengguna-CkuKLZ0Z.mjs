import { i as __toESM } from "./_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "./_libs/react+tanstack__react-query.mjs";
import { _ as useSession, h as useDB, m as update, p as uid } from "./_ssr/auth-BreveHX-.mjs";
import { p as useNavigate } from "./_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { c as Trash2, v as Pencil } from "./_libs/lucide-react.mjs";
import { t as AppShell } from "./_ssr/AppShell-BGlTj6Ly.mjs";
import { a as TableShell, c as useSearch, n as Modal, o as Toolbar, r as PageHeader, s as inputCls, t as Field } from "./_ssr/ui-C3TZMJ9q.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_authenticated.pengguna-CkuKLZ0Z.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PenggunaPage() {
	const db = useDB();
	const session = useSession();
	const nav = useNavigate();
	(0, import_react.useEffect)(() => {
		if (session && session.role !== "Superadmin") nav({ to: "/dashboard" });
	}, [session, nav]);
	const { q, setQ, filtered } = useSearch(db.users, (r, q) => r.nama.toLowerCase().includes(q) || r.email.toLowerCase().includes(q) || r.role.toLowerCase().includes(q));
	const [open, setOpen] = (0, import_react.useState)(false);
	const [edit, setEdit] = (0, import_react.useState)(null);
	function save(form) {
		if (edit) {
			update("users", (rows) => rows.map((r) => r.id === edit.id ? {
				...r,
				...form
			} : r));
			toast.success("Pengguna diperbarui");
		} else {
			update("users", (rows) => [{
				...form,
				id: uid()
			}, ...rows]);
			toast.success("Pengguna ditambahkan");
		}
		setOpen(false);
		setEdit(null);
	}
	function del(id) {
		if (!confirm("Hapus pengguna ini?")) return;
		update("users", (rows) => rows.filter((r) => r.id !== id));
	}
	if (session?.role !== "Superadmin") return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Manajemen Pengguna",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Manajemen Pengguna",
				subtitle: "Kelola akses dan akun anggota sistem (Khusus Superadmin)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toolbar, {
				search: q,
				onSearch: setQ,
				onAdd: () => {
					setEdit(null);
					setOpen(true);
				},
				addLabel: "Tambah Pengguna"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableShell, {
				headers: [
					"Nama",
					"Email",
					"Role",
					"Status",
					"Aksi"
				],
				children: [filtered.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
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
							className: "px-4 py-3 text-sm",
							children: u.role
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3 text-sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `px-2 py-1 rounded-full text-xs ${u.aktif ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"}`,
								children: u.aktif ? "Aktif" : "Nonaktif"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => {
										setEdit(u);
										setOpen(true);
									},
									className: "p-1.5 rounded hover:bg-muted",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "w-3.5 h-3.5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => del(u.id),
									disabled: u.email === session.email,
									className: "p-1.5 rounded hover:bg-destructive/10 text-destructive disabled:opacity-50",
									title: u.email === session.email ? "Tidak bisa menghapus akun sendiri" : "Hapus Pengguna",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
								})]
							})
						})
					]
				}, u.id)), filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					colSpan: 5,
					className: "text-center py-10 text-sm text-muted-foreground",
					children: "Tidak ada data"
				}) })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
				open,
				onClose: () => {
					setOpen(false);
					setEdit(null);
				},
				title: edit ? "Edit Pengguna" : "Tambah Pengguna",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormUser, {
					initial: edit,
					onSubmit: save
				})
			})
		]
	});
}
function FormUser({ initial, onSubmit }) {
	const [nama, setNama] = (0, import_react.useState)(initial?.nama ?? "");
	const [email, setEmail] = (0, import_react.useState)(initial?.email ?? "");
	const [password, setPassword] = (0, import_react.useState)(initial?.password ?? "");
	const [role, setRole] = (0, import_react.useState)(initial?.role ?? "Operator BUMDes");
	const [aktif, setAktif] = (0, import_react.useState)(initial?.aktif ?? true);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: (e) => {
			e.preventDefault();
			onSubmit({
				nama,
				email,
				password,
				role,
				aktif
			});
		},
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Nama Lengkap",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: inputCls,
					required: true,
					value: nama,
					onChange: (e) => setNama(e.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Email (Username)",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "email",
					className: inputCls,
					required: true,
					value: email,
					onChange: (e) => setEmail(e.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Password",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "text",
					className: inputCls,
					value: password,
					onChange: (e) => setPassword(e.target.value),
					placeholder: "Kosongkan jika tidak ada"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Role",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						className: inputCls,
						value: role,
						onChange: (e) => setRole(e.target.value),
						children: [
							"Superadmin",
							"Administrator",
							"Direktur BUMDes",
							"Operator BUMDes",
							"Pemerintah Desa",
							"Pendamping Desa"
						].map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: r,
							children: r
						}, r))
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Status",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: inputCls,
						value: aktif ? "1" : "0",
						onChange: (e) => setAktif(e.target.value === "1"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "1",
							children: "Aktif"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "0",
							children: "Nonaktif"
						})]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex justify-end pt-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "h-10 px-5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition",
					children: "Simpan"
				})
			})
		]
	});
}
//#endregion
export { PenggunaPage as component };
