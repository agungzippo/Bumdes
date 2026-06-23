import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/AppShell";
import {
  Field,
  Modal,
  PageHeader,
  StatusBadge,
  TableShell,
  Toolbar,
  inputCls,
  useSearch,
} from "@/components/data/ui";
import { formatDate, formatIDR, newRecord, update, useDB, type Keuangan } from "@/lib/store";
import { Check, X, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useSession } from "@/lib/auth";

export const Route = createFileRoute("/_authenticated/keuangan")({
  component: KeuanganPage,
});

function KeuanganPage() {
  const db = useDB();
  const user = useSession();
  const canApprove = user?.role === "Direktur BUMDes" || user?.role === "Administrator";
  const { q, setQ, filtered } = useSearch(
    db.keuangan,
    (r, q) => r.keterangan.toLowerCase().includes(q) || r.kategori.toLowerCase().includes(q),
  );
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState<Keuangan | null>(null);

  const pemasukan = db.keuangan
    .filter((k) => k.jenis === "Pemasukan" && k.approval === "Disetujui")
    .reduce((s, k) => s + k.jumlah, 0);
  const pengeluaran = db.keuangan
    .filter((k) => k.jenis === "Pengeluaran" && k.approval === "Disetujui")
    .reduce((s, k) => s + k.jumlah, 0);

  function save(form: Omit<Keuangan, "id" | "createdAt" | "updatedAt" | "syncStatus">) {
    if (edit) {
      update("keuangan", (rows) =>
        rows.map((r) =>
          r.id === edit.id
            ? { ...r, ...form, updatedAt: new Date().toISOString(), syncStatus: "pending" }
            : r,
        ),
      );
      toast.success("Transaksi diperbarui");
    } else {
      update("keuangan", (rows) => [newRecord(form), ...rows]);
      toast.success("Transaksi ditambahkan, menunggu validasi");
    }
    setOpen(false);
    setEdit(null);
  }
  function approve(id: string, ok: boolean) {
    const catatan = ok ? undefined : (prompt("Catatan revisi:") ?? "Perlu revisi");
    update("keuangan", (rows) =>
      rows.map((r) =>
        r.id === id
          ? { ...r, approval: ok ? "Disetujui" : "Ditolak", catatan, syncStatus: "pending" }
          : r,
      ),
    );
    toast.success(ok ? "Disetujui" : "Ditolak — dikembalikan ke operator");
  }
  function del(id: string) {
    if (!confirm("Hapus transaksi ini?")) return;
    update("keuangan", (rows) => rows.filter((r) => r.id !== id));
  }

  return (
    <AppShell title="Data Keuangan">
      <PageHeader title="Data Keuangan" subtitle="Pemasukan, pengeluaran, dan neraca BUMDes" />

      <div className="grid sm:grid-cols-3 gap-3 mb-4">
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="text-xs text-muted-foreground">Pemasukan</div>
          <div className="text-xl font-display font-bold text-success mt-1">
            {formatIDR(pemasukan)}
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="text-xs text-muted-foreground">Pengeluaran</div>
          <div className="text-xl font-display font-bold text-destructive mt-1">
            {formatIDR(pengeluaran)}
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="text-xs text-muted-foreground">Laba / Neraca</div>
          <div
            className={`text-xl font-display font-bold mt-1 ${pemasukan - pengeluaran >= 0 ? "text-primary" : "text-destructive"}`}
          >
            {formatIDR(pemasukan - pengeluaran)}
          </div>
        </div>
      </div>

      <Toolbar
        search={q}
        onSearch={setQ}
        onAdd={() => {
          setEdit(null);
          setOpen(true);
        }}
        addLabel="Tambah Transaksi"
      />
      <TableShell
        headers={[
          "Tanggal",
          "Jenis",
          "Kategori",
          "Keterangan",
          "Jumlah",
          "Validasi",
          "Sync",
          "Aksi",
        ]}
      >
        {filtered.map((k) => (
          <tr key={k.id} className="hover:bg-muted/40">
            <td className="px-4 py-3 text-xs">{formatDate(k.tanggal)}</td>
            <td className="px-4 py-3">
              <span
                className={`text-xs font-medium ${k.jenis === "Pemasukan" ? "text-success" : "text-destructive"}`}
              >
                {k.jenis}
              </span>
            </td>
            <td className="px-4 py-3 text-muted-foreground">{k.kategori}</td>
            <td className="px-4 py-3">{k.keterangan}</td>
            <td className="px-4 py-3 font-mono text-xs">{formatIDR(k.jumlah)}</td>
            <td className="px-4 py-3">
              <StatusBadge status={k.approval} />
            </td>
            <td className="px-4 py-3">
              <StatusBadge status={k.syncStatus} />
            </td>
            <td className="px-4 py-3">
              <div className="flex gap-1">
                {canApprove && k.approval === "Pending" && (
                  <>
                    <button
                      onClick={() => approve(k.id, true)}
                      className="p-1.5 rounded bg-success/10 text-success hover:bg-success/20"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => approve(k.id, false)}
                      className="p-1.5 rounded bg-destructive/10 text-destructive hover:bg-destructive/20"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}
                <button
                  onClick={() => {
                    setEdit(k);
                    setOpen(true);
                  }}
                  className="p-1.5 rounded hover:bg-muted"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => del(k.id)}
                  className="p-1.5 rounded hover:bg-destructive/10 text-destructive"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </td>
          </tr>
        ))}
        {filtered.length === 0 && (
          <tr>
            <td colSpan={8} className="text-center py-10 text-sm text-muted-foreground">
              Tidak ada data
            </td>
          </tr>
        )}
      </TableShell>

      <Modal
        open={open}
        onClose={() => {
          setOpen(false);
          setEdit(null);
        }}
        title={edit ? "Edit Transaksi" : "Tambah Transaksi"}
      >
        <FormKeuangan initial={edit} onSubmit={save} />
      </Modal>
    </AppShell>
  );
}

function FormKeuangan({
  initial,
  onSubmit,
}: {
  initial: Keuangan | null;
  onSubmit: (v: Omit<Keuangan, "id" | "createdAt" | "updatedAt" | "syncStatus">) => void;
}) {
  const [tanggal, setTanggal] = useState(
    initial?.tanggal.slice(0, 10) ?? new Date().toISOString().slice(0, 10),
  );
  const [jenis, setJenis] = useState<Keuangan["jenis"]>(initial?.jenis ?? "Pemasukan");
  const [kategori, setKategori] = useState(initial?.kategori ?? "");
  const [jumlah, setJumlah] = useState(initial?.jumlah ?? 0);
  const [keterangan, setKeterangan] = useState(initial?.keterangan ?? "");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({
          tanggal: new Date(tanggal).toISOString(),
          jenis,
          kategori,
          jumlah: Number(jumlah),
          keterangan,
          approval: initial?.approval ?? "Pending",
          catatan: initial?.catatan,
        });
      }}
      className="space-y-3"
    >
      <div className="grid grid-cols-2 gap-3">
        <Field label="Tanggal">
          <input
            type="date"
            className={inputCls}
            required
            value={tanggal}
            onChange={(e) => setTanggal(e.target.value)}
          />
        </Field>
        <Field label="Jenis">
          <select
            className={inputCls}
            value={jenis}
            onChange={(e) => setJenis(e.target.value as Keuangan["jenis"])}
          >
            <option>Pemasukan</option>
            <option>Pengeluaran</option>
          </select>
        </Field>
      </div>
      <Field label="Kategori">
        <input
          className={inputCls}
          required
          value={kategori}
          onChange={(e) => setKategori(e.target.value)}
        />
      </Field>
      <Field label="Jumlah (Rp)">
        <input
          type="number"
          className={inputCls}
          required
          value={jumlah}
          onChange={(e) => setJumlah(Number(e.target.value))}
        />
      </Field>
      <Field label="Keterangan">
        <textarea
          className={inputCls + " h-20 py-2"}
          value={keterangan}
          onChange={(e) => setKeterangan(e.target.value)}
        />
      </Field>
      <div className="flex justify-end">
        <button className="h-10 px-5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm">
          Simpan
        </button>
      </div>
    </form>
  );
}
