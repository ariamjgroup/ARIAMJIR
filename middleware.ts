import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // فقط مسیرهای پنل
  if (pathname.startsWith("/admin")) {
    const token = request.cookies.get("ariamj-admin");

    // اگر لاگین نکرده باشد
    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};