import { i as __toESM } from "../_runtime.mjs";
import { r as require_react } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-BreveHX-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var KEY$1 = "bumdes_db_v1";
var uid = () => typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36);
var now = () => (/* @__PURE__ */ new Date()).toISOString();
function seed() {
	const make = (o) => ({
		...o,
		id: uid(),
		createdAt: now(),
		updatedAt: now(),
		syncStatus: "synced"
	});
	return {
		units: [
			make({
				nama: "BUMDes Mart",
				jenis: "Retail",
				pengelola: "Andi Saputra",
				modal: 5e7,
				status: "Aktif"
			}),
			make({
				nama: "Wisata Pantai Benan",
				jenis: "Pariwisata",
				pengelola: "Rina Lestari",
				modal: 12e7,
				status: "Aktif"
			}),
			make({
				nama: "Air Bersih Desa",
				jenis: "Utilitas",
				pengelola: "Budi Hartono",
				modal: 8e7,
				status: "Aktif"
			}),
			make({
				nama: "Simpan Pinjam",
				jenis: "Keuangan Mikro",
				pengelola: "Sri Wahyuni",
				modal: 2e8,
				status: "Pengembangan"
			})
		],
		keuangan: [
			make({
				tanggal: now(),
				jenis: "Pemasukan",
				kategori: "Penjualan",
				jumlah: 45e5,
				keterangan: "Penjualan BUMDes Mart",
				approval: "Disetujui"
			}),
			make({
				tanggal: now(),
				jenis: "Pemasukan",
				kategori: "Tiket Wisata",
				jumlah: 72e5,
				keterangan: "Tiket akhir pekan",
				approval: "Disetujui"
			}),
			make({
				tanggal: now(),
				jenis: "Pengeluaran",
				kategori: "Operasional",
				jumlah: 18e5,
				keterangan: "Listrik & air",
				approval: "Disetujui"
			}),
			make({
				tanggal: now(),
				jenis: "Pemasukan",
				kategori: "Iuran Air",
				jumlah: 31e5,
				keterangan: "Iuran bulanan",
				approval: "Pending"
			})
		],
		inventaris: [
			make({
				nama: "Komputer Kasir",
				kategori: "Elektronik",
				jumlah: 3,
				kondisi: "Baik",
				lokasi: "BUMDes Mart"
			}),
			make({
				nama: "Perahu Wisata",
				kategori: "Kendaraan",
				jumlah: 4,
				kondisi: "Baik",
				lokasi: "Dermaga Benan"
			}),
			make({
				nama: "Pompa Air",
				kategori: "Mesin",
				jumlah: 2,
				kondisi: "Rusak Ringan",
				lokasi: "Sumur Bor 1"
			})
		],
		pelanggan: [
			make({
				nama: "Warung Bu Tini",
				alamat: "Dusun 1",
				hp: "0812-1111-0001",
				transaksi: 24
			}),
			make({
				nama: "Pak Hasan",
				alamat: "Dusun 2",
				hp: "0812-1111-0002",
				transaksi: 8
			}),
			make({
				nama: "Homestay Laut Biru",
				alamat: "Dusun 3",
				hp: "0812-1111-0003",
				transaksi: 15
			})
		],
		layanan: [make({
			pemohon: "Ibu Sari",
			jenis: "Pengajuan",
			deskripsi: "Sambungan air bersih baru",
			status: "Diproses"
		}), make({
			pemohon: "Pak Joko",
			jenis: "Pengaduan",
			deskripsi: "Aliran air tersumbat",
			status: "Diterima"
		})],
		syncLogs: [],
		users: [
			{
				id: uid(),
				nama: "Superadmin",
				email: "superadmin@benan.id",
				password: "superadmin",
				role: "Superadmin",
				aktif: true
			},
			{
				id: uid(),
				nama: "Administrator",
				email: "admin@benan.id",
				password: "password",
				role: "Administrator",
				aktif: true
			},
			{
				id: uid(),
				nama: "Direktur BUMDes",
				email: "direktur@benan.id",
				password: "password",
				role: "Direktur BUMDes",
				aktif: true
			},
			{
				id: uid(),
				nama: "Operator",
				email: "operator@benan.id",
				password: "password",
				role: "Operator BUMDes",
				aktif: true
			},
			{
				id: uid(),
				nama: "Kepala Desa",
				email: "desa@benan.id",
				password: "password",
				role: "Pemerintah Desa",
				aktif: true
			},
			{
				id: uid(),
				nama: "Pendamping",
				email: "pendamping@benan.id",
				password: "password",
				role: "Pendamping Desa",
				aktif: true
			}
		]
	};
}
function loadDB() {
	if (typeof window === "undefined") return seed();
	try {
		const raw = localStorage.getItem(KEY$1);
		if (!raw) {
			const s = seed();
			localStorage.setItem(KEY$1, JSON.stringify(s));
			return s;
		}
		return JSON.parse(raw);
	} catch {
		const s = seed();
		localStorage.setItem(KEY$1, JSON.stringify(s));
		return s;
	}
}
function saveDB(db) {
	localStorage.setItem(KEY$1, JSON.stringify(db));
	window.dispatchEvent(new Event("bumdes:db"));
}
function resetDB() {
	localStorage.removeItem(KEY$1);
	loadDB();
	window.dispatchEvent(new Event("bumdes:db"));
}
function useDB() {
	const [db, setDb] = (0, import_react.useState)(() => loadDB());
	(0, import_react.useEffect)(() => {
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
function update(table, updater) {
	const db = loadDB();
	db[table] = updater(db[table]);
	saveDB(db);
}
function newRecord(data) {
	return {
		...data,
		id: uid(),
		createdAt: now(),
		updatedAt: now(),
		syncStatus: navigator.onLine ? "pending" : "pending"
	};
}
function pendingCount(db) {
	let n = 0;
	[
		"units",
		"keuangan",
		"inventaris",
		"pelanggan",
		"layanan"
	].forEach((k) => {
		n += db[k].filter((r) => r.syncStatus !== "synced").length;
	});
	return n;
}
function syncNow() {
	return new Promise((resolve) => {
		setTimeout(() => {
			const db = loadDB();
			let count = 0;
			[
				"units",
				"keuangan",
				"inventaris",
				"pelanggan",
				"layanan"
			].forEach((k) => {
				db[k].forEach((r) => {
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
				message: `Sinkronisasi ${count} record berhasil`
			});
			db.syncLogs = db.syncLogs.slice(0, 30);
			saveDB(db);
			resolve({ count });
		}, 900);
	});
}
var formatIDR = (n) => new Intl.NumberFormat("id-ID", {
	style: "currency",
	currency: "IDR",
	maximumFractionDigits: 0
}).format(n || 0);
var formatDate = (s) => new Date(s).toLocaleDateString("id-ID", {
	day: "2-digit",
	month: "short",
	year: "numeric"
});
var formatDateTime = (s) => new Date(s).toLocaleString("id-ID", {
	day: "2-digit",
	month: "short",
	year: "numeric",
	hour: "2-digit",
	minute: "2-digit"
});
var KEY = "bumdes_session_v1";
function getSession() {
	if (typeof window === "undefined") return null;
	try {
		const raw = localStorage.getItem(KEY);
		return raw ? JSON.parse(raw) : null;
	} catch {
		return null;
	}
}
function signIn(email, password) {
	const user = loadDB().users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.aktif);
	if (!user) return null;
	if (user.password && user.password !== password) return null;
	localStorage.setItem(KEY, JSON.stringify(user));
	window.dispatchEvent(new Event("bumdes:auth"));
	return user;
}
function signOut() {
	localStorage.removeItem(KEY);
	window.dispatchEvent(new Event("bumdes:auth"));
}
function useSession() {
	const [user, setUser] = (0, import_react.useState)(() => getSession());
	(0, import_react.useEffect)(() => {
		const refresh = () => setUser(getSession());
		window.addEventListener("bumdes:auth", refresh);
		window.addEventListener("storage", refresh);
		return () => {
			window.removeEventListener("bumdes:auth", refresh);
			window.removeEventListener("storage", refresh);
		};
	}, []);
	return user;
}
function useOnline() {
	const [online, setOnline] = (0, import_react.useState)(typeof navigator !== "undefined" ? navigator.onLine : true);
	(0, import_react.useEffect)(() => {
		const on = () => setOnline(true);
		const off = () => setOnline(false);
		window.addEventListener("online", on);
		window.addEventListener("offline", off);
		return () => {
			window.removeEventListener("online", on);
			window.removeEventListener("offline", off);
		};
	}, []);
	return online;
}
//#endregion
export { useSession as _, loadDB as a, resetDB as c, signOut as d, syncNow as f, useOnline as g, useDB as h, getSession as i, saveDB as l, update as m, formatDateTime as n, newRecord as o, uid as p, formatIDR as r, pendingCount as s, formatDate as t, signIn as u };
