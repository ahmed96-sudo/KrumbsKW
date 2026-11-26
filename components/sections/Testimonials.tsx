"use client"

import { useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { Content } from "@/lib/content"

export default function Testimonials({ t, font }: { t: Content["testimonials"]; font: string }) {
  const scroller = useRef<HTMLDivElement>(null)

  return (
    <section className="pt-16 pb-10 bg-white overflow-hidden">
      <div className="mx-auto md:w-350">
        <div className="flex items-center md:justify-between justify-center mb-12 md:w-350">
          <h2 className={cn(font, t.titleCls)}>{t.title}</h2>
          <div className="gap-2 hidden md:flex">
            {t.arrows.map(({ dir, by }) => (
              <Button
                key={dir}
                variant="outline"
                size="icon"
                className="rounded-full bg-transparent"
                aria-label={dir === "left" ? "Previous reviews" : "Next reviews"}
                onClick={() => scroller.current?.scrollBy({ left: by, behavior: "smooth" })}
              >
                {dir === "left" ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div
        ref={scroller}
        className={cn("flex gap-6 overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:hidden", t.scrollerCls)}
        style={{ [t.padSide]: "max(1.5rem, calc((100vw - 89rem) / 2))" }}
      >
        {t.reviews.map((r) => {
          const source = (
            <div key="source" className="flex items-center gap-1">
              {t.flip ? (
                <>
                  <span className="text-sm">{t.label}</span>
                  <span className="font-bold">G</span>
                </>
              ) : (
                <>
                  <span className="font-bold">G</span>
                  <span className="text-sm">{t.label}</span>
                </>
              )}
            </div>
          )
          const name = <p key="name" className="font-normal">{r.name}</p>
          return (
            <div key={r.name} className={cn("border-2 border-black rounded-2xl p-6 w-100 shrink-0 bg-white", t.cardCls)}>
              <div className={cn("flex gap-1 mb-4", t.starsCls)} aria-label={`${r.stars} / 5`}>
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={cn("text-xl", i < r.stars ? "text-[#F58424]" : "text-gray-300")}>
                    ★
                  </span>
                ))}
              </div>
              <p
                className={cn("text-base font-black text-black mb-6 leading-relaxed h-22.5", r.rtl && "text-right")}
                dir={r.rtl ? "rtl" : undefined}
              >
                {r.text}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-black">
                {t.flip ? [source, name] : [name, source]}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
