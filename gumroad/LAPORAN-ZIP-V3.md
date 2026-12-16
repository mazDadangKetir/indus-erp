# Laporan ZIP v3 — ColdFleet & IndusERP

Disiapkan 16 Desember 2026. Paket v3 melengkapi janji deskripsi produk
Gumroad yang tidak terpenuhi ZIP v2 (v2 hanya berisi HTML statis; folder
NodeJS_Starter dan Source_SCSS_Vite tidak ada). Semua bagian v3 sudah
diuji jalan, termasuk uji ulang dari ZIP hasil ekstrak (simulasi pembeli).

## Hasil akhir

| Produk | File | Ukuran ZIP | Isi |
| --- | --- | --- | --- |
| ColdFleet | `coldfleet-template-v3.zip` | 76.347 byte (±75 KB) | 42 file, 188.337 byte terkompresi |
| IndusERP | `induserp-template-v3.zip` | 64.336 byte (±63 KB) | 41 file, 184.873 byte terkompresi |

Perbandingan: ZIP v2 ColdFleet 19.033 byte (9 file), IndusERP 14.923 byte
(7 file). Integritas kedua ZIP v3 terverifikasi (`unzip -t`: no errors).

Lokasi: `~/workspace/proactivity/threads-gumroad-16des/`
(sumber kerja di `v3-work/`; file sumber di `github-work/fix` dan
`fix2` tidak diubah).

## Sumber statis yang dipakai

- **ColdFleet**: versi `fix2` (rute koridor tol PR #2) untuk
  `index.html`, `fleet-tracking.html`, `tracking-portal.html`,
  `assets/css/app.css`, `assets/js/main.js`, plus `shipment-kanban.html`
  dari `fix/coldfleet`. Terverifikasi byte-identik dengan isi ZIP v2
  yang sudah terunggah (termasuk penanda PR #2 `fitBounds`/`dashArray`
  di main.js) — jadi tampilan demo tidak berubah, v3 hanya menambah
  bagian yang dijanjikan.
- **IndusERP**: versi `fix/indus-erp`, juga byte-identik dengan ZIP v2.

## Struktur tiap ZIP v3

```
HTML/               Template statis lengkap (semua halaman + assets +
                    Documentation + README), tanpa build step
NodeJS_Starter/     Express + EJS starter yang benar-benar jalan
Source_SCSS_Vite/   Sumber SCSS + Vite (multi-page build)
Documentation/      Panduan fitur + struktur paket + quick-start (Inggris)
LICENSE             ColdFleet: Single End-User License; IndusERP: MIT
README.md           Ringkasan paket + quick-start
```

## Isi ZIP ColdFleet (42 file)

```
HTML/assets/css/app.css                              3.103
HTML/assets/js/main.js                               6.713
HTML/Documentation/index.html                        5.354
HTML/index.html                                     11.905
HTML/fleet-tracking.html                             9.635
HTML/tracking-portal.html                            8.673
HTML/shipment-kanban.html                           13.162
HTML/README.md                                       1.156
Documentation/index.html                             5.374
NodeJS_Starter/data/fleet.js                        10.161
NodeJS_Starter/views/partials/sidebar.ejs            1.542
NodeJS_Starter/views/partials/topbar.ejs             2.268
NodeJS_Starter/views/partials/head.ejs               1.048
NodeJS_Starter/views/partials/scripts.ejs              368
NodeJS_Starter/views/fleet-tracking.ejs              4.624
NodeJS_Starter/views/index.ejs                       4.825
NodeJS_Starter/views/shipment-kanban.ejs             3.726
NodeJS_Starter/views/tracking-portal.ejs             7.223
NodeJS_Starter/public/css/app.css                    3.103
NodeJS_Starter/public/js/main.js                     6.713
NodeJS_Starter/public/documentation/index.html       5.321
NodeJS_Starter/package.json                            354
NodeJS_Starter/server.js                             2.738
NodeJS_Starter/.gitignore                               14
NodeJS_Starter/README.md                             2.064
Source_SCSS_Vite/src/scss/_pages.scss                1.136
Source_SCSS_Vite/src/scss/_variables.scss              574
Source_SCSS_Vite/src/scss/app.scss                   3.712
Source_SCSS_Vite/src/js/main.js                      6.933
Source_SCSS_Vite/Documentation/index.html            5.354
Source_SCSS_Vite/vite.config.js                        694
Source_SCSS_Vite/package.json                          261
Source_SCSS_Vite/.gitignore                             20
Source_SCSS_Vite/README.md                           1.828
Source_SCSS_Vite/index.html                         11.865
Source_SCSS_Vite/fleet-tracking.html                 8.674
Source_SCSS_Vite/shipment-kanban.html               13.122
Source_SCSS_Vite/tracking-portal.html                8.502
LICENSE                                              1.646
README.md                                            2.849
```

## Isi ZIP IndusERP (41 file)

```
HTML/assets/css/app.css                              2.525
HTML/assets/js/main.js                               5.144
HTML/Documentation/index.html                        5.525
HTML/index.html                                     12.197
HTML/machine-floorplan.html                         17.875
HTML/production-orders.html                         15.551
HTML/README.md                                       1.034
Documentation/index.html                             5.540
NodeJS_Starter/data/plant.js                        11.748
NodeJS_Starter/views/partials/topbar.ejs             3.695
NodeJS_Starter/views/partials/sidebar.ejs            1.189
NodeJS_Starter/views/partials/scripts.ejs              407
NodeJS_Starter/views/partials/head.ejs                 934
NodeJS_Starter/views/index.ejs                       6.770
NodeJS_Starter/views/machine-floorplan.ejs           6.510
NodeJS_Starter/views/production-orders.ejs           2.901
NodeJS_Starter/public/css/app.css                    2.525
NodeJS_Starter/public/js/main.js                     5.511
NodeJS_Starter/public/documentation/index.html       5.499
NodeJS_Starter/package.json                            350
NodeJS_Starter/server.js                             2.624
NodeJS_Starter/.gitignore                               14
NodeJS_Starter/README.md                             2.070
Source_SCSS_Vite/src/scss/_pages.scss                2.332
Source_SCSS_Vite/src/scss/_variables.scss              528
Source_SCSS_Vite/src/scss/app.scss                   3.089
Source_SCSS_Vite/src/js/main.js                      5.363
Source_SCSS_Vite/Documentation/index.html            5.525
Source_SCSS_Vite/package.json                          259
Source_SCSS_Vite/vite.config.js                        625
Source_SCSS_Vite/.gitignore                             20
Source_SCSS_Vite/README.md                           1.762
Source_SCSS_Vite/index.html                         12.157
Source_SCSS_Vite/machine-floorplan.html             16.379
Source_SCSS_Vite/production-orders.html             14.748
LICENSE                                              1.061
README.md                                            2.887
```

## NodeJS_Starter — isi dan bukti uji

Markup EJS sama dengan versi HTML; data mock dipindah ke file data dan
dirender dari sana:

- **ColdFleet** (`data/fleet.js`): 4 kartu KPI, tabel fleet 3 truk,
  overlay truk fokus, titik rute Leaflet (diinjeksikan ke skrip peta),
  kanban 4 kolom/10 kartu, log ekskursi, ringkasan dispatch (jumlah
  waybill & e-PoD dihitung server dari data kanban), dan waybill portal
  beserta timeline-nya. Route: `/`, `/fleet-tracking`,
  `/shipment-kanban`, `/tracking-portal`, `/documentation/`.
- **IndusERP** (`data/plant.js`): faktor OEE (skor 80,3% dihitung server
  dari A×P×Q), seri chart (diinjeksikan sebagai `window.__INDUS_CHART__`
  dan dibaca `public/js/main.js` dengan fallback nilai demo), 14 mesin
  floorplan (node, panel inspeksi, dan hitungan status 11/2/1 dihitung
  dari array mesin), kanban SPK 4 kolom/12 kartu. Route: `/`,
  `/machine-floorplan`, `/production-orders`, `/documentation/`.

Perintah uji (Node v24.22.1, npm 10.9.4), dijalankan di folder starter
masing-masing, server dimatikan setelah uji:

```sh
npm install            # ColdFleet: added 76 packages; IndusERP: sukses
PORT=3100 node server.js   # "ColdFleet starter running at http://localhost:3100"
PORT=3101 node server.js   # "IndusERP starter running at http://localhost:3101"
```

Hasil curl ColdFleet — semua HTTP 200 kecuali 404 yang memang disengaja:

```
/ -> HTTP 200, 12040 bytes        /tracking-portal -> HTTP 200, 8691 bytes
/fleet-tracking -> HTTP 200       /documentation/ -> HTTP 200
/shipment-kanban -> HTTP 200      /css/app.css, /js/main.js -> HTTP 200
/nope-404 -> HTTP 404 (halaman 404 kustom)
```

Konten kunci terverifikasi tampil: `Cold Chain Fleet`, `TOTAL REEFER
TRUCKS`, `-20.4`, `TRK-801`, `TRK-805`, `Vaksin Farmasi Bio Farma`,
`fleetLiveMap`, `tempStabilityChart`, `Focused Fleet: TRK-801`,
`routePoints = [[-6.1095,106.9433],…]`, `AWB-8901`, `AWB-8812`,
`Temperature Excursion Log`, 10 kartu `shipment-card`, `CF-99201`,
`Daging Sapi Wagyu Premium`, `portalPositionMap`.

Hasil curl IndusERP — semua HTTP 200:

```
/ -> HTTP 200, 12448 bytes        /documentation/ -> HTTP 200
/machine-floorplan -> HTTP 200    /css/app.css, /js/main.js -> HTTP 200
/production-orders -> HTTP 200    /nope-404 -> HTTP 404
```

Konten kunci terverifikasi tampil: `Overall Equipment Effectiveness`,
`92.4%`, `88.6%`, `98.1%`, `80.3%`, `data-oee="80.3"`,
`__INDUS_CHART__ = {"gauge":80.3,…}`, `Active Lines (12/14)`,
`oeeMasterGauge`, `hourlyTrendChart`, 14 `machine-node` (H1K1…H5K2),
hitungan header `countRunning=11`, `countMaintenance=2`,
`countBreakdown=1`, `SPK-9901`, `SPK-9837`, 12 `kanban-card`.

## Source_SCSS_Vite — isi dan bukti uji

SCSS hasil konversi `app.css`: `_variables.scss` (token warna/ukuran,
diemisikan juga sebagai CSS custom properties), `app.scss` (layout +
komponen, nested), `_pages.scss` (gaya khusus halaman yang di versi
statis berupa blok `<style>` per halaman). `package.json` berisi
`vite` + `sass`, `vite.config.js` multi-page (semua halaman + 
Documentation sebagai entry), `index.html` sebagai entri utama.

Perintah uji:

```sh
npm install
npm run build
```

Hasil ColdFleet: `✓ built in 545ms` — dist berisi 4 halaman +
Documentation + `assets/main-*.css` (3,08 kB) + `assets/main-*.js`
(4,15 kB). CSS hasil build terverifikasi memuat selector kunci:
`cold-sidebar`, `telemetry-card`, `temp-badge`, `kpi-value`,
`tracking-map-wrapper`, `portal-hero`, `--cryo-blue`, dan `@import`
font Plus Jakarta Sans di baris teratas. `dist/index.html` memuat
`Cold Chain Fleet`, `TRK-801`, `fleetLiveMap`.

Hasil IndusERP: `✓ built in 616ms` — dist berisi 3 halaman +
Documentation + CSS 3,56 kB + JS 3,77 kB. CSS terverifikasi memuat
`erp-sidebar`, `machine-status`, `plant-grid`, `machine-node`,
`pulse-running`, `kanban-card`, `priority-high`, `--erp-orange`.
Halaman dist: 14 `machine-node`, 12 `kanban-card`, `80.3%` tampil.

Catatan: build pertama sempat gagal karena `@import url()` ditulis
sebelum `@use`; diperbaiki (urutan `@use` dulu, Sass mengangkat
`@import` CSS ke atas output) dan build ulang sukses untuk keduanya.

## Uji HTML statis dan simulasi pembeli

- Versi statis `HTML/` diserve lokal (`python3 -m http.server`): semua
  halaman, Documentation, CSS, dan JS membalas HTTP 200 untuk kedua
  produk.
- Simulasi pembeli: kedua ZIP diekstrak ke folder bersih, lalu
  `npm install` + server starter + `npm run build` dijalankan ulang
  dari hasil ekstrak — semua sukses (starter HTTP 200 dengan konten
  kunci; build Vite `✓ built`). Folder uji dibersihkan setelahnya.
- ZIP tidak menyertakan `node_modules`, `dist`, atau
  `package-lock.json` (dibuat ulang oleh `npm install` pembeli).

## Catatan lisensi (perlu keputusan Aris)

File LICENSE di kedua ZIP v2 ternyata berisi teks **MIT yang identik**,
padahal README v2 ColdFleet menyatakan "Single-license use" dan README
v2 IndusERP juga menyatakan "Single-license use". Untuk v3:

- **ColdFleet**: LICENSE ditulis sebagai Single End-User License yang
  sesungguhnya (satu end product, tanpa redistribusi/resale template),
  sesuai janji single-license produk.
- **IndusERP**: LICENSE memakai teks MIT dari ZIP v2 apa adanya
  (byte-identik), dan README v3 diperbarui menyatakan MIT.

Aris perlu memastikan pilihan lisensi ini memang yang diinginkan untuk
masing-masing produk sebelum ZIP v3 diunggah, karena pembeli v2
ColdFleet secara teknis menerima teks MIT.

## Langkah berikutnya (belum dilakukan)

ZIP v3 belum diunggah ke mana pun. Langkah selanjutnya: unggah
`coldfleet-template-v3.zip` dan `induserp-template-v3.zip` menggantikan
ZIP v2 di produk Gumroad aquascape4 (oleh Aris/tim kreator), lalu
verifikasi halaman produk menampilkan ukuran baru (±75 KB / ±63 KB)
sebelum promo Threads dijalankan.
