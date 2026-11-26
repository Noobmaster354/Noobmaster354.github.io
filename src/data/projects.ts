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
  impact: L<string[]>;
  tools: string[];
  links: { label: L; href: string }[];
  /** Satu embed, atau array bila proyek punya lebih dari satu pratinjau. */
  embed: Embed | Embed[];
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
    tools: ['Python', 'Collab', 'Pandas', 'Streamlit'],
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
    year: 'TODO',
    title: { id: 'Dashboard Bikeflow', en: 'Bikeflow Dashboard' },
    type: { id: 'Dashboard · Dicoding', en: 'Dashboard · Dicoding' },
    role: { id: 'Proyek individu — TODO: konfirmasi', en: 'Individual project — TODO: confirm' },
    summary: {
      id: 'Dashboard analisis data Bikeflow yang dibuat sebagai proyek di Dicoding.',
      en: 'A Bikeflow data analysis dashboard built as a Dicoding project.',
    },
    background: {
      id: ['Proyek analisis data dan dashboard dalam program belajar Dicoding.', 'TODO: pertanyaan bisnis yang dijawab.'],
      en: ['A data analysis and dashboard project from a Dicoding learning program.', 'TODO: business questions answered.'],
    },
    data: {
      id: ['TODO: dataset yang digunakan dan periode data.'],
      en: ['TODO: dataset used and its time range.'],
    },
    method: {
      id: ['TODO: langkah wrangling, EDA, dan visualisasi.'],
      en: ['TODO: wrangling, EDA, and visualization steps.'],
    },
    findings: {
      id: ['TODO: temuan utama.'],
      en: ['TODO: key findings.'],
    },
    impact: {
      id: ['TODO: kesimpulan atau rekomendasi.'],
      en: ['TODO: conclusion or recommendations.'],
    },
    tools: [], // TODO: mis. Python, Pandas, Streamlit
    links: [
      // TODO: { label: { id: 'Repositori GitHub', en: 'GitHub repository' }, href: 'https://github.com/Noobmaster354/...' },
    ],
    embed: { provider: null, url: '' },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
