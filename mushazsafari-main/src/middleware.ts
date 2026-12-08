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

/**
 * The header set the site shipped without. There was no frame restriction, so
 * /admin could be loaded inside an attacker's page; no nosniff, so a mislabelled
 * upload could be reinterpreted; no CSP at all, so injected markup could reach
 * any origin; and no HSTS, so a stripped HTTPS link stayed stripped.
 *
 * script-src carries 'unsafe-inline', and that is a measured constraint rather
 * than a shortcut. Next only stamps a request nonce onto dynamically rendered
 * pages: /tours/serengeti-migration-journey arrived with 44 nonce attributes,
 * while /, /itineraries and /sw arrived with 0, because 244 routes are prerendered
 * at build time. A per-path mix would not help either, since the App Router
 * navigates from a public page into /admin inside the same document, keeping the
 * policy that document was loaded with. The protections that do hold regardless
 * are connect-src (an injected script cannot post data to an attacker's host),
 * form-action, base-uri, object-src and frame-ancestors.
 *
 * The CSP is gated on the build-time environment, which the bundler inlines to a
 * literal: a production build always sends it and `next dev` never does, so hot
 * reloading is untouched. It cannot be keyed on the request host because
 * `next start` resolves nextUrl.hostname from the local socket, which reports
 * loopback for every address.
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  // framer-motion and the Tailwind runtime write style attributes directly.
  "style-src 'self' 'unsafe-inline'",
  // data: stays because CMS uploads can be stored inline as base64. The Google
  // hosts are for the map embed: when its tiles cannot load the embed falls back
  // to an image on www.google.com, and one blocked cleardot.gif request was
  // caught here during a network blip.
  "img-src 'self' data: blob: https://uploads.mushazsafari.com https://www.google.com https://*.gstatic.com",
  "font-src 'self' data:",
  // Firebase: Firestore long-polls and streams over wss, Auth and the token
  // verifier are plain https. Nothing else on the page talks to a server.
  "connect-src 'self' https://firestore.googleapis.com wss://firestore.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://www.googleapis.com https://storage.googleapis.com",
  // The contact section embeds the office location as a Google map.
  "frame-src 'self' https://www.google.com https://maps.google.com https://maps.gstatic.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

function securityHeaders(csp: string | null): Record<string, string> {
  const headers: Record<string, string> = {
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
    "Cross-Origin-Opener-Policy": "same-origin",
    // No includeSubDomains and no preload: other hosts under the domain are not
    // under this project's control, and a wrong preload entry is not reversible
    // for months.
    "Strict-Transport-Security": "max-age=15552000",
  };
  if (csp) headers["Content-Security-Policy"] = csp;
  return headers;
}

function apply(response: NextResponse, headers: Record<string, string>): NextResponse {
  for (const [key, value] of Object.entries(headers)) response.headers.set(key, value);
  return response;
}

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const headers = securityHeaders(process.env.NODE_ENV === "production" ? CSP : null);

  if (PASSTHROUGH.test(pathname) || HAS_EXTENSION.test(pathname)) {
    return apply(NextResponse.next(), headers);
  }

  const [first, ...rest] = pathname.split("/").filter(Boolean);
  const known = (LOCALES as readonly string[]).includes(first);

  if (known && first === DEFAULT_LOCALE) {
    // The bare path, not the empty string: resolving "" against http://host/en
    // gives http://host/en back, so the old special case for the homepage turned
    // /en into a 308 that pointed at itself until Chrome gave up.
    const bare = `/${rest.join("/")}`;
    return apply(
      NextResponse.redirect(new URL(`${bare}${search}`, request.url), 308),
      headers,
    );
  }

  if (known) return apply(NextResponse.next(), headers);

  const target = new URL(`/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}${search}`, request.url);
  return apply(NextResponse.rewrite(target), headers);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
