// Session checks for pages and API routes (full check against the database).
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { ensureMongo } from "@/lib/mongodb";

/** The signed-in session, or null. */
export async function getSession() {
  try {
    await ensureMongo();
    return await auth.api.getSession({ headers: await headers() });
  } catch {
    return null;
  }
}

/** For pages: the session, or a redirect to the sign-in page. */
export async function requireSession(from = "/") {
  const session = await getSession();
  if (!session) redirect(`/sign-in?from=${encodeURIComponent(from)}`);
  return session;
}

/**
 * For API routes: wraps a handler so it answers 401 without a session.
 * The handler gets the session as its third argument.
 */
export function withSession(handler) {
  return async (request, context) => {
    const session = await getSession();
    if (!session) return Response.json({ error: "Sign in first." }, { status: 401 });
    return handler(request, context, session);
  };
}

/** Who did something, as saved next to a status. */
export const actorOf = (session) => ({ id: session.user.id, name: session.user.name, email: session.user.email });
