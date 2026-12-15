-- Skema Database Cloudflare D1 - Enjhine Online Courses
DROP TABLE IF EXISTS pembayaran;
DROP TABLE IF EXISTS materi;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tanggal_daftar TEXT DEFAULT CURRENT_TIMESTAMP,
  nama_lengkap TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  no_hp TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  nik TEXT NOT NULL,
  tempat_tanggal_lahir TEXT NOT NULL,
  jenis_kelamin TEXT NOT NULL,
  pekerjaan TEXT,
  alamat_lengkap TEXT NOT NULL,
  instansi TEXT,
  program_kursus TEXT NOT NULL,
  jadwal_kelas TEXT NOT NULL,
  metode_bayar TEXT NOT NULL,
  kode_promo TEXT,
  status_verifikasi TEXT DEFAULT 'PENDING',
  role TEXT DEFAULT 'member'
);

CREATE TABLE materi (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  program_kursus TEXT NOT NULL,
  judul TEXT NOT NULL,
  deskripsi TEXT,
  tipe_akses TEXT DEFAULT 'GRATIS',
  link TEXT NOT NULL
);

CREATE TABLE pembayaran (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id TEXT UNIQUE NOT NULL,
  user_id INTEGER NOT NULL,
  program_kursus TEXT NOT NULL,
  nominal TEXT NOT NULL,
  metode TEXT NOT NULL,
  akun_pengirim_atau_txid TEXT,
  status_bayar TEXT DEFAULT 'BELUM_BAYAR',
  tanggal_konfirmasi TEXT,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_status ON users(status_verifikasi);
CREATE INDEX idx_materi_tipe ON materi(tipe_akses);
CREATE INDEX idx_pembayaran_user ON pembayaran(user_id);
CREATE INDEX idx_pembayaran_status ON pembayaran(status_bayar);

-- Akun admin pertama (password: admin123)
-- Ganti password_hash dengan hasil PBKDF2 dari functions/utils/auth.js
INSERT INTO users (
  nama_lengkap, email, no_hp, password_hash, nik, tempat_tanggal_lahir,
  jenis_kelamin, pekerjaan, alamat_lengkap, instansi, program_kursus,
  jadwal_kelas, metode_bayar, kode_promo, status_verifikasi, role
) VALUES (
  'Administrator Enjhine', 'admin@enjhine.xyz', '081200000000',
  'REPLACE_WITH_PBKDF2_HASH', '3170000000000001', 'Jakarta, 1 Januari 1990',
  'Laki-laki', 'Founder', 'Jakarta, Indonesia', 'Enjhine Online Courses',
  'Digital Marketing & Social Media', 'Senin & Rabu, 19.00 - 21.00 WIB',
  'PayPal', '', 'TERVERIFIKASI', 'admin'
);

INSERT INTO materi (program_kursus, judul, deskripsi, tipe_akses, link) VALUES
('Digital Marketing & Social Media', 'Pengantar Digital Marketing', 'Dasar-dasar pemasaran digital dan funnel.', 'GRATIS', 'https://enjhine.xyz/materi/pengantar-digital-marketing'),
('Digital Marketing & Social Media', 'Strategi Iklan Berbayar', 'Meta Ads & Google Ads tingkat lanjut.', 'PREMIUM', 'https://enjhine.xyz/materi/strategi-iklan-berbayar'),
('Web Development Fullstack', 'HTML & CSS Fundamental', 'Membangun halaman web pertama Anda.', 'GRATIS', 'https://enjhine.xyz/materi/html-css-fundamental'),
('Web Development Fullstack', 'React & API Integration', 'Membangun aplikasi fullstack modern.', 'PREMIUM', 'https://enjhine.xyz/materi/react-api-integration'),
('Data Analytics & Excel Lanjutan', 'Dasar Analisis Data', 'Statistik deskriptif dengan Excel.', 'GRATIS', 'https://enjhine.xyz/materi/dasar-analisis-data'),
('Desain Grafis & UI/UX', 'Prinsip Desain Visual', 'Teori warna, tipografi, dan layout.', 'PREMIUM', 'https://enjhine.xyz/materi/prinsip-desain-visual');