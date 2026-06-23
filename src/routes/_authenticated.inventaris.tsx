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
import { newRecord, update, useDB, type Inventaris } from "@/lib/store";
import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/inventaris")({
  component: InventarisPage,
});

function InventarisPage() {
  const db = useDB();
  const { q, setQ, filtered } = useSearch(
    db.inventaris,
    (r, q) =>
      r.nama.toLowerCase().includes(q) ||
      r.kategori.toLowerCase().includes(q) ||
      r.lokasi.toLowerCase().includes(q),
  );
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState<Inventaris | null>(null);

  function save(form: Omit<Inventaris, "id" | "createdAt" | "updatedAt" | "syncStatus">) {
    if (edit) {
      update("inventaris", (rows) =>
        rows.map((r) =>
          r.id === edit.id
            ? { ...r, ...form, updatedAt: new Date().toISOString(), syncStatus: "pending" }
            : r,
        ),
      );
      toast.success("Inventaris diperbarui");
    } else {
      update("inventaris", (rows) => [newRecord(form), ...rows]);
      toast.success("Inventaris ditambahkan");
    }
    setOpen(false);
    setEdit(null);
  }
  function del(id: string) {
    if (!confirm("Hapus barang ini?")) return;
    update("inventaris", (rows) => rows.filter((r) => r.id !== id));
  }

  return (
    <AppShell title="Data Inventaris">
      <PageHeader title="Data Inventaris" subtitle="Aset dan barang inventaris BUMDes" />
      <Toolbar
        search={q}
        onSearch={setQ}
        onAdd={() => {
          setEdit(null);
          setOpen(true);
        }}
        addLabel="Tambah Barang"
      />
      <TableShell
        headers={["Nama Barang", "Kategori", "Jumlah", "Kondisi", "Lokasi", "Sync", "Aksi"]}
      >
        {filtered.map((i) => (
          <tr key={i.id} className="hover:bg-muted/40">
            <td className="px-4 py-3 font-medium">{i.nama}</td>
            <td className="px-4 py-3 text-muted-foreground">{i.kategori}</td>
            <td className="px-4 py-3">{i.jumlah}</td>
            <td className="px-4 py-3">
              <StatusBadge status={i.kondisi} />
            </td>
            <td className="px-4 py-3 text-muted-foreground">{i.lokasi}</td>
            <td className="px-4 py-3">
              <StatusBadge status={i.syncStatus} />
            </td>
            <td className="px-4 py-3">
              <div className="flex gap-1">
                <button
                  onClick={() => {
                    setEdit(i);
                    setOpen(true);
                  }}
                  className="p-1.5 rounded hover:bg-muted"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => del(i.id)}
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
            <td colSpan={7} className="text-center py-10 text-sm text-muted-foreground">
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
        title={edit ? "Edit Barang" : "Tambah Barang"}
      >
        <FormInv initial={edit} onSubmit={save} />
      </Modal>
    </AppShell>
  );
}

function FormInv({
  initial,
  onSubmit,
}: {
  initial: Inventaris | null;
  onSubmit: (v: Omit<Inventaris, "id" | "createdAt" | "updatedAt" | "syncStatus">) => void;
}) {
  const [nama, setNama] = useState(initial?.nama ?? "");
  const [kategori, setKategori] = useState(initial?.kategori ?? "");
  const [jumlah, setJumlah] = useState(initial?.jumlah ?? 1);
  const [kondisi, setKondisi] = useState<Inventaris["kondisi"]>(initial?.kondisi ?? "Baik");
  const [lokasi, setLokasi] = useState(initial?.lokasi ?? "");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ nama, kategori, jumlah: Number(jumlah), kondisi, lokasi });
      }}
      className="space-y-3"
    >
      <Field label="Nama Barang">
        <input
          className={inputCls}
          required
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Kategori">
          <input
            className={inputCls}
            required
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
          />
        </Field>
        <Field label="Jumlah">
          <input
            type="number"
            min={1}
            className={inputCls}
            required
            value={jumlah}
            onChange={(e) => setJumlah(Number(e.target.value))}
          />
        </Field>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Kondisi">
          <select
            className={inputCls}
            value={kondisi}
            onChange={(e) => setKondisi(e.target.value as Inventaris["kondisi"])}
          >
            <option>Baik</option>
            <option>Rusak Ringan</option>
            <option>Rusak Berat</option>
          </select>
        </Field>
        <Field label="Lokasi">
          <input
            className={inputCls}
            required
            value={lokasi}
            onChange={(e) => setLokasi(e.target.value)}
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
