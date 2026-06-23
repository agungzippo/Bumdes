import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/AppShell";
import { formatIDR, useDB, pendingCount, formatDateTime } from "@/lib/store";
import { useOnline } from "@/lib/auth";
import {
  Store,
  Wallet,
  ArrowUpRight,
  Boxes,
  Users,
  MessagesSquare,
  ShieldCheck,
  Activity,
  Wifi,
  WifiOff,
  RefreshCw,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export const Route = createFileRoute("/_authenticated/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  const db = useDB();
  const online = useOnline();

  const totalPendapatan = db.keuangan
    .filter((k) => k.jenis === "Pemasukan" && k.approval === "Disetujui")
    .reduce((s, k) => s + k.jumlah, 0);
  const totalPengeluaran = db.keuangan
    .filter((k) => k.jenis === "Pengeluaran" && k.approval === "Disetujui")
    .reduce((s, k) => s + k.jumlah, 0);
  const pending = pendingCount(db);

  const stats = [
    {
      label: "Total Unit Usaha",
      value: db.units.length,
      icon: Store,
      accent: "bg-primary/10 text-primary",
      trend: "+2 thn ini",
    },
    {
      label: "Total Pendapatan",
      value: formatIDR(totalPendapatan),
      icon: Wallet,
      accent: "bg-success/10 text-success",
      trend: `${formatIDR(totalPendapatan - totalPengeluaran)} laba`,
    },
    {
      label: "Total Transaksi",
      value: db.keuangan.length,
      icon: ArrowUpRight,
      accent: "bg-chart-4/15 text-chart-4",
      trend: `${db.keuangan.filter((k) => k.approval === "Pending").length} menunggu`,
    },
    {
      label: "Total Inventaris",
      value: db.inventaris.reduce((s, i) => s + i.jumlah, 0),
      icon: Boxes,
      accent: "bg-secondary/10 text-secondary",
      trend: `${db.inventaris.length} kategori`,
    },
    {
      label: "Jumlah Pelanggan",
      value: db.pelanggan.length,
      icon: Users,
      accent: "bg-chart-3/15 text-chart-3",
      trend: "tercatat",
    },
    {
      label: "Pengguna Sistem",
      value: db.users.length,
      icon: ShieldCheck,
      accent: "bg-chart-5/20 text-warning-foreground",
      trend: `${db.users.filter((u) => u.aktif).length} aktif`,
    },
  ];

  // Monthly fake chart based on data
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "Mei",
    "Jun",
    "Jul",
    "Ags",
    "Sep",
    "Okt",
    "Nov",
    "Des",
  ];
  const monthlyData = months.map((m, i) => ({
    month: m,
    pendapatan: Math.round((totalPendapatan / 12) * (0.6 + ((i * 37) % 50) / 50)),
    pengeluaran: Math.round((totalPengeluaran / 12) * (0.5 + ((i * 23) % 50) / 50)),
  }));

  const txData = months.map((m, i) => ({
    month: m,
    transaksi: Math.max(3, Math.round((db.keuangan.length / 6) * (0.5 + ((i * 41) % 50) / 50))),
  }));

  return (
    <AppShell title="Dashboard">
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="bg-card border border-border rounded-xl p-4 hover:shadow-sm transition"
          >
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${s.accent}`}>
              <s.icon className="w-4 h-4" />
            </div>
            <div className="mt-3 text-xs text-muted-foreground">{s.label}</div>
            <div className="text-xl font-display font-bold mt-0.5">{s.value}</div>
            <div className="text-[11px] text-muted-foreground mt-1">{s.trend}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mt-4">
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display font-semibold">Pendapatan Bulanan</h3>
              <p className="text-xs text-muted-foreground">
                Ringkasan pemasukan vs pengeluaran tahun berjalan
              </p>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer>
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-secondary)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="var(--color-secondary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" fontSize={11} />
                <YAxis
                  stroke="var(--color-muted-foreground)"
                  fontSize={11}
                  tickFormatter={(v) => `${(v / 1_000_000).toFixed(1)}jt`}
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
                <Area
                  type="monotone"
                  dataKey="pendapatan"
                  stroke="var(--color-primary)"
                  fill="url(#g1)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="pengeluaran"
                  stroke="var(--color-secondary)"
                  fill="url(#g2)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-display font-semibold">Status Sistem</h3>
          <p className="text-xs text-muted-foreground">Pemantauan koneksi & sinkronisasi</p>

          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
              <div className="flex items-center gap-2 text-sm">
                {online ? (
                  <Wifi className="w-4 h-4 text-success" />
                ) : (
                  <WifiOff className="w-4 h-4 text-warning-foreground" />
                )}
                Status Internet
              </div>
              <span
                className={`text-xs font-semibold ${online ? "text-success" : "text-warning-foreground"}`}
              >
                {online ? "Online" : "Offline"}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
              <div className="flex items-center gap-2 text-sm">
                <RefreshCw className="w-4 h-4 text-primary" />
                Antrian Sinkronisasi
              </div>
              <span className="text-xs font-semibold">{pending} record</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
              <div className="flex items-center gap-2 text-sm">
                <Activity className="w-4 h-4 text-chart-4" />
                Layanan Aktif
              </div>
              <span className="text-xs font-semibold">
                {db.layanan.filter((l) => l.status !== "Selesai").length} dalam proses
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
              <div className="flex items-center gap-2 text-sm">
                <MessagesSquare className="w-4 h-4 text-chart-3" />
                Notifikasi Baru
              </div>
              <span className="text-xs font-semibold">
                {db.keuangan.filter((k) => k.approval === "Pending").length} perlu validasi
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mt-4">
        <div className="bg-card border border-border rounded-xl p-5 lg:col-span-2">
          <h3 className="font-display font-semibold">Grafik Transaksi</h3>
          <p className="text-xs text-muted-foreground">Volume transaksi bulanan</p>
          <div className="h-60 mt-2">
            <ResponsiveContainer>
              <BarChart data={txData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="transaksi" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-display font-semibold">Aktivitas Terbaru</h3>
          <ul className="mt-3 space-y-3 text-sm">
            {db.keuangan.slice(0, 5).map((k) => (
              <li
                key={k.id}
                className="flex items-start gap-3 pb-3 border-b border-border last:border-0"
              >
                <div
                  className={`w-2 h-2 rounded-full mt-1.5 ${k.jenis === "Pemasukan" ? "bg-success" : "bg-destructive"}`}
                />
                <div className="flex-1 min-w-0">
                  <div className="text-sm truncate">{k.keterangan}</div>
                  <div className="text-[11px] text-muted-foreground">
                    {formatDateTime(k.updatedAt)}
                  </div>
                </div>
                <div
                  className={`text-xs font-semibold ${k.jenis === "Pemasukan" ? "text-success" : "text-destructive"}`}
                >
                  {k.jenis === "Pemasukan" ? "+" : "-"}
                  {formatIDR(k.jumlah)}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AppShell>
  );
}
