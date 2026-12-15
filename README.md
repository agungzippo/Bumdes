# SI BUMDes

Sistem Informasi Badan Usaha Milik Desa (BUMDes): aplikasi web untuk mengelola unit usaha, keuangan, inventaris, pelanggan, dan pelayanan BUMDes, lengkap dengan laporan dan monitoring.

Aplikasi ini dirancang *offline-first*: data disimpan di perangkat (localStorage) dengan status sinkronisasi per data (`synced`, `pending`, `failed`), sehingga tetap bisa dipakai di desa dengan koneksi internet terbatas.

## Fitur

- **Dashboard**: ringkasan kinerja BUMDes
- **Unit Usaha**: kelola unit usaha milik desa
- **Keuangan**: pencatatan pemasukan dan pengeluaran
- **Inventaris**: data aset dan barang
- **Pelanggan & Pelayanan**: data pelanggan dan layanan
- **Laporan**: laporan keuangan, pendapatan, unit usaha, inventaris, dan pelayanan
- **Monitoring**: pemantauan untuk pemerintah desa dan pendamping
- **Sinkronisasi**: status sinkronisasi data offline
- **Pengguna & Pengaturan**: manajemen akun dengan beberapa peran

### Peran pengguna

Superadmin, Administrator, Direktur BUMDes, Operator BUMDes, Pemerintah Desa, dan Pendamping Desa.

## Teknologi

- [TanStack Start](https://tanstack.com/start) + React 19
- TypeScript
- Vite
- Tailwind CSS 4 + shadcn/ui

## Menjalankan secara lokal

Butuh [Bun](https://bun.sh) (atau Node.js 20+).

```bash
git clone https://github.com/agungzippo/bumdes.git
cd bumdes
bun install
bun run dev
```

Perintah lain:

```bash
bun run build     # build produksi
bun run preview   # pratinjau hasil build
bun run lint      # cek kode
bun run format    # rapikan kode
```

## Akun demo

Aplikasi berisi data contoh dengan akun demo berikut (hanya untuk mencoba, **bukan** untuk produksi):

| Peran | Email | Password |
| --- | --- | --- |
| Superadmin | superadmin@bumdes.test | superadmin |
| Administrator | admin@bumdes.test | password |
| Direktur BUMDes | direktur@bumdes.test | password |
| Operator BUMDes | operator@bumdes.test | password |
| Pemerintah Desa | desa@bumdes.test | password |
| Pendamping Desa | pendamping@bumdes.test | password |

> Autentikasi saat ini masih berbasis data lokal di browser. Untuk penggunaan nyata, sambungkan ke backend dengan autentikasi dan penyimpanan server yang aman.

## Kontribusi

Kontribusi sangat diterima! Silakan buka *issue* untuk melaporkan bug atau mengusulkan fitur, lalu kirim *pull request*.

1. Fork repo ini
2. Buat branch baru: `git checkout -b fitur-baru`
3. Commit perubahan: `git commit -m "Tambah fitur baru"`
4. Push dan buka pull request

## Lisensi

Dirilis di bawah [Lisensi MIT](LICENSE).
