import Image from "next/image"
import { Fragment } from "react"
import { cn } from "@/lib/utils"
import type { Content } from "@/lib/content"

export default function Team({ t, font }: { t: Content["team"]; font: string }) {
  return (
    <section className="my-10 mx-6 md:w-350 md:mx-auto md:h-112.5">
      <div className="flex flex-col items-center bg-[#FCC7E0] w-full rounded-[72px] md:flex-row md:h-full md:justify-between">
        <div className={t.boxCls}>
          <h2 className={cn(font, t.titleCls)}>{t.title}</h2>
          <p className="text-[#411D13] mb-8 leading-relaxed">
            {t.paras.map((p, i) => (
              <Fragment key={i}>
                {i > 0 && (
                  <>
                    <br />
                    <br />
                  </>
                )}
                {p}
              </Fragment>
            ))}
          </p>
          <p className={cn(font, t.nameCls)}>{t.name}</p>
        </div>
        <div className="relative h-100 w-full md:w-[45%] md:h-full md:mr-[5%]">
          <Image
            src="/salman.png"
            alt={t.name}
            width={300}
            height={100}
            className="w-full md:w-auto mx-auto h-full rounded-b-[72px] md:rounded-none"
          />
        </div>
      </div>
    </section>
  )
}
