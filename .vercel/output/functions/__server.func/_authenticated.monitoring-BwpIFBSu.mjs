import { n as require_jsx_runtime } from "./_libs/react+tanstack__react-query.mjs";
import { m as useDB, r as formatIDR } from "./_ssr/auth-C7JK2QWa.mjs";
import { t as AppShell } from "./_ssr/AppShell-DWUYh4Ye.mjs";
import { a as XAxis, c as Bar, d as ResponsiveContainer, f as Tooltip, i as YAxis, l as Pie, n as PieChart, p as Legend, r as BarChart, s as CartesianGrid, u as Cell } from "./_libs/recharts+[...].mjs";
import { r as PageHeader } from "./_ssr/ui-C3TZMJ9q.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_authenticated.monitoring-BwpIFBSu.js
var import_jsx_runtime = require_jsx_runtime();
var COLORS = [
	"var(--color-primary)",
	"var(--color-chart-2)",
	"var(--color-chart-3)",
	"var(--color-chart-4)",
	"var(--color-chart-5)"
];
function MonitoringPage() {
	const db = useDB();
	const byUnit = db.units.map((u) => ({
		name: u.nama,
		modal: u.modal
	}));
	const layananStat = [
		"Diterima",
		"Diproses",
		"Selesai"
	].map((s) => ({
		name: s,
		value: db.layanan.filter((l) => l.status === s).length
	}));
	const pendapatan = db.keuangan.filter((k) => k.jenis === "Pemasukan" && k.approval === "Disetujui").reduce((s, k) => s + k.jumlah, 0);
	const pengeluaran = db.keuangan.filter((k) => k.jenis === "Pengeluaran" && k.approval === "Disetujui").reduce((s, k) => s + k.jumlah, 0);
	const target = 8e7;
	const kpi = [
		{
			label: "Pendapatan",
			value: formatIDR(pendapatan),
			pct: Math.min(100, Math.round(pendapatan / target * 100))
		},
		{
			label: "Laba Bersih",
			value: formatIDR(pendapatan - pengeluaran),
			pct: Math.min(100, Math.round((pendapatan - pengeluaran) / (target * .4) * 100))
		},
		{
			label: "Pertumbuhan Unit",
			value: `${db.units.length} unit`,
			pct: Math.min(100, db.units.length * 20)
		},
		{
			label: "Kepuasan Layanan",
			value: `${db.layanan.filter((l) => l.status === "Selesai").length}/${db.layanan.length || 1}`,
			pct: Math.round(db.layanan.filter((l) => l.status === "Selesai").length / (db.layanan.length || 1) * 100)
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Monitoring & Evaluasi",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Monitoring & Evaluasi",
				subtitle: "Dashboard KPI untuk Direktur, Pemerintah Desa, dan Pendamping Desa"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-4",
				children: kpi.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-card border border-border rounded-xl p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs text-muted-foreground",
							children: k.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xl font-display font-bold mt-1",
							children: k.value
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 h-2 bg-muted rounded-full overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full bg-primary rounded-full transition-all",
								style: { width: `${k.pct}%` }
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-[11px] text-muted-foreground mt-1",
							children: [k.pct, "% dari target"]
						})
					]
				}, k.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid lg:grid-cols-3 gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-card border border-border rounded-xl p-5 lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display font-semibold",
						children: "Modal per Unit Usaha"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-72 mt-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
							data: byUnit,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
									strokeDasharray: "3 3",
									stroke: "var(--color-border)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									dataKey: "name",
									stroke: "var(--color-muted-foreground)",
									fontSize: 11
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
									stroke: "var(--color-muted-foreground)",
									fontSize: 11,
									tickFormatter: (v) => `${(v / 1e6).toFixed(0)}jt`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
									contentStyle: {
										background: "var(--color-card)",
										border: "1px solid var(--color-border)",
										borderRadius: 8,
										fontSize: 12
									},
									formatter: (v) => formatIDR(v)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
									dataKey: "modal",
									fill: "var(--color-primary)",
									radius: [
										6,
										6,
										0,
										0
									]
								})
							]
						}) })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-card border border-border rounded-xl p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display font-semibold",
						children: "Statistik Pelayanan"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-72 mt-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
								data: layananStat,
								dataKey: "value",
								nameKey: "name",
								innerRadius: 50,
								outerRadius: 80,
								paddingAngle: 3,
								children: layananStat.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: COLORS[i % COLORS.length] }, i))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
								background: "var(--color-card)",
								border: "1px solid var(--color-border)",
								borderRadius: 8,
								fontSize: 12
							} })
						] }) })
					})]
				})]
			})
		]
	});
}
//#endregion
export { MonitoringPage as component };
