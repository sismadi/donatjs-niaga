/* Konfigurasi aplikasi Niaga: penjualan, distribusi, akuntansi (data saja; tanpa kode). Dibaca modul bersama kit (https://kit.donat.id/):
   appInfo = identitas, awalan localStorage, kop cetak, profil bawaan (script.js, beranda.js, cetak/).
   appModul = halaman daftar (crud.js): tb, judul, sub, cols ("#nama" = appHitung), alur (tombol Lanjut), anak (tab rincian).
   appHitung = kolom hitung (hitung.js): kali | kurang | jumlah | n.
   appCetak = dokumen cetak (cetak/cetak.js). appLaporan = laporan (laporan.js). appBeranda = landing dan dashboard (beranda.js, notif.js).
   menuData = menu dan rute (menu.js). Skema tabel ada di niaga.data.js. */
var appInfo = {
  "nama": "Niaga",
  "organisasi": "Usaha Niaga Contoh",
  "deskripsi": "Penjualan beralur faktur dan pembayaran, surat jalan pengiriman, stok per gudang, dan jurnal akuntansi. Jurnal diisi manual; stok belum berkurang otomatis.",
  "prefix": "niaga",
  "kop": {
    "logo": "",
    "kota": "Bandung",
    "alamat": ["Jl. Contoh No. 1, Bandung", "Telp 022-0000-0000 | niaga@example.com"]
  },
  "profil": {
    "nama": "Nama Petugas",
    "jabatan": "Admin Penjualan",
    "peran": "Administrator",
    "unit": "Usaha Niaga Contoh",
    "email": "niaga@example.com",
    "telepon": "0812-0000-0000",
    "bio": "Ganti isi profil ini di config.js (appInfo.profil)."
  }
};

var appModul = {
  "m_pelanggan": {"tb":"pelanggan","judul":"Pelanggan","sub":"Data pelanggan dan jumlah faktur","cols":["kode","nama","telepon","kota","status","#n_penjualan_pelanggan"]},
  "m_produk": {"tb":"produk","judul":"Produk","sub":"Daftar produk dan harga jual","cols":["kode","nama","satuan","harga","status"]},
  "m_gudang": {"tb":"gudang","judul":"Gudang","sub":"Lokasi penyimpanan dan asal barang","cols":["kode","nama","kota","status","#n_stok_gudang"]},
  "m_stok": {"tb":"stok_gudang","judul":"Stok Gudang","sub":"Stok produk per gudang (diisi manual)","cols":["gudang_id","produk_id","stok"]},
  "m_armada": {"tb":"armada","judul":"Armada","sub":"Kendaraan dan sopir pengiriman","cols":["kode","nama","sopir","status","#n_pengiriman_armada"]},
  "m_akun": {"tb":"akun","judul":"Akun","sub":"Bagan akun","cols":["kode","nama","jenis","status","#n_jurnal_item_akun"]},
  "m_penjualan": {"tb":"penjualan","judul":"Penjualan","sub":"Faktur penjualan; rincian dan pembayaran ada di tab","cols":["nomor","tgl","pelanggan_id","gudang_id","#total","#dibayar","#piutang","status"],"alur":["Draft","Faktur","Lunas"],"anak":[{"tb":"penjualan_item","cols":["produk_id","jumlah","harga","#jml"]},{"tb":"pembayaran","cols":["tgl","metode","jumlah"]}]},
  "m_pengiriman": {"tb":"pengiriman","judul":"Pengiriman","sub":"Surat jalan dari faktur penjualan","cols":["nomor","tgl","penjualan_id","armada_id","tujuan","status"],"alur":["Disiapkan","Dikirim","Tiba"]},
  "m_jurnal": {"tb":"jurnal","judul":"Jurnal","sub":"Catatan jurnal debit dan kredit","cols":["nomor","tgl","nama","#debit","#kredit","#selisih","status"],"alur":["Draft","Posting"],"anak":[{"tb":"jurnal_item","cols":["akun_id","debit","kredit"]}]}
};

var appHitung = {
  "jml": {"tb":"penjualan_item","t":"Subtotal","kali":["jumlah","harga"]},
  "total": {"tb":"penjualan","t":"Total","jumlah":{"tb":"penjualan_item","kol":"#jml"}},
  "dibayar": {"tb":"penjualan","t":"Dibayar","jumlah":{"tb":"pembayaran","kol":"jumlah"}},
  "piutang": {"tb":"penjualan","t":"Piutang","kurang":["#total","#dibayar"]},
  "debit": {"tb":"jurnal","t":"Debit","jumlah":{"tb":"jurnal_item","kol":"debit"}},
  "kredit": {"tb":"jurnal","t":"Kredit","jumlah":{"tb":"jurnal_item","kol":"kredit"}},
  "selisih": {"tb":"jurnal","t":"Selisih","kurang":["#debit","#kredit"]},
  "n_penjualan_pelanggan": {"tb":"pelanggan","t":"Faktur","fmt":"angka","n":"penjualan"},
  "n_stok_gudang": {"tb":"gudang","t":"Item stok","fmt":"angka","n":"stok_gudang"},
  "n_pengiriman_armada": {"tb":"armada","t":"Pengiriman","fmt":"angka","n":"pengiriman"},
  "n_jurnal_item_akun": {"tb":"akun","t":"Baris jurnal","fmt":"angka","n":"jurnal_item"}
};

var appCetak = {
  "faktur": {"judul":"Faktur Penjualan","tb":"penjualan","nomor":"nomor","tanggal":"tgl","meta":["pelanggan_id","gudang_id","status"],"anak":{"tb":"penjualan_item","cols":["produk_id","jumlah","harga","#jml"]},"ringkas":["#total","#dibayar","#piutang"],"terbilang":"#total","ttd":[["Pelanggan","",""],["Hormat Kami","Nama Petugas","Admin Penjualan"]],"catatan":["Pembayaran dilakukan sesuai kesepakatan. Simpan faktur ini sebagai bukti."]},
  "suratjalan": {"judul":"Surat Jalan","tb":"pengiriman","nomor":"nomor","tanggal":"tgl","meta":["penjualan_id","armada_id","tujuan","status"],"catatan":["Periksa barang saat diterima. Keluhan kerusakan dicatat pada surat jalan ini."],"ttd":[["Penerima","",""],["Sopir","",""]]},
  "bukti": {"judul":"Bukti Jurnal","tb":"jurnal","nomor":"nomor","tanggal":"tgl","meta":["nama"],"anak":{"tb":"jurnal_item","cols":["akun_id","debit","kredit"]},"ttd":[["Petugas","",""],["Mengetahui","",""]],"catatan":["Dokumen ini dicetak dari aplikasi Niaga."]}
};

var appLaporan = {
  "bulanan": {"judul":"Penjualan per Bulan","sub":"Faktur, total, dan piutang per bulan; chip memilih status","tb":"penjualan","per":"tgl","pJudul":"Bulan","kolom":[["Faktur"],["Total","#total"],["Piutang","#piutang"]],"chip":"status"},
  "pelanggan": {"judul":"Penjualan per Pelanggan","sub":"Faktur, total, dibayar, dan piutang per pelanggan","tb":"penjualan","per":"pelanggan_id","kolom":[["Faktur"],["Total","#total"],["Dibayar","#dibayar"],["Piutang","#piutang"]],"chip":"status"},
  "stok": {"judul":"Stok per Gudang","sub":"Jumlah item dan stok per gudang","tb":"stok_gudang","per":"gudang_id","kolom":[["Item"],["Stok","stok"]]},
  "jurnal": {"judul":"Jurnal per Status","sub":"Jumlah jurnal dan total debit per status","tb":"jurnal","per":"status","pJudul":"Status","kolom":[["Jumlah"],["Total","#debit"]]}
};

var appBeranda = {
  "istilah": "Faktur",
  "tunggu": "Draft",
  "tungguTeks": "belum difakturkan",
  /* Kunci landing (dibaca landing.js lewat beranda.js): tema, hero, gerak, ikon*, logo, detik, slides.
     hero.gen dan slides[].gen = ilustrasi gen.js "slug/varian/mode" (slug niche = niaga). */
  "tema": {"palet": "laut", "font": "sans", "sudut": "bulat", "kartu": "bayangan"},
  "hero": {"layout": "foto", "gen": "niaga/0/scene", "gelap": 0.6, "tinggi": 460, "tinggiPonsel": 560},
  "gerak": {"hero": "geser", "kartu": "angkat"},
  "ikonOpasitas": 0.12, "logo": "donat", "detik": 7,
  "slides": [
    {"kelas":"v0","gen":"niaga/1/scene","art":"cart","judul":"Niaga","teks":"Jual, kirim, dan catat pembukuan dari satu aplikasi.","tombol":[["Buka Dashboard","dashboard"],["Penjualan","m_penjualan-m_penjualan"]]},
    {"kelas":"v1","gen":"niaga/2/scene","art":"process","pill":"Distribusi","judul":"Dari faktur sampai barang tiba","teks":"Faktur diterbitkan, surat jalan dibuat, barang dikirim. Saat ini {tunggu} faktur belum difakturkan.","tombol":[["Penjualan","m_penjualan-m_penjualan"],["Pengiriman","m_pengiriman-m_pengiriman"]]},
    {"kelas":"v2","gen":"niaga/3/scene","art":"laporan","pill":"Akuntansi","judul":"Pembukuan yang rapi","teks":"{akun} akun dan {jurnal} jurnal. Piutang dan laporan dibaca dari data yang sama.","tombol":[["Jurnal","m_jurnal-m_jurnal"],["Penjualan per Pelanggan","lap-pelanggan"]]}
  ],
  "kpi": [
    {"nama":"Jumlah Pelanggan","icon":"person","tb":"pelanggan"},
    {"nama":"Jumlah Produk","icon":"database","tb":"produk"},
    {"nama":"Jumlah Faktur","icon":"struk","tb":"penjualan"},
    {"nama":"Total Penjualan","icon":"koin","tb":"penjualan","jumlah":"#total"}
  ],
  "kpi2": [
    {"nama":"Belum Difakturkan","icon":"bel","tunggu":1},
    {"nama":"Piutang Berjalan","icon":"uang","tb":"penjualan","jumlah":"#piutang","saring":{"status":"Faktur"}},
    {"nama":"Faktur Lunas","icon":"check","tb":"penjualan","saring":{"status":"Lunas"}},
    {"nama":"Sedang Dikirim","icon":"process","tb":"pengiriman","saring":{"status":"Dikirim"}}
  ],
  "bar": {"judul":"Penjualan per Pelanggan (Rp ribu)","tb":"penjualan","per":"pelanggan_id","jumlah":"#total","bagi":1000,"satuan":"ribu"},
  "terbaru": {"tb":"penjualan","tgl":"tgl","kolom":["tgl","nomor","pelanggan_id","#total"]},
  "alur": {"judul":"Satu alur dari penjualan ke pembukuan","teks":"Setiap faktur dicatat sekali, lalu dipakai oleh surat jalan, laporan, dan dashboard.","langkah":[["Master","Pelanggan, produk, gudang, armada, dan akun."],["Penjualan","Draft, faktur, lunas; rincian dan pembayaran di tab."],["Pengiriman","Surat jalan: disiapkan, dikirim, tiba."],["Akuntansi","Jurnal debit dan kredit serta laporan."]]}
};

// Warna aksen per palet. laut = aksen asli aksen.js (navy, biru, emas, langit, hijau, indigo), maka kosong.
// Palet lain: biru dan navy ikut tema (--pColor, --pDarkColor) agar benda ilustrasi hero senada; emas, langit, hijau, indigo dipilih selaras dengan palet.
var appAksenPalet = {
  laut: {},
  hutan:  { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f2c14e", langit: "#4fb3bf", hijau: "#9bd36a", indigo: "#5b6fc9" },
  senja:  { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#fcd34d", langit: "#38a3c4", hijau: "#5aa469", indigo: "#7c5cbf" },
  anggur: { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f4c95d", langit: "#5bb5d9", hijau: "#58b28a", indigo: "#6366d1" },
  batu:   { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f2b544", langit: "#4fa3d1", hijau: "#4fa57a", indigo: "#6b73c9" },
  mawar:  { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f6c453", langit: "#4fb0c6", hijau: "#58b08a", indigo: "#7c6bd6" },
  emas:   { biru: "var(--pColor)", navy: "var(--pDarkColor)", emas: "#f7d58b", langit: "#5fb3c9", hijau: "#6a9e5b", indigo: "#6b5b95" }
};
var appAksen = {
  // lapisan: false = tanpa lapisan gelap transparan di atas hero; bulat: false = tanpa bulatan transparan besar.
  // warna dasar hero mengikuti tema (appBeranda.tema.palet): --pColor ke --pDarkColor.
  ilustrasi: { benda: "aksen", latar: ["var(--pColor)", "var(--pDarkColor)"], lapisan: false, bulat: false, kilau: true },
  // latar dari gen.js: pada = "body" atau selector; gen = "b-xxx" (prop) atau "slug/varian/mode" (scene); daftar = bergilir per elemen
  latar: [
    // body: donut chart besar berputar pelan di kanan atas, dan satu kecil di kanan bawah
    { pada: "body", gen: "b-don", ukuran: 380, posisi: { kanan: -120, atas: -120 }, opasitas: 0.14, putar: 160 },
    { pada: "body", gen: "b-don", ukuran: 120, posisi: { kanan: "6%", bawah: "8%" }, opasitas: 0.14 },
    // hero: cincin donut chart di sudut kanan atas (depan: tampil di atas slide)
    { pada: ".lp-slider", gen: "b-don", ukuran: 230, posisi: { kanan: -70, atas: -70 }, opasitas: 0.4, depan: true },
    // kartu angka: bentuk bergilir per kartu
    { pada: ".card.aksen", gen: ["b-gra", "b-don", "b-pie"], ukuran: 40, posisi: { kanan: 14, bawah: 8 }, opasitas: 0.55 }
  ]
};
// pilih warna aksen sesuai palet aktif; palet tidak dikenal = aksen asli
appAksen.warna = appAksenPalet[appBeranda.tema.palet] || {};

var menuData = {
  "rute": { "beranda": "beranda/beranda/1", "dashboard": "beranda/dashboard/1", "profil": "beranda/profil/1", "m_pelanggan-m_pelanggan": "m_pelanggan/m_pelanggan/1", "m_produk-m_produk": "m_produk/m_produk/1", "m_gudang-m_gudang": "m_gudang/m_gudang/1", "m_stok-m_stok": "m_stok/m_stok/1", "m_armada-m_armada": "m_armada/m_armada/1", "m_akun-m_akun": "m_akun/m_akun/1", "m_penjualan-m_penjualan": "m_penjualan/m_penjualan/1", "m_pengiriman-m_pengiriman": "m_pengiriman/m_pengiriman/1", "m_jurnal-m_jurnal": "m_jurnal/m_jurnal/1", "lap-bulanan": "lap/bulanan/semua", "lap-pelanggan": "lap/pelanggan/semua", "lap-stok": "lap/stok/1", "lap-jurnal": "lap/jurnal/1" },
  "nav": [
    {"id":1,"parent_id":0,"slot":1,"nama":"Beranda","singkat":"Beranda","deskripsi":"","url":"beranda","ikon":"house"},
    {"id":2,"parent_id":0,"slot":3,"nama":"Dashboard","singkat":"Dashboard","deskripsi":"Ringkasan data","url":"dashboard","ikon":"menu"},
    {"id":3,"parent_id":0,"slot":2,"nama":"Data Master","singkat":"Master","deskripsi":"","url":"","ikon":"database"},
    {"id":4,"parent_id":3,"nama":"Pelanggan","singkat":"Pelanggan","deskripsi":"Data pelanggan","url":"m_pelanggan-m_pelanggan","ikon":""},
    {"id":5,"parent_id":3,"nama":"Produk","singkat":"Produk","deskripsi":"Produk dan harga jual","url":"m_produk-m_produk","ikon":""},
    {"id":6,"parent_id":3,"nama":"Gudang","singkat":"Gudang","deskripsi":"Lokasi penyimpanan","url":"m_gudang-m_gudang","ikon":""},
    {"id":7,"parent_id":3,"nama":"Stok Gudang","singkat":"Stok","deskripsi":"Stok produk per gudang","url":"m_stok-m_stok","ikon":""},
    {"id":8,"parent_id":3,"nama":"Armada","singkat":"Armada","deskripsi":"Kendaraan dan sopir","url":"m_armada-m_armada","ikon":""},
    {"id":9,"parent_id":3,"nama":"Akun","singkat":"Akun","deskripsi":"Bagan akun","url":"m_akun-m_akun","ikon":""},
    {"id":10,"parent_id":0,"slot":4,"nama":"Penjualan","singkat":"Jual","deskripsi":"","url":"","ikon":"cart"},
    {"id":11,"parent_id":10,"nama":"Penjualan","singkat":"Penjualan","deskripsi":"Faktur, pembayaran, dan piutang","url":"m_penjualan-m_penjualan","ikon":""},
    {"id":12,"parent_id":10,"nama":"Pengiriman","singkat":"Pengiriman","deskripsi":"Surat jalan dan status kirim","url":"m_pengiriman-m_pengiriman","ikon":""},
    {"id":13,"parent_id":0,"slot":4,"nama":"Akuntansi","singkat":"Akuntansi","deskripsi":"","url":"","ikon":"buku"},
    {"id":14,"parent_id":13,"nama":"Jurnal","singkat":"Jurnal","deskripsi":"Jurnal debit dan kredit","url":"m_jurnal-m_jurnal","ikon":""},
    {"id":15,"parent_id":0,"slot":4,"nama":"Laporan","singkat":"Laporan","deskripsi":"","url":"","ikon":"chart"},
    {"id":16,"parent_id":15,"nama":"Penjualan per Bulan","singkat":"Per Bulan","deskripsi":"Faktur dan piutang per bulan","url":"lap-bulanan","ikon":""},
    {"id":17,"parent_id":15,"nama":"Penjualan per Pelanggan","singkat":"Pelanggan","deskripsi":"Total, dibayar, dan piutang","url":"lap-pelanggan","ikon":""},
    {"id":18,"parent_id":15,"nama":"Stok per Gudang","singkat":"Stok","deskripsi":"Stok tiap gudang","url":"lap-stok","ikon":""},
    {"id":19,"parent_id":15,"nama":"Jurnal per Status","singkat":"Jurnal","deskripsi":"Draft dan posting","url":"lap-jurnal","ikon":""},
    {"id":20,"parent_id":0,"slot":5,"nama":"Profil","singkat":"Profil","deskripsi":"Akun dan hak akses","url":"profil","ikon":"person"}
  ]
};
