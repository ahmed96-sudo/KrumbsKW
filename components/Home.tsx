import Navbar from "@/components/sections/Navbar"
import Hero from "@/components/sections/Hero"
import About from "@/components/sections/About"
import Products from "@/components/sections/Products"
import Feature from "@/components/sections/Feature"
import Instagram from "@/components/sections/Instagram"
import Testimonials from "@/components/sections/Testimonials"
import Team from "@/components/sections/Team"
import Footer from "@/components/sections/Footer"
import { content } from "@/lib/content"
import { displayFont } from "@/lib/fonts"
import type { Locale } from "@/lib/site"

/** The whole landing page; every string and per-language style comes from lib/content.ts. */
export default function Home({ locale }: { locale: Locale }) {
  const t = content[locale]
  const font = displayFont[locale]

  return (
    <main className="min-h-screen">
      <Navbar t={t.nav} font={font} />
      <Hero t={t.hero} font={font} />
      <About t={t.about} font={font} />
      <Products t={t.products} font={font} />
      {t.features.map((f) => (
        <Feature key={f.title} f={f} font={font} s={t.featureText} />
      ))}
      <Instagram t={t.instagram} font={font} />
      <Testimonials t={t.testimonials} font={font} />
      <Team t={t.team} font={font} />
      <Footer t={t.footer} />
    </main>
  )
}
