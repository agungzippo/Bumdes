// Shared lightweight CRUD primitives used across module pages.
import { useState, type ReactNode } from "react";
import { Plus, Search, X } from "lucide-react";

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
      <div>
        <h2 className="font-display text-xl font-bold">{title}</h2>
        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Toolbar({
  search,
  onSearch,
  onAdd,
  addLabel = "Tambah",
}: {
  search: string;
  onSearch: (v: string) => void;
  onAdd?: () => void;
  addLabel?: string;
}) {
  return (
    <div className="flex flex-wrap gap-2 mb-3">
      <div className="relative flex-1 min-w-[200px]">
        <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
        <input
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Cari..."
          className="w-full h-10 pl-9 pr-3 rounded-lg bg-card border border-input text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>
      {onAdd && (
        <button
          onClick={onAdd}
          className="h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold flex items-center gap-2 hover:bg-primary/90"
        >
          <Plus className="w-4 h-4" /> {addLabel}
        </button>
      )}
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    Aktif: "bg-success/10 text-success",
    Nonaktif: "bg-muted text-muted-foreground",
    Pengembangan: "bg-warning/15 text-warning-foreground",
    Disetujui: "bg-success/10 text-success",
    Pending: "bg-warning/15 text-warning-foreground",
    Ditolak: "bg-destructive/10 text-destructive",
    Baik: "bg-success/10 text-success",
    "Rusak Ringan": "bg-warning/15 text-warning-foreground",
    "Rusak Berat": "bg-destructive/10 text-destructive",
    Diterima: "bg-chart-4/15 text-chart-4",
    Diproses: "bg-warning/15 text-warning-foreground",
    Selesai: "bg-success/10 text-success",
    synced: "bg-success/10 text-success",
    pending: "bg-warning/15 text-warning-foreground",
    failed: "bg-destructive/10 text-destructive",
  };
  return (
    <span
      className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${map[status] ?? "bg-muted text-muted-foreground"}`}
    >
      {status}
    </span>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-card rounded-xl border border-border w-full max-w-lg max-h-[90vh] overflow-auto">
        <div className="flex items-center justify-between px-5 py-3 border-b border-border">
          <h3 className="font-display font-semibold">{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-md hover:bg-muted">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-foreground">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}

export const inputCls =
  "w-full h-10 rounded-lg border border-input bg-card px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring";

export function useSearch<T>(rows: T[], filter: (r: T, q: string) => boolean) {
  const [q, setQ] = useState("");
  const filtered = q ? rows.filter((r) => filter(r, q.toLowerCase())) : rows;
  return { q, setQ, filtered };
}

export function TableShell({ headers, children }: { headers: string[]; children: ReactNode }) {
  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/60">
            <tr>
              {headers.map((h) => (
                <th
                  key={h}
                  className="text-left font-semibold text-xs uppercase tracking-wide text-muted-foreground px-4 py-3"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">{children}</tbody>
        </table>
      </div>
    </div>
  );
}
