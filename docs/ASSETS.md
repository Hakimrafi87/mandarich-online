# Manifest Aset, Ekspor & Teks Alt — Mandarich Online

Diterjemahkan dari **03 Panduan Desain Grafis dan Aset**.

> **Catatan Path Proyek Lokal:** Di panduan resmi foldernya bernama `05 Aset/`, sedangkan di folder VS Code lokal proyek ini menggunakan **`asset/`**. Pastikan developer dan desainer konsisten memakai path yang sesuai.

## 1. Logo & Favicon
Folder: `01 Logo/` dan `02 Favicon/`

| Nama Berkas | Dipakai di | Ukuran (px) | Format & Batas | Status |
|---|---|---|---|---|
| `logo-mandarich-online-navy.svg` | Header, footer (latar putih) | Vektor 4:1 | SVG, maks. 30 KB | Sementara |
| `logo-mandarich-online-latar-navy.svg` | Latar navy | Vektor 4:1 | SVG, maks. 30 KB | Sementara |
| `favicon.svg` | Tab browser | Vektor 1:1 | SVG, maks. 10 KB | Sementara |
| `favicon.ico` | Tab browser lama | 48, 32, 16 | ICO | Sementara |
| `apple-touch-icon.png` | Layar utama iPhone | 180 × 180 | PNG | Sementara |
| `android-chrome-192x192.png` | Layar utama Android | 192 × 192 | PNG | Sementara |
| `android-chrome-512x512.png` | Layar utama Android | 512 × 512 | PNG | Sementara |

## 2. Foto Laoshi
Folder: `03 Laoshi/` — pencahayaan, jarak, dan latar **seragam** (navy `#13294B` dengan bidang biru `#2F6DB5`), wajah di sepertiga atas, ruang kosong 8–10% di atas kepala, aman dipotong `1:1` dan `3:4`.

| Nama Berkas | Ukuran (px) | Format & Batas | Status |
|---|---|---|---|
| `laoshi-agung.webp` | 1200 × 1500 (4:5) | WebP, maks. 150 KB | Sementara (dari IG) |
| `laoshi-ida.webp` | 1200 × 1500 (4:5) | WebP, maks. 150 KB | Sementara (dari IG) |
| `laoshi-wafi.webp` | 1200 × 1500 (4:5) | WebP, maks. 150 KB | Sementara (dari IG) |

## 3. Foto Siswa, Suasana & Video
Folder: `04 Siswa/`, `05 Suasana/`, `06 Video/`

| Nama Berkas | Dipakai di | Ukuran (px) | Format & Batas | Status |
|---|---|---|---|---|
| `hero-siswa-laptop.webp` | Beranda, hero | 1040 × 1400 | WebP transparan, 150 KB | Sementara |
| `program-basic.webp` | Kartu & halaman Basic | 1200 × 900 (4:3) | WebP, 120 KB | Sementara |
| `program-hsk-1.webp` | Kartu & halaman HSK 1 | 1200 × 900 (4:3) | WebP, 120 KB | Sementara |
| `program-hsk-2.webp` | Kartu & halaman HSK 2 | 1200 × 900 (4:3) | WebP, 120 KB | Sementara |
| `placement-test-siswa.webp` | Beranda, placement test | 800 × 1000 | WebP transparan, 100 KB | Sementara |
| `gedung-pare.webp` | Beranda, Tentang Kami | 1600 × 900 (16:9) | WebP, 200 KB | Sementara |
| `kelas-voov.webp` | Cara Belajar | 1600 × 1000 (16:10) | WebP, 180 KB | Belum ada |
| `modul-dan-buku-latihan.webp` | Cara Belajar, halaman kelas | 1200 × 900 (4:3) | WebP, 150 KB | Belum ada |
| `video-laoshi-[agung/ida/wafi].mp4` | Profil laoshi (30–45 dtk) | 1920 × 1080 | MP4 H.264, 10 MB | Belum ada |
| `poster-laoshi-[nama].webp` | Poster sebelum diputar | 1280 × 720 | WebP, 80 KB | Belum ada |
| `teks-laoshi-[nama].vtt` | Subtitle video | — | VTT | Belum ada |

## 4. Open Graph (Gambar Berbagi)
Folder: `07 Gambar Berbagi/` — latar navy, logo kiri atas, judul maks. 6 kata, satu foto, margin aman `80px`, **tanpa harga**.

| Nama Berkas | Halaman | Ukuran (px) | Format & Batas | Status |
|---|---|---|---|---|
| `og-beranda.jpg` | Beranda & halaman lain | 1200 × 630 | JPG sRGB, 250 KB | Belum ada |
| `og-basic.jpg` | Basic Mandarin | 1200 × 630 | JPG sRGB, 250 KB | Belum ada |
| `og-hsk-1.jpg` | HSK 1 | 1200 × 630 | JPG sRGB, 250 KB | Belum ada |
| `og-hsk-2.jpg` | HSK 2 | 1200 × 630 | JPG sRGB, 250 KB | Belum ada |
| `og-laoshi.jpg` | Laoshi | 1200 × 630 | JPG sRGB, 250 KB | Belum ada |

## 5. Ikon SVG
Folder: `08 Ikon/` — SVG `24 × 24 px`, garis `2px`, ujung membulat, warna `currentColor`.
* Daftar (Status: **Belum ada**): `centang`, `panah-kiri`, `panah-kanan`, `tambah`, `kurang`, `putar`, `whatsapp`, `instagram`, `tiktok`, `nada-3`.
* Logo WhatsApp, Instagram, dan TikTok wajib diambil dari halaman merek resmi (jangan digambar ulang).

## 6. Aturan Penamaan, Metadata & Teks Alt
* Huruf kecil, tanda hubung, tanpa spasi/tanggal/`final`/`rev`. Versi lama dipindah ke `_lama`.
* **Metadata File Info:** mode `sRGB`, hak cipta `© 2026 Mandarich Chinese School`, **lokasi GPS dihapus**, deskripsi sama dengan teks `alt`.
* **Teks Alt Web:**
  * `hero-siswa-laptop`: `Siswa Mandarich membawa laptop`
  * `laoshi-agung` / `ida` / `wafi`: `Laoshi Agung` / `Laoshi Ida` / `Laoshi Wafi`
  * `program-basic`, `program-hsk-1`, `program-hsk-2`: `alt=""` (kosong di kartu karena nama kelas sudah tertulis di bawahnya)
  * `placement-test-siswa`: `alt=""` (gambar hiasan)
  * `gedung-pare`: `Siswa di depan gedung Mandarich Chinese School, Pare`
  * `kelas-voov`: `Laoshi mengajar enam siswa lewat VooV`
  * `modul-dan-buku-latihan`: `Modul utama dan buku latihan Mandarich Online`
  * Logo: `Mandarich Online`

## 7. Tugas Teknis Gambar untuk Developer
* **Jangan** mengedit isi/warna gambar sendiri.
* Buat turunan lebar **`400px`, `800px`, dan `1200px`**, pasang dengan `srcset` dan `sizes`.
* Cantumkan `width` dan `height` pada setiap `<img>`.
* Hero Beranda: `fetchpriority="high"`. Gambar lain: `loading="lazy"`. Video: muat setelah tombol putar ditekan.