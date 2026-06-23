import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { _ as Plus, p as Search, t as X } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ui-C3TZMJ9q.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PageHeader({ title, subtitle, action }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-end justify-between gap-3 mb-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-xl font-bold",
			children: title
		}), subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: subtitle
		})] }), action]
	});
}
function Toolbar({ search, onSearch, onAdd, addLabel = "Tambah" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap gap-2 mb-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative flex-1 min-w-[200px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: search,
				onChange: (e) => onSearch(e.target.value),
				placeholder: "Cari...",
				className: "w-full h-10 pl-9 pr-3 rounded-lg bg-card border border-input text-sm focus:outline-none focus:ring-2 focus:ring-ring"
			})]
		}), onAdd && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			onClick: onAdd,
			className: "h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold flex items-center gap-2 hover:bg-primary/90",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }),
				" ",
				addLabel
			]
		})]
	});
}
function StatusBadge({ status }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `text-[11px] px-2 py-0.5 rounded-full font-medium ${{
			Aktif: "bg-success/10 text-success",
			Nonaktif: "bg-muted text-muted-foreground",
			Pengembangan: "bg-warning/15 text-warning-foreground",
			Disetujui: "bg-success/10 text-success",
			Pending: "bg-warning/15 text-warning-foreground",
			Ditolak: "bg-destructive/10 text-destructive",
			Baik: "bg-success/10 text-success",
			"Rusak Ringan": "bg-warning/15 text-warning-foreground",
			"Rusak Berat": "bg-destructive/10 text-destructive",
			Diterima: "bg-chart-4/15 text-chart-4",
			Diproses: "bg-warning/15 text-warning-foreground",
			Selesai: "bg-success/10 text-success",
			synced: "bg-success/10 text-success",
			pending: "bg-warning/15 text-warning-foreground",
			failed: "bg-destructive/10 text-destructive"
		}[status] ?? "bg-muted text-muted-foreground"}`,
		children: status
	});
}
function Modal({ open, onClose, title, children }) {
	if (!open) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-card rounded-xl border border-border w-full max-w-lg max-h-[90vh] overflow-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between px-5 py-3 border-b border-border",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display font-semibold",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					className: "p-1.5 rounded-md hover:bg-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-5",
				children
			})]
		})
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs font-medium text-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-1",
			children
		})]
	});
}
var inputCls = "w-full h-10 rounded-lg border border-input bg-card px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring";
function useSearch(rows, filter) {
	const [q, setQ] = (0, import_react.useState)("");
	return {
		q,
		setQ,
		filtered: q ? rows.filter((r) => filter(r, q.toLowerCase())) : rows
	};
}
function TableShell({ headers, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "bg-card border border-border rounded-xl overflow-hidden",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "bg-muted/60",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: headers.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "text-left font-semibold text-xs uppercase tracking-wide text-muted-foreground px-4 py-3",
						children: h
					}, h)) })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
					className: "divide-y divide-border",
					children
				})]
			})
		})
	});
}
//#endregion
export { TableShell as a, useSearch as c, StatusBadge as i, Modal as n, Toolbar as o, PageHeader as r, inputCls as s, Field as t };
