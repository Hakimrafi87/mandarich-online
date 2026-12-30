# Product Requirements Document (PRD) — Mandarich Online

**Domain:** `https://mandarichonline.com`  
**Versi:** 2.0 (Rekonstruksi Terpadu)  
**Tanggal:** 24 Desember 2026  
**Target Pengguna:** Web Developer, Desain Grafis, Tim Akademik & Admin Mandarich

---

## 1. Tujuan & Ruang Lingkup Produk

Website **Mandarich Online (`mandarichonline.com`)** dibangun dengan satu tujuan utama: **memberi kepastian kepada calon siswa bahwa biaya kelas sepadan**. Setiap halaman wajib menjawab tiga pertanyaan inti:
1. **Siapa yang mengajar** (profil, universitas, lama mengajar, video perkenalan laoshi).
2. **Apa yang didapat setelah selesai** (target kemampuan, isi paket, e-sertifikat kursus).
3. **Berapa biayanya** (transparan, ditulis penuh, tanpa istilah promo/diskon).

### Batasan Ruang Lingkup (*Scope*)
- **Total Halaman:** 12 halaman (termasuk halaman 404).
- **Tanpa Sistem Kompleks (*Out of Scope*):** Tidak ada *login*, tidak ada pembayaran di web, tidak ada formulir data pribadi, dan **tidak ada tes/cek level di web**. *Placement test* dilakukan laoshi secara *live* atau lewat telepon.
- **Konversi Tunggal:** Seluruh alur pengunjung berakhir di **WhatsApp admin (`0812-3456-9417` / `6281234569417`)** dengan pesan otomatis terisi (*pre-filled*).
- **Pendekatan *Mobile-First*:** Pengunjung utama berasal dari Instagram dan TikTok lewat HP, sehingga lebar layar `360–430 px` dikerjakan lebih dulu.
- **Teknologi:** Bebas (situs statis, WordPress, dll.), selama tim Mandarich dapat mengganti **harga, jadwal, dan foto tanpa mengubah kode**.
- **Pemisahan Infrastruktur:** Dipasang terpisah dari `mandarich.id` dengan akun admin, kata sandi unik, dan verifikasi dua langkah (2FA) berbeda.

---

## 2. Peta Rujukan Dokumen (*Single Source of Truth*)

Untuk menghindari tumpang tindih, detail teknis dan visual disimpan terpisah di dokumen berikut:

| Kebutuhan | Dokumen Rujukan |
| :--- | :--- |
| Aturan otomatis untuk AI coding agent (OpenCode) | `AGENTS.md` |
| Palet warna, logo, tipografi, tombol, jarak, gaya foto | `docs/DESIGN_SYSTEM.md` |
| Daftar aset, ukuran, batas file, metadata, izin & teks `alt` | `docs/ASSETS.md` |
| Daftar 12 halaman, *redirect* (301/302/404), alur & interaksi UI | `docs/SITEMAP_FLOW.md` |
| Gaya bahasa, template pesan WA, syarat masuk & data kosong | `docs/CONTENT_COPY.md` |
| SEO, performa, analitik klik, keamanan & *checklist* QA | `docs/SEO_ANALYTICS_QA.md` |
| Variabel CSS dasar | `mandarich-online.css` (23 Des 2026) |
| Folder aset lokal | `asset/` (di panduan resmi tertulis `05 Aset/`) |

---

## 3. Alur Kerja & *Gate* Tayang

Pembangunan web dapat berjalan paralel memakai aset **Sementara**, tetapi **tayang produksi (rilis) dikunci** hingga seluruh syarat *Gate Tayang* terpenuhi.

1. **Tahap Build (Paralel):** Developer membangun 12 halaman, navigasi, integrasi WA terpusat, dan *redirect* menggunakan `asset/` dan `mandarich-online.css`.
2. **Gate Tayang (Wajib Sebelum Rilis):**
   - Seluruh aset berstatus **Sementara** dan **Belum ada** sudah diganti menjadi **Siap** (sesuai `docs/ASSETS.md`).
   - Seluruh item `"perlu diisi"` dan keputusan pemilik brand selesai.
   - Seluruh *checklist* di `docs/SEO_ANALYTICS_QA.md` lulus uji.

---

## 4. Keputusan Terbuka & Penghambat Tayang (*Blockers*)

### A. Keputusan Brand & Data Tim
| Item | Penanggung Jawab | Dampak |
| :--- | :--- | :--- |
| **Persetujuan logo mendatar navy vs merah** (Brand Identity 3.0 memakai merah di latar putih; jika tidak disetujui, header wajib pakai merah) | Pemilik Brand & Desain Grafis | Header & Footer |
| Level HSK, kelas yang diajar, video 3 laoshi, jurusan Laoshi Agung | Tim Akademik | `/laoshi`, halaman kelas |
| Silabus HSK 1 untuk 16 pertemuan (saat ini masih 20) | Tim Akademik | `/program/hsk-1` |
| Validasi materi & target Basic dan HSK 2 | Tim Akademik | Halaman kelas |
| Tanggal mulai kelas & jumlah peserta minimal | Admin | `/tanya-jawab` |
| Cara bayar, pindah jadwal, tidak hadir, pengembalian biaya, & izin orang tua (< 18 th) | Mandarich | `/syarat-ketentuan` |
| Uji & konfirmasi nomor WhatsApp `0812-3456-9417` | Admin | Semua tombol WA |
| Alamat resmi lembaga di Pare | Mandarich | `/tentang` |

### B. Aset & Kepatuhan yang Belum Siap
- **Sementara (wajib diganti):** Logo mendatar navy & latar navy, paket favicon, foto asli 3 laoshi (saat ini dari Instagram), `hero-siswa-laptop.webp`, 3 foto program, `placement-test-siswa.webp`, dan `gedung-pare.webp`.
- **Belum ada (wajib dibuat):** `kelas-voov.webp`, `modul-dan-buku-latihan.webp`, 3 video perkenalan laoshi + 3 poster + 3 subtitle `.vtt`, 5 gambar Open Graph (`1200 × 630` tanpa harga), dan 10 ikon SVG di `08 Ikon/`.
- **Metadata & Izin:** File Info wajib `sRGB`, hak cipta `© 2026 Mandarich Chinese School`, **GPS dihapus**, serta formulir izin wajah (orang tua untuk < 18 tahun) tercatat.

---

## 5. Ringkasan Persyaratan Non-Fungsional

- **Performa:** `LCP < 2,5 detik`, `CLS < 0,1`, `INP < 0,2 detik`. Foto hero `fetchpriority="high"`, gambar lain `loading="lazy"`, video *click-to-load*.
- **Aksesibilitas:** Area tekan minimal `44 × 44 px`, navigasi keyboard (`:focus-visible`), `prefers-reduced-motion`, dan teks `alt` sesuai `docs/ASSETS.md`.
- **Privasi & Analitik:** Mencatat 4 event klik (`pilih_kelas`, `klik_whatsapp`, `buka_profil_laoshi`, `klik_mandarich_id`) **tanpa** nama, nomor telepon, atau isi pesan.
- **Keamanan:** HTTPS wajib, pembaruan otomatis, cadangan mingguan, akun admin & 2FA terpisah dari `mandarich.id`, serta pemantauan rutin tautan asing/spam.
- **Kontinuitas:** Menu baru `"Kelas Online"` di `mandarich.id` mengarah ke `https://mandarichonline.com`.