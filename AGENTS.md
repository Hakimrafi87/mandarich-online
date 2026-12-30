# AGENTS.md — Mandarich Online (`mandarichonline.com`)

Aturan kerja otomatis untuk AI coding agent di repositori `mandarich-online`.

## Rujukan Dokumen Proyek
* Ringkasan & ruang lingkup: `PRD.md`
* Visual, warna, font & tombol: `docs/DESIGN_SYSTEM.md`
* Aset, path gambar & teks `alt`: `docs/ASSETS.md`
* Peta situs, redirect & alur: `docs/SITEMAP_FLOW.md`
* Copywriting, WA & data kosong: `docs/CONTENT_COPY.md`

## Aturan Teknis & UI yang Wajib Dipatuhi
1. **Mobile-first:** Utamakan lebar layar `360–430px` (1 kolom, tombol *Tanya admin* selalu terlihat di header, foto di kartu program disembunyikan di HP, tanpa *horizontal scroll*).
2. **Tanpa fitur terlarang:** Tidak ada login, pembayaran di web, formulir data pribadi, maupun tes/*placement test* interaktif di web. Semua konversi berakhir di WhatsApp admin (`6281234569417`).
3. **Satu sumber WhatsApp:** Simpan nomor WA di satu variabel/pengaturan terpusat dan pakai URL *encode* sesuai `docs/CONTENT_COPY.md`.
4. **Warna & Kontras:** Gunakan variabel CSS dari `mandarich-online.css`. **Jangan** memakai warna merah. **Jangan** menaruh teks putih di atas kuning atau kuning di atas putih. Maksimal **1 tombol kuning per layar**.
5. **Tautan & Interaksi:** Semua tautan keluar (`wa.me`, `mandarich.id`, IG, TikTok) wajib pakai `target="_blank" rel="noopener"`. Tab kelas dan akordeon tidak boleh mengubah URL atau memuat ulang halaman.
6. **Gambar & Performa:** Gunakan folder lokal `asset/` (jangan mengedit file gambar asli). Wajib sertakan `width`, `height`, `alt` (sesuai `docs/ASSETS.md`), `loading="lazy"` untuk gambar non-hero, dan `fetchpriority="high"` untuk hero.
7. **Bahasa:** Pakai sapaan "kamu", istilah `placement test`, `laoshi`, `biaya`, `e-sertifikat kursus`, dan hindari emoji serta kata promo/diskon/dijamin lulus.
8. **SEO Dasar:** Satu `<h1>` per halaman, `<html lang="id">`, canonical, `noindex` di 404, serta JSON-LD (`EducationalOrganization`, `Course`, `BreadcrumbList`).