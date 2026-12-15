import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/data/ui";
import { formatIDR, useDB } from "@/lib/store";
import { Download, FileSpreadsheet, FileText, Printer } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/laporan")({
  component: LaporanPage,
});

function toCSV(rows: Record<string, unknown>[], filename: string) {
  if (!rows.length) return toast.error("Tidak ada data");
  const headers = Object.keys(rows[0]);
  const csv = [
    headers.join(","),
    ...rows.map((r) => headers.map((h) => `"${String(r[h] ?? "").replace(/"/g, '""')}"`).join(",")),
  ].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
  toast.success("File diunduh");
}

function printReport(title: string, html: string) {
  const w = window.open("", "_blank", "width=900,height=700");
  if (!w) return;
  w.document.write(
    `<html><head><title>${title}</title><style>body{font-family:system-ui;padding:24px;color:#374151}h1{color:#F97316;margin:0 0 4px}table{width:100%;border-collapse:collapse;margin-top:16px;font-size:13px}th,td{border:1px solid #e5e7eb;padding:8px;text-align:left}th{background:#f9fafb}.sub{color:#6b7280;font-size:13px}</style></head><body>${html}<script>window.onload=()=>window.print()</script></body></html>`,
  );
  w.document.close();
}

function LaporanPage() {
  const db = useDB();

  const reports = [
    {
      title: "Laporan Keuangan",
      desc: "Pemasukan, pengeluaran, dan laba",
      rows: db.keuangan.map((k) => ({
        Tanggal: k.tanggal.slice(0, 10),
        Jenis: k.jenis,
        Kategori: k.kategori,
        Jumlah: k.jumlah,
        Status: k.approval,
      })),
      html: () => `<h1>Laporan Keuangan</h1><div class="sub">BUMDes Desa Contoh · ${new Date().toLocaleDateString("id-ID")}</div>
        <table><thead><tr><th>Tanggal</th><th>Jenis</th><th>Kategori</th><th>Keterangan</th><th>Jumlah</th></tr></thead><tbody>
        ${db.keuangan.map((k) => `<tr><td>${k.tanggal.slice(0, 10)}</td><td>${k.jenis}</td><td>${k.kategori}</td><td>${k.keterangan}</td><td>${formatIDR(k.jumlah)}</td></tr>`).join("")}
        </tbody></table>`,
    },
    {
      title: "Laporan Unit Usaha",
      desc: "Daftar unit usaha dan modal",
      rows: db.units.map((u) => ({
        Nama: u.nama,
        Jenis: u.jenis,
        Pengelola: u.pengelola,
        Modal: u.modal,
        Status: u.status,
      })),
      html: () => `<h1>Laporan Unit Usaha</h1><div class="sub">BUMDes Desa Contoh</div>
        <table><thead><tr><th>Nama</th><th>Jenis</th><th>Pengelola</th><th>Modal</th><th>Status</th></tr></thead><tbody>
        ${db.units.map((u) => `<tr><td>${u.nama}</td><td>${u.jenis}</td><td>${u.pengelola}</td><td>${formatIDR(u.modal)}</td><td>${u.status}</td></tr>`).join("")}
        </tbody></table>`,
    },
    {
      title: "Laporan Inventaris",
      desc: "Aset dan barang inventaris",
      rows: db.inventaris.map((i) => ({
        Nama: i.nama,
        Kategori: i.kategori,
        Jumlah: i.jumlah,
        Kondisi: i.kondisi,
        Lokasi: i.lokasi,
      })),
      html: () => `<h1>Laporan Inventaris</h1><table><thead><tr><th>Nama</th><th>Kategori</th><th>Jumlah</th><th>Kondisi</th><th>Lokasi</th></tr></thead><tbody>
        ${db.inventaris.map((i) => `<tr><td>${i.nama}</td><td>${i.kategori}</td><td>${i.jumlah}</td><td>${i.kondisi}</td><td>${i.lokasi}</td></tr>`).join("")}</tbody></table>`,
    },
    {
      title: "Laporan Pelayanan",
      desc: "Pengajuan dan pengaduan warga",
      rows: db.layanan.map((l) => ({
        Pemohon: l.pemohon,
        Jenis: l.jenis,
        Deskripsi: l.deskripsi,
        Status: l.status,
      })),
      html: () => `<h1>Laporan Pelayanan</h1><table><thead><tr><th>Pemohon</th><th>Jenis</th><th>Deskripsi</th><th>Status</th></tr></thead><tbody>
        ${db.layanan.map((l) => `<tr><td>${l.pemohon}</td><td>${l.jenis}</td><td>${l.deskripsi}</td><td>${l.status}</td></tr>`).join("")}</tbody></table>`,
    },
    {
      title: "Laporan Pendapatan",
      desc: "Rekap pemasukan",
      rows: db.keuangan
        .filter((k) => k.jenis === "Pemasukan")
        .map((k) => ({
          Tanggal: k.tanggal.slice(0, 10),
          Kategori: k.kategori,
          Jumlah: k.jumlah,
          Status: k.approval,
        })),
      html: () => {
        const total = db.keuangan
          .filter((k) => k.jenis === "Pemasukan" && k.approval === "Disetujui")
          .reduce((s, k) => s + k.jumlah, 0);
        return `<h1>Laporan Pendapatan</h1><div class="sub">Total disetujui: <b>${formatIDR(total)}</b></div>
          <table><thead><tr><th>Tanggal</th><th>Kategori</th><th>Keterangan</th><th>Jumlah</th><th>Status</th></tr></thead><tbody>
          ${db.keuangan
            .filter((k) => k.jenis === "Pemasukan")
            .map(
              (k) =>
                `<tr><td>${k.tanggal.slice(0, 10)}</td><td>${k.kategori}</td><td>${k.keterangan}</td><td>${formatIDR(k.jumlah)}</td><td>${k.approval}</td></tr>`,
            )
            .join("")}
          </tbody></table>`;
      },
    },
  ];

  return (
    <AppShell title="Laporan">
      <PageHeader
        title="Pembuatan Laporan Otomatis"
        subtitle="Ekspor laporan dalam format CSV (Excel), cetak, atau simpan sebagai PDF"
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {reports.map((r) => (
          <div key={r.title} className="bg-card border border-border rounded-xl p-5 flex flex-col">
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-3">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="font-display font-semibold">{r.title}</h3>
            <p className="text-xs text-muted-foreground mt-0.5">{r.desc}</p>
            <div className="text-xs text-muted-foreground mt-2">{r.rows.length} record</div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                onClick={() => toCSV(r.rows, `${r.title.replace(/\s+/g, "_")}.csv`)}
                className="text-xs h-9 px-3 rounded-md bg-success/10 text-success hover:bg-success/20 font-medium inline-flex items-center gap-1.5"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" /> Excel/CSV
              </button>
              <button
                onClick={() => printReport(r.title, r.html())}
                className="text-xs h-9 px-3 rounded-md bg-primary/10 text-primary hover:bg-primary/20 font-medium inline-flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" /> PDF
              </button>
              <button
                onClick={() => printReport(r.title, r.html())}
                className="text-xs h-9 px-3 rounded-md bg-muted hover:bg-accent font-medium inline-flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" /> Cetak
              </button>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
