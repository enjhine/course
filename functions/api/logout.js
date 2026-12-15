import { clearCookie } from "../utils/auth.js";

export async function onRequestGet(context) {
  return new Response(null, {
    status: 302,
    headers: { Location: "/login.html", "Set-Cookie": clearCookie() },
  });
}