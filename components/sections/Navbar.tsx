"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import LanguageSwitch from "@/components/LanguageSwitch"
import Socials from "./Socials"
import { cn } from "@/lib/utils"
import { ORDER_URL } from "@/lib/site"
import type { Content } from "@/lib/content"

export default function Navbar({ t, font }: { t: Content["nav"]; font: string }) {
  const [open, setOpen] = useState(false)

  const links = [
    { href: "#homestart", text: t.home },
    { href: "#aboutus", text: t.about },
    { href: "#products", text: t.products },
  ]
  const lang = (
    <div className="flex items-center gap-2">
      <span className={cn(font, t.langCls)}>{t.langLeft}</span>
      <LanguageSwitch />
      <span className={cn(font, t.langCls)}>{t.langRight}</span>
    </div>
  )
  const orderBtn = (cls: string) => (
    <Link href={ORDER_URL} target="_blank" rel="noopener noreferrer">
      <Button className={cn("bg-[#2d7a4f] hover:bg-[#256340] text-white rounded-full px-6 shadow-[3px_4px_0px_#000000]", cls)}>
        {t.order} <Image src="/Whatsappwhite.png" alt="WhatsApp" width={20} height={20} />
      </Button>
    </Link>
  )

  return (
    <nav id="homestart" className="flex items-center justify-between px-6 py-4 bg-white relative md:w-350 mx-auto">
      <Link href="/">
        <Image src="/Logo.png" alt="Krumbs Logo" width={120} height={40} />
      </Link>

      <div className="hidden md:flex items-center gap-8">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={t.linkCls}>
            {l.text}
          </Link>
        ))}
      </div>

      <div className="hidden md:flex items-center gap-4">
        <Socials />
        <div className="ml-4">{lang}</div>
        {orderBtn("py-5.5")}
      </div>

      <button onClick={() => setOpen(!open)} className="md:hidden p-2" aria-label="Toggle menu" aria-expanded={open}>
        {open ? <X className="w-6 h-6 text-[#411D13]" /> : <Menu className="w-6 h-6 text-[#411D13]" />}
      </button>

      {open && (
        <div className="absolute top-full left-0 right-0 bg-white border-b shadow-lg md:hidden z-50">
          <div className="flex flex-col p-6 gap-6 items-center justify-center">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={t.linkCls}>
                {l.text}
              </Link>
            ))}
            <div className="flex items-center gap-4 pt-4 border-t">
              <Socials />
            </div>
            {lang}
            {orderBtn("")}
          </div>
        </div>
      )}
    </nav>
  )
}
