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
import { formatDateTime, newRecord, update, useDB, type Layanan } from "@/lib/store";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/pelayanan")({
  component: PelayananPage,
});

function PelayananPage() {
  const db = useDB();
  const { q, setQ, filtered } = useSearch(
    db.layanan,
    (r, q) => r.pemohon.toLowerCase().includes(q) || r.deskripsi.toLowerCase().includes(q),
  );
  const [open, setOpen] = useState(false);

  function save(form: Omit<Layanan, "id" | "createdAt" | "updatedAt" | "syncStatus">) {
    update("layanan", (rows) => [newRecord(form), ...rows]);
    toast.success("Pengajuan dikirim");
    setOpen(false);
  }
  function setStatus(id: string, status: Layanan["status"]) {
    update("layanan", (rows) =>
      rows.map((r) =>
        r.id === id
          ? { ...r, status, syncStatus: "pending", updatedAt: new Date().toISOString() }
          : r,
      ),
    );
    toast.success(`Status diubah: ${status}`);
  }

  return (
    <AppShell title="Pelayanan Masyarakat">
      <PageHeader
        title="Pelayanan Masyarakat"
        subtitle="Pengajuan, pengaduan, dan permohonan informasi warga"
      />
      <Toolbar search={q} onSearch={setQ} onAdd={() => setOpen(true)} addLabel="Buat Pengajuan" />
      <TableShell headers={["Waktu", "Pemohon", "Jenis", "Deskripsi", "Status", "Aksi"]}>
        {filtered.map((l) => (
          <tr key={l.id} className="hover:bg-muted/40">
            <td className="px-4 py-3 text-xs">{formatDateTime(l.createdAt)}</td>
            <td className="px-4 py-3 font-medium">{l.pemohon}</td>
            <td className="px-4 py-3 text-muted-foreground">{l.jenis}</td>
            <td className="px-4 py-3">{l.deskripsi}</td>
            <td className="px-4 py-3">
              <StatusBadge status={l.status} />
            </td>
            <td className="px-4 py-3">
              <select
                value={l.status}
                onChange={(e) => setStatus(l.id, e.target.value as Layanan["status"])}
                className="text-xs h-8 rounded-md border border-input bg-card px-2"
              >
                <option>Diterima</option>
                <option>Diproses</option>
                <option>Selesai</option>
              </select>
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

      <Modal open={open} onClose={() => setOpen(false)} title="Buat Pengajuan Layanan">
        <FormL onSubmit={save} />
      </Modal>
    </AppShell>
  );
}

function FormL({
  onSubmit,
}: {
  onSubmit: (v: Omit<Layanan, "id" | "createdAt" | "updatedAt" | "syncStatus">) => void;
}) {
  const [pemohon, setPemohon] = useState("");
  const [jenis, setJenis] = useState<Layanan["jenis"]>("Pengajuan");
  const [deskripsi, setDeskripsi] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ pemohon, jenis, deskripsi, status: "Diterima" });
      }}
      className="space-y-3"
    >
      <Field label="Nama Pemohon">
        <input
          className={inputCls}
          required
          value={pemohon}
          onChange={(e) => setPemohon(e.target.value)}
        />
      </Field>
      <Field label="Jenis">
        <select
          className={inputCls}
          value={jenis}
          onChange={(e) => setJenis(e.target.value as Layanan["jenis"])}
        >
          <option>Pengajuan</option>
          <option>Pengaduan</option>
          <option>Informasi</option>
        </select>
      </Field>
      <Field label="Deskripsi">
        <textarea
          className={inputCls + " h-24 py-2"}
          required
          value={deskripsi}
          onChange={(e) => setDeskripsi(e.target.value)}
        />
      </Field>
      <div className="flex justify-end">
        <button className="h-10 px-5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm">
          Kirim
        </button>
      </div>
    </form>
  );
}
