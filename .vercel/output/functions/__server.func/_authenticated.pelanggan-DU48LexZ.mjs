import { i as __toESM } from "./_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "./_libs/react+tanstack__react-query.mjs";
import { h as useDB, m as update, o as newRecord } from "./_ssr/auth-BreveHX-.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { c as Trash2, v as Pencil } from "./_libs/lucide-react.mjs";
import { t as AppShell } from "./_ssr/AppShell-BGlTj6Ly.mjs";
import { a as TableShell, c as useSearch, i as StatusBadge, n as Modal, o as Toolbar, r as PageHeader, s as inputCls, t as Field } from "./_ssr/ui-C3TZMJ9q.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_authenticated.pelanggan-DU48LexZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PelangganPage() {
	const { q, setQ, filtered } = useSearch(useDB().pelanggan, (r, q) => r.nama.toLowerCase().includes(q) || r.alamat.toLowerCase().includes(q) || r.hp.includes(q));
	const [open, setOpen] = (0, import_react.useState)(false);
	const [edit, setEdit] = (0, import_react.useState)(null);
	function save(form) {
		if (edit) {
			update("pelanggan", (rows) => rows.map((r) => r.id === edit.id ? {
				...r,
				...form,
				updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
				syncStatus: "pending"
			} : r));
			toast.success("Pelanggan diperbarui");
		} else {
			update("pelanggan", (rows) => [newRecord(form), ...rows]);
			toast.success("Pelanggan ditambahkan");
		}
		setOpen(false);
		setEdit(null);
	}
	function del(id) {
		if (!confirm("Hapus pelanggan ini?")) return;
		update("pelanggan", (rows) => rows.filter((r) => r.id !== id));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Data Pelanggan",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Data Pelanggan",
				subtitle: "Daftar pelanggan dan riwayat transaksi"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toolbar, {
				search: q,
				onSearch: setQ,
				onAdd: () => {
					setEdit(null);
					setOpen(true);
				},
				addLabel: "Tambah Pelanggan"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableShell, {
				headers: [
					"Nama",
					"Alamat",
					"No. HP",
					"Transaksi",
					"Sync",
					"Aksi"
				],
				children: [filtered.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "hover:bg-muted/40",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3 font-medium",
							children: p.nama
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3 text-muted-foreground",
							children: p.alamat
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3 font-mono text-xs",
							children: p.hp
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "px-4 py-3",
							children: [p.transaksi, "x"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: p.syncStatus })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => {
										setEdit(p);
										setOpen(true);
									},
									className: "p-1.5 rounded hover:bg-muted",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "w-3.5 h-3.5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => del(p.id),
									className: "p-1.5 rounded hover:bg-destructive/10 text-destructive",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
								})]
							})
						})
					]
				}, p.id)), filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					colSpan: 6,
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
				title: edit ? "Edit Pelanggan" : "Tambah Pelanggan",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormPel, {
					initial: edit,
					onSubmit: save
				})
			})
		]
	});
}
function FormPel({ initial, onSubmit }) {
	const [nama, setNama] = (0, import_react.useState)(initial?.nama ?? "");
	const [alamat, setAlamat] = (0, import_react.useState)(initial?.alamat ?? "");
	const [hp, setHp] = (0, import_react.useState)(initial?.hp ?? "");
	const [transaksi, setTransaksi] = (0, import_react.useState)(initial?.transaksi ?? 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: (e) => {
			e.preventDefault();
			onSubmit({
				nama,
				alamat,
				hp,
				transaksi: Number(transaksi)
			});
		},
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Nama",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: inputCls,
					required: true,
					value: nama,
					onChange: (e) => setNama(e.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Alamat",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: inputCls,
					required: true,
					value: alamat,
					onChange: (e) => setAlamat(e.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "No. HP",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: inputCls,
						required: true,
						value: hp,
						onChange: (e) => setHp(e.target.value)
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Riwayat Transaksi",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "number",
						min: 0,
						className: inputCls,
						value: transaksi,
						onChange: (e) => setTransaksi(Number(e.target.value))
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex justify-end",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "h-10 px-5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm",
					children: "Simpan"
				})
			})
		]
	});
}
//#endregion
export { PelangganPage as component };
