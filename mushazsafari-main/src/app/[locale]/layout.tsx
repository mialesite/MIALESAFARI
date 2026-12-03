import type { CSSProperties } from "react";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "../globals.css";
import { FirebaseErrorListener } from "@/components/FirebaseErrorListener";
import { Toaster } from "@/components/ui/toaster";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { SiteLanguageProvider } from "@/context/LanguageContext";
import { FirebaseClientProvider } from "@/firebase/client-provider";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { HREFLANG, LOCALES, isRtl, type SiteLanguage } from "@/lib/locales";
import { localeFromParams, routeMetadata, SITE_URL } from "@/lib/seo";

const display = Cormorant_Garamond({
  // Cyrillic is requested because the display serif is the one brand face that
  // actually has Russian outlines. next/font ships each subset as its own
  // unicode-range slice, so an English page never downloads the Cyrillic file.
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

/*
 * Cormorant and Plus Jakarta have no Arabic or Han glyphs, so those locales get a
 * face of their own in front of the brand stack. In front of, not instead of: an
 * Arabic page still shows prices, day counts and the odd English place name, and
 * those should read in the fonts the brand was built with rather than whatever the
 * visitor's operating system keeps for Latin.
 *
 * The families are spelled out from next/font's own style rather than through
 * `var(--font-sans)`, because these names land on the same element as the
 * variables they would have to reference, and a custom property that depends on
 * itself is discarded whole.
 */
const latin = {
  display: display.style.fontFamily ?? "serif",
  sans: sans.style.fontFamily ?? "sans-serif",
};

const SCRIPT_FONTS: Partial<Record<SiteLanguage, Record<string, string>>> = {
  zh: {
    "--font-display": `"Songti SC", "Source Han Serif SC", "Noto Serif CJK SC", "SimSun", ${latin.display}, serif`,
    "--font-sans": `"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", ${latin.sans}, sans-serif`,
  },
  // Japanese reads in the system Mincho and Gothic faces for the same reason
  // Chinese does: a self-hosted CJK serif is around a megabyte, and these are
  // the faces the visitor already chose for their machine.
  ja: {
    "--font-display": `"Hiragino Mincho ProN", "Yu Mincho", "Noto Serif CJK JP", "Source Han Serif JP", ${latin.display}, serif`,
    "--font-sans": `"Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", "Noto Sans CJK JP", ${latin.sans}, sans-serif`,
  },
  ar: {
    "--font-display": `"Noto Naskh Arabic", "Geeza Pro", ${latin.display}, serif`,
    "--font-sans": `"Noto Sans Arabic", "Geeza Pro", ${latin.sans}, sans-serif`,
  },
  // Only the sans needs a swap: Cormorant covers Russian, Plus Jakarta does not
  // ship a single Cyrillic outline. Inter is loaded with a Cyrillic
  // unicode-range, so Latin runs inside Russian sentences still read in the
  // brand sans and the browser only pulls the file when a Cyrillic glyph asks.
  ru: {
    "--font-sans": `Inter, ${latin.sans}, sans-serif`,
  },
};

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

/*
 * The shell every route inherits: identity signals that do not change with the
 * language a page is read in. Title, description, canonical and the hreflang
 * set are per locale and come from generateMetadata below.
 */
const brandMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Miale Safaris | Tanzania trips planned from Arusha",
    template: "%s | Miale Safaris",
  },
  keywords:
    "tanzania wildlife safari, serengeti big cat tracking, great migration itinerary, chimpanzee trekking mahale gombe, kilimanjaro lemosho route, wildlife photography safari tanzania, school group safari tanzania, expert local safari guides, zanzibar beach extension, custom tanzania safari",
  authors: [{ name: "Miale Safaris", url: SITE_URL }],
  creator: "Miale Safaris",
  publisher: "Miale Safaris",
  category: "travel",
  openGraph: {
    type: "website",
    siteName: "Miale Safaris",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "The Ngorongoro Crater rim at first light",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image.jpg"],
  },
  robots: "index, follow",
};

export async function generateMetadata({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>): Promise<Metadata> {
  const lang = await localeFromParams(params);
  return { ...brandMetadata, ...routeMetadata(lang, { path: "/", titleKey: "meta.home.title", descKey: "meta.home.desc", absolute: true }) };
}

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!(LOCALES as readonly string[]).includes(locale)) notFound();
  const lang = locale as SiteLanguage;

  return (
    <html
      lang={HREFLANG[lang]}
      dir={isRtl(lang) ? "rtl" : "ltr"}
      data-locale={lang}
      className="scroll-smooth"
    >
      <head>
        {/* Faces the Latin stack has no glyphs for. Linked per locale so an
            English, French or Swahili page never references them. */}
        {lang === "ar" ? <link rel="stylesheet" href="/fonts/arabic.css" /> : null}
        {lang === "ru" ? <link rel="stylesheet" href="/fonts/cyrillic.css" /> : null}
      </head>
      <body
        className={`${display.variable} ${sans.variable} font-sans antialiased overflow-x-hidden`}
        style={SCRIPT_FONTS[lang] as CSSProperties | undefined}
      >
        <FirebaseClientProvider>
          <SiteLanguageProvider initialLang={lang}>
            <SmoothScrollProvider>
              {children}
              <SiteFooter />
              <WhatsAppButton />
              <FirebaseErrorListener />
              <Toaster />
            </SmoothScrollProvider>
          </SiteLanguageProvider>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
