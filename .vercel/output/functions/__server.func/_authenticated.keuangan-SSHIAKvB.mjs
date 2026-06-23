import { i as __toESM } from "./_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "./_libs/react+tanstack__react-query.mjs";
import { g as useSession, m as useDB, o as newRecord, p as update, r as formatIDR, t as formatDate } from "./_ssr/auth-C7JK2QWa.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { A as Check, _ as Pencil, s as Trash2, t as X } from "./_libs/lucide-react.mjs";
import { t as AppShell } from "./_ssr/AppShell-DWUYh4Ye.mjs";
import { a as TableShell, c as useSearch, i as StatusBadge, n as Modal, o as Toolbar, r as PageHeader, s as inputCls, t as Field } from "./_ssr/ui-C3TZMJ9q.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_authenticated.keuangan-SSHIAKvB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function KeuanganPage() {
	const db = useDB();
	const user = useSession();
	const canApprove = user?.role === "Direktur BUMDes" || user?.role === "Administrator";
	const { q, setQ, filtered } = useSearch(db.keuangan, (r, q) => r.keterangan.toLowerCase().includes(q) || r.kategori.toLowerCase().includes(q));
	const [open, setOpen] = (0, import_react.useState)(false);
	const [edit, setEdit] = (0, import_react.useState)(null);
	const pemasukan = db.keuangan.filter((k) => k.jenis === "Pemasukan" && k.approval === "Disetujui").reduce((s, k) => s + k.jumlah, 0);
	const pengeluaran = db.keuangan.filter((k) => k.jenis === "Pengeluaran" && k.approval === "Disetujui").reduce((s, k) => s + k.jumlah, 0);
	function save(form) {
		if (edit) {
			update("keuangan", (rows) => rows.map((r) => r.id === edit.id ? {
				...r,
				...form,
				updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
				syncStatus: "pending"
			} : r));
			toast.success("Transaksi diperbarui");
		} else {
			update("keuangan", (rows) => [newRecord(form), ...rows]);
			toast.success("Transaksi ditambahkan, menunggu validasi");
		}
		setOpen(false);
		setEdit(null);
	}
	function approve(id, ok) {
		const catatan = ok ? void 0 : prompt("Catatan revisi:") ?? "Perlu revisi";
		update("keuangan", (rows) => rows.map((r) => r.id === id ? {
			...r,
			approval: ok ? "Disetujui" : "Ditolak",
			catatan,
			syncStatus: "pending"
		} : r));
		toast.success(ok ? "Disetujui" : "Ditolak — dikembalikan ke operator");
	}
	function del(id) {
		if (!confirm("Hapus transaksi ini?")) return;
		update("keuangan", (rows) => rows.filter((r) => r.id !== id));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Data Keuangan",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Data Keuangan",
				subtitle: "Pemasukan, pengeluaran, dan neraca BUMDes"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid sm:grid-cols-3 gap-3 mb-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-card border border-border rounded-xl p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs text-muted-foreground",
							children: "Pemasukan"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xl font-display font-bold text-success mt-1",
							children: formatIDR(pemasukan)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-card border border-border rounded-xl p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs text-muted-foreground",
							children: "Pengeluaran"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xl font-display font-bold text-destructive mt-1",
							children: formatIDR(pengeluaran)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-card border border-border rounded-xl p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs text-muted-foreground",
							children: "Laba / Neraca"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `text-xl font-display font-bold mt-1 ${pemasukan - pengeluaran >= 0 ? "text-primary" : "text-destructive"}`,
							children: formatIDR(pemasukan - pengeluaran)
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toolbar, {
				search: q,
				onSearch: setQ,
				onAdd: () => {
					setEdit(null);
					setOpen(true);
				},
				addLabel: "Tambah Transaksi"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableShell, {
				headers: [
					"Tanggal",
					"Jenis",
					"Kategori",
					"Keterangan",
					"Jumlah",
					"Validasi",
					"Sync",
					"Aksi"
				],
				children: [filtered.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "hover:bg-muted/40",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3 text-xs",
							children: formatDate(k.tanggal)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `text-xs font-medium ${k.jenis === "Pemasukan" ? "text-success" : "text-destructive"}`,
								children: k.jenis
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3 text-muted-foreground",
							children: k.kategori
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: k.keterangan
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3 font-mono text-xs",
							children: formatIDR(k.jumlah)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: k.approval })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: k.syncStatus })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-1",
								children: [
									canApprove && k.approval === "Pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => approve(k.id, true),
										className: "p-1.5 rounded bg-success/10 text-success hover:bg-success/20",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => approve(k.id, false),
										className: "p-1.5 rounded bg-destructive/10 text-destructive hover:bg-destructive/20",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => {
											setEdit(k);
											setOpen(true);
										},
										className: "p-1.5 rounded hover:bg-muted",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "w-3.5 h-3.5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => del(k.id),
										className: "p-1.5 rounded hover:bg-destructive/10 text-destructive",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
									})
								]
							})
						})
					]
				}, k.id)), filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					colSpan: 8,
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
				title: edit ? "Edit Transaksi" : "Tambah Transaksi",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormKeuangan, {
					initial: edit,
					onSubmit: save
				})
			})
		]
	});
}
function FormKeuangan({ initial, onSubmit }) {
	const [tanggal, setTanggal] = (0, import_react.useState)(initial?.tanggal.slice(0, 10) ?? (/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
	const [jenis, setJenis] = (0, import_react.useState)(initial?.jenis ?? "Pemasukan");
	const [kategori, setKategori] = (0, import_react.useState)(initial?.kategori ?? "");
	const [jumlah, setJumlah] = (0, import_react.useState)(initial?.jumlah ?? 0);
	const [keterangan, setKeterangan] = (0, import_react.useState)(initial?.keterangan ?? "");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: (e) => {
			e.preventDefault();
			onSubmit({
				tanggal: new Date(tanggal).toISOString(),
				jenis,
				kategori,
				jumlah: Number(jumlah),
				keterangan,
				approval: initial?.approval ?? "Pending",
				catatan: initial?.catatan
			});
		},
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Tanggal",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "date",
						className: inputCls,
						required: true,
						value: tanggal,
						onChange: (e) => setTanggal(e.target.value)
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Jenis",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: inputCls,
						value: jenis,
						onChange: (e) => setJenis(e.target.value),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Pemasukan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Pengeluaran" })]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Kategori",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: inputCls,
					required: true,
					value: kategori,
					onChange: (e) => setKategori(e.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Jumlah (Rp)",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "number",
					className: inputCls,
					required: true,
					value: jumlah,
					onChange: (e) => setJumlah(Number(e.target.value))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Keterangan",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					className: inputCls + " h-20 py-2",
					value: keterangan,
					onChange: (e) => setKeterangan(e.target.value)
				})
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
export { KeuanganPage as component };
