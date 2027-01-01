const { runQuery, getQuery, allQuery } = require("../database/db");

const HARI_MAP = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

function generateBookingCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let randomPart = "";
  for (let i = 0; i < 4; i++) {
    randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  return `DFN-${dd}${mm}-${randomPart}`;
}

function normalizePhone(phone) {
  let cleaned = String(phone || "").replace(/[^0-9]/g, "");
  if (cleaned.startsWith("0")) {
    cleaned = "62" + cleaned.slice(1);
  }
  return cleaned;
}

function formatMinutes(totalMinutes) {
  const h = String(Math.floor(totalMinutes / 60)).padStart(2, "0");
  const m = String(totalMinutes % 60).padStart(2, "0");
  return `${h}:${m}`;
}

// Helper fungsi zona Waktu (Now WIB)
function getNowWIB() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).formatToParts(new Date());

  const get = (type) => parts.find((p) => p.type === type)?.value;
  const hour = Number(get("hour")) % 24;
  const minute = Number(get("minute"));

  return {
    dateStr: `${get("year")}-${get("month")}-${get("day")}`,
    minutes: hour * 60 + minute
  };
}

async function validateSchedule(tanggal, jam) {
  if (!tanggal || !jam) {
    return { valid: false, message: "Tanggal dan jam kunjungan wajib diisi." };
  }
  const dateObj = new Date(`${tanggal}T${jam}:00`);
  if (isNaN(dateObj.getTime())) {
    return { valid: false, message: "Format tanggal atau jam tidak valid." };
  }

  const now = getNowWIB();

  // 1. Tolak tanggal yang sudah lewat
  if (tanggal < now.dateStr) {
    return {
      valid: false,
      message: "Tanggal kunjungan tidak boleh di masa lalu."
    };
  }

  // 2. Jika memilih hari ini, tolak jam yang sudah lewat
  const [reqHour, reqMin] = jam.split(":").map(Number);
  const reqMinutes = reqHour * 60 + reqMin;

  if (tanggal === now.dateStr && reqMinutes <= now.minutes) {
    return {
      valid: false,
      message: "Jam kedatangan untuk hari ini sudah lewat. Pilih slot jam berikutnya."
    };
  }

  // 3. Ambil jadwal operasional terlebih dahulu
  const hari = HARI_MAP[dateObj.getDay()];
  const jadwal = await getQuery(
    "SELECT * FROM operasional WHERE hari_operasional = ?",
    [hari]
  );

  if (!jadwal) {
    return { valid: false, message: `Resto tutup pada hari ${hari}.` };
  }

  // 4. Cek batas jam buka dan slot terakhir (jam_tutup - 30 menit)
  const [openHour, openMin] = String(jadwal.jam_buka || "11:00").split(":").map(Number);
  const [closeHour, closeMin] = String(jadwal.jam_tutup || "22:00").split(":").map(Number);
  const openMinutes = openHour * 60 + openMin;
  const lastSlotMinutes = closeHour * 60 + closeMin - 30;

  if (reqMinutes < openMinutes || reqMinutes > lastSlotMinutes) {
    return {
      valid: false,
      message: `Jam operasional hari ${hari} adalah ${jadwal.jam_buka} - ${jadwal.jam_tutup} WIB (slot terakhir ${formatMinutes(lastSlotMinutes)}).`
    };
  }

  return { valid: true, hari, jadwal };
}

async function createReservation(payload) {
  const nama = String(payload.nama || "").trim();
  const noWa = normalizePhone(payload.no_whatsapp);
  const tanggal = String(payload.tanggal_kunjungan || "").trim();
  const jam = String(payload.jam_kehadiran || "").trim();
  const jumlahTamu = Number(payload.jumlah_tamu);
  const area = String(payload.level_area || "").trim();
  const paket = String(payload.paket_pilihan || "-").trim();
  const catatan = String(payload.catatan || "").trim();
  const requestedMeja = String(payload.nomor_meja || "").trim();

  if (nama.length < 2) {
    return { ok: false, status: 400, message: "Nama lengkap minimal 2 karakter." };
  }
  if (!noWa || noWa.length < 9 || noWa.length > 15) {
    return { ok: false, status: 400, message: "Nomor WhatsApp tidak valid (contoh: 081234567890)." };
  }
  if (!Number.isInteger(jumlahTamu) || jumlahTamu <= 0) {
    return { ok: false, status: 400, message: "Jumlah tamu harus berupa angka minimal 1 orang." };
  }

  const scheduleCheck = await validateSchedule(tanggal, jam);
  if (!scheduleCheck.valid) {
    return { ok: false, status: 400, message: scheduleCheck.message };
  }

  await runQuery("BEGIN IMMEDIATE");
  try {
    let candidateTables = [];

    if (requestedMeja) {
      // Jalur 1: Customer memilih meja spesifik dari denah
      candidateTables = await allQuery(
        `
        SELECT m.*
        FROM meja m
        WHERE m.nomor_meja = ?
          AND m.kapasitas_maksimal >= ?
          AND m.status_kondisi != 'Perbaikan'
          AND m.nomor_meja NOT IN (
            SELECT r.nomor_meja
            FROM reservasi r
            WHERE r.tanggal_kunjungan = ?
              AND r.jam_kehadiran = ?
              AND r.status_reservasi IN ('Pending', 'Dikonfirmasi')
          )
        LIMIT 1
        `,
        [requestedMeja, jumlahTamu, tanggal, jam]
      );

      if (!candidateTables.length) {
        await runQuery("ROLLBACK");
        return {
          ok: false,
          status: 409,
          message: `Meja ${requestedMeja} tidak tersedia, sedang perbaikan, atau kapasitasnya kurang untuk ${jumlahTamu} orang pada ${tanggal} jam ${jam} WIB.`
        };
      }
    } else {
      // Jalur 2: Auto-assign jika customer tidak memilih meja
      const params = [jumlahTamu, tanggal, jam];
      let areaClause = "";
      if (area && area !== "Semua Area") {
        areaClause = "AND m.level_area = ?";
        params.push(area);
      }

      candidateTables = await allQuery(
        `
        SELECT m.*
        FROM meja m
        WHERE m.kapasitas_maksimal >= ?
          AND m.status_kondisi != 'Perbaikan'
          AND m.nomor_meja NOT IN (
            SELECT r.nomor_meja
            FROM reservasi r
            WHERE r.tanggal_kunjungan = ?
              AND r.jam_kehadiran = ?
              AND r.status_reservasi IN ('Pending', 'Dikonfirmasi')
          )
          ${areaClause}
        ORDER BY m.kapasitas_maksimal ASC, m.nomor_meja ASC
        LIMIT 1
        `,
        params
      );

      if (!candidateTables.length) {
        await runQuery("ROLLBACK");
        return {
          ok: false,
          status: 409,
          message: area
            ? `Mohon maaf, tidak ada meja tersedia di ${area} untuk ${jumlahTamu} orang pada ${tanggal} jam ${jam} WIB.`
            : `Mohon maaf, kuota meja penuh untuk ${jumlahTamu} orang pada ${tanggal} jam ${jam} WIB.`
        };
      }
    }

    const selectedTable = candidateTables[0];
    const pelangganRes = await runQuery(
      "INSERT INTO pelanggan (no_whatsapp, nama_pengguna) VALUES (?, ?)",
      [noWa, nama]
    );

    const kodeReservasi = generateBookingCode();
    await runQuery(
      `
      INSERT INTO reservasi
        (kode_reservasi, id_pelanggan, nomor_meja, tanggal_kunjungan, jam_kehadiran, jumlah_tamu, paket_pilihan, catatan, status_reservasi, status_pembayaran, catatan_pembayaran)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Pending', 'Belum Bayar', '')
      `,
      [
        kodeReservasi,
        pelangganRes.id,
        selectedTable.nomor_meja,
        tanggal,
        jam,
        jumlahTamu,
        paket,
        catatan
      ]
    );

    await runQuery("COMMIT");

    return {
      ok: true,
      status: 201,
      data: {
        kode_reservasi: kodeReservasi,
        nama,
        no_whatsapp: noWa,
        nomor_meja: selectedTable.nomor_meja,
        level_area: selectedTable.level_area,
        tanggal_kunjungan: tanggal,
        jam_kehadiran: jam,
        jumlah_tamu: jumlahTamu,
        paket_pilihan: paket,
        status_reservasi: "Pending",
        status_pembayaran: "Belum Bayar"
      }
    };
  } catch (err) {
    await runQuery("ROLLBACK").catch(() => {});
    throw err;
  }
}

module.exports = { createReservation, validateSchedule };