require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const { initDatabase, allQuery, runQuery } = require("./database/db");
const { createReservation } = require("./services/chatService");
const menuCatalog = require("./data/menuCatalog");

const app = express();
const PORT = process.env.PORT || 3000;
const Dfanara_Whatsapp = process.env.Dfanara_Whatsapp || "62811661597";
const Maps_URL =
  process.env.Maps_URL ||
  "https://maps.google.com/?q=D'Fanara+Coffee+Shop+%26+Resto+Bukit+Gado-gado+Padang";
const ADMIN_PIN = String(process.env.ADMIN_PIN || "1650").trim();

// Middleware pengecekan PIN Admin
function requireAdminPin(req, res, next) {
  const inputPin = String(req.headers["x-admin-pin"] || "").trim();
  if (!inputPin || inputPin !== ADMIN_PIN) {
    return res.status(401).json({
      ok: false,
      message: "PIN Admin salah atau belum dimasukkan."
    });
  }
  next();
}

initDatabase();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Konfigurasi publik untuk frontend
app.get("/api/config", (req, res) => {
  res.json({
    ok: true,
    wa_number: Dfanara_Whatsapp,
    maps_url: Maps_URL,
    alamat: "Jl. Siti Nurbaya, Kel. Bukit Gado-gado, Kec. Padang Selatan, Kota Padang",
    jam_operasional: "Senin–Jumat: 11:00 - 22:00 WIB | Sabtu–Minggu: 11:00 - 23:00 WIB"
  });
});

// Katalog menu & alergen
app.get("/api/menu", (req, res) => {
  const { kategori, grouped } = req.query;

  let items = menuCatalog.map((item) => ({
    ...item,
    kategori: item.kategori || "Lainnya",
    gambar_url: item.gambar_url || "/images/menu/default-menu.jpg"
  }));

  if (kategori && kategori !== "Semua") {
    items = items.filter(
      (item) => item.kategori.toLowerCase() === String(kategori).toLowerCase()
    );
  }

  if (grouped === "true") {
    const byCategory = items.reduce((acc, item) => {
      if (!acc[item.kategori]) acc[item.kategori] = [];
      acc[item.kategori].push(item);
      return acc;
    }, {});
    return res.json({
      ok: true,
      categories: Object.keys(byCategory),
      data: byCategory
    });
  }

  res.json({ ok: true, data: items });
});

// Daftar meja (dipakai Dashboard Admin)
app.get("/api/tables", async (req, res) => {
  try {
    const tables = await allQuery(
      "SELECT * FROM meja ORDER BY level_area ASC, nomor_meja ASC"
    );
    res.json({ ok: true, data: tables });
  } catch (err) {
    res.status(500).json({ ok: false, message: "Gagal mengambil data meja." });
  }
});

// Daftar meja
app.get("/api/tables/availability", async (req, res) => {
  const { tanggal, jam, level_area } = req.query;
  if (!tanggal || !jam) {
    return res.status(400).json({
      ok: false,
      message: "Parameter tanggal dan jam wajib diisi."
    });
  }

  try {
    const params = [tanggal, jam];
    let areaClause = "";
    if (level_area && level_area !== "Semua Area") {
      areaClause = "WHERE m.level_area = ?";
      params.push(level_area);
    }

    const tables = await allQuery(
      `
      SELECT
        m.nomor_meja,
        m.level_area,
        m.kapasitas_maksimal,
        m.status_kondisi,
        CASE
          WHEN m.status_kondisi = 'Perbaikan' THEN 0
          WHEN EXISTS (
            SELECT 1 FROM reservasi r
            WHERE r.nomor_meja = m.nomor_meja
              AND r.tanggal_kunjungan = ?
              AND r.jam_kehadiran = ?
              AND r.status_reservasi IN ('Pending', 'Dikonfirmasi')
          ) THEN 0
          ELSE 1
        END AS tersedia
      FROM meja m
      ${areaClause}
      ORDER BY m.level_area ASC, m.nomor_meja ASC
      `,
      params
    );

    res.json({ ok: true, data: tables });
  } catch (err) {
    res.status(500).json({ ok: false, message: "Gagal mengecek ketersediaan meja." });
  }
});

// Endpoint utama POST /api/chat (kompatibel dengan arsitektur SRS v2.0)
app.post("/api/chat", async (req, res) => {
  try {
    const { action, payload } = req.body || {};
    if (action === "reserve") {
      const result = await createReservation(payload || {});
      return res.status(result.status).json(result);
    }
    if (action === "menu") {
      return res.json({ ok: true, data: menuCatalog });
    }
    if (action === "location") {
      return res.json({
        ok: true,
        data: {
          alamat: "Jl. Siti Nurbaya, Kel. Bukit Gado-gado, Kec. Padang Selatan, Kota Padang",
          maps_url: Maps_URL,
          jam_operasional: "Senin–Jumat: 11:00 - 22:00 WIB | Sabtu–Minggu: 11:00 - 23:00 WIB"
        }
      });
    }
    return res.status(400).json({ ok: false, message: "Aksi tidak dikenali." });
  } catch (err) {
    res.status(500).json({ ok: false, message: "Terjadi kesalahan pada server." });
  }
});

// Verifikasi PIN Admin
app.post("/api/admin/verify", requireAdminPin, (req, res) => {
  res.json({ ok: true, message: "Akses admin diterima." });
});

// Endpoint reservasi langsung
app.get("/api/reservations", requireAdminPin, async (req, res) => {  try {
    const rows = await allQuery(`
      SELECT
        r.kode_reservasi,
        p.nama_pengguna AS nama,
        p.no_whatsapp,
        r.nomor_meja,
        m.level_area,
        r.tanggal_kunjungan,
        r.jam_kehadiran,
        r.jumlah_tamu,
        r.paket_pilihan,
        r.catatan,
        r.status_reservasi,
        r.created_at
      FROM reservasi r
      JOIN pelanggan p ON r.id_pelanggan = p.id_pelanggan
      JOIN meja m ON r.nomor_meja = m.nomor_meja
      ORDER BY r.created_at DESC
    `);
    res.json({ ok: true, data: rows });
  } catch (err) {
    res.status(500).json({ ok: false, message: "Gagal memuat daftar reservasi." });
  }
});

app.post("/api/reservations", async (req, res) => {
  try {
    const result = await createReservation(req.body || {});
    res.status(result.status).json(result);
  } catch (err) {
    res.status(500).json({ ok: false, message: "Gagal menyimpan reservasi." });
  }
});

app.patch("/api/reservations/:code/status", requireAdminPin, async (req, res) => {  const allowed = ["Pending", "Dikonfirmasi", "Selesai", "Dibatalkan"];
  const { status_reservasi } = req.body || {};
  if (!allowed.includes(status_reservasi)) {
    return res.status(400).json({ ok: false, message: "Status reservasi tidak valid." });
  }
  try {
    const result = await runQuery(
      "UPDATE reservasi SET status_reservasi = ? WHERE kode_reservasi = ?",
      [status_reservasi, req.params.code]
    );
    if (result.changes === 0) {
      return res.status(404).json({ ok: false, message: "Kode reservasi tidak ditemukan." });
    }
    res.json({ ok: true, message: "Status reservasi diperbarui." });
  } catch (err) {
    res.status(500).json({ ok: false, message: "Gagal memperbarui status reservasi." });
  }
});

app.patch("/api/tables/:nomorMeja/status", requireAdminPin, async (req, res) => {  const allowed = ["Tersedia", "Dipesan", "Terisi", "Perbaikan"];
  const { status_kondisi } = req.body || {};
  if (!allowed.includes(status_kondisi)) {
    return res.status(400).json({ ok: false, message: "Status meja tidak valid." });
  }
  try {
    const result = await runQuery(
      "UPDATE meja SET status_kondisi = ? WHERE nomor_meja = ?",
      [status_kondisi, req.params.nomorMeja]
    );
    if (result.changes === 0) {
      return res.status(404).json({ ok: false, message: "Nomor meja tidak ditemukan." });
    }
    res.json({ ok: true, message: "Status meja diperbarui." });
  } catch (err) {
    res.status(500).json({ ok: false, message: "Gagal memperbarui status meja." });
  }
});

app.get("/admin", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "admin.html"));
});

app.listen(PORT, () => {
  console.log(`D'Fanara Reservation System v2.0 berjalan di http://localhost:${PORT}`);
  console.log(`Dashboard Admin: http://localhost:${PORT}/admin.html`);
});
