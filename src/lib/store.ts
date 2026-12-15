// Offline-first local store backed by localStorage.
// Each record carries a UUID, timestamps, and a sync status so we can
// simulate the SQLite ⇄ server sync flow described in the spec.

export type SyncStatus = "synced" | "pending" | "failed";

export interface BaseRecord {
  id: string;
  createdAt: string;
  updatedAt: string;
  syncStatus: SyncStatus;
}

export interface UnitUsaha extends BaseRecord {
  nama: string;
  jenis: string;
  pengelola: string;
  modal: number;
  status: "Aktif" | "Nonaktif" | "Pengembangan";
}

export interface Keuangan extends BaseRecord {
  tanggal: string;
  jenis: "Pemasukan" | "Pengeluaran";
  kategori: string;
  jumlah: number;
  keterangan: string;
  unitId?: string;
  approval: "Pending" | "Disetujui" | "Ditolak";
  catatan?: string;
}

export interface Inventaris extends BaseRecord {
  nama: string;
  kategori: string;
  jumlah: number;
  kondisi: "Baik" | "Rusak Ringan" | "Rusak Berat";
  lokasi: string;
}

export interface Pelanggan extends BaseRecord {
  nama: string;
  alamat: string;
  hp: string;
  transaksi: number;
}

export interface Layanan extends BaseRecord {
  pemohon: string;
  jenis: "Pengajuan" | "Pengaduan" | "Informasi";
  deskripsi: string;
  status: "Diterima" | "Diproses" | "Selesai";
}

export interface SyncLog {
  id: string;
  timestamp: string;
  type: string;
  count: number;
  status: "success" | "failed";
  message: string;
}

export interface User {
  id: string;
  nama: string;
  email: string;
  password?: string;
  role:
    | "Superadmin"
    | "Administrator"
    | "Direktur BUMDes"
    | "Operator BUMDes"
    | "Pemerintah Desa"
    | "Pendamping Desa";
  aktif: boolean;
}

interface DB {
  units: UnitUsaha[];
  keuangan: Keuangan[];
  inventaris: Inventaris[];
  pelanggan: Pelanggan[];
  layanan: Layanan[];
  syncLogs: SyncLog[];
  users: User[];
}

const KEY = "bumdes_db_v1";

export const uid = () =>
  typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2) + Date.now().toString(36);

const now = () => new Date().toISOString();

function seed(): DB {
  const make = <T extends object>(o: T): T & BaseRecord => ({
    ...o,
    id: uid(),
    createdAt: now(),
    updatedAt: now(),
    syncStatus: "synced",
  });
  return {
    units: [
      make({
        nama: "BUMDes Mart",
        jenis: "Retail",
        pengelola: "Andi Saputra",
        modal: 50_000_000,
        status: "Aktif" as const,
      }),
      make({
        nama: "Wisata Pantai Desa",
        jenis: "Pariwisata",
        pengelola: "Rina Lestari",
        modal: 120_000_000,
        status: "Aktif" as const,
      }),
      make({
        nama: "Air Bersih Desa",
        jenis: "Utilitas",
        pengelola: "Budi Hartono",
        modal: 80_000_000,
        status: "Aktif" as const,
      }),
      make({
        nama: "Simpan Pinjam",
        jenis: "Keuangan Mikro",
        pengelola: "Sri Wahyuni",
        modal: 200_000_000,
        status: "Pengembangan" as const,
      }),
    ],
    keuangan: [
      make({
        tanggal: now(),
        jenis: "Pemasukan" as const,
        kategori: "Penjualan",
        jumlah: 4_500_000,
        keterangan: "Penjualan BUMDes Mart",
        approval: "Disetujui" as const,
      }),
      make({
        tanggal: now(),
        jenis: "Pemasukan" as const,
        kategori: "Tiket Wisata",
        jumlah: 7_200_000,
        keterangan: "Tiket akhir pekan",
        approval: "Disetujui" as const,
      }),
      make({
        tanggal: now(),
        jenis: "Pengeluaran" as const,
        kategori: "Operasional",
        jumlah: 1_800_000,
        keterangan: "Listrik & air",
        approval: "Disetujui" as const,
      }),
      make({
        tanggal: now(),
        jenis: "Pemasukan" as const,
        kategori: "Iuran Air",
        jumlah: 3_100_000,
        keterangan: "Iuran bulanan",
        approval: "Pending" as const,
      }),
    ],
    inventaris: [
      make({
        nama: "Komputer Kasir",
        kategori: "Elektronik",
        jumlah: 3,
        kondisi: "Baik" as const,
        lokasi: "BUMDes Mart",
      }),
      make({
        nama: "Perahu Wisata",
        kategori: "Kendaraan",
        jumlah: 4,
        kondisi: "Baik" as const,
        lokasi: "Dermaga Desa",
      }),
      make({
        nama: "Pompa Air",
        kategori: "Mesin",
        jumlah: 2,
        kondisi: "Rusak Ringan" as const,
        lokasi: "Sumur Bor 1",
      }),
    ],
    pelanggan: [
      make({ nama: "Warung Bu Tini", alamat: "Dusun 1", hp: "0812-1111-0001", transaksi: 24 }),
      make({ nama: "Pak Hasan", alamat: "Dusun 2", hp: "0812-1111-0002", transaksi: 8 }),
      make({ nama: "Homestay Laut Biru", alamat: "Dusun 3", hp: "0812-1111-0003", transaksi: 15 }),
    ],
    layanan: [
      make({
        pemohon: "Ibu Sari",
        jenis: "Pengajuan" as const,
        deskripsi: "Sambungan air bersih baru",
        status: "Diproses" as const,
      }),
      make({
        pemohon: "Pak Joko",
        jenis: "Pengaduan" as const,
        deskripsi: "Aliran air tersumbat",
        status: "Diterima" as const,
      }),
    ],
    syncLogs: [],
    users: [
      {
        id: uid(),
        nama: "Superadmin",
        email: "superadmin@bumdes.test",
        password: "superadmin",
        role: "Superadmin",
        aktif: true,
      },
      {
        id: uid(),
        nama: "Administrator",
        email: "admin@bumdes.test",
        password: "password",
        role: "Administrator",
        aktif: true,
      },
      {
        id: uid(),
        nama: "Direktur BUMDes",
        email: "direktur@bumdes.test",
        password: "password",
        role: "Direktur BUMDes",
        aktif: true,
      },
      {
        id: uid(),
        nama: "Operator",
        email: "operator@bumdes.test",
        password: "password",
        role: "Operator BUMDes",
        aktif: true,
      },
      {
        id: uid(),
        nama: "Kepala Desa",
        email: "desa@bumdes.test",
        password: "password",
        role: "Pemerintah Desa",
        aktif: true,
      },
      {
        id: uid(),
        nama: "Pendamping",
        email: "pendamping@bumdes.test",
        password: "password",
        role: "Pendamping Desa",
        aktif: true,
      },
    ],
  };
}

export function loadDB(): DB {
  if (typeof window === "undefined") return seed();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      const s = seed();
      localStorage.setItem(KEY, JSON.stringify(s));
      return s;
    }
    return JSON.parse(raw);
  } catch {
    const s = seed();
    localStorage.setItem(KEY, JSON.stringify(s));
    return s;
  }
}

export function saveDB(db: DB) {
  localStorage.setItem(KEY, JSON.stringify(db));
  window.dispatchEvent(new Event("bumdes:db"));
}

export function resetDB() {
  localStorage.removeItem(KEY);
  loadDB();
  window.dispatchEvent(new Event("bumdes:db"));
}

import { useEffect, useState } from "react";

export function useDB() {
  const [db, setDb] = useState<DB>(() => loadDB());
  useEffect(() => {
    const refresh = () => setDb(loadDB());
    window.addEventListener("bumdes:db", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("bumdes:db", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  return db;
}

export function update<K extends keyof DB>(table: K, updater: (rows: DB[K]) => DB[K]) {
  const db = loadDB();
  db[table] = updater(db[table]);
  saveDB(db);
}

export function newRecord<T extends object>(data: T): T & BaseRecord {
  return {
    ...data,
    id: uid(),
    createdAt: now(),
    updatedAt: now(),
    syncStatus: navigator.onLine ? "pending" : "pending",
  };
}

export function pendingCount(db: DB) {
  let n = 0;
  (["units", "keuangan", "inventaris", "pelanggan", "layanan"] as const).forEach((k) => {
    n += (db[k] as BaseRecord[]).filter((r) => r.syncStatus !== "synced").length;
  });
  return n;
}

export function syncNow(): Promise<{ count: number }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const db = loadDB();
      let count = 0;
      (["units", "keuangan", "inventaris", "pelanggan", "layanan"] as const).forEach((k) => {
        (db[k] as BaseRecord[]).forEach((r) => {
          if (r.syncStatus !== "synced") {
            r.syncStatus = "synced";
            count++;
          }
        });
      });
      db.syncLogs.unshift({
        id: uid(),
        timestamp: now(),
        type: "Auto",
        count,
        status: "success",
        message: `Sinkronisasi ${count} record berhasil`,
      });
      db.syncLogs = db.syncLogs.slice(0, 30);
      saveDB(db);
      resolve({ count });
    }, 900);
  });
}

export const formatIDR = (n: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n || 0);

export const formatDate = (s: string) =>
  new Date(s).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });

export const formatDateTime = (s: string) =>
  new Date(s).toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
