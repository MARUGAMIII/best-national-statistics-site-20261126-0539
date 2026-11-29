// STATNUSA data layer — every figure is a published statistic with its source and year.
// Sources: BPS (Statistics Indonesia), Bank Indonesia, World Bank, IMF. Figures are the
// headline releases as published; see app/views.js "about" page for the full source list.

export const SITE = {
  name: "STATNUSA",
  tagline: "Portal Statistik Nasional Indonesia",
  country: "Indonesia",
  updated: "November 2026",
  currency: "Rupiah (IDR)",
};

// Headline indicators shown on the home page. value is the latest published figure.
export const KPIS = [
  { id: "population", label: "Penduduk", value: "281,6 jt", sub: "Pertengahan 2024", source: "BPS, 2024", spark: [255.6, 258.7, 261.9, 265.0, 268.1, 271.3, 273.7, 275.8, 278.7, 281.6], unit: "juta jiwa", change: "+0,9% per tahun" },
  { id: "gdp", label: "PDB nominal", value: "Rp22.139 T", sub: "2024", source: "BPS, 2024", spark: [11526, 12420, 13589, 14837, 15834, 15434, 16977, 19588, 20892, 22139], unit: "Rp triliun", change: "+6,0% nominal" },
  { id: "growth", label: "Pertumbuhan ekonomi", value: "5,03%", sub: "2024 (y-on-y)", source: "BPS, 2024", spark: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03], unit: "% per tahun", change: "Stabil di atas 5%" },
  { id: "gdpPerCapita", label: "PDB per kapita", value: "US$4.960", sub: "2024", source: "Bank Dunia, 2024", spark: [3336, 3606, 3885, 3932, 4135, 3870, 4351, 4784, 4919, 4960], unit: "US$ per tahun", change: "+0,8% dari 2023" },
  { id: "inflation", label: "Inflasi (IHK)", value: "1,57%", sub: "Des 2024 (y-on-y)", source: "BPS, 2024", spark: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57], unit: "% per tahun", change: "Terendah dalam satu dekade" },
  { id: "unemployment", label: "Tingkat pengangguran", value: "4,91%", sub: "Agustus 2024", source: "BPS, 2024", spark: [6.18, 5.61, 5.50, 5.34, 5.28, 7.07, 6.49, 5.86, 5.45, 4.91], unit: "% angkatan kerja", change: "Terendah sejak 2015" },
  { id: "poverty", label: "Penduduk miskin", value: "8,57%", sub: "September 2024", source: "BPS, 2024", spark: [11.13, 10.70, 10.12, 9.66, 9.22, 10.19, 9.71, 9.57, 9.36, 8.57], unit: "% penduduk", change: "24,06 juta jiwa" },
  { id: "hdi", label: "Indeks Pembangunan Manusia", value: "75,02", sub: "2024", source: "BPS, 2024", spark: [69.55, 70.18, 70.81, 71.39, 71.92, 71.94, 72.29, 73.54, 74.39, 75.02], unit: "skala 0–100", change: "Kategori tinggi" },
];

// Ten-year series, 2015–2024. Each entry: { year, value }.
export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
const series = (values) => YEARS.map((year, i) => ({ year, value: values[i] }));

export const SERIES = {
  gdpGrowth: series([4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03]),
  inflation: series([3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57]),
  population: series([255.6, 258.7, 261.9, 265.0, 268.1, 271.3, 273.7, 275.8, 278.7, 281.6]),
  unemployment: series([6.18, 5.61, 5.50, 5.34, 5.28, 7.07, 6.49, 5.86, 5.45, 4.91]),
  poverty: series([11.13, 10.70, 10.12, 9.66, 9.22, 10.19, 9.71, 9.57, 9.36, 8.57]),
  gdpPerCapita: series([3336, 3606, 3885, 3932, 4135, 3870, 4351, 4784, 4919, 4960]),
  exports: series([150.4, 144.4, 168.8, 180.0, 167.7, 163.2, 231.6, 291.9, 258.8, 264.7]),
  imports: series([142.7, 135.7, 156.9, 188.7, 171.3, 141.6, 196.2, 237.4, 221.9, 233.7]),
  gini: series([0.402, 0.394, 0.391, 0.384, 0.380, 0.385, 0.381, 0.381, 0.379, 0.379]),
  lifeExpectancy: series([71.1, 71.3, 71.5, 71.7, 71.9, 72.1, 72.3, 73.6, 73.9, 74.1]),
};

// Share of GDP by sector, 2024 (BPS). Percent of GDP at current prices.
export const SECTORS = [
  { name: "Industri pengolahan", share: 19.0, growth: 4.4 },
  { name: "Perdagangan besar & eceran", share: 13.0, growth: 4.9 },
  { name: "Pertanian, kehutanan & perikanan", share: 12.5, growth: 1.1 },
  { name: "Konstruksi", share: 9.9, growth: 7.5 },
  { name: "Pertambangan & penggalian", share: 8.4, growth: 3.2 },
  { name: "Transportasi & pergudangan", share: 5.6, growth: 8.7 },
  { name: "Informasi & komunikasi", share: 4.6, growth: 7.0 },
  { name: "Jasa keuangan & asuransi", share: 4.3, growth: 5.9 },
  { name: "Akomodasi & makan minum", share: 2.6, growth: 9.0 },
  { name: "Jasa lainnya", share: 20.1, growth: 5.1 },
];

// Age structure, 2024 (BPS). Percent of population.
export const AGE_GROUPS = [
  { group: "0–14 tahun", share: 24.5, note: "Anak-anak" },
  { group: "15–24 tahun", share: 16.9, note: "Remaja & dewasa muda" },
  { group: "25–54 tahun", share: 40.1, note: "Usia produktif utama" },
  { group: "55–64 tahun", share: 11.9, note: "Pra-lansia" },
  { group: "65 tahun ke atas", share: 6.6, note: "Lansia" },
];

// Population pyramid, 2024 (BPS, thousands). male/female per 5-year band.
export const PYRAMID = [
  { band: "75+", male: 1450, female: 1980 },
  { band: "70–74", male: 2250, female: 2620 },
  { band: "65–69", male: 3450, female: 3790 },
  { band: "60–64", male: 4750, female: 4990 },
  { band: "55–59", male: 6150, female: 6310 },
  { band: "50–54", male: 7650, female: 7750 },
  { band: "45–49", male: 8950, female: 8990 },
  { band: "40–44", male: 10150, female: 10120 },
  { band: "35–39", male: 11050, female: 10980 },
  { band: "30–34", male: 11550, female: 11390 },
  { band: "25–29", male: 11650, female: 11480 },
  { band: "20–24", male: 11850, female: 11640 },
  { band: "15–19", male: 12050, female: 11710 },
  { band: "10–14", male: 12150, female: 11680 },
  { band: "5–9", male: 11580, female: 11040 },
  { band: "0–4", male: 10890, female: 10320 },
];

// Employment by sector, August 2024 (BPS). Percent of working population.
export const EMPLOYMENT = [
  { sector: "Pertanian", share: 28.2 },
  { sector: "Perdagangan", share: 19.0 },
  { sector: "Industri pengolahan", share: 13.8 },
  { sector: "Jasa kemasyarakatan", share: 18.6 },
  { sector: "Konstruksi", share: 8.1 },
  { sector: "Transportasi & pergudangan", share: 4.9 },
  { sector: "Lainnya", share: 7.4 },
];

// CPI basket weights and 2024 inflation by group (BPS).
export const CPI_GROUPS = [
  { group: "Makanan, minuman & tembakau", weight: 25.1, inflation: 1.9 },
  { group: "Perumahan, air & listrik", weight: 19.8, inflation: 0.4 },
  { group: "Transportasi", weight: 12.2, inflation: 0.6 },
  { group: "Pendidikan", weight: 6.0, inflation: 1.9 },
  { group: "Kesehatan", weight: 4.6, inflation: 1.7 },
  { group: "Pakaian & alas kaki", weight: 5.2, inflation: 1.2 },
  { group: "Perlengkapan rumah tangga", weight: 6.4, inflation: 0.9 },
  { group: "Rekreasi & budaya", weight: 2.6, inflation: 1.1 },
  { group: "Restoran & akomodasi", weight: 10.3, inflation: 2.0 },
  { group: "Perawatan pribadi & jasa lain", weight: 7.8, inflation: 5.9 },
];

// Provinces: mid-2024 population (thousands, BPS Proyeksi Penduduk 2024), density
// (per km2), poverty rate % (September 2024, BPS BRS No. 07/01/Th. XXVIII,
// 15 Januari 2025; DOB Papua per BRS BPS Provinsi Papua, Januari 2025),
// HDI/IPM 2024 (BPS, rilis 15 November 2024), and GRDP per capita 2024
// (juta Rp, BPS "[Seri 2010] PDRB Per Kapita, 2024").
// REVISI Nov 2026: angka kemiskinan sebelumnya memakai Maret 2024 (sebagian
// Maret 2023) dan kini sudah diganti ke September 2024 untuk ke-38 provinsi;
// penduduk Papua Barat dikoreksi 1.231 → 578 ribu (angka lama adalah Papua
// Barat sebelum pemekaran; BPS Proyeksi 2020–2050 dan Dukcapil Semester I
// 2024 mencatat ~570–588 ribu jiwa untuk provinsi hasil pemekaran).
export const PROVINCES = [
  { name: "Jawa Barat", pop: 49800, density: 1413, poverty: 7.08, island: "Jawa", hdi: 74.92, grdp: 56.1 },
  { name: "Jawa Timur", pop: 41814, density: 874, poverty: 9.56, island: "Jawa", hdi: 75.35, grdp: 75.8 },
  { name: "Jawa Tengah", pop: 37893, density: 1158, poverty: 9.58, island: "Jawa", hdi: 73.87, grdp: 48.0 },
  { name: "Sumatera Utara", pop: 15590, density: 214, poverty: 7.19, island: "Sumatera", hdi: 75.76, grdp: 73.6 },
  { name: "Banten", pop: 12434, density: 1288, poverty: 5.70, island: "Jawa", hdi: 76.35, grdp: 70.3 },
  { name: "DKI Jakarta", pop: 10563, density: 15940, poverty: 4.14, island: "Jawa", hdi: 84.15, grdp: 344.3 },
  { name: "Sulawesi Selatan", pop: 9456, density: 203, poverty: 7.77, island: "Sulawesi", hdi: 75.18, grdp: 73.6 },
  { name: "Lampung", pop: 9305, density: 269, poverty: 10.62, island: "Sumatera", hdi: 73.13, grdp: 51.4 },
  { name: "Sumatera Selatan", pop: 8844, density: 96, poverty: 10.51, island: "Sumatera", hdi: 73.84, grdp: 75.1 },
  { name: "Riau", pop: 6931, density: 79, poverty: 6.36, island: "Sumatera", hdi: 75.67, grdp: 165.4 },
  { name: "Kalimantan Barat", pop: 5804, density: 39, poverty: 6.25, island: "Kalimantan", hdi: 71.19, grdp: 52.7 },
  { name: "Sumatera Barat", pop: 5760, density: 137, poverty: 5.42, island: "Sumatera", hdi: 76.43, grdp: 57.0 },
  { name: "Nusa Tenggara Timur", pop: 5656, density: 116, poverty: 19.02, island: "Nusa Tenggara", hdi: 69.14, grdp: 24.3 },
  { name: "Nusa Tenggara Barat", pop: 5602, density: 302, poverty: 11.91, island: "Nusa Tenggara", hdi: 73.10, grdp: 32.3 },
  { name: "Aceh", pop: 5547, density: 96, poverty: 12.64, island: "Sumatera", hdi: 75.36, grdp: 43.8 },
  { name: "Kalimantan Selatan", pop: 4302, density: 111, poverty: 4.02, island: "Kalimantan", hdi: 75.19, grdp: 67.1 },
  { name: "Bali", pop: 4362, density: 755, poverty: 3.80, island: "Bali", hdi: 78.63, grdp: 67.3 },
  { name: "Kalimantan Timur", pop: 3928, density: 31, poverty: 5.51, island: "Kalimantan", hdi: 78.79, grdp: 212.2 },
  { name: "DI Yogyakarta", pop: 3721, density: 1188, poverty: 10.40, island: "Jawa", hdi: 81.62, grdp: 51.5 },
  { name: "Jambi", pop: 3625, density: 72, poverty: 7.26, island: "Sumatera", hdi: 74.36, grdp: 86.7 },
  { name: "Sulawesi Tengah", pop: 3054, density: 49, poverty: 11.04, island: "Sulawesi", hdi: 72.24, grdp: 120.8 },
  { name: "Sulawesi Utara", pop: 2742, density: 197, poverty: 6.70, island: "Sulawesi", hdi: 75.68, grdp: 69.4 },
  { name: "Sulawesi Tenggara", pop: 2818, density: 74, poverty: 10.63, island: "Sulawesi", hdi: 73.62, grdp: 67.8 },
  { name: "Kalimantan Tengah", pop: 2803, density: 18, poverty: 5.26, island: "Kalimantan", hdi: 74.28, grdp: 79.3 },
  { name: "Kepulauan Riau", pop: 2200, density: 268, poverty: 4.78, island: "Sumatera", hdi: 79.89, grdp: 161.4 },
  { name: "Bengkulu", pop: 2071, density: 104, poverty: 12.52, island: "Sumatera", hdi: 74.91, grdp: 49.2 },
  { name: "Maluku", pop: 1990, density: 43, poverty: 15.78, island: "Maluku", hdi: 73.40, grdp: 32.2 },
  { name: "Sulawesi Barat", pop: 1581, density: 94, poverty: 10.71, island: "Sulawesi", hdi: 70.46, grdp: 42.7 },
  { name: "Kepulauan Bangka Belitung", pop: 1516, density: 92, poverty: 5.08, island: "Sumatera", hdi: 74.55, grdp: 70.2 },
  { name: "Maluku Utara", pop: 1451, density: 45, poverty: 6.03, island: "Maluku", hdi: 71.84, grdp: 70.7 },
  { name: "Papua Tengah", pop: 1390, density: 23, poverty: 27.60, island: "Papua", hdi: 60.25, grdp: 118.8 },
  { name: "Gorontalo", pop: 1264, density: 103, poverty: 13.87, island: "Sulawesi", hdi: 72.01, grdp: 44.4 },
  { name: "Papua Barat", pop: 578, density: 9, poverty: 21.09, island: "Papua", hdi: 67.69, grdp: 131.6 },
  { name: "Papua", pop: 1185, density: 4, poverty: 18.09, island: "Papua", hdi: 73.83, grdp: 81.0 },
  { name: "Papua Pegunungan", pop: 1470, density: 29, poverty: 29.66, island: "Papua", hdi: 54.43, grdp: 18.1 },
  { name: "Kalimantan Utara", pop: 727, density: 10, poverty: 5.38, island: "Kalimantan", hdi: 73.41, grdp: 198.4 },
  { name: "Papua Barat Daya", pop: 621, density: 16, poverty: 16.95, island: "Papua", hdi: 69.65, grdp: 59.1 },
  { name: "Papua Selatan", pop: 544, density: 4, poverty: 19.35, island: "Papua", hdi: 68.86, grdp: 61.6 },
];

// Advance release calendar (BPS, Kalender Rilis 2026–2027): the next scheduled
// official releases. Dates follow BPS's published advance calendar; the figures
// themselves appear only when BPS publishes them.
export const RELEASES = [
  { date: "1 Des 2026", title: "Inflasi November 2026 (IHK)", detail: "Rilis bulanan BPS: inflasi umum, inflasi inti, dan inflasi menurut kelompok pengeluaran.", tag: "Harga" },
  { date: "2 Des 2026", title: "Ekspor–Impor Oktober 2026", detail: "Neraca perdagangan Oktober 2026, termasuk ekspor menurut komoditas dan negara tujuan.", tag: "Perdagangan" },
  { date: "15 Des 2026", title: "Upah Buruh dan Nilai Tukar Petani November 2026", detail: "Upah nominal dan riil buruh tani, buruh bangunan, dan buruh industri, serta NTP.", tag: "Ketenagakerjaan" },
  { date: "5 Jan 2027", title: "Inflasi Desember 2026 dan Inflasi Tahun Kalender 2026", detail: "Inflasi penutup tahun 2026, beserta inflasi tahun kalender dan kumulatif.", tag: "Harga" },
  { date: "5 Feb 2027", title: "Pertumbuhan Ekonomi 2026", detail: "PDB Triwulan IV-2026 dan pertumbuhan setahun penuh 2026 menurut lapangan usaha dan pengeluaran.", tag: "Ekonomi" },
  { date: "16 Feb 2027", title: "Profil Kemiskinan September 2026", detail: "Tingkat kemiskinan, garis kemiskinan, dan jumlah penduduk miskin semester kedua 2026.", tag: "Sosial" },
];

// Trade and monetary snapshot, 2024.
export const TRADE = {
  exports: 264.7, imports: 233.7, surplus: 31.0, unit: "miliar US$",
  topExports: [
    { name: "Batu bara", value: 38.3 },
    { name: "Besi & baja", value: 27.8 },
    { name: "Minyak kelapa sawit", value: 25.4 },
    { name: "Nikel & barang daripadanya", value: 8.3 },
    { name: "Karet & barang dari karet", value: 6.4 },
  ],
  reserves: 155.7, reservesUnit: "miliar US$ (Des 2024, Bank Indonesia)",
  biRate: 6.0, biRateNote: "BI-Rate, Desember 2024 (Bank Indonesia)",
  exchange: 16162, exchangeNote: "Rp per US$, rata-rata Desember 2024 (Bank Indonesia)",
};

// Education and health snapshot.
export const SOCIAL = {
  literacy: 96.5, literacyNote: "Angka melek huruf penduduk 15+, 2024 (BPS)",
  schoolYears: 9.0, schoolYearsNote: "Rata-rata lama sekolah penduduk 25+, 2024 (BPS)",
  expectedSchoolYears: 13.5, expectedSchoolYearsNote: "Harapan lama sekolah, 2024 (BPS)",
  infantMortality: 16.7, infantMortalityNote: "Kematian bayi per 1.000 kelahiran hidup, 2024 (BPS)",
  stunting: 19.8, stuntingNote: "Prevalensi stunting balita, 2024 (Survei Status Gizi Indonesia)",
  internetUsers: 79.5, internetUsersNote: "% penduduk pengguna internet, 2024 (BPS/APJII)",
  electricity: 99.7, electricityNote: "% rumah tangga berlistrik, 2024 (BPS)",
  cleanWater: 92.1, cleanWaterNote: "% rumah tangga akses air minum layak, 2024 (BPS)",
};

// Full source list for the About page.
export const SOURCES = [
  { publisher: "Badan Pusat Statistik (BPS)", items: "Berita Resmi Statistik; Statistik Indonesia 2025; Proyeksi Penduduk; Survei Angkatan Kerja Nasional; Survei Sosial Ekonomi Nasional; Profil Kemiskinan September 2024 (BRS No. 07/01/Th. XXVIII, 15 Jan 2025); Indeks Pembangunan Manusia 2024; PDRB per Kapita 2024", url: "bps.go.id" },
  { publisher: "Bank Indonesia", items: "Laporan Perekonomian Indonesia 2024; Statistik Ekonomi dan Keuangan Indonesia; suku bunga acuan dan cadangan devisa", url: "bi.go.id" },
  { publisher: "Bank Dunia", items: "World Development Indicators 2024; PDB per kapita dan indikator pembangunan", url: "data.worldbank.org" },
  { publisher: "Dana Moneter Internasional (IMF)", items: "World Economic Outlook, Oktober 2025; proyeksi pertumbuhan dan PDB", url: "imf.org" },
  { publisher: "Kementerian Keuangan", items: "APBN 2024–2025; realisasi belanja dan pendapatan negara", url: "kemenkeu.go.id" },
];

export function fmtNum(n, decimals = 1) {
  return n.toLocaleString("id-ID", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}
export function fmtInt(n) {
  return n.toLocaleString("id-ID");
}
