import { getSession } from "../utils/auth.js";

export async function onRequest(context) {
  const session = await getSession(context);
  if (!session) {
    return Response.redirect(new URL("/login.html", context.request.url), 302);
  }
  if (session.role !== "admin") {
    return Response.redirect(new URL("/member/dashboard.html", context.request.url), 302);
  }
  context.data.user = session;
  return context.next();
}