# Inventaris Halaman & Progres Proyek — Mandarich Online

**Domain:** `https://mandarichonline.com`  
**Terakhir diperbarui:** 28 Desember 2026  
**Acuan:** `PRD.md`, `AGENTS.md`, `docs/DESIGN_SYSTEM.md`, `docs/ASSETS.md`, `docs/SITEMAP_FLOW.md`, `docs/CONTENT_COPY.md`, `docs/SEO_ANALYTICS_QA.md`, dan `inventaris-alur-website-mandarich-online.xlsx`.

---

## Ringkasan Progres Saat Ini

- **Beranda (`index.html`):** **Lulus QA teknis & visual** (kecuali aset `og-beranda.jpg` masih tertunda).
  - HTML statis tanpa renderer custom (`<template>`, `<sc-for>`, `<sc-if>`), seluruh 12 section sudah terpasang.
  - Uji otomatis Console: **360 px**, **430 px**, dan **1280 px** aman (`scrollWidth === innerWidth`, 11 gambar termuat 0 rusak).
  - Gambar kartu program (`program-basic.webp`, `program-hsk-1.webp`, `program-hsk-2.webp`) tersembunyi di mobile (`display: none`) dan tampil di desktop (`display: block`).
  - Console browser bersih dari error aplikasi.
  - Perbandingan visual mobile (360 / 430 px) untuk Placement test, Isi satu pertemuan, tabel zona waktu, ikon `+ / −` FAQ, Footer, dan aturan tombol kuning lulus.
- **11 halaman lainnya:** Belum dibuat / menunggu giliran pengerjaan.

---

## 1. Inventaris 12 Halaman

| Halaman | URL | File | Status | H1 | Canonical | Header / Footer | JSON-LD | QA |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Beranda** | `/` | `index.html` | Selesai (kecuali `og-beranda.jpg`) | Mulai Mandarin dengan benar bersama laoshi *(label: Kursus Mandarin online semi private)* | `https://mandarichonline.com/` | Komponen `#site-header` & `#site-footer` | `EducationalOrganization`, `WebSite` | **Lulus QA** *(aset `og-beranda.jpg` tertunda)* |
| **Program** | `/program` | `program/index.html` | Belum dibuat | Tiga kelas, satu jalur belajar *(label: Program kelas Mandarin online)* | `https://mandarichonline.com/program` | Belum dipasang | `BreadcrumbList`, `ItemList` *(opsional)* | Belum diuji |
| **Program Basic Mandarin** | `/program/basic-mandarin` | `program/basic-mandarin/index.html` | Belum dibuat | Kelas Basic Mandarin online | `https://mandarichonline.com/program/basic-mandarin` | Belum dipasang | `Course`, `BreadcrumbList` | Belum diuji |
| **Program HSK 1** | `/program/hsk-1` | `program/hsk-1/index.html` | Belum dibuat | Kelas HSK 1 online | `https://mandarichonline.com/program/hsk-1` | Belum dipasang | `Course`, `BreadcrumbList` | Belum diuji |
| **Program HSK 2** | `/program/hsk-2` | `program/hsk-2/index.html` | Belum dibuat | Kelas HSK 2 online | `https://mandarichonline.com/program/hsk-2` | Belum dipasang | `Course`, `BreadcrumbList` | Belum diuji |
| **Laoshi** | `/laoshi` | `laoshi/index.html` | Belum dibuat | Perlu diisi *(mis. Kenali laoshi Mandarich Online)* | `https://mandarichonline.com/laoshi` | Belum dipasang | `BreadcrumbList` | Belum diuji |
| **Cara Belajar** | `/cara-belajar` | `cara-belajar/index.html` | Belum dibuat | Cara belajar di kelas Mandarin online Mandarich | `https://mandarichonline.com/cara-belajar` | Belum dipasang | `BreadcrumbList` *(tanpa HowTo)* | Belum diuji |
| **Tanya Jawab** | `/tanya-jawab` | `tanya-jawab/index.html` | Belum dibuat | Perlu diisi *(mis. Tanya jawab)* | `https://mandarichonline.com/tanya-jawab` | Belum dipasang | `BreadcrumbList` *(tanpa FAQPage)* | Belum diuji |
| **Tentang Kami** | `/tentang` | `tentang/index.html` | Belum dibuat | Bagian dari Mandarich Chinese School *(label: Tentang Mandarich Online)* | `https://mandarichonline.com/tentang` | Belum dipasang | `BreadcrumbList` *(tanpa LocalBusiness)* | Belum diuji |
| **Syarat dan Ketentuan** | `/syarat-ketentuan` | `syarat-ketentuan/index.html` | Belum dibuat | Perlu diisi *(mis. Syarat dan ketentuan)* | `https://mandarichonline.com/syarat-ketentuan` | Belum dipasang | `BreadcrumbList` | Belum diuji |
| **Kebijakan Privasi** | `/kebijakan-privasi` | `kebijakan-privasi/index.html` | Belum dibuat | Perlu diisi *(mis. Kebijakan privasi)* | `https://mandarichonline.com/kebijakan-privasi` | Belum dipasang | `BreadcrumbList` | Belum diuji |
| **404** | Alamat yang salah | `404.html` | Belum dibuat | Perlu diisi *(mis. Halaman tidak ditemukan)* | Tidak perlu (`noindex`) | Belum dipasang | Tidak perlu | Belum diuji |

### Detail SEO & Alur per Halaman

| Halaman | Title (SEO) | Meta Description | Dibuka dari | Tombol Utama Menuju |
| :--- | :--- | :--- | :--- | :--- |
| **Beranda** | Kursus Mandarin Online Semi Private \| Mandarich Online | Kelas Mandarin live lewat VooV, maksimal 6 orang per kelas. Basic, HSK 1, dan HSK 2 sesuai HSK 3.0, bersama laoshi yang mengajar 2 sampai 5 tahun. | Menu/logo, Google, Iklan, Mandarich.id | WhatsApp admin & Program |
| **Program** | Program Mandarin Online: Basic, HSK 1, HSK 2 \| Mandarich Online | Bandingkan tiga kelas Mandarin online: syarat masuk, jadwal, target kemampuan, dan biaya setiap level. | Menu Program | Halaman kelas & WhatsApp |
| **Basic Mandarin** | Kelas Basic Mandarin Online untuk Pemula \| Mandarich Online | Mulai dari pinyin, empat nada, dan percakapan dasar. 16 pertemuan live, maksimal 6 orang, tanpa syarat masuk. | Tombol Pilih kelas ini, Program, footer, iklan | WhatsApp (Basic Mandarin) |
| **HSK 1** | Kelas HSK 1 Online Sesuai HSK 3.0 \| Mandarich Online | 16 pertemuan live menuju 300 kosakata HSK 1, dengan koreksi pelafalan dan ujian akhir berformat HSK 1. | Tombol Pilih kelas ini, Program, footer, iklan | WhatsApp (HSK 1) |
| **HSK 2** | Kelas HSK 2 Online dan Placement Test \| Mandarich Online | 20 pertemuan live untuk yang sudah menguasai HSK 1. Placement test langsung bersama laoshi. | Tombol Pilih kelas ini, Program, footer, iklan | WhatsApp (HSK 2 / placement test) |
| **Laoshi** | Laoshi Mandarich Online: Profil dan Pengalaman | Kenali Laoshi Agung, Laoshi Ida, dan Laoshi Wafi: universitas, pengalaman mengajar, dan kelas yang diajar. | Menu Laoshi | WhatsApp (pesan umum) |
| **Cara Belajar** | Cara Belajar di Kelas Mandarin Online \| Mandarich Online | Isi satu pertemuan 60 menit, jam kelas WIB, WITA, dan WIT, serta yang perlu disiapkan sebelum kelas. | Footer, tautan dari Isi satu pertemuan | WhatsApp (pesan umum) |
| **Tanya Jawab** | Tanya Jawab Kelas Mandarin Online \| Mandarich Online | Jawaban tentang jadwal, syarat masuk, placement test, biaya, dan e-sertifikat. | Menu Tanya jawab, footer | WhatsApp (pesan umum) |
| **Tentang Kami** | Tentang Mandarich Online | Kelas jarak jauh dari Mandarich Chinese School, lembaga kursus Mandarin di Pare, Kediri. | Footer | Mandarich.id (tab baru) |
| **Syarat & Ketentuan** | Syarat dan Ketentuan \| Mandarich Online | Aturan pendaftaran, pembayaran, pindah jadwal, ketidakhadiran, dan pengembalian biaya di kelas Mandarich Online. | Footer | Tidak ada |
| **Kebijakan Privasi** | Kebijakan Privasi \| Mandarich Online | Data apa yang dicatat situs Mandarich Online, untuk apa data itu dipakai, dan cara menghubungi admin. | Footer | Tidak ada |
| **404** | Halaman Tidak Ditemukan \| Mandarich Online | Alamat yang kamu buka tidak ditemukan. Kembali ke Beranda atau hubungi admin Mandarich Online. | URL tidak valid | Tombol Ke Beranda & Tanya admin |

---

## 2. Redirect, Sambungan Mandarich.id & Tracking

| Kategori | Item / Sumber | Tujuan / Kode | Keterangan | Prioritas | Status |
| :--- | :--- | :--- | :--- | :---: | :--- |
| Redirect | `http://` dan `www.` | `https://mandarichonline.com` | 301 permanen (1 hop, tanpa loop) | P1 | Belum diatur |
| Redirect | `/beranda`, `/home` | `/` | 301 permanen | P1 | Belum diatur |
| Redirect | `/basic` | `/program/basic-mandarin` | 301 permanen | P1 | Belum diatur |
| Redirect | `/hsk1`, `/hsk-1` | `/program/hsk-1` | 301 permanen | P1 | Belum diatur |
| Redirect | `/hsk2`, `/hsk-2` | `/program/hsk-2` | 301 permanen | P1 | Belum diatur |
| Redirect | `/wa` (bio & brosur) | `https://wa.me/6281234569417` | 302 sementara (`Disallow: /wa` di `robots.txt`) | P1 | Belum diatur |
| Redirect | Alamat yang tidak ada | `404.html` | Status HTTP 404 asli (bukan 200) | P1 | Belum diatur |
| Mandarich.id | Footer: Powered by Mandarich.id | `https://mandarich.id` | Tab baru, `rel="noopener"` | P1 | Selesai di Beranda |
| Mandarich.id | Footer: Kelas tatap muka | `https://mandarich.id/program/` | Cek jika halaman `/program/` masih kosong | P1 | Perlu cek |
| Mandarich.id | Footer: Kosakata HSK 1 & HSK 2 | `/kosakata-hsk-1/` & `/kosakata-hsk-2/` | Perbarui info 150 → 300 kosakata di mandarich.id | P2 | Menunggu tim |
| Mandarich.id | Footer: Artikel | `https://mandarich.id/blog/` | Tab baru, `rel="noopener"` | P2 | Selesai di Beranda |
| Mandarich.id | Beranda: Kenali kelas di Pare | `https://mandarich.id/tentang-kami/` | Tab baru, `rel="noopener"` | P1 | Selesai di Beranda |
| Mandarich.id | Menu baru "Kelas Online" | `https://mandarichonline.com` | Dikerjakan di sisi `mandarich.id` | P2 | Menunggu tim |
| Tracking | `pilih_kelas` | Klik tab / tombol Pilih kelas ini | Parameter: nama kelas | P1 | Dasar siap di `js/app.js` |
| Tracking | `klik_whatsapp` | Setiap tombol WhatsApp | Parameter: asal halaman, jenis pesan, nama kelas | P1 | Dasar siap di `js/app.js` |
| Tracking | `buka_profil_laoshi` | Saat profil laoshi dibuka | Parameter: nama laoshi | P1 | Dasar siap di `js/app.js` |
| Tracking | `klik_mandarich_id` | Saat klik tautan ke Mandarich.id | Parameter: asal halaman | P1 | Dasar siap di `js/app.js` |
| Crawler | `Googlebot`, `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot` | Izinkan di `robots.txt` & CDN | Pastikan tidak menerima status 403 | P1 | Perlu cek saat tayang |

---

## 3. Inventaris Aset

| Subfolder | Nama Berkas | Dipakai di | Ukuran (px) | Format & Batas | Teks Alt | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `01 Logo` | `logo-mandarich-online-navy.svg` | Header, footer (latar putih) | vektor, 4:1 | SVG, 30 KB | `Mandarich Online` | Sementara |
| `01 Logo` | `logo-mandarich-online-latar-navy.svg` | Latar navy | vektor, 4:1 | SVG, 30 KB | `Mandarich Online` | Sementara |
| `02 Favicon` | `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png` | Tab browser & layar utama HP | 1:1 (16–512) | SVG / ICO / PNG | — | Sementara |
| `03 Laoshi` | `laoshi-agung.webp`, `laoshi-ida.webp`, `laoshi-wafi.webp` | Beranda, Laoshi | 1200 × 1500 (4:5) | WebP, 150 KB | `Laoshi [Nama]` | Sementara |
| `04 Siswa` | `hero-siswa-laptop.webp` | Beranda, hero | 1040 × 1400 | WebP transparan, 150 KB | `Siswa Mandarich membawa laptop` | Sementara |
| `04 Siswa` | `program-basic.webp`, `program-hsk-1.webp`, `program-hsk-2.webp` | Kartu & halaman program | 1200 × 900 (4:3) | WebP, 120 KB | *(kosong di kartu)* | Sementara |
| `04 Siswa` | `placement-test-siswa.webp` | Beranda, placement test | 800 × 1000 | WebP transparan, 100 KB | *(kosong, hiasan)* | Sementara |
| `05 Suasana` | `gedung-pare.webp` | Beranda, Tentang Kami | 1600 × 900 (16:9) | WebP, 200 KB | `Siswa di depan gedung Mandarich Chinese School, Pare` | Sementara |
| `05 Suasana` | `kelas-voov.webp` | Cara Belajar | 1600 × 1000 (16:10) | WebP, 180 KB | `Laoshi mengajar enam siswa lewat VooV` | Belum ada |
| `05 Suasana` | `modul-dan-buku-latihan.webp` | Cara Belajar, halaman kelas | 1200 × 900 (4:3) | WebP, 150 KB | `Modul utama dan buku latihan Mandarich Online` | Belum ada |
| `06 Video` | `video-laoshi-[nama].mp4`, `poster-laoshi-[nama].webp`, `teks-laoshi-[nama].vtt` | Profil laoshi | 1920 × 1080 / 1280 × 720 | MP4 ≤ 10 MB / WebP ≤ 80 KB / VTT | Subtitle VTT wajib | Belum ada |
| `07 Gambar Berbagi` | `og-beranda.jpg`, `og-basic.jpg`, `og-hsk-1.jpg`, `og-hsk-2.jpg`, `og-laoshi.jpg` | Open Graph tiap halaman | 1200 × 630 | JPG, 250 KB *(tanpa harga)* | — | Belum ada |
| `08 Ikon` | `centang`, `panah-kiri`, `panah-kanan`, `tambah`, `kurang`, `putar`, `whatsapp`, `instagram`, `tiktok`, `nada-3` | Seluruh halaman | 24 × 24 | SVG, stroke 2 px | — | Belum ada |

---

## 4. Data & Checklist Pra-Tayang

| Prioritas | Kategori | Item | Keterangan / Tindakan | Status |
| :---: | :--- | :--- | :--- | :--- |
| P1 | Brand | Persetujuan logo mendatar navy | Brand Identity 3.0 menetapkan merah di latar putih; tunggu keputusan pemilik brand | Menunggu keputusan |
| P1 | Konten | Tanggal kelas berikutnya dimulai | Untuk Program, Basic/HSK 1/HSK 2, dan FAQ | Perlu diisi |
| P1 | Konten | Bukti belajar untuk HSK 1 | Jelaskan bukti apa saja yang diterima | Menunggu keputusan |
| P1 | Konten | Aturan bayar, pindah jadwal & ketidakhadiran | Untuk Syarat & Ketentuan, FAQ, dan alur setelah hubungi admin | Menunggu keputusan |
| P1 | Konten | Jurusan Laoshi Agung, level HSK & kelas yang diajar | Untuk kartu dan halaman `/laoshi` | Perlu diisi |
| P1 | Konten | Alamat lengkap lembaga di Pare & cek nomor SK | Samakan dengan `mandarich.id` untuk Tentang Kami & JSON-LD | Perlu diisi |
| P1 | Aset | Gambar Open Graph `og-beranda.jpg` | Saat ini `og:image` Beranda sementara memakai foto hero lokal | Belum ada |
| P1 | Teknis | Uji tampilan HP 360–430 px & laptop 1280 px (Beranda) | `scrollWidth === innerWidth`, 11 gambar aman, gambar kartu program `display: none` di HP | **Lulus QA** |
| P1 | Teknis | Uji tanpa JavaScript (`Ctrl+U`) | Pastikan seluruh teks utama, 3 panel target belajar, dan syarat masuk HSK 2 terbaca | Belum diuji |
| P1 | Teknis | Keamanan hosting terpisah | Akun hosting terpisah dari `mandarich.id` + pantau Search Console mingguan | Belum dilakukan |
| P2 | Peluncuran | Search Console & Bing Webmaster Tools | Daftarkan situs dan kirim `sitemap.xml` setelah tayang | Belum dilakukan |
| P2 | Peluncuran | Bulan pembaruan biaya | Tampilkan "Biaya diperbarui [bulan tahun]" di halaman program/biaya | Perlu diisi |
| P2 | Peluncuran | Parameter UTM di bio Instagram & TikTok | Agar sumber chat WhatsApp terlacak per kanal | Belum dilakukan |