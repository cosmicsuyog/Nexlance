import { NextRequest, NextResponse } from "next/server";
import { clerkMiddleware } from "@clerk/nextjs/server";
import { SESSION_COOKIE, verifySessionToken } from "./lib/admin-session";

async function checkAdminSession(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const secret = process.env.ADMIN_SESSION_SECRET;
  const valid = secret ? await verifySessionToken(token, secret) : false;
  if (valid) return NextResponse.next();

  const loginUrl = new URL("/login", request.url);
  loginUrl.searchParams.set("next", request.nextUrl.pathname);
  return NextResponse.redirect(loginUrl);
}

export default clerkMiddleware(async (_auth, request) => checkAdminSession(request), {
  frontendApiProxy: { enabled: true },
});

export const config = {
  matcher: ["/((?!login|api/session|_next/static|_next/image|favicon.ico).*)", "/__clerk/(.*)"],
};
