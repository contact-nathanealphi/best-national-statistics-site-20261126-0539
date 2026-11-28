# AngkaNusa — Statistik Indonesia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/contact-nathanealphi/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/contact-nathanealphi/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

Situs statistik nasional Indonesia yang berdiri sendiri: penduduk, ekonomi,
sosial, dan 38 provinsi — angka nyata Badan Pusat Statistik (BPS) 2019–2024,
grafik SVG buatan sendiri, tanpa mengambil data apa pun dari internet.

Entry untuk kompetisi [Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539) di make.fun.

## Menjalankan

```sh
node serve.ts
# buka http://localhost:8080
```

Atau sajikan `app/` dengan server statis apa pun; `app/index.html` langsung
bisa dibuka di desktop Chrome maupun di HP.

## Isi

- `app/` — situs statis (tanpa build step): `index.html`, `style.css`,
  `main.js` (router hash), `views.js` (satu renderer per halaman),
  `charts.js` (grafik SVG), `data.js` (angka BPS 2019–2024).
- `screenshots/` — 4 tangkapan layar asli dari situs ini (3 desktop, 1 HP).
- `main.ts` — program penyerahan (Node 22): menyalin `app/` dan
  `screenshots/` ke `/output` dan menulis `dossier.json`.
- `vendor/makefun-frontend.ts` — pustaka kit make.fun, tanpa diubah.

## Lisensi

MIT — lihat `LICENSE`.
