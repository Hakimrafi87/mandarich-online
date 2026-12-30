# Design System & Brand Identity — Mandarich Online

Acuan visual untuk seluruh halaman `mandarichonline.com`. Diterjemahkan dari **04 Panduan Brand Identity Web**.

## 1. Kepribadian Brand
* **Profesional:** Rapi dan apa adanya. Tidak merayu, tidak mendesak.
* **Meyakinkan:** Setiap janji disertai fakta (nama laoshi, jumlah siswa maksimal, isi paket).
* **Hangat:** Menyapa dengan **"kamu"**. Sopan dan mudah dipahami.

## 2. Logo
* **Status:** Usulan logo **navy** masih menunggu persetujuan pemilik brand (Brand Identity 3.0 menetapkan logo merah di latar putih). Jika tidak disetujui, pakai logo merah di header.
* **Penempatan:** Versi mendatar di header dan footer.
* **Label "Online":** Teks web di sebelah kanan logo, **bukan bagian dari file logo**.
* **Ukuran:** Lebar `160px` di laptop, `128px` di HP. **Minimal `120px`**.
* **Ruang kosong:** Minimal setengah diameter ikon di setiap sisi.
* **Favicon:** Memakai ikon bulat saja.
* **Larangan:** Jangan direnggangkan, diputar, diberi bayangan, atau ditaruh di atas foto ramai.

## 3. Palet Warna (Porsi 70 / 20 / 5 / 5)

| Nama | Hex | Penggunaan |
|---|---|---|
| Putih | `#FFFFFF` | Latar utama (bagian dari 70%) |
| Biru pucat | `#F4F7FB` | Latar selang-seling (bagian dari 70%) |
| Navy | `#13294B` | Judul, bidang gelap (20%) |
| Navy gelap | `#0D1D36` | Hover tombol navy |
| Abu navy | `#44536A` | Teks isi |
| Kuning Mandarich | `#FFB81C` | Tombol utama, sorotan (5%) |
| Kuning tekan | `#F2AF1B` | Hover tombol kuning |
| Biru Porselen | `#2F6DB5` | Tautan, ikon, pilihan aktif (5%) |
| Biru 15 | `#EAF1FA` | Label, kotak info |
| Garis | `#E0E7F0` | Tepi kartu, pemisah |
| Garis tombol | `#9DB0C9` | Border tombol garis |

### Aturan Ketat Warna
* **Merah tidak dipakai** di web ini agar tidak bersaing dengan kuning.
* **Dilarang keras:** teks putih di atas kuning, dan teks kuning di atas putih (kontras tidak memenuhi standar).
* Gunakan **teks navy (`#13294B`)** di atas tombol kuning (`#FFB81C`).

## 4. Tipografi
* **Font utama:** `Plus Jakarta Sans` (Latin & pinyin)
* **Font Hanzi:** `Noto Sans SC` (`:lang(zh)`)

| Bagian | Laptop | HP | Tebal | Jarak baris |
|---|---|---|---|---|
| Judul halaman (`h1`) | 50–56 px | 32–36 px | 700 | 1,15 |
| Judul bagian (`h2`) | 34–40 px | 25–28 px | 700 | 1,2 |
| Judul kartu (`h3`) | 24 px | 19–24 px | 700 | 1,25 |
| Universitas laoshi | 24–31 px | 19 px | 800 | 1,2 |
| Teks pembuka | 19 px | 19 px | 400 | 1,6 |
| Teks isi | 17 px | 17 px | 400 | 1,6 |
| Keterangan | 15 px | 15 px | 400–600 | 1,4 |

* **Jangan** memakai huruf kapital semua (*ALL CAPS*) untuk judul.
* Ukuran teks terkecil di seluruh web adalah **`14px`**.

## 5. Bentuk, Jarak & Tata Letak
* **Lebar isi maksimal:** `1160px`, rata tengah, jarak tepi (`padding` samping) `24px`.
* **Jarak antarbagian:** `104px` di laptop, `48px` di HP (`clamp(48px, 8vw, 104px)`).
* **Radius sudut:** Label `6px`, tombol `12px`, kartu `18px`, bidang besar `20–24px`.
* **Garis kartu:** `1px solid #E0E7F0`.
* **Bayangan:** Hanya kartu kecil di foto utama (*hero*). Kartu lain cukup garis.

## 6. Tombol & Aksesibilitas
* **Area tekan minimal:** `44 × 44 px`.
* **Label tombol:** Gunakan kata kerja (misal: *"Tanya admin"*, bukan *"Submit"*).
* **Focus ring (keyboard):** `outline: 3px solid #2F6DB5; outline-offset: 2px;`.

| Jenis | Kelas CSS | Penggunaan | Hover |
|---|---|---|---|
| **Kuning** | `.tombol-kuning` | Langkah terpenting di satu layar (**maks. 1 per layar**) | `#F2AF1B` |
| **Navy** | `.tombol-navy` | Header & ajakan di latar terang | `#0D1D36` |
| **Garis** | `.tombol-garis` | Pilihan kedua | Latar `#EAF1FA` |
| **Teks biru** | `a` | Membuka detail & tautan | Navy, garis bawah |

## 7. Foto, Ikon & Hiasan
* **Foto:** Orang Indonesia sungguhan, cahaya terang, latar bersih, pakaian rapi. Tanpa foto stok luar negeri, filter berat, atau wajah buatan AI. Wajah tidak boleh tertutup teks/label/tombol.
* **Ikon:** Garis `2px`, ujung membulat, satu warna (`currentColor`: biru di latar terang, kuning di latar navy).
* **Hiasan khas:** Kurva nada 3 di kartu *"mǎ"*. Jangan menambah motif lain.
* **Maskot Minrich:** Tidak dipakai di halaman utama (khusus medsos & materi belajar).
* **Emoji:** Dilarang di seluruh web.