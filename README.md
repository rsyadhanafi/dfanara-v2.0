# D'Fanara Reservation System v2.0

Web Reservasi interaktif (mobile-first) + Node.js Express REST API (`/api/chat`) + SQLite + Dashboard Admin + WhatsApp Handoff (`wa.me/`).

## Cara Menjalankan Lokal
1. Install dependensi:
   ```bash
   npm install
   ```
2. Salin file `.env.example` menjadi `.env`, lalu isi `Dfanara_Whatsapp` dengan nomor WhatsApp Business asli D'Fanara (format `628xxxxxxxxxx`):
   ```bash
   cp .env.example .env
   ```
3. Jalankan server:
   ```bash
   npm start
   ```
4. Buka di browser:
   - Pelanggan (Web Reservasi): `http://localhost:3000`
   - Dashboard Admin: `http://localhost:3000/admin.html`

## Endpoint REST API
- `GET /api/config` — Informasi publik resto & nomor WA Business
- `GET /api/menu` — Katalog menu & alergen (`data/menuCatalog.js`)
- `GET /api/tables` — Daftar meja Level 1–5 & Meeting Room
- `POST /api/chat` — Endpoint utama reservasi (`action: "reserve"`)
- `GET /api/reservations` — Daftar reservasi masuk untuk Dashboard Admin
- `PATCH /api/reservations/:code/status` — Ubah status reservasi
- `PATCH /api/tables/:nomorMeja/status` — Ubah status meja

## Catatan Data Final
Ganti data contoh di `data/menuCatalog.js`, `database/db.js` (kapasitas meja final per lantai), dan `DFANARA_WA_NUMBER` di `.env` begitu aset final diterima dari pihak D'Fanara Cafe & Resto.
