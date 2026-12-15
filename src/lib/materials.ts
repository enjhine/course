export interface BahanAjar {
  tipe: "PDF Modul" | "Slide Deck" | "Worksheet" | "Handout" | "Dataset" | "Template";
  judul: string;
  ukuran: string;
  halaman: number;
}

export interface ModulMaterial {
  course: string;
  modulNo: number;
  modulJudul: string;
  bahan: BahanAjar[];
}

const T = (tipe: BahanAjar["tipe"], judul: string, ukuran: string, halaman: number): BahanAjar => ({
  tipe, judul, ukuran, halaman,
});

export const MODUL_MATERIALS: ModulMaterial[] = [
  // ===== AI & Machine Learning =====
  { course: "AI & Machine Learning untuk Pemula", modulNo: 1, modulJudul: "Pengantar Kecerdasan Buatan", bahan: [
    T("PDF Modul", "Modul-01_Pengantar-AI.pdf", "2.4 MB", 42),
    T("Slide Deck", "Slide-01_Sejarah-AI.pptx", "8.1 MB", 28),
    T("Handout", "Handout-01_AI-vs-ML-vs-DL.pdf", "1.1 MB", 6),
  ]},
  { course: "AI & Machine Learning untuk Pemula", modulNo: 2, modulJudul: "Dasar Python untuk AI", bahan: [
    T("PDF Modul", "Modul-02_Python-untuk-AI.pdf", "3.8 MB", 56),
    T("Worksheet", "Latihan-02_NumPy-Pandas.ipynb", "640 KB", 12),
    T("Dataset", "dataset-02_iris-titanic.csv", "220 KB", 1),
  ]},
  { course: "AI & Machine Learning untuk Pemula", modulNo: 3, modulJudul: "Matematika untuk Machine Learning", bahan: [
    T("PDF Modul", "Modul-03_Matematika-ML.pdf", "4.2 MB", 64),
    T("Handout", "Ringkasan-Rumus_Aljabar-Linear.pdf", "980 KB", 8),
  ]},
  { course: "AI & Machine Learning untuk Pemula", modulNo: 4, modulJudul: "Supervised Learning", bahan: [
    T("PDF Modul", "Modul-04_Supervised-Learning.pdf", "3.5 MB", 52),
    T("Slide Deck", "Slide-04_Regresi-Klasifikasi.pptx", "7.4 MB", 34),
    T("Worksheet", "Latihan-04_Model-Evaluasi.ipynb", "720 KB", 14),
  ]},
  { course: "AI & Machine Learning untuk Pemula", modulNo: 5, modulJudul: "Unsupervised Learning", bahan: [
    T("PDF Modul", "Modul-05_Unsupervised-Learning.pdf", "3.1 MB", 46),
    T("Dataset", "dataset-05_customer-segment.csv", "410 KB", 1),
  ]},
  { course: "AI & Machine Learning untuk Pemula", modulNo: 6, modulJudul: "Neural Network & Deep Learning", bahan: [
    T("PDF Modul", "Modul-06_Neural-Network.pdf", "4.6 MB", 68),
    T("Slide Deck", "Slide-06_CNN-TensorFlow.pptx", "9.2 MB", 40),
    T("Worksheet", "Latihan-06_Keras-CNN.ipynb", "1.2 MB", 18),
  ]},
  { course: "AI & Machine Learning untuk Pemula", modulNo: 7, modulJudul: "NLP & Chatbot", bahan: [
    T("PDF Modul", "Modul-07_NLP-Chatbot.pdf", "3.9 MB", 54),
    T("Dataset", "dataset-07_sentimen-ulasan.csv", "1.8 MB", 1),
  ]},
  { course: "AI & Machine Learning untuk Pemula", modulNo: 8, modulJudul: "Proyek Akhir & Deployment", bahan: [
    T("PDF Modul", "Modul-08_Proyek-Deployment.pdf", "2.8 MB", 38),
    T("Template", "Template-Laporan-Proyek.docx", "180 KB", 10),
    T("Handout", "Panduan-Deploy-Model-Cloud.pdf", "1.4 MB", 12),
  ]},

  // ===== Data Science =====
  { course: "Data Science & Analitik Bisnis", modulNo: 1, modulJudul: "Fondasi Data Science", bahan: [
    T("PDF Modul", "Modul-01_Fondasi-DataScience.pdf", "2.2 MB", 40),
    T("Slide Deck", "Slide-01_Siklus-Proyek-Data.pptx", "6.8 MB", 26),
  ]},
  { course: "Data Science & Analitik Bisnis", modulNo: 2, modulJudul: "Pengumpulan & Pembersihan Data", bahan: [
    T("PDF Modul", "Modul-02_Data-Wrangling.pdf", "3.4 MB", 50),
    T("Worksheet", "Latihan-02_Cleaning-Pandas.ipynb", "690 KB", 15),
    T("Dataset", "dataset-02_raw-sales.csv", "2.6 MB", 1),
  ]},
  { course: "Data Science & Analitik Bisnis", modulNo: 3, modulJudul: "Analisis Data Eksploratif (EDA)", bahan: [
    T("PDF Modul", "Modul-03_EDA-Visualisasi.pdf", "3.7 MB", 54),
    T("Worksheet", "Latihan-03_Seaborn-Plot.ipynb", "810 KB", 16),
  ]},
  { course: "Data Science & Analitik Bisnis", modulNo: 4, modulJudul: "SQL untuk Analis Data", bahan: [
    T("PDF Modul", "Modul-04_SQL-Analis.pdf", "2.9 MB", 44),
    T("Handout", "Cheatsheet-SQL-Query.pdf", "760 KB", 6),
  ]},
  { course: "Data Science & Analitik Bisnis", modulNo: 5, modulJudul: "Statistik Inferensial", bahan: [
    T("PDF Modul", "Modul-05_Statistik-Inferensial.pdf", "3.2 MB", 48),
    T("Worksheet", "Latihan-05_AB-Testing.ipynb", "540 KB", 12),
  ]},
  { course: "Data Science & Analitik Bisnis", modulNo: 6, modulJudul: "Dashboard & Business Intelligence", bahan: [
    T("PDF Modul", "Modul-06_Dashboard-BI.pdf", "4.1 MB", 58),
    T("Template", "Template-Dashboard-KPI.xlsx", "320 KB", 4),
  ]},
  { course: "Data Science & Analitik Bisnis", modulNo: 7, modulJudul: "Prediksi & Forecasting", bahan: [
    T("PDF Modul", "Modul-07_Forecasting.pdf", "3.3 MB", 46),
    T("Dataset", "dataset-07_time-series.csv", "1.1 MB", 1),
  ]},
  { course: "Data Science & Analitik Bisnis", modulNo: 8, modulJudul: "Proyek Analitik Bisnis", bahan: [
    T("PDF Modul", "Modul-08_Proyek-Analitik.pdf", "2.6 MB", 36),
    T("Template", "Template-Laporan-Eksekutif.docx", "210 KB", 12),
  ]},

  // ===== Full-Stack Web =====
  { course: "Full-Stack Web Development", modulNo: 1, modulJudul: "Dasar Web & HTML5", bahan: [
    T("PDF Modul", "Modul-01_HTML5-Dasar.pdf", "2.5 MB", 44),
    T("Worksheet", "Latihan-01_Form-Validasi.zip", "480 KB", 8),
  ]},
  { course: "Full-Stack Web Development", modulNo: 2, modulJudul: "CSS Modern & Responsive", bahan: [
    T("PDF Modul", "Modul-02_CSS-Flexbox-Grid.pdf", "3.6 MB", 52),
    T("Slide Deck", "Slide-02_Tailwind-CSS.pptx", "7.9 MB", 32),
    T("Template", "Template-Landing-Responsive.zip", "1.4 MB", 6),
  ]},
  { course: "Full-Stack Web Development", modulNo: 3, modulJudul: "JavaScript Fundamental", bahan: [
    T("PDF Modul", "Modul-03_JavaScript-Dasar.pdf", "3.8 MB", 56),
    T("Worksheet", "Latihan-03_DOM-Event.zip", "620 KB", 14),
  ]},
  { course: "Full-Stack Web Development", modulNo: 4, modulJudul: "JavaScript Lanjutan", bahan: [
    T("PDF Modul", "Modul-04_Async-Fetch-API.pdf", "3.4 MB", 50),
    T("Handout", "Cheatsheet-Promise-Async.pdf", "840 KB", 8),
  ]},
  { course: "Full-Stack Web Development", modulNo: 5, modulJudul: "React & TypeScript", bahan: [
    T("PDF Modul", "Modul-05_React-TypeScript.pdf", "4.4 MB", 62),
    T("Slide Deck", "Slide-05_Hooks-State.pptx", "8.6 MB", 38),
    T("Worksheet", "Latihan-05_Komponen-React.zip", "1.1 MB", 16),
  ]},
  { course: "Full-Stack Web Development", modulNo: 6, modulJudul: "Backend dengan Node.js", bahan: [
    T("PDF Modul", "Modul-06_Node-Express.pdf", "3.9 MB", 54),
    T("Template", "Template-REST-API.zip", "980 KB", 10),
  ]},
  { course: "Full-Stack Web Development", modulNo: 7, modulJudul: "Database & ORM", bahan: [
    T("PDF Modul", "Modul-07_Database-ORM.pdf", "3.5 MB", 48),
    T("Dataset", "dataset-07_seed-sql.sql", "260 KB", 1),
  ]},
  { course: "Full-Stack Web Development", modulNo: 8, modulJudul: "Autentikasi & Keamanan", bahan: [
    T("PDF Modul", "Modul-08_Auth-Keamanan.pdf", "3.2 MB", 46),
    T("Handout", "Checklist-OWASP-Top10.pdf", "720 KB", 6),
  ]},
  { course: "Full-Stack Web Development", modulNo: 9, modulJudul: "Deployment & CI/CD", bahan: [
    T("PDF Modul", "Modul-09_Deploy-CICD.pdf", "2.8 MB", 40),
    T("Template", "Template-GitHub-Actions.yml", "120 KB", 3),
  ]},
  { course: "Full-Stack Web Development", modulNo: 10, modulJudul: "Proyek Akhir Full-Stack", bahan: [
    T("PDF Modul", "Modul-10_Proyek-FullStack.pdf", "3.1 MB", 42),
    T("Template", "Template-Portofolio-Proyek.docx", "240 KB", 14),
  ]},

  // ===== Cloud & DevOps =====
  { course: "Cloud Computing & DevOps", modulNo: 1, modulJudul: "Pengantar Cloud Computing", bahan: [
    T("PDF Modul", "Modul-01_Pengantar-Cloud.pdf", "2.7 MB", 44),
    T("Slide Deck", "Slide-01_IaaS-PaaS-SaaS.pptx", "7.2 MB", 30),
  ]},
  { course: "Cloud Computing & DevOps", modulNo: 2, modulJudul: "Linux & Command Line", bahan: [
    T("PDF Modul", "Modul-02_Linux-Bash.pdf", "3.3 MB", 50),
    T("Handout", "Cheatsheet-Linux-Command.pdf", "690 KB", 8),
  ]},
  { course: "Cloud Computing & DevOps", modulNo: 3, modulJudul: "Containerization dengan Docker", bahan: [
    T("PDF Modul", "Modul-03_Docker.pdf", "3.8 MB", 54),
    T("Template", "Template-Dockerfile-Compose.zip", "340 KB", 6),
  ]},
  { course: "Cloud Computing & DevOps", modulNo: 4, modulJudul: "Orkestrasi Kubernetes", bahan: [
    T("PDF Modul", "Modul-04_Kubernetes.pdf", "4.2 MB", 60),
    T("Worksheet", "Latihan-04_K8s-Manifest.zip", "560 KB", 12),
  ]},
  { course: "Cloud Computing & DevOps", modulNo: 5, modulJudul: "CI/CD Pipeline", bahan: [
    T("PDF Modul", "Modul-05_CICD-Pipeline.pdf", "3.1 MB", 46),
    T("Template", "Template-Pipeline-GHA.yml", "140 KB", 4),
  ]},
  { course: "Cloud Computing & DevOps", modulNo: 6, modulJudul: "Infrastructure as Code", bahan: [
    T("PDF Modul", "Modul-06_Terraform-IaC.pdf", "3.5 MB", 50),
    T("Worksheet", "Latihan-06_Terraform-Config.zip", "720 KB", 14),
  ]},
  { course: "Cloud Computing & DevOps", modulNo: 7, modulJudul: "Monitoring & Logging", bahan: [
    T("PDF Modul", "Modul-07_Monitoring-Logging.pdf", "2.9 MB", 42),
    T("Template", "Template-Grafana-Dashboard.json", "280 KB", 2),
  ]},
  { course: "Cloud Computing & DevOps", modulNo: 8, modulJudul: "Proyek DevOps", bahan: [
    T("PDF Modul", "Modul-08_Proyek-DevOps.pdf", "2.6 MB", 38),
    T("Template", "Template-Post-Mortem.docx", "190 KB", 10),
  ]},

  // ===== Digital Marketing =====
  { course: "Digital Marketing & Social Media Ads", modulNo: 1, modulJudul: "Fondasi Digital Marketing", bahan: [
    T("PDF Modul", "Modul-01_Fondasi-DigitalMarketing.pdf", "2.4 MB", 42),
    T("Slide Deck", "Slide-01_Funnel-Persona.pptx", "6.9 MB", 28),
  ]},
  { course: "Digital Marketing & Social Media Ads", modulNo: 2, modulJudul: "Content Marketing", bahan: [
    T("PDF Modul", "Modul-02_Content-Marketing.pdf", "3.0 MB", 46),
    T("Template", "Template-Kalender-Konten.xlsx", "260 KB", 4),
  ]},
  { course: "Digital Marketing & Social Media Ads", modulNo: 3, modulJudul: "SEO & SEM", bahan: [
    T("PDF Modul", "Modul-03_SEO-SEM.pdf", "3.6 MB", 52),
    T("Handout", "Cheatsheet-Riset-Keyword.pdf", "780 KB", 8),
  ]},
  { course: "Digital Marketing & Social Media Ads", modulNo: 4, modulJudul: "Meta Ads (Facebook & Instagram)", bahan: [
    T("PDF Modul", "Modul-04_Meta-Ads.pdf", "4.0 MB", 56),
    T("Worksheet", "Latihan-04_Setup-Campaign.pdf", "640 KB", 12),
  ]},
  { course: "Digital Marketing & Social Media Ads", modulNo: 5, modulJudul: "TikTok & YouTube Ads", bahan: [
    T("PDF Modul", "Modul-05_TikTok-YouTube-Ads.pdf", "3.4 MB", 48),
    T("Template", "Template-Script-Iklan-Video.docx", "220 KB", 8),
  ]},
  { course: "Digital Marketing & Social Media Ads", modulNo: 6, modulJudul: "Email & WhatsApp Marketing", bahan: [
    T("PDF Modul", "Modul-06_Email-WhatsApp.pdf", "2.8 MB", 42),
    T("Template", "Template-Email-Sequence.docx", "240 KB", 10),
  ]},
  { course: "Digital Marketing & Social Media Ads", modulNo: 7, modulJudul: "Analitik & ROI", bahan: [
    T("PDF Modul", "Modul-07_Analitik-ROI.pdf", "2.6 MB", 38),
    T("Template", "Template-Tracking-ROAS.xlsx", "300 KB", 5),
  ]},
  { course: "Digital Marketing & Social Media Ads", modulNo: 8, modulJudul: "Proyek Kampanye Digital", bahan: [
    T("PDF Modul", "Modul-08_Proyek-Kampanye.pdf", "2.3 MB", 34),
    T("Template", "Template-Laporan-Kampanye.docx", "200 KB", 12),
  ]},

  // ===== SEO =====
  { course: "SEO & Content Strategy", modulNo: 1, modulJudul: "Dasar SEO Modern", bahan: [
    T("PDF Modul", "Modul-01_Dasar-SEO.pdf", "2.5 MB", 44),
    T("Slide Deck", "Slide-01_Cara-Kerja-Search-Engine.pptx", "6.4 MB", 26),
  ]},
  { course: "SEO & Content Strategy", modulNo: 2, modulJudul: "Riset Kata Kunci", bahan: [
    T("PDF Modul", "Modul-02_Riset-Keyword.pdf", "3.1 MB", 48),
    T("Worksheet", "Latihan-02_Keyword-Mapping.xlsx", "380 KB", 6),
  ]},
  { course: "SEO & Content Strategy", modulNo: 3, modulJudul: "SEO On-Page", bahan: [
    T("PDF Modul", "Modul-03_SEO-OnPage.pdf", "3.3 MB", 50),
    T("Handout", "Checklist-OnPage-SEO.pdf", "720 KB", 6),
  ]},
  { course: "SEO & Content Strategy", modulNo: 4, modulJudul: "SEO Teknis", bahan: [
    T("PDF Modul", "Modul-04_SEO-Teknis.pdf", "3.7 MB", 54),
    T("Template", "Template-Schema-Markup.json", "160 KB", 3),
  ]},
  { course: "SEO & Content Strategy", modulNo: 5, modulJudul: "Content Strategy", bahan: [
    T("PDF Modul", "Modul-05_Content-Strategy.pdf", "2.9 MB", 44),
    T("Template", "Template-Content-Brief.docx", "210 KB", 8),
  ]},
  { course: "SEO & Content Strategy", modulNo: 6, modulJudul: "Proyek SEO Audit", bahan: [
    T("PDF Modul", "Modul-06_Proyek-SEO-Audit.pdf", "2.4 MB", 36),
    T("Template", "Template-Laporan-SEO-Audit.docx", "260 KB", 14),
  ]},

  // ===== UI/UX =====
  { course: "UI/UX Design Fundamental", modulNo: 1, modulJudul: "Pengantar UI/UX", bahan: [
    T("PDF Modul", "Modul-01_Pengantar-UIUX.pdf", "2.6 MB", 44),
    T("Slide Deck", "Slide-01_Design-Thinking.pptx", "7.1 MB", 30),
  ]},
  { course: "UI/UX Design Fundamental", modulNo: 2, modulJudul: "User Research", bahan: [
    T("PDF Modul", "Modul-02_User-Research.pdf", "3.4 MB", 50),
    T("Template", "Template-Persona-JourneyMap.fig", "1.8 MB", 6),
  ]},
  { course: "UI/UX Design Fundamental", modulNo: 3, modulJudul: "Information Architecture", bahan: [
    T("PDF Modul", "Modul-03_Information-Architecture.pdf", "3.0 MB", 46),
    T("Worksheet", "Latihan-03_Wireframe-LowFi.fig", "1.2 MB", 8),
  ]},
  { course: "UI/UX Design Fundamental", modulNo: 4, modulJudul: "Visual Design & Typography", bahan: [
    T("PDF Modul", "Modul-04_Visual-Typography.pdf", "3.8 MB", 54),
    T("Handout", "Panduan-Tipografi-Grid.pdf", "940 KB", 10),
  ]},
  { course: "UI/UX Design Fundamental", modulNo: 5, modulJudul: "Prototyping di Figma", bahan: [
    T("PDF Modul", "Modul-05_Prototyping-Figma.pdf", "4.2 MB", 58),
    T("Template", "Template-Design-System.fig", "2.6 MB", 12),
  ]},
  { course: "UI/UX Design Fundamental", modulNo: 6, modulJudul: "Usability Testing", bahan: [
    T("PDF Modul", "Modul-06_Usability-Testing.pdf", "2.9 MB", 44),
    T("Template", "Template-Skenario-Tes.docx", "200 KB", 8),
  ]},
  { course: "UI/UX Design Fundamental", modulNo: 7, modulJudul: "Aksesibilitas & Responsif", bahan: [
    T("PDF Modul", "Modul-07_Aksesibilitas.pdf", "2.7 MB", 42),
    T("Handout", "Checklist-WCAG-Dasar.pdf", "680 KB", 6),
  ]},
  { course: "UI/UX Design Fundamental", modulNo: 8, modulJudul: "Proyek Desain Produk", bahan: [
    T("PDF Modul", "Modul-08_Proyek-Desain.pdf", "2.5 MB", 38),
    T("Template", "Template-Case-Study-Portofolio.docx", "280 KB", 16),
  ]},

  // ===== Graphic Design =====
  { course: "Graphic Design & Branding", modulNo: 1, modulJudul: "Dasar Desain Grafis", bahan: [
    T("PDF Modul", "Modul-01_Dasar-DesainGrafis.pdf", "2.8 MB", 46),
    T("Slide Deck", "Slide-01_Prinsip-Desain.pptx", "7.6 MB", 32),
  ]},
  { course: "Graphic Design & Branding", modulNo: 2, modulJudul: "Adobe Photoshop & Illustrator", bahan: [
    T("PDF Modul", "Modul-02_Photoshop-Illustrator.pdf", "4.4 MB", 60),
    T("Worksheet", "Latihan-02_Vector-Masking.zip", "1.6 MB", 10),
  ]},
  { course: "Graphic Design & Branding", modulNo: 3, modulJudul: "Identitas Visual & Logo", bahan: [
    T("PDF Modul", "Modul-03_Logo-Identitas.pdf", "3.6 MB", 52),
    T("Template", "Template-Logo-Grid.ai", "1.9 MB", 4),
  ]},
  { course: "Graphic Design & Branding", modulNo: 4, modulJudul: "Brand Guideline", bahan: [
    T("PDF Modul", "Modul-04_Brand-Guideline.pdf", "3.2 MB", 48),
    T("Template", "Template-Brand-Guideline.docx", "340 KB", 18),
  ]},
  { course: "Graphic Design & Branding", modulNo: 5, modulJudul: "Desain Media Sosial", bahan: [
    T("PDF Modul", "Modul-05_Desain-Sosmed.pdf", "3.0 MB", 44),
    T("Template", "Template-Feed-Story.zip", "2.2 MB", 8),
  ]},
  { course: "Graphic Design & Branding", modulNo: 6, modulJudul: "Proyek Branding Lengkap", bahan: [
    T("PDF Modul", "Modul-06_Proyek-Branding.pdf", "2.7 MB", 40),
    T("Template", "Template-Mockup-Presentasi.zip", "2.8 MB", 12),
  ]},

  // ===== Otomotif =====
  { course: "Teknik Otomotif & Listrik Dasar", modulNo: 1, modulJudul: "Keselamatan Kerja (K3)", bahan: [
    T("PDF Modul", "Modul-01_K3-Keselamatan.pdf", "2.4 MB", 40),
    T("Handout", "Checklist-APD-Prosedur.pdf", "620 KB", 6),
  ]},
  { course: "Teknik Otomotif & Listrik Dasar", modulNo: 2, modulJudul: "Dasar Mesin Otomotif", bahan: [
    T("PDF Modul", "Modul-02_Dasar-Mesin.pdf", "3.6 MB", 52),
    T("Slide Deck", "Slide-02_Komponen-Mesin.pptx", "8.2 MB", 34),
  ]},
  { course: "Teknik Otomotif & Listrik Dasar", modulNo: 3, modulJudul: "Kelistrikan Dasar", bahan: [
    T("PDF Modul", "Modul-03_Kelistrikan-Dasar.pdf", "3.1 MB", 46),
    T("Worksheet", "Latihan-03_Hukum-Ohm.pdf", "540 KB", 10),
  ]},
  { course: "Teknik Otomotif & Listrik Dasar", modulNo: 4, modulJudul: "Sistem Kelistrikan Kendaraan", bahan: [
    T("PDF Modul", "Modul-04_Kelistrikan-Kendaraan.pdf", "3.8 MB", 54),
    T("Handout", "Diagram-Wiring-Dasar.pdf", "1.2 MB", 8),
  ]},
  { course: "Teknik Otomotif & Listrik Dasar", modulNo: 5, modulJudul: "Diagnosa Kerusakan", bahan: [
    T("PDF Modul", "Modul-05_Diagnosa-Kerusakan.pdf", "3.3 MB", 48),
    T("Worksheet", "Latihan-05_Troubleshooting.pdf", "680 KB", 12),
  ]},
  { course: "Teknik Otomotif & Listrik Dasar", modulNo: 6, modulJudul: "Praktik Servis", bahan: [
    T("PDF Modul", "Modul-06_Praktik-Servis.pdf", "2.9 MB", 42),
    T("Template", "Template-Checklist-Servis.docx", "180 KB", 8),
  ]},

  // ===== Bahasa Inggris =====
  { course: "Bahasa Inggris Bisnis & Percakapan", modulNo: 1, modulJudul: "Business English Foundation", bahan: [
    T("PDF Modul", "Modul-01_Business-English.pdf", "2.6 MB", 44),
    T("Slide Deck", "Slide-01_Grammar-Vocab.pptx", "6.6 MB", 28),
  ]},
  { course: "Bahasa Inggris Bisnis & Percakapan", modulNo: 2, modulJudul: "Email & Korespondensi Bisnis", bahan: [
    T("PDF Modul", "Modul-02_Email-Bisnis.pdf", "2.9 MB", 46),
    T("Template", "Template-Email-Formal.docx", "190 KB", 10),
  ]},
  { course: "Bahasa Inggris Bisnis & Percakapan", modulNo: 3, modulJudul: "Meeting & Presentasi", bahan: [
    T("PDF Modul", "Modul-03_Meeting-Presentasi.pdf", "3.2 MB", 48),
    T("Handout", "Frasa-Presentasi-Bisnis.pdf", "740 KB", 8),
  ]},
  { course: "Bahasa Inggris Bisnis & Percakapan", modulNo: 4, modulJudul: "Negosiasi & Telepon", bahan: [
    T("PDF Modul", "Modul-04_Negosiasi-Telepon.pdf", "3.0 MB", 44),
    T("Worksheet", "Latihan-04_Role-Play.pdf", "560 KB", 10),
  ]},
  { course: "Bahasa Inggris Bisnis & Percakapan", modulNo: 5, modulJudul: "Percakapan Sehari-hari", bahan: [
    T("PDF Modul", "Modul-05_Percakapan-Harian.pdf", "2.8 MB", 42),
    T("Handout", "Kumpulan-Idiom-Umum.pdf", "820 KB", 12),
  ]},
  { course: "Bahasa Inggris Bisnis & Percakapan", modulNo: 6, modulJudul: "Interview Kerja Bahasa Inggris", bahan: [
    T("PDF Modul", "Modul-06_Interview-English.pdf", "2.7 MB", 40),
    T("Template", "Template-Jawaban-STAR.docx", "200 KB", 8),
  ]},
  { course: "Bahasa Inggris Bisnis & Percakapan", modulNo: 7, modulJudul: "Writing Profesional", bahan: [
    T("PDF Modul", "Modul-07_Writing-Profesional.pdf", "2.5 MB", 38),
    T("Template", "Template-Laporan-Memo.docx", "180 KB", 10),
  ]},
  { course: "Bahasa Inggris Bisnis & Percakapan", modulNo: 8, modulJudul: "Proyek Presentasi Akhir", bahan: [
    T("PDF Modul", "Modul-08_Proyek-Presentasi.pdf", "2.2 MB", 34),
    T("Template", "Template-Slide-Presentasi.pptx", "1.4 MB", 12),
  ]},
];

export function materialsFor(course: string, modulNo: number): BahanAjar[] {
  return MODUL_MATERIALS.find((m) => m.course === course && m.modulNo === modulNo)?.bahan ?? [];
}

export function materialsForCourse(course: string): ModulMaterial[] {
  return MODUL_MATERIALS.filter((m) => m.course === course);
}

export const TIPE_TONE: Record<BahanAjar["tipe"], string> = {
  "PDF Modul": "bg-rose-50 text-rose-700",
  "Slide Deck": "bg-amber-50 text-amber-700",
  Worksheet: "bg-emerald-50 text-emerald-700",
  Handout: "bg-sky-50 text-sky-700",
  Dataset: "bg-violet-50 text-violet-700",
  Template: "bg-[#0A4A7E]/10 text-[#0A4A7E]",
};