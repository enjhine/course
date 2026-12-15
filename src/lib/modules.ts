import generatedCurricula from "@/lib/generated-curricula.json";

export interface ModulAjar {
  no: number;
  judul: string;
  materi: string[];
  durasi: string;
  prasyarat?: string | null;
  hasilBelajar?: string;
  praktik?: string;
  penilaian?: string[];
  luaran?: string;
}

export interface CourseModules {
  course: string;
  category?: string;
  targetPeserta?: string;
  status: "TERSEDIA" | "SEGERA_HADIR";
  totalModul: number;
  totalJam: string;
  modul: ModulAjar[];
}

const EXISTING_COURSE_MODULES: CourseModules[] = [
  {
    course: "AI & Machine Learning untuk Pemula",
    status: "TERSEDIA",
    totalModul: 8,
    totalJam: "32 jam",
    modul: [
      { no: 1, judul: "Pengantar Kecerdasan Buatan", materi: ["Sejarah & evolusi AI", "AI vs ML vs Deep Learning", "Studi kasus industri Indonesia"], durasi: "4 jam" },
      { no: 2, judul: "Dasar Python untuk AI", materi: ["Sintaks & struktur data", "NumPy & Pandas", "Jupyter Notebook workflow"], durasi: "4 jam" },
      { no: 3, judul: "Matematika untuk Machine Learning", materi: ["Aljabar linear praktis", "Statistika & probabilitas", "Kalkulus turunan dasar"], durasi: "4 jam" },
      { no: 4, judul: "Supervised Learning", materi: ["Regresi linear & logistik", "Decision tree & random forest", "Evaluasi model (akurasi, F1)"], durasi: "4 jam" },
      { no: 5, judul: "Unsupervised Learning", materi: ["K-Means clustering", "PCA & dimensionality reduction", "Segmentasi pelanggan"], durasi: "4 jam" },
      { no: 6, judul: "Neural Network & Deep Learning", materi: ["Perceptron & backpropagation", "TensorFlow & Keras", "CNN untuk gambar"], durasi: "4 jam" },
      { no: 7, judul: "NLP & Chatbot", materi: ["Preprocessing teks", "Sentimen analisis", "Membangun chatbot sederhana"], durasi: "4 jam" },
      { no: 8, judul: "Proyek Akhir & Deployment", materi: ["Studi kasus end-to-end", "Deploy model ke cloud", "Presentasi portofolio"], durasi: "4 jam" },
    ],
  },
  {
    course: "Data Science & Analitik Bisnis",
    status: "TERSEDIA",
    totalModul: 8,
    totalJam: "30 jam",
    modul: [
      { no: 1, judul: "Fondasi Data Science", materi: ["Peran data scientist", "Siklus hidup proyek data", "Tools & ekosistem"], durasi: "4 jam" },
      { no: 2, judul: "Pengumpulan & Pembersihan Data", materi: ["Sumber data & API", "Handling missing values", "Data wrangling dengan Pandas"], durasi: "4 jam" },
      { no: 3, judul: "Analisis Data Eksploratif (EDA)", materi: ["Statistik deskriptif", "Visualisasi Matplotlib & Seaborn", "Deteksi outlier"], durasi: "4 jam" },
      { no: 4, judul: "SQL untuk Analis Data", materi: ["SELECT, JOIN, GROUP BY", "Window functions", "Query optimasi"], durasi: "4 jam" },
      { no: 5, judul: "Statistik Inferensial", materi: ["Uji hipotesis", "A/B testing", "Confidence interval"], durasi: "4 jam" },
      { no: 6, judul: "Dashboard & Business Intelligence", materi: ["Metrik bisnis KPI", "Tableau / Looker Studio", "Storytelling dengan data"], durasi: "4 jam" },
      { no: 7, judul: "Prediksi & Forecasting", materi: ["Time series dasar", "Model prediksi penjualan", "Validasi model"], durasi: "4 jam" },
      { no: 8, judul: "Proyek Analitik Bisnis", materi: ["Studi kasus retail", "Rekomendasi berbasis data", "Laporan eksekutif"], durasi: "2 jam" },
    ],
  },
  {
    course: "Full-Stack Web Development",
    status: "TERSEDIA",
    totalModul: 10,
    totalJam: "40 jam",
    modul: [
      { no: 1, judul: "Dasar Web & HTML5", materi: ["Struktur dokumen HTML", "Semantic tags", "Form & validasi"], durasi: "4 jam" },
      { no: 2, judul: "CSS Modern & Responsive", materi: ["Flexbox & Grid", "Media queries", "Tailwind CSS"], durasi: "4 jam" },
      { no: 3, judul: "JavaScript Fundamental", materi: ["Variabel, fungsi, array", "DOM manipulation", "Event handling"], durasi: "4 jam" },
      { no: 4, judul: "JavaScript Lanjutan", materi: ["Async/await & Promise", "Fetch API", "ES Modules"], durasi: "4 jam" },
      { no: 5, judul: "React & TypeScript", materi: ["Komponen & props", "State & hooks", "TypeScript dasar"], durasi: "4 jam" },
      { no: 6, judul: "Backend dengan Node.js", materi: ["Express.js routing", "Middleware", "REST API design"], durasi: "4 jam" },
      { no: 7, judul: "Database & ORM", materi: ["SQL & NoSQL", "Prisma / Drizzle", "Relasi tabel"], durasi: "4 jam" },
      { no: 8, judul: "Autentikasi & Keamanan", materi: ["JWT & session", "Hashing password", "OWASP basics"], durasi: "4 jam" },
      { no: 9, judul: "Deployment & CI/CD", materi: ["Cloudflare Pages", "GitHub Actions", "Environment variables"], durasi: "4 jam" },
      { no: 10, judul: "Proyek Akhir Full-Stack", materi: ["Aplikasi e-commerce mini", "Integrasi pembayaran", "Demo & portofolio"], durasi: "4 jam" },
    ],
  },
  {
    course: "Cloud Computing & DevOps",
    status: "TERSEDIA",
    totalModul: 8,
    totalJam: "32 jam",
    modul: [
      { no: 1, judul: "Pengantar Cloud Computing", materi: ["IaaS, PaaS, SaaS", "Model deployment", "Provider cloud utama"], durasi: "4 jam" },
      { no: 2, judul: "Linux & Command Line", materi: ["Navigasi filesystem", "Manajemen proses", "Bash scripting"], durasi: "4 jam" },
      { no: 3, judul: "Containerization dengan Docker", materi: ["Image & container", "Dockerfile", "Docker Compose"], durasi: "4 jam" },
      { no: 4, judul: "Orkestrasi Kubernetes", materi: ["Pod, service, deployment", "ConfigMap & secret", "Scaling"], durasi: "4 jam" },
      { no: 5, judul: "CI/CD Pipeline", materi: ["GitHub Actions", "Automated testing", "Blue-green deployment"], durasi: "4 jam" },
      { no: 6, judul: "Infrastructure as Code", materi: ["Terraform dasar", "Provisioning resource", "State management"], durasi: "4 jam" },
      { no: 7, judul: "Monitoring & Logging", materi: ["Prometheus & Grafana", "Centralized logging", "Alerting"], durasi: "4 jam" },
      { no: 8, judul: "Proyek DevOps", materi: ["Deploy aplikasi mikroservis", "Pipeline end-to-end", "Post-mortem"], durasi: "4 jam" },
    ],
  },
  {
    course: "Digital Marketing & Social Media Ads",
    status: "TERSEDIA",
    totalModul: 8,
    totalJam: "28 jam",
    modul: [
      { no: 1, judul: "Fondasi Digital Marketing", materi: ["Funnel marketing", "Persona audiens", "Channel overview"], durasi: "4 jam" },
      { no: 2, judul: "Content Marketing", materi: ["Content pillar", "Kalender konten", "Copywriting dasar"], durasi: "4 jam" },
      { no: 3, judul: "SEO & SEM", materi: ["Riset kata kunci", "On-page & off-page SEO", "Google Ads dasar"], durasi: "4 jam" },
      { no: 4, judul: "Meta Ads (Facebook & Instagram)", materi: ["Struktur campaign", "Targeting & audience", "A/B testing iklan"], durasi: "4 jam" },
      { no: 5, judul: "TikTok & YouTube Ads", materi: ["Format iklan video", "Hook 3 detik pertama", "Optimasi budget"], durasi: "4 jam" },
      { no: 6, judul: "Email & WhatsApp Marketing", materi: ["List building", "Automasi email", "Broadcast WhatsApp"], durasi: "4 jam" },
      { no: 7, judul: "Analitik & ROI", materi: ["Google Analytics 4", "Tracking conversion", "Perhitungan ROAS"], durasi: "2 jam" },
      { no: 8, judul: "Proyek Kampanye Digital", materi: ["Rancang kampanye penuh", "Eksekusi & monitoring", "Laporan hasil"], durasi: "2 jam" },
    ],
  },
  {
    course: "SEO & Content Strategy",
    status: "TERSEDIA",
    totalModul: 6,
    totalJam: "22 jam",
    modul: [
      { no: 1, judul: "Dasar SEO Modern", materi: ["Cara kerja mesin pencari", "Faktor ranking", "White hat vs black hat"], durasi: "4 jam" },
      { no: 2, judul: "Riset Kata Kunci", materi: ["Tools riset keyword", "Search intent", "Keyword mapping"], durasi: "4 jam" },
      { no: 3, judul: "SEO On-Page", materi: ["Optimasi title & meta", "Struktur heading", "Internal linking"], durasi: "4 jam" },
      { no: 4, judul: "SEO Teknis", materi: ["Kecepatan situs", "Sitemap & robots.txt", "Schema markup"], durasi: "4 jam" },
      { no: 5, judul: "Content Strategy", materi: ["Pillar & cluster content", "Content brief", "Repurposing konten"], durasi: "4 jam" },
      { no: 6, judul: "Proyek SEO Audit", materi: ["Audit situs nyata", "Rencana perbaikan", "Laporan klien"], durasi: "2 jam" },
    ],
  },
  {
    course: "UI/UX Design Fundamental",
    status: "TERSEDIA",
    totalModul: 8,
    totalJam: "30 jam",
    modul: [
      { no: 1, judul: "Pengantar UI/UX", materi: ["Perbedaan UI & UX", "Design thinking", "Peran desainer"], durasi: "4 jam" },
      { no: 2, judul: "User Research", materi: ["Wawancara pengguna", "Persona & journey map", "Survey & analisis"], durasi: "4 jam" },
      { no: 3, judul: "Information Architecture", materi: ["Sitemap & user flow", "Card sorting", "Wireframe low-fidelity"], durasi: "4 jam" },
      { no: 4, judul: "Visual Design & Typography", materi: ["Teori warna", "Hierarki tipografi", "Grid & spacing"], durasi: "4 jam" },
      { no: 5, judul: "Prototyping di Figma", materi: ["Komponen & auto layout", "Interactive prototype", "Design system"], durasi: "4 jam" },
      { no: 6, judul: "Usability Testing", materi: ["Menyusun skenario tes", "Moderasi sesi", "Analisis temuan"], durasi: "4 jam" },
      { no: 7, judul: "Aksesibilitas & Responsif", materi: ["WCAG dasar", "Kontras & ukuran teks", "Desain mobile-first"], durasi: "4 jam" },
      { no: 8, judul: "Proyek Desain Produk", materi: ["Redesign aplikasi nyata", "Portofolio case study", "Presentasi desain"], durasi: "2 jam" },
    ],
  },
  {
    course: "Graphic Design & Branding",
    status: "TERSEDIA",
    totalModul: 6,
    totalJam: "24 jam",
    modul: [
      { no: 1, judul: "Dasar Desain Grafis", materi: ["Prinsip desain", "Komposisi & keseimbangan", "Ruang negatif"], durasi: "4 jam" },
      { no: 2, judul: "Adobe Photoshop & Illustrator", materi: ["Manipulasi foto", "Vector illustration", "Layer & masking"], durasi: "4 jam" },
      { no: 3, judul: "Identitas Visual & Logo", materi: ["Riset brand", "Sketsa & iterasi logo", "Logo guideline"], durasi: "4 jam" },
      { no: 4, judul: "Brand Guideline", materi: ["Palet warna brand", "Tipografi brand", "Tone of voice visual"], durasi: "4 jam" },
      { no: 5, judul: "Desain Media Sosial", materi: ["Template feed & story", "Konsistensi visual", "Batch produksi konten"], durasi: "4 jam" },
      { no: 6, judul: "Proyek Branding Lengkap", materi: ["Rebranding UMKM", "Mockup & presentasi", "Serah terima aset"], durasi: "4 jam" },
    ],
  },
  {
    course: "Teknik Otomotif & Listrik Dasar",
    status: "TERSEDIA",
    totalModul: 6,
    totalJam: "24 jam",
    modul: [
      { no: 1, judul: "Keselamatan Kerja (K3)", materi: ["APD & prosedur aman", "Penanganan alat", "Pertolongan pertama"], durasi: "4 jam" },
      { no: 2, judul: "Dasar Mesin Otomotif", materi: ["Komponen mesin", "Sistem bahan bakar", "Perawatan berkala"], durasi: "4 jam" },
      { no: 3, judul: "Kelistrikan Dasar", materi: ["Hukum Ohm", "Rangkaian seri & paralel", "Multimeter"], durasi: "4 jam" },
      { no: 4, judul: "Sistem Kelistrikan Kendaraan", materi: ["Aki & alternator", "Sistem starter", "Lampu & wiring"], durasi: "4 jam" },
      { no: 5, judul: "Diagnosa Kerusakan", materi: ["Troubleshooting mesin", "Scan tool OBD", "Analisis gejala"], durasi: "4 jam" },
      { no: 6, judul: "Praktik Servis", materi: ["Servis rutin", "Ganti komponen", "Uji jalan"], durasi: "4 jam" },
    ],
  },
  {
    course: "Bahasa Inggris Bisnis & Percakapan",
    status: "TERSEDIA",
    totalModul: 8,
    totalJam: "28 jam",
    modul: [
      { no: 1, judul: "Business English Foundation", materi: ["Grammar esensial", "Vocabulary bisnis", "Pronunciation"], durasi: "4 jam" },
      { no: 2, judul: "Email & Korespondensi Bisnis", materi: ["Struktur email formal", "Frasa profesional", "Follow-up email"], durasi: "4 jam" },
      { no: 3, judul: "Meeting & Presentasi", materi: ["Opening & closing", "Menyampaikan pendapat", "Handling Q&A"], durasi: "4 jam" },
      { no: 4, judul: "Negosiasi & Telepon", materi: ["Frasa negosiasi", "Telephone etiquette", "Menyampaikan keberatan"], durasi: "4 jam" },
      { no: 5, judul: "Percakapan Sehari-hari", materi: ["Small talk", "Idiom umum", "Role play"], durasi: "4 jam" },
      { no: 6, judul: "Interview Kerja Bahasa Inggris", materi: ["Pertanyaan umum", "STAR method", "Simulasi interview"], durasi: "4 jam" },
      { no: 7, judul: "Writing Profesional", materi: ["Laporan & memo", "Proposal singkat", "Proofreading"], durasi: "2 jam" },
      { no: 8, judul: "Proyek Presentasi Akhir", materi: ["Presentasi bisnis 10 menit", "Feedback pengajar", "Sertifikat"], durasi: "2 jam" },
    ],
  },
];

const GENERATED_COURSE_MODULES: CourseModules[] = generatedCurricula.categories.map((curriculum) => ({
  course: curriculum.course,
  category: curriculum.bidang,
  targetPeserta: curriculum.targetPeserta,
  status: "TERSEDIA",
  totalModul: curriculum.totalModul,
  totalJam: curriculum.totalJam,
  modul: curriculum.modul,
}));

export const COURSE_MODULES: CourseModules[] = [
  ...EXISTING_COURSE_MODULES,
  ...GENERATED_COURSE_MODULES,
];

export function findModules(courseName: string): CourseModules | undefined {
  return COURSE_MODULES.find((c) => c.course === courseName);
}