import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

import { env } from "./config/env";
import { ROUTES } from "./constants/Routes";

const authRoutes = [ROUTES.ui.AUTH.LOGIN, ROUTES.ui.AUTH.REGISTER, "/"];
const protectedPrefixes = ["/home", "/profile", "users"];

export default async function proxy(req) {
  const token = await getToken({
    req,
    secret: env.NEXT_AUTH_SECRET,
  });

  const path = req.nextUrl.pathname;

  const isAuthRoute = authRoutes.includes(path);
  const isProtectedRoute = protectedPrefixes.some((prefix) =>
    path.startsWith(prefix)
  );

  if (token?.accessToken && isAuthRoute) {
    return NextResponse.redirect(new URL("/home", req.url));
  }

  if (!token?.accessToken && isProtectedRoute) {
    return NextResponse.redirect(new URL(ROUTES.ui.AUTH.LOGIN, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};