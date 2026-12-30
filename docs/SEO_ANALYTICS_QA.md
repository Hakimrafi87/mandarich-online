# SEO, Analitik, Keamanan & Checklist QA — Mandarich Online

Acuan teknis pra-tayang untuk `https://mandarichonline.com`, disusun sesuai **Panduan web developer**, **Panduan desain grafis dan daftar aset**, dan **Panduan brand identity web**.

---

## 1. SEO & Metadata Teknis

* **Struktur dokumen dasar:**
  * Wajib `<html lang="id">` pada seluruh halaman.
  * Tepat **satu `<h1>`** per halaman.
  * Cantumkan `<link rel="canonical" href="...">` menuju alamat utama setiap halaman.
  * Tambahkan `<meta name="theme-color" content="#13294B">`.
* **Halaman 404:** Wajib menggunakan `<meta name="robots" content="noindex">` agar tidak diindeks Google.
* **Berkas pengindeksan:**
  * Sediakan `robots.txt` dan `sitemap.xml` (hanya memuat 11 URL halaman publik, **tanpa** halaman 404 dan URL *redirect*).
* **Template `<head>` (contoh halaman kelas):**
  ```html
  <title>Kelas HSK 1 Online Sesuai HSK 3.0 | Mandarich Online</title>
  <meta name="description" content="…">
  <link rel="canonical" href="https://mandarichonline.com/program/hsk-1">
  <meta property="og:title" content="Kelas HSK 1 Online | Mandarich Online">
  <meta property="og:image" content="https://mandarichonline.com/og/hsk-1.jpg">
  <meta property="og:locale" content="id_ID">
  <meta name="theme-color" content="#13294B">
  ```
* **Open Graph (Gambar Berbagi WhatsApp & Instagram):**
  * Ukuran **`1200 × 630 px`**, format JPG `sRGB` mutu 85, batas maksimal **250 KB**.
  * Aturan desain: latar navy `#13294B`, logo di kiri atas, judul maksimal 6 kata, satu foto, margin aman `80 px` dari tepi, dan **tanpa harga** di dalam gambar (karena harga bisa berubah).
  * Daftar berkas (folder panduan `05 Aset/07 Gambar Berbagi/` — lokal `asset/07 Gambar Berbagi/`):
    * `og-beranda.jpg` — Beranda & halaman lain
    * `og-basic.jpg` — Basic Mandarin
    * `og-hsk-1.jpg` — HSK 1
    * `og-hsk-2.jpg` — HSK 2
    * `og-laoshi.jpg` — Laoshi
  * *Catatan penyelarasan path:* Contoh `<meta>` di panduan menulis `/og/hsk-1.jpg`, sedangkan folder aset menggunakan `07 Gambar Berbagi/og-hsk-1.jpg`. Pastikan developer menyelaraskan satu jalur produksi dan tidak meninggalkan tautan gambar rusak.
* **Data Terstruktur (JSON-LD):**
  * `EducationalOrganization` di **Beranda** (`/`)
  * `Course` di **tiap halaman kelas** (`/program/basic-mandarin`, `/program/hsk-1`, `/program/hsk-2`)
  * `BreadcrumbList` di **halaman dalam**

---

## 2. Analitik & Pelacakan Klik (Privacy-First)

Mencatat interaksi penting pengunjung **tanpa** merekam nama, nomor telepon, atau isi pesan pengguna.

| Nama Event | Pemicu (*Trigger*) | Keterangan / Parameter |
| :--- | :--- | :--- |
| `pilih_kelas` | Klik tombol "Pilih kelas ini" | `nama_kelas` |
| `klik_whatsapp` | Klik setiap tombol WhatsApp | `asal_halaman`, `jenis_pesan`, `nama_kelas` |
| `buka_profil_laoshi` | Profil/akordeon laoshi dibuka | `nama_laoshi` |
| `klik_mandarich_id` | Klik tautan menuju `mandarich.id` | `asal_halaman` |

* Pastikan nomor WhatsApp disimpan di satu pengaturan terpusat (`6281234569417`) agar pencatatan klik dan tautan tetap konsisten.

---

## 3. Target Performa, Gambar & Aksesibilitas

### Performa (*Core Web Vitals*)
* **LCP:** di bawah **2,5 detik**
* **CLS:** di bawah **0,1**
* **INP:** di bawah **0,2 detik**

### Gambar & Video
* Ambil berkas dari `05 Aset` (lokal: `asset/`). **Jangan** mengedit isi/warna gambar atau mengubah nama berkas.
* Buat turunan lebar **`400 px`, `800 px`, dan `1.200 px`**, pasang dengan `srcset` dan `sizes`.
* Cantumkan `width` dan `height` pada setiap `<img>` agar halaman tidak melompat (*layout shift*).
* **Foto utama Beranda (*hero*):** `fetchpriority="high"`.
* **Gambar lainnya:** `loading="lazy"`.
* **Video laoshi:** Baru dimuat setelah tombol putar ditekan (*click-to-load*).
* **Teks `alt`:** Wajib diisi sesuai panduan aset (gambar hiasan dan foto kartu program memakai `alt=""`).

### Aksesibilitas & Responsif
* **Breakpoint layar:**
  * `360–759 px` (HP): 1 kolom, kartu laoshi mendatar (foto kecil di kiri), foto kartu program disembunyikan, tombol **Tanya admin** selalu terlihat di header, **tanpa geser ke samping** (*no horizontal scroll*).
  * `760–1159 px` (Tablet): 2 kolom bila muat.
  * `1160 px` ke atas (Laptop/Desktop): lebar isi maks. `1.160 px`, rata tengah.
* **Area tekan minimal:** `44 × 44 px`.
* **Navigasi keyboard:** Seluruh fungsi dapat dipakai dengan keyboard saja (`:focus-visible` dengan garis tepi biru `3 px`, `outline-offset: 2 px`).
* **Gerakan:** Hormati `prefers-reduced-motion: reduce`.
* **Tautan keluar:** Semua tautan ke `wa.me`, `mandarich.id`, Instagram, dan TikTok wajib memakai `target="_blank" rel="noopener"`.

---

## 4. Keamanan & Pemeliharaan

* **Pemisahan situs:** Dipasang terpisah dari `mandarich.id`, dengan akun admin dan kata sandi yang berbeda (unik + 2FA).
* **HTTPS & cadangan:** HTTPS aktif di seluruh halaman, pembaruan otomatis, dan cadangan (*backup*) rutin.
* **Minimalisasi plugin:** Jika memakai WordPress, gunakan plugin sesedikit mungkin dari sumber resmi.
* **Pemantauan tautan asing:** Periksa secara berkala untuk mencegah sisipan tautan spam/judi (seperti yang perlu diwaspadai pada `mandarich.id`).

---

## 5. Checklist Uji Sebelum Tayang (*Acceptance Criteria*)

### Fungsi, Navigasi & Pengalihan
- [ ] Seluruh 12 halaman tampil sesuai **01 Preview dan Peta**, termasuk halaman `404` (`noindex`).
- [ ] Semua tautan `"Kembali"` menuju halaman induk yang benar.
- [ ] Semua *redirect* bekerja (`http://` dan `www.` → `https://mandarichonline.com` 301; `/beranda`, `/home` → `/` 301; `/basic` → `/program/basic-mandarin` 301; `/hsk1`, `/hsk-1` → `/program/hsk-1` 301; `/hsk2`, `/hsk-2` → `/program/hsk-2` 301; `/wa` → WhatsApp admin 302).
- [ ] Tab pilihan `Basic`, `HSK 1`, `HSK 2` mengganti panel tanpa memuat ulang halaman.
- [ ] Profil laoshi terbuka/menutup di tempat (hanya universitas dan lama mengajar tampil sebelum diklik).
- [ ] Akordeon Tanya Jawab di Beranda: satu jawaban terbuka, yang lain menutup.
- [ ] Menu `Target belajar` menggulir ke `/#target` dari Beranda maupun halaman lain.
- [ ] Tombol kembali browser kembali ke halaman sebelumnya di posisi gulir terakhir.

### WhatsApp & Analitik
- [ ] Nomor WhatsApp disimpan di satu pengaturan (`6281234569417`).
- [ ] Pesan WhatsApp terisi benar untuk 3 kelas, tombol `"Atur placement test"`, dan tombol umum `"Tanya admin"`.
- [ ] Pesan percobaan berhasil diterima oleh admin.
- [ ] Event analitik (`pilih_kelas`, `klik_whatsapp`, `buka_profil_laoshi`, `klik_mandarich_id`) tercatat tanpa data pribadi.

### Performa, Perangkat & Aksesibilitas
- [ ] Diuji di **HP** (lebar `360–430 px`, termasuk Android Chrome & iPhone Safari), **tablet**, dan **laptop** tanpa geser ke samping.
- [ ] `LCP < 2,5 detik`, `CLS < 0,1`, `INP < 0,2 detik`.
- [ ] Bisa dipakai dengan **keyboard saja**.
- [ ] Semua gambar memiliki `width`, `height`, `srcset`/`sizes`, dan `alt` (gambar hiasan `alt=""`).
- [ ] Pratinjau tautan di WhatsApp menampilkan gambar Open Graph dengan benar.

### Visual, Bahasa & Data
- [ ] Hanya **satu tombol kuning** per layar.
- [ ] Universitas dan lama mengajar paling tebal di kartu laoshi.
- [ ] Tidak ada teks putih di atas kuning, tidak ada teks kuning di atas putih, dan tidak ada warna merah.
- [ ] Biaya ditulis penuh (mis. `Rp649.000 untuk 16 pertemuan`) dan tidak ada istilah terlarang (promo, diskon, dijamin lulus HSK, sertifikat HSK, tes penempatan, emoji).
- [ ] Logo punya ruang kosong cukup (`≥ 120 px`, `128 px` HP / `160 px` laptop).
- [ ] Tidak ada teks **`"perlu diisi"`** tersisa di halaman mana pun.
- [ ] Tidak ada aset berstatus **Sementara** atau **Belum ada** yang lolos ke tayang produksi.