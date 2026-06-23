import { i as __toESM } from "./_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "./_libs/react+tanstack__react-query.mjs";
import { m as useDB, n as formatDateTime, o as newRecord, p as update } from "./_ssr/auth-C7JK2QWa.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { t as AppShell } from "./_ssr/AppShell-DWUYh4Ye.mjs";
import { a as TableShell, c as useSearch, i as StatusBadge, n as Modal, o as Toolbar, r as PageHeader, s as inputCls, t as Field } from "./_ssr/ui-C3TZMJ9q.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_authenticated.pelayanan-ClHkftct.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PelayananPage() {
	const { q, setQ, filtered } = useSearch(useDB().layanan, (r, q) => r.pemohon.toLowerCase().includes(q) || r.deskripsi.toLowerCase().includes(q));
	const [open, setOpen] = (0, import_react.useState)(false);
	function save(form) {
		update("layanan", (rows) => [newRecord(form), ...rows]);
		toast.success("Pengajuan dikirim");
		setOpen(false);
	}
	function setStatus(id, status) {
		update("layanan", (rows) => rows.map((r) => r.id === id ? {
			...r,
			status,
			syncStatus: "pending",
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		} : r));
		toast.success(`Status diubah: ${status}`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Pelayanan Masyarakat",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Pelayanan Masyarakat",
				subtitle: "Pengajuan, pengaduan, dan permohonan informasi warga"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toolbar, {
				search: q,
				onSearch: setQ,
				onAdd: () => setOpen(true),
				addLabel: "Buat Pengajuan"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableShell, {
				headers: [
					"Waktu",
					"Pemohon",
					"Jenis",
					"Deskripsi",
					"Status",
					"Aksi"
				],
				children: [filtered.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "hover:bg-muted/40",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3 text-xs",
							children: formatDateTime(l.createdAt)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3 font-medium",
							children: l.pemohon
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3 text-muted-foreground",
							children: l.jenis
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: l.deskripsi
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: l.status })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: l.status,
								onChange: (e) => setStatus(l.id, e.target.value),
								className: "text-xs h-8 rounded-md border border-input bg-card px-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Diterima" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Diproses" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Selesai" })
								]
							})
						})
					]
				}, l.id)), filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					colSpan: 6,
					className: "text-center py-10 text-sm text-muted-foreground",
					children: "Tidak ada data"
				}) })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
				open,
				onClose: () => setOpen(false),
				title: "Buat Pengajuan Layanan",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormL, { onSubmit: save })
			})
		]
	});
}
function FormL({ onSubmit }) {
	const [pemohon, setPemohon] = (0, import_react.useState)("");
	const [jenis, setJenis] = (0, import_react.useState)("Pengajuan");
	const [deskripsi, setDeskripsi] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: (e) => {
			e.preventDefault();
			onSubmit({
				pemohon,
				jenis,
				deskripsi,
				status: "Diterima"
			});
		},
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Nama Pemohon",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: inputCls,
					required: true,
					value: pemohon,
					onChange: (e) => setPemohon(e.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Jenis",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					className: inputCls,
					value: jenis,
					onChange: (e) => setJenis(e.target.value),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Pengajuan" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Pengaduan" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Informasi" })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Deskripsi",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					className: inputCls + " h-24 py-2",
					required: true,
					value: deskripsi,
					onChange: (e) => setDeskripsi(e.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex justify-end",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "h-10 px-5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm",
					children: "Kirim"
				})
			})
		]
	});
}
//#endregion
export { PelayananPage as component };
