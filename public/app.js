const nowInit = new Date();
const state = {
  calYear: nowInit.getFullYear(),
  calMonth: nowInit.getMonth(),
  config: {
    wa_number: "62811661597",
    maps_url: "https://maps.google.com/?q=D'Fanara+Coffee+Shop+%26+Resto+Bukit+Gado-gado+Padang",
    no_show_tolerance_min: 15
  },
  menu: [],
  section: "menu",
  category: "Semua",
  step: 1,
  area: "Level 1",
  party: 2,
  date: "",
  time: "",
  table: "",
  pickedMenu: "",
  availableTables: []
};

const AREAS = [
  { name: "Level 1", text: "Area lantai dasar dekat kasir & bar", capacity: "10 meja", image: "images/area-level-1.webp" },
  { name: "Level 2", text: "Area santai & meja beton", capacity: "11 meja", image: "images/area-level-2.webp" },
  { name: "Level 3", text: "Area makan bertingkat", capacity: "9 meja", image: "images/area-level-3.webp" },
  { name: "Level 4", text: "Ruang kumpul luas indoor/semi-outdoor", capacity: "23 meja", image: "images/area-level-4.webp" },
  { name: "Level 5", text: "Area pemandangan lepas & lounge", capacity: "18 meja", image: "images/area-level-5.webp" },
  { name: "Meeting Room", text: "Ruang VIP privat ber-AC", capacity: "10–30 orang", image: "images/area-meeting-room.webp" }
];

const Menu_Groups = {
  "Aneka Menu Pilihan": "D'Fanara Signature",
  "Paket Nasi": "Combo Meal",
  "Paket Nasi dan Minuman": "Combo Meal",
  "A La Carte": "A La Carte",
  "Makanan Ringan": "Snack & Dessert",
  "Dessert": "Snack & Dessert",
  "Coffee": "Beverages",
  "Non Coffee": "Beverages",
  "Tea & Premium Tea": "Beverages",
  "Soft Drink & Mocktails": "Beverages",
  "Smoothies, Juice & Float": "Beverages",
  "Air Mineral & Es Kristal": "Beverages"
};

const Package_Categories = [
  "Meeting Room",
  "Lunch - Dinner Package",
  "Event Package"
];

function getItemSection(rawCategory) {
  return Package_Categories.includes(rawCategory) ? "paket" : "menu";
}

function getDisplayGroup(rawCategory) {
  if (Package_Categories.includes(rawCategory)) return rawCategory;
  return Menu_Groups[rawCategory] || rawCategory;
}

function slugifyGroup(name) {
  return String(name || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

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

function formatReadableDate(dateStr) {
  if (!dateStr) return "-";
  const date = new Date(`${dateStr}T12:00:00`);
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(date);
}

function formatWaDisplay(number) {
  const digits = String(number || "").replace(/[^0-9]/g, "");
  if (digits.startsWith("62")) return "0" + digits.slice(2);
  return digits;
}

async function loadConfig() {
  try {
    const res = await fetch("/api/config");
    const json = await res.json();
    if (!json.ok) return;
    state.config = { ...state.config, ...json };

    const alamat = json.alamat;
    const jam = json.jam_operasional;
    const mapsUrl = json.maps_url || state.config.maps_url;
    const waNumber = json.wa_number || state.config.wa_number;
    const waText = encodeURIComponent("Halo Admin D'Fanara, saya ingin bertanya seputar reservasi.");
    const waHref = `https://wa.me/${waNumber}?text=${waText}`;

    ["alamatText", "overviewAddress", "footerAddress"].forEach((id) => {
      const el = document.getElementById(id);
      if (el && alamat) el.textContent = alamat;
    });

    const jamText = document.getElementById("jamText");
    const footerHours = document.getElementById("footerHours");
    const overviewHours = document.getElementById("overviewHours");
    if (jamText && jam) jamText.textContent = jam;
    if (footerHours && jam) footerHours.textContent = jam;
    if (overviewHours && jam) overviewHours.textContent = jam.replace(" | ", "\n");

    const toleranceText = document.getElementById("toleranceText");
    if (toleranceText) {
      toleranceText.textContent = `Toleransi keterlambatan reservasi: ${state.config.no_show_tolerance_min} menit dari jam kehadiran.`;
    }

    ["mapsLink", "footerMapsLink"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = mapsUrl;
    });

    ["waHeroBtn", "waFooterBtn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = waHref;
    });

    const waOverview = document.getElementById("waOverviewLink");
    if (waOverview) {
      waOverview.href = waHref;
      waOverview.textContent = formatWaDisplay(waNumber);
    }
  } catch (err) {
    console.warn("Konfigurasi tidak dapat dimuat:", err);
  }
}

function setupHeaderAndDrawer() {
  const header = document.getElementById("siteHeader");
  const drawer = document.getElementById("drawer");
  const scrim = document.getElementById("drawerScrim");
  const openBtn = document.getElementById("openDrawer");
  const closeBtn = document.getElementById("closeDrawer");

  function syncHeader() {
    header.classList.toggle("scrolled", window.scrollY > 40);
  }
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  function setDrawer(opened) {
    drawer.classList.toggle("open", opened);
    scrim.classList.toggle("open", opened);
    drawer.setAttribute("aria-hidden", String(!opened));
    openBtn.setAttribute("aria-expanded", String(opened));
  }

  openBtn.addEventListener("click", () => setDrawer(true));
  closeBtn.addEventListener("click", () => setDrawer(false));
  scrim.addEventListener("click", () => setDrawer(false));
  drawer.querySelectorAll("a[href^='#'], [data-open-reservation]").forEach((el) => {
    el.addEventListener("click", () => setDrawer(false));
  });
}

function setupSpaceCarousel() {
  const track = document.getElementById("spaceTrack");
  track.innerHTML = AREAS.map((area) => `
    <article class="space-card" data-area="${escapeHtml(area.name)}">
      <div class="space-card-media">
        <img
          src="${escapeHtml(area.image)}"
          alt="${escapeHtml(area.name)} D'Fanara"
          width="800"
          height="600"
          loading="lazy"
          onerror="this.style.display='none'"
        />
      </div>
      <div class="space-card-info">
        <h3>${escapeHtml(area.name)}</h3>
        <p>${escapeHtml(area.text)}</p>
        <strong>${escapeHtml(area.capacity)}</strong>
      </div>
    </article>
  `).join("");

  document.getElementById("spacePrev").addEventListener("click", () => {
    track.scrollBy({ left: -304, behavior: "smooth" });
  });
  document.getElementById("spaceNext").addEventListener("click", () => {
    track.scrollBy({ left: 304, behavior: "smooth" });
  });
  track.querySelectorAll(".space-card").forEach((card) => {
    card.addEventListener("click", () => openReservation(card.dataset.area));
  });
}

function setupAllergenDrawer() {
  const toggle = document.getElementById("allergenToggle");
  const panel = document.getElementById("allergenPanel");
  const label = document.getElementById("allergenToggleLabel");
  toggle.addEventListener("click", () => {
    const isHidden = panel.hasAttribute("hidden");
    if (isHidden) {
      panel.removeAttribute("hidden");
      toggle.setAttribute("aria-expanded", "true");
      label.textContent = "Sembunyikan";
    } else {
      panel.setAttribute("hidden", "");
      toggle.setAttribute("aria-expanded", "false");
      label.textContent = "Tampilkan";
    }
  });
}

async function loadMenu() {
  const list = document.getElementById("menuList");
  try {
    const res = await fetch("/api/menu");
    const json = await res.json();
    if (!json.ok) throw new Error(json.message || "Menu tidak tersedia");
    state.menu = json.data || [];
    renderCategories();
    renderMenu();
  } catch (err) {
    list.innerHTML = '<div class="state-box">Gagal memuat katalog menu. Silakan muat ulang halaman.</div>';
  }
}

function setupSectionTabs() {
  const buttons = document.querySelectorAll(".section-switch-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextSection = btn.dataset.section;
      if (state.section === nextSection) return;
      state.section = nextSection;
      state.category = "";

      buttons.forEach((b) => {
        const isActive = b.dataset.section === state.section;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      const list = document.getElementById("menuList");
      if (list) list.scrollTop = 0;

      renderCategories();
      renderMenu();
    });
  });
}

function getOrderedGroups(items) {
  const prioritized =
    state.section === "menu"
      ? ["D'Fanara Signature", "Combo Meal", "A La Carte", "Snack & Dessert", "Beverages"]
      : ["Meeting Room", "Lunch - Dinner Package", "Event Package"];

  const present = [...new Set(items.map((item) => getDisplayGroup(item.kategori)))];
  return [
    ...prioritized.filter((g) => present.includes(g)),
    ...present.filter((g) => !prioritized.includes(g))
  ];
}

function renderCategories() {
  const tabs = document.getElementById("menuCategoryTabs");
  const sectionItems = state.menu.filter(
    (item) => getItemSection(item.kategori) === state.section
  );
  const groups = getOrderedGroups(sectionItems);

  if (!state.category || !groups.includes(state.category)) {
    state.category = groups[0] || "";
  }

  tabs.innerHTML = groups.map((group) => `
    <button
      type="button"
      role="tab"
      aria-selected="${group === state.category}"
      class="menu-tab ${group === state.category ? "active" : ""}"
      data-group="${escapeHtml(group)}"
    >${escapeHtml(group)}</button>
  `).join("");

  tabs.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.dataset.group;
      state.category = group;
      tabs.querySelectorAll("button").forEach((b) => {
        const isActive = b.dataset.group === group;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      const list = document.getElementById("menuList");
      const target = document.getElementById(`menu-group-${slugifyGroup(group)}`);
      if (!target || !list) return;

      if (window.innerWidth <= 820) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        const targetTop =
          target.getBoundingClientRect().top -
          list.getBoundingClientRect().top +
          list.scrollTop;
        list.scrollTo({
          top: Math.max(0, targetTop - 16),
          behavior: "smooth"
        });
      }
    });
  });
}

function showHoverPreview(item, event) {
  const box = document.getElementById("menuHoverPreview");
  const img = document.getElementById("menuHoverImg");
  const caption = document.getElementById("menuHoverCaption");
  if (!box || !img) return;

  caption.textContent = item.nama;
  img.onerror = () => box.classList.remove("show");
  img.onload = () => {
    box.classList.add("show");
    box.setAttribute("aria-hidden", "false");
  };
  img.alt = item.nama;
  img.src = item.gambar_url || `/images/menu/${item.id}.webp`;
  moveHoverPreview(event);
}

function moveHoverPreview(event) {
  const box = document.getElementById("menuHoverPreview");
  if (!box) return;
  const offset = 18;
  const boxW = box.offsetWidth || 210;
  const boxH = box.offsetHeight || 240;

  let x = event.clientX + offset;
  let y = event.clientY + offset;
  if (x + boxW > window.innerWidth - 12) x = event.clientX - boxW - offset;
  if (y + boxH > window.innerHeight - 12) y = event.clientY - boxH - offset;

  box.style.left = `${x}px`;
  box.style.top = `${y}px`;
}

function hideHoverPreview() {
  const box = document.getElementById("menuHoverPreview");
  if (!box) return;
  box.classList.remove("show");
  box.setAttribute("aria-hidden", "true");
}

function renderMenu() {
  const keyword = document.getElementById("menuSearch").value.trim().toLowerCase();
  const filtered = state.menu.filter((item) => {
    const matchSection = getItemSection(item.kategori) === state.section;
    const displayGroup = getDisplayGroup(item.kategori);
    const haystack = `${item.nama} ${item.kategori} ${displayGroup} ${item.deskripsi || ""}`.toLowerCase();
    return matchSection && (!keyword || haystack.includes(keyword));
  });

  const list = document.getElementById("menuList");
  if (!filtered.length) {
    list.innerHTML = '<div class="state-box">Tidak ada menu yang cocok dengan pencarian Anda.</div>';
    return;
  }

  const groups = getOrderedGroups(filtered);
  list.innerHTML = groups.map((group) => {
    const groupItems = filtered.filter((item) => getDisplayGroup(item.kategori) === group);
    const cards = groupItems.map((item) => {
      const hasAllergen = Array.isArray(item.alergen) && item.alergen.length > 0;
      const allergenInline = hasAllergen
        ? item.alergen.map((code) => `<span class="allergen-inline">(${escapeHtml(code)})</span>`).join(" ")
        : "";
      const allergenFallback = hasAllergen
        ? ""
        : '<span class="allergen-note-inline">&middot; Konfirmasi alergen ke staf</span>';
      const descMarkup = item.deskripsi
        ? `<p class="menu-item-desc">${escapeHtml(item.deskripsi)}</p>`
        : "";
      const subLabel =
        item.kategori !== group
          ? `<span class="menu-cat-label">${escapeHtml(item.kategori)}</span>`
          : "";

      return `
        <article class="menu-item">
          <div class="menu-item-head">
            <div class="menu-item-title-wrap">
              <h4 class="menu-item-name" data-preview-id="${escapeHtml(item.id)}">
                ${escapeHtml(item.nama)}${allergenInline ? ` ${allergenInline}` : ""}
              </h4>
            </div>
            <strong class="menu-item-price">${rupiah(item.harga)}${item.satuan ? ` / ${escapeHtml(item.satuan)}` : ""}</strong>
          </div>
          ${descMarkup}
          <div class="menu-item-foot">
            <div class="menu-row-meta">
              ${subLabel}
              ${allergenFallback}
            </div>
            <button type="button" class="btn-pick" data-pick-menu="${escapeHtml(item.nama)}">Pilih</button>
          </div>
        </article>
      `;
    }).join("");

    return `
      <section class="menu-group-section" id="menu-group-${slugifyGroup(group)}">
        <h3 class="menu-group-heading">${escapeHtml(group)}</h3>
        <div class="menu-group-grid">${cards}</div>
      </section>
    `;
  }).join("");

  list.querySelectorAll("[data-preview-id]").forEach((el) => {
    el.addEventListener("mouseenter", (e) => {
      const item = state.menu.find((m) => m.id === el.dataset.previewId);
      if (item) showHoverPreview(item, e);
    });
    el.addEventListener("mousemove", moveHoverPreview);
    el.addEventListener("mouseleave", hideHoverPreview);
  });
}

const MONTH_NAMES_ID = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember"
];



function setupMenuPhotoModal() {
  document.querySelectorAll("[data-close-menu-photo]").forEach((btn) => {
    btn.addEventListener("click", closeMenuPhoto);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenuPhoto();
  });
}

function openMenuPhoto(item) {
  const modal = document.getElementById("menuPhotoModal");
  const img = document.getElementById("menuPhotoImg");
  const empty = document.getElementById("menuPhotoEmpty");
  const desc = document.getElementById("menuPhotoDesc");
  const meta = document.getElementById("menuPhotoMeta");
  const pickBtn = document.getElementById("menuPhotoPickBtn");

  document.getElementById("menuPhotoTitle").textContent = item.nama;
  document.getElementById("menuPhotoPrice").textContent =
    `${rupiah(item.harga)}${item.satuan ? ` / ${item.satuan}` : ""}`;

  if (item.deskripsi) {
    desc.textContent = item.deskripsi;
    desc.hidden = false;
  } else {
    desc.hidden = true;
  }

  const hasAllergen = Array.isArray(item.alergen) && item.alergen.length > 0;
  meta.textContent = hasAllergen
    ? `Alergen / Diet: ${item.alergen.map((c) => `(${c})`).join(" ")}`
    : "Konfirmasi alergen ke staf";

  img.hidden = false;
  empty.hidden = true;
  img.onerror = () => {
    img.hidden = true;
    empty.hidden = false;
  };
  img.alt = item.nama;
  img.src = item.gambar_url || `/images/menu/${item.id}.webp`;

  pickBtn.onclick = () => {
    closeMenuPhoto();
    openReservation("", item.nama);
  };

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeMenuPhoto() {
  const modal = document.getElementById("menuPhotoModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function renderCalendar() {
  const monthLabel = document.getElementById("calMonthLabel");
  const grid = document.getElementById("calDaysGrid");
  const prevBtn = document.getElementById("calPrevBtn");
  const dateInput = document.getElementById("resDateInput");
  if (!monthLabel || !grid) return;

  const today = new Date();
  const todayStr = localDateString(today);
  const firstDay = new Date(state.calYear, state.calMonth, 1);
  const startWeekday = firstDay.getDay();
  const daysInMonth = new Date(state.calYear, state.calMonth + 1, 0).getDate();
  const daysInPrevMonth = new Date(state.calYear, state.calMonth, 0).getDate();

  monthLabel.textContent = `${MONTH_NAMES_ID[state.calMonth]} ${state.calYear}`;

  const isCurrentMonth =
    state.calYear === today.getFullYear() && state.calMonth === today.getMonth();
  prevBtn.style.visibility = isCurrentMonth ? "hidden" : "visible";

  const cells = [];

  for (let i = startWeekday - 1; i >= 0; i--) {
    const dayNum = daysInPrevMonth - i;
    cells.push(`<span class="cal-day outside" aria-hidden="true">${dayNum}</span>`);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const cellDate = new Date(state.calYear, state.calMonth, d);
    const dateStr = localDateString(cellDate);
    const isPast = dateStr < todayStr;
    const isSelected = dateStr === state.date;
    const classes = [
      "cal-day",
      isSelected ? "selected" : "",
      isPast ? "disabled" : ""
    ].filter(Boolean).join(" ");

    cells.push(`
      <button
        type="button"
        class="${classes}"
        data-date="${dateStr}"
        ${isPast ? "disabled" : ""}
        aria-pressed="${isSelected}"
      >${d}</button>
    `);
  }

  const totalCells = startWeekday + daysInMonth;
  const remainder = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
  for (let i = 1; i <= remainder; i++) {
    cells.push(`<span class="cal-day outside" aria-hidden="true">${i}</span>`);
  }

  grid.innerHTML = cells.join("");

  grid.querySelectorAll(".cal-day[data-date]:not([disabled])").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.date = btn.dataset.date;
      if (dateInput) dateInput.value = state.date;
      state.table = "";
      state.time = "";
      renderCalendar();
      loadTimeSummary();
    });
  });
}

function setupReservationModal() {
  document.querySelectorAll("[data-open-reservation]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openReservation();
    });
  });
  document.querySelectorAll("[data-close-reservation]").forEach((btn) => {
    btn.addEventListener("click", closeReservation);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeReservation();
  });

  document.getElementById("menuSearch").addEventListener("input", renderMenu);
  document.getElementById("wizardBack").addEventListener("click", previousStep);
  document.getElementById("wizardNext").addEventListener("click", nextStep);

  const areaSelect = document.getElementById("resAreaSelect");
  const partySelect = document.getElementById("resPartySelect");

  areaSelect.addEventListener("change", () => {
    state.area = areaSelect.value;
    state.table = "";
    state.time = "";
    checkMeetingRoomHint();
    loadTimeSummary();
  });

  partySelect.addEventListener("change", () => {
    state.party = Number(partySelect.value);
    state.table = "";
    checkMeetingRoomHint();
    loadTimeSummary();
  });

  document.getElementById("calPrevBtn").addEventListener("click", () => {
    state.calMonth -= 1;
    if (state.calMonth < 0) {
      state.calMonth = 11;
      state.calYear -= 1;
    }
    renderCalendar();
  });

  document.getElementById("calNextBtn").addEventListener("click", () => {
    state.calMonth += 1;
    if (state.calMonth > 11) {
      state.calMonth = 0;
      state.calYear += 1;
    }
    renderCalendar();
  });
}

function checkMeetingRoomHint() {
  if (state.area === "Meeting Room" && state.party < 10) {
    showFeedback("Catatan: Meeting Room VIP direkomendasikan untuk 10–30 orang.");
  } else {
    clearFeedback();
  }
}

function showFeedback(message) {
  const el = document.getElementById("reservationFeedback");
  el.textContent = message;
  el.classList.add("show");
}

function clearFeedback() {
  const el = document.getElementById("reservationFeedback");
  el.textContent = "";
  el.classList.remove("show");
}

function openReservation(area = "", pickedMenu = "") {
  const todayStr = localDateString(new Date());
  state.step = 1;
  state.area = area || "Level 1";
  state.party = state.area === "Meeting Room" ? 10 : 2;
  state.date = state.date && state.date >= todayStr ? state.date : todayStr;
  state.time = "";
  state.table = "";
  state.pickedMenu = pickedMenu || "";

  document.getElementById("resAreaSelect").value = state.area;
  document.getElementById("resPartySelect").value = String(state.party);

  const dateInput = document.getElementById("resDateInput");
  dateInput.value = state.date;
  const [y, m] = state.date.split("-").map(Number);
  state.calYear = y;
  state.calMonth = m - 1;
  renderCalendar();

  const noteInput = document.getElementById("reservationNote");
  if (noteInput) noteInput.dataset.pickedMenu = state.pickedMenu;

  document.getElementById("reservationFlow").style.display = "";
  const ticket = document.getElementById("bookingTicket");
  ticket.className = "booking-ticket";
  ticket.innerHTML = "";
  clearFeedback();

  const modal = document.getElementById("reservationModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  renderStep();
  loadTimeSummary();
}

function closeReservation() {
  const modal = document.getElementById("reservationModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function renderStep() {
  const titles = {
    1: "Pilih jadwal & meja",
    2: "Lengkapi data pemesan",
    3: "Tiket reservasi"
  };
  document.getElementById("reservationTitle").textContent = titles[state.step] || "";
  document.querySelectorAll(".wizard-step").forEach((el) => {
    el.classList.toggle("active", Number(el.dataset.step) === state.step);
  });
  document.querySelectorAll(".stepper li").forEach((li) => {
    const idx = Number(li.dataset.indicator);
    li.classList.toggle("active", idx === state.step);
    li.classList.toggle("done", idx < state.step);
  });

  const backBtn = document.getElementById("wizardBack");
  const nextBtn = document.getElementById("wizardNext");
  backBtn.style.visibility = state.step === 1 ? "hidden" : "visible";
  nextBtn.textContent = state.step === 2 ? "Konfirmasi Reservasi" : "Lanjut";

  if (state.step === 2) {
    const mejaLabel = state.table ? `Meja ${state.table}` : `Meja otomatis di ${state.area}`;
    document.getElementById("bookingSummaryBanner").innerHTML = `
      <strong>${escapeHtml(mejaLabel)}</strong> &middot; ${state.party} orang &middot;
      ${escapeHtml(formatReadableDate(state.date))} pukul ${escapeHtml(state.time)} WIB
    `;
  }
}

async function loadTimeSummary() {
  const slotsContainer = document.getElementById("timeSlots");
  const floorContainer = document.getElementById("floorplanGrid");
  const tableInfo = document.getElementById("selectedTableInfo");

  if (!state.date) {
    slotsContainer.innerHTML = '<div class="state-inline">Pilih tanggal terlebih dahulu.</div>';
    return;
  }

  slotsContainer.innerHTML = '<div class="state-inline">Memuat slot waktu...</div>';
  floorContainer.innerHTML = '<div class="state-inline">Pilih slot waktu untuk memuat ketersediaan meja.</div>';
  tableInfo.textContent = "Belum ada meja dipilih (sistem akan memilihkan meja kosong otomatis jika dilewati).";

  try {
    const params = new URLSearchParams({
      tanggal: state.date,
      level_area: state.area,
      party: String(state.party)
    });
    const res = await fetch(`/api/tables/availability/summary?${params}`);
    const json = await res.json();
    if (!json.ok) throw new Error(json.message || "Gagal memuat slot waktu.");

    const now = new Date();
    const todayStr = localDateString(now);
    const nowMinutes = now.getHours() * 60 + now.getMinutes();

    slotsContainer.innerHTML = json.data.map((slot) => {
      const [h, m] = slot.jam.split(":").map(Number);
      const passed = state.date === todayStr && h * 60 + m <= nowMinutes;
      const disabled = passed || slot.tersedia === 0;
      const subText = passed ? "Lewat" : slot.tersedia === 0 ? "Penuh" : `${slot.tersedia} meja`;
      return `
        <button
          type="button"
          class="time-option ${state.time === slot.jam ? "selected" : ""}"
          data-time="${escapeHtml(slot.jam)}"
          ${disabled ? "disabled" : ""}
        >
          <strong>${escapeHtml(slot.jam)}</strong>
          <span>${subText}</span>
        </button>
      `;
    }).join("");

    slotsContainer.querySelectorAll(".time-option:not([disabled])").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.time = btn.dataset.time;
        state.table = "";
        slotsContainer.querySelectorAll(".time-option").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        clearFeedback();
        loadFloorplan();
      });
    });
  } catch (err) {
    slotsContainer.innerHTML = '<div class="state-inline">Gagal memuat slot waktu. Silakan coba lagi.</div>';
  }
}

async function loadFloorplan() {
  const grid = document.getElementById("floorplanGrid");
  const info = document.getElementById("selectedTableInfo");
  if (!state.date || !state.time) return;

  grid.innerHTML = '<div class="state-inline">Memuat denah meja...</div>';
  try {
    const params = new URLSearchParams({
      tanggal: state.date,
      jam: state.time,
      level_area: state.area
    });
    const res = await fetch(`/api/tables/availability?${params}`);
    const json = await res.json();
    if (!json.ok) throw new Error(json.message || "Gagal memuat denah meja.");

    state.availableTables = json.data || [];
    if (!state.availableTables.length) {
      grid.innerHTML = '<div class="state-inline">Tidak ada data meja di area ini.</div>';
      return;
    }

    grid.innerHTML = state.availableTables.map((t) => {
      const isMaintenance = t.status_kondisi === "Perbaikan";
      const isBooked = t.tersedia === 0 && !isMaintenance;
      const isTooSmall = t.kapasitas_maksimal < state.party;
      const disabled = isMaintenance || isBooked || isTooSmall;

      let statusClass = "available";
      let statusLabel = `${t.kapasitas_maksimal} kursi`;
      if (isMaintenance) {
        statusClass = "maintenance";
        statusLabel = "Perbaikan";
      } else if (isBooked) {
        statusClass = "booked";
        statusLabel = "Terisi";
      } else if (isTooSmall) {
        statusClass = "too-small";
        statusLabel = `Maks. ${t.kapasitas_maksimal}`;
      }
      if (state.table === t.nomor_meja) statusClass = "selected";

      return `
        <button
          type="button"
          class="table-seat ${statusClass}"
          data-table="${escapeHtml(t.nomor_meja)}"
          ${disabled ? "disabled" : ""}
        >
          <strong>${escapeHtml(t.nomor_meja)}</strong>
          <span>${escapeHtml(statusLabel)}</span>
        </button>
      `;
    }).join("");

    grid.querySelectorAll(".table-seat:not([disabled])").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.dataset.table;
        state.table = state.table === chosen ? "" : chosen;
        grid.querySelectorAll(".table-seat").forEach((b) => {
          b.classList.toggle("selected", b.dataset.table === state.table);
        });
        info.textContent = state.table
          ? `Meja dipilih: ${state.table} (${state.area}).`
          : "Belum ada meja dipilih (sistem akan memilihkan meja kosong otomatis jika dilewati).";
      });
    });
  } catch (err) {
    grid.innerHTML = '<div class="state-inline">Gagal memuat denah meja. Silakan coba lagi.</div>';
  }
}

function previousStep() {
  if (state.step > 1) {
    state.step--;
    clearFeedback();
    renderStep();
  }
}

function nextStep() {
  if (state.step === 1) {
    if (!state.date) {
      showFeedback("Pilih tanggal kunjungan terlebih dahulu.");
      return;
    }
    if (!state.time) {
      showFeedback("Pilih slot waktu yang masih tersedia.");
      return;
    }
    clearFeedback();
    state.step = 2;
    renderStep();
    return;
  }
  submitReservation();
}

async function submitReservation() {
  const name = document.getElementById("reservationName").value.trim();
  const phone = document.getElementById("reservationPhone").value.trim();
  const noteInput = document.getElementById("reservationNote");

  if (name.length < 2) {
    showFeedback("Masukkan nama lengkap minimal 2 karakter.");
    return;
  }
  if (!/^0?\d{9,14}$/.test(phone.replace(/[^0-9]/g, ""))) {
    showFeedback("Masukkan nomor WhatsApp yang valid.");
    return;
  }

  const nextBtn = document.getElementById("wizardNext");
  nextBtn.disabled = true;
  nextBtn.textContent = "Memproses...";

  const noteParts = [];
  if (noteInput?.dataset.pickedMenu) noteParts.push(`Pilihan menu: ${noteInput.dataset.pickedMenu}`);
  if (noteInput?.value.trim()) noteParts.push(noteInput.value.trim());

  const payload = {
    nama: name,
    no_whatsapp: phone,
    tanggal_kunjungan: state.date,
    jam_kehadiran: state.time,
    jumlah_tamu: state.party,
    level_area: state.area,
    nomor_meja: state.table || "",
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
      showFeedback(json.message || "Reservasi gagal diproses.");
      if (res.status === 409) {
        state.step = 1;
        state.table = "";
        renderStep();
        loadTimeSummary();
      }
      return;
    }
    clearFeedback();
    renderBookingTicket(json.data);
  } catch (err) {
    showFeedback("Tidak dapat terhubung ke server.");
  } finally {
    nextBtn.disabled = false;
    nextBtn.textContent = state.step === 2 ? "Konfirmasi Reservasi" : "Lanjut";
  }
}

function renderBookingTicket(data) {
  state.step = 3;
  document.getElementById("reservationFlow").style.display = "none";
  const ticket = document.getElementById("bookingTicket");
  const waText = encodeURIComponent(
    `Halo Admin D'Fanara, saya ingin konfirmasi reservasi ${data.kode_reservasi} atas nama ${data.nama} (${data.tanggal_kunjungan} pukul ${data.jam_kehadiran} WIB, ${data.level_area} - ${data.nomor_meja}).`
  );
  ticket.className = "booking-ticket open";
  ticket.innerHTML = `
    <p class="ticket-status">Reservasi Berhasil Dicatat</p>
    <h2>${escapeHtml(data.kode_reservasi)}</h2>
    <div class="ticket-rule"></div>
    <dl class="ticket-details">
      <div><dt>Nama</dt><dd>${escapeHtml(data.nama)}</dd></div>
      <div><dt>Jumlah Tamu</dt><dd>${escapeHtml(data.jumlah_tamu)} orang</dd></div>
      <div><dt>Area &amp; Meja</dt><dd>${escapeHtml(data.level_area)} &middot; ${escapeHtml(data.nomor_meja)}</dd></div>
      <div><dt>Jadwal</dt><dd>${escapeHtml(formatReadableDate(data.tanggal_kunjungan))} &middot; ${escapeHtml(data.jam_kehadiran)} WIB</dd></div>
      <div><dt>Status</dt><dd>${escapeHtml(data.status_reservasi)} &middot; ${escapeHtml(data.status_pembayaran || "Belum Bayar")}</dd></div>
    </dl>
    <p class="ticket-note">Mohon hadir maksimal ${state.config.no_show_tolerance_min} menit dari jam reservasi. Jika ada kendala atau perubahan jadwal, silakan hubungi admin melalui WhatsApp.</p>
    <div class="ticket-actions">
      <a class="btn btn-primary" href="https://wa.me/${escapeHtml(state.config.wa_number)}?text=${waText}" target="_blank" rel="noopener noreferrer">Konfirmasi WhatsApp</a>
      <a class="btn btn-secondary" href="${escapeHtml(state.config.maps_url)}" target="_blank" rel="noopener noreferrer">Petunjuk Arah</a>
    </div>
  `;
}

function setupHeroCrossfade() {
  const slides = Array.from(document.querySelectorAll(".hero-bg"));
  if (slides.length <= 1) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const INTERVAL_MS = 6000;
  let currentIndex = 0;
  let timerId = null;
  const brokenSet = new Set();

  slides.forEach((img, index) => {
    img.addEventListener("error", () => {
      brokenSet.add(index);
      if (index === currentIndex) nextSlide();
    });
  });

  function nextSlide() {
    if (brokenSet.size >= slides.length - 1) return;

    let nextIndex = (currentIndex + 1) % slides.length;
    let attempts = 0;
    while (brokenSet.has(nextIndex) && attempts < slides.length) {
      nextIndex = (nextIndex + 1) % slides.length;
      attempts++;
    }
    if (nextIndex === currentIndex) return;

    slides[currentIndex].classList.remove("is-active");
    slides[nextIndex].classList.add("is-active");
    currentIndex = nextIndex;
  }

  function start() {
    if (timerId !== null) return;
    timerId = window.setInterval(nextSlide, INTERVAL_MS);
  }

  function stop() {
    if (timerId === null) return;
    window.clearInterval(timerId);
    timerId = null;
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });

  start();
}

async function initialize() {
  setupHeroCrossfade();
  setupHeaderAndDrawer();
  setupSpaceCarousel();
  setupAllergenDrawer();
  setupSectionTabs();
  setupReservationModal();
  setupMenuPhotoModal();
  await loadConfig();
  await loadMenu();
}

initialize();