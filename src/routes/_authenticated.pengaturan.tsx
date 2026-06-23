import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader, StatusBadge, TableShell } from "@/components/data/ui";
import { loadDB, resetDB, saveDB, useDB } from "@/lib/store";
import { useSession } from "@/lib/auth";
import { Database, Download, Upload, RotateCcw, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/pengaturan")({
  component: PengaturanPage,
});

function PengaturanPage() {
  const db = useDB();
  const me = useSession();

  function backup() {
    const blob = new Blob([JSON.stringify(loadDB(), null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bumdes-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Backup berhasil");
  }
  function restore(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        saveDB(JSON.parse(String(reader.result)));
        toast.success("Restore berhasil");
      } catch {
        toast.error("File tidak valid");
      }
    };
    reader.readAsText(file);
  }
  function reset() {
    if (!confirm("Reset seluruh data ke contoh awal?")) return;
    resetDB();
    toast.success("Data direset");
  }

  return (
    <AppShell title="Pengaturan Sistem">
      <PageHeader
        title="Pengaturan Sistem"
        subtitle="Manajemen pengguna, hak akses, backup, dan restore data"
      />

      <div className="grid lg:grid-cols-2 gap-4 mb-4">
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <Database className="w-4 h-4 text-primary" />
            <h3 className="font-display font-semibold">Backup & Restore</h3>
          </div>
          <p className="text-xs text-muted-foreground">
            Backup otomatis data lokal ke berkas JSON. Restore mengembalikan seluruh data.
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            <button
              onClick={backup}
              className="h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold inline-flex items-center gap-2 hover:bg-primary/90"
            >
              <Download className="w-4 h-4" /> Backup
            </button>
            <label className="h-10 px-4 rounded-lg bg-muted text-foreground text-sm font-semibold inline-flex items-center gap-2 cursor-pointer hover:bg-accent">
              <Upload className="w-4 h-4" /> Restore
              <input type="file" accept="application/json" className="hidden" onChange={restore} />
            </label>
            <button
              onClick={reset}
              className="h-10 px-4 rounded-lg bg-destructive/10 text-destructive text-sm font-semibold inline-flex items-center gap-2 hover:bg-destructive/20"
            >
              <RotateCcw className="w-4 h-4" /> Reset Data
            </button>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <h3 className="font-display font-semibold">Profil Saya</h3>
          </div>
          <div className="space-y-2 text-sm">
            <div>
              <span className="text-muted-foreground">Nama:</span> <b>{me?.nama}</b>
            </div>
            <div>
              <span className="text-muted-foreground">Email:</span> {me?.email}
            </div>
            <div>
              <span className="text-muted-foreground">Role:</span> <StatusBadge status="Aktif" />{" "}
              {me?.role}
            </div>
          </div>
        </div>
      </div>

      <h3 className="font-display font-semibold mb-3">Manajemen Pengguna & Hak Akses</h3>
      <TableShell headers={["Nama", "Email", "Role", "Status"]}>
        {db.users.map((u) => (
          <tr key={u.id} className="hover:bg-muted/40">
            <td className="px-4 py-3 font-medium">{u.nama}</td>
            <td className="px-4 py-3 text-muted-foreground">{u.email}</td>
            <td className="px-4 py-3">{u.role}</td>
            <td className="px-4 py-3">
              <StatusBadge status={u.aktif ? "Aktif" : "Nonaktif"} />
            </td>
          </tr>
        ))}
      </TableShell>
    </AppShell>
  );
}
