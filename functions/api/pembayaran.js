import { getSession, json } from "../utils/auth.js";

export async function onRequestPost(context) {
  const session = await getSession(context);
  if (!session) return json({ error: "Tidak terautentikasi." }, 401);

  const body = await context.request.json();
  if (!body.metode || !body.akun_pengirim_atau_txid) {
    return json({ error: "Metode dan akun/ID transaksi wajib diisi." }, 400);
  }

  const tagihan = await context.env.DB.prepare(
    "SELECT * FROM pembayaran WHERE user_id = ? ORDER BY id DESC LIMIT 1"
  )
    .bind(session.uid)
    .first();

  if (!tagihan) return json({ error: "Tagihan tidak ditemukan." }, 404);
  if (tagihan.status_bayar === "LUNAS") return json({ error: "Tagihan sudah lunas." }, 400);

  await context.env.DB.prepare(
    `UPDATE pembayaran SET metode=?, akun_pengirim_atau_txid=?, status_bayar='MENUNGGU_CEK_ADMIN', tanggal_konfirmasi=?
     WHERE id=?`
  )
    .bind(body.metode, body.akun_pengirim_atau_txid, new Date().toISOString(), tagihan.id)
    .run();

  return json({ ok: true, status_bayar: "MENUNGGU_CEK_ADMIN" });
}

export async function onRequestGet(context) {
  const session = await getSession(context);
  if (!session || session.role !== "admin") return json({ error: "Akses ditolak." }, 403);

  const { results } = await context.env.DB.prepare(
    `SELECT p.*, u.nama_lengkap AS nama_peserta, u.email
     FROM pembayaran p JOIN users u ON u.id = p.user_id
     ORDER BY p.id DESC`
  ).all();

  return json({ pembayaran: results || [] });
}

export async function onRequestPut(context) {
  const session = await getSession(context);
  if (!session || session.role !== "admin") return json({ error: "Akses ditolak." }, 403);

  const body = await context.request.json();
  if (!body.id || !body.action) return json({ error: "ID dan action wajib." }, 400);

  const row = await context.env.DB.prepare("SELECT * FROM pembayaran WHERE id = ?").bind(body.id).first();
  if (!row) return json({ error: "Pembayaran tidak ditemukan." }, 404);

  if (body.action === "ACC") {
    await context.env.DB.prepare(
      "UPDATE pembayaran SET status_bayar='LUNAS', tanggal_konfirmasi=? WHERE id=?"
    )
      .bind(new Date().toISOString(), body.id)
      .run();
    await context.env.DB.prepare("UPDATE users SET status_verifikasi='TERVERIFIKASI' WHERE id=?")
      .bind(row.user_id)
      .run();
    return json({ ok: true, status_bayar: "LUNAS", status_verifikasi: "TERVERIFIKASI" });
  }

  if (body.action === "TOLAK") {
    await context.env.DB.prepare(
      "UPDATE pembayaran SET status_bayar='DITOLAK', tanggal_konfirmasi=? WHERE id=?"
    )
      .bind(new Date().toISOString(), body.id)
      .run();
    return json({ ok: true, status_bayar: "DITOLAK" });
  }

  return json({ error: "Action tidak dikenal." }, 400);
}