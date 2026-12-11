# KAS EDC

Aplikasi pencatatan kas dan transaksi EDC (top up, transfer, tarik tunai, pembayaran, saldo, laporan).
Satu halaman statis, tanpa server dan tanpa proses build. Bisa dipasang di layar utama HP (PWA).

## Isi paket

Semua file berada di folder utama, tidak ada subfolder.

| File | Fungsi |
|---|---|
| `index.html` | Seluruh aplikasi |
| `manifest.webmanifest` | Nama, warna, dan ikon aplikasi (syarat agar bisa diinstal) |
| `sw.js` | Service worker: membuat aplikasi bisa dibuka tanpa internet |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | Ikon aplikasi |
| `apple-touch-icon.png`, `favicon-32.png` | Ikon iPhone dan tab browser |
| `vercel.json` | Pengaturan header untuk Vercel |

## 1. Unggah ke GitHub

1. Buka github.com, ketuk **New repository**. Nama: `kas-edc`. Pilih **Private**. Ketuk **Create repository**.
2. Ketuk **uploading an existing file** (atau **Add file > Upload files**).
3. Pilih semua file hasil ekstrak paket ini (bukan file zip-nya). Pastikan semuanya langsung di folder utama.
4. Ketuk **Commit changes**.

Kalau repositori sudah ada: ganti file lama dengan file baru lewat **Add file > Upload files**, nama yang sama akan tertimpa.

## 2. Terbitkan di Vercel

1. Buka vercel.com, masuk dengan akun GitHub, ketuk **Add New > Project**.
2. Pilih repositori `kas-edc`, ketuk **Import**.
3. **Framework Preset**: `Other`. Kosongkan Build Command, Output Directory, dan Install Command.
4. Ketuk **Deploy**. Tunggu sekitar satu menit.
5. Alamat yang diberikan, misalnya `https://kas-edc.vercel.app`, adalah alamat aplikasi.

Setelah itu, setiap kali Anda mengganti file di GitHub, Vercel menerbitkan versi baru otomatis.

## 3. Pasang di HP (Android, Chrome)

1. Buka alamat aplikasi di **Chrome**. Tunggu beberapa detik, lalu muat ulang satu kali.
2. Ketuk menu tiga titik, lalu **Instal aplikasi** (atau **Tambahkan ke layar utama** lalu **Instal**).
3. Buka lewat ikon di layar utama. Aplikasi tampil layar penuh tanpa bilah alamat.

Kalau masih muncul tulisan "Aplikasi ini tidak dapat diinstal":
- Pastikan alamat `.../manifest.webmanifest` bisa dibuka di Chrome (muncul teks, bukan halaman galat).
- Hapus pintasan lama di layar utama, tutup Chrome, buka lagi, muat ulang dua kali.
- Jangan pakai "Hapus data situs" untuk mengatasinya: itu menghapus seluruh data transaksi di HP tersebut.

## Penting: data

- Data transaksi tersimpan **di browser tiap HP**, bukan di GitHub atau Vercel. Kode di GitHub tidak berisi data usaha.
- Data terikat pada **alamat situs**. Jika alamat berubah (domain baru), aplikasi tampil kosong. Buat cadangan dulu di **Pengaturan > Unduh cadangan (Excel)** dan pulihkan dari menu yang sama di alamat baru.
- Buat cadangan berkala. Menghapus data browser atau mengganti HP menghapus data.

## Catatan Vercel

Paket gratis Vercel (Hobby) ditujukan untuk penggunaan pribadi non-komersial. Untuk usaha, periksa ketentuan Vercel. Alternatif hosting statis gratis: Cloudflare Pages atau Netlify, dengan file yang sama.

## Memperbarui aplikasi

- Ganti `index.html` di GitHub, lalu commit. Aplikasi terpasang memuat versi baru saat dibuka (kadang perlu dibuka dua kali).
- Jika Anda mengganti ikon atau `manifest.webmanifest`, naikkan nomor `VERSI` di `sw.js` (misalnya `kasedc-v2`).
