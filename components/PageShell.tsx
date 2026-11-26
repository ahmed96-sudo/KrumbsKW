import "@/app/globals.css"
import type { Metadata } from "next"
import { content } from "@/lib/content"
import { poppins } from "@/lib/fonts"
import { SITE_URL, type Locale } from "@/lib/site"

const path = { ar: "/", en: "/en" } as const

/** Per-language <head> metadata, including hreflang alternates and Open Graph. */
export function pageMetadata(locale: Locale): Metadata {
  const { title, description } = content[locale].meta
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: path[locale], languages: { ar: "/", en: "/en", "x-default": "/" } },
    openGraph: {
      title,
      description,
      url: path[locale],
      siteName: "Krumbs",
      locale: locale === "ar" ? "ar_KW" : "en_US",
      type: "website",
      images: ["/heromobile.png"],
    },
  }
}

/** Root <html>/<body> for one language (each language has its own root layout). */
export default function PageShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} data-scroll-behavior="smooth">
      <body className={`${poppins.className} font-sans antialiased h-full py-1`}>{children}</body>
    </html>
  )
}
