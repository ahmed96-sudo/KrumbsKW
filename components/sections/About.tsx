import { Fragment } from "react"
import Rich from "./Rich"
import type { Content } from "@/lib/content"

export default function About({ t, font }: { t: Content["about"]; font: string }) {
  return (
    <section id="aboutus" className="mt-16 mb-10 mx-6 bg-white md:w-350 md:mx-auto">
      <div className="flex flex-col-reverse md:flex md:flex-row md:justify-between">
        <div className={t.videoWrap}>
          <video loop muted playsInline autoPlay preload="metadata" className={t.video}>
            <source src="/about.mp4" type="video/mp4" />
          </video>
        </div>
        <div className={t.col}>
          <Rich font={font} h={t.hd} />
          <Rich font={font} h={t.hm} />
          <p className="text-[#5E5E5E] md:leading-10 leading-relaxed">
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
        </div>
      </div>
    </section>
  )
}
