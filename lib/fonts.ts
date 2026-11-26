import { Playpen_Sans_Arabic, Poppins } from "next/font/google"
import localFont from "next/font/local"
import type { Locale } from "./site"

export const poppins = Poppins({ weight: "400", subsets: ["latin"] })

const playpenSansArabic = Playpen_Sans_Arabic({ subsets: ["arabic"], display: "swap" })
const woolwich = localFont({ src: "../public/fonts/Woolwich.otf", display: "swap" })

/** Display font used for headings, per language. */
export const displayFont: Record<Locale, string> = {
  ar: playpenSansArabic.className,
  en: woolwich.className,
}
