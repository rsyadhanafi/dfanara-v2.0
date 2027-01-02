<p align="center">
  <img src="public/images/dfanara-logo cream.svg" width="160" />
</p>

# D'Fanara Coffee Shop & Resto — Web Reservation & Menu Platform

Platform reservasi meja digital, katalog menu interaktif, dan dashboard operasional untuk **D'Fanara Coffee Shop & Resto** (Bukit Gado-gado, Padang). Dibangun untuk memudahkan tamu memilih area/meja serta melihat menu secara minimalis, sekaligus membantu staf mengelola reservasi harian dalam satu tampilan terpusat.

---

## Ringkasan Fitur

### Web Pelanggan
- **Landing Page & Informasi Lokasi:** Menampilkan profil singkat resto, jam operasional, tautan lokasi Google Maps, dan akses cepat ke WhatsApp Admin.
- **Carousel Area & Ruang:** Pratinjau 5 level area duduk (Level 1–5) dan Meeting Room VIP beserta kapasitas masing-masing.
- **Katalog Menu & Tag Alergen:** Daftar menu terkelompok (*D'Fanara Signature*, *Combo Meal*, *A La Carte*, *Snack & Dessert*, *Beverages*) dan paket acara/meeting lengkap dengan label kode alergen/diet (*inline*) dan *drawer* legenda.
- **Hover Photo Preview:** Pratinjau foto makanan/minuman berformat 1:1 (`.webp`) muncul saat kursor diarahkan ke nama menu di desktop, menjaga tampilan daftar tetap bersih dan ringan.
- **Buku Menu (PDF):** Tautan sekunder ke buku menu lengkap sebagai pelengkap.
- **Alur Reservasi 3 Langkah:** Pemilihan tanggal, slot waktu, denah ketersediaan meja, pengisian data pemesan, dan tiket konfirmasi reservasi.

### Dashboard Operasional (Admin)
- **Ringkasan Operasional:** Pantauan cepat jumlah reservasi perlu verifikasi, terkonfirmasi, jadwal hari ini, dan total ketersediaan meja.
- **Manajemen Reservasi Masuk:** Pencarian, filter berdasarkan tanggal/status, pengurutan (*Terbaru Masuk* / *Jadwal Terdekat*), pembaruan status reservasi, dan pencatatan pembayaran manual.
- **Status Meja per Area:** Pembaruan kondisi meja secara langsung (*Tersedia*, *Terisi*, *Perbaikan*) untuk seluruh level area dan Meeting Room.

---

## Tangkapan Layar Antarmuka (UI)

> Simpan file gambar di folder `docs/screenshots/` (atau sesuaikan path di bawah).

### 1. Web Pelanggan
**Hero / Landing Page**  
![Hero Landing Page](docs/screenshots/hero-landing.png)

**Tentang D'Fanara & Info Lokasi**  
![Tentang D'Fanara](docs/screenshots/tentang-dfanara.png)

**Area & Ruang (Carousel)**  
![Area dan Ruang](docs/screenshots/area-ruang.png)

**Katalog Menu, Tag Alergen & Hover Photo Preview**  
![Katalog Menu dan Hover Preview](docs/screenshots/menu-preview.png)

**Footer & Ilustrasi Outline Resto**  
![Footer Outline Resto](docs/screenshots/footer.png)

### 2. Dashboard Admin
**Daftar Reservasi Masuk**  
![Dashboard Daftar Reservasi](docs/screenshots/admin-reservasi.png)

**Status Meja per Area**  
![Status Meja per Area](docs/screenshots/07-admin-status-meja.png)

---

## Stack yang Digunakan
- **Frontend:** HTML5, CSS3 (Custom Design System), Vanilla JavaScript
- **Backend:** Node.js, Express.js
- **Optimasi Aset:** Format gambar WebP (rasio 1:1 untuk pratinjau menu)

---

## Confidentiality Notes
Untuk menjaga keamanan dan kerahasiaan data klien (**D'Fanara Coffee Shop & Resto**):
- Kredensial server, file `.env`, PIN/token akses admin, dan skema database internal tidak dipublikasikan di repository ini.
- Data reservasi pada tangkapan layar merupakan data simulasi (*dummy*) untuk keperluan demonstrasi sistem.
- Akses *source code* penuh dan lingkungan produksi dibatasi hanya untuk pihak internal dan klien yang berwenang.

---

## Tim Developer
- **Irsyad Hanafi** — [@rsyadhanafi](https://github.com/rsyadhanafi)
- **Nasya Kiara** — [@nsyakp](https://github.com/nsyakp)
- **Nabil Vifi** — [@verdia2905](https://github.com/verdia2905)
- **Hanief Ramadhin** — [@xlfonteno](https://github.com/xlfonteno)
