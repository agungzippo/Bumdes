import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Store,
  Wallet,
  Boxes,
  Users,
  MessagesSquare,
  LineChart,
  FileBarChart,
  RefreshCw,
  Settings,
  LogOut,
  Menu,
  Wifi,
  WifiOff,
  Building2,
  Bell,
  Moon,
  Sun,
  UserCog,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { signOut, useOnline, useSession } from "@/lib/auth";
import { pendingCount, useDB } from "@/lib/store";
import { toast } from "sonner";

const nav = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/unit-usaha", icon: Store, label: "Unit Usaha" },
  { to: "/keuangan", icon: Wallet, label: "Keuangan" },
  { to: "/inventaris", icon: Boxes, label: "Inventaris" },
  { to: "/pelanggan", icon: Users, label: "Pelanggan" },
  { to: "/pelayanan", icon: MessagesSquare, label: "Pelayanan" },
  { to: "/monitoring", icon: LineChart, label: "Monitoring" },
  { to: "/laporan", icon: FileBarChart, label: "Laporan" },
  { to: "/sinkronisasi", icon: RefreshCw, label: "Sinkronisasi" },
  { to: "/pengguna", icon: UserCog, label: "Pengguna" },
  { to: "/pengaturan", icon: Settings, label: "Pengaturan" },
] as const;

export function AppShell({ children, title }: { children: ReactNode; title: string }) {
  const user = useSession();
  const online = useOnline();
  const db = useDB();
  const pending = pendingCount(db);
  const nav$ = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  function handleLogout() {
    signOut();
    toast.success("Berhasil logout");
    nav$({ to: "/login" });
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside
        className={`fixed lg:static z-40 inset-y-0 left-0 w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border transform transition-transform ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="h-16 flex items-center gap-3 px-5 border-b border-sidebar-border">
          <div className="w-10 h-10 rounded-lg bg-sidebar-primary flex items-center justify-center text-sidebar-primary-foreground font-bold">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <div className="font-display font-bold text-sm leading-tight">BUMDes</div>
            <div className="text-xs text-sidebar-foreground/70 leading-tight">Desa Benan</div>
          </div>
        </div>
        <nav className="p-3 space-y-1 overflow-y-auto h-[calc(100vh-4rem)]">
          {nav.map((item) => {
            if (item.to === "/pengguna" && user?.role !== "Superadmin") return null;
            const active = pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                }`}
              >
                <item.icon className="w-4 h-4 shrink-0" />
                <span className="flex-1">{item.label}</span>
                {item.to === "/sinkronisasi" && pending > 0 && (
                  <span className="text-[10px] font-bold bg-primary text-primary-foreground rounded-full px-1.5 py-0.5">
                    {pending}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </aside>

      {open && (
        <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={() => setOpen(false)} />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 sticky top-0 z-20 bg-card/95 backdrop-blur border-b border-border flex items-center px-4 lg:px-6 gap-3">
          <button
            onClick={() => setOpen(true)}
            className="lg:hidden p-2 -ml-2 rounded-md hover:bg-muted"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex-1 min-w-0">
            <h1 className="text-lg font-display font-semibold truncate">{title}</h1>
            <div className="text-xs text-muted-foreground hidden sm:block">
              Sistem Informasi BUMDes Desa Benan
            </div>
          </div>

          <div
            className={`hidden sm:flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-full ${online ? "bg-success/10 text-success" : "bg-warning/15 text-warning-foreground"}`}
          >
            {online ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
            {online ? "Online" : "Offline Mode"}
          </div>

          <button
            onClick={() => setDark((d) => !d)}
            className="p-2 rounded-md hover:bg-muted"
            title="Toggle theme"
          >
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button className="relative p-2 rounded-md hover:bg-muted" title="Notifikasi">
            <Bell className="w-4 h-4" />
            {pending > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
            )}
          </button>

          <div className="hidden md:flex items-center gap-2 pl-3 border-l border-border">
            <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold text-sm">
              {user?.nama.charAt(0) ?? "U"}
            </div>
            <div className="text-xs leading-tight">
              <div className="font-semibold">{user?.nama}</div>
              <div className="text-muted-foreground">{user?.role}</div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="p-2 rounded-md hover:bg-muted text-muted-foreground"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </header>

        <main className="flex-1 p-4 lg:p-6">{children}</main>

        <footer className="px-6 py-4 text-xs text-muted-foreground border-t border-border">
          © {new Date().getFullYear()} BUMDes Desa Benan · Sistem Informasi berbasis Offline-Online
        </footer>
      </div>
    </div>
  );
}
