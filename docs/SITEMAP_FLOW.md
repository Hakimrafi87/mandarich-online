# Peta Situs, Pengalihan (Redirect) & Alur Interaksi — Mandarich Online

## 1. Daftar 12 Halaman
| Halaman | URL | Tombol Utama Menuju | "Kembali" Menuju |
|---|---|---|---|
| Beranda | `/` | WhatsApp, halaman kelas | — |
| Program | `/program` | Halaman kelas | Beranda (`/`) |
| Basic Mandarin | `/program/basic-mandarin` | WhatsApp | Program (`/program`) |
| HSK 1 | `/program/hsk-1` | WhatsApp | Program (`/program`) |
| HSK 2 | `/program/hsk-2` | WhatsApp | Program (`/program`) |
| Laoshi | `/laoshi` | WhatsApp | Beranda (`/`) |
| Cara Belajar | `/cara-belajar` | WhatsApp | Beranda (`/`) |
| Tanya Jawab | `/tanya-jawab` | WhatsApp | Beranda (`/`) |
| Tentang Kami | `/tentang` | `mandarich.id` | Beranda (`/`) |
| Syarat & Ketentuan | `/syarat-ketentuan` | — | Beranda (`/`) |
| Kebijakan Privasi | `/kebijakan-privasi` | — | Beranda (`/`) |
| 404 | Alamat tidak ditemukan (`noindex`) | Beranda, WhatsApp | Beranda (`/`) |

## 2. Pengalihan Alamat (Redirect)
| Dari | Ke | Kode |
|---|---|---|
| `http://` dan `www.` | `https://mandarichonline.com` | `301` |
| `/beranda`, `/home` | `/` | `301` |
| `/basic` | `/program/basic-mandarin` | `301` |
| `/hsk1`, `/hsk-1` | `/program/hsk-1` | `301` |
| `/hsk2`, `/hsk-2` | `/program/hsk-2` | `301` |
| `/wa` | WhatsApp admin (`https://wa.me/6281234569417?...`) | `302` |

## 3. Perilaku UI & Navigasi
* **Header:** Seragam di semua halaman. Logo ke `/`. Tombol **Tanya admin** selalu terlihat, termasuk di HP.
* **Menu Target belajar:** Menggulir ke `/#target`. Dari halaman lain, membuka Beranda langsung di bagian itu.
* **Profil laoshi:** Akordeon terbuka/menutup di tempat. Hanya **universitas** dan **lama mengajar** yang tampil sebelum diklik.
* **Tab Basic / HSK 1 / HSK 2:** Mengganti isi panel tanpa memuat ulang halaman (*no reload*) dan tanpa mengubah URL.
* **Tanya Jawab di Beranda:** Akordeon — satu jawaban terbuka, yang lain menutup.
* **Placement test:** Hanya bagian penjelasan + satu tombol WhatsApp. **Tidak ada** pertanyaan, skor, hasil, atau jadwal tetap di web.
* **Tautan keluar:** Semua tautan ke `wa.me`, `mandarich.id`, Instagram, dan TikTok wajib memakai `target="_blank" rel="noopener"`.
* **Sambungan dengan Mandarich.id:** Menu baru `"Kelas Online"` di `mandarich.id` mengarah ke `mandarichonline.com`. Footer di web ini menaut ke `mandarich.id` (beranda, program, kosakata HSK 1 & 2, blog).