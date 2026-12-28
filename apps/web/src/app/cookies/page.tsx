import type { Metadata } from "next"
import { CookiePolicy } from "@workspace/cookies"
import { APP_NAME } from "@workspace/ui/lib/config"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Cookie Policy",
  description: `How ${APP_NAME} uses cookies.`,
  path: "/cookies",
  noIndex: true,
})

export default function CookiesPage() {
  return <CookiePolicy />
}
