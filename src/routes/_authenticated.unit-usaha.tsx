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
import { formatIDR, newRecord, update, useDB, type UnitUsaha } from "@/lib/store";
import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/unit-usaha")({
  component: UnitUsahaPage,
});

function UnitUsahaPage() {
  const db = useDB();
  const { q, setQ, filtered } = useSearch(
    db.units,
    (r, q) => r.nama.toLowerCase().includes(q) || r.jenis.toLowerCase().includes(q),
  );
  const [edit, setEdit] = useState<UnitUsaha | null>(null);
  const [open, setOpen] = useState(false);

  function save(form: Omit<UnitUsaha, "id" | "createdAt" | "updatedAt" | "syncStatus">) {
    if (edit) {
      update("units", (rows) =>
        rows.map((r) =>
          r.id === edit.id
            ? { ...r, ...form, updatedAt: new Date().toISOString(), syncStatus: "pending" }
            : r,
        ),
      );
      toast.success("Unit usaha diperbarui");
    } else {
      update("units", (rows) => [newRecord(form), ...rows]);
      toast.success("Unit usaha ditambahkan");
    }
    setOpen(false);
    setEdit(null);
  }
  function del(id: string) {
    if (!confirm("Hapus unit usaha ini?")) return;
    update("units", (rows) => rows.filter((r) => r.id !== id));
    toast.success("Dihapus");
  }

  return (
    <AppShell title="Data Unit Usaha">
      <PageHeader title="Data Unit Usaha" subtitle="Daftar unit usaha BUMDes Desa Contoh" />
      <Toolbar
        search={q}
        onSearch={setQ}
        onAdd={() => {
          setEdit(null);
          setOpen(true);
        }}
        addLabel="Tambah Unit"
      />
      <TableShell headers={["Nama Unit", "Jenis", "Pengelola", "Modal", "Status", "Sync", "Aksi"]}>
        {filtered.map((u) => (
          <tr key={u.id} className="hover:bg-muted/40">
            <td className="px-4 py-3 font-medium">{u.nama}</td>
            <td className="px-4 py-3 text-muted-foreground">{u.jenis}</td>
            <td className="px-4 py-3">{u.pengelola}</td>
            <td className="px-4 py-3 font-mono text-xs">{formatIDR(u.modal)}</td>
            <td className="px-4 py-3">
              <StatusBadge status={u.status} />
            </td>
            <td className="px-4 py-3">
              <StatusBadge status={u.syncStatus} />
            </td>
            <td className="px-4 py-3">
              <div className="flex gap-1">
                <button
                  onClick={() => {
                    setEdit(u);
                    setOpen(true);
                  }}
                  className="p-1.5 rounded hover:bg-muted"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => del(u.id)}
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
        title={edit ? "Edit Unit Usaha" : "Tambah Unit Usaha"}
      >
        <FormUnit initial={edit} onSubmit={save} />
      </Modal>
    </AppShell>
  );
}

function FormUnit({
  initial,
  onSubmit,
}: {
  initial: UnitUsaha | null;
  onSubmit: (v: Omit<UnitUsaha, "id" | "createdAt" | "updatedAt" | "syncStatus">) => void;
}) {
  const [nama, setNama] = useState(initial?.nama ?? "");
  const [jenis, setJenis] = useState(initial?.jenis ?? "");
  const [pengelola, setPengelola] = useState(initial?.pengelola ?? "");
  const [modal, setModal] = useState(initial?.modal ?? 0);
  const [status, setStatus] = useState<UnitUsaha["status"]>(initial?.status ?? "Aktif");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ nama, jenis, pengelola, modal: Number(modal), status });
      }}
      className="space-y-3"
    >
      <Field label="Nama Unit">
        <input
          className={inputCls}
          required
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Jenis Usaha">
          <input
            className={inputCls}
            required
            value={jenis}
            onChange={(e) => setJenis(e.target.value)}
          />
        </Field>
        <Field label="Pengelola">
          <input
            className={inputCls}
            required
            value={pengelola}
            onChange={(e) => setPengelola(e.target.value)}
          />
        </Field>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Modal (Rp)">
          <input
            type="number"
            className={inputCls}
            required
            value={modal}
            onChange={(e) => setModal(Number(e.target.value))}
          />
        </Field>
        <Field label="Status">
          <select
            className={inputCls}
            value={status}
            onChange={(e) => setStatus(e.target.value as UnitUsaha["status"])}
          >
            <option>Aktif</option>
            <option>Nonaktif</option>
            <option>Pengembangan</option>
          </select>
        </Field>
      </div>
      <div className="flex justify-end pt-2">
        <button className="h-10 px-5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm">
          Simpan
        </button>
      </div>
    </form>
  );
}
