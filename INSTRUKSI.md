# Instruksi Niaga

Dua bagian: **A. Cara memakai** (alur kerja harian) dan **B. Cara mengembangkan** (menambah tabel atau halaman).

## A. Cara memakai

### 1. Siapkan data master (sekali di awal)

Menu **Data Master**:

1. **Pelanggan**: kode, nama, telepon, kota.
2. **Pemasok**: kode, nama, telepon, kota.
3. **Produk**: kode, nama, kategori, satuan, harga jual. Kolom stok gudang dan toko ikut tampil di halaman ini (diisi lewat menu Lokasi).
4. **Armada**: plat kendaraan dan nama sopir.
5. **Diskon**: macam-macam diskon (kode, nama, kelompok Penjualan atau Pembelian, tipe Persen atau Nominal, tarif acuan). Contoh: Diskon Pelanggan Tetap 5%, Diskon Volume 3%, Promo Musiman 10%, Diskon Tunai 2%, Potongan Harga Rp10.000, Diskon Pemasok 5%.
6. **Kontak**: buku alamat untuk pihak di luar pelanggan, pemasok, dan sopir. Pilih kategori (Karyawan, Bank, Lainnya), lalu isi telepon, email, dan kota. Pelanggan dan pemasok dicatat di menu masing-masing, sopir di Armada.

Bagan akun ada di **Akuntansi → Akun** (lihat langkah 7).

### 2. Atur lokasi dan stok

Menu **Lokasi**:

1. **Gudang** atau **Toko**: tambah lokasi (kode, nama, kota). Daftar menampilkan **Jenis barang** dan **Total stok** tiap lokasi.
2. Klik satu baris gudang atau toko. Halaman detail terbuka dengan tab daftar barang dan jumlah stok di lokasi itu.
3. Di tab itu, tambah baris: pilih produk dan isi jumlah stok. Ubah jumlahnya dengan mengedit baris yang sama.
4. Stok diisi manual dan belum berubah otomatis oleh transaksi atau distribusi.

### 3. Transaksi jual

Menu **Transaksi → Jual**:

1. Tambah faktur: nomor, tanggal, pelanggan, gudang asal, dan **distribusi** (`Ambil di Toko`, `Ambil di Gudang`, `Kirim Armada Sendiri`, atau `Kirim Ekspedisi`). Untuk pengiriman, isi alamat tujuan. Status awal `Draft`; faktur yang masih `Draft` berfungsi sebagai keranjang pesanan.
2. Buka faktur, tab rincian: tambah baris produk, jumlah, dan harga (acuan: harga di Data Master → Produk). Untuk pengiriman, tambahkan barang **Ongkos Kirim** sebagai satu baris. Subtotal muncul otomatis.
3. Bila ada diskon, buka tab **diskon**: pilih jenis diskon dan isi jumlah rupiahnya. Hitung sendiri dari tarif acuan di master Diskon (misalnya 5% × subtotal). **Total** = subtotal − diskon; satu faktur boleh punya beberapa diskon.
4. Tekan **Lanjut** untuk mengubah status ke `Faktur`, lalu cetak **Faktur Penjualan**.
5. Catat pembayaran di tab **pembayaran** (tanggal, metode: Tunai, Transfer, QRIS, Kartu Debit, atau E-Wallet; jumlah; boleh dicicil). Kolom **Dibayar** dan **Piutang** ikut berubah. Semua pembayaran juga terlihat di **Transaksi → Pembayaran**.
6. Saat piutang menjadi 0, tekan **Lanjut** sampai status `Lunas`.

### 3a. Pembayaran

Menu **Transaksi → Pembayaran** menampilkan semua pembayaran faktur penjualan dalam satu daftar: faktur, tanggal, metode, dan jumlah. Pembayaran baru bisa ditambah di sini (pilih fakturnya) atau di tab pembayaran pada halaman faktur; hasilnya sama. Total, dibayar, dan piutang per faktur dibaca di **Transaksi → Jual**.

Faktur belum otomatis membuat surat jalan, mengurangi stok, atau masuk jurnal. Untuk pengiriman nyata, buat surat jalan di **Distribusi → Keluar**.

### 3b. Kasir (penjualan tunai di tempat)

Menu **Kasir → Katalog Kasir**:

1. Cari produk atau pilih chip kategori, lalu klik kartu produk untuk memasukkannya ke keranjang. Klik lagi untuk menambah jumlah.
2. Tekan tombol **Keranjang**. Atur jumlah dengan tombol plus dan minus, atau hapus barang.
3. Pilih **Tunai** (isi uang diterima atau pilih Uang pas, kembalian muncul otomatis) atau **QRIS** (minta pembeli memindai, pastikan dana masuk, lalu tekan Sudah dibayar, simpan).
4. Setelah berhasil, tekan **Cetak Struk Kasir** bila perlu, atau **Transaksi baru**.

Transaksi tersimpan di **Kasir → Penjualan Kasir** dengan nomor `KS-001/2026` dan status `Selesai`. Omzetnya muncul sebagai KPI **Omzet Kasir** di dashboard dan dilaporkan di **Laporan → Penjualan Kasir per Bulan**; angka ini tidak termasuk dalam Total Penjualan faktur. Kategori dikelola di **Data Master → Kategori**, dan kategori setiap produk diatur di **Data Master → Produk**. Untuk menampilkan gambar QRIS, isi `appInfo.qris` di `config.js` dengan alamat berkas gambar.

Kasir tidak membuat piutang atau surat jalan, tidak mengurangi stok, dan tidak membuat jurnal. Keranjang kasir yang belum dibayar hilang bila halaman dimuat ulang. Untuk penjualan ke pelanggan dengan piutang atau pengiriman, pakai **Transaksi → Jual**.

### 4. Transaksi beli

Menu **Transaksi → Beli**:

1. Tambah pembelian: nomor, tanggal, pemasok, gudang tujuan. Status awal `Draft`.
2. Di tab rincian, isi produk, jumlah, dan harga beli. Subtotal muncul otomatis.
3. Bila pemasok memberi potongan, isi di tab **diskon** (jenis dan jumlah rupiah). **Total** = subtotal − diskon.
4. Tekan **Lanjut** ke `Dipesan`, lalu cetak **Pesanan Pembelian** untuk pemasok.
5. Catat pembayaran ke pemasok di tab **pelunasan**. Kolom **Dibayar** dan **Utang** ikut berubah.
6. Saat utang menjadi 0, tekan **Lanjut** sampai status `Lunas`.

### 5. Distribusi keluar

Menu **Distribusi → Keluar** (barang untuk penjualan):

1. Tambah surat jalan: nomor, tanggal, faktur penjualan, armada, alamat tujuan. Status awal `Disiapkan`.
2. Klik baris, lalu di tab barang isi produk dan jumlah yang dikirim.
3. Cetak **Surat Jalan** dan bawa bersama barang.
4. **Lanjut** ke `Dikirim` saat berangkat, lalu `Tiba` setelah diterima pelanggan.

### 6. Distribusi masuk

Menu **Distribusi → Masuk** (barang dari pembelian):

1. Tambah penerimaan: nomor, tanggal, pembelian terkait, gudang tujuan. Status awal `Dalam Perjalanan`.
2. Klik baris, lalu di tab barang isi produk dan jumlah yang diterima.
3. Saat barang tiba dan diperiksa, tekan **Lanjut** ke `Diterima`, lalu cetak **Bukti Penerimaan Barang**.
4. Tambahkan jumlah yang diterima ke stok gudang di menu **Lokasi** (belum otomatis).

### 7. Siapkan akun dan catat jurnal

Menu **Akuntansi → Akun**: isi bagan akun (kode, nama, jenis). Minimal ada Kas, Piutang Usaha, Utang Usaha, Persediaan, dan Penjualan untuk contoh jurnal di bawah.

Menu **Akuntansi → Jurnal**. Jurnal dicatat manual. Setiap jurnal harus seimbang (kolom **Selisih** = 0) sebelum diposting.

Faktur penjualan Rp190.000:

| Akun | Debit | Kredit |
|---|---:|---:|
| Piutang Usaha | 190.000 | 0 |
| Penjualan | 0 | 190.000 |

Pelunasan Rp680.000 dari pelanggan:

| Akun | Debit | Kredit |
|---|---:|---:|
| Kas | 680.000 | 0 |
| Piutang Usaha | 0 | 680.000 |

Pembelian Rp1.920.000 (belum dibayar):

| Akun | Debit | Kredit |
|---|---:|---:|
| Persediaan | 1.920.000 | 0 |
| Utang Usaha | 0 | 1.920.000 |

Faktur penjualan Rp190.000 dengan potongan harga Rp10.000:

| Akun | Debit | Kredit |
|---|---:|---:|
| Piutang Usaha | 180.000 | 0 |
| Diskon Penjualan | 10.000 | 0 |
| Penjualan | 0 | 190.000 |

Pembelian dengan diskon dicatat bersih: Persediaan dan Utang Usaha sebesar total setelah diskon.

Setelah seimbang, tekan **Lanjut** untuk mengubah status ke `Posting`. Cetak **Bukti Jurnal** bila perlu.

### 8. Saldo akun dan Neraca Saldo

Menu **Akuntansi** (Akun, Neraca Saldo, dan Ringkasan per Jenis Akun):

- **Akun** (Akuntansi): selain bagan akun, tiap akun menampilkan total debit, kredit, dan saldo. Klik akun untuk melihat baris jurnal yang membentuknya. Jangan menambah baris di tab itu; catat lewat **Jurnal** agar jurnal tetap berpasangan.
- **Neraca Saldo** (Akuntansi): semua akun dengan debit, kredit, dan saldo. Chip di atas memilih jenis akun. Total debit seluruh akun harus sama dengan total kredit.
- **Ringkasan per Jenis Akun** (Akuntansi): jumlah akun, debit, kredit, dan saldo per jenis. Laba = Pendapatan dan Beban digabung; neraca seimbang bila Aset = Kewajiban + Modal + Laba.

Ketiganya menghitung semua baris jurnal, termasuk jurnal `Draft`. Posting dulu jurnal yang sudah benar sebelum membaca angkanya.

### 9. Baca laporan

Menu **Laporan** (laporan akuntansi ada di menu Akuntansi: **Jurnal per Status**, yaitu jumlah jurnal dan total debit untuk Draft dan Posting, serta Neraca Saldo dan Ringkasan per Jenis Akun):

- **Penjualan per Bulan**: jumlah faktur, total, dan piutang per bulan. Chip di atas memilih status.
- **Penjualan per Pelanggan**: total, dibayar, dan piutang tiap pelanggan.
- **Pembelian per Pemasok**: total, dibayar, dan utang tiap pemasok.
- **Stok per Gudang**: jenis barang dan stok per gudang.
- **Penjualan Kasir per Bulan**: transaksi dan omzet penjualan tunai di kasir per bulan; chip memilih metode bayar.
- **Penjualan per Distribusi**: jumlah faktur, total, dibayar, dan piutang per pilihan distribusi; chip memilih status.
- **Pembayaran per Metode**: jumlah pembayaran dan total rupiah per metode bayar faktur.
- **Diskon Penjualan per Jenis** dan **Diskon Pembelian per Jenis**: jumlah pemakaian dan total rupiah tiap jenis diskon.

Dashboard menampilkan ringkasan: total penjualan (faktur), omzet kasir, piutang berjalan, utang berjalan, dan pengiriman yang sedang berjalan.

## B. Cara mengembangkan

### Menambah tabel dan halaman baru

Urutan dan tempatnya:

1. **`niaga.data.js`**: tambah tabel dengan `_T("kolom|kolom:tipe", [[...]])`. Tipe: `date`, `number`, `rp`, `ref:<tabel>`, `option:A,B,C`, `textarea`. Baris relasi memakai nomor urut baris tabel tujuan (mulai 1). Tabel anak wajib punya kolom `<induk>_id:ref:<induk>`. Naikkan `datasetVersi`.
2. **`config.js` → `appModul`**: tambah halaman dengan `tb`, `judul`, `sub`, `cols`. Tambah `alur` untuk tombol Lanjut, dan `anak` untuk tab rincian. Kolom `#nama` merujuk `appHitung`.
3. **`config.js` → `appHitung`** (bila perlu): jenis `kali`, `kurang`, `jumlah`, atau `n` (hitung baris tabel anak).
4. **`config.js` → `menuData`**: tambah rute di `rute` (`"m_xxx-m_xxx": "m_xxx/m_xxx/1"`) dan satu entri di `nav` dengan `url` yang sama. Rute laporan berbentuk `lap/<nama>/1`, atau `/semua` bila memakai chip.
5. **Opsional:** `appCetak` untuk dokumen cetak, `appLaporan` untuk laporan, `appBeranda.kpi` untuk kartu dashboard.

### Menambah submenu ke grup menu

Grup (Lokasi, Transaksi, Distribusi, Akuntansi, Laporan) adalah entri `nav` dengan `parent_id: 0`, `url: ""`, dan `slot`. Submenu adalah entri dengan `parent_id` berisi `id` grup itu. Contoh menambah submenu "Retur" ke Transaksi: salin satu submenu Transaksi, beri `id` baru, `parent_id` = `id` Transaksi, dan `url` rute baru.

### Menambah tab rincian di halaman detail

Halaman detail yang dibuka saat baris diklik dibentuk dari `anak` pada `appModul`. Contoh gudang:

```js
"m_gudang": {"tb":"gudang", ..., "anak":[{"tb":"stok_gudang","cols":["produk_id","stok"]}]}
```

Syaratnya, tabel anak (`stok_gudang`) punya kolom `gudang_id:ref:gudang`. Satu halaman boleh punya beberapa tab (lihat `m_penjualan`: rincian, diskon, dan pembayaran). Untuk jenis lokasi atau dokumen baru, salin polanya: tabel induk, tabel anak, modul, kolom hitung, rute, dan menu.

### Daftar periksa sebelum rilis

- [ ] Setiap nilai `ref` pada data contoh menunjuk baris yang ada.
- [ ] Setiap nilai `option` ada di daftar opsinya, dan setiap nilai `alur` ada di opsi `status`.
- [ ] Setiap `#nama` di `cols`, `kolom`, dan `kpi` ada di `appHitung` dengan tabel yang sama.
- [ ] Setiap `url` di `nav` punya rute, dan setiap rute punya `nav`.
- [ ] `datasetVersi` dan `?v=` di `index.html` sudah dinaikkan.
- [ ] Dibuka lewat server lokal, tidak ada galat di konsol.
- [ ] Hard refresh (Ctrl+Shift+R) setelah deploy untuk menghindari cache lama.

### Jika tampilan tidak sesuai

| Gejala | Penyebab umum | Tindakan |
|---|---|---|
| Hero memakai ikon, bukan ilustrasi | Slug `niaga` belum ada di `gen.data.js`, atau `config.js` lama masih di cache | Cek slug dan varian di `gen.data.js`; hard refresh |
| Donat dekoratif tidak muncul | `aksen.js` belum termuat, atau `appAksen` tidak ada | Cek tab Network dan isi `config.js` |
| Donat oranye di sidebar tidak muncul | `kit/style.css` belum diperbarui atau versinya belum dinaikkan | Perbarui `style.css` kit dan naikkan `?v=` |
| Halaman kosong saat dibuka langsung | Dibuka lewat `file://` | Jalankan server lokal |
| Kolom hitung kosong | Nama `#...` salah, atau tabel anak tanpa `<induk>_id` | Samakan nama dan periksa relasi |
