import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Building2, Wifi, WifiOff } from "lucide-react";
import { getSession, signIn, useOnline } from "@/lib/auth";
import { loadDB } from "@/lib/store";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function LoginPage() {
  const nav = useNavigate();
  const online = useOnline();
  const [email, setEmail] = useState("admin@benan.id");
  const [password, setPassword] = useState("password");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (getSession()) nav({ to: "/dashboard" });
    loadDB();
  }, [nav]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const user = signIn(email, password);
      setLoading(false);
      if (!user) {
        toast.error("Email tidak ditemukan atau akun nonaktif");
        return;
      }
      toast.success(`Selamat datang, ${user.nama}`);
      nav({ to: "/dashboard" });
    }, 400);
  }

  const accounts = [
    "admin@benan.id",
    "direktur@benan.id",
    "operator@benan.id",
    "desa@benan.id",
    "pendamping@benan.id",
  ];

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      {/* Left visual panel */}
      <div className="hidden lg:flex flex-col justify-between p-12 bg-secondary text-secondary-foreground relative overflow-hidden">
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-primary-foreground">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <div className="font-display font-bold text-lg leading-tight">BUMDes Desa Benan</div>
            <div className="text-xs opacity-80">Sistem Informasi Terintegrasi</div>
          </div>
        </div>
        <div className="relative z-10">
          <h2 className="font-display text-4xl font-bold leading-tight">
            Pelayanan & Administrasi BUMDes <span className="text-primary">Tanpa Batas</span>{" "}
            Koneksi.
          </h2>
          <p className="mt-4 text-sm opacity-80 max-w-md">
            Sistem berbasis Offline-Online memastikan pencatatan unit usaha, keuangan, inventaris,
            dan pelayanan masyarakat tetap berjalan meski internet tidak tersedia, dengan
            sinkronisasi otomatis ketika kembali online.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 max-w-md text-xs">
            {["Unit Usaha", "Keuangan", "Inventaris", "Pelayanan"].map((f) => (
              <div
                key={f}
                className="px-3 py-2 rounded-lg bg-sidebar-accent/40 border border-white/5"
              >
                {f}
              </div>
            ))}
          </div>
        </div>
        <div className="relative z-10 text-xs opacity-70">
          © {new Date().getFullYear()} Pemerintah Desa Benan
        </div>
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-primary/10 blur-3xl" />
      </div>

      {/* Right form */}
      <div className="flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-bold">BUMDes Desa Benan</div>
              <div className="text-xs text-muted-foreground">Sistem Informasi</div>
            </div>
          </div>

          <div
            className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full mb-4 ${online ? "bg-success/10 text-success" : "bg-warning/15 text-warning-foreground"}`}
          >
            {online ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
            {online ? "Internet tersedia" : "Mode Offline aktif"}
          </div>

          <h1 className="text-2xl font-display font-bold">Masuk ke Sistem</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Gunakan akun BUMDes Anda untuk melanjutkan.
          </p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-medium text-foreground">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full h-11 rounded-lg border border-input bg-card px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="anda@benan.id"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-foreground">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full h-11 rounded-lg border border-input bg-card px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => toast.info("Tautan reset dikirim ke email (simulasi)")}
                className="mt-1 text-xs text-primary hover:underline"
              >
                Lupa password?
              </button>
            </div>
            <button
              disabled={loading}
              className="w-full h-11 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition disabled:opacity-60"
            >
              {loading ? "Memproses..." : "Masuk"}
            </button>
          </form>

          <div className="mt-6 p-4 rounded-lg bg-muted text-xs">
            <div className="font-semibold mb-2">Akun demo (password apa saja):</div>
            <div className="grid gap-1">
              {accounts.map((a) => (
                <button
                  key={a}
                  onClick={() => setEmail(a)}
                  className="text-left text-muted-foreground hover:text-primary font-mono"
                >
                  {a}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
