-- ============================================================================
-- D'FANARA COFFEE SHOP & RESTO — RESERVATION SYSTEM v2.0
-- Database Schema & DDL (SQLite 3) — Sinkron 100% dengan database/db.js
-- Lokasi Klien : Jl. Siti Nurbaya, Kel. Bukit Gado-gado, Padang Selatan
-- Tim Konsultan: M. Irsyad Hanafi, Hanief Ramadhin, Nasya Kiara Putri, Nabil Vidi Putra
-- ============================================================================

PRAGMA foreign_keys = ON;
PRAGMA busy_timeout = 5000;

-- 1. Tabel Pelanggan (pelanggan)
CREATE TABLE IF NOT EXISTS pelanggan (
  id_pelanggan   INTEGER PRIMARY KEY AUTOINCREMENT,
  no_whatsapp    TEXT    NOT NULL,
  nama_pengguna  TEXT    NOT NULL,
  created_at     TEXT    DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabel Meja & Ruang (meja)
--    Total Inventaris: 71 Meja (Level 1-5) + 1 Meeting Room VIP (10-30 orang)
--    Total Kursi Reguler: L1(20) + L2(28) + L3(36) + L4(82) + L5(52) = 218 kursi + 30 VIP
CREATE TABLE IF NOT EXISTS meja (
  nomor_meja          TEXT    PRIMARY KEY,
  level_area          TEXT    NOT NULL CHECK (level_area IN (
                        'Level 1', 'Level 2', 'Level 3',
                        'Level 4', 'Level 5', 'Meeting Room'
                      )),
  kapasitas_maksimal  INTEGER NOT NULL CHECK (kapasitas_maksimal > 0),
  status_kondisi      TEXT    NOT NULL DEFAULT 'Tersedia' CHECK (status_kondisi IN (
                        'Tersedia', 'Dipesan', 'Terisi', 'Perbaikan'
                      ))
);

-- 3. Tabel Operasional (operasional)
CREATE TABLE IF NOT EXISTS operasional (
  id_jadwal         INTEGER PRIMARY KEY AUTOINCREMENT,
  hari_operasional  TEXT    NOT NULL UNIQUE CHECK (hari_operasional IN (
                      'Senin', 'Selasa', 'Rabu', 'Kamis',
                      'Jumat', 'Sabtu', 'Minggu'
                    )),
  jam_buka          TEXT    NOT NULL, -- Format HH:MM (WIB)
  jam_tutup         TEXT    NOT NULL  -- Format HH:MM (WIB)
);

-- 4. Tabel Reservasi (reservasi)
CREATE TABLE IF NOT EXISTS reservasi (
  kode_reservasi      TEXT    PRIMARY KEY,
  id_pelanggan        INTEGER NOT NULL,
  nomor_meja          TEXT    NOT NULL,
  tanggal_kunjungan   TEXT    NOT NULL, -- Format YYYY-MM-DD
  jam_kehadiran       TEXT    NOT NULL, -- Format HH:MM (WIB)
  jumlah_tamu         INTEGER NOT NULL CHECK (jumlah_tamu > 0),
  paket_pilihan       TEXT    DEFAULT '-',
  catatan             TEXT    DEFAULT '',
  status_reservasi    TEXT    NOT NULL DEFAULT 'Pending' CHECK (status_reservasi IN (
                        'Pending', 'Dikonfirmasi', 'Selesai', 'Dibatalkan'
                      )),
  status_pembayaran   TEXT    NOT NULL DEFAULT 'Belum Bayar' CHECK (status_pembayaran IN (
                        'Belum Bayar', 'DP', 'Lunas'
                      )),
  catatan_pembayaran  TEXT    DEFAULT '',
  created_at          TEXT    DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_pelanggan) REFERENCES pelanggan(id_pelanggan)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  FOREIGN KEY (nomor_meja) REFERENCES meja(nomor_meja)
    ON UPDATE CASCADE ON DELETE RESTRICT
);

-- Indeks untuk mempercepat pengecekan slot & mencegah double booking
CREATE INDEX IF NOT EXISTS idx_reservasi_slot
  ON reservasi (tanggal_kunjungan, jam_kehadiran, nomor_meja, status_reservasi);

-- 5. Seed Data Jadwal Operasional
INSERT OR IGNORE INTO operasional (hari_operasional, jam_buka, jam_tutup) VALUES
  ('Senin',  '11:00', '22:00'),
  ('Selasa', '11:00', '22:00'),
  ('Rabu',   '11:00', '22:00'),
  ('Kamis',  '11:00', '22:00'),
  ('Jumat',  '11:00', '22:00'),
  ('Sabtu',  '11:00', '23:00'),
  ('Minggu', '11:00', '23:00');

-- 6. Seed Data Lengkap 71 Meja + 1 Meeting Room VIP (Kapasitas Riil)
INSERT OR IGNORE INTO meja (nomor_meja, level_area, kapasitas_maksimal, status_kondisi) VALUES
  -- Level 1
  ('L1-01', 'Level 1', 2, 'Tersedia'),
  ('L1-02', 'Level 1', 2, 'Tersedia'),
  ('L1-03', 'Level 1', 2, 'Tersedia'),
  ('L1-04', 'Level 1', 2, 'Tersedia'),
  ('L1-05', 'Level 1', 2, 'Tersedia'),
  ('L1-06', 'Level 1', 2, 'Tersedia'),
  ('L1-07', 'Level 1', 2, 'Tersedia'),
  ('L1-08', 'Level 1', 2, 'Tersedia'),
  ('L1-09', 'Level 1', 2, 'Tersedia'),
  ('L1-10', 'Level 1', 2, 'Tersedia'),
  -- Level 2
  ('L2-01', 'Level 2', 4, 'Tersedia'),
  ('L2-02', 'Level 2', 4, 'Tersedia'),
  ('L2-03', 'Level 2', 4, 'Tersedia'),
  ('L2-04', 'Level 2', 2, 'Tersedia'),
  ('L2-05', 'Level 2', 2, 'Tersedia'),
  ('L2-06', 'Level 2', 2, 'Tersedia'),
  ('L2-07', 'Level 2', 2, 'Tersedia'),
  ('L2-08', 'Level 2', 2, 'Tersedia'),
  ('L2-09', 'Level 2', 2, 'Tersedia'),
  ('L2-10', 'Level 2', 2, 'Tersedia'),
  ('L2-11', 'Level 2', 2, 'Tersedia'),
  -- Level 3
  ('L3-01', 'Level 3', 4, 'Tersedia'),
  ('L3-02', 'Level 3', 4, 'Tersedia'),
  ('L3-03', 'Level 3', 4, 'Tersedia'),
  ('L3-04', 'Level 3', 4, 'Tersedia'),
  ('L3-05', 'Level 3', 4, 'Tersedia'),
  ('L3-06', 'Level 3', 4, 'Tersedia'),
  ('L3-07', 'Level 3', 4, 'Tersedia'),
  ('L3-08', 'Level 3', 4, 'Tersedia'),
  ('L3-09', 'Level 3', 4, 'Tersedia'),
  -- Level 4
  ('L4-01', 'Level 4', 4, 'Tersedia'),
  ('L4-02', 'Level 4', 4, 'Tersedia'),
  ('L4-03', 'Level 4', 4, 'Tersedia'),
  ('L4-04', 'Level 4', 4, 'Tersedia'),
  ('L4-05', 'Level 4', 4, 'Tersedia'),
  ('L4-06', 'Level 4', 4, 'Tersedia'),
  ('L4-07', 'Level 4', 4, 'Tersedia'),
  ('L4-08', 'Level 4', 4, 'Tersedia'),
  ('L4-09', 'Level 4', 4, 'Tersedia'),
  ('L4-10', 'Level 4', 4, 'Tersedia'),
  ('L4-11', 'Level 4', 4, 'Tersedia'),
  ('L4-12', 'Level 4', 4, 'Tersedia'),
  ('L4-13', 'Level 4', 2, 'Tersedia'),
  ('L4-14', 'Level 4', 4, 'Tersedia'),
  ('L4-15', 'Level 4', 4, 'Tersedia'),
  ('L4-16', 'Level 4', 2, 'Tersedia'),
  ('L4-17', 'Level 4', 2, 'Tersedia'),
  ('L4-18', 'Level 4', 2, 'Tersedia'),
  ('L4-19', 'Level 4', 2, 'Tersedia'),
  ('L4-20', 'Level 4', 4, 'Tersedia'),
  ('L4-21', 'Level 4', 4, 'Tersedia'),
  ('L4-22', 'Level 4', 4, 'Tersedia'),
  ('L4-23', 'Level 4', 4, 'Tersedia'),
  -- Level 5
  ('L5-01', 'Level 5', 4, 'Tersedia'),
  ('L5-02', 'Level 5', 4, 'Tersedia'),
  ('L5-03', 'Level 5', 4, 'Tersedia'),
  ('L5-04', 'Level 5', 4, 'Tersedia'),
  ('L5-05', 'Level 5', 4, 'Tersedia'),
  ('L5-06', 'Level 5', 2, 'Tersedia'),
  ('L5-07', 'Level 5', 2, 'Tersedia'),
  ('L5-08', 'Level 5', 2, 'Tersedia'),
  ('L5-09', 'Level 5', 8, 'Tersedia'),
  ('L5-10', 'Level 5', 2, 'Tersedia'),
  ('L5-11', 'Level 5', 2, 'Tersedia'),
  ('L5-12', 'Level 5', 2, 'Tersedia'),
  ('L5-13', 'Level 5', 2, 'Tersedia'),
  ('L5-14', 'Level 5', 2, 'Tersedia'),
  ('L5-15', 'Level 5', 2, 'Tersedia'),
  ('L5-16', 'Level 5', 2, 'Tersedia'),
  ('L5-17', 'Level 5', 2, 'Tersedia'),
  ('L5-18', 'Level 5', 2, 'Tersedia'),
  -- Meeting Room
  ('MR-01', 'Meeting Room', 30, 'Tersedia');
