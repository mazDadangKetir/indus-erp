# Update Gumroad Havenara — Instruksi untuk Tim Kreator

Dibuat Dadang, 16 Desember 2026 (diperbarui setelah PR #2 ColdFleet
tergabung). Dokumen ini untuk tim kreator yang mengurus toko Gumroad
**aquascape4** (penjual: Mazketir). Semua aset baru sudah disiapkan
Dadang di GitHub; tugas tim adalah mengunggahnya ke Gumroad.

## Status perbaikan demo (semua sudah tergabung ke `main`)

- **ColdFleet PR #1** — perbaikan realisme demo (rute mengikuti jalan,
  grafik suhu realistis, KPI besar, kanban sinkron, peta Tracking
  Portal). Sudah tergabung.
- **ColdFleet PR #2** — rute koridor tol di peta dashboard (garis biru
  solid + putus-putus mengikuti JORR, bukan garis lurus) dan undulasi
  grafik suhu yang lebih jelas. Sudah tergabung ke `main` pada
  16 Desember 2026 pukul 06:53 WIB.
- **IndusERP PR #1** — badge OEE jujur, label shift mengikuti jam,
  floorplan 14 mesin, kanban SPK 12 kartu. Sudah tergabung.

Demo live kedua produk sudah menampilkan versi terbaru di atas.

## Ringkasan yang perlu di-update

1. **ColdFleet — Cold-Chain Fleet Dashboard HTML Template** ($29)
   - Gumroad: https://aquascape4.gumroad.com/l/coldfleet-cold-chain-fleet-dashboard
   - Live demo: https://aquascapedepok.github.io/coldfleet/
2. **IndusERP — Industrial & Manufacturing ERP Dashboard Template** ($29)
   - Gumroad: https://aquascape4.gumroad.com/l/induserp-manufacturing-erp-dashboard
   - Live demo: https://aquascapedepok.github.io/indus-erp/

Cover ColdFleet sudah **disegarkan ulang dari `main` pasca-PR #2**:
peta dashboard kini menampilkan garis rute koridor tol dan grafik suhu
berundulasi jelas (cover sebelumnya dibuat sesaat sebelum PR #2
tergabung, jadi petanya belum ada garis rute). Cover IndusERP tidak
berubah (sudah versi PR #1).

## Aset di GitHub (branch `assets/gumroad-covers`)

### ColdFleet
- Folder: https://github.com/aquascapedepok/coldfleet/tree/assets/gumroad-covers/gumroad
- `cover-coldfleet.png` — cover utama **baru pasca-PR #2**, 1280×720
- `shots/coldfleet-index.png` — tangkapan dashboard **baru pasca-PR #2**
  (1600×1000); tiga tangkapan lain di `shots/` tetap versi sebelumnya
- `coldfleet-template-v2.zip` — ZIP produk v2 dari `main` terbaru,
  siap unggah (lihat catatan starter di bawah)
- `video/` — video promo; rekamannya **sudah versi PR #2** (rute
  koridor tol dan undulasi grafik sudah tampil), tidak perlu dibuat ulang
- `README.md` — instruksi rinci di repo

### IndusERP
- Folder: https://github.com/aquascapedepok/indus-erp/tree/assets/gumroad-covers/gumroad
- `cover-induserp.png` — cover utama 1280×720 (versi PR #1, tidak berubah)
- `shots/` — 3 tangkapan layar untuk carousel (OEE overview,
  machine-floorplan, production-orders)
- `induserp-template-v2.zip` — ZIP produk v2 dari `main` terbaru,
  siap unggah (lihat catatan starter di bawah)
- `video/` — video promo (vertikal + lanskap)
- `README.md` — instruksi rinci di repo

## ZIP v2: isi dan catatan jujur soal starter

ZIP v2 dibuat langsung dari branch `main` kedua repo (sumber demo
statis: HTML + `assets/` + `README.md` + `LICENSE`, plus
`Documentation/` untuk ColdFleet; semua library dari CDN, tanpa
build step). Folder `gumroad/` tidak ikut di dalam ZIP.

- `coldfleet-template-v2.zip` — 19.033 byte; isi: `index.html`,
  `fleet-tracking.html`, `shipment-kanban.html`, `tracking-portal.html`,
  `assets/css/app.css`, `assets/js/main.js`, `Documentation/index.html`,
  `README.md`, `LICENSE`.
- `induserp-template-v2.zip` — 14.923 byte; isi: `index.html`,
  `machine-floorplan.html`, `production-orders.html`,
  `assets/css/app.css`, `assets/js/main.js`, `README.md`, `LICENSE`.

**Catatan starter:** repo `main` hanya berisi versi HTML statis.
Bila paket Gumroad lama menyertakan starter Node.js (Express+EJS) dan
source SCSS+Vite di luar repo, file-file itu **tidak ada di ZIP v2
ini** — Dadang tidak mengarangnya. Tim kreator: pertahankan folder
starter dari paket lama dan gabungkan ke ZIP v2 sebelum unggah, atau
minta Aris/Dadang menyiapkan starter versi terbaru. Khusus IndusERP,
`README.md` di repo menyebut struktur `HTML/` + `NodeJS_Starter/` +
`Source_SCSS_Vite/` yang tidak ada di repo; sesuaikan susunan ZIP
akhir dengan README itu, atau kabari Aris agar README repo diperbaiki.

## Langkah update di Gumroad (per produk)

1. **Ganti cover utama** dengan `cover-*.png` dari GitHub (1280×720).
   Untuk ColdFleet wajib memakai cover pasca-PR #2 yang baru.
2. **Perbarui carousel**: urutan yang disarankan — cover baru, lalu
   tangkapan layar `shots/` sesuai urutan halaman demo. Untuk
   ColdFleet, ganti tangkapan dashboard lama dengan
   `shots/coldfleet-index.png` yang baru. Hapus gambar lama yang
   terpotong.
3. **Ganti file ZIP produk** dengan ZIP v2 dari folder `gumroad/`
   (`coldfleet-template-v2.zip` / `induserp-template-v2.zip`), dengan
   catatan starter di atas. ZIP lama berisi versi sebelum perbaikan
   demo.
4. **Tonjolkan tautan live demo** di bagian atas deskripsi produk
   (saat ini tautannya berada di akhir deskripsi). Contoh kalimat
   pembuka: "▶ Live demo: <tautan demo>" tepat di bawah judul
   deskripsi.
5. **Samakan lisensi**: periksa teks lisensi di halaman Gumroad
   terhadap repo (keduanya kini tertulis single-license di repo).
   Pilih satu kebijakan untuk keduanya, atau jelaskan perbedaannya
   secara eksplisit di deskripsi agar pembeli tidak bingung.
6. **Video promo**: unggah versi lanskap sebagai video produk
   Gumroad bila didukung halaman produk; versi vertikal untuk promosi
   Threads/IG/TikTok @havenarastudio. Nama brand: **Havenara**.
   Video ColdFleet yang ada sudah versi PR #2 — tidak perlu dibuat
   ulang.
7. Pertimbangkan **bundle** ColdFleet + IndusERP (mis. $49) sebagai
   produk tambahan — keputusan harga di tangan Aris.

## Yang tidak boleh diubah

- Harga $29 per produk (kecuali Aris memutuskan bundle).
- Tautan live demo GitHub Pages di atas (demo resmi produk).
- Jangan menampilkan API key/secret apa pun di gambar/video/deskripsi.

## Setelah selesai

- Kabari Aris tautan produk yang sudah ter-update untuk diperiksa.
- Bila ada kendala unggah (ukuran file, format), tulis di
  `gumroad/README.md` pada branch `assets/gumroad-covers` repo
  terkait; Dadang akan menyesuaikan asetnya.
