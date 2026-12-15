import { hashPassword, json } from "../utils/auth.js";

export async function onRequestPost(context) {
  const { env, request } = context;
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Body JSON tidak valid." }, 400);
  }

  const required = [
    "nama_lengkap", "email", "no_hp", "password", "nik",
    "tempat_tanggal_lahir", "jenis_kelamin", "alamat_lengkap",
    "program_kursus", "jadwal_kelas", "metode_bayar",
  ];
  for (const k of required) {
    if (!body[k] || String(body[k]).trim() === "") {
      return json({ error: `Field ${k} wajib diisi.` }, 400);
    }
  }
  if (String(body.password).length < 6) {
    return json({ error: "Password minimal 6 karakter." }, 400);
  }

  const existing = await env.DB.prepare("SELECT id FROM users WHERE email = ?").bind(body.email).first();
  if (existing) return json({ error: "Email sudah terdaftar." }, 409);

  const password_hash = await hashPassword(body.password);

  const result = await env.DB.prepare(
    `INSERT INTO users (
      nama_lengkap, email, no_hp, password_hash, nik, tempat_tanggal_lahir,
      jenis_kelamin, pekerjaan, alamat_lengkap, instansi, program_kursus,
      jadwal_kelas, metode_bayar, kode_promo, status_verifikasi, role
    ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?, 'PENDING', 'member')`
  )
    .bind(
      body.nama_lengkap, body.email, body.no_hp, password_hash, body.nik,
      body.tempat_tanggal_lahir, body.jenis_kelamin, body.pekerjaan || "",
      body.alamat_lengkap, body.instansi || "", body.program_kursus,
      body.jadwal_kelas, body.metode_bayar, body.kode_promo || ""
    )
    .run();

  const userId = result.meta.last_row_id;
  const order_id = `ENJ-${new Date().getFullYear()}-${String(userId).padStart(4, "0")}`;

  await env.DB.prepare(
    `INSERT INTO pembayaran (order_id, user_id, program_kursus, nominal, metode, akun_pengirim_atau_txid, status_bayar)
     VALUES (?,?,?,?,?,?, 'BELUM_BAYAR')`
  )
    .bind(order_id, userId, body.program_kursus, "Rp750.000", body.metode_bayar, "")
    .run();

  return json({ ok: true, user_id: userId, order_id }, 201);
}