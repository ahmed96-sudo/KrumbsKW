import { cn } from "@/lib/utils"
import type { Head } from "@/lib/content"

/** Heading/paragraph with an inline rotated "sticker" badge. */
export default function Rich({ as: Tag = "h2", font, h }: { as?: "h1" | "h2" | "p"; font: string; h: Head }) {
  const badge = <span className={h.badgeCls}>{h.badge}</span>
  return (
    <Tag className={cn(font, h.cls)}>
      {h.pre}
      {!h.badgeLast && badge}
      {h.post}
      {h.br && (
        <>
          <br />
          {h.br}
        </>
      )}
      {h.badgeLast && badge}
    </Tag>
  )
}
