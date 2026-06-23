import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/data/ui";
import { formatDateTime, pendingCount, syncNow, useDB } from "@/lib/store";
import { useOnline } from "@/lib/auth";
import { CheckCircle2, RefreshCw, Wifi, WifiOff, XCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/sinkronisasi")({
  component: SinkronisasiPage,
});

function SinkronisasiPage() {
  const db = useDB();
  const online = useOnline();
  const pending = pendingCount(db);
  const [progress, setProgress] = useState(0);
  const [running, setRunning] = useState(false);

  async function run() {
    if (!online) {
      toast.error("Tidak ada koneksi internet");
      return;
    }
    if (pending === 0) {
      toast.info("Tidak ada data tertunda");
      return;
    }
    setRunning(true);
    setProgress(10);
    const t = setInterval(() => setProgress((p) => Math.min(p + 15, 90)), 120);
    const { count } = await syncNow();
    clearInterval(t);
    setProgress(100);
    toast.success(`Sinkronisasi selesai (${count} record)`);
    setTimeout(() => {
      setProgress(0);
      setRunning(false);
    }, 700);
  }

  return (
    <AppShell title="Sinkronisasi Data">
      <PageHeader
        title="Sinkronisasi Data"
        subtitle="Upload data lokal ke server saat internet tersedia. Menggunakan UUID & timestamp untuk mencegah duplikasi."
      />

      <div className="grid lg:grid-cols-3 gap-4 mb-4">
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center gap-2">
            {online ? (
              <Wifi className="w-4 h-4 text-success" />
            ) : (
              <WifiOff className="w-4 h-4 text-warning-foreground" />
            )}
            <span className="text-xs font-medium">Status Koneksi</span>
          </div>
          <div
            className={`text-2xl font-display font-bold mt-2 ${online ? "text-success" : "text-warning-foreground"}`}
          >
            {online ? "Online" : "Offline"}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {online ? "Siap melakukan sinkronisasi" : "Data tetap tersimpan di SQLite lokal"}
          </p>
        </div>

        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-primary" />
            <span className="text-xs font-medium">Antrian</span>
          </div>
          <div className="text-2xl font-display font-bold mt-2">{pending}</div>
          <p className="text-xs text-muted-foreground mt-1">Record menunggu sinkronisasi</p>
        </div>

        <div className="bg-card border border-border rounded-xl p-5 flex flex-col">
          <div className="text-xs font-medium">Aksi</div>
          <button
            onClick={run}
            disabled={running || !online || pending === 0}
            className="mt-2 h-11 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <RefreshCw className={`w-4 h-4 ${running ? "animate-spin" : ""}`} /> Sinkronkan Sekarang
          </button>
          {running && (
            <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-primary transition-all" style={{ width: `${progress}%` }} />
            </div>
          )}
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-5">
        <h3 className="font-display font-semibold">Riwayat Sinkronisasi</h3>
        <p className="text-xs text-muted-foreground mb-3">Log aktivitas sinkronisasi terbaru</p>
        {db.syncLogs.length === 0 ? (
          <div className="text-center py-10 text-sm text-muted-foreground">
            Belum ada riwayat sinkronisasi
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {db.syncLogs.map((log) => (
              <li key={log.id} className="py-3 flex items-center gap-3">
                {log.status === "success" ? (
                  <CheckCircle2 className="w-5 h-5 text-success" />
                ) : (
                  <XCircle className="w-5 h-5 text-destructive" />
                )}
                <div className="flex-1">
                  <div className="text-sm font-medium">{log.message}</div>
                  <div className="text-xs text-muted-foreground">
                    {formatDateTime(log.timestamp)} · Tipe: {log.type}
                  </div>
                </div>
                <span className="text-xs font-mono text-muted-foreground">{log.count} rec</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </AppShell>
  );
}
