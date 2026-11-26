import PageShell, { pageMetadata } from "@/components/PageShell"

export const metadata = pageMetadata("en")

export default function Layout({ children }: { children: React.ReactNode }) {
  return <PageShell locale="en">{children}</PageShell>
}
