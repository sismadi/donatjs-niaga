// niaga.data.js - skema dan data contoh aplikasi Niaga: penjualan, distribusi, akuntansi (helper _T ada di dataset.js kit).
// MODE DEVELOP: data contoh minimal per tabel. Naikkan datasetVersi bila skema berubah.
// Relasi: penjualan -> pelanggan, gudang. penjualan <- penjualan_item, pembayaran (rincian anak).
//         pengiriman -> penjualan, armada. stok_gudang -> gudang, produk. jurnal <- jurnal_item (-> akun).
var datasetVersi = "2026-12-20a";

var dataset = {
  // master
  pelanggan: _T("kode|nama|telepon|kota|status:option:Aktif,Nonaktif", [
    ["PLG1", "Toko Makmur", "0812-0000-2001", "Bandung", "Aktif"],
    ["PLG2", "CV Sinar Jaya", "0812-0000-2002", "Cimahi", "Aktif"]]),
  produk: _T("kode|nama|satuan|harga:rp|status:option:Aktif,Nonaktif", [
    ["PRD1", "Beras 5 kg", "karung", 68000, "Aktif"],
    ["PRD2", "Minyak Goreng 2 L", "botol", 38000, "Aktif"]]),
  gudang: _T("kode|nama|kota|status:option:Aktif,Nonaktif", [
    ["GDG1", "Gudang Pusat", "Bandung", "Aktif"],
    ["GDG2", "Gudang Cabang", "Cimahi", "Aktif"]]),
  armada: _T("kode|nama|sopir|status:option:Aktif,Nonaktif", [
    ["ARM1", "D 1234 AB", "Asep", "Aktif"],
    ["ARM2", "D 5678 CD", "Deni", "Aktif"]]),
  akun: _T("kode|nama|jenis:option:Aset,Kewajiban,Modal,Pendapatan,Beban|status:option:Aktif,Nonaktif", [
    ["1-100", "Kas", "Aset", "Aktif"],
    ["1-200", "Piutang Usaha", "Aset", "Aktif"],
    ["4-100", "Penjualan", "Pendapatan", "Aktif"]]),

  // stok per gudang (diisi manual; belum berkurang otomatis dari penjualan)
  stok_gudang: _T("gudang_id:ref:gudang|produk_id:ref:produk|stok:number", [
    [1, 1, 120], [2, 2, 80]]),

  // penjualan: alur Draft > Faktur > Lunas; rincian dan pembayaran di tabel anak
  penjualan: _T("nomor|tgl:date|pelanggan_id:ref:pelanggan|gudang_id:ref:gudang|status:option:Draft,Faktur,Lunas", [
    ["FK-001/2026", "2026-12-01", 1, 1, "Lunas"],
    ["FK-002/2026", "2026-12-10", 2, 2, "Faktur"]]),
  penjualan_item: _T("penjualan_id:ref:penjualan|produk_id:ref:produk|jumlah:number|harga:rp", [
    [1, 1, 10, 68000], [2, 2, 5, 38000]], "Rincian penjualan"),
  pembayaran: _T("penjualan_id:ref:penjualan|tgl:date|metode:option:Tunai,Transfer|jumlah:rp", [
    [1, "2026-12-03", "Transfer", 680000], [2, "2026-12-12", "Tunai", 50000]], "Pembayaran penjualan"),

  // distribusi: surat jalan, alur Disiapkan > Dikirim > Tiba
  pengiriman: _T("nomor|tgl:date|penjualan_id:ref:penjualan|armada_id:ref:armada|tujuan|status:option:Disiapkan,Dikirim,Tiba", [
    ["SJ-001/2026", "2026-12-02", 1, 1, "Jl. Merdeka No. 1, Bandung", "Tiba"],
    ["SJ-002/2026", "2026-12-11", 2, 2, "Jl. Raya Cimahi No. 5, Cimahi", "Dikirim"]]),

  // akuntansi: jurnal berpasangan debit dan kredit
  jurnal: _T("nomor|tgl:date|nama|status:option:Draft,Posting", [
    ["JU-001/2026", "2026-12-03", "Pelunasan FK-001/2026", "Posting"],
    ["JU-002/2026", "2026-12-10", "Faktur FK-002/2026", "Draft"]]),
  jurnal_item: _T("jurnal_id:ref:jurnal|akun_id:ref:akun|debit:rp|kredit:rp", [
    [1, 1, 680000, 0], [1, 2, 0, 680000], [2, 2, 190000, 0], [2, 3, 0, 190000]], "Baris jurnal")
};
