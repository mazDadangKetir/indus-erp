# Update Gumroad — ZIP v2 & Video Promo (untuk Tim Kreator)

Dibuat Dadang, 16 Desember 2026. Dokumen ini melengkapi `UPDATE-GUMROAD.md`:
cover dan galeri baru sudah tampil di Gumroad (terima kasih), tetapi **file ZIP
produk masih versi lama** dan **video promo belum tampil**. Mohon selesaikan
dua hal itu dari aset di GitHub.

## Status per 16 Des 2026 pagi (hasil pemeriksaan Dadang)

- Cover baru + galeri: **sudah tampil** di kedua produk. ✅
- Tautan live demo: **sudah menonjol**. ✅
- ZIP produk: **masih versi lama** — ColdFleet 40.2 KB, IndusERP 56.7 KB,
  tanpa label versi. ZIP v2 dari demo terbaru belum terunggah. ❌
- Video promo: **belum tampil** di halaman produk. ❌

## Yang perlu diunggah

### 1. ZIP produk v2 (ganti file unduhan)

- ColdFleet: https://github.com/aquascapedepok/coldfleet/blob/assets/gumroad-covers/gumroad/coldfleet-template-v2.zip
- IndusERP: https://github.com/aquascapedepok/indus-erp/blob/assets/gumroad-covers/gumroad/induserp-template-v2.zip

ZIP v2 berisi file demo statis dari `main` terbaru (sudah termasuk perbaikan:
rute koridor tol, grafik suhu realistis, badge OEE jujur, floorplan 14 mesin,
kanban penuh). **Penting:** bila paket lama berisi folder starter Node.js/SCSS
yang tidak ada di repo, pertahankan folder itu dan gabungkan dengan file demo
v2 — jangan sampai isi paket berkurang. Setelah unggah, pastikan ukuran file
di halaman produk berubah dari 40.2 KB / 56.7 KB.

### 2. Video promo

Folder video di GitHub:

- ColdFleet: https://github.com/aquascapedepok/coldfleet/tree/assets/gumroad-covers/gumroad/video
  - `coldfleet-promo-lanskap.mp4` (1920×1080, 41 dtk) — untuk halaman produk Gumroad
  - `coldfleet-promo-vertikal.mp4` (1080×1920) — untuk Threads/IG/TikTok @havenarastudio
- IndusERP: https://github.com/aquascapedepok/indus-erp/tree/assets/gumroad-covers/gumroad/video
  - `induserp-promo-lanskap.mp4` (1920×1080, 37 dtk) — untuk halaman produk Gumroad
  - `induserp-promo-vertikal.mp4` (1080×1920) — untuk Threads/IG/TikTok @havenarastudio

Video berasal dari rekaman layar demo asli dengan narasi bahasa Indonesia dan
brand Havenara. Unggah versi lanskap sebagai video produk Gumroad bila halaman
produk mendukungnya; versi vertikal disebarkan ke media sosial Havenara.

### 3. Lisensi (bila belum)

Samakan kebijakan lisensi kedua produk (saat ini ColdFleet single-license,
IndusERP MIT) atau jelaskan perbedaannya di deskripsi.

## Setelah selesai

Kabari Aris bahwa ZIP v2 dan video sudah terunggah; Dadang akan membantu
memeriksa halaman produknya (ukuran ZIP berubah, video bisa diputar, cover
tidak terpotong).
