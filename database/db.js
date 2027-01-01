const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "dfanara.sqlite");
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Gagal konek ke SQLite:", err.message);
  }
});

db.run("PRAGMA foreign_keys = ON");
db.run("PRAGMA busy_timeout = 5000");

// Kapasitas meja D'Fanara Coffee Shop & Resto (71 meja + 1 Meeting Room)
const FINAL_TABLES = [
  // Level 1: 10 meja (semua 2 kursi) = 20 kursi
  ["L1-01", "Level 1", 2, "Tersedia"],
  ["L1-02", "Level 1", 2, "Tersedia"],
  ["L1-03", "Level 1", 2, "Tersedia"],
  ["L1-04", "Level 1", 2, "Tersedia"],
  ["L1-05", "Level 1", 2, "Tersedia"],
  ["L1-06", "Level 1", 2, "Tersedia"],
  ["L1-07", "Level 1", 2, "Tersedia"],
  ["L1-08", "Level 1", 2, "Tersedia"],
  ["L1-09", "Level 1", 2, "Tersedia"],
  ["L1-10", "Level 1", 2, "Tersedia"],

  // Level 2: 11 meja (1-3: 4 kursi, 4-7: 2 kursi, 8-11 Meja Beton: 2 kursi) = 28 kursi
  ["L2-01", "Level 2", 4, "Tersedia"],
  ["L2-02", "Level 2", 4, "Tersedia"],
  ["L2-03", "Level 2", 4, "Tersedia"],
  ["L2-04", "Level 2", 2, "Tersedia"],
  ["L2-05", "Level 2", 2, "Tersedia"],
  ["L2-06", "Level 2", 2, "Tersedia"],
  ["L2-07", "Level 2", 2, "Tersedia"],
  ["L2-08", "Level 2", 2, "Tersedia"],
  ["L2-09", "Level 2", 2, "Tersedia"],
  ["L2-10", "Level 2", 2, "Tersedia"],
  ["L2-11", "Level 2", 2, "Tersedia"],

  // Level 3: 9 meja (semua 4 kursi) = 36 kursi
  ["L3-01", "Level 3", 4, "Tersedia"],
  ["L3-02", "Level 3", 4, "Tersedia"],
  ["L3-03", "Level 3", 4, "Tersedia"],
  ["L3-04", "Level 3", 4, "Tersedia"],
  ["L3-05", "Level 3", 4, "Tersedia"],
  ["L3-06", "Level 3", 4, "Tersedia"],
  ["L3-07", "Level 3", 4, "Tersedia"],
  ["L3-08", "Level 3", 4, "Tersedia"],
  ["L3-09", "Level 3", 4, "Tersedia"],

  // Level 4: 23 meja (1-12, 14, 15, 20-23: 4 kursi; 13, 16-19: 2 kursi) = 82 kursi
  ["L4-01", "Level 4", 4, "Tersedia"],
  ["L4-02", "Level 4", 4, "Tersedia"],
  ["L4-03", "Level 4", 4, "Tersedia"],
  ["L4-04", "Level 4", 4, "Tersedia"],
  ["L4-05", "Level 4", 4, "Tersedia"],
  ["L4-06", "Level 4", 4, "Tersedia"],
  ["L4-07", "Level 4", 4, "Tersedia"],
  ["L4-08", "Level 4", 4, "Tersedia"],
  ["L4-09", "Level 4", 4, "Tersedia"],
  ["L4-10", "Level 4", 4, "Tersedia"],
  ["L4-11", "Level 4", 4, "Tersedia"],
  ["L4-12", "Level 4", 4, "Tersedia"],
  ["L4-13", "Level 4", 2, "Tersedia"],
  ["L4-14", "Level 4", 4, "Tersedia"],
  ["L4-15", "Level 4", 4, "Tersedia"],
  ["L4-16", "Level 4", 2, "Tersedia"],
  ["L4-17", "Level 4", 2, "Tersedia"],
  ["L4-18", "Level 4", 2, "Tersedia"],
  ["L4-19", "Level 4", 2, "Tersedia"],
  ["L4-20", "Level 4", 4, "Tersedia"],
  ["L4-21", "Level 4", 4, "Tersedia"],
  ["L4-22", "Level 4", 4, "Tersedia"],
  ["L4-23", "Level 4", 4, "Tersedia"],

  // Level 5: 18 meja (1-5: 4 kursi, 6-8 & 10-18: 2 kursi, 9: 8 kursi) = 52 kursi
  ["L5-01", "Level 5", 4, "Tersedia"],
  ["L5-02", "Level 5", 4, "Tersedia"],
  ["L5-03", "Level 5", 4, "Tersedia"],
  ["L5-04", "Level 5", 4, "Tersedia"],
  ["L5-05", "Level 5", 4, "Tersedia"],
  ["L5-06", "Level 5", 2, "Tersedia"],
  ["L5-07", "Level 5", 2, "Tersedia"],
  ["L5-08", "Level 5", 2, "Tersedia"],
  ["L5-09", "Level 5", 8, "Tersedia"],
  ["L5-10", "Level 5", 2, "Tersedia"],
  ["L5-11", "Level 5", 2, "Tersedia"],
  ["L5-12", "Level 5", 2, "Tersedia"],
  ["L5-13", "Level 5", 2, "Tersedia"],
  ["L5-14", "Level 5", 2, "Tersedia"],
  ["L5-15", "Level 5", 2, "Tersedia"],
  ["L5-16", "Level 5", 2, "Tersedia"],
  ["L5-17", "Level 5", 2, "Tersedia"],
  ["L5-18", "Level 5", 2, "Tersedia"],

  // Meeting Room (Indoor VIP): kapasitas 10-30 orang
  ["MR-01", "Meeting Room", 30, "Tersedia"]
];

function initDatabase() {
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS pelanggan (
        id_pelanggan INTEGER PRIMARY KEY AUTOINCREMENT,
        no_whatsapp TEXT NOT NULL,
        nama_pengguna TEXT NOT NULL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS meja (
        nomor_meja TEXT PRIMARY KEY,
        level_area TEXT NOT NULL,
        kapasitas_maksimal INTEGER NOT NULL CHECK (kapasitas_maksimal > 0),
        status_kondisi TEXT NOT NULL DEFAULT 'Tersedia'
          CHECK (status_kondisi IN ('Tersedia', 'Dipesan', 'Terisi', 'Perbaikan'))
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS operasional (
        id_jadwal INTEGER PRIMARY KEY AUTOINCREMENT,
        hari_operasional TEXT NOT NULL UNIQUE,
        jam_buka TEXT NOT NULL,
        jam_tutup TEXT NOT NULL
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS reservasi (
        kode_reservasi TEXT PRIMARY KEY,
        id_pelanggan INTEGER NOT NULL,
        nomor_meja TEXT NOT NULL,
        tanggal_kunjungan TEXT NOT NULL,
        jam_kehadiran TEXT NOT NULL,
        jumlah_tamu INTEGER NOT NULL CHECK (jumlah_tamu > 0),
        paket_pilihan TEXT DEFAULT '-',
        catatan TEXT DEFAULT '',
        status_reservasi TEXT NOT NULL DEFAULT 'Pending'
          CHECK (status_reservasi IN ('Pending', 'Dikonfirmasi', 'Selesai', 'Dibatalkan')),
        status_pembayaran TEXT NOT NULL DEFAULT 'Belum Bayar'
          CHECK (status_pembayaran IN ('Belum Bayar', 'DP', 'Lunas')),
        catatan_pembayaran TEXT DEFAULT '',
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (id_pelanggan) REFERENCES pelanggan(id_pelanggan)
          ON UPDATE CASCADE ON DELETE RESTRICT,
        FOREIGN KEY (nomor_meja) REFERENCES meja(nomor_meja)
          ON UPDATE CASCADE ON DELETE RESTRICT
      )
    `);

    db.run(`
      CREATE INDEX IF NOT EXISTS idx_reservasi_slot
        ON reservasi (tanggal_kunjungan, jam_kehadiran, nomor_meja, status_reservasi)
    `);

    // Kolom verifikasi pembayaran (kompatibilitas database lama)
    db.all("PRAGMA table_info(reservasi)", (err, cols) => {
      if (err || !Array.isArray(cols)) return;
      const names = cols.map((c) => c.name);
      if (!names.includes("status_pembayaran")) {
        db.run(
          "ALTER TABLE reservasi ADD COLUMN status_pembayaran TEXT NOT NULL DEFAULT 'Belum Bayar'"
        );
      }
      if (!names.includes("catatan_pembayaran")) {
        db.run(
          "ALTER TABLE reservasi ADD COLUMN catatan_pembayaran TEXT DEFAULT ''"
        );
      }
    });

    // Data meja final (Level 1-5 & Meeting Room)
    db.get("SELECT COUNT(*) as count FROM meja", (err, row) => {
      if (!err && row && row.count === 0) {
        const stmt = db.prepare(
          "INSERT INTO meja (nomor_meja, level_area, kapasitas_maksimal, status_kondisi) VALUES (?, ?, ?, ?)"
        );
        FINAL_TABLES.forEach((t) => stmt.run(t));
        stmt.finalize();
      }
    });

    // Data jam operasional resmi D'Fanara
    db.get("SELECT COUNT(*) as count FROM operasional", (err, row) => {
      if (!err && row && row.count === 0) {
        const stmt = db.prepare(
          "INSERT INTO operasional (hari_operasional, jam_buka, jam_tutup) VALUES (?, ?, ?)"
        );
        const schedules = [
          ["Senin", "11:00", "22:00"],
          ["Selasa", "11:00", "22:00"],
          ["Rabu", "11:00", "22:00"],
          ["Kamis", "11:00", "22:00"],
          ["Jumat", "11:00", "22:00"],
          ["Sabtu", "11:00", "23:00"],
          ["Minggu", "11:00", "23:00"]
        ];
        schedules.forEach((s) => stmt.run(s));
        stmt.finalize();
      }
    });
  });
}

function runQuery(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) return reject(err);
      resolve({ id: this.lastID, changes: this.changes });
    });
  });
}

function getQuery(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) return reject(err);
      resolve(row);
    });
  });
}

function allQuery(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });
}

module.exports = { db, initDatabase, runQuery, getQuery, allQuery, FINAL_TABLES };
