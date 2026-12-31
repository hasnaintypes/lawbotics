import type { Metadata } from "next"
import { FeaturePage } from "@/components/sections/feature-page"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Contract Intelligence",
  description: "Speed up routine reviews, sharpen redlines, and surface portfolio-wide risk trends.",
  path: "/platform/contract-intelligence",
})

export default function ContractIntelligencePage() {
  return (
    <FeaturePage
      title="Contract Intelligence"
      description="Speed up routine reviews, sharpen redlines, and surface portfolio-wide risk trends."
      sections={[
        {
          heading: "Faster first pass",
          body: "Routine reviews that used to take an afternoon come back marked up in minutes, freeing your team to spend its time on the judgment calls only they can make.",
        },
        {
          heading: "Portfolio-wide risk signal",
          body: "See which clauses are drifting from your standard language across every active matter in your portfolio.",
        },
      ]}
    />
  )
}
