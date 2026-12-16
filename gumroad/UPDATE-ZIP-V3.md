# Update Gumroad — ZIP v3 (Lengkap) Menggantikan v2

Dibuat Dadang, 16 Desember 2026. Dokumen ini melengkapi `UPDATE-ZIP-VIDEO.md`.

## Temuan

ZIP v2 yang sudah terunggah di Gumroad (ColdFleet 18.6 KB, IndusERP 14.6 KB)
hanya berisi HTML statis. Folder **NodeJS_Starter** dan **Source_SCSS_Vite**
yang dijanjikan deskripsi produk tidak ikut, sehingga pembeli menerima paket
yang lebih sedikit dari yang dijanjikan.

## Perbaikan: ZIP v3

- ColdFleet: https://github.com/aquascapedepok/coldfleet/blob/assets/gumroad-covers/gumroad/coldfleet-template-v3.zip (75 KB)
- IndusERP: https://github.com/aquascapedepok/indus-erp/blob/assets/gumroad-covers/gumroad/induserp-template-v3.zip (63 KB)

Isi v3 (sudah teruji):
- HTML statis yang sama persis dengan v2 terunggah.
- Starter Node.js Express/EJS — teruji jalan.
- Sumber SCSS/Vite — teruji berhasil di-build.
- Lisensi: ColdFleet single-license (sesuai deskripsinya), IndusERP MIT.

## Yang perlu dilakukan tim kreator

1. Ganti file unduhan kedua produk Gumroad dengan ZIP v3 di atas.
2. Pastikan ukuran file di halaman produk berubah (75 KB / 63 KB).
3. Kabari Aris setelah selesai — setelah itu promosi Threads @havenarastudio
   dijalankan Dadang (ColdFleet hari ini, IndusERP besok pagi).

Detail pengujian: `LAPORAN-ZIP-V3.md` di folder yang sama.
