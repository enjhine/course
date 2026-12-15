export interface Course {
  name: string;
  desc: string;
  target: string;
  duration: string;
  facilities: string;
  price: string;
}

export interface Category {
  key: string;
  title: string;
  accent: string;
  chip: string;
  courses: Course[];
}

export const CATEGORIES: Category[] = [
  {
    key: "teknologi",
    title: "Teknologi & AI",
    accent: "from-[#0A4A7E] to-[#0d5c9c]",
    chip: "bg-[#0A4A7E]/10 text-[#0A4A7E]",
    courses: [
      {
        name: "AI Productivity Mastery: Kuasai ChatGPT & Copilot untuk Kerja 10x Lebih Cepat",
        desc: "Peserta belajar menyusun prompt efektif, mengotomatisasi laporan, dan mempercepat pekerjaan kantor harian dengan bantuan AI.",
        target: "Karyawan kantor, admin, freelancer",
        duration: "6 minggu (24 jam)",
        facilities: "Sertifikat, 50 template prompt, studi kasus nyata, akses grup diskusi",
        price: "Rp750.000 – Rp1.500.000",
      },
      {
        name: "Full-Stack Web Developer Bootcamp: HTML, CSS, JavaScript & React dari Nol",
        desc: "Peserta membangun aplikasi web modern yang responsif dan siap dipublikasikan ke internet.",
        target: "Mahasiswa, career switcher, pemula IT",
        duration: "12 minggu (60 jam)",
        facilities: "Sertifikat, portofolio 3 proyek web, mentorship, akses materi seumur hidup",
        price: "Rp2.500.000 – Rp5.000.000",
      },
      {
        name: "Data Analyst Profesional: Excel, SQL & Power BI untuk Keputusan Bisnis",
        desc: "Peserta mengolah data mentah menjadi dashboard analitik yang mendukung keputusan manajemen.",
        target: "Staf admin, analis, manajer operasional",
        duration: "10 minggu (40 jam)",
        facilities: "Sertifikat, dataset latihan, template dashboard, portofolio Power BI",
        price: "Rp1.800.000 – Rp3.500.000",
      },
      {
        name: "Cyber Security Fundamental: Lindungi Data Pribadi & Bisnis dari Serangan Digital",
        desc: "Peserta mempelajari cara mengidentifikasi phishing, mengamankan akun, dan menerapkan protokol keamanan dasar.",
        target: "Karyawan, pemilik usaha, pengguna internet aktif",
        duration: "5 minggu (20 jam)",
        facilities: "Sertifikat, checklist keamanan, simulasi phishing, panduan audit akun",
        price: "Rp900.000 – Rp1.800.000",
      },
      {
        name: "Cloud Computing & DevOps Dasar: Deploy Aplikasi ke Cloudflare, AWS & Vercel",
        desc: "Peserta belajar men-deploy aplikasi, mengelola domain, dan mengatur pipeline rilis otomatis.",
        target: "Developer, IT support, mahasiswa teknik",
        duration: "8 minggu (32 jam)",
        facilities: "Sertifikat, akun cloud praktik, template CI/CD, portofolio deploy",
        price: "Rp1.500.000 – Rp3.000.000",
      },
      {
        name: "Mobile App Developer: Bangun Aplikasi Android & iOS Tanpa Ribet",
        desc: "Peserta membuat aplikasi mobile fungsional dengan pendekatan cross-platform dan siap rilis ke store.",
        target: "Pemula, freelancer, pemilik ide aplikasi",
        duration: "10 minggu (40 jam)",
        facilities: "Sertifikat, 2 aplikasi siap rilis, aset desain, bimbingan rilis store",
        price: "Rp2.000.000 – Rp4.000.000",
      },
    ],
  },
  {
    key: "marketing",
    title: "Digital Marketing",
    accent: "from-[#F97316] to-[#fb923c]",
    chip: "bg-orange-100 text-orange-700",
    courses: [
      {
        name: "TikTok & Reels Growth Hacking: Dari 0 ke 10.000 Follower Organik",
        desc: "Peserta menguasai riset hook, tren audio, dan jadwal posting untuk pertumbuhan akun yang konsisten.",
        target: "UMKM, content creator, seller online",
        duration: "4 minggu (16 jam)",
        facilities: "Sertifikat, 100 ide hook, kalender konten 30 hari, template skrip",
        price: "Rp500.000 – Rp1.200.000",
      },
      {
        name: "Meta Ads & Google Ads: Iklan Berbayar yang Menghasilkan Penjualan Nyata",
        desc: "Peserta belajar menyusun kampanye iklan, menargetkan audiens, dan membaca metrik konversi.",
        target: "Pemilik bisnis, marketer, agensi",
        duration: "6 minggu (24 jam)",
        facilities: "Sertifikat, template kampanye, audit iklan gratis, studi kasus ROI",
        price: "Rp1.200.000 – Rp2.500.000",
      },
      {
        name: "Copywriting Penjualan: Menulis Kalimat yang Membuat Orang Membeli",
        desc: "Peserta menguasai formula headline, storytelling, dan call-to-action yang mendorong konversi.",
        target: "Penjual online, marketer, penulis konten",
        duration: "4 minggu (16 jam)",
        facilities: "Sertifikat, swipe file 100 headline, template sales page, review copy",
        price: "Rp600.000 – Rp1.500.000",
      },
      {
        name: "SEO & Content Marketing: Naik ke Halaman 1 Google Secara Organik",
        desc: "Peserta belajar riset kata kunci, optimasi on-page, dan strategi konten berkelanjutan.",
        target: "Blogger, pemilik website, marketer",
        duration: "6 minggu (24 jam)",
        facilities: "Sertifikat, template riset kata kunci, checklist on-page, audit SEO",
        price: "Rp900.000 – Rp2.000.000",
      },
      {
        name: "Affiliate Marketing & TikTok Shop: Cuan dari Konten Tanpa Stok Barang",
        desc: "Peserta membangun alur konten afiliasi dan mengoptimalkan komisi dari platform marketplace.",
        target: "Kreator konten, mahasiswa, ibu rumah tangga",
        duration: "4 minggu (16 jam)",
        facilities: "Sertifikat, panduan alur afiliasi, template konten jualan, grup support",
        price: "Rp500.000 – Rp1.200.000",
      },
      {
        name: "Email Marketing & Funnel Otomatis: Ubah Pengunjung Menjadi Pelanggan Setia",
        desc: "Peserta merancang alur email otomatis yang menumbuhkan kepercayaan dan penjualan berulang.",
        target: "Pebisnis online, marketer, coach",
        duration: "5 minggu (20 jam)",
        facilities: "Sertifikat, template funnel, 30 skrip email, integrasi tools",
        price: "Rp1.000.000 – Rp2.200.000",
      },
    ],
  },
  {
    key: "desain",
    title: "Desain & Kreatif",
    accent: "from-violet-600 to-violet-500",
    chip: "bg-violet-100 text-violet-700",
    courses: [
      {
        name: "Canva untuk Bisnis: Desain Konten Profesional dalam 15 Menit",
        desc: "Peserta membuat feed Instagram, poster, dan brosur menarik tanpa latar belakang desain.",
        target: "UMKM, admin sosial media, guru",
        duration: "3 minggu (12 jam)",
        facilities: "Sertifikat, 200 template Canva, aset ikon, panduan brand kit",
        price: "Rp350.000 – Rp800.000",
      },
      {
        name: "UI/UX Design Fundamental: Rancang Aplikasi yang Nyaman Dipakai",
        desc: "Peserta belajar wireframe, prototyping, dan prinsip usability untuk produk digital.",
        target: "Desainer pemula, developer, product owner",
        duration: "8 minggu (32 jam)",
        facilities: "Sertifikat, portofolio 3 studi kasus, file Figma, review desain",
        price: "Rp1.500.000 – Rp3.000.000",
      },
      {
        name: "Video Editing CapCut & Premiere: Konten Sinematik Siap Viral",
        desc: "Peserta menguasai cutting, transisi, color grading, dan sound design untuk konten pendek.",
        target: "Content creator, editor pemula, UMKM",
        duration: "5 minggu (20 jam)",
        facilities: "Sertifikat, aset transisi, template proyek, portofolio video",
        price: "Rp700.000 – Rp1.500.000",
      },
      {
        name: "Ilustrasi Digital & Karakter: Dari Sketsa ke Karya Siap Jual",
        desc: "Peserta mengubah sketsa tangan menjadi ilustrasi digital yang layak dipasarkan.",
        target: "Seniman pemula, desainer, guru seni",
        duration: "6 minggu (24 jam)",
        facilities: "Sertifikat, brush pack, portofolio ilustrasi, panduan jual karya",
        price: "Rp800.000 – Rp1.800.000",
      },
      {
        name: "Fotografi Produk dengan Smartphone: Foto Jualan Terlihat Mahal",
        desc: "Peserta mengatur pencahayaan, komposisi, dan editing agar produk tampil premium.",
        target: "Penjual online, UMKM, reseller",
        duration: "3 minggu (12 jam)",
        facilities: "Sertifikat, preset editing, panduan lighting, portofolio foto produk",
        price: "Rp400.000 – Rp900.000",
      },
      {
        name: "Brand Identity Design: Bangun Logo & Identitas Visual yang Diingat",
        desc: "Peserta merancang logo, palet warna, dan panduan brand yang konsisten.",
        target: "Desainer, pemilik brand, agensi kreatif",
        duration: "6 minggu (24 jam)",
        facilities: "Sertifikat, template brand guideline, portofolio logo, review brand",
        price: "Rp1.200.000 – Rp2.500.000",
      },
    ],
  },
  {
    key: "vokasi",
    title: "Vokasi & Siap Usaha",
    accent: "from-emerald-600 to-emerald-500",
    chip: "bg-emerald-100 text-emerald-700",
    courses: [
      {
        name: "Sistem Pembukuan & Arus Kas UMKM Anti-Boncos",
        desc: "Peserta menyusun pencatatan keuangan sederhana yang rapi, akurat, dan mudah diaudit.",
        target: "Pemilik UMKM, bendahara, staf keuangan",
        duration: "5 minggu (20 jam)",
        facilities: "Sertifikat, template Excel pembukuan, SOP arus kas, konsultasi 1x",
        price: "Rp600.000 – Rp1.400.000",
      },
      {
        name: "Membangun Bisnis Produk Digital dari Nol",
        desc: "Peserta memilih niche, membuat produk digital, dan memasarkannya hingga menghasilkan penjualan pertama.",
        target: "Kreator, coach, freelancer",
        duration: "6 minggu (24 jam)",
        facilities: "Sertifikat, template produk digital, panduan pricing, strategi launch",
        price: "Rp900.000 – Rp2.000.000",
      },
      {
        name: "Manajemen Keuangan Pribadi & Dana Darurat Karyawan",
        desc: "Peserta menyusun anggaran bulanan, mengelola utang, dan membangun dana darurat yang aman.",
        target: "Karyawan, fresh graduate, keluarga muda",
        duration: "4 minggu (16 jam)",
        facilities: "Sertifikat, template anggaran, kalkulator dana darurat, e-book",
        price: "Rp350.000 – Rp800.000",
      },
      {
        name: "Kuliner Rumahan Siap Jual: Resep, HPP & Kemasan Menarik",
        desc: "Peserta menghitung harga pokok produksi dan mengemas produk kuliner agar layak dijual.",
        target: "Ibu rumah tangga, pemula usaha kuliner",
        duration: "5 minggu (20 jam)",
        facilities: "Sertifikat, 20 resep teruji, kalkulator HPP, panduan kemasan",
        price: "Rp500.000 – Rp1.200.000",
      },
      {
        name: "Bisnis Online Shop & Marketplace: Dari Nol Sampai Closing",
        desc: "Peserta mengelola toko online, mengatur stok, dan menangani pelanggan secara profesional.",
        target: "Pemula, reseller, dropshipper",
        duration: "6 minggu (24 jam)",
        facilities: "Sertifikat, template toko, panduan iklan marketplace, grup seller",
        price: "Rp700.000 – Rp1.500.000",
      },
      {
        name: "Public Speaking & Presentasi Bisnis yang Meyakinkan",
        desc: "Peserta berlatih menyampaikan ide bisnis dengan struktur jelas dan percaya diri.",
        target: "Profesional, pengusaha, mahasiswa",
        duration: "4 minggu (16 jam)",
        facilities: "Sertifikat, rekaman latihan, template deck presentasi, feedback mentor",
        price: "Rp600.000 – Rp1.300.000",
      },
    ],
  },
  {
    key: "bahasa",
    title: "Bahasa Asing",
    accent: "from-amber-500 to-amber-400",
    chip: "bg-amber-100 text-amber-800",
    courses: [
      {
        name: "English for Business: Komunikasi Kerja Profesional Tingkat Menengah",
        desc: "Peserta berlatih menulis email, memimpin rapat, dan bernegosiasi dalam bahasa Inggris.",
        target: "Karyawan, manajer, profesional",
        duration: "8 minggu (32 jam)",
        facilities: "Sertifikat, modul percakapan, latihan email bisnis, sesi speaking",
        price: "Rp1.000.000 – Rp2.200.000",
      },
      {
        name: "TOEFL & IELTS Preparation Intensif: Target Skor Tinggi Terarah",
        desc: "Peserta menguasai strategi menjawab soal dan latihan simulasi tes secara terukur.",
        target: "Pelajar, mahasiswa, pencari beasiswa",
        duration: "10 minggu (40 jam)",
        facilities: "Sertifikat, bank soal, simulasi tes, strategi skor tinggi",
        price: "Rp1.200.000 – Rp2.800.000",
      },
      {
        name: "Bahasa Mandarin Praktis untuk Bisnis & Perdagangan",
        desc: "Peserta mempelajari percakapan dasar, angka, dan istilah dagang untuk komunikasi dengan mitra.",
        target: "Pebisnis, karyawan, pelajar",
        duration: "8 minggu (32 jam)",
        facilities: "Sertifikat, audio native speaker, modul percakapan dagang, latihan HSK",
        price: "Rp800.000 – Rp1.800.000",
      },
      {
        name: "Bahasa Jepang Dasar: Siap Kerja & Studi ke Jepang",
        desc: "Peserta menguasai hiragana, katakana, dan percakapan harian untuk kebutuhan kerja atau studi.",
        target: "Calon pekerja migran, pelajar",
        duration: "10 minggu (40 jam)",
        facilities: "Sertifikat, modul hiragana-katakana, audio latihan, simulasi JLPT N5",
        price: "Rp900.000 – Rp2.000.000",
      },
      {
        name: "Bahasa Korea untuk Pemula: Dari Hangul Sampai Percakapan Sehari-hari",
        desc: "Peserta membaca Hangul dan melakukan percakapan dasar dengan pelafalan yang benar.",
        target: "Pelajar, penggemar K-culture, karyawan",
        duration: "8 minggu (32 jam)",
        facilities: "Sertifikat, modul Hangul, audio latihan, kuis interaktif",
        price: "Rp700.000 – Rp1.600.000",
      },
      {
        name: "Bahasa Arab Praktis: Percakapan Harian & Istilah Profesional",
        desc: "Peserta berlatih kosakata dan frasa percakapan untuk kebutuhan komunikasi sehari-hari.",
        target: "Pelajar, karyawan, profesional",
        duration: "8 minggu (32 jam)",
        facilities: "Sertifikat, modul percakapan, audio latihan, kosakata tematik",
        price: "Rp700.000 – Rp1.500.000",
      },
    ],
  },
];

export const DESIGN_PROMPT =
  "Flat vector illustration brochure cover design for a modern Indonesian online course catalog, clean white background with a structured grid layout, bold geometric navy blue (#0A4A7E) and vibrant orange (#F97316) color palette, featuring stylized flat characters of diverse Indonesian learners using laptops, tablets, and smartphones, surrounded by minimalist icons representing technology, AI, digital marketing, design tools, business growth charts, and language learning, arranged in a tidy modular grid with generous white space, subtle halftone dot patterns and angular geometric shapes in the top-right corner, crisp vector lines, no gradients, no photorealism, professional corporate education branding, high-resolution, poster-ready composition, 3:4 aspect ratio.";