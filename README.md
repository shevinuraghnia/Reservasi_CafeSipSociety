# Sistem Reservasi Meja — Cafe Sip Society

Aplikasi web reservasi meja untuk **Cafe Sip Society** dengan pembaruan status secara real-time antara perangkat pelanggan dan dashboard admin/kasir menggunakan Supabase.

## Fitur Utama

### Sisi Pelanggan
1. **Cek Ketersediaan Meja Real-Time**: Filter berdasarkan tanggal, jam mulai (`10:00`–`21:00`), durasi (`1–3 jam`), dan jumlah tamu (`1–8 orang`) pada dua zona (**Indoor AC** dan **Outdoor Terrace**).
2. **Pengajuan Reservasi & E-Booking Ticket**: Mengajukan meja tanpa DP di awal, otomatis mendapatkan kode booking unik (`RSV-YYYYMMDD-XXXX`) dan tiket QR check-in.
3. **Cek Status & Unggah Bukti DP**: Melacak 4 tahap progres reservasi, melihat instruksi transfer DP Rp 50.000 (BCA / QRIS), serta mengunggah foto bukti transfer (otomatis dikompres sebelum disimpan).
4. **Live Monitor Durasi Sesi**: Timer digital berjalan (`HH:MM:SS`) dan sisa waktu/overtime saat tamu sudah berstatus *Checked-in*.

### Sisi Admin / Kasir (Staff Portal)
- Ringkasan KPI harian (*Pengajuan Baru*, *Menunggu DP*, *Tamu Check-in*, *Overtime*).
- **Live Floor Monitor** untuk memantau seluruh meja secara langsung beserta indikator peringatan *overtime*.
- **Manajemen Reservasi & Scan QR Check-in**: menyetujui pengajuan meja, memverifikasi foto bukti transfer DP, memindai QR tiket tamu (via kamera, upload gambar QR, atau input kode), perpanjang durasi (+1 jam), dan menyelesaikan sesi.
- **Master Meja**: menambah, mengaktifkan/menonaktifkan, dan menghapus meja.

## Akses Staff Portal

Untuk masuk ke dashboard Admin/Kasir:
1. Buka halaman utama aplikasi, lalu gulir ke bagian footer (paling bawah).
2. Klik tautan **`Staff Portal`** di pojok kanan bawah.
3. Masuk menggunakan akun petugas berikut:
   - **Username:** `admin`
   - **Kata Sandi:** `admin123`

## Struktur Folder

```text
cafe-sip-society/
├── assets/
│   └── logo.jpg           # Logo resmi Cafe Sip Society
├── index.html             # Halaman utama aplikasi
├── style.css              # Styling tambahan & animasi UI
├── script.js              # Logika aplikasi & integrasi Supabase
├── server.js              # Web server statis ringan untuk Railway
├── package.json           # Konfigurasi start script untuk Railway
├── setup_supabase.sql     # Script SQL pembuatan tabel, RLS, dan data awal meja
└── README.md              # Dokumentasi proyek
```

## Teknologi yang Digunakan

- **Frontend:** HTML5, Tailwind CSS (CDN), JavaScript (Vanilla), Lucide Icons
- **Database & Realtime Sync:** Supabase (PostgreSQL + Row Level Security + Realtime Subscription)
- **Penyimpanan Cadangan Offline:** Browser `localStorage` (aktif otomatis bila perangkat sedang tidak terhubung ke internet/cloud)
