// Quick check before every page: no session cookie, go to the sign-in page.
// Pages and API routes still check the session properly on the server.
import { NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

export function proxy(request) {
  if (getSessionCookie(request)) return NextResponse.next();
  const { pathname, search } = request.nextUrl;
  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  }
  const url = new URL("/sign-in", request.url);
  url.searchParams.set("from", pathname + search);
  return NextResponse.redirect(url);
}

export const config = {
  // everything except sign-in, Better Auth's own routes, and Next.js files
  matcher: ["/((?!sign-in|api/auth|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|svg|ico|webp)$).*)"],
};
