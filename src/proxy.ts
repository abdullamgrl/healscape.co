import { NextResponse, type NextRequest } from "next/server";

/*
 * Language routing. Pages live in app/[lang]/…; English keeps its usual addresses:
 *   /fees     -> shows app/[lang]/fees with lang = "en" (a rewrite: the address doesn't change)
 *   /ar/fees  -> app/[lang]/fees with lang = "ar"
 *   /en/fees  -> redirected to /fees, so each page has one English address
 * The admin section, Next.js files and public files (anything with a dot) are left alone.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }
  if (pathname === "/ar" || pathname.startsWith("/ar/")) {
    // Privacy Policy and Terms are English-only until their legal review is done.
    const legal = pathname.match(/^\/ar\/(privacy|terms)\/?$/);
    if (legal) {
      const url = request.nextUrl.clone();
      url.pathname = `/${legal[1]}`;
      return NextResponse.redirect(url, 307);
    }
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  url.search = search;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next/|admin(?:/|$)|api/|.*\\.[a-zA-Z0-9]+$).*)"],
};
