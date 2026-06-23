import { i as __toESM } from "./_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "./_libs/react+tanstack__react-query.mjs";
import { m as useDB, o as newRecord, p as update, r as formatIDR } from "./_ssr/auth-C7JK2QWa.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { _ as Pencil, s as Trash2 } from "./_libs/lucide-react.mjs";
import { t as AppShell } from "./_ssr/AppShell-DWUYh4Ye.mjs";
import { a as TableShell, c as useSearch, i as StatusBadge, n as Modal, o as Toolbar, r as PageHeader, s as inputCls, t as Field } from "./_ssr/ui-C3TZMJ9q.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_authenticated.unit-usaha-DgYzzT2o.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function UnitUsahaPage() {
	const { q, setQ, filtered } = useSearch(useDB().units, (r, q) => r.nama.toLowerCase().includes(q) || r.jenis.toLowerCase().includes(q));
	const [edit, setEdit] = (0, import_react.useState)(null);
	const [open, setOpen] = (0, import_react.useState)(false);
	function save(form) {
		if (edit) {
			update("units", (rows) => rows.map((r) => r.id === edit.id ? {
				...r,
				...form,
				updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
				syncStatus: "pending"
			} : r));
			toast.success("Unit usaha diperbarui");
		} else {
			update("units", (rows) => [newRecord(form), ...rows]);
			toast.success("Unit usaha ditambahkan");
		}
		setOpen(false);
		setEdit(null);
	}
	function del(id) {
		if (!confirm("Hapus unit usaha ini?")) return;
		update("units", (rows) => rows.filter((r) => r.id !== id));
		toast.success("Dihapus");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Data Unit Usaha",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Data Unit Usaha",
				subtitle: "Daftar unit usaha BUMDes Desa Benan"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toolbar, {
				search: q,
				onSearch: setQ,
				onAdd: () => {
					setEdit(null);
					setOpen(true);
				},
				addLabel: "Tambah Unit"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableShell, {
				headers: [
					"Nama Unit",
					"Jenis",
					"Pengelola",
					"Modal",
					"Status",
					"Sync",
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
							children: u.jenis
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: u.pengelola
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3 font-mono text-xs",
							children: formatIDR(u.modal)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: u.status })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: u.syncStatus })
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
									className: "p-1.5 rounded hover:bg-destructive/10 text-destructive",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
								})]
							})
						})
					]
				}, u.id)), filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					colSpan: 7,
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
				title: edit ? "Edit Unit Usaha" : "Tambah Unit Usaha",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormUnit, {
					initial: edit,
					onSubmit: save
				})
			})
		]
	});
}
function FormUnit({ initial, onSubmit }) {
	const [nama, setNama] = (0, import_react.useState)(initial?.nama ?? "");
	const [jenis, setJenis] = (0, import_react.useState)(initial?.jenis ?? "");
	const [pengelola, setPengelola] = (0, import_react.useState)(initial?.pengelola ?? "");
	const [modal, setModal] = (0, import_react.useState)(initial?.modal ?? 0);
	const [status, setStatus] = (0, import_react.useState)(initial?.status ?? "Aktif");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: (e) => {
			e.preventDefault();
			onSubmit({
				nama,
				jenis,
				pengelola,
				modal: Number(modal),
				status
			});
		},
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Nama Unit",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: inputCls,
					required: true,
					value: nama,
					onChange: (e) => setNama(e.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Jenis Usaha",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: inputCls,
						required: true,
						value: jenis,
						onChange: (e) => setJenis(e.target.value)
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Pengelola",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: inputCls,
						required: true,
						value: pengelola,
						onChange: (e) => setPengelola(e.target.value)
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Modal (Rp)",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "number",
						className: inputCls,
						required: true,
						value: modal,
						onChange: (e) => setModal(Number(e.target.value))
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Status",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: inputCls,
						value: status,
						onChange: (e) => setStatus(e.target.value),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Aktif" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Nonaktif" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Pengembangan" })
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex justify-end pt-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "h-10 px-5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm",
					children: "Simpan"
				})
			})
		]
	});
}
//#endregion
export { UnitUsahaPage as component };
