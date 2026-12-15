import { getSession, json } from "../utils/auth.js";

export async function onRequestGet(context) {
  const { env } = context;
  const session = await getSession(context);
  if (!session) return json({ error: "Tidak terautentikasi." }, 401);

  const user = await env.DB.prepare(
    `SELECT id, tanggal_daftar, nama_lengkap, email, no_hp, nik, tempat_tanggal_lahir,
            jenis_kelamin, pekerjaan, alamat_lengkap, instansi, program_kursus,
            jadwal_kelas, metode_bayar, kode_promo, status_verifikasi, role
     FROM users WHERE id = ?`
  )
    .bind(session.uid)
    .first();

  if (!user) return json({ error: "User tidak ditemukan." }, 404);

  const tagihan = await env.DB.prepare(
    "SELECT * FROM pembayaran WHERE user_id = ? ORDER BY id DESC LIMIT 1"
  )
    .bind(session.uid)
    .first();

  const { results } = await env.DB.prepare("SELECT * FROM materi ORDER BY id ASC").all();

  const verified = user.status_verifikasi === "TERVERIFIKASI";
  const materi = (results || []).map((m) => ({
    id: m.id,
    program_kursus: m.program_kursus,
    judul: m.judul,
    deskripsi: m.deskripsi,
    tipe_akses: m.tipe_akses,
    link: m.tipe_akses === "PREMIUM" && !verified ? null : m.link,
  }));

  return json({ user, tagihan: tagihan || null, materi });
}