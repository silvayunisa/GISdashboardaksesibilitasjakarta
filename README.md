# Hello, Jakarta! · Dashboard Aksesibilitas Transportasi Publik

Dashboard interaktif: persentase penduduk tiap kecamatan di DKI Jakarta yang tinggal dalam
jangkauan jalan kaki ke halte bus (500 m) dan stasiun KRL/MRT/LRT (800 m), dengan
metode buffer dan service area (jaringan jalan). Gaya visual: Y2K retro scrapbook & soft neo-brutalism,
mode terang dan gelap.

## Teknologi
React 18 + Vite 6 + Tailwind CSS 4, peta Leaflet, grafik SVG.

## Struktur
Semua file ada di folder utama (tanpa subfolder), supaya mudah di-upload lewat GitHub web.
- `index.html`, `main.jsx`, `App.jsx`, `index.css` : halaman utama
- `Sidebar.jsx`, `Header.jsx`, `FunFact.jsx`, `Kpis.jsx`, `MapCard.jsx`, `DetailCard.jsx`,
  `Charts.jsx`, `DataTable.jsx`, `Kesimpulan.jsx`, `Notes.jsx`, `ui.jsx` : komponen
- `data.js` (palet, format, muat data), `tip.js` (tooltip), `labels.js` (posisi label kota & kecamatan di peta)
- `*.geojson` : data hasil analisis QGIS (EPSG:4326)
- `vite.config.js` : menyalin *.geojson ke dist/ saat build · `vercel.json` : pengaturan Vercel

## Menjalankan di komputer sendiri
```
npm install
npm run dev
```
lalu buka alamat yang muncul (biasanya http://localhost:5173).

## Palet
Canvas `#F4F3EE` · kartu `#FFFFFF` / `#D6E6F9` · garis & teks `#1E1E1E` · utama `#6693F5` ·
aksen `#21A656` `#F7D147` `#F266AB` `#E84C3D`.

## Sumber
GADM v4.1, © kontributor OpenStreetMap, data penduduk BPS 2020–2021, peta dasar © Esri.
Analisis spasial di QGIS 3.40 (EPSG:32748). GIS - Group 3 · 2026.
