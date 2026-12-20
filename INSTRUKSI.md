# Instruksi Niaga

Dua bagian: **A. Cara memakai** (alur kerja harian) dan **B. Cara mengembangkan** (menambah tabel atau halaman).

## A. Cara memakai

### 1. Siapkan data master (sekali di awal)

Menu **Data Master**:

1. **Pelanggan**: kode, nama, telepon, kota.
2. **Produk**: kode, nama, satuan, harga jual.
3. **Gudang**: lokasi penyimpanan.
4. **Stok Gudang**: pilih gudang dan produk, isi jumlah stok. Diisi manual.
5. **Armada**: plat kendaraan dan nama sopir.
6. **Akun**: bagan akun. Minimal ada Kas, Piutang Usaha, dan Penjualan untuk contoh jurnal di bawah.

### 2. Buat penjualan

Menu **Penjualan → Penjualan**:

1. Tambah faktur: isi nomor, tanggal, pelanggan, gudang asal. Status awal `Draft`.
2. Buka faktur, tab **penjualan_item**: tambah baris produk, jumlah, dan harga. Subtotal dan total muncul otomatis.
3. Tekan **Lanjut** untuk mengubah status ke `Faktur`.
4. Cetak **Faktur Penjualan** untuk diberikan ke pelanggan.

### 3. Catat pembayaran

1. Di faktur yang sama, buka tab **pembayaran**.
2. Tambah baris: tanggal, metode (Tunai atau Transfer), jumlah. Boleh dicicil.
3. Kolom **Dibayar** dan **Piutang** pada daftar penjualan ikut berubah.
4. Saat piutang menjadi 0, tekan **Lanjut** sampai status `Lunas`.

### 4. Kirim barang

Menu **Penjualan → Pengiriman**:

1. Tambah surat jalan: nomor, tanggal, faktur terkait, armada, alamat tujuan. Status awal `Disiapkan`.
2. Cetak **Surat Jalan** dan bawa bersama barang.
3. **Lanjut** ke `Dikirim` saat berangkat, lalu `Tiba` setelah diterima.

### 5. Catat jurnal

Menu **Akuntansi → Jurnal**. Jurnal belum otomatis, jadi dicatat manual. Setiap jurnal harus seimbang (kolom **Selisih** = 0) sebelum diposting.

Contoh faktur Rp190.000:

| Akun | Debit | Kredit |
|---|---:|---:|
| Piutang Usaha | 190.000 | 0 |
| Penjualan | 0 | 190.000 |

Contoh pelunasan Rp680.000:

| Akun | Debit | Kredit |
|---|---:|---:|
| Kas | 680.000 | 0 |
| Piutang Usaha | 0 | 680.000 |

Setelah seimbang, tekan **Lanjut** untuk mengubah status ke `Posting`. Cetak **Bukti Jurnal** bila perlu.

### 6. Baca laporan

Menu **Laporan**:

- **Penjualan per Bulan**: jumlah faktur, total, dan piutang per bulan. Chip di atas memilih status.
- **Penjualan per Pelanggan**: total, dibayar, dan piutang tiap pelanggan.
- **Stok per Gudang**: jumlah item dan stok per gudang.
- **Jurnal per Status**: jumlah jurnal dan total debit untuk Draft dan Posting.

Dashboard menampilkan ringkasan: total penjualan, piutang berjalan, faktur lunas, dan pengiriman yang sedang berjalan.

## B. Cara mengembangkan

### Menambah tabel dan halaman baru

Urutan dan tempatnya:

1. **`niaga.data.js`**: tambah tabel dengan `_T("kolom|kolom:tipe", [[...]])`. Tipe: `date`, `number`, `rp`, `ref:<tabel>`, `option:A,B,C`, `textarea`. Baris relasi memakai nomor urut baris tabel tujuan (mulai 1). Tabel anak wajib punya kolom `<induk>_id:ref:<induk>`. Naikkan `datasetVersi`.
2. **`config.js` → `appModul`**: tambah halaman dengan `tb`, `judul`, `sub`, `cols`. Tambah `alur` untuk tombol Lanjut, dan `anak` untuk tab rincian. Kolom `#nama` merujuk `appHitung`.
3. **`config.js` → `appHitung`** (bila perlu): jenis `kali`, `kurang`, `jumlah`, atau `n` (hitung baris tabel anak).
4. **`config.js` → `menuData`**: tambah rute di `rute` (`"m_xxx-m_xxx": "m_xxx/m_xxx/1"`) dan satu entri di `nav` dengan `url` yang sama. Rute laporan berbentuk `lap/<nama>/1`, atau `/semua` bila memakai chip.
5. **Opsional:** `appCetak` untuk dokumen cetak, `appLaporan` untuk laporan, `appBeranda.kpi` untuk kartu dashboard.

### Daftar periksa sebelum rilis

- [ ] Setiap nilai `ref` pada data contoh menunjuk baris yang ada.
- [ ] Setiap nilai `option` ada di daftar opsinya.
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
