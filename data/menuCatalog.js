// Katalog Menu & Paket Digital D'Fanara Coffee Shop & Resto (Versi Final)
// Disusun dari: 1.1. Buku Menu Cafe D'Fanara (1).pdf + Data Paket Tervalidasi (Meeting, Lunch-Dinner, Event)
// Nomor WA Resmi: 0811661597 (62811661597)
// Jam Operasional: Senin - Jumat 11:00 - 22:00 | Sabtu - Minggu 11:00 - 23:00
// Catatan: Tag alergen & diet merupakan draf awal berdasarkan komposisi umum; wajib dikonfirmasi ulang oleh dapur.

const indoorVipRules = {
  kapasitas: "10-30 orang",
  durasi: "3 jam",
  fasilitas: ["AC", "Sound System", "Smart TV", "Karaoke", "Wifi"],
  ala_carte_min_order: [
    { rentang_tamu: "21-30 orang", min_order: 2000000, durasi: "3 jam" },
    { rentang_tamu: "16-20 orang", min_order: 1800000, durasi: "3 jam" },
    { rentang_tamu: "10-15 orang", min_order: 1500000, durasi: "3 jam" }
  ],
  kelebihan_jam_per_jam: 100000,
  sewa_ruangan_saja_per_jam: 250000
};

const menuCatalog = [
  // 1. ANEKA MENU PILIHAN
  { id: "amp-01", kategori: "Aneka Menu Pilihan", nama: "Nasi Goreng Seafood", harga: 36000, tersedia: true, alergen: ["HL", "E", "SF", "S"] },
  { id: "amp-02", kategori: "Aneka Menu Pilihan", nama: "Nasi Goreng Kampung", harga: 30000, tersedia: true, alergen: ["HL", "E", "S"] },
  { id: "amp-03", kategori: "Aneka Menu Pilihan", nama: "Spaghetti Carbonara", harga: 38000, tersedia: true, alergen: ["HL", "D", "E", "G"] },
  { id: "amp-04", kategori: "Aneka Menu Pilihan", nama: "Spaghetti Bolognese", harga: 38000, tersedia: true, alergen: ["HL", "D", "G"] },
  { id: "amp-05", kategori: "Aneka Menu Pilihan", nama: "Chicken Katsu Kentang Goreng", harga: 32000, tersedia: true, alergen: ["HL", "E", "G"] },
  { id: "amp-06", kategori: "Aneka Menu Pilihan", nama: "Beef Lasagna", harga: 34000, tersedia: true, alergen: ["HL", "D", "E", "G"] },
  { id: "amp-07", kategori: "Aneka Menu Pilihan", nama: "Macaroni Schotel", harga: 24000, tersedia: true, alergen: ["HL", "D", "E", "G"] },
  { id: "amp-08", kategori: "Aneka Menu Pilihan", nama: "Mie Goreng D'Fanara", harga: 34000, tersedia: true, alergen: ["HL", "E", "G", "S"] },
  { id: "amp-09", kategori: "Aneka Menu Pilihan", nama: "Kwetiau Goreng", harga: 28000, tersedia: true, alergen: ["HL", "E", "S"] },
  { id: "amp-10", kategori: "Aneka Menu Pilihan", nama: "Kwetiau Siram", harga: 28000, tersedia: true, alergen: ["HL", "E", "S"] },
  { id: "amp-11", kategori: "Aneka Menu Pilihan", nama: "Gado-Gado", harga: 26000, tersedia: true, alergen: ["HL", "VE", "DF", "E", "P", "S"] },

  // 2. PAKET NASI
  { id: "pn-01", kategori: "Paket Nasi", nama: "Nasi Iga Bakar", harga: 80000, tersedia: true, alergen: ["HL", "DF", "S"] },
  { id: "pn-02", kategori: "Paket Nasi", nama: "Nasi Sop Iga", harga: 80000, tersedia: true, alergen: ["HL", "DF", "GF"] },
  { id: "pn-03", kategori: "Paket Nasi", nama: "Nasi Ikan Kerapu Goreng", harga: 78000, tersedia: true, alergen: ["HL", "DF", "GF", "F"] },
  { id: "pn-04", kategori: "Paket Nasi", nama: "Nasi Udang Goreng", harga: 66000, tersedia: true, alergen: ["HL", "DF", "GF", "SF"] },
  { id: "pn-05", kategori: "Paket Nasi", nama: "Nasi Ayam Batokok Lado Hijau", harga: 33000, tersedia: true, alergen: ["HL", "DF", "GF"] },
  { id: "pn-06", kategori: "Paket Nasi", nama: "Nasi Pecal Ayam", harga: 33000, tersedia: true, alergen: ["HL", "DF", "P"] },
  { id: "pn-07", kategori: "Paket Nasi", nama: "Nasi Ayam Goreng Tepung", harga: 33000, tersedia: true, alergen: ["HL", "DF", "G"] },
  { id: "pn-08", kategori: "Paket Nasi", nama: "Nasi Ayam Rica-Rica", harga: 35000, tersedia: true, alergen: ["HL", "DF", "GF"] },
  { id: "pn-09", kategori: "Paket Nasi", nama: "Nasi Ayam Bakar Madu", harga: 35000, tersedia: true, alergen: ["HL", "DF", "S"] },
  { id: "pn-10", kategori: "Paket Nasi", nama: "Nasi Ayam Lada Hitam", harga: 37000, tersedia: true, alergen: ["HL", "DF", "S"] },
  { id: "pn-11", kategori: "Paket Nasi", nama: "Nasi Daun Jeruk, Ayam Tepung Sambal Matah", harga: 37000, tersedia: true, alergen: ["HL", "DF", "G"] },
  { id: "pn-12", kategori: "Paket Nasi", nama: "Nasi Sapi Lada Hitam", harga: 44000, tersedia: true, alergen: ["HL", "DF", "S"] },
  { id: "pn-13", kategori: "Paket Nasi", nama: "Nasi Ikan Nila Goreng Balado", harga: 35000, tersedia: true, alergen: ["HL", "DF", "GF", "F"] },
  { id: "pn-14", kategori: "Paket Nasi", nama: "Nasi Chicken Katsu", harga: 35000, tersedia: true, alergen: ["HL", "DF", "E", "G"] },
  { id: "pn-15", kategori: "Paket Nasi", nama: "Rice Bowl Ayam Asam Manis", harga: 39000, tersedia: true, alergen: ["HL", "DF", "G", "S"] },
  { id: "pn-16", kategori: "Paket Nasi", nama: "Rice Bowl Chicken Katsu", harga: 39000, tersedia: true, alergen: ["HL", "DF", "E", "G"] },
  { id: "pn-17", kategori: "Paket Nasi", nama: "Rice Bowl Ayam Lada Hitam", harga: 41000, tersedia: true, alergen: ["HL", "DF", "S"] },
  { id: "pn-18", kategori: "Paket Nasi", nama: "Nasi Ikan Dori Sambal Matah", harga: 41000, tersedia: true, alergen: ["HL", "DF", "G", "F"] },

  // 3. PAKET NASI DAN MINUMAN
  { id: "pnm-01", kategori: "Paket Nasi dan Minuman", nama: "Rice Bowl Ayam Asam Manis dan Teh Es", harga: 48000, tersedia: true, alergen: ["HL", "DF", "G", "S"] },
  { id: "pnm-02", kategori: "Paket Nasi dan Minuman", nama: "Rice Bowl Chicken Katsu dan Teh Es", harga: 48000, tersedia: true, alergen: ["HL", "DF", "E", "G"] },
  { id: "pnm-03", kategori: "Paket Nasi dan Minuman", nama: "Rice Bowl Ayam Lada Hitam dan Teh Es", harga: 50000, tersedia: true, alergen: ["HL", "DF", "S"] },
  { id: "pnm-04", kategori: "Paket Nasi dan Minuman", nama: "Nasi Ikan Dori Sambal Matah dan Teh Es", harga: 49000, tersedia: true, alergen: ["HL", "DF", "G", "F"] },

  // 4. A LA CARTE
  { id: "alc-01", kategori: "A La Carte", nama: "Nasi Putih", harga: 10000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },
  { id: "alc-02", kategori: "A La Carte", nama: "Iga Bakar", harga: 74000, tersedia: true, alergen: ["HL", "DF", "S"] },
  { id: "alc-03", kategori: "A La Carte", nama: "Sop Iga", harga: 72000, tersedia: true, alergen: ["HL", "DF", "GF"] },
  { id: "alc-04", kategori: "A La Carte", nama: "Ikan Kerapu Goreng", harga: 27000, satuan: "ons", tersedia: true, alergen: ["HL", "DF", "GF", "F"] },
  { id: "alc-05", kategori: "A La Carte", nama: "Udang Goreng", harga: 25000, satuan: "ons", tersedia: true, alergen: ["HL", "DF", "GF", "SF"] },
  { id: "alc-06", kategori: "A La Carte", nama: "Ayam Batokok Lado Hijau", harga: 23000, tersedia: true, alergen: ["HL", "DF", "GF"] },
  { id: "alc-07", kategori: "A La Carte", nama: "Pecal Ayam", harga: 23000, tersedia: true, alergen: ["HL", "DF", "P"] },
  { id: "alc-08", kategori: "A La Carte", nama: "Ayam Goreng Tepung", harga: 23000, tersedia: true, alergen: ["HL", "DF", "G"] },
  { id: "alc-09", kategori: "A La Carte", nama: "Ayam Rica-Rica", harga: 25000, tersedia: true, alergen: ["HL", "DF", "GF"] },
  { id: "alc-10", kategori: "A La Carte", nama: "Ayam Bakar Madu", harga: 25000, tersedia: true, alergen: ["HL", "DF", "S"] },
  { id: "alc-11", kategori: "A La Carte", nama: "Ayam Lada Hitam", harga: 27000, tersedia: true, alergen: ["HL", "DF", "S"] },
  { id: "alc-12", kategori: "A La Carte", nama: "Sapi Lada Hitam", harga: 34000, tersedia: true, alergen: ["HL", "DF", "S"] },
  { id: "alc-13", kategori: "A La Carte", nama: "Ikan Nila Goreng Balado", harga: 25000, tersedia: true, alergen: ["HL", "DF", "GF", "F"] },
  { id: "alc-14", kategori: "A La Carte", nama: "Chicken Katsu", harga: 25000, tersedia: true, alergen: ["HL", "DF", "E", "G"] },
  { id: "alc-15", kategori: "A La Carte", nama: "Telur Dadar", harga: 18000, tersedia: true, alergen: ["HL", "VE", "DF", "GF", "E"] },
  { id: "alc-16", kategori: "A La Carte", nama: "Telur Mata Sapi", harga: 8000, tersedia: true, alergen: ["HL", "VE", "DF", "GF", "E"] },
  { id: "alc-17", kategori: "A La Carte", nama: "Tom Yum Seafood", harga: 40000, tersedia: true, alergen: ["HL", "DF", "GF", "SF", "F"] },
  { id: "alc-18", kategori: "A La Carte", nama: "Sapo Tahu Seafood", harga: 34000, tersedia: true, alergen: ["HL", "DF", "SF", "S"] },
  { id: "alc-19", kategori: "A La Carte", nama: "Cap Cay Seafood", harga: 28000, tersedia: true, alergen: ["HL", "DF", "SF", "S"] },
  { id: "alc-20", kategori: "A La Carte", nama: "Cah Kangkung", harga: 20000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "S"] },
  { id: "alc-21", kategori: "A La Carte", nama: "Sambal Lado Hijau", harga: 5000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },
  { id: "alc-22", kategori: "A La Carte", nama: "Sambal Lado Merah", harga: 5000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },

  // 5. MAKANAN RINGAN
  { id: "mr-01", kategori: "Makanan Ringan", nama: "Ayam Popcorn Crunchy", harga: 22000, tersedia: true, alergen: ["HL", "DF", "G"] },
  { id: "mr-02", kategori: "Makanan Ringan", nama: "Roti Bakar Cokelat Keju", harga: 18000, tersedia: true, alergen: ["HL", "VE", "D", "E", "G"] },
  { id: "mr-03", kategori: "Makanan Ringan", nama: "Kentang Goreng", harga: 20000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF"] },
  { id: "mr-04", kategori: "Makanan Ringan", nama: "Nugget Stick Goreng (5 pcs)", harga: 20000, tersedia: true, alergen: ["HL", "DF", "G", "S"] },
  { id: "mr-05", kategori: "Makanan Ringan", nama: "Sosis Goreng", harga: 20000, tersedia: true, alergen: ["HL", "DF", "S"] },
  { id: "mr-06", kategori: "Makanan Ringan", nama: "Mix Fries (Kentang, Sosis dan Nugget)", harga: 32000, tersedia: true, alergen: ["HL", "DF", "G", "S"] },
  { id: "mr-07", kategori: "Makanan Ringan", nama: "Risoles Ayam (3 pcs)", harga: 22000, tersedia: true, alergen: ["HL", "D", "E", "G"] },
  { id: "mr-08", kategori: "Makanan Ringan", nama: "Pisang Crispy Cokelat Keju (3 pcs)", harga: 18000, tersedia: true, alergen: ["HL", "VE", "D", "G"] },
  { id: "mr-09", kategori: "Makanan Ringan", nama: "Dimsum Udang Ayam", harga: 28000, tersedia: true, alergen: ["HL", "DF", "G", "SF", "S"] },
  { id: "mr-10", kategori: "Makanan Ringan", nama: "Tempe Goreng (5 pcs)", harga: 18000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "S"] },
  { id: "mr-11", kategori: "Makanan Ringan", nama: "Pempek", harga: 22000, tersedia: true, alergen: ["HL", "DF", "E", "F"] },
  { id: "mr-12", kategori: "Makanan Ringan", nama: "Croffle (2 pcs)", harga: 22000, tersedia: true, alergen: ["HL", "VE", "D", "E", "G"] },
  { id: "mr-13", kategori: "Makanan Ringan", nama: "Croffle Topping Ice Cream (2 pcs)", harga: 30000, tersedia: true, alergen: ["HL", "VE", "D", "E", "G"] },
  { id: "mr-14", kategori: "Makanan Ringan", nama: "Waffle Original Topping Ice Cream", harga: 30000, tersedia: true, alergen: ["HL", "VE", "D", "E", "G"] },
  { id: "mr-15", kategori: "Makanan Ringan", nama: "Waffle Greentea Topping Ice Cream", harga: 32000, tersedia: true, alergen: ["HL", "VE", "D", "E", "G"] },
  { id: "mr-16", kategori: "Makanan Ringan", nama: "Waffle Cokelat Topping Ice Cream", harga: 32000, tersedia: true, alergen: ["HL", "VE", "D", "E", "G"] },
  { id: "mr-17", kategori: "Makanan Ringan", nama: "Indomie Rebus", harga: 22000, tersedia: true, alergen: ["HL", "E", "G", "S"] },
  { id: "mr-18", kategori: "Makanan Ringan", nama: "Indomie Goreng", harga: 22000, tersedia: true, alergen: ["HL", "E", "G", "S"] },
  { id: "mr-19", kategori: "Makanan Ringan", nama: "Indomie Goreng Jumbo Spicy", harga: 24000, tersedia: true, alergen: ["HL", "E", "G", "S"] },

  // 6. DESSERT (MAKANAN PENUTUP)
  { id: "des-01", kategori: "Dessert", nama: "Ice Cream (Coklat, Vanilla & Strawberry)", harga: 28000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "des-02", kategori: "Dessert", nama: "Aneka Puding", harga: 22000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "des-03", kategori: "Dessert", nama: "Brownies", harga: 18000, tersedia: true, alergen: ["HL", "VE", "D", "E", "G"] },
  { id: "des-04", kategori: "Dessert", nama: "Soup Buah (Khusus Group Reservasi)", harga: 15000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },

  // 7. COFFEE
  { id: "cof-01", kategori: "Coffee", nama: "Kopi Susu D'Fanara (Ice)", harga: 38000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "cof-02", kategori: "Coffee", nama: "Espresso Single (Hot)", harga: 18000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },
  { id: "cof-03", kategori: "Coffee", nama: "Espresso Double (Hot)", harga: 22000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },
  { id: "cof-04", kategori: "Coffee", nama: "Americano (Hot)", harga: 22000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },
  { id: "cof-05", kategori: "Coffee", nama: "Americano (Ice)", harga: 24000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },
  { id: "cof-06", kategori: "Coffee", nama: "Affogato (Ice)", harga: 24000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "cof-07", kategori: "Coffee", nama: "Kopi Susu Gula Aren (Hot)", harga: 26000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "cof-08", kategori: "Coffee", nama: "Kopi Susu Gula Aren (Ice)", harga: 32000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "cof-09", kategori: "Coffee", nama: "Coffee Latte (Hot)", harga: 24000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "cof-10", kategori: "Coffee", nama: "Coffee Latte (Ice)", harga: 24000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "cof-11", kategori: "Coffee", nama: "Cappuccino (Hot)", harga: 28000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "cof-12", kategori: "Coffee", nama: "Cappuccino (Ice)", harga: 28000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "cof-13", kategori: "Coffee", nama: "Mochaccino (Hot)", harga: 34000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "cof-14", kategori: "Coffee", nama: "Mochaccino (Ice)", harga: 36000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "cof-15", kategori: "Coffee", nama: "Salted Caramel (Hot)", harga: 34000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "cof-16", kategori: "Coffee", nama: "Salted Caramel (Ice)", harga: 38000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "cof-17", kategori: "Coffee", nama: "Vanilla Latte (Hot)", harga: 32000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "cof-18", kategori: "Coffee", nama: "Vanilla Latte (Ice)", harga: 36000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "cof-19", kategori: "Coffee", nama: "Caramel Latte (Hot)", harga: 32000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "cof-20", kategori: "Coffee", nama: "Caramel Latte (Ice)", harga: 36000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "cof-21", kategori: "Coffee", nama: "Hazelnut Latte (Hot)", harga: 32000, tersedia: true, alergen: ["HL", "VE", "GF", "D", "TN"] },
  { id: "cof-22", kategori: "Coffee", nama: "Hazelnut Latte (Ice)", harga: 36000, tersedia: true, alergen: ["HL", "VE", "GF", "D", "TN"] },
  { id: "cof-23", kategori: "Coffee", nama: "Tiramisu Latte (Hot)", harga: 32000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "cof-24", kategori: "Coffee", nama: "Tiramisu Latte (Ice)", harga: 36000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "cof-25", kategori: "Coffee", nama: "Vietnam Drip (Hot)", harga: 22000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "cof-26", kategori: "Coffee", nama: "V60 (Hot)", harga: 32000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },
  { id: "cof-27", kategori: "Coffee", nama: "Japanese Iced Coffee (Ice)", harga: 34000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },

  // 8. NON COFFEE
  { id: "nc-01", kategori: "Non Coffee", nama: "Chocolate (Hot)", harga: 34000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "nc-02", kategori: "Non Coffee", nama: "Chocolate (Ice)", harga: 38000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "nc-03", kategori: "Non Coffee", nama: "Matcha Latte (Hot)", harga: 36000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "nc-04", kategori: "Non Coffee", nama: "Matcha Latte (Ice)", harga: 38000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "nc-05", kategori: "Non Coffee", nama: "Red Velvet Latte (Hot)", harga: 34000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "nc-06", kategori: "Non Coffee", nama: "Red Velvet Latte (Ice)", harga: 36000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "nc-07", kategori: "Non Coffee", nama: "Vanilla Cream", harga: 34000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },

  // 9. TEA & PREMIUM TEA
  { id: "tea-01", kategori: "Tea & Premium Tea", nama: "Premium English Breakfast Tea (Hot Teapot)", harga: 22000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },
  { id: "tea-02", kategori: "Tea & Premium Tea", nama: "Premium English Breakfast Tea (Ice)", harga: 18000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },
  { id: "tea-03", kategori: "Tea & Premium Tea", nama: "Premium Jasmine Tea (Hot Teapot)", harga: 22000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },
  { id: "tea-04", kategori: "Tea & Premium Tea", nama: "Premium Jasmine Tea (Ice)", harga: 18000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },
  { id: "tea-05", kategori: "Tea & Premium Tea", nama: "Premium Lemon Tea (Hot Teapot)", harga: 24000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },
  { id: "tea-06", kategori: "Tea & Premium Tea", nama: "Premium Lemon Tea (Ice)", harga: 26000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },
  { id: "tea-07", kategori: "Tea & Premium Tea", nama: "Reguler Ice Tea (Ice)", harga: 15000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },
  { id: "tea-08", kategori: "Tea & Premium Tea", nama: "Premium Lychee Tea (Ice)", harga: 28000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },
  { id: "tea-09", kategori: "Tea & Premium Tea", nama: "Clitoria Ternatea Tea (Ice)", harga: 22000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },
  { id: "tea-10", kategori: "Tea & Premium Tea", nama: "Thai Tea (Thai Origin) (Ice)", harga: 28000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "tea-11", kategori: "Tea & Premium Tea", nama: "Yakult Butterfly Pea Flower (Ice)", harga: 26000, tersedia: true, alergen: ["HL", "VE", "GF", "LF", "D"] },

  // 10. SOFT DRINK, MOCKTAILS, SMOOTHIES & AIR MINERAL
  { id: "mck-01", kategori: "Soft Drink & Mocktails", nama: "El Lagoona (Ice)", harga: 36000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },
  { id: "mck-02", kategori: "Soft Drink & Mocktails", nama: "Frutto Della Passion (Ice)", harga: 38000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },
  { id: "mck-03", kategori: "Soft Drink & Mocktails", nama: "Sparkling Yakult Lychee (Ice)", harga: 34000, tersedia: true, alergen: ["HL", "VE", "GF", "LF", "D"] },
  { id: "mck-04", kategori: "Soft Drink & Mocktails", nama: "Sparkling Yakult Green Apple (Ice)", harga: 32000, tersedia: true, alergen: ["HL", "VE", "GF", "LF", "D"] },
  { id: "sm-01", kategori: "Smoothies, Juice & Float", nama: "Smoothies Mango Topping Ice Cream", harga: 36000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "sm-02", kategori: "Smoothies, Juice & Float", nama: "Smoothies Buah Naga Topping Ice Cream", harga: 36000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "sm-03", kategori: "Smoothies, Juice & Float", nama: "Sunset Delight (Jeruk Kelapa)", harga: 28000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },
  { id: "sm-04", kategori: "Smoothies, Juice & Float", nama: "Ice Cream Float", harga: 8000, tersedia: true, alergen: ["HL", "VE", "GF", "D"] },
  { id: "min-01", kategori: "Air Mineral & Es Kristal", nama: "Mineral Waters 600 ml (Plain)", harga: 8000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },
  { id: "min-02", kategori: "Air Mineral & Es Kristal", nama: "Mineral Waters 600 ml (Cold)", harga: 8000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },
  { id: "min-03", kategori: "Air Mineral & Es Kristal", nama: "Hot Mineral Waters 400 ml", harga: 5000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },
  { id: "min-04", kategori: "Air Mineral & Es Kristal", nama: "Es Batu Kristal", harga: 4000, tersedia: true, alergen: ["HL", "VE", "VG", "DF", "GF", "LF"] },

  // 11. MEETING ROOM PACKAGES
  {
    id: "mtg-half",
    kategori: "Meeting Room",
    nama: "Paket Half Day Meeting (Indoor VIP)",
    harga: 100000,
    satuan: "pax",
    deskripsi: "Durasi 4 jam. Termasuk Lunch/Dinner, 1x Coffee Break, Mineral Water, AC, Proyektor, Sound System, Smart TV, Karaoke, Wifi. Min. 20 orang.",
    tersedia: true,
    min_pax: 20,
    kapasitas: "10-30 orang (U-Shape / Classroom / Boardroom)"
  },
  {
    id: "mtg-full",
    kategori: "Meeting Room",
    nama: "Paket Full Day Meeting (Indoor VIP)",
    harga: 150000,
    satuan: "pax",
    deskripsi: "Durasi 8 jam. Termasuk Lunch/Dinner, 2x Coffee Break, Mineral Water, AC, Proyektor, Sound System, Smart TV, Karaoke, Wifi. Min. 20 orang.",
    tersedia: true,
    min_pax: 20,
    kapasitas: "10-30 orang (U-Shape / Classroom / Boardroom)"
  },

  // 12. LUNCH - DINNER PACKAGES
  {
    id: "ld-romantic",
    kategori: "Lunch - Dinner Package",
    nama: "Romantic Dinner (Outdoor / Semi Outdoor)",
    harga: 200000,
    satuan: "pax",
    deskripsi: "Durasi 2 jam di area Outdoor / Semi Outdoor. Termasuk Decor Meja Dinner dengan pemandangan laut dan sunset.",
    tersedia: true
  },
  {
    id: "ld-group-indoor",
    kategori: "Lunch - Dinner Package",
    nama: "Group Lunch - Dinner (Indoor VIP Room)",
    harga: 100000,
    satuan: "pax",
    deskripsi: "Prasmanan Rp 100.000/pax (min. 20 org, 3 jam). Tersedia skema Ala Carte min. order (21-30 org: Rp 2 jt; 16-20 org: Rp 1,8 jt; 10-15 org: Rp 1,5 jt). Kelebihan jam Rp 100.000/jam. Ruangan saja Rp 250.000/jam.",
    tersedia: true,
    min_pax: 20,
    aturan_indoor: indoorVipRules
  },
  {
    id: "ld-group-outdoor",
    kategori: "Lunch - Dinner Package",
    nama: "Group Lunch - Dinner (Outdoor / Semi Outdoor)",
    harga: 85000,
    satuan: "pax",
    deskripsi: "Kapasitas 20-50 org, durasi 4 jam. Fasilitas Portable Sound System / Karaoke. Prasmanan Rp 85.000/pax (min. 20 org) atau Ala Carte tanpa minimum order.",
    tersedia: true,
    min_pax: 20
  },

  // 13. EVENT PACKAGES
  {
    id: "evt-ultah-indoor",
    kategori: "Event Package",
    nama: "Paket Ulang Tahun (Indoor VIP Room)",
    harga: 110000,
    satuan: "pax",
    deskripsi: "Prasmanan Rp 110.000/pax (min. 20 org, 3 jam). Termasuk Decor Ulang Tahun, AC, Sound System, Smart TV, Karaoke, Wifi. Tersedia skema Ala Carte min. order (21-30 org: Rp 2 jt; 16-20 org: Rp 1,8 jt; 10-15 org: Rp 1,5 jt). Kelebihan jam Rp 100.000/jam. Ruangan saja Rp 250.000/jam.",
    tersedia: true,
    min_pax: 20,
    aturan_indoor: indoorVipRules
  },
  {
    id: "evt-ultah-outdoor",
    kategori: "Event Package",
    nama: "Paket Ulang Tahun (Outdoor / Semi Outdoor)",
    harga: 100000,
    satuan: "pax",
    deskripsi: "Kapasitas 20-50 org, durasi 4 jam. Termasuk Decor Ulang Tahun dan Portable Sound System / Karaoke. Prasmanan Rp 100.000/pax (min. 20 org) atau Ala Carte tanpa minimum order.",
    tersedia: true,
    min_pax: 20
  },
  {
    id: "evt-arisan-indoor",
    kategori: "Event Package",
    nama: "Paket Arisan (Indoor VIP Room)",
    harga: 100000,
    satuan: "pax",
    deskripsi: "Prasmanan Rp 100.000/pax (min. 20 org, 3 jam). Fasilitas AC, Sound System, Smart TV, Karaoke, Wifi. Tersedia skema Ala Carte min. order (21-30 org: Rp 2 jt; 16-20 org: Rp 1,8 jt; 10-15 org: Rp 1,5 jt). Kelebihan jam Rp 100.000/jam. Ruangan saja Rp 250.000/jam.",
    tersedia: true,
    min_pax: 20,
    aturan_indoor: indoorVipRules
  },
  {
    id: "evt-arisan-outdoor",
    kategori: "Event Package",
    nama: "Paket Arisan (Outdoor / Semi Outdoor)",
    harga: 85000,
    satuan: "pax",
    deskripsi: "Kapasitas 20-50 org, durasi 4 jam. Fasilitas Portable Sound System / Karaoke. Prasmanan Rp 85.000/pax (min. 20 org) atau Ala Carte tanpa minimum order.",
    tersedia: true,
    min_pax: 20
  },
  {
    id: "evt-reuni-indoor",
    kategori: "Event Package",
    nama: "Paket Reuni (Indoor VIP Room)",
    harga: 100000,
    satuan: "pax",
    deskripsi: "Prasmanan Rp 100.000/pax (min. 20 org, 3 jam). Fasilitas AC, Sound System, Smart TV, Karaoke, Wifi. Tersedia skema Ala Carte min. order (21-30 org: Rp 2 jt; 16-20 org: Rp 1,8 jt; 10-15 org: Rp 1,5 jt). Kelebihan jam Rp 100.000/jam. Ruangan saja Rp 250.000/jam.",
    tersedia: true,
    min_pax: 20,
    aturan_indoor: indoorVipRules
  },
  {
    id: "evt-reuni-outdoor",
    kategori: "Event Package",
    nama: "Paket Reuni (Outdoor / Semi Outdoor)",
    harga: 85000,
    satuan: "pax",
    deskripsi: "Kapasitas 20-150 org, durasi 4 jam. Fasilitas Portable Sound System / Karaoke. Prasmanan Rp 85.000/pax (min. 20 org) atau Ala Carte tanpa minimum order.",
    tersedia: true,
    min_pax: 20
  }
];

module.exports = menuCatalog.map((item) => ({
  ...item,
  alergen: Array.isArray(item.alergen) ? item.alergen : [],
  gambar_url: item.gambar_url || `/images/menu/${item.id}.webp`
}));