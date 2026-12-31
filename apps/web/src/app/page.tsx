import type { Metadata } from "next"
import { APP_NAME } from "@workspace/ui/lib/config"
import { Hero } from "@/components/sections/hero"
import { AudienceRouter } from "@/components/sections/audience-router"
import { CenteredMediaHero } from "@/components/sections/centered-media-hero"
import { ProductInnovation } from "@/components/sections/product-innovation"
import { Stats } from "@/components/sections/stats"
import { PolicyLinkGrid } from "@/components/sections/policy-link-grid"
import { pageMetadata } from "@/lib/metadata"

const HOME_TITLE = `${APP_NAME} | AI for Legal Professionals`

export const metadata: Metadata = {
  ...pageMetadata({
    title: HOME_TITLE,
    description:
      "The AI contract-review platform legal teams trust to catch risk, draft redlines, and move every matter forward faster.",
    path: "/",
  }),
  title: { absolute: HOME_TITLE },
}

export default function Page() {
  return (
    <>
      <Hero />
      <AudienceRouter />
      <CenteredMediaHero />
      <ProductInnovation />
      <Stats />
      <PolicyLinkGrid />
    </>
  )
}
