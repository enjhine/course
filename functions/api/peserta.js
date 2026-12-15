import { getSession, json } from "../utils/auth.js";

async function requireAdmin(context) {
  const session = await getSession(context);
  if (!session || session.role !== "admin") return null;
  return session;
}

export async function onRequestGet(context) {
  if (!(await requireAdmin(context))) return json({ error: "Akses ditolak." }, 403);

  const { results } = await context.env.DB.prepare(
    `SELECT u.id, u.tanggal_daftar, u.nama_lengkap, u.email, u.no_hp, u.nik,
            u.tempat_tanggal_lahir, u.jenis_kelamin, u.pekerjaan, u.alamat_lengkap,
            u.instansi, u.program_kursus, u.jadwal_kelas, u.metode_bayar, u.kode_promo,
            u.status_verifikasi, u.role,
            p.order_id, p.status_bayar
     FROM users u
     LEFT JOIN pembayaran p ON p.user_id = u.id
     ORDER BY u.id DESC`
  ).all();

  return json({ peserta: results || [] });
}

export async function onRequestPost(context) {
  if (!(await requireAdmin(context))) return json({ error: "Akses ditolak." }, 403);
  const body = await context.request.json();
  const result = await context.env.DB.prepare(
    `INSERT INTO users (nama_lengkap, email, no_hp, password_hash, nik, tempat_tanggal_lahir,
      jenis_kelamin, pekerjaan, alamat_lengkap, instansi, program_kursus, jadwal_kelas,
      metode_bayar, kode_promo, status_verifikasi, role)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?, 'PENDING', 'member')`
  )
    .bind(
      body.nama_lengkap || "Peserta Baru", body.email, body.no_hp || "-", body.password_hash || "pbkdf2$100000$00$00",
      body.nik || "-", body.tempat_tanggal_lahir || "-", body.jenis_kelamin || "Laki-laki",
      body.pekerjaan || "", body.alamat_lengkap || "-", body.instansi || "",
      body.program_kursus || "-", body.jadwal_kelas || "-", body.metode_bayar || "-", body.kode_promo || ""
    )
    .run();
  return json({ ok: true, id: result.meta.last_row_id }, 201);
}

export async function onRequestPut(context) {
  if (!(await requireAdmin(context))) return json({ error: "Akses ditolak." }, 403);
  const body = await context.request.json();
  if (!body.id) return json({ error: "ID wajib." }, 400);

  await context.env.DB.prepare(
    `UPDATE users SET nama_lengkap=?, email=?, no_hp=?, nik=?, tempat_tanggal_lahir=?,
      jenis_kelamin=?, pekerjaan=?, alamat_lengkap=?, instansi=?, program_kursus=?,
      jadwal_kelas=?, metode_bayar=?, kode_promo=?, status_verifikasi=? WHERE id=?`
  )
    .bind(
      body.nama_lengkap, body.email, body.no_hp, body.nik, body.tempat_tanggal_lahir,
      body.jenis_kelamin, body.pekerjaan || "", body.alamat_lengkap, body.instansi || "",
      body.program_kursus, body.jadwal_kelas, body.metode_bayar, body.kode_promo || "",
      body.status_verifikasi || "PENDING", body.id
    )
    .run();

  return json({ ok: true });
}

export async function onRequestDelete(context) {
  if (!(await requireAdmin(context))) return json({ error: "Akses ditolak." }, 403);
  const id = new URL(context.request.url).searchParams.get("id");
  if (!id) return json({ error: "ID wajib." }, 400);

  await context.env.DB.prepare("DELETE FROM pembayaran WHERE user_id = ?").bind(id).run();
  await context.env.DB.prepare("DELETE FROM users WHERE id = ?").bind(id).run();
  return json({ ok: true });
}