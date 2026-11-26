import PageShell, { pageMetadata } from "@/components/PageShell"

export const metadata = pageMetadata("ar")

export default function Layout({ children }: { children: React.ReactNode }) {
  return <PageShell locale="ar">{children}</PageShell>
}
