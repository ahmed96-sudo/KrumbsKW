import Image from "next/image"
import Link from "next/link"
import { Instagram as InstagramIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { INSTAGRAM_URL } from "@/lib/site"
import type { Content } from "@/lib/content"

const PHOTOS = ["/1stinsta.png", "/2ndinsta.png", "/3rdinsta.png", "/4thinsta.png", "/5thinsta.png"]

export default function Instagram({ t, font }: { t: Content["instagram"]; font: string }) {
  // Repeat the list so the CSS marquee loops seamlessly.
  const loop = [...PHOTOS, ...PHOTOS, ...PHOTOS.slice(0, 3)]

  return (
    <section className="mt-15 py-16 bg-[#ffc9d9]">
      <h2 className={cn(font, t.titleCls)}>{t.title}</h2>
      <div className="relative min-[1400px]:w-full md:max-[1400px]:w-350 w-full overflow-hidden">
        <div className={cn("flex gap-6 hover:[animation-play-state:paused]", t.anim)} style={{ width: "max-content" }}>
          {loop.map((src, i) => (
            <Link
              key={i}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 w-75 group cursor-pointer flex flex-col justify-center"
            >
              <div className="relative h-75 rounded-2xl overflow-hidden shadow-md">
                <Image
                  src={src}
                  alt="Instagram photo"
                  fill
                  sizes="300px"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <InstagramIcon className="w-15 h-15 text-white" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
