import Image from "next/image"
import Link from "next/link"
import Socials from "./Socials"
import type { Content } from "@/lib/content"

export default function Footer({ t }: { t: Content["footer"] }) {
  return (
    <footer className="py-12 mt-20 px-6 bg-[#ffc9d9]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-8">
            <Link href="/">
              <Image src="/Logo.png" alt="Krumbs Logo" width={120} height={40} />
            </Link>
          </div>
          <div className="flex flex-wrap justify-center gap-8 mb-6">
            {t.links.map((l) => (
              <Link key={l.text} href={l.href} className="text-sm text-[#411D13] hover:underline">
                {l.text}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4 justify-center">
          <Socials />
        </div>
      </div>
    </footer>
  )
}
