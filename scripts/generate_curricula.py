#!/usr/bin/env python3
"""Generate the Enjhine course curriculum catalog and ten-module outlines."""

import argparse
import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "src" / "lib" / "generated-curricula.json"
PROGRAMS_OUTPUT = ROOT / "src" / "lib" / "generated-programs.json"

COURSES = [
    (
        "AI Produktivitas Kerja",
        "Teknologi & AI",
        "Karyawan, pemilik usaha, dan pekerja lepas",
        [
            "Pemetaan pekerjaan dan peluang otomasi",
            "Dasar model AI generatif dan batasannya",
            "Menyusun prompt yang jelas dan terukur",
            "Riset dan verifikasi informasi dengan AI",
            "Menulis email, laporan, dan ringkasan",
            "Mengolah spreadsheet dan data kerja",
            "Membuat materi presentasi dan visual",
            "Merancang alur otomasi tugas berulang",
            "Privasi, hak cipta, bias, dan keamanan AI",
            "Proyek akhir: alur kerja produktivitas berbantuan AI",
        ],
    ),
    (
        "Business Intelligence dan Dashboard",
        "Data & Analitik",
        "Analis, staf operasional, dan pemilik usaha",
        [
            "Tujuan analitik dan pertanyaan bisnis",
            "Metrik, KPI, dan definisi indikator",
            "Mengumpulkan dan memeriksa kualitas data",
            "Membersihkan dan menyusun model data",
            "Analisis tren, perbandingan, dan segmentasi",
            "Merancang visualisasi yang mudah dibaca",
            "Membangun dashboard interaktif",
            "Menguji akurasi dan kegunaan dashboard",
            "Menyampaikan insight dan rekomendasi",
            "Proyek akhir: dashboard keputusan bisnis",
        ],
    ),
    (
        "Python untuk Otomasi Pekerjaan Kantor",
        "Teknologi & Pemrograman",
        "Staf administrasi, analis pemula, dan mahasiswa",
        [
            "Persiapan lingkungan dan dasar Python",
            "Variabel, tipe data, kondisi, dan perulangan",
            "Fungsi, modul, dan penanganan kesalahan",
            "Membaca dan menulis CSV serta Excel",
            "Membersihkan dan menggabungkan data tabular",
            "Mengelola berkas dan folder secara otomatis",
            "Mengambil data dari API secara aman",
            "Membuat laporan otomatis dan terjadwal",
            "Pengujian, pencatatan log, dan keamanan",
            "Proyek akhir: otomasi alur kerja administrasi",
        ],
    ),
    (
        "Frontend React dan TypeScript",
        "Teknologi & Pemrograman",
        "Developer pemula, mahasiswa, dan career switcher",
        [
            "Struktur web, HTML semantik, dan aksesibilitas",
            "CSS responsif, layout, dan sistem desain",
            "JavaScript modern dan manipulasi data",
            "TypeScript, tipe, dan kontrak komponen",
            "React component, props, dan state",
            "Formulir, validasi, dan interaksi pengguna",
            "Navigasi, pengambilan data, dan status UI",
            "Pengujian komponen dan debugging",
            "Optimasi performa dan kesiapan rilis",
            "Proyek akhir: aplikasi web responsif",
        ],
    ),
    (
        "Pengembangan Aplikasi Mobile Flutter",
        "Teknologi & Pemrograman",
        "Developer pemula dan mahasiswa teknologi",
        [
            "Ekosistem Flutter dan persiapan alat",
            "Dart, tipe data, fungsi, dan koleksi",
            "Widget, layout, dan navigasi aplikasi",
            "State aplikasi dan pemisahan tanggung jawab",
            "Formulir, validasi, dan pengalaman pengguna",
            "Konsumsi REST API dan pemrosesan JSON",
            "Penyimpanan lokal dan mode offline",
            "Pengujian, aksesibilitas, dan debugging",
            "Build, konfigurasi, dan persiapan rilis",
            "Proyek akhir: aplikasi mobile dengan API",
        ],
    ),
    (
        "Riset Pengguna dan UX Design",
        "Desain & Kreatif",
        "Desainer pemula, product manager, dan developer",
        [
            "Prinsip UX dan perumusan masalah",
            "Perencanaan riset dan etika wawancara",
            "Wawancara, survei, dan observasi pengguna",
            "Sintesis temuan dan pemetaan kebutuhan",
            "Persona, perjalanan pengguna, dan pain point",
            "Arsitektur informasi dan user flow",
            "Wireframe dan prototipe interaktif",
            "Uji kegunaan dan analisis hasil",
            "Aksesibilitas dan iterasi desain",
            "Proyek akhir: studi kasus perbaikan pengalaman",
        ],
    ),
    (
        "Desain Grafis dan Identitas Merek",
        "Desain & Kreatif",
        "Desainer, pelaku UMKM, dan pengelola merek",
        [
            "Brief desain dan tujuan komunikasi",
            "Komposisi, hierarki, dan ruang negatif",
            "Warna, tipografi, dan keterbacaan",
            "Riset merek dan eksplorasi konsep",
            "Sketsa, bentuk, dan pengembangan logo",
            "Sistem visual dan konsistensi aset",
            "Desain materi promosi digital",
            "Mockup, ekspor, dan pengelolaan berkas",
            "Umpan balik, revisi, dan serah terima",
            "Proyek akhir: paket identitas visual merek",
        ],
    ),
    (
        "Produksi Video Pendek untuk Media Sosial",
        "Desain & Kreatif",
        "Content creator, UMKM, dan editor pemula",
        [
            "Tujuan video, audiens, dan format platform",
            "Riset ide, hook, dan struktur cerita",
            "Penulisan naskah dan storyboard sederhana",
            "Pengambilan gambar dan komposisi",
            "Pencahayaan dan perekaman audio",
            "Pemotongan klip dan ritme cerita",
            "Teks, subtitle, transisi, dan grafis",
            "Koreksi warna dan desain suara",
            "Ekspor, publikasi, dan evaluasi performa",
            "Proyek akhir: seri video pendek bertema",
        ],
    ),
    (
        "Strategi Konten dan Social Media",
        "Pemasaran Digital",
        "Admin media sosial, kreator, dan pemilik UMKM",
        [
            "Tujuan komunikasi dan analisis audiens",
            "Positioning, persona, dan kebutuhan audiens",
            "Pilar konten dan pesan utama",
            "Riset ide dan kalender editorial",
            "Copywriting untuk format media sosial",
            "Produksi konten dan panduan visual",
            "Distribusi, komunitas, dan moderasi",
            "Kolaborasi, kampanye, dan konsistensi",
            "Analitik jangkauan dan evaluasi konten",
            "Proyek akhir: kalender kampanye 30 hari",
        ],
    ),
    (
        "SEO Teknis dan Strategi Konten",
        "Pemasaran Digital",
        "Pemilik situs, penulis konten, dan praktisi pemasaran",
        [
            "Cara kerja mesin pencari dan tujuan SEO",
            "Riset kata kunci dan search intent",
            "Pemetaan topik dan struktur konten",
            "Optimasi judul, heading, dan metadata",
            "Internal link dan struktur navigasi",
            "Dasar crawling, indexing, dan sitemap",
            "Kecepatan, mobile, dan pengalaman halaman",
            "Schema, canonical, dan pemeriksaan teknis",
            "Search Console dan evaluasi performa",
            "Proyek akhir: audit dan roadmap SEO",
        ],
    ),
    (
        "Iklan Digital Meta Ads dan Google Ads",
        "Pemasaran Digital",
        "Pemilik usaha, marketer, dan pengelola kampanye",
        [
            "Tujuan kampanye dan perjalanan pelanggan",
            "Riset audiens dan proposisi nilai",
            "Struktur akun, kampanye, dan anggaran",
            "Materi iklan, pesan, dan creative brief",
            "Penargetan, penempatan, dan jadwal",
            "Pelacakan konversi dan kualitas data",
            "Pengujian variasi iklan yang terukur",
            "Pengelolaan biaya dan optimasi performa",
            "Kebijakan platform dan pelaporan transparan",
            "Proyek akhir: rencana kampanye dan evaluasi",
        ],
    ),
    (
        "Operasional Toko Online dan Marketplace",
        "Bisnis Digital",
        "Penjual online, reseller, dan pelaku UMKM",
        [
            "Model bisnis dan pemilihan kanal penjualan",
            "Riset produk, kompetitor, dan kebutuhan pasar",
            "Pengaturan katalog dan informasi produk",
            "Foto produk dan penulisan deskripsi",
            "Harga, stok, dan perencanaan persediaan",
            "Pesanan, pembayaran, dan proses pengiriman",
            "Layanan pelanggan dan penanganan keluhan",
            "Promosi marketplace dan kalender penjualan",
            "Analisis transaksi dan evaluasi toko",
            "Proyek akhir: rencana operasional toko online",
        ],
    ),
    (
        "Layanan Pelanggan dan CRM",
        "Bisnis & Profesional",
        "Customer service, admin, dan pemilik usaha",
        [
            "Peran layanan pelanggan dan standar layanan",
            "Mendengar aktif dan menggali kebutuhan",
            "Komunikasi tertulis yang jelas dan empatik",
            "Penggunaan CRM dan pencatatan interaksi",
            "Prioritas tiket dan alur eskalasi",
            "Menangani keluhan dan situasi sulit",
            "Privasi pelanggan dan perlindungan data",
            "Pengukuran kepuasan dan waktu respons",
            "Perbaikan proses berdasarkan umpan balik",
            "Proyek akhir: SOP layanan dan simulasi kasus",
        ],
    ),
    (
        "Sales Consultative dan Negosiasi",
        "Bisnis & Profesional",
        "Sales, freelancer, dan pemilik usaha",
        [
            "Etika penjualan dan kebutuhan calon pelanggan",
            "Riset akun dan persiapan percakapan",
            "Pertanyaan konsultatif dan mendengar aktif",
            "Pemetaan masalah dan kecocokan solusi",
            "Presentasi manfaat dan bukti pendukung",
            "Menjawab keberatan dengan transparan",
            "Dasar negosiasi dan batas kesepakatan",
            "Proposal, tindak lanjut, dan pencatatan CRM",
            "Evaluasi pipeline dan metrik penjualan",
            "Proyek akhir: simulasi penjualan berbasis kasus",
        ],
    ),
    (
        "Pembukuan dan Keuangan UMKM",
        "Bisnis & Keuangan",
        "Pemilik UMKM, bendahara, dan staf administrasi",
        [
            "Pemisahan uang pribadi dan usaha",
            "Dokumen transaksi dan pencatatan harian",
            "Klasifikasi pemasukan, biaya, dan aset",
            "Buku kas dan rekonsiliasi sederhana",
            "Perhitungan HPP dan margin",
            "Laporan laba rugi sederhana",
            "Arus kas dan perencanaan kebutuhan",
            "Anggaran dan pengendalian biaya",
            "Arsip transaksi dan pemeriksaan berkala",
            "Proyek akhir: laporan keuangan usaha simulasi",
        ],
    ),
    (
        "Perencanaan dan Validasi Bisnis",
        "Bisnis & Kewirausahaan",
        "Calon wirausaha, pemilik usaha, dan mahasiswa",
        [
            "Masalah pelanggan dan peluang usaha",
            "Riset pasar dan wawancara calon pelanggan",
            "Segmentasi, persona, dan proposisi nilai",
            "Model bisnis dan sumber pendapatan",
            "Rancangan produk minimum yang layak",
            "Uji hipotesis dan eksperimen pasar",
            "Harga, biaya, dan kelayakan dasar",
            "Strategi pemasaran awal dan kanal penjualan",
            "Risiko, legalitas dasar, dan rencana operasi",
            "Proyek akhir: rencana bisnis berbasis validasi",
        ],
    ),
    (
        "Rekrutmen dan Administrasi SDM",
        "Bisnis & Profesional",
        "Staf HR pemula, pemilik UMKM, dan administrator",
        [
            "Siklus rekrutmen dan kebutuhan tenaga kerja",
            "Analisis jabatan dan kriteria kompetensi",
            "Iklan lowongan dan kanal pencarian kandidat",
            "Penyaringan CV secara adil dan terstruktur",
            "Wawancara berbasis kompetensi",
            "Pemeriksaan referensi dan keputusan seleksi",
            "Orientasi pegawai dan dokumentasi awal",
            "Data kepegawaian dan kerahasiaan informasi",
            "Kepatuhan dasar dan komunikasi kandidat",
            "Proyek akhir: alur rekrutmen dan paket dokumen",
        ],
    ),
    (
        "Manajemen Proyek Agile",
        "Bisnis & Profesional",
        "Koordinator proyek, tim produk, dan pemimpin pemula",
        [
            "Tujuan proyek, ruang lingkup, dan pemangku kepentingan",
            "Pemecahan pekerjaan dan definisi selesai",
            "Prioritas nilai dan pengelolaan backlog",
            "Peran tim dan ritme kerja Agile",
            "Estimasi, kapasitas, dan perencanaan iterasi",
            "Koordinasi harian dan pengelolaan hambatan",
            "Pemantauan kemajuan dan risiko proyek",
            "Review hasil dan umpan balik pemangku kepentingan",
            "Retrospektif dan perbaikan berkelanjutan",
            "Proyek akhir: rencana sprint dan demonstrasi hasil",
        ],
    ),
    (
        "Bahasa Inggris untuk Dunia Kerja",
        "Bahasa Asing",
        "Karyawan, mahasiswa, dan pencari kerja",
        [
            "Pemetaan kemampuan dan komunikasi profesional",
            "Kosakata kerja dan tata bahasa fungsional",
            "Email profesional dan korespondensi",
            "Percakapan telepon dan komunikasi daring",
            "Partisipasi dan fasilitasi rapat",
            "Presentasi singkat dan tanya jawab",
            "Negosiasi dan penyampaian pendapat",
            "CV, surat lamaran, dan wawancara kerja",
            "Laporan, revisi, dan pemeriksaan tulisan",
            "Proyek akhir: simulasi komunikasi kerja",
        ],
    ),
    (
        "Persiapan TOEFL dan IELTS",
        "Bahasa Asing",
        "Pelajar, mahasiswa, dan calon peserta tes bahasa",
        [
            "Format tes dan pemetaan kemampuan awal",
            "Strategi menyimak dan pencatatan informasi",
            "Kosakata akademik dan konteks penggunaan",
            "Pemahaman bacaan dan pencarian gagasan utama",
            "Tata bahasa untuk pemahaman dan tulisan",
            "Penulisan esai dengan struktur yang jelas",
            "Kelancaran berbicara dan pengembangan jawaban",
            "Manajemen waktu dan strategi tiap bagian tes",
            "Latihan simulasi dan analisis kesalahan",
            "Proyek akhir: rencana belajar dan simulasi evaluasi",
        ],
    ),
    (
        "Bahasa Jepang Dasar untuk Pemula",
        "Bahasa Asing",
        "Pemula yang ingin belajar bahasa Jepang",
        [
            "Pelafalan, salam, dan kebiasaan belajar",
            "Hiragana: membaca dan menulis",
            "Katakana dan kosakata serapan",
            "Pola kalimat dasar dan partikel",
            "Angka, waktu, tanggal, dan jadwal",
            "Kata kerja dan rutinitas harian",
            "Kosakata tempat dan petunjuk arah",
            "Percakapan layanan dan situasi umum",
            "Kanji dasar dan strategi mengingat",
            "Proyek akhir: dialog dan profil diri sederhana",
        ],
    ),
    (
        "Bahasa Mandarin Praktis untuk Bisnis",
        "Bahasa Asing",
        "Pelaku bisnis, staf ekspor-impor, dan pemula",
        [
            "Pinyin, nada, dan pelafalan dasar",
            "Salam, perkenalan, dan sapaan profesional",
            "Angka, harga, tanggal, dan jumlah",
            "Kosakata produk dan spesifikasi",
            "Pertanyaan kebutuhan dan pemahaman pesanan",
            "Percakapan rapat dan janji bisnis",
            "Ungkapan negosiasi dan klarifikasi",
            "Pesan singkat dan korespondensi sederhana",
            "Etika komunikasi lintas budaya",
            "Proyek akhir: simulasi percakapan bisnis",
        ],
    ),
    (
        "Desain Instruksional dan Pengembangan Modul",
        "Pendidikan",
        "Pengajar, trainer, dan pengembang materi belajar",
        [
            "Analisis kebutuhan peserta dan konteks belajar",
            "Rumusan capaian dan indikator pembelajaran",
            "Peta materi, prasyarat, dan urutan belajar",
            "Strategi pembelajaran dan aktivitas peserta",
            "Penulisan materi yang jelas dan terstruktur",
            "Asesmen formatif dan sumatif",
            "Media, aksesibilitas, dan desain inklusif",
            "Rubrik, umpan balik, dan remediasi",
            "Uji coba, evaluasi, dan revisi modul",
            "Proyek akhir: paket modul ajar terukur",
        ],
    ),
    (
        "Mengajar Efektif dengan Teknologi Digital",
        "Pendidikan",
        "Guru, tutor, dan fasilitator pelatihan",
        [
            "Tujuan pembelajaran dan pemilihan teknologi",
            "Pengelolaan kelas digital dan komunikasi",
            "Materi sinkron dan asinkron",
            "Pembuatan presentasi dan konten belajar",
            "Diskusi, kolaborasi, dan keterlibatan peserta",
            "Kuis dan asesmen digital",
            "Umpan balik dan pemantauan kemajuan",
            "Aksesibilitas, privasi, dan keamanan kelas",
            "Evaluasi pengalaman dan hasil belajar",
            "Proyek akhir: rancangan satu unit kelas digital",
        ],
    ),
    (
        "Usaha Kuliner Rumahan dan HPP",
        "Vokasi & Kuliner",
        "Pemula usaha kuliner dan pelaku UMKM makanan",
        [
            "Riset pelanggan dan pemilihan produk",
            "Standardisasi resep dan ukuran porsi",
            "Kebersihan, sanitasi, dan keamanan pangan",
            "Pemilihan bahan dan pengendalian persediaan",
            "Perhitungan HPP dan penentuan harga",
            "Kemasan, label, dan informasi produk",
            "Proses produksi dan kontrol mutu",
            "Penyimpanan, masa simpan, dan pengiriman",
            "Promosi, layanan pelanggan, dan penjualan",
            "Proyek akhir: rencana produk kuliner siap jual",
        ],
    ),
    (
        "Fotografi Produk dengan Smartphone",
        "Desain & Kreatif",
        "Penjual online, UMKM, dan kreator konten",
        [
            "Tujuan foto dan karakter produk",
            "Kamera ponsel, fokus, dan eksposur",
            "Pencahayaan alami dan buatan sederhana",
            "Komposisi, sudut, dan ruang visual",
            "Latar, properti, dan konsistensi gaya",
            "Tekstur, detail, dan foto variasi produk",
            "Pengeditan warna dan koreksi dasar",
            "Penggunaan foto untuk katalog dan iklan",
            "Pengelolaan aset dan konsistensi merek",
            "Proyek akhir: set foto katalog produk",
        ],
    ),
    (
        "Keamanan Siber untuk Pengguna dan UMKM",
        "Teknologi & Keamanan",
        "Pengguna internet, karyawan, dan pemilik UMKM",
        [
            "Aset digital, ancaman, dan risiko dasar",
            "Kata sandi kuat dan autentikasi multifaktor",
            "Mengenali phishing dan rekayasa sosial",
            "Keamanan email, perangkat, dan pembaruan",
            "Privasi, izin aplikasi, dan jejak digital",
            "Pencadangan data dan pemulihan akun",
            "Jaringan Wi-Fi dan transaksi yang lebih aman",
            "Prosedur pelaporan insiden sederhana",
            "Kebijakan keamanan dan edukasi tim",
            "Proyek akhir: checklist keamanan usaha",
        ],
    ),
    (
        "Cloud Computing dan Operasional DevOps",
        "Teknologi & Infrastruktur",
        "Developer pemula, IT support, dan mahasiswa",
        [
            "Model layanan cloud dan tanggung jawab bersama",
            "Linux, terminal, dan pengelolaan proses",
            "Git, branching, dan kolaborasi kode",
            "Container dan lingkungan aplikasi",
            "Konfigurasi, secrets, dan manajemen lingkungan",
            "Pipeline integrasi dan pengiriman berkelanjutan",
            "Deploy aplikasi dan pengelolaan domain",
            "Log, metrik, pemantauan, dan alert",
            "Backup, biaya, dan respons kegagalan",
            "Proyek akhir: pipeline deploy aplikasi contoh",
        ],
    ),
    (
        "IT Support dan Dasar Jaringan Komputer",
        "Teknologi & Infrastruktur",
        "Teknisi pemula, staf IT, dan siswa vokasi",
        [
            "Perangkat komputer dan prosedur keselamatan",
            "Sistem operasi dan manajemen akun",
            "Komponen jaringan dan topologi dasar",
            "Alamat IP, DNS, gateway, dan DHCP",
            "Wi-Fi, router, dan konfigurasi dasar",
            "Diagnostik konektivitas dan troubleshooting",
            "Printer, periferal, dan dukungan pengguna",
            "Patch, antivirus, dan perlindungan perangkat",
            "Dokumentasi tiket dan eskalasi masalah",
            "Proyek akhir: simulasi layanan meja bantuan",
        ],
    ),
    (
        "Analisis Data dengan Excel dan Statistik",
        "Data & Analitik",
        "Staf administrasi, analis pemula, dan mahasiswa",
        [
            "Pertanyaan analisis dan struktur dataset",
            "Tipe data, format, dan validasi spreadsheet",
            "Rumus inti dan fungsi pencarian",
            "Pembersihan, filter, dan penggabungan data",
            "Statistik deskriptif dan interpretasinya",
            "Pivot table dan ringkasan kategori",
            "Grafik yang sesuai dengan pertanyaan",
            "Dasar korelasi dan kehati-hatian interpretasi",
            "Ringkasan temuan dan rekomendasi",
            "Proyek akhir: laporan analisis data operasional",
        ],
    ),
]


def build_curricula() -> dict:
    if len(COURSES) != 30:
        raise ValueError(f"Expected 30 courses, got {len(COURSES)}.")

    curricula = []
    for course_index, (course, category, audience, topics) in enumerate(COURSES, start=1):
        if len(topics) != 10:
            raise ValueError(f"{course} must have exactly 10 modules.")
        modules = []
        for module_number, topic in enumerate(topics, start=1):
            previous = topics[module_number - 2] if module_number > 1 else None
            modules.append(
                {
                    "no": module_number,
                    "judul": topic,
                    "durasi": "4 jam",
                    "prasyarat": previous,
                    "hasilBelajar": (
                        f"Peserta mampu menjelaskan dan menerapkan {topic.lower()} "
                        f"untuk kebutuhan {course}."
                    ),
                    "materi": [
                        f"Konsep, istilah, dan prinsip utama: {topic}.",
                        f"Alur kerja dan pemilihan alat untuk {topic.lower()}.",
                        f"Standar mutu, etika, dan kesalahan umum pada {topic.lower()}.",
                    ],
                    "praktik": (
                        f"Kerjakan latihan {topic.lower()} menggunakan studi kasus "
                        f"{course.lower()} dan dokumentasikan keputusan yang diambil."
                    ),
                    "penilaian": [
                        "Ketepatan konsep dan langkah kerja",
                        "Kualitas hasil dan alasan pemilihan metode",
                        "Kerapian dokumentasi serta kepatuhan etika",
                    ],
                    "luaran": f"Artefak latihan modul {module_number}: {topic}.",
                }
            )
        curricula.append(
            {
                "id": f"enjhine-{course_index:02d}",
                "kategori": course,
                "bidang": category,
                "course": course,
                "targetPeserta": audience,
                "totalModul": len(modules),
                "totalJam": f"{len(modules) * 4} jam",
                "modul": modules,
            }
        )
    names = [curriculum["course"] for curriculum in curricula]
    if len(set(names)) != len(names):
        raise ValueError("Course names must be unique.")
    return {"version": 1, "categories": curricula}


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--check",
        action="store_true",
        help="fail if the generated JSON is missing or out of date",
    )
    args = parser.parse_args()
    curricula = build_curricula()
    content = json.dumps(curricula, ensure_ascii=False, indent=2) + "\n"
    programs = json.dumps(
        [category["course"] for category in curricula["categories"]],
        ensure_ascii=False,
        indent=2,
    ) + "\n"

    if args.check:
        for path, expected in ((OUTPUT, content), (PROGRAMS_OUTPUT, programs)):
            if not path.exists() or path.read_text(encoding="utf-8") != expected:
                parser.error(f"{path.relative_to(ROOT)} is missing or out of date; run this script without --check")
        print(f"Validated {len(COURSES)} courses and {len(COURSES) * 10} modules.")
        return 0

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(content, encoding="utf-8")
    PROGRAMS_OUTPUT.write_text(programs, encoding="utf-8")
    print(f"Generated {len(COURSES)} courses and {len(COURSES) * 10} modules at {OUTPUT.relative_to(ROOT)}.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
