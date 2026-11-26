import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import Rich from "./Rich"
import { cn } from "@/lib/utils"
import { ORDER_URL } from "@/lib/site"
import type { Content } from "@/lib/content"

export default function Hero({ t, font }: { t: Content["hero"]; font: string }) {
  return (
    <section
      className={cn(
        t.bg,
        "md:bg-size-[1400px_800px] bg-cover bg-bottom bg-no-repeat rounded-[64px] md:h-auto h-125 md:py-30 py-15 md:px-20 px-8 mt-2 md:w-350 md:mx-auto mx-6"
      )}
    >
      <Rich as="h1" font={font} h={t.h1d} />
      <Rich as="p" font={font} h={t.pd} />
      <Rich as="h1" font={font} h={t.h1m} />
      <Rich as="p" font={font} h={t.pm} />
      <Link href={ORDER_URL} target="_blank" rel="noopener noreferrer">
        <Button className={cn("bg-[#2d7a4f] hover:bg-[#256340] text-white rounded-full px-6 py-5.5 shadow-[3px_4px_0px_#000000]", t.btnCls)}>
          {t.cta} <Image src="/Whatsappwhite.png" alt="WhatsApp" width={20} height={20} />
        </Button>
      </Link>
    </section>
  )
}
