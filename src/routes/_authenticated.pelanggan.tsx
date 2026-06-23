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
import { newRecord, update, useDB, type Pelanggan } from "@/lib/store";
import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/pelanggan")({
  component: PelangganPage,
});

function PelangganPage() {
  const db = useDB();
  const { q, setQ, filtered } = useSearch(
    db.pelanggan,
    (r, q) =>
      r.nama.toLowerCase().includes(q) || r.alamat.toLowerCase().includes(q) || r.hp.includes(q),
  );
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState<Pelanggan | null>(null);

  function save(form: Omit<Pelanggan, "id" | "createdAt" | "updatedAt" | "syncStatus">) {
    if (edit) {
      update("pelanggan", (rows) =>
        rows.map((r) =>
          r.id === edit.id
            ? { ...r, ...form, updatedAt: new Date().toISOString(), syncStatus: "pending" }
            : r,
        ),
      );
      toast.success("Pelanggan diperbarui");
    } else {
      update("pelanggan", (rows) => [newRecord(form), ...rows]);
      toast.success("Pelanggan ditambahkan");
    }
    setOpen(false);
    setEdit(null);
  }
  function del(id: string) {
    if (!confirm("Hapus pelanggan ini?")) return;
    update("pelanggan", (rows) => rows.filter((r) => r.id !== id));
  }

  return (
    <AppShell title="Data Pelanggan">
      <PageHeader title="Data Pelanggan" subtitle="Daftar pelanggan dan riwayat transaksi" />
      <Toolbar
        search={q}
        onSearch={setQ}
        onAdd={() => {
          setEdit(null);
          setOpen(true);
        }}
        addLabel="Tambah Pelanggan"
      />
      <TableShell headers={["Nama", "Alamat", "No. HP", "Transaksi", "Sync", "Aksi"]}>
        {filtered.map((p) => (
          <tr key={p.id} className="hover:bg-muted/40">
            <td className="px-4 py-3 font-medium">{p.nama}</td>
            <td className="px-4 py-3 text-muted-foreground">{p.alamat}</td>
            <td className="px-4 py-3 font-mono text-xs">{p.hp}</td>
            <td className="px-4 py-3">{p.transaksi}x</td>
            <td className="px-4 py-3">
              <StatusBadge status={p.syncStatus} />
            </td>
            <td className="px-4 py-3">
              <div className="flex gap-1">
                <button
                  onClick={() => {
                    setEdit(p);
                    setOpen(true);
                  }}
                  className="p-1.5 rounded hover:bg-muted"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => del(p.id)}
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
            <td colSpan={6} className="text-center py-10 text-sm text-muted-foreground">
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
        title={edit ? "Edit Pelanggan" : "Tambah Pelanggan"}
      >
        <FormPel initial={edit} onSubmit={save} />
      </Modal>
    </AppShell>
  );
}

function FormPel({
  initial,
  onSubmit,
}: {
  initial: Pelanggan | null;
  onSubmit: (v: Omit<Pelanggan, "id" | "createdAt" | "updatedAt" | "syncStatus">) => void;
}) {
  const [nama, setNama] = useState(initial?.nama ?? "");
  const [alamat, setAlamat] = useState(initial?.alamat ?? "");
  const [hp, setHp] = useState(initial?.hp ?? "");
  const [transaksi, setTransaksi] = useState(initial?.transaksi ?? 0);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ nama, alamat, hp, transaksi: Number(transaksi) });
      }}
      className="space-y-3"
    >
      <Field label="Nama">
        <input
          className={inputCls}
          required
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />
      </Field>
      <Field label="Alamat">
        <input
          className={inputCls}
          required
          value={alamat}
          onChange={(e) => setAlamat(e.target.value)}
        />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="No. HP">
          <input className={inputCls} required value={hp} onChange={(e) => setHp(e.target.value)} />
        </Field>
        <Field label="Riwayat Transaksi">
          <input
            type="number"
            min={0}
            className={inputCls}
            value={transaksi}
            onChange={(e) => setTransaksi(Number(e.target.value))}
          />
        </Field>
      </div>
      <div className="flex justify-end">
        <button className="h-10 px-5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm">
          Simpan
        </button>
      </div>
    </form>
  );
}
