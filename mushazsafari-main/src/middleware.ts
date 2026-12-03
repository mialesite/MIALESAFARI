import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, LOCALES } from "@/lib/locales";

/**
 * Locale routing for the whole site.
 *
 * English keeps the URLs the site already has indexed, so a bare path is not a
 * redirect: it is rewritten to the /en render target and the visitor never sees
 * the prefix. Every other locale is a real path segment, which is what lets
 * hreflang point search engines at a French page instead of at an English one.
 *
 * /en/... is the odd case. It exists because the routes live under [locale], so
 * it has to answer, but two URLs for one page is exactly what a canonical is for
 * only when the other one is reachable. It is not: it redirects.
 */
const PASSTHROUGH =
  /^\/(api|_next|images|favicon\.ico|icon\.png|apple-icon\.png|opengraph-image\.jpg|robots\.txt|sitemap\.xml)(\/|$)/i;

const HAS_EXTENSION = /\.[a-z0-9]{2,5}$/i;

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (PASSTHROUGH.test(pathname) || HAS_EXTENSION.test(pathname)) return NextResponse.next();

  const [first, ...rest] = pathname.split("/").filter(Boolean);
  const known = (LOCALES as readonly string[]).includes(first);

  if (known && first === DEFAULT_LOCALE) {
    const bare = `/${rest.join("/")}`;
    return NextResponse.redirect(new URL(`${bare === "/" ? "" : bare}${search}`, request.url), 308);
  }

  if (known) return NextResponse.next();

  const target = new URL(`/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}${search}`, request.url);
  return NextResponse.rewrite(target);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
