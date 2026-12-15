import { verifyPassword, signSession, sessionCookie, json } from "../utils/auth.js";

export async function onRequestPost(context) {
  const { env, request } = context;
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Body JSON tidak valid." }, 400);
  }

  if (!body.email || !body.password) {
    return json({ error: "Email dan password wajib diisi." }, 400);
  }

  const user = await env.DB.prepare("SELECT * FROM users WHERE email = ?").bind(body.email).first();
  if (!user) return json({ error: "Email atau password salah." }, 401);

  const ok = await verifyPassword(body.password, user.password_hash);
  if (!ok) return json({ error: "Email atau password salah." }, 401);

  const token = await signSession(
    {
      uid: user.id,
      email: user.email,
      nama: user.nama_lengkap,
      role: user.role,
      exp: Date.now() + 1000 * 60 * 60 * 24 * 7,
    },
    env.SESSION_SECRET || "dev-secret-change-me"
  );

  return json(
    {
      ok: true,
      role: user.role,
      redirect: user.role === "admin" ? "/admin/dashboard.html" : "/member/dashboard.html",
    },
    200,
    { "Set-Cookie": sessionCookie(token) }
  );
}