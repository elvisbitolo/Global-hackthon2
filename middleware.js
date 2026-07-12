import { NextResponse } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request) {
  const { pathname } = request.nextUrl;
  const response = NextResponse.next({ request });

  if (pathname.startsWith("/auth/callback")) {
    return response;
  }

  const { data: { user } } = await updateSession(request, response);

  const isProtected = pathname.startsWith("/dashboard");

  if (isProtected && !user) {
    const url = request.nextUrl.clone();
    url.pathname = "/auth/login";
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images|sitemap.xml|robots.txt).*)"],
};
