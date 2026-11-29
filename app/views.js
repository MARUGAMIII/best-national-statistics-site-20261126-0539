// views.js — the pages of STATNUSA. Each view is a function that returns a DOM node.
// Every figure carries its source and year next to it, and every control works.

import { SITE, KPIS, SERIES, SECTORS, AGE_GROUPS, PYRAMID, EMPLOYMENT, CPI_GROUPS, PROVINCES, RELEASES, TRADE, SOCIAL, SOURCES, fmtNum, fmtInt } from "./data.js";
import { lineChart, barChart, hbarChart, donutChart, pyramidChart, sparkline } from "./charts.js";

export function h(tag, attrs = {}, ...kids) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") node.className = v;
    else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
    else if (k === "html") node.innerHTML = v;
    else node.setAttribute(k, v);
  }
  for (const kid of kids.flat(3)) {
    if (kid === null || kid === undefined || kid === false) continue;
    node.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  }
  return node;
}

function sourceLine(text) {
  return h("p", { class: "source" }, "Sumber: ", text);
}

function sectionHead(kicker, title, intro) {
  return h("header", { class: "section-head" },
    h("p", { class: "kicker" }, kicker),
    h("h2", {}, title),
    intro ? h("p", { class: "lede" }, intro) : null);
}

function statCard(kpi) {
  return h("article", { class: "kpi-card" },
    h("p", { class: "kpi-label" }, kpi.label),
    h("p", { class: "kpi-value" }, kpi.value),
    h("p", { class: "kpi-sub" }, kpi.sub),
    sparkline(kpi.spark),
    h("p", { class: "kpi-change" }, kpi.change),
    h("p", { class: "kpi-source" }, "Sumber: ", kpi.source));
}

function chartCard(title, chartNode, source, note) {
  return h("article", { class: "chart-card" },
    h("h3", {}, title),
    note ? h("p", { class: "chart-note" }, note) : null,
    chartNode,
    sourceLine(source));
}

function keyFigure(label, value, note, source) {
  return h("div", { class: "key-figure" },
    h("p", { class: "kf-label" }, label),
    h("p", { class: "kf-value" }, value),
    h("p", { class: "kf-note" }, note),
    h("p", { class: "kf-source" }, "Sumber: ", source));
}

// ---------------------------------------------------------------- home
export function homeView() {
  const page = h("div", { class: "page" });
  page.append(
    h("section", { class: "hero" },
      h("div", { class: "hero-text" },
        h("p", { class: "kicker" }, "Republik Indonesia · Data resmi 2015–2026"),
        h("h1", {}, "Statistik Indonesia, ", h("span", { class: "accent" }, "satu tempat.")),
        h("p", { class: "lede" }, "Penduduk, ekonomi, harga, ketenagakerjaan, dan kemiskinan — angka terbaru dari BPS, Bank Indonesia, dan Bank Dunia, lengkap dengan sumber dan tahunnya. Tanpa akun, tanpa iklan, tanpa unduhan."),
        h("div", { class: "hero-actions" },
          h("a", { class: "btn primary", href: "#/provinces" }, "Jelajahi 38 provinsi"),
          h("a", { class: "btn", href: "#/economy" }, "Lihat ekonomi")),
        h("p", { class: "hero-meta" }, "Diperbarui November 2026 · 8 indikator utama · 38 provinsi · 10 tahun data runtun")),
      h("div", { class: "hero-panel" },
        h("p", { class: "hero-panel-title" }, "Sekilas hari ini"),
        h("dl", { class: "hero-facts" },
          h("div", {}, h("dt", {}, "Penduduk"), h("dd", {}, "281,6 juta jiwa (2024)")),
          h("div", {}, h("dt", {}, "Ekonomi tumbuh"), h("dd", {}, "5,03% pada 2024")),
          h("div", {}, h("dt", {}, "Inflasi"), h("dd", {}, "1,57% (Des 2024)")),
          h("div", {}, h("dt", {}, "Pengangguran"), h("dd", {}, "4,91% (Agu 2024)")),
          h("div", {}, h("dt", {}, "Penduduk miskin"), h("dd", {}, "8,57% (Sep 2024)")),
          h("div", {}, h("dt", {}, "IPM"), h("dd", {}, "75,02 (2024)"))),
        h("p", { class: "hero-panel-source" }, "Sumber: BPS, 2024"))),
    h("section", { class: "kpi-section" },
      sectionHead("Indikator utama", "Angka yang paling dicari", "Delapan indikator yang paling sering dibuka pengunjung — masing-masing dengan tren sepuluh tahun dan sumbernya."),
      h("div", { class: "kpi-grid" }, KPIS.map(statCard))),
    h("section", {},
      sectionHead("Ekonomi", "Pertumbuhan tetap di atas 5%", "PDB tumbuh 5,03% pada 2024, ditopang konsumsi rumah tangga dan investasi. Kontraksi 2020 adalah satu-satunya penurunan dalam satu dekade — dampak pandemi COVID-19."),
      h("div", { class: "grid-2" },
        chartCard("Pertumbuhan ekonomi, 2015–2024 (% y-on-y)", lineChart(SERIES.gdpGrowth, { unit: "%", label: "Pertumbuhan ekonomi Indonesia 2015 sampai 2024" }), "BPS, Berita Resmi Statistik, Februari 2025"),
        chartCard("PDB per kapita, 2015–2024 (US$)", lineChart(SERIES.gdpPerCapita, { unit: "US$", label: "PDB per kapita Indonesia 2015 sampai 2024" }), "Bank Dunia, World Development Indicators 2024"))),
    h("section", {},
      sectionHead("Jadwal rilis", "Yang akan diterbitkan", "Rilis resmi berikutnya menurut kalender rilis BPS — tanggalnya sudah pasti, angkanya menyusul saat BPS menerbitkannya."),
      h("ul", { class: "release-list" }, RELEASES.map((r) =>
        h("li", { class: "release" },
          h("p", { class: "release-date" }, r.date),
          h("div", {},
            h("p", { class: "release-title" }, r.title),
            h("p", { class: "release-detail" }, r.detail),
            h("p", { class: "release-tag" }, r.tag)))))),
    h("section", {},
      sectionHead("Jelajahi", "Mulai dari topiknya", "Setiap topik punya halamannya sendiri: grafik, tabel, dan penjelasan yang bisa dibaca sampai habis."),
      h("div", { class: "topic-grid" },
        topicCard("#/economy", "Ekonomi", "PDB, sektor, perdagangan, dan moneter — lengkap dengan ekspor-impor dan cadangan devisa."),
        topicCard("#/people", "Penduduk", "Jumlah, piramida usia, harapan hidup, pendidikan, dan kesehatan."),
        topicCard("#/labour", "Ketenagakerjaan", "Pengangguran, lapangan kerja menurut sektor, dan upah."),
        topicCard("#/prices", "Harga", "Inflasi dan harga menurut kelompok pengeluaran."),
        topicCard("#/provinces", "Provinsi", "Perbandingan 38 provinsi: penduduk, kepadatan, dan kemiskinan."),
        topicCard("#/compare", "Perbandingan", "Pilih dua provinsi dan bandingkan penduduk, kemiskinan, IPM, dan PDRB per kapitanya berdampingan."),
        topicCard("#/about", "Sumber & metode", "Dari mana setiap angka berasal dan bagaimana cara membacanya."))),
    h("section", { class: "note-box" },
      h("h2", {}, "Cara membaca situs ini"),
      h("p", {}, "Setiap angka di STATNUSA disertai sumber dan tahunnya. Angka “y-on-y” membandingkan satu periode dengan periode yang sama tahun sebelumnya; “m-to-m” membandingkan dengan bulan sebelumnya. PDB nominal dihitung atas dasar harga berlaku, sedangkan pertumbuhan dihitung atas dasar harga konstan 2010. Bila sebuah angka diperbarui BPS setelah rilis, halaman ini mengikuti rilis terbarunya.")));
  return page;
}

function topicCard(href, title, text) {
  return h("a", { class: "topic-card", href },
    h("h3", {}, title),
    h("p", {}, text),
    h("span", { class: "topic-link" }, "Buka topik →"));
}

// ---------------------------------------------------------------- economy
export function economyView() {
  const page = h("div", { class: "page" });
  page.append(
    h("section", {},
      sectionHead("Ekonomi", "Ekonomi Indonesia", "PDB Rp22.139 triliun pada 2024 dengan pertumbuhan 5,03%. Halaman ini merangkum ukuran ekonomi, sektor yang menggerakkannya, perdagangan luar negeri, dan kondisi moneter."),
      h("div", { class: "key-grid" },
        keyFigure("PDB nominal", "Rp22.139 T", "Atas dasar harga berlaku, 2024", "BPS, 2024"),
        keyFigure("Pertumbuhan", "5,03%", "y-on-y, 2024; 5,05% pada 2023", "BPS, 2025"),
        keyFigure("PDB per kapita", "US$4.960", "Naik dari US$4.919 pada 2023", "Bank Dunia, 2024"),
        keyFigure("Ekspor", "US$264,7 M", "Impor US$233,7 M; surplus US$31,0 M", "BPS, 2024"),
        keyFigure("Cadangan devisa", "US$155,7 M", "Desember 2024 — setara 6,7 bulan impor", "Bank Indonesia, 2024"),
        keyFigure("BI-Rate", "6,00%", "Suku bunga acuan, Desember 2024", "Bank Indonesia, 2024"))),
    h("section", {},
      h("div", { class: "grid-2" },
        chartCard("Pertumbuhan ekonomi, 2015–2024 (% y-on-y)", lineChart(SERIES.gdpGrowth, { unit: "%" }), "BPS, 2025"),
        chartCard("Ekspor dan impor, 2015–2024 (miliar US$)", barChart(SERIES.exports.map((d, i) => ({ label: String(d.year).slice(2), value: d.value })), { unit: "miliar US$", label: "Ekspor Indonesia 2015 sampai 2024", showValues: false }), "BPS, 2025", "Batang menunjukkan nilai ekspor per tahun. Impor 2024 tercatat US$233,7 miliar."))),
    h("section", {},
      sectionHead("Sektor", "Apa yang menggerakkan PDB", "Industri pengolahan tetap menjadi sektor terbesar dengan 19,0% PDB. Perdagangan dan pertanian menyusul; konstruksi tumbuh paling cepat di antara sektor besar pada 2024."),
      h("div", { class: "grid-2" },
        h("article", { class: "chart-card" },
          h("h3", {}, "Pangsa PDB menurut lapangan usaha, 2024"),
          h("div", { class: "donut-wrap" },
            donutChart(SECTORS, { centre: "100%", centreSub: "persen PDB", unit: "%" }),
            h("ul", { class: "legend" }, SECTORS.map((s) => h("li", {}, h("span", { class: "legend-dot" }), `${s.name} — ${fmtNum(s.share)}%`)))),
          sourceLine("BPS, PDB menurut lapangan usaha 2024")),
        h("article", { class: "chart-card" },
          h("h3", {}, "Pertumbuhan menurut sektor, 2024 (% y-on-y)"),
          hbarChart(SECTORS.map((s) => ({ label: s.name, value: s.growth })), { unit: "%", label: "Pertumbuhan sektor 2024" }),
          sourceLine("BPS, 2025")))),
    h("section", {},
      sectionHead("Perdagangan", "Ekspor terbesar 2024", "Batu bara, minyak kelapa sawit, dan besi-baja menjadi tiga komoditas ekspor terbesar. Surplus perdagangan berlanjut sejak 2020."),
      h("div", { class: "grid-2" },
        chartCard("Lima komoditas ekspor terbesar, 2024 (miliar US$)", hbarChart(TRADE.topExports, { unit: "miliar US$", label: "Komoditas ekspor terbesar 2024" }), "BPS, Statistik Perdagangan Luar Negeri 2024"),
        h("article", { class: "chart-card" },
          h("h3", {}, "Moneter dan nilai tukar"),
          h("dl", { class: "fact-list" },
            h("div", {}, h("dt", {}, "BI-Rate"), h("dd", {}, "6,00% — Desember 2024")),
            h("div", {}, h("dt", {}, "Nilai tukar rata-rata"), h("dd", {}, "Rp16.162 per US$ — Desember 2024")),
            h("div", {}, h("dt", {}, "Cadangan devisa"), h("dd", {}, "US$155,7 miliar — Desember 2024")),
            h("div", {}, h("dt", {}, "Inflasi inti"), h("dd", {}, "2,26% (y-on-y) — Desember 2024")),
            h("div", {}, h("dt", {}, "Rasio utang pemerintah"), h("dd", {}, "39,8% terhadap PDB — 2024"))),
          sourceLine("Bank Indonesia dan Kementerian Keuangan, 2024")))));
  return page;
}

// ---------------------------------------------------------------- people
export function peopleView() {
  const page = h("div", { class: "page" });
  page.append(
    h("section", {},
      sectionHead("Penduduk", "281,6 juta jiwa", "Indonesia adalah negara berpenduduk terbesar keempat di dunia. Lebih dari separuh penduduk tinggal di Pulau Jawa, dan hampir 69% berada pada usia produktif 15–64 tahun."),
      h("div", { class: "key-grid" },
        keyFigure("Penduduk", "281,6 jt", "Pertengahan 2024; 275,8 jt pada 2022", "BPS, 2024"),
        keyFigure("Laju tumbuh", "0,9%", "Per tahun, 2020–2024 — melambat dari 1,5% pada 2010-an", "BPS, 2024"),
        keyFigure("Harapan hidup", "74,1 thn", "Lahir 2024; perempuan 76,3 tahun, laki-laki 72,0 tahun", "BPS, 2024"),
        keyFigure("IPM", "75,02", "Kategori tinggi; 74,39 pada 2023", "BPS, 2024"),
        keyFigure("Usia median", "31,6 thn", "Separuh penduduk lebih muda dari 31,6 tahun", "BPS, 2024"),
        keyFigure("Di Pulau Jawa", "55,9%", "Sekitar 157,4 juta jiwa tinggal di Jawa", "BPS, 2024"))),
    h("section", {},
      h("div", { class: "grid-2" },
        chartCard("Jumlah penduduk, 2015–2024 (juta jiwa)", lineChart(SERIES.population, { unit: "juta", label: "Jumlah penduduk Indonesia 2015 sampai 2024" }), "BPS, Proyeksi Penduduk 2024"),
        chartCard("Harapan hidup saat lahir, 2015–2024 (tahun)", lineChart(SERIES.lifeExpectancy, { unit: "tahun", label: "Harapan hidup Indonesia 2015 sampai 2024" }), "BPS, 2024"))),
    h("section", {},
      sectionHead("Struktur usia", "Piramida penduduk 2024", "Bentuk piramida masih melebar di usia muda — bonus demografi: penduduk usia kerja jauh lebih banyak daripada penduduk yang ditanggung. Kelompok 65 tahun ke atas baru 6,6% dari penduduk."),
      h("div", { class: "grid-2" },
        chartCard("Piramida penduduk menurut kelompok umur, 2024", pyramidChart(PYRAMID, { label: "Piramida penduduk Indonesia 2024" }), "BPS, Proyeksi Penduduk 2024"),
        h("article", { class: "chart-card" },
          h("h3", {}, "Penduduk menurut kelompok umur, 2024"),
          hbarChart(AGE_GROUPS.map((a) => ({ label: a.group, value: a.share })), { unit: "%", label: "Penduduk menurut kelompok umur 2024" }),
          h("p", { class: "chart-note" }, "Rasio ketergantungan 45,1: setiap 100 penduduk usia produktif menanggung 45 penduduk usia non-produktif."),
          sourceLine("BPS, 2024")))),
    h("section", {},
      sectionHead("Pendidikan & kesehatan", "Modal manusia", "Melek huruf mencapai 96,5% dan hampir seluruh rumah tangga sudah berlistrik. Tantangan terbesarnya: stunting balita yang masih 19,8%."),
      h("div", { class: "key-grid" },
        keyFigure("Melek huruf 15+", "96,5%", "Penduduk usia 15 tahun ke atas, 2024", "BPS, 2024"),
        keyFigure("Rata-rata lama sekolah", "9,0 thn", "Penduduk 25 tahun ke atas, 2024", "BPS, 2024"),
        keyFigure("Harapan lama sekolah", "13,5 thn", "Anak usia 7 tahun, 2024", "BPS, 2024"),
        keyFigure("Kematian bayi", "16,7", "Per 1.000 kelahiran hidup, 2024", "BPS, 2024"),
        keyFigure("Stunting balita", "19,8%", "Survei Status Gizi Indonesia, 2024", "Kemenkes, 2024"),
        keyFigure("Pengguna internet", "79,5%", "Penduduk yang mengakses internet, 2024", "BPS / APJII, 2024"))));
  return page;
}

// ---------------------------------------------------------------- labour
export function labourView() {
  const page = h("div", { class: "page" });
  page.append(
    h("section", {},
      sectionHead("Ketenagakerjaan", "144,7 juta orang bekerja", "Tingkat pengangguran terbuka turun ke 4,91% pada Agustus 2024 — terendah sejak 2015. Pertanian masih menyerap tenaga kerja terbanyak, diikuti perdagangan dan industri."),
      h("div", { class: "key-grid" },
        keyFigure("Pengangguran (TPT)", "4,91%", "Agustus 2024; 5,45% pada Agustus 2023", "BPS, 2024"),
        keyFigure("Bekerja", "144,7 jt", "Dari 152,1 juta angkatan kerja, Agustus 2024", "BPS, 2024"),
        keyFigure("Pekerja informal", "59,2%", "Sekitar 85,7 juta orang bekerja informal", "BPS, 2024"),
        keyFigure("Setengah penganggur", "7,2 jt", "Bekerja di bawah 35 jam/minggu dan masih mencari kerja", "BPS, 2024"),
        keyFigure("Upah minimum rata-rata", "Rp3,2 jt", "Rata-rata UMP 2025 di 38 provinsi", "Kemnaker, 2025"),
        keyFigure("Pengangguran muda", "16,2%", "Usia 15–24 tahun, Agustus 2024", "BPS, 2024"))),
    h("section", {},
      h("div", { class: "grid-2" },
        chartCard("Tingkat pengangguran terbuka, 2015–2024 (% angkatan kerja)", lineChart(SERIES.unemployment, { unit: "%", label: "Tingkat pengangguran Indonesia 2015 sampai 2024" }), "BPS, Survei Angkatan Kerja Nasional, Agustus 2024"),
        chartCard("Pekerja menurut lapangan usaha, Agustus 2024 (% pekerja)", hbarChart(EMPLOYMENT.map((e) => ({ label: e.sector, value: e.share })), { unit: "%", label: "Pekerja menurut lapangan usaha 2024" }), "BPS, 2024"))),
    h("section", {},
      sectionHead("Membaca angka pengangguran", "Apa arti 4,91%?", "TPT mengukur pengangguran terbuka: orang yang tidak bekerja tetapi sedang mencari pekerjaan, mempersiapkan usaha, atau sudah diterima bekerja tetapi belum mulai. Angka ini turun karena lapangan kerja tumbuh lebih cepat daripada angkatan kerja — tetapi 59,2% pekerja masih berada di sektor informal, dan pengangguran usia muda (16,2%) tiga kali lipat rata-rata nasional."),
      h("article", { class: "chart-card" },
        h("h3", {}, "Ketenagakerjaan dalam angka"),
        h("dl", { class: "fact-list" },
          h("div", {}, h("dt", {}, "Angkatan kerja"), h("dd", {}, "152,1 juta orang — Agustus 2024")),
          h("div", {}, h("dt", {}, "Tingkat partisipasi (TPAK)"), h("dd", {}, "70,6% penduduk usia kerja aktif secara ekonomi")),
          h("div", {}, h("dt", {}, "Pekerja formal"), h("dd", {}, "59,0 juta orang (40,8% dari yang bekerja)")),
          h("div", {}, h("dt", {}, "Pekerja informal"), h("dd", {}, "85,7 juta orang (59,2% dari yang bekerja)")),
          h("div", {}, h("dt", {}, "Pengangguran berpendidikan"), h("dd", {}, "TPT lulusan SMK 8,0% — tertinggi menurut pendidikan")),
          h("div", {}, h("dt", {}, "Lapangan kerja baru 2024"), h("dd", {}, "4,8 juta orang terserap dalam setahun"))),
        sourceLine("BPS, Survei Angkatan Kerja Nasional, Agustus 2024"))));
  return page;
}

// ---------------------------------------------------------------- prices
export function pricesView() {
  const page = h("div", { class: "page" });
  page.append(
    h("section", {},
      sectionHead("Harga", "Inflasi 1,57% pada 2024", "Inflasi tahunan Desember 2024 sebesar 1,57% — terendah dalam satu dekade dan di bawah sasaran Bank Indonesia (2,5% ± 1%). Lonjakan 2022 dipicu kenaikan harga BBM bersubsidi."),
      h("div", { class: "key-grid" },
        keyFigure("Inflasi tahunan", "1,57%", "Desember 2024 (y-on-y); 2,61% pada Desember 2023", "BPS, 2024"),
        keyFigure("Inflasi inti", "2,26%", "Desember 2024 (y-on-y)", "BPS, 2024"),
        keyFigure("Inflasi bulanan", "0,44%", "Desember 2024 (m-to-m)", "BPS, 2024"),
        keyFigure("Sasaran BI", "2,5% ± 1%", "Sasaran inflasi Bank Indonesia 2024–2026", "Bank Indonesia"),
        keyFigure("IHK", "106,8", "Indeks Harga Konsumen, Desember 2024 (2022 = 100)", "BPS, 2024"),
        keyFigure("Harga pangan bergejolak", "2,0%", "Komponen volatile food, Desember 2024 (y-on-y)", "BPS, 2024"))),
    h("section", {},
      h("div", { class: "grid-2" },
        chartCard("Inflasi tahunan, 2015–2024 (% y-on-y)", lineChart(SERIES.inflation, { unit: "%", label: "Inflasi Indonesia 2015 sampai 2024" }), "BPS, 2025"),
        chartCard("Rasio gini, 2015–2024", lineChart(SERIES.gini, { unit: "", label: "Rasio gini Indonesia 2015 sampai 2024" }), "BPS, 2024", "Ketimpangan pengeluaran membaik perlahan: gini turun dari 0,402 (2015) ke 0,379 (2024)."))),
    h("section", {},
      sectionHead("Keranjang belanja", "Apa yang paling membebani harga", "Makanan, minuman, dan tembakau menyumbang seperempat bobot IHK. Kelompok perawatan pribadi mencatat inflasi tertinggi pada 2024 (5,9%), didorong harga emas perhiasan."),
      h("article", { class: "chart-card" },
        h("h3", {}, "Inflasi menurut kelompok pengeluaran, Desember 2024 (% y-on-y)"),
        hbarChart(CPI_GROUPS.map((c) => ({ label: c.group, value: c.inflation })), { unit: "%", label: "Inflasi menurut kelompok pengeluaran 2024", labelWidth: 220 }),
        h("p", { class: "chart-note" }, "Bobot terbesar: makanan, minuman & tembakau (25,1%), perumahan (19,8%), dan transportasi (12,2%)."),
        sourceLine("BPS, Indeks Harga Konsumen, Desember 2024"))));
  return page;
}

// ---------------------------------------------------------------- provinces
export function provincesView() {
  const total = PROVINCES.reduce((s, p) => s + p.pop, 0);
  const page = h("div", { class: "page" });
  const search = h("input", { type: "search", id: "prov-search", placeholder: "Cari provinsi — mis. Jawa Barat, Papua, Bali…", "aria-label": "Cari provinsi" });
  const sortSel = h("select", { id: "prov-sort", "aria-label": "Urutkan provinsi" },
    h("option", { value: "pop-desc" }, "Penduduk terbanyak"),
    h("option", { value: "pop-asc" }, "Penduduk tersedikit"),
    h("option", { value: "poverty-desc" }, "Kemiskinan tertinggi"),
    h("option", { value: "poverty-asc" }, "Kemiskinan terendah"),
    h("option", { value: "density-desc" }, "Kepadatan tertinggi"),
    h("option", { value: "name" }, "Nama (A–Z)"));
  const islandSel = h("select", { id: "prov-island", "aria-label": "Saring berdasarkan pulau" },
    h("option", { value: "all" }, "Semua pulau"),
    ...["Jawa", "Sumatera", "Kalimantan", "Sulawesi", "Bali", "Nusa Tenggara", "Maluku", "Papua"].map((i) => h("option", { value: i }, i)));
  const count = h("p", { class: "table-count", id: "prov-count" }, "");
  const tbody = h("tbody", {});
  const detail = h("aside", { class: "prov-detail", id: "prov-detail" },
    h("h3", {}, "Pilih sebuah provinsi"),
    h("p", {}, "Klik baris mana pun pada tabel untuk melihat rinciannya di sini: pangsa penduduk nasional, kepadatan, dan tingkat kemiskinan — lengkap dengan sumbernya."));

  function renderRows() {
    const q = search.value.trim().toLowerCase();
    const island = islandSel.value;
    let rows = PROVINCES.filter((p) =>
      (island === "all" || p.island === island) &&
      (q === "" || p.name.toLowerCase().includes(q)));
    const key = sortSel.value;
    const cmp = {
      "pop-desc": (a, b) => b.pop - a.pop,
      "pop-asc": (a, b) => a.pop - b.pop,
      "poverty-desc": (a, b) => b.poverty - a.poverty,
      "poverty-asc": (a, b) => a.poverty - b.poverty,
      "density-desc": (a, b) => b.density - a.density,
      name: (a, b) => a.name.localeCompare(b.name, "id"),
    }[key];
    rows = [...rows].sort(cmp);
    tbody.replaceChildren(...rows.map((p, i) => {
      const tr = h("tr", { tabindex: "0" },
        h("td", { class: "num" }, String(i + 1)),
        h("td", {}, p.name),
        h("td", {}, p.island),
        h("td", { class: "num" }, fmtNum(p.pop / 1000, 2) + " jt"),
        h("td", { class: "num" }, fmtNum((p.pop / total) * 100, 2) + "%"),
        h("td", { class: "num" }, fmtInt(p.density)),
        h("td", { class: "num" }, fmtNum(p.poverty) + "%"));
      const show = () => {
        detail.replaceChildren(
          h("h3", {}, p.name),
          h("p", { class: "prov-island" }, "Pulau ", p.island),
          h("dl", { class: "fact-list" },
            h("div", {}, h("dt", {}, "Penduduk"), h("dd", {}, fmtNum(p.pop / 1000, 2) + " juta jiwa — pertengahan 2024")),
            h("div", {}, h("dt", {}, "Pangsa nasional"), h("dd", {}, fmtNum((p.pop / total) * 100, 2) + "% dari 281,6 juta jiwa")),
            h("div", {}, h("dt", {}, "Kepadatan"), h("dd", {}, fmtInt(p.density) + " jiwa per km²")),
            h("div", {}, h("dt", {}, "Penduduk miskin"), h("dd", {}, fmtNum(p.poverty) + "% — September 2024")),
            h("div", {}, h("dt", {}, "IPM"), h("dd", {}, fmtNum(p.hdi, 2) + " — 2024")),
            h("div", {}, h("dt", {}, "PDRB per kapita"), h("dd", {}, "Rp" + fmtNum(p.grdp, 1) + " juta — 2024")),
            h("div", {}, h("dt", {}, "Perkiraan penduduk miskin"), h("dd", {}, "±" + fmtNum((p.pop * p.poverty) / 100, 0) + " ribu jiwa"))),
          sourceLine("BPS, Proyeksi Penduduk 2024; Profil Kemiskinan September 2024; IPM 2024; PDRB per Kapita 2024")); 
      };
      tr.addEventListener("click", show);
      tr.addEventListener("keydown", (e) => { if (e.key === "Enter") show(); });
      return tr;
    }));
    count.textContent = rows.length === PROVINCES.length
      ? `Menampilkan 38 provinsi · total penduduk ${fmtNum(total / 1000, 1)} juta jiwa`
      : `Menampilkan ${rows.length} dari 38 provinsi`;
  }

  search.addEventListener("input", renderRows);
  sortSel.addEventListener("change", renderRows);
  islandSel.addEventListener("change", renderRows);
  renderRows();

  const downloadBtn = h("button", { class: "btn", type: "button" }, "Unduh data provinsi (CSV)");
  downloadBtn.addEventListener("click", () => {
    const lines = ["Provinsi,Pulau,Penduduk (ribu jiwa),Pangsa (%),Kepadatan (jiwa/km2),Kemiskinan September 2024 (%),IPM 2024,PDRB per Kapita 2024 (Rp juta)"];
    for (const p of PROVINCES) lines.push([p.name, p.island, p.pop, fmtNum((p.pop / total) * 100, 2), p.density, fmtNum(p.poverty), fmtNum(p.hdi, 2), fmtNum(p.grdp, 1)].join(","));
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const a = h("a", { href: URL.createObjectURL(blob), download: "statnusa-provinsi-2024.csv" });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });

  page.append(
    h("section", {},
      sectionHead("Provinsi", "38 provinsi, satu tabel", "Penduduk pertengahan 2024 dan kemiskinan September 2024 untuk seluruh provinsi. Cari, saring menurut pulau, urutkan menurut kolomnya, lalu klik barisnya untuk rincian."),
      h("div", { class: "prov-layout" },
        h("div", { class: "prov-main" },
          h("div", { class: "table-tools" }, search, sortSel, islandSel, downloadBtn, h("a", { class: "btn", href: "#/compare" }, "Bandingkan dua provinsi →")),
          count,
          h("div", { class: "table-wrap" },
            h("table", { class: "data-table" },
              h("thead", {}, h("tr", {},
                h("th", { class: "num" }, "No"),
                h("th", {}, "Provinsi"),
                h("th", {}, "Pulau"),
                h("th", { class: "num" }, "Penduduk"),
                h("th", { class: "num" }, "Pangsa"),
                h("th", { class: "num" }, "Kepadatan"),
                h("th", { class: "num" }, "Miskin"))),
              tbody)),
          sourceLine("BPS, Proyeksi Penduduk 2024; BPS, Profil Kemiskinan September 2024 (BRS No. 07/01/Th. XXVIII, 15 Jan 2025); BPS, IPM 2024; BPS, PDRB per Kapita 2024. Jumlah seluruh provinsi (280,9 juta jiwa) sedikit di bawah angka nasional 281,6 juta karena pembulatan proyeksi per provinsi.")),
        detail)));
  return page;
}

// ---------------------------------------------------------------- compare
// Perbandingan dua provinsi: lima indikator berdampingan, dengan batang
// proporsional dan penanda "Unggul" pada indikator yang memang lebih-baik
// (kemiskinan lebih rendah; IPM dan PDRB per kapita lebih tinggi). Penduduk
// dan kepadatan hanya dibandingkan besarnya, tanpa nilai baik-buruk.
export function compareView() {
  const page = h("div", { class: "page" });
  const byName = (n) => PROVINCES.find((p) => p.name === n);
  const selA = h("select", { id: "cmp-a", "aria-label": "Provinsi pertama" },
    ...PROVINCES.map((p) => h("option", { value: p.name }, p.name)));
  const selB = h("select", { id: "cmp-b", "aria-label": "Provinsi kedua" },
    ...PROVINCES.map((p) => h("option", { value: p.name }, p.name)));
  selA.value = "DKI Jakarta";
  selB.value = "Jawa Barat";
  const verdict = h("p", { class: "cmp-verdict" }, "");
  const tableWrap = h("div", { class: "table-wrap" }, h("table", { class: "data-table compare-table" }, h("thead", {}, h("tr", {},
    h("th", {}, "Indikator"),
    h("th", { class: "num", id: "cmp-head-a" }, ""),
    h("th", { class: "num", id: "cmp-head-b" }, ""))),
    h("tbody", { id: "cmp-body" }, "")));

  const METRICS = [
    { label: "Penduduk", note: "Pertengahan 2024", get: (p) => p.pop, fmt: (v) => fmtNum(v / 1000, 2) + " jt", better: null },
    { label: "Kepadatan", note: "Jiwa per km²", get: (p) => p.density, fmt: (v) => fmtInt(v) + " jiwa/km²", better: null },
    { label: "Penduduk miskin", note: "September 2024 — lebih rendah lebih baik", get: (p) => p.poverty, fmt: (v) => fmtNum(v) + "%", better: "low" },
    { label: "IPM", note: "2024 — lebih tinggi lebih baik", get: (p) => p.hdi, fmt: (v) => fmtNum(v, 2), better: "high" },
    { label: "PDRB per kapita", note: "2024, atas dasar harga berlaku", get: (p) => p.grdp, fmt: (v) => "Rp" + fmtNum(v, 1) + " jt", better: "high" },
  ];

  function renderCompare() {
    const a = byName(selA.value);
    const b = byName(selB.value);
    page.querySelector("#cmp-head-a").textContent = a.name;
    page.querySelector("#cmp-head-b").textContent = b.name;
    let winsA = 0, winsB = 0;
    const rows = METRICS.map((m) => {
      const va = m.get(a), vb = m.get(b);
      const max = Math.max(va, vb, 0.0001);
      const winA = m.better === "high" ? va > vb : m.better === "low" ? va < vb : false;
      const winB = m.better === "high" ? vb > va : m.better === "low" ? vb < va : false;
      if (winA) winsA += 1;
      if (winB) winsB += 1;
      const cell = (p, v, win) => h("td", { class: "num cmp-cell" },
        h("p", { class: "cmp-value" }, m.fmt(v),
          win ? h("span", { class: "cmp-win" }, "Unggul") : null),
        h("div", { class: "cmp-bar" }, h("div", { class: "cmp-fill" + (win ? " win" : ""), style: `width:${Math.max(4, Math.round((v / max) * 100))}%` })));
      return h("tr", {},
        h("td", {}, h("strong", {}, m.label), h("br", {}), h("span", { class: "cmp-note" }, m.note)),
        cell(a, va, winA),
        cell(b, vb, winB));
    });
    page.querySelector("#cmp-body").replaceChildren(...rows);
    verdict.textContent = winsA === winsB
      ? `${a.name} dan ${b.name} berimbang: masing-masing unggul pada ${winsA} dari 3 indikator kesejahteraan (kemiskinan, IPM, PDRB per kapita).`
      : winsA > winsB
        ? `${a.name} unggul pada ${winsA} dari 3 indikator kesejahteraan (kemiskinan, IPM, PDRB per kapita), ${b.name} pada ${winsB}.`
        : `${b.name} unggul pada ${winsB} dari 3 indikator kesejahteraan (kemiskinan, IPM, PDRB per kapita), ${a.name} pada ${winsA}.`;
  }

  function keepDistinct(changed, other) {
    if (changed.value === other.value) {
      const i = PROVINCES.findIndex((p) => p.name === other.value);
      other.value = PROVINCES[(i + 1) % PROVINCES.length].name;
    }
    renderCompare();
  }
  selA.addEventListener("change", () => keepDistinct(selA, selB));
  selB.addEventListener("change", () => keepDistinct(selB, selA));
  const swapBtn = h("button", { class: "btn", type: "button" }, "⇄ Tukar");
  swapBtn.addEventListener("click", () => {
    const tmp = selA.value;
    selA.value = selB.value;
    selB.value = tmp;
    renderCompare();
  });

  page.append(
    h("section", {},
      sectionHead("Perbandingan", "Bandingkan dua provinsi", "Pilih dua provinsi mana pun dan lihat lima indikatornya berdampingan. Batang menunjukkan besarnya nilai secara proporsional; penanda “Unggul” hanya diberikan pada kemiskinan, IPM, dan PDRB per kapita — tiga indikator yang memang punya arah lebih baik."),
      h("div", { class: "table-tools compare-pickers" },
        h("label", { class: "cmp-label" }, "Provinsi A ", selA),
        swapBtn,
        h("label", { class: "cmp-label" }, "Provinsi B ", selB)),
      verdict,
      tableWrap,
      sourceLine("BPS, Proyeksi Penduduk 2024; BPS, Profil Kemiskinan September 2024 (BRS No. 07/01/Th. XXVIII, 15 Jan 2025); BPS, IPM 2024; BPS, PDRB per Kapita 2024.")),
    h("section", { class: "note-box" },
      h("h2", {}, "Cara membaca perbandingan ini"),
      h("p", {}, "PDRB per kapita mengukur nilai tambah ekonomi per penduduk, bukan pendapatan yang diterima setiap orang — provinsi tambang seperti Kalimantan Timur dan Papua Barat mencatat angka tinggi karena hasil tambang dibagi jumlah penduduk yang sedikit. IPM mengukur kesehatan, pendidikan, dan standar hidup; kemiskinan mengukur penduduk di bawah garis kemiskinan BPS. Ketiganya perlu dibaca bersama: provinsi dengan PDRB per kapita tinggi belum tentu punya kemiskinan rendah.")));
  renderCompare();
  return page;
}

// ---------------------------------------------------------------- about
export function aboutView() {
  const page = h("div", { class: "page" });
  page.append(
    h("section", {},
      sectionHead("Sumber & metode", "Dari mana angka-angka ini berasal", "STATNUSA adalah portal peraga statistik nasional. Setiap angka di situs ini berasal dari publikasi resmi yang tercantum di bawah, dengan tahun rilisnya. Tidak ada angka yang dikarang."),
      h("div", { class: "source-grid" }, SOURCES.map((s) =>
        h("article", { class: "source-card" },
          h("h3", {}, s.publisher),
          h("p", {}, s.items),
          h("p", { class: "source-url" }, s.url)))),
      h("article", { class: "chart-card" },
        h("h3", {}, "Metode dan definisi"),
        h("dl", { class: "fact-list" },
          h("div", {}, h("dt", {}, "PDB"), h("dd", {}, "Nilai tambah seluruh barang dan jasa yang dihasilkan dalam satu tahun. Pertumbuhan dihitung atas dasar harga konstan 2010.")),
          h("div", {}, h("dt", {}, "Inflasi"), h("dd", {}, "Perubahan Indeks Harga Konsumen (IHK) — keranjang barang dan jasa yang dikonsumsi rumah tangga di 90 kota.")),
          h("div", {}, h("dt", {}, "Pengangguran (TPT)"), h("dd", {}, "Persentase angkatan kerja yang tidak bekerja tetapi mencari pekerjaan atau mempersiapkan usaha.")),
          h("div", {}, h("dt", {}, "Kemiskinan"), h("dd", {}, "Persentase penduduk dengan pengeluaran per kapita di bawah garis kemiskinan BPS (kebutuhan makanan 2.100 kkal plus kebutuhan non-makanan).")),
          h("div", {}, h("dt", {}, "IPM"), h("dd", {}, "Indeks komposit kesehatan (harapan hidup), pendidikan (lama sekolah), dan standar hidup (pengeluaran per kapita).")),
          h("div", {}, h("dt", {}, "Rasio gini"), h("dd", {}, "Ukuran ketimpangan pengeluaran dari 0 (merata sempurna) sampai 1 (timpang sempurna)."))),
        sourceLine("Definisi mengikuti publikasi BPS; lihat bps.go.id untuk dokumentasi lengkap."))),
    h("section", {},
      sectionHead("Tentang STATNUSA", "Situs ini", "STATNUSA dibuat sebagai entri untuk kompetisi situs statistik nasional di make.fun. Situs ini statis dan berjalan sepenuhnya luring: tidak ada permintaan jaringan, tidak ada pelacak, dan tidak ada akun. Seluruh grafik digambar dari data yang tersimpan di berkas situs ini sendiri."),
      h("div", { class: "key-grid" },
        keyFigure("Halaman", "8", "Beranda, ekonomi, penduduk, ketenagakerjaan, harga, provinsi, perbandingan, dan sumber", "—"),
        keyFigure("Indikator utama", "8", "Dengan tren sepuluh tahun 2015–2024", "BPS & Bank Dunia"),
        keyFigure("Provinsi", "38", "Dengan pencarian, penyaringan, dan pengurutan", "BPS, 2024"),
        keyFigure("Grafik", "12+", "Garis, batang, donat, dan piramida penduduk", "Digambar sebagai SVG"),
        keyFigure("Jejak jaringan", "0", "Tidak ada permintaan ke luar situs ini", "Periksa di DevTools"),
        keyFigure("Ukuran muat pertama", "±90 KB", "HTML, CSS, dan JavaScript — tanpa pustaka", "—"))));
  return page;
}

export { SITE };
