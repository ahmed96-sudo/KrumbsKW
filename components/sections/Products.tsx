import Image from "next/image"
import Link from "next/link"
import Rich from "./Rich"
import { cn } from "@/lib/utils"
import { PILL_STYLES, type Content } from "@/lib/content"
import { WHATSAPP_URL } from "@/lib/site"

export default function Products({ t, font }: { t: Content["products"]; font: string }) {
  // Repeat the list so the CSS marquee loops seamlessly.
  const loop = [...t.items, ...t.items, ...t.items.slice(0, 2)]

  return (
    <section id="products" className="pb-16 pt-10 bg-white">
      <div className="md:w-350 md:mx-auto mx-6 flex flex-col md:flex-row md:items-center md:mb-10">
        <Rich font={font} h={t.hd} />
        <Rich font={font} h={t.hm} />
        <div className={cn("flex justify-center md:gap-10 gap-4 mb-12 md:mb-0", t.pillsCls)}>
          {t.pills.map((text, i) => (
            <div key={text} className={cn(font, t.pillCls, PILL_STYLES[i])}>
              {text}
            </div>
          ))}
        </div>
      </div>

      <div className="relative min-[1400px]:w-full md:max-[1400px]:w-350 w-full overflow-hidden">
        <div className={cn("flex gap-6 hover:[animation-play-state:paused]", t.anim)} style={{ width: "max-content" }}>
          {loop.map((item, i) => (
            <Link
              key={i}
              href={`${WHATSAPP_URL}?text=${encodeURIComponent(t.orderText + item.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 w-75 group cursor-pointer flex flex-col justify-center"
            >
              <div className="relative h-75 rounded-2xl overflow-hidden shadow-md">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="300px"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="font-bold text-xl text-white text-center px-4 flex flex-col items-center justify-center">
                    <Image src="/Whatsapporder.png" alt="" width={30} height={30} className="w-auto h-auto" />
                    {t.overlay}
                  </span>
                </div>
              </div>
              <h3 className={cn(font, t.titleCls)}>{item.title}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
