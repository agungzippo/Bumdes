import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/AppShell";
import {
  Field,
  Modal,
  PageHeader,
  TableShell,
  Toolbar,
  inputCls,
  useSearch,
} from "@/components/data/ui";
import { uid, update, useDB, type User } from "@/lib/store";
import { useSession } from "@/lib/auth";
import { Pencil, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/pengguna")({
  component: PenggunaPage,
});

function PenggunaPage() {
  const db = useDB();
  const session = useSession();
  const nav = useNavigate();

  useEffect(() => {
    if (session && session.role !== "Superadmin") {
      nav({ to: "/dashboard" });
    }
  }, [session, nav]);

  const { q, setQ, filtered } = useSearch(
    db.users,
    (r, q) =>
      r.nama.toLowerCase().includes(q) ||
      r.email.toLowerCase().includes(q) ||
      r.role.toLowerCase().includes(q),
  );
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState<User | null>(null);

  function save(form: Omit<User, "id">) {
    if (edit) {
      update("users", (rows) => rows.map((r) => (r.id === edit.id ? { ...r, ...form } : r)));
      toast.success("Pengguna diperbarui");
    } else {
      update("users", (rows) => [{ ...form, id: uid() }, ...rows]);
      toast.success("Pengguna ditambahkan");
    }
    setOpen(false);
    setEdit(null);
  }
  function del(id: string) {
    if (!confirm("Hapus pengguna ini?")) return;
    update("users", (rows) => rows.filter((r) => r.id !== id));
  }

  if (session?.role !== "Superadmin") return null;

  return (
    <AppShell title="Manajemen Pengguna">
      <PageHeader
        title="Manajemen Pengguna"
        subtitle="Kelola akses dan akun anggota sistem (Khusus Superadmin)"
      />
      <Toolbar
        search={q}
        onSearch={setQ}
        onAdd={() => {
          setEdit(null);
          setOpen(true);
        }}
        addLabel="Tambah Pengguna"
      />
      <TableShell headers={["Nama", "Email", "Role", "Status", "Aksi"]}>
        {filtered.map((u) => (
          <tr key={u.id} className="hover:bg-muted/40">
            <td className="px-4 py-3 font-medium">{u.nama}</td>
            <td className="px-4 py-3 text-muted-foreground">{u.email}</td>
            <td className="px-4 py-3 text-sm">{u.role}</td>
            <td className="px-4 py-3 text-sm">
              <span
                className={`px-2 py-1 rounded-full text-xs ${u.aktif ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"}`}
              >
                {u.aktif ? "Aktif" : "Nonaktif"}
              </span>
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
                  disabled={u.email === session.email}
                  className="p-1.5 rounded hover:bg-destructive/10 text-destructive disabled:opacity-50"
                  title={
                    u.email === session.email
                      ? "Tidak bisa menghapus akun sendiri"
                      : "Hapus Pengguna"
                  }
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </td>
          </tr>
        ))}
        {filtered.length === 0 && (
          <tr>
            <td colSpan={5} className="text-center py-10 text-sm text-muted-foreground">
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
        title={edit ? "Edit Pengguna" : "Tambah Pengguna"}
      >
        <FormUser initial={edit} onSubmit={save} />
      </Modal>
    </AppShell>
  );
}

function FormUser({
  initial,
  onSubmit,
}: {
  initial: User | null;
  onSubmit: (v: Omit<User, "id">) => void;
}) {
  const [nama, setNama] = useState(initial?.nama ?? "");
  const [email, setEmail] = useState(initial?.email ?? "");
  const [password, setPassword] = useState(initial?.password ?? "");
  const [role, setRole] = useState<User["role"]>(initial?.role ?? "Operator BUMDes");
  const [aktif, setAktif] = useState(initial?.aktif ?? true);

  const roles: User["role"][] = [
    "Superadmin",
    "Administrator",
    "Direktur BUMDes",
    "Operator BUMDes",
    "Pemerintah Desa",
    "Pendamping Desa",
  ];

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ nama, email, password, role, aktif });
      }}
      className="space-y-3"
    >
      <Field label="Nama Lengkap">
        <input
          className={inputCls}
          required
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />
      </Field>
      <Field label="Email (Username)">
        <input
          type="email"
          className={inputCls}
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </Field>
      <Field label="Password">
        <input
          type="text"
          className={inputCls}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Kosongkan jika tidak ada"
        />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Role">
          <select
            className={inputCls}
            value={role}
            onChange={(e) => setRole(e.target.value as User["role"])}
          >
            {roles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Status">
          <select
            className={inputCls}
            value={aktif ? "1" : "0"}
            onChange={(e) => setAktif(e.target.value === "1")}
          >
            <option value="1">Aktif</option>
            <option value="0">Nonaktif</option>
          </select>
        </Field>
      </div>
      <div className="flex justify-end pt-2">
        <button className="h-10 px-5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition">
          Simpan
        </button>
      </div>
    </form>
  );
}
