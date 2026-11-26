import Image from "next/image"
import Link from "next/link"
import { INSTAGRAM_URL, ORDER_URL } from "@/lib/site"

const links = [
  { href: INSTAGRAM_URL, src: "/Instagram.png", alt: "Instagram" },
  { href: ORDER_URL, src: "/WhatsApp.png", alt: "WhatsApp" },
]

export default function Socials() {
  return (
    <>
      {links.map((l) => (
        <Link key={l.alt} href={l.href} target="_blank" rel="noopener noreferrer">
          <Image src={l.src} alt={l.alt} width={24} height={24} className="w-6 h-6" />
        </Link>
      ))}
    </>
  )
}
