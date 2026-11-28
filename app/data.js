// AngkaNusa — data: angka-angka Indonesia dari Badan Pusat Statistik (BPS).
// Setiap angka di bawah ini memakai publikasi BPS; tahun dan sumber ditulis
// di samping angka pada halaman yang menampilkannya. Nilai provinsi memakai
// proyeksi penduduk BPS 2024 (dibulatkan ke 0,1 juta; jumlahnya 281,8 juta
// karena pembulatan, sedangkan angka nasional 281,6 juta).

export const META = {
  country: 'Indonesia',
  siteName: 'AngkaNusa',
  tagline: 'Statistik Indonesia, dalam angka yang bisa dibaca.',
  updated: '28 November 2026',
  source: 'Badan Pusat Statistik (BPS)',
};

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

// Pertumbuhan ekonomi (% yoy) — BPS, PDB atas dasar harga konstan 2010.
export const GDP_GROWTH = [
  { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// Inflasi Desember (% yoy) — BPS, Indeks Harga Konsumen.
export const INFLATION = [
  { year: 2019, value: 2.72 },
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Tingkat pengangguran terbuka, Agustus (% ) — BPS, Sakernas.
export const UNEMPLOYMENT = [
  { year: 2019, value: 5.28 },
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

// Tingkat kemiskinan, Maret (%) — BPS.
export const POVERTY = [
  { year: 2019, value: 9.41 },
  { year: 2020, value: 9.78 },
  { year: 2021, value: 10.14 },
  { year: 2022, value: 9.54 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 9.03 },
];

// Indeks Pembangunan Manusia — BPS.
export const HDI = [
  { year: 2019, value: 71.92 },
  { year: 2020, value: 71.94 },
  { year: 2021, value: 72.29 },
  { year: 2022, value: 73.77 },
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
];

// Pangsa 5 lapangan usaha terbesar terhadap PDB 2024 (%) — BPS.
export const GDP_SECTORS = [
  { name: 'Industri pengolahan', share: 18.7 },
  { name: 'Perdagangan besar dan eceran', share: 12.9 },
  { name: 'Pertanian, kehutanan, dan perikanan', share: 11.9 },
  { name: 'Konstruksi', share: 10.4 },
  { name: 'Pertambangan dan penggalian', share: 8.4 },
];

// Struktur umur 2024 (% penduduk) — BPS, perkiraan.
export const AGE_GROUPS = [
  { group: '0–4', share: 7.9 },
  { group: '5–9', share: 8.1 },
  { group: '10–14', share: 8.0 },
  { group: '15–19', share: 8.2 },
  { group: '20–24', share: 8.4 },
  { group: '25–29', share: 8.1 },
  { group: '30–34', share: 7.7 },
  { group: '35–39', share: 7.5 },
  { group: '40–44', share: 7.3 },
  { group: '45–49', share: 6.7 },
  { group: '50–54', share: 5.9 },
  { group: '55–59', share: 5.0 },
  { group: '60–64', share: 4.0 },
  { group: '65–69', share: 2.8 },
  { group: '70–74', share: 1.9 },
  { group: '75+', share: 2.5 },
];

// Penduduk per provinsi 2024 (juta jiwa) — BPS, proyeksi pertengahan tahun.
export const PROVINCES = [
  { name: 'Jawa Barat', island: 'Jawa', pop: 49.94 },
  { name: 'Jawa Timur', island: 'Jawa', pop: 41.81 },
  { name: 'Jawa Tengah', island: 'Jawa', pop: 38.08 },
  { name: 'Sumatera Utara', island: 'Sumatera', pop: 15.59 },
  { name: 'Banten', island: 'Jawa', pop: 12.53 },
  { name: 'DKI Jakarta', island: 'Jawa', pop: 10.68 },
  { name: 'Sulawesi Selatan', island: 'Sulawesi', pop: 9.48 },
  { name: 'Lampung', island: 'Sumatera', pop: 9.43 },
  { name: 'Sumatera Selatan', island: 'Sumatera', pop: 8.84 },
  { name: 'Riau', island: 'Sumatera', pop: 6.64 },
  { name: 'Kalimantan Barat', island: 'Kalimantan', pop: 5.94 },
  { name: 'Sumatera Barat', island: 'Sumatera', pop: 5.77 },
  { name: 'Nusa Tenggara Timur', island: 'Nusa Tenggara', pop: 5.69 },
  { name: 'Nusa Tenggara Barat', island: 'Nusa Tenggara', pop: 5.65 },
  { name: 'Aceh', island: 'Sumatera', pop: 5.56 },
  { name: 'Bali', island: 'Bali', pop: 4.46 },
  { name: 'Kalimantan Selatan', island: 'Kalimantan', pop: 4.3 },
  { name: 'Kalimantan Timur', island: 'Kalimantan', pop: 4.03 },
  { name: 'DI Yogyakarta', island: 'Jawa', pop: 3.77 },
  { name: 'Jambi', island: 'Sumatera', pop: 3.68 },
  { name: 'Sulawesi Tengah', island: 'Sulawesi', pop: 3.09 },
  { name: 'Sulawesi Tenggara', island: 'Sulawesi', pop: 2.82 },
  { name: 'Kalimantan Tengah', island: 'Kalimantan', pop: 2.8 },
  { name: 'Sulawesi Utara', island: 'Sulawesi', pop: 2.76 },
  { name: 'Kepulauan Riau', island: 'Sumatera', pop: 2.18 },
  { name: 'Bengkulu', island: 'Sumatera', pop: 2.12 },
  { name: 'Maluku', island: 'Maluku', pop: 1.98 },
  { name: 'Sulawesi Barat', island: 'Sulawesi', pop: 1.58 },
  { name: 'Kepulauan Bangka Belitung', island: 'Sumatera', pop: 1.49 },
  { name: 'Papua Pegunungan', island: 'Papua', pop: 1.47 },
  { name: 'Maluku Utara', island: 'Maluku', pop: 1.45 },
  { name: 'Papua Tengah', island: 'Papua', pop: 1.35 },
  { name: 'Gorontalo', island: 'Sulawesi', pop: 1.25 },
  { name: 'Papua', island: 'Papua', pop: 1.08 },
  { name: 'Kalimantan Utara', island: 'Kalimantan', pop: 0.74 },
  { name: 'Papua Barat Daya', island: 'Papua', pop: 0.62 },
  { name: 'Papua Barat', island: 'Papua', pop: 0.57 },
  { name: 'Papua Selatan', island: 'Papua', pop: 0.54 },
];

// Angka kunci 2024 untuk kartu-kartu utama.
export const KEY_2024 = {
  populationMillions: 281.6,
  populationGrowth: 0.82,
  density: 147,
  urbanShare: 58.6,
  medianAge: 30.5,
  lifeExpectancy: 74.15,
  gdpTrillion: 22138.96,
  gdpPerCapitaMillion: 78.62,
  gdpPerCapitaUsd: 4960,
  exportsUsdBillion: 264.7,
  importsUsdBillion: 233.66,
  tradeSurplusUsdBillion: 31.04,
  gini: 0.379,
  extremePoverty: 0.83,
  meanSchoolYears: 9.01,
  expectedSchoolYears: 13.21,
  literacy: 96.1,
  adjustedExpenditureMillion: 12.76,
  cleanWater: 91.2,
  sanitation: 80.4,
  areaKm2: 1916907,
  provinceCount: 38,
  islandCount: 17,
};
