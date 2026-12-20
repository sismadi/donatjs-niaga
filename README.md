# Niaga

Aplikasi penjualan, distribusi, dan akuntansi dalam satu alur, dibangun dengan DonatJS (mode dataset, tanpa server). Satu faktur penjualan dipakai ulang oleh surat jalan, laporan piutang, dan dashboard.

## Isi folder

| Berkas | Fungsi |
|---|---|
| `index.html` | Kerangka halaman. Memuat kit dari `https://kit.donat.id/` (termasuk `landing`, `gen`, `aksen`) dan dua berkas aplikasi di bawah. |
| `config.js` | Data konfigurasi saja, tanpa kode: identitas, halaman daftar, kolom hitung, cetak, laporan, beranda, aksen, menu, dan rute. |
| `niaga.data.js` | Skema tabel dan data contoh. |

Nama folder = slug = alamat demo (`app.donat.id/niaga`). Slug yang sama dipakai sebagai niche ilustrasi `gen.js` (`niaga/0/scene` dan seterusnya).

## Fitur

- **Master:** pelanggan, produk, gudang, armada, akun, dan stok per gudang.
- **Penjualan:** faktur beralur `Draft → Faktur → Lunas`, dengan tab rincian barang dan tab pembayaran. Total, dibayar, dan piutang dihitung otomatis.
- **Distribusi:** surat jalan beralur `Disiapkan → Dikirim → Tiba`, terhubung ke faktur dan armada.
- **Akuntansi:** jurnal debit dan kredit beralur `Draft → Posting`, dengan selisih per jurnal.
- **Cetak:** Faktur Penjualan (dengan terbilang), Surat Jalan, Bukti Jurnal.
- **Laporan:** Penjualan per Bulan, Penjualan per Pelanggan, Stok per Gudang, Jurnal per Status.
- **Dashboard dan beranda:** KPI, grafik penjualan per pelanggan, daftar faktur terbaru.

## Model data

```
pelanggan ─┐
gudang ────┼─< penjualan ─┬─< penjualan_item >─ produk
           │              ├─< pembayaran
           │              └─< pengiriman >─ armada
gudang ─< stok_gudang >─ produk
jurnal ─< jurnal_item >─ akun
```

`<` = satu ke banyak. Tabel anak (`*_item`, `pembayaran`) selalu memakai kolom `<induk>_id`.

Kolom hitung (`appHitung`):

- `jml` = jumlah × harga per baris rincian
- `total` = jumlah semua `jml` dalam satu faktur
- `dibayar` = jumlah semua pembayaran faktur
- `piutang` = `total` − `dibayar`
- `debit`, `kredit`, `selisih` = total sisi jurnal dan selisihnya

## Menjalankan

Berkas dibaca lewat `fetch`, jadi buka lewat server, bukan `file://`:

```bash
python3 -m http.server 8000
# buka http://localhost:8000/niaga/
```

Perlu koneksi internet, karena kit dimuat dari `kit.donat.id`.

## Mengubah tampilan dan identitas

Semua di `config.js`:

- **Identitas dan kop cetak:** `appInfo` (`nama`, `organisasi`, `kop.alamat`, `profil`).
- **Palet warna:** `appBeranda.tema.palet`. Pilihan: `laut` (bawaan), `hutan`, `senja`, `anggur`, `batu`, `mawar`, `emas`. Warna aksen ikut otomatis lewat `appAksenPalet`.
- **Latar dekoratif (donat, grafik):** `appAksen.latar`.
- **Ilustrasi hero dan slide:** `appBeranda.hero.gen` dan `slides[].gen`, format `slug/varian/mode`.
- **Mematikan aksen:** hapus baris `aksen.js` di `index.html`, atau buka dengan `?polos`.

## Batasan saat ini

- Jurnal diisi manual, belum dibuat otomatis dari faktur atau pembayaran.
- Stok gudang diisi manual, belum berkurang otomatis saat ada penjualan.
- Belum ada mutasi stok antar gudang, pembelian dan pemasok, atau pajak (PPN).
- Belum ada laporan keuangan formal (neraca, laba rugi).
- Data contoh hanya beberapa baris per tabel (mode develop).

## Menaikkan versi

Setelah skema di `niaga.data.js` berubah, naikkan `datasetVersi` di berkas itu. Setelah `config.js` atau `niaga.data.js` berubah, naikkan juga `?v=` pada tag `<script>` keduanya di `index.html` agar tidak tertahan cache browser.
