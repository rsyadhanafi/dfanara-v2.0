const state = {
  config: {
    wa_number: "62811661597",
    maps_url: "https://maps.google.com/?q=D'Fanara+Coffee+Shop+%26+Resto+Bukit+Gado-gado+Padang"
  },
  menu: [],
  category: "Semua",
  step: 1,
  area: "",
  party: 2,
  date: "",
  time: "",
  pickedMenu: "",
  calendarDate: new Date()
};

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function rupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(Number(value) || 0);
}

function localDateString(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

async function loadConfig() {
  try {
    const res = await fetch("/api/config");
    const json = await res.json();
    if (!json.ok) return;
    state.config = json;
    document.getElementById("alamatText").textContent = json.alamat;
    document.getElementById("footerAddress").textContent = json.alamat;
    document.getElementById("jamText").textContent = json.jam_operasional;
    document.getElementById("mapsLink").href = json.maps_url;
    document.getElementById("footerMapsLink").href = json.maps_url;
    document.getElementById("waFooterBtn").href =
      `https://wa.me/${json.wa_number}?text=${encodeURIComponent("Halo Admin D'Fanara, saya ingin bertanya seputar reservasi.")}`;
  } catch (error) {
    console.warn("Konfigurasi tidak dapat dimuat:", error);
  }
}

function setupDrawer() {
  const drawer = document.getElementById("drawer");
  const scrim = document.getElementById("drawerScrim");
  const open = document.getElementById("openDrawer");
  const close = document.getElementById("closeDrawer");

  function setDrawer(opened) {
    drawer.classList.toggle("open", opened);
    scrim.classList.toggle("open", opened);
    drawer.setAttribute("aria-hidden", String(!opened));
    open.setAttribute("aria-expanded", String(opened));
  }

  open.addEventListener("click", () => setDrawer(true));
  close.addEventListener("click", () => setDrawer(false));
  scrim.addEventListener("click", () => setDrawer(false));
  drawer.querySelectorAll("a[href^='#']").forEach((link) => {
    link.addEventListener("click", () => setDrawer(false));
  });
}

function setupSideDots() {
  const dots = [...document.querySelectorAll(".side-dots a")];
  const sections = dots
    .map((dot) => document.querySelector(dot.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      dots.forEach((dot) => {
        dot.classList.toggle("active", dot.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-40% 0px -55%", threshold: 0 });

  sections.forEach((section) => observer.observe(section));
}

function setupSpaceCarousel() {
  const areas = [
    { name: "Level 1", text: "Ground floor dining", capacity: "10 meja" },
    { name: "Level 2", text: "Cafe seating & concrete tables", capacity: "11 meja" },
    { name: "Level 3", text: "Elevated dining room", capacity: "9 meja" },
    { name: "Level 4", text: "Spacious indoor gathering", capacity: "23 meja" },
    { name: "Level 5", text: "View-side dining & lounge", capacity: "18 meja" },
    { name: "Meeting Room", text: "Indoor VIP room", capacity: "10-30 orang" }
  ];
  const track = document.getElementById("spaceTrack");
  track.innerHTML = areas.map((area, index) => `
    <article class="space-card" data-area="${escapeHtml(area.name)}">
      <div class="space-card-art area-${index + 1}">
        <span>${String(index + 1).padStart(2, "0")}</span>
      </div>
      <div class="space-card-info">
        <h3>${escapeHtml(area.name)}</h3>
        <p>${escapeHtml(area.text)}</p>
        <strong>${escapeHtml(area.capacity)}</strong>
      </div>
    </article>
  `).join("");

  document.getElementById("spacePrev").addEventListener("click", () => {
    track.scrollBy({ left: -280, behavior: "smooth" });
  });
  document.getElementById("spaceNext").addEventListener("click", () => {
    track.scrollBy({ left: 280, behavior: "smooth" });
  });
  track.querySelectorAll(".space-card").forEach((card) => {
    card.addEventListener("click", () => openReservation(card.dataset.area));
  });
}

async function loadMenu() {
  const list = document.getElementById("menuList");
  try {
    const res = await fetch("/api/menu");
    const json = await res.json();
    if (!json.ok) throw new Error(json.message || "Menu tidak tersedia");
    state.menu = json.data;
    renderCategories();
    renderMenu();
  } catch (error) {
    list.innerHTML = '<div class="loading-state">Gagal memuat menu. Silakan muat ulang halaman.</div>';
  }
}

function renderCategories() {
  const tabs = document.getElementById("menuCategoryTabs");
  const prioritized = ["Aneka Menu Pilihan", "Paket Nasi", "Paket Nasi dan Minuman", "Makanan Ringan", "Coffee", "Non Coffee", "Tea & Premium Tea", "Meeting Room", "Lunch - Dinner Package"];
  const present = [...new Set(state.menu.map((item) => item.kategori))];
  const categories = ["Semua", ...prioritized.filter((category) => present.includes(category)), ...present.filter((category) => !prioritized.includes(category))];
  tabs.innerHTML = categories.map((category) => `
    <button type="button" role="tab" aria-selected="${category === state.category}" class="${category === state.category ? "active" : ""}" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>
  `).join("");
  tabs.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      state.category = button.dataset.category;
      renderCategories();
      renderMenu();
    });
  });
}

function renderMenu() {
  const keyword = document.getElementById("menuSearch").value.trim().toLowerCase();
  const items = state.menu.filter((item) => {
    const categoryMatches = state.category === "Semua" || item.kategori === state.category;
    const haystack = `${item.nama} ${item.kategori} ${item.deskripsi || ""}`.toLowerCase();
    return categoryMatches && (!keyword || haystack.includes(keyword));
  });
  const list = document.getElementById("menuList");
  if (!items.length) {
    list.innerHTML = '<div class="loading-state">Tidak ada menu yang cocok.</div>';
    return;
  }
  list.innerHTML = items.map((item) => `
    <article class="menu-card">
      <div class="menu-card-number">${escapeHtml(item.id).toUpperCase()}</div>
      <div>
        <p class="menu-category">${escapeHtml(item.kategori)}</p>
        <h3>${escapeHtml(item.nama)}</h3>
        ${item.deskripsi ? `<p class="menu-description">${escapeHtml(item.deskripsi)}</p>` : '<p class="menu-description">Konfirmasi komposisi dan bahan utama kepada staf kami.</p>'}
        ${item.alergen?.length ? `<div class="allergen-badge">Alergen: ${escapeHtml(item.alergen.join(", "))}</div>` : '<div class="allergen-badge neutral">Alergen: konfirmasi admin</div>'}
      </div>
      <div class="menu-card-bottom">
        <strong>${rupiah(item.harga)}${item.satuan ? ` / ${escapeHtml(item.satuan)}` : ""}</strong>
        <button type="button" data-pick-menu="${escapeHtml(item.nama)}">Pilih</button>
      </div>
    </article>
  `).join("");
  list.querySelectorAll("[data-pick-menu]").forEach((button) => {
    button.addEventListener("click", () => openReservation("", button.dataset.pickMenu));
  });
}

function setupReservationModal() {
  document.querySelectorAll("[data-open-reservation]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      openReservation();
    });
  });
  document.querySelectorAll("[data-close-reservation]").forEach((button) => {
    button.addEventListener("click", closeReservation);
  });
  document.getElementById("wizardBack").addEventListener("click", previousStep);
  document.getElementById("wizardNext").addEventListener("click", nextStep);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeReservation();
  });
  document.getElementById("menuSearch").addEventListener("input", renderMenu);

  renderAreaOptions();
  renderPartyOptions();
  setupCalendar();
}

function openReservation(area = "", pickedMenu = "") {
  state.step = 1;
  state.area = area || "";
  state.time = "";
  state.date = "";
  state.pickedMenu = pickedMenu || "";
  document.getElementById("bookingTicket").className = "booking-ticket";
  document.getElementById("bookingTicket").innerHTML = "";
  document.getElementById("reservationFlow").style.display = "";
  document.body.classList.add("modal-open");
  const modal = document.getElementById("reservationModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  if (pickedMenu) {
    document.getElementById("reservationNote").dataset.pickedMenu = pickedMenu;
  }
  if (area) state.step = 2;
  renderAreaOptions();
  renderWizard();
  document.querySelector(".modal-close").focus();
}

function closeReservation() {
  const modal = document.getElementById("reservationModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function renderAreaOptions() {
  const areas = ["Level 1", "Level 2", "Level 3", "Level 4", "Level 5", "Meeting Room"];
  document.getElementById("areaOptions").innerHTML = areas.map((area, index) => `
    <button type="button" class="area-option ${state.area === area ? "selected" : ""}" data-area="${escapeHtml(area)}">
      <span>${String(index + 1).padStart(2, "0")}</span>
      <strong>${escapeHtml(area)}</strong>
      <i aria-hidden="true">&rarr;</i>
    </button>
  `).join("");
  document.querySelectorAll(".area-option").forEach((button) => {
    button.addEventListener("click", () => {
      state.area = button.dataset.area;
      renderAreaOptions();
    });
  });
}

function renderPartyOptions() {
  const sizes = [2, 4, 6, 8, 10, 12, 15, 20, 25, 30];
  document.getElementById("partyGrid").innerHTML = sizes.map((size) => `
    <button type="button" class="party-option ${state.party === size ? "selected" : ""}" data-party="${size}">
      <strong>${size}</strong>
      <span>orang</span>
    </button>
  `).join("");
  document.querySelectorAll(".party-option").forEach((button) => {
    button.addEventListener("click", () => {
      state.party = Number(button.dataset.party);
      renderPartyOptions();
    });
  });
}

function setupCalendar() {
  const today = new Date();
  state.calendarDate = new Date(today.getFullYear(), today.getMonth(), 1);
  document.getElementById("calendarPrev").addEventListener("click", () => {
    const firstNextMonth = new Date(state.calendarDate.getFullYear(), state.calendarDate.getMonth() - 1, 1);
    if (firstNextMonth >= new Date(today.getFullYear(), today.getMonth(), 1)) {
      state.calendarDate = firstNextMonth;
      renderCalendar();
    }
  });
  document.getElementById("calendarNext").addEventListener("click", () => {
    state.calendarDate = new Date(state.calendarDate.getFullYear(), state.calendarDate.getMonth() + 1, 1);
    renderCalendar();
  });
  renderCalendar();
}

function renderCalendar() {
  const calendar = document.getElementById("calendarGrid");
  const monthLabel = document.getElementById("calendarMonth");
  const year = state.calendarDate.getFullYear();
  const month = state.calendarDate.getMonth();
  monthLabel.textContent = new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric" }).format(state.calendarDate);

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let html = "";
  for (let i = 0; i < firstDay; i++) html += '<span class="calendar-empty"></span>';
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dateString = localDateString(date);
    const disabled = date < today;
    html += `<button type="button" class="calendar-day ${state.date === dateString ? "selected" : ""}" data-date="${dateString}" ${disabled ? "disabled" : ""}>${day}</button>`;
  }
  calendar.innerHTML = html;
  calendar.querySelectorAll(".calendar-day").forEach((button) => {
    button.addEventListener("click", () => {
      state.date = button.dataset.date;
      renderCalendar();
      renderTimeSlots();
    });
  });
  const prevDisabled = year === today.getFullYear() && month === today.getMonth();
  document.getElementById("calendarPrev").disabled = prevDisabled;
}

function renderWizard() {
  const titles = ["Pilih area Anda", "Berapa orang?", "Pilih tanggal", "Konfirmasi kunjungan"];
  const leads = [
    "Di lantai mana Anda ingin menikmati D'Fanara?",
    "Ukuran rombongan menentukan meja yang kami alokasikan.",
    "Tanggal kunjungan akan dicek dengan kapasitas meja.",
    "Pilih waktu, lengkapi data, lalu buat tiket digital."
  ];
  document.getElementById("reservationTitle").textContent = titles[state.step - 1];
  document.getElementById("reservationLead").textContent = leads[state.step - 1];
  document.getElementById("progressLabel").textContent = `${state.step} / 4`;
  document.getElementById("progressBar").style.width = `${state.step * 25}%`;
  document.querySelectorAll(".wizard-step").forEach((step) => {
    step.classList.toggle("active", Number(step.dataset.step) === state.step);
  });
  document.getElementById("wizardBack").style.visibility = state.step === 1 ? "hidden" : "visible";
  document.getElementById("wizardNext").textContent = state.step === 4 ? "Buat Reservasi" : "Lanjut";
  if (state.step === 3) renderCalendar();
  if (state.step === 4) renderTimeSlots();
}

function previousStep() {
  if (state.step > 1) {
    state.step--;
    renderWizard();
  }
}

function nextStep() {
  if (state.step === 1 && !state.area) {
    showModalMessage("Pilih satu area atau lantai terlebih dahulu.");
    return;
  }
  if (state.step === 3 && !state.date) {
    showModalMessage("Pilih tanggal kunjungan terlebih dahulu.");
    return;
  }
  if (state.step < 4) {
    state.step++;
    renderWizard();
    return;
  }
  submitReservation();
}

function showModalMessage(message) {
  const lead = document.getElementById("reservationLead");
  lead.textContent = message;
  lead.classList.add("modal-error");
  setTimeout(() => {
    lead.textContent = ["Di lantai mana Anda ingin menikmati D'Fanara?", "Ukuran rombongan menentukan meja yang kami alokasikan.", "Tanggal kunjungan akan dicek dengan kapasitas meja.", "Pilih waktu, lengkapi data, lalu buat tiket digital."][state.step - 1];
    lead.classList.remove("modal-error");
  }, 2200);
}

async function renderTimeSlots() {
  if (!state.date) return;
  const container = document.getElementById("timeSlots");
  const summary = document.getElementById("availabilitySummary");
  const date = new Date(`${state.date}T12:00:00`);
  const weekend = date.getDay() === 0 || date.getDay() === 6;
  const closingHour = weekend ? 23 : 22;
  const slots = [];
  for (let hour = 11; hour <= closingHour - 1; hour++) {
    slots.push(`${String(hour).padStart(2, "0")}:00`);
    slots.push(`${String(hour).padStart(2, "0")}:30`);
  }

  const now = new Date();
  const todayString = localDateString(now);
  container.innerHTML = slots.map((slot) => {
    const [hour, minute] = slot.split(":").map(Number);
    const passed = state.date === todayString &&
      (hour * 60 + minute <= now.getHours() * 60 + now.getMinutes());
    return `<button type="button" class="time-option ${state.time === slot ? "selected" : ""}" data-time="${slot}" ${passed ? "disabled" : ""}>${slot}<span>${passed ? "Lewat" : "Memeriksa"}</span></button>`;
  }).join("");

  const checks = slots.map(async (slot) => {
    const button = container.querySelector(`[data-time="${slot}"]`);
    if (!button || button.disabled) return;
    try {
      const params = new URLSearchParams({
        tanggal: state.date,
        jam: slot,
        level_area: state.area
      });
      const res = await fetch(`/api/tables/availability?${params}`);
      const json = await res.json();
      const available = json.ok
        ? json.data.filter((table) => table.tersedia === 1 && table.kapasitas_maksimal >= state.party)
        : [];
      if (!available.length) {
        button.disabled = true;
        button.classList.add("full");
        button.querySelector("span").textContent = "Full";
      } else {
        button.querySelector("span").textContent = `${available.length} meja`;
        button.addEventListener("click", () => {
          state.time = slot;
          container.querySelectorAll(".time-option").forEach((item) => item.classList.remove("selected"));
          button.classList.add("selected");
          summary.textContent = `${available.length} meja tersedia untuk ${state.party} orang pada ${slot} WIB.`;
          summary.className = "availability-summary available";
        });
      }
    } catch (error) {
      button.querySelector("span").textContent = "Cek ulang";
    }
  });

  await Promise.all(checks);
  if (!state.time) {
    summary.textContent = weekend
      ? "Jam operasional akhir pekan: 11:00 - 23:00 WIB."
      : "Jam operasional hari kerja: 11:00 - 22:00 WIB.";
  }
}

async function submitReservation() {
  const name = document.getElementById("reservationName").value.trim();
  const phone = document.getElementById("reservationPhone").value.trim();
  const noteInput = document.getElementById("reservationNote");
  if (name.length < 2) {
    showModalMessage("Masukkan nama pemesan minimal 2 karakter.");
    return;
  }
  if (!/^0?\d{9,13}$/.test(phone.replace(/[^0-9]/g, ""))) {
    showModalMessage("Masukkan nomor WhatsApp yang valid.");
    return;
  }
  if (!state.time) {
    showModalMessage("Pilih slot waktu yang masih tersedia.");
    return;
  }

  const button = document.getElementById("wizardNext");
  button.disabled = true;
  button.textContent = "Memproses...";
  const noteParts = [];
  if (noteInput.dataset.pickedMenu) noteParts.push(`Pilihan menu: ${noteInput.dataset.pickedMenu}`);
  if (noteInput.value.trim()) noteParts.push(noteInput.value.trim());

  const payload = {
    nama: name,
    no_whatsapp: phone,
    tanggal_kunjungan: state.date,
    jam_kehadiran: state.time,
    jumlah_tamu: state.party,
    level_area: state.area,
    nomor_meja: "",
    paket_pilihan: state.pickedMenu || "-",
    catatan: noteParts.join(" | ")
  };

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "reserve", payload })
    });
    const json = await res.json();
    if (!res.ok || !json.ok) {
      showModalMessage(json.message || "Reservasi gagal diproses.");
      await renderTimeSlots();
      return;
    }
    renderBookingTicket(json.data);
  } catch (error) {
    showModalMessage("Tidak dapat terhubung ke server.");
  } finally {
    button.disabled = false;
    button.textContent = "Buat Reservasi";
  }
}

function renderBookingTicket(data) {
  document.getElementById("reservationFlow").style.display = "none";
  const ticket = document.getElementById("bookingTicket");
  const waText = encodeURIComponent(
    `Halo Admin D'Fanara, saya sudah membuat reservasi.\nKode: ${data.kode_reservasi}\nNama: ${data.nama}\nMeja: ${data.level_area} (${data.nomor_meja})\nJadwal: ${data.tanggal_kunjungan} pukul ${data.jam_kehadiran} WIB`
  );
  ticket.className = "booking-ticket open";
  ticket.innerHTML = `
    <p class="ticket-kicker">Reservation confirmed</p>
    <h2>${escapeHtml(data.kode_reservasi)}</h2>
    <div class="ticket-rule"></div>
    <div class="ticket-details">
      <div><span>Guest</span><strong>${escapeHtml(data.nama)}</strong></div>
      <div><span>Party</span><strong>${data.jumlah_tamu} orang</strong></div>
      <div><span>Table</span><strong>${escapeHtml(data.level_area)} &middot; ${escapeHtml(data.nomor_meja)}</strong></div>
      <div><span>Arrival</span><strong>${escapeHtml(data.tanggal_kunjungan)} &middot; ${escapeHtml(data.jam_kehadiran)} WIB</strong></div>
    </div>
    <div class="ticket-actions">
      <a href="https://wa.me/${state.config.wa_number}?text=${waText}" target="_blank" rel="noopener noreferrer">Konfirmasi WhatsApp</a>
      <a href="${escapeHtml(state.config.maps_url)}" target="_blank" rel="noopener noreferrer">Petunjuk Arah</a>
    </div>
  `;
}

async function initialize() {
  setupDrawer();
  setupSideDots();
  setupSpaceCarousel();
  setupReservationModal();
  await loadConfig();
  await loadMenu();
}

initialize();
