// AngkaNusa — views: one renderer per page. Each page is plain HTML with
// real figures, and every control on it is wired in its mount() below.
import {
  META, KEY_2024, GDP_GROWTH, INFLATION, UNEMPLOYMENT, POVERTY, HDI,
  GDP_SECTORS, AGE_GROUPS, PROVINCES,
} from './data.js';
import { lineChart, barChart, columnChart } from './charts.js';

const SRC = 'BPS';
const fmtID = (n, d = 0) => n.toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });

function kpi(value, label, source) {
  return `<div class="kpi"><div class="kpi-value">${value}</div><div class="kpi-label">${label}</div><div class="kpi-src">${source}</div></div>`;
}

function sectionHead(title, en, note) {
  return `<div class="sec-head"><h2>${title}</h2><p class="sec-en">${en}</p>${note ? `<p class="sec-note">${note}</p>` : ''}</div>`;
}

function sourceLine(text) {
  return `<p class="src-line">Sumber: ${text}</p>`;
}

function indicatorTable() {
  const rows = GDP_GROWTH.map((g, i) =>
    `<tr><td>${g.year}</td><td>${fmtID(g.value, 2)}%</td><td>${fmtID(INFLATION[i].value, 2)}%</td><td>${fmtID(UNEMPLOYMENT[i].value, 2)}%</td><td>${fmtID(POVERTY[i].value, 2)}%</td><td>${fmtID(HDI[i].value, 2)}</td></tr>`,
  ).join('');
  return `<table class="data-table" id="indicator-table">
    <thead><tr><th data-sort="year">Tahun</th><th data-sort="growth">Pertumbuhan PDB</th><th data-sort="inflation">Inflasi (Des)</th><th data-sort="unemp">Pengangguran (Agu)</th><th data-sort="poverty">Kemiskinan (Mar)</th><th data-sort="hdi">IPM</th></tr></thead>
    <tbody>${rows}</tbody></table>`;
}

function provinceRows(list) {
  const total = list.reduce((s, p) => s + p.pop, 0);
  return list
    .map((p, i) => `<tr><td>${i + 1}</td><td>${p.name}</td><td>${p.island}</td><td>${fmtID(p.pop, 2)}</td><td>${fmtID((p.pop / total) * 100, 1)}%</td></tr>`)
    .join('');
}

// ---------------------------------------------------------------- home
export function homeView() {
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);
  return {
    html: `
    <section class="hero">
      <p class="eyebrow">Badan Pusat Statistik &middot; Data 2019&ndash;2024</p>
      <h1>Indonesia dalam angka.</h1>
      <p class="hero-sub">Penduduk, ekonomi, pendidikan, dan kesehatan — 38 provinsi, satu tempat.</p>
      <p class="hero-cta"><a class="btn" href="#/ekonomi">Lihat ekonomi &rarr;</a> <a class="btn ghost" href="#/daerah">Jelajahi 38 provinsi</a></p>
    </section>
    <section class="kpi-grid">
      ${kpi('281,6 jt', 'Penduduk 2024', `${SRC}, proyeksi`)}
      ${kpi('Rp22.139 T', 'PDB 2024', `${SRC}, harga berlaku`)}
      ${kpi('5,03%', 'Pertumbuhan ekonomi 2024', `${SRC}`)}
      ${kpi('9,03%', 'Kemiskinan, Maret 2024', `${SRC}`)}
    </section>
    <section class="card">
      ${sectionHead('Ekonomi tumbuh, inflasi reda', 'Growth up, inflation down', 'Pilih seri di bawah ini — grafik dan angkanya berubah mengikuti pilihan.')}
      <div class="toggle" role="group" aria-label="Pilih seri">
        <button class="toggle-btn active" data-series="growth">Pertumbuhan PDB</button>
        <button class="toggle-btn" data-series="inflation">Inflasi</button>
      </div>
      <div id="home-chart">${lineChart(GDP_GROWTH, { label: 'Pertumbuhan PDB 2019–2024, persen', height: 200 })}</div>
      <p class="src-line" id="home-chart-src">Sumber: BPS, PDB harga konstan 2010. 2020 turun −2,07% karena pandemi COVID-19.</p>
    </section>
    <section class="link-cards">
      <a class="link-card" href="#/penduduk"><strong>Penduduk</strong><span>281,6 juta jiwa, struktur umur, dan kota-desa.</span></a>
      <a class="link-card" href="#/ekonomi"><strong>Ekonomi</strong><span>PDB, inflasi, dagang, dan pengangguran 2019–2024.</span></a>
      <a class="link-card" href="#/sosial"><strong>Sosial</strong><span>IPM 75,02, sekolah, kesehatan, dan kemiskinan.</span></a>
      <a class="link-card" href="#/daerah"><strong>Daerah</strong><span>38 provinsi: penduduk, pangsa, dan peringkat.</span></a>
    </section>
    <section class="card">
      ${sectionHead('Sekilas 2024', 'At a glance')}
      <div class="fact-grid">
        <div><strong>75,02</strong><span>Indeks Pembangunan Manusia</span></div>
        <div><strong>4,91%</strong><span>Pengangguran, Agustus 2024</span></div>
        <div><strong>0,379</strong><span>Rasio gini, Maret 2024</span></div>
        <div><strong>US$31,0 M</strong><span>Surplus dagang 2024</span></div>
        <div><strong>74,15 th</strong><span>Umur harapan hidup</span></div>
        <div><strong>38</strong><span>Provinsi, di 17 ribu pulau</span></div>
      </div>
      ${sourceLine(`${SRC}, berbagai publikasi 2024. Rincian dan tahun tiap angka ada di halamannya.`)}
    </section>
    <section class="card">
      ${sectionHead('Provinsi terpadat', 'Most populous provinces')}
      ${barChart(top.map((p) => ({ name: p.name, value: p.pop })), { label: 'Lima provinsi terpadat 2024, juta jiwa', unit: ' jt' })}
      ${sourceLine(`${SRC}, proyeksi penduduk 2024. Jawa Barat saja menampung 17,7% penduduk Indonesia.`)}
    </section>`,
    mount() {
      const chart = document.getElementById('home-chart');
      const src = document.getElementById('home-chart-src');
      document.querySelectorAll('.toggle-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.toggle-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          if (btn.dataset.series === 'inflation') {
            chart.innerHTML = lineChart(INFLATION, { label: 'Inflasi Desember 2019–2024, persen yoy', height: 200 });
            src.textContent = 'Sumber: BPS, Indeks Harga Konsumen. Inflasi 2022 melonjak ke 5,51% lalu turun ke 1,57% pada 2024.';
          } else {
            chart.innerHTML = lineChart(GDP_GROWTH, { label: 'Pertumbuhan PDB 2019–2024, persen', height: 200 });
            src.textContent = 'Sumber: BPS, PDB harga konstan 2010. 2020 turun −2,07% karena pandemi COVID-19.';
          }
        });
      });
    },
  };
}

// ---------------------------------------------------------------- penduduk
export function pendudukView() {
  return {
    html: `
    ${sectionHead('Penduduk', 'Population', 'Siapa tinggal di mana, berapa tua, dan seberapa cepat bertambah.')}
    <section class="kpi-grid">
      ${kpi('281,6 jt', 'Penduduk 2024', `${SRC}, proyeksi`)}
      ${kpi('0,82%', 'Laju tumbuh 2023–2024', `${SRC}`)}
      ${kpi('147/km²', 'Kepadatan penduduk', `${SRC}, luas daratan`)}
      ${kpi('58,6%', 'Tinggal di perkotaan', `${SRC}, 2024`)}
    </section>
    <section class="card">
      ${sectionHead('Struktur umur 2024', 'Age structure', 'Persen penduduk per kelompok umur. Piramida masih melebar di bawah: Indonesia masih muda.')}
      <div class="toggle" role="group" aria-label="Jenis grafik umur">
        <button class="toggle-btn active" data-kind="bar">Batang</button>
        <button class="toggle-btn" data-kind="col">Kolom</button>
      </div>
      <div id="age-chart">${barChart(AGE_GROUPS.map((a) => ({ name: a.group + ' th', value: a.share })), { label: 'Struktur umur 2024, persen penduduk', unit: '%' })}</div>
      ${sourceLine(`${SRC}, perkiraan 2024. Usia median 30,5 tahun; 69,2% penduduk berusia produktif (15–64 tahun).`)}
    </section>
    <section class="card">
      ${sectionHead('Di mana orang tinggal', 'Where people live', '56% penduduk tinggal di Jawa — pulau seluas 7% daratan Indonesia.')}
      <div class="fact-grid">
        <div><strong>56,0%</strong><span>Penduduk di Pulau Jawa</span></div>
        <div><strong>21,6%</strong><span>Penduduk di Sumatera</span></div>
        <div><strong>7,4%</strong><span>Penduduk di Sulawesi</span></div>
        <div><strong>6,0%</strong><span>Penduduk di Kalimantan</span></div>
        <div><strong>74,15 th</strong><span>Umur harapan hidup 2024</span></div>
        <div><strong>30,5 th</strong><span>Usia median 2024</span></div>
      </div>
      ${sourceLine(`${SRC}, 2024.`)}
    </section>`,
    mount() {
      const chart = document.getElementById('age-chart');
      document.querySelectorAll('.toggle-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.toggle-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          chart.innerHTML = btn.dataset.kind === 'col'
            ? columnChart(AGE_GROUPS.map((a) => ({ year: a.group, value: a.share })), { label: 'Struktur umur 2024, persen penduduk' })
            : barChart(AGE_GROUPS.map((a) => ({ name: a.group + ' th', value: a.share })), { label: 'Struktur umur 2024, persen penduduk', unit: '%' });
        });
      });
    },
  };
}

// ---------------------------------------------------------------- ekonomi
export function ekonomiView() {
  return {
    html: `
    ${sectionHead('Ekonomi', 'Economy', 'Seberapa besar, seberapa cepat tumbuh, dan dari mana datangnya.')}
    <section class="kpi-grid">
      ${kpi('Rp22.139 T', 'PDB 2024', `${SRC}, harga berlaku`)}
      ${kpi('Rp78,6 jt', 'PDB per kapita 2024', `${SRC} (US$4.960)`)}
      ${kpi('US$264,7 M', 'Ekspor 2024', `${SRC}`)}
      ${kpi('US$31,0 M', 'Surplus dagang 2024', `${SRC}`)}
    </section>
    <section class="card">
      ${sectionHead('Pertumbuhan PDB 2019–2024', 'GDP growth', 'Tumbuh di atas 5% tiga tahun berturut-turut setelah kontraksi pandemi.')}
      <div class="toggle" role="group" aria-label="Jenis grafik pertumbuhan">
        <button class="toggle-btn active" data-kind="line">Garis</button>
        <button class="toggle-btn" data-kind="col">Kolom</button>
      </div>
      <div id="growth-chart">${lineChart(GDP_GROWTH, { label: 'Pertumbuhan PDB 2019–2024, persen' })}</div>
      ${sourceLine(`${SRC}, PDB harga konstan 2010.`)}
    </section>
    <section class="card">
      ${sectionHead('Lima lapangan usaha terbesar, 2024', 'Largest sectors', 'Pangsa terhadap PDB. Industri pengolahan tetap yang terbesar.')}
      ${barChart(GDP_SECTORS.map((s) => ({ name: s.name, value: s.share })), { label: 'Pangsa lapangan usaha terhadap PDB 2024, persen', unit: '%' })}
      ${sourceLine(`${SRC}, PDB harga berlaku 2024.`)}
    </section>
    <section class="card">
      ${sectionHead('Indikator 2019–2024', 'Indicators', 'Klik kepala kolom untuk mengurutkan.')}
      ${indicatorTable()}
      ${sourceLine(`${SRC}: PDB, IHK, Sakernas Agustus, kemiskinan Maret, IPM.`)}
    </section>`,
    mount() {
      const chart = document.getElementById('growth-chart');
      document.querySelectorAll('.toggle-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.toggle-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          chart.innerHTML = btn.dataset.kind === 'col'
            ? columnChart(GDP_GROWTH, { label: 'Pertumbuhan PDB 2019–2024, persen' })
            : lineChart(GDP_GROWTH, { label: 'Pertumbuhan PDB 2019–2024, persen' });
        });
      });
      const table = document.getElementById('indicator-table');
      const keys = ['year', 'growth', 'inflation', 'unemp', 'poverty', 'hdi'];
      const getVal = (row, key) => ({ year: row.year, growth: row.growth, inflation: row.inflation, unemp: row.unemp, poverty: row.poverty, hdi: row.hdi })[key];
      const merged = GDP_GROWTH.map((g, i) => ({ year: g.year, growth: g.value, inflation: INFLATION[i].value, unemp: UNEMPLOYMENT[i].value, poverty: POVERTY[i].value, hdi: HDI[i].value }));
      let dir = 1;
      table.querySelectorAll('th').forEach((th) => {
        th.addEventListener('click', () => {
          const key = th.dataset.sort;
          dir = th.dataset.dir === 'asc' ? -1 : 1;
          th.dataset.dir = dir === 1 ? 'asc' : 'desc';
          const sorted = [...merged].sort((a, b) => (getVal(a, key) - getVal(b, key)) * dir);
          table.querySelector('tbody').innerHTML = sorted
            .map((r) => `<tr><td>${r.year}</td><td>${fmtID(r.growth, 2)}%</td><td>${fmtID(r.inflation, 2)}%</td><td>${fmtID(r.unemp, 2)}%</td><td>${fmtID(r.poverty, 2)}%</td><td>${fmtID(r.hdi, 2)}</td></tr>`)
            .join('');
        });
      });
    },
  };
}

// ---------------------------------------------------------------- sosial
export function sosialView() {
  return {
    html: `
    ${sectionHead('Sosial', 'Society', 'Sekolah, kesehatan, dan seberapa jauh kemiskinan turun.')}
    <section class="kpi-grid">
      ${kpi('75,02', 'IPM 2024', `${SRC}`)}
      ${kpi('9,01 th', 'Rata-rata lama sekolah', `${SRC}, 2024`)}
      ${kpi('0,83%', 'Kemiskinan ekstrem, Mar 2024', `${SRC}`)}
      ${kpi('96,1%', 'Melek huruf 15+ tahun', `${SRC}, 2024`)}
    </section>
    <section class="card">
      ${sectionHead('Indeks Pembangunan Manusia', 'Human Development Index', 'IPM naik 3,1 poin dalam lima tahun — kategori “tinggi” sejak 2023.')}
      ${lineChart(HDI, { label: 'IPM Indonesia 2019–2024' })}
      ${sourceLine(`${SRC}, IPM 2019–2024.`)}
    </section>
    <section class="card">
      ${sectionHead('Tiga sisi kehidupan', 'Three dimensions', 'Pilih tab untuk melihat pendidikan, kesehatan, dan kesejahteraan.')}
      <div class="tabs" role="tablist" aria-label="Dimensi sosial">
        <button class="tab-btn active" data-tab="edu" role="tab">Pendidikan</button>
        <button class="tab-btn" data-tab="health" role="tab">Kesehatan</button>
        <button class="tab-btn" data-tab="welfare" role="tab">Kesejahteraan</button>
      </div>
      <div class="tab-panel" id="tab-edu">
        <div class="fact-grid">
          <div><strong>13,21 th</strong><span>Harapan lama sekolah 2024</span></div>
          <div><strong>9,01 th</strong><span>Rata-rata lama sekolah 2024</span></div>
          <div><strong>96,1%</strong><span>Melek huruf usia 15+ (2024)</span></div>
        </div>
        <p>Anak yang masuk sekolah hari ini diperkirakan bersekolah 13,21 tahun — setara tamat SMA dan setahun kuliah. Rata-rata penduduk dewasa sudah bersekolah 9,01 tahun.</p>
      </div>
      <div class="tab-panel hidden" id="tab-health">
        <div class="fact-grid">
          <div><strong>74,15 th</strong><span>Umur harapan hidup 2024</span></div>
          <div><strong>91,2%</strong><span>Akses air minum layak 2024</span></div>
          <div><strong>80,4%</strong><span>Akses sanitasi layak 2024</span></div>
        </div>
        <p>Bayi lahir 2024 diperkirakan hidup 74,15 tahun. Sembilan dari sepuluh rumah tangga memakai air minum layak, delapan dari sepuluh memakai sanitasi layak.</p>
      </div>
      <div class="tab-panel hidden" id="tab-welfare">
        <div class="fact-grid">
          <div><strong>Rp12,76 jt</strong><span>Pengeluaran per kapita disesuaikan 2024</span></div>
          <div><strong>0,379</strong><span>Rasio gini, Maret 2024</span></div>
          <div><strong>9,03%</strong><span>Kemiskinan, Maret 2024</span></div>
        </div>
        <p>Kemiskinan turun dari 10,14% (Maret 2021) ke 9,03% (Maret 2024), dan kemiskinan ekstrem tinggal 0,83%. Ketimpangan (gini 0,379) bergerak di kisaran 0,38 selama lima tahun.</p>
      </div>
      ${sourceLine(`${SRC}: IPM, Susenas, dan kemiskinan 2024.`)}
    </section>
    <section class="card">
      ${sectionHead('Kemiskinan 2019–2024', 'Poverty', 'Persen penduduk miskin, Maret tiap tahun.')}
      ${lineChart(POVERTY, { label: 'Tingkat kemiskinan Maret 2019–2024, persen' })}
      ${sourceLine(`${SRC}. Pandemi menaikkan kemiskinan ke 10,14% pada 2021; 2024 kembali di bawah level 2019.`)}
    </section>`,
    mount() {
      document.querySelectorAll('.tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          document.querySelectorAll('.tab-panel').forEach((p) => p.classList.add('hidden'));
          document.getElementById(`tab-${btn.dataset.tab}`).classList.remove('hidden');
        });
      });
    },
  };
}

// ---------------------------------------------------------------- daerah
export function daerahView() {
  const total = PROVINCES.reduce((s, p) => s + p.pop, 0);
  const top10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  return {
    html: `
    ${sectionHead('Daerah', 'Regions', '38 provinsi, dari Jawa Barat (49,9 juta) sampai Papua Selatan (0,5 juta).')}
    <section class="kpi-grid">
      ${kpi('38', 'Provinsi', `${SRC}, sejak 2022`)}
      ${kpi('281,8 jt', 'Jumlah penduduk provinsi', `${SRC}, proyeksi 2024`)}
      ${kpi('49,94 jt', 'Jawa Barat, terpadat', `${SRC}, 2024`)}
      ${kpi('56,0%', 'Penduduk di Jawa', `${SRC}, 2024`)}
    </section>
    <section class="card">
      ${sectionHead('Sepuluh provinsi terpadat', 'Top 10 provinces', 'Juta jiwa, 2024.')}
      ${barChart(top10.map((p) => ({ name: p.name, value: p.pop })), { label: 'Sepuluh provinsi terpadat 2024, juta jiwa', unit: ' jt' })}
      ${sourceLine(`${SRC}, proyeksi penduduk 2024.`)}
    </section>
    <section class="card">
      ${sectionHead('Semua provinsi', 'All provinces', 'Ketik untuk mencari; klik kepala kolom untuk mengurutkan.')}
      <div class="controls">
        <input id="prov-search" type="search" placeholder="Cari provinsi atau pulau…" aria-label="Cari provinsi">
        <button class="btn small" id="prov-toggle">Tampilkan semua (38)</button>
      </div>
      <table class="data-table" id="prov-table">
        <thead><tr><th data-sort="rank">#</th><th data-sort="name">Provinsi</th><th data-sort="island">Pulau</th><th data-sort="pop">Penduduk (juta)</th><th data-sort="share">Pangsa</th></tr></thead>
        <tbody>${provinceRows([...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10))}</tbody>
      </table>
      <p class="src-line" id="prov-count">Menampilkan 10 dari 38 provinsi. Sumber: BPS, proyeksi penduduk 2024. Jumlah 281,8 juta karena pembulatan tiap provinsi.</p>
    </section>`,
    mount() {
      const tbody = document.querySelector('#prov-table tbody');
      const count = document.getElementById('prov-count');
      const search = document.getElementById('prov-search');
      const toggle = document.getElementById('prov-toggle');
      let showAll = false;
      let sortKey = 'pop';
      let sortDir = -1;
      let query = '';
      const total = PROVINCES.reduce((s, p) => s + p.pop, 0);
      function render() {
        let list = [...PROVINCES];
        if (query) {
          const q = query.toLowerCase();
          list = list.filter((p) => p.name.toLowerCase().includes(q) || p.island.toLowerCase().includes(q));
        }
        list.sort((a, b) => {
          if (sortKey === 'name' || sortKey === 'island') return a[sortKey].localeCompare(b[sortKey], 'id') * sortDir;
          if (sortKey === 'share') return ((a.pop / total) - (b.pop / total)) * sortDir;
          return (a.pop - b.pop) * sortDir;
        });
        const shown = showAll ? list : list.slice(0, 10);
        tbody.innerHTML = shown
          .map((p, i) => `<tr><td>${i + 1}</td><td>${p.name}</td><td>${p.island}</td><td>${fmtID(p.pop, 2)}</td><td>${fmtID((p.pop / total) * 100, 1)}%</td></tr>`)
          .join('');
        count.textContent = `Menampilkan ${shown.length} dari ${list.length} provinsi${query ? ` untuk “${query}”` : ''}. Sumber: BPS, proyeksi penduduk 2024.`;
      }
      search.addEventListener('input', () => { query = search.value.trim(); render(); });
      toggle.addEventListener('click', () => {
        showAll = !showAll;
        toggle.textContent = showAll ? 'Tampilkan 10 teratas' : 'Tampilkan semua (38)';
        render();
      });
      document.querySelectorAll('#prov-table th').forEach((th) => {
        th.addEventListener('click', () => {
          const key = th.dataset.sort;
          if (key === 'rank') return;
          if (sortKey === key) sortDir *= -1; else { sortKey = key; sortDir = key === 'name' || key === 'island' ? 1 : -1; }
          render();
        });
      });
    },
  };
}

// ---------------------------------------------------------------- tentang
export function tentangView() {
  return {
    html: `
    ${sectionHead('Tentang AngkaNusa', 'About', 'Situs ini dibuat untuk menjawab satu pertanyaan: seperti apa Indonesia, dalam angka?')}
    <section class="card">
      <h3>Apa ini</h3>
      <p>AngkaNusa adalah situs statistik nasional Indonesia yang berdiri sendiri: semua halaman, grafik, dan angka tersimpan di berkas situs ini, tanpa mengambil data dari internet saat dibuka. Angka memakai publikasi Badan Pusat Statistik (BPS) 2019–2024.</p>
      <h3>Dari mana angkanya</h3>
      <ul class="src-list">
        <li><strong>Penduduk</strong> — Sensus Penduduk 2020 dan proyeksi penduduk BPS 2024.</li>
        <li><strong>Ekonomi</strong> — PDB harga konstan 2010 dan harga berlaku, BPS 2024.</li>
        <li><strong>Harga</strong> — Indeks Harga Konsumen, inflasi Desember year-on-year, BPS.</li>
        <li><strong>Kerja</strong> — Survei Angkatan Kerja Nasional (Sakernas) Agustus, BPS.</li>
        <li><strong>Kemiskinan</strong> — Susenas Maret, BPS; kemiskinan ekstrem Maret 2024.</li>
        <li><strong>Pembangunan manusia</strong> — Indeks Pembangunan Manusia, BPS 2024.</li>
        <li><strong>Dagang</strong> — Statistik ekspor-impor, BPS 2024.</li>
      </ul>
      <h3>Cara mengutip</h3>
      <p class="quote">“AngkaNusa — Statistik Indonesia. Sumber data: Badan Pusat Statistik (BPS), diakses 28 November 2026.”</p>
      <h3>Catatan</h3>
      <p>Angka provinsi dibulatkan ke 0,1 juta jiwa sehingga jumlahnya (281,8 juta) sedikit di atas angka nasional (281,6 juta). Angka struktur umur adalah perkiraan BPS 2024. Situs ini bukan situs resmi BPS dan tidak memakai nama, logo, atau tampilan BPS.</p>
      ${sourceLine(`Semua sumber di atas adalah publikasi ${SRC}. Terakhir diperbarui ${META.updated}.`)}
    </section>`,
    mount() {},
  };
}

export const VIEWS = {
  '/': homeView,
  '/penduduk': pendudukView,
  '/ekonomi': ekonomiView,
  '/sosial': sosialView,
  '/daerah': daerahView,
  '/tentang': tentangView,
};

export const NAV = [
  { path: '/', label: 'Beranda' },
  { path: '/penduduk', label: 'Penduduk' },
  { path: '/ekonomi', label: 'Ekonomi' },
  { path: '/sosial', label: 'Sosial' },
  { path: '/daerah', label: 'Daerah' },
  { path: '/tentang', label: 'Tentang' },
];
