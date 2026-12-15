import { getSession, json } from "../utils/auth.js";

async function requireAdmin(context) {
  const session = await getSession(context);
  if (!session || session.role !== "admin") return null;
  return session;
}

export async function onRequestGet(context) {
  const session = await getSession(context);
  const { results } = await context.env.DB.prepare("SELECT * FROM materi ORDER BY id DESC").all();

  const verified = session && session.role === "admin";
  const materi = (results || []).map((m) => ({
    ...m,
    link: m.tipe_akses === "PREMIUM" && !verified ? null : m.link,
  }));

  return json({ materi });
}

export async function onRequestPost(context) {
  if (!(await requireAdmin(context))) return json({ error: "Akses ditolak." }, 403);
  const body = await context.request.json();
  if (!body.judul || !body.link) return json({ error: "Judul dan link wajib." }, 400);

  const result = await context.env.DB.prepare(
    "INSERT INTO materi (program_kursus, judul, deskripsi, tipe_akses, link) VALUES (?,?,?,?,?)"
  )
    .bind(body.program_kursus, body.judul, body.deskripsi || "", body.tipe_akses || "GRATIS", body.link)
    .run();

  return json({ ok: true, id: result.meta.last_row_id }, 201);
}

export async function onRequestPut(context) {
  if (!(await requireAdmin(context))) return json({ error: "Akses ditolak." }, 403);
  const body = await context.request.json();
  if (!body.id) return json({ error: "ID wajib." }, 400);

  await context.env.DB.prepare(
    "UPDATE materi SET program_kursus=?, judul=?, deskripsi=?, tipe_akses=?, link=? WHERE id=?"
  )
    .bind(body.program_kursus, body.judul, body.deskripsi || "", body.tipe_akses, body.link, body.id)
    .run();

  return json({ ok: true });
}

export async function onRequestDelete(context) {
  if (!(await requireAdmin(context))) return json({ error: "Akses ditolak." }, 403);
  const id = new URL(context.request.url).searchParams.get("id");
  if (!id) return json({ error: "ID wajib." }, 400);
  await context.env.DB.prepare("DELETE FROM materi WHERE id = ?").bind(id).run();
  return json({ ok: true });
}