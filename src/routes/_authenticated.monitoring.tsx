import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/data/ui";
import { formatIDR, useDB } from "@/lib/store";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

export const Route = createFileRoute("/_authenticated/monitoring")({
  component: MonitoringPage,
});

const COLORS = [
  "var(--color-primary)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
  "var(--color-chart-5)",
];

function MonitoringPage() {
  const db = useDB();

  const byUnit = db.units.map((u) => ({ name: u.nama, modal: u.modal }));
  const layananStat = (["Diterima", "Diproses", "Selesai"] as const).map((s) => ({
    name: s,
    value: db.layanan.filter((l) => l.status === s).length,
  }));
  const pendapatan = db.keuangan
    .filter((k) => k.jenis === "Pemasukan" && k.approval === "Disetujui")
    .reduce((s, k) => s + k.jumlah, 0);
  const pengeluaran = db.keuangan
    .filter((k) => k.jenis === "Pengeluaran" && k.approval === "Disetujui")
    .reduce((s, k) => s + k.jumlah, 0);
  const target = 80_000_000;
  const kpi = [
    {
      label: "Pendapatan",
      value: formatIDR(pendapatan),
      pct: Math.min(100, Math.round((pendapatan / target) * 100)),
    },
    {
      label: "Laba Bersih",
      value: formatIDR(pendapatan - pengeluaran),
      pct: Math.min(100, Math.round(((pendapatan - pengeluaran) / (target * 0.4)) * 100)),
    },
    {
      label: "Pertumbuhan Unit",
      value: `${db.units.length} unit`,
      pct: Math.min(100, db.units.length * 20),
    },
    {
      label: "Kepuasan Layanan",
      value: `${db.layanan.filter((l) => l.status === "Selesai").length}/${db.layanan.length || 1}`,
      pct: Math.round(
        (db.layanan.filter((l) => l.status === "Selesai").length / (db.layanan.length || 1)) * 100,
      ),
    },
  ];

  return (
    <AppShell title="Monitoring & Evaluasi">
      <PageHeader
        title="Monitoring & Evaluasi"
        subtitle="Dashboard KPI untuk Direktur, Pemerintah Desa, dan Pendamping Desa"
      />
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-4">
        {kpi.map((k) => (
          <div key={k.label} className="bg-card border border-border rounded-xl p-4">
            <div className="text-xs text-muted-foreground">{k.label}</div>
            <div className="text-xl font-display font-bold mt-1">{k.value}</div>
            <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all"
                style={{ width: `${k.pct}%` }}
              />
            </div>
            <div className="text-[11px] text-muted-foreground mt-1">{k.pct}% dari target</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-xl p-5 lg:col-span-2">
          <h3 className="font-display font-semibold">Modal per Unit Usaha</h3>
          <div className="h-72 mt-3">
            <ResponsiveContainer>
              <BarChart data={byUnit}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="name" stroke="var(--color-muted-foreground)" fontSize={11} />
                <YAxis
                  stroke="var(--color-muted-foreground)"
                  fontSize={11}
                  tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}jt`}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                  formatter={(v: number) => formatIDR(v)}
                />
                <Bar dataKey="modal" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-display font-semibold">Statistik Pelayanan</h3>
          <div className="h-72 mt-3">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={layananStat}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={3}
                >
                  {layananStat.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
