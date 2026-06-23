import { i as __toESM } from "./_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "./_libs/react+tanstack__react-query.mjs";
import { m as useDB, o as newRecord, p as update } from "./_ssr/auth-C7JK2QWa.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { _ as Pencil, s as Trash2 } from "./_libs/lucide-react.mjs";
import { t as AppShell } from "./_ssr/AppShell-DWUYh4Ye.mjs";
import { a as TableShell, c as useSearch, i as StatusBadge, n as Modal, o as Toolbar, r as PageHeader, s as inputCls, t as Field } from "./_ssr/ui-C3TZMJ9q.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_authenticated.inventaris-68sdBiwn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function InventarisPage() {
	const { q, setQ, filtered } = useSearch(useDB().inventaris, (r, q) => r.nama.toLowerCase().includes(q) || r.kategori.toLowerCase().includes(q) || r.lokasi.toLowerCase().includes(q));
	const [open, setOpen] = (0, import_react.useState)(false);
	const [edit, setEdit] = (0, import_react.useState)(null);
	function save(form) {
		if (edit) {
			update("inventaris", (rows) => rows.map((r) => r.id === edit.id ? {
				...r,
				...form,
				updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
				syncStatus: "pending"
			} : r));
			toast.success("Inventaris diperbarui");
		} else {
			update("inventaris", (rows) => [newRecord(form), ...rows]);
			toast.success("Inventaris ditambahkan");
		}
		setOpen(false);
		setEdit(null);
	}
	function del(id) {
		if (!confirm("Hapus barang ini?")) return;
		update("inventaris", (rows) => rows.filter((r) => r.id !== id));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Data Inventaris",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Data Inventaris",
				subtitle: "Aset dan barang inventaris BUMDes"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toolbar, {
				search: q,
				onSearch: setQ,
				onAdd: () => {
					setEdit(null);
					setOpen(true);
				},
				addLabel: "Tambah Barang"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableShell, {
				headers: [
					"Nama Barang",
					"Kategori",
					"Jumlah",
					"Kondisi",
					"Lokasi",
					"Sync",
					"Aksi"
				],
				children: [filtered.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "hover:bg-muted/40",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3 font-medium",
							children: i.nama
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3 text-muted-foreground",
							children: i.kategori
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: i.jumlah
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: i.kondisi })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3 text-muted-foreground",
							children: i.lokasi
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: i.syncStatus })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => {
										setEdit(i);
										setOpen(true);
									},
									className: "p-1.5 rounded hover:bg-muted",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "w-3.5 h-3.5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => del(i.id),
									className: "p-1.5 rounded hover:bg-destructive/10 text-destructive",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
								})]
							})
						})
					]
				}, i.id)), filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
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
				title: edit ? "Edit Barang" : "Tambah Barang",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormInv, {
					initial: edit,
					onSubmit: save
				})
			})
		]
	});
}
function FormInv({ initial, onSubmit }) {
	const [nama, setNama] = (0, import_react.useState)(initial?.nama ?? "");
	const [kategori, setKategori] = (0, import_react.useState)(initial?.kategori ?? "");
	const [jumlah, setJumlah] = (0, import_react.useState)(initial?.jumlah ?? 1);
	const [kondisi, setKondisi] = (0, import_react.useState)(initial?.kondisi ?? "Baik");
	const [lokasi, setLokasi] = (0, import_react.useState)(initial?.lokasi ?? "");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: (e) => {
			e.preventDefault();
			onSubmit({
				nama,
				kategori,
				jumlah: Number(jumlah),
				kondisi,
				lokasi
			});
		},
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Nama Barang",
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
					label: "Kategori",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: inputCls,
						required: true,
						value: kategori,
						onChange: (e) => setKategori(e.target.value)
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Jumlah",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "number",
						min: 1,
						className: inputCls,
						required: true,
						value: jumlah,
						onChange: (e) => setJumlah(Number(e.target.value))
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Kondisi",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: inputCls,
						value: kondisi,
						onChange: (e) => setKondisi(e.target.value),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Baik" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Rusak Ringan" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Rusak Berat" })
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Lokasi",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: inputCls,
						required: true,
						value: lokasi,
						onChange: (e) => setLokasi(e.target.value)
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
export { InventarisPage as component };
