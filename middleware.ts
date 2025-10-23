import { authClient } from "@/lib/better-auth/client";
import { NextRequest, NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
  const session = await authClient.getSession();
  if (!session.data) {
    return NextResponse.redirect(new URL("/auth/sign-in", request.url));
  }

  return NextResponse.next();
}

export const config = {
  runtime: "nodejs",
  matcher: [
    "/((?!api|_next/static|_next/image|images/|favicon.ico|auth|forgot-password|error).*)",
  ],
};
