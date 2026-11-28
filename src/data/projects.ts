/**
 * DATA STUDI KASUS (4 proyek), dwibahasa.
 * Aturan: jangan menulis angka/hasil/link yang belum pasti — gunakan "TODO".
 * Item yang diawali "TODO" otomatis disembunyikan / diganti "Detail menyusul" di UI.
 *
 * embed.url  → URL embed Tableau Public (…/views/…?:showVizHome=no&:embed=true),
 *              Looker Studio (https://lookerstudio.google.com/embed/reporting/…),
 *              Streamlit (https://<app>.streamlit.app/?embed=true), atau web biasa ('web').
 *              Bisa berupa array untuk beberapa pratinjau sekaligus.
 * links      → link publik (dashboard, repo GitHub, notebook, laporan)
 */
import type { Lang } from './content';

type L<T = string> = Record<Lang, T>;

export type Cover = 'network' | 'leaf' | 'bars' | 'flow';

export interface Project {
  slug: string;
  cover: Cover;
  year: string;
  title: L;
  type: L;
  role: L;
  summary: L;
  background: L<string[]>;
  data: L<string[]>;
  method: L<string[]>;
  findings: L<string[]>;
  /** Tabel data pendukung Temuan (opsional), tampil di balik tombol "Tampilkan tabel". */
  findingsTables?: DataTable[];
  impact: L<string[]>;
  /** Tabel opsional di bagian ke-5 (Dampak/Rekomendasi), sama seperti `findingsTables`. */
  impactTables?: DataTable[];
  /** 'recommendations' → bagian ke-5 berjudul "Rekomendasi" dan tampil sebagai daftar poin. Default: 'impact'. */
  impactKind?: 'impact' | 'recommendations';
  tools: string[];
  links: { label: L; href: string }[];
  /** Satu embed, atau array bila proyek punya lebih dari satu pratinjau. */
  embed: Embed | Embed[];
}

export interface DataTable {
  caption: L;
  columns: L<string[]>;
  /** Satu array per baris, urutannya sama dengan `columns`. */
  rows: L<string[][]>;
}

export type EmbedProvider = 'tableau' | 'looker' | 'streamlit' | 'web';

export interface Embed {
  provider: EmbedProvider | null;
  url: string;
  ratio?: string;
  /** Nama opsional yang tampil di bilah atas frame. */
  label?: L;
}

export const projects: Project[] = [
  {
    slug: 'talent-career-readiness',
    cover: 'network',
    year: '2026',
    title: { id: 'Talent and Career Readiness', en: 'Talent and Career Readiness' },
    type: { id: 'Proyek perusahaan', en: 'Company project' },
    role: {
      id: 'Data Engineer, Asisten BI Developer',
      en: 'Data Engineer, Assistant BI Developer',
    },
    summary: {
      id: 'Dashboard dan analisis di Looker Studio tentang kesiapan talenta dan karier, proyek kelompok Divisi Data Analyst saat magang di PT Vinix Seven Aurum.',
      en: 'A Looker Studio dashboard and analysis on talent and career readiness, a Data Analyst Division group project during my internship at PT Vinix Seven Aurum.',
    },
    background: {
      id: [
        'Proyek program magang di PT Vinix Seven Aurum yang dikerjakan Divisi Data Analyst untuk mengukur kesiapan talenta dan karier peserta STUPEN VINIX7.',
        'Seberapa besar kesenjangan antara pekerjaan impian peserta dan kompetensi yang tersedia di 13 divisi VINIX7?',
        'Kampus dan sumber referral mana yang menghasilkan peserta dengan kesiapan kerja tertinggi?',
      ],
      en: [
        'A PT Vinix Seven Aurum internship project by the Data Analyst Division to measure the talent and career readiness of STUPEN VINIX7 participants.',
        "How wide is the gap between participants' dream jobs and the competencies available across VINIX7's 13 divisions?",
        'Which campuses and referral sources produce the most job-ready participants?',
      ],
    },
    data: {
      id: ['Data tes kesiapan karier peserta STUPEN VINIX7 (bersifat privat).'],
      en: ['VINIX7 career readiness test data from STUPEN participants (private).'],
    },
    method: {
      id: [
        'Pembersihan, transformasi, dan validasi data.',
        'Pendefinisian variabel.',
        'Analisis dengan uji statistik.',
        'Exploratory Data Analysis (EDA).',
        'Pembangunan dashboard di Looker Studio.',
      ],
      en: [
        'Data cleaning, transformation, and validation.',
        'Variable definition.',
        'Statistical testing.',
        'Exploratory Data Analysis (EDA).',
        'Building the dashboard in Looker Studio.',
      ],
    },
    findings: {
      id: [
        '78,5% peserta siap kerja.',
        '20% peserta memiliki pekerjaan impian di luar 13 divisi VINIX7.',
        'Minat peserta menumpuk di empat divisi.',
        'Kesiapan kerja tertinggi dari UGM (92,9%) dan terendah dari Unhas (63,6%).',
        'Jalur referral tidak menunjukkan perbedaan kesiapan (sekitar 78–80% siap kerja).',
      ],
      en: [
        '78.5% of participants are job-ready.',
        "20% of participants have a dream job outside VINIX7's 13 divisions.",
        'Interest is concentrated in four divisions.',
        'Job readiness is highest at UGM (92.9%) and lowest at Unhas (63.6%).',
        'Referral sources show no difference in readiness (around 78–80% job-ready).',
      ],
    },
    impact: {
      id: ['Mendukung rencana pengembangan program dan kurikulum STUPEN VINIX7.'],
      en: ['Supports planning for the STUPEN VINIX7 program and curriculum development.'],
    },
    impactTables: [
      {
        caption: { id: 'Rekomendasi rencana pengembangan', en: 'Development plan recommendations' },
        columns: {
          id: ['Periode', 'Rencana'],
          en: ['Period', 'Plan'],
        },
        rows: {
          id: [
            ['Bulan 1', 'Realokasi sumber daya mentor sesuai kapasitas kelas.'],
            ['Bulan 1', 'Pengembangan kurikulum mikro-pembelajaran (micro-learning).'],
            ['Bulan 2–3', 'Sosialisasi transferable skills atau penambahan divisi lintas disiplin.'],
            ['Bulan 4', 'Penguatan kemitraan strategis berbasis benchmark kampus unggulan, serta evaluasi paruh waktu (mid-term review).'],
            ['Bulan 5–6 (penguatan berkelanjutan)', 'Iterasi berbasis data (data-driven iteration) dan penyusunan laporan strategis untuk manajemen.'],
          ],
          en: [
            ['Month 1', 'Reallocate mentor resources to match class capacity.'],
            ['Month 1', 'Develop a micro-learning curriculum.'],
            ['Months 2–3', 'Promote transferable skills or add cross-disciplinary divisions.'],
            ['Month 4', 'Strengthen strategic partnerships benchmarked against top campuses, plus a mid-term review.'],
            ['Months 5–6 (continuous strengthening)', 'Data-driven iteration and preparation of a strategic report for management.'],
          ],
        },
      },
    ],
    tools: ['Looker Studio','Pandas', 'Google Sheets', 'Python', 'Groq LLM', 'GitHub'],
    links: [
      {
        label: { id: 'Data (sudah dianonimkan), pemrosesan & uji statistik', en: 'Data (anonymized), processing & statistical tests' },
        href: 'https://github.com/Noobmaster354/Analisis-kesiapan-karir-VINIX7',
      },
      {
        label: { id: 'Dashboard Looker Studio', en: 'Looker Studio dashboard' },
        href: 'https://lookerstudio.google.com/reporting/16fe9429-4011-45a9-9cc7-e28c74a78059/page/p_d9b6j5ec9d',
      },
    ],
    embed: {
      provider: 'looker',
      url: 'https://lookerstudio.google.com/embed/reporting/46bcfd9a-48c0-4e96-aa5a-c524f7380ab9/page/p_d9b6j5ec9d',
      ratio: '16 / 10',
    },
  },
  {
    slug: 'witani-ai',
    cover: 'leaf',
    year: '2026',
    title: { id: 'Witani AI', en: 'Witani AI' },
    type: { id: 'Proyek CodingCamp · Machine learning · Klasifikasi citra', en: 'CodingCamp project · Machine learning · Image classification' },
    role: { id: 'Sains Data', en: 'Data Science' },
    summary: {
      id: 'Analisis citra penyakit daun tanaman, proyek akhir saat mengikuti CodingCamp Dicoding DBS Foundation.',
      en: 'Image analysis of plant leaf diseases, my final project in the Dicoding CodingCamp by DBS Foundation.',
    },
    background: {
      id: [
        'Witani AI bertujuan mendeteksi penyakit tanaman secara otomatis.',
        'Proyek ini dikerjakan untuk memenuhi proyek akhir wajib program CodingCamp Dicoding DBS Foundation 2026.',
        'TODO: jelaskan masalah di lapangan dan siapa yang diuntungkan.',
      ],
      en: [
        'Witani AI aims to detect plant diseases automatically.',
        'It was built as the mandatory final project of the 2026 Dicoding CodingCamp by DBS Foundation.',
        'TODO: describe the real-world problem and who benefits.',
      ],
    },
    data: {
      id: ['Dataset Kaggle: Plant Diseases Dataset.'],
      en: ['Kaggle dataset: Plant Diseases Dataset.'],
    },
    method: {
      id: [
        'Pembersihan data.',
        'Exploratory Data Analysis (EDA) untuk memahami sebaran dan kualitas data gambar.',
        'Imputasi data.',
        'Pembuatan dashboard distribusi data.',
        'Pelatihan model klasifikasi penyakit tanaman.',
      ],
      en: [
        'Data cleaning.',
        'Exploratory Data Analysis (EDA) to understand the distribution and quality of the image data.',
        'Data imputation.',
        'Building a data distribution dashboard.',
        'Training a plant disease classification model.',
      ],
    },
    findings: {
      id: ['Distribusi gambar: 30% sehat dan 70% sakit.', 'Resolusi gambar seragam, kecerahan ideal, dan tidak ada gambar kosong.'],
      en: ['Image distribution: 30% healthy and 70% diseased.', 'Uniform image resolution, good brightness, and no blank images.'],
    },
    impact: {
      id: ['Dashboard untuk memantau distribusi data bagi anggota tim AI Engineer.', 'Klasifikasi jenis penyakit tanaman secara otomatis berbasis web.'],
      en: ['A dashboard for AI Engineer teammates to track the data distribution.', 'Automatic web-based classification of plant disease types.'],
    },
    tools: ['Python', 'Collab', 'Pandas', 'Streamlit', 'HTML', 'CSS', 'Github'],
    links: [
      {
        label: { id: 'Repositori: data, pembersihan, EDA & pemrosesan', en: 'Repository: data, cleaning, EDA & processing' },
        href: 'https://github.com/Noobmaster354/Dashboard-WitaniAI',
      },
      {
        label: { id: 'Dashboard analisis (Streamlit)', en: 'Analysis dashboard (Streamlit)' },
        href: 'https://dashboard-witaniai-vyedtaufn69uiihappz8pex.streamlit.app/',
      },
      {
        label: { id: 'Aplikasi web Witani AI', en: 'Witani AI web app' },
        href: 'https://witani-ai.vercel.app/',
      },
    ],
    // Array → satu frame dengan tab pilihan (item pertama tampil lebih dulu)
    embed: [
      {
        provider: 'web',
        url: 'https://witani-ai.vercel.app/',
        ratio: '16 / 10',
        label: { id: 'Web', en: 'Web' },
      },
      {
        provider: 'streamlit',
        url: 'https://dashboard-witaniai-vyedtaufn69uiihappz8pex.streamlit.app/?embed=true',
        label: { id: 'Dashboard', en: 'Dashboard' },
      },
    ],
  },
  {
    slug: 'ringkasan-penjualan',
    cover: 'bars',
    year: 'TODO',
    title: { id: 'Ringkasan Penjualan', en: 'Sales Summary' },
    type: { id: 'Dashboard Tableau', en: 'Tableau dashboard' },
    role: { id: 'Proyek individu — TODO: konfirmasi', en: 'Individual project — TODO: confirm' },
    summary: {
      id: 'Dashboard Tableau berisi KPI penjualan, tren omzet bulanan, dan heatmap kategori.',
      en: 'A Tableau dashboard with sales KPIs, monthly revenue trends, and a category heatmap.',
    },
    background: {
      id: [
        'Dashboard ringkasan untuk memantau performa penjualan dalam satu layar.',
        'TODO: konteks bisnis atau tujuan pembuatan dashboard.',
      ],
      en: [
        'A one-screen summary dashboard for monitoring sales performance.',
        'TODO: business context or purpose of the dashboard.',
      ],
    },
    data: {
      id: ['TODO: sumber dataset dan periode data.'],
      en: ['TODO: dataset source and time range.'],
    },
    method: {
      id: ['Kartu KPI untuk metrik utama penjualan.', 'Grafik tren omzet bulanan.', 'Heatmap untuk membandingkan kategori.'],
      en: ['KPI cards for the key sales metrics.', 'Monthly revenue trend chart.', 'Heatmap to compare categories.'],
    },
    findings: {
      id: ['TODO: temuan dari tren omzet.', 'TODO: kategori yang menonjol pada heatmap.'],
      en: ['TODO: insight from the revenue trend.', 'TODO: standout categories in the heatmap.'],
    },
    impact: {
      id: ['TODO:dwdadwad.'],
      en: ['TODO: how the dashboard helps its users.'],
    },
    tools: ['Tableau'],
    links: [
      // TODO: { label: { id: 'Tableau Public', en: 'Tableau Public' }, href: 'https://public.tableau.com/app/profile/...' },
    ],
    embed: { provider: 'tableau', url: 'TODO', ratio: '16 / 10' },
  },
  {
    slug: 'bikeflow-dashboard',
    cover: 'flow',
    year: '2026',
    title: { id: 'Dashboard Bikeflow', en: 'Bikeflow Dashboard' },
    type: { id: 'Dashboard · Dicoding', en: 'Dashboard · Dicoding' },
    role: { id: 'Proyek individu', en: 'Individual project' },
    summary: {
      id: 'Dashboard analisis pola permintaan sepeda sewaan Capital Bikeshare di Washington D.C. (2011–2012), dibuat sebagai Proyek Analisis Data di Dicoding.',
      en: 'A dashboard analyzing Capital Bikeshare rental demand in Washington D.C. (2011–2012), built as a Data Analysis Project at Dicoding.',
    },
    background: {
      id: [
        'Capital Bikeshare adalah layanan bike sharing di Washington D.C. Dashboard ini memakai data periode 2011–2012 dan berasal dari Proyek Analisis Data Dicoding.',
        'Tujuannya menganalisis pola permintaan berdasarkan musim dan jam operasional, untuk membantu mengoptimalkan distribusi armada dan strategi pertumbuhan layanan.',
        'Musim mana yang paling produktif dan paling sepi selama 2011–2012?',
        'Kapan jam puncak dan jam sepi, dan apa bedanya antara hari kerja dan hari libur?',
      ],
      en: [
        'Capital Bikeshare is a bike-sharing service in Washington D.C. This dashboard uses 2011–2012 data and comes from the Dicoding Data Analysis Project.',
        'The goal is to analyze demand patterns by season and operating hour, to help optimize fleet distribution and service growth strategy.',
        'Which seasons were the busiest and the quietest in 2011–2012?',
        'When are the peak and quiet hours, and how do working days differ from holidays?',
      ],
    },
    data: {
      id: ['Dataset Capital Bikeshare, Washington D.C., periode 2011–2012.'],
      en: ['Capital Bikeshare dataset, Washington D.C., 2011–2012.'],
    },
    method: {
      id: [
        'Analisis deskriptif dan eksploratif.',
        'Segmentasi hari kerja vs hari libur/akhir pekan.',
        'Perbandingan antarmusim dan antartahun (2011 vs 2012).',
        'Visualisasi pola permintaan.',
        'Dashboard interaktif dengan filter tahun dan musim.',
      ],
      en: [
        'Descriptive and exploratory analysis.',
        'Segmentation of working days vs holidays/weekends.',
        'Comparison across seasons and years (2011 vs 2012).',
        'Visualization of demand patterns.',
        'Interactive dashboard with year and season filters.',
      ],
    },
    findings: {
      id: [
        'Gugur (Fall) adalah musim tersibuk dengan rata-rata 5.644 sewa per hari, sedangkan Semi (Spring) paling sepi dengan 2.604 per hari (selisih 3.040 per hari).',
        'Hari kerja berpola komuter (bimodal): puncak pukul 17.00 dan sekitar pukul 08.00.',
        'Hari libur dan akhir pekan berpola rekreasi (unimodal): puncak pukul 13.00.',
        'Permintaan naik 65% dari 2011 ke 2012.',
      ],
      en: [
        'Fall is the busiest season with an average of 5,644 rentals per day, while Spring is the quietest at 2,604 per day (a gap of 3,040 per day).',
        'Working days follow a commuter pattern (bimodal): peaks at 5 PM and around 8 AM.',
        'Holidays and weekends follow a leisure pattern (unimodal): a single peak at 1 PM.',
        'Demand grew 65% from 2011 to 2012.',
      ],
    },
    findingsTables: [
      {
        caption: { id: 'Permintaan per musim', en: 'Demand by season' },
        columns: {
          id: ['Musim', 'Rata-rata per hari', 'Total sewa'],
          en: ['Season', 'Average per day', 'Total rentals'],
        },
        rows: {
          id: [
            ['Gugur (Fall)', '5.644', '1.061.129'],
            ['Panas (Summer)', '4.992', '918.589'],
            ['Dingin (Winter)', '4.728', '841.613'],
            ['Semi (Spring)', '2.604', '471.348'],
          ],
          en: [
            ['Fall', '5,644', '1,061,129'],
            ['Summer', '4,992', '918,589'],
            ['Winter', '4,728', '841,613'],
            ['Spring', '2,604', '471,348'],
          ],
        },
      },
      {
        caption: { id: 'Pola per jam', en: 'Hourly pattern' },
        columns: {
          id: ['Segmen', 'Pola', 'Jam puncak', 'Jam tersepi'],
          en: ['Segment', 'Pattern', 'Peak hour', 'Quietest hour'],
        },
        rows: {
          id: [
            ['Hari kerja', 'Komuter (bimodal)', '17.00 (525,3/jam); puncak kedua ±08.00', '03.00 (4,9/jam)'],
            ['Libur & akhir pekan', 'Rekreasi (unimodal)', '13.00 (372,7/jam)', '04.00 (8,3/jam)'],
          ],
          en: [
            ['Working days', 'Commuter (bimodal)', '5 PM (525.3/hour); second peak ~8 AM', '3 AM (4.9/hour)'],
            ['Holidays & weekends', 'Leisure (unimodal)', '1 PM (372.7/hour)', '4 AM (8.3/hour)'],
          ],
        },
      },
    ],
    impactKind: 'recommendations',
    impact: {
      id: [
        'Promo membership di musim Semi (Spring) untuk mengangkat musim dengan permintaan terendah.',
        'Penguatan armada di koridor komuter pada pukul 07.00–09.00 dan 16.00–18.00.',
        'Penambahan unit dan stasiun, karena permintaan tumbuh 65%.',
      ],
      en: [
        'Membership promotions in Spring to lift the weakest season.',
        'More bikes along commuter corridors at 7–9 AM and 4–6 PM.',
        'Add more bikes and stations, as demand grew 65%.',
      ],
    },
    tools: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Streamlit', 'HTML', 'CSS', 'GitHub'],
    links: [
      {
        label: { id: 'Dashboard Streamlit', en: 'Streamlit dashboard' },
        href: 'https://bikeflow-dashboard-d2syyg9fceajl25kch4fau.streamlit.app/',
      },
      {
        label: { id: 'Repositori GitHub', en: 'GitHub repository' },
        href: 'https://github.com/Noobmaster354/BikeFlow-Dashboard',
      },
      {
        label: { id: 'Dataset', en: 'Dataset' },
        href: 'https://github.com/Noobmaster354/BikeFlow-Dashboard/tree/main/dataset',
      },
    ],
    embed: {
      provider: 'streamlit',
      url: 'https://bikeflow-dashboard-d2syyg9fceajl25kch4fau.streamlit.app/?embed=true',
      ratio: '16 / 10',
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
