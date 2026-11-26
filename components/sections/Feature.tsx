import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ORDER_URL } from "@/lib/site"
import type { Content, Feature as F } from "@/lib/content"

/** One of the four colored promo cards (cookies, custom cake, gift box, events). */
export default function Feature({ f, font, s }: { f: F; font: string; s: Content["featureText"] }) {
  const image = (
    <div className={f.wrap}>
      {f.images.map((img, i) => (
        <Image key={i} src={img.src} alt="" width={300} height={100} className={img.cls} />
      ))}
    </div>
  )
  return (
    <section className="my-10 mx-6 md:w-350 md:mx-auto md:h-112.5">
      <div className={f.outer}>
        {f.imageFirst && image}
        <div className={f.box}>
          <h2 className={cn(font, s.titleCls, f.titleColor)}>{f.title}</h2>
          <p className={s.bodyCls}>{f.body}</p>
          <Button className={cn("text-white rounded-full px-6 shadow-[3px_4px_0px_#000000]", f.cta)}>
            <Link href={ORDER_URL} target="_blank" rel="noopener noreferrer">
              {f.ctaText}
            </Link>
          </Button>
        </div>
        {!f.imageFirst && image}
      </div>
    </section>
  )
}
