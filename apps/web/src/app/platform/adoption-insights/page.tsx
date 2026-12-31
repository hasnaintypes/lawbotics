import type { Metadata } from "next"
import { FeaturePage } from "@/components/sections/feature-page"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Adoption Insights",
  description: "See who's using LawBotics, on what matters, across practice groups and offices.",
  path: "/platform/adoption-insights",
})

export default function AdoptionInsightsPage() {
  return (
    <FeaturePage
      title="Adoption Insights"
      description="See who's using LawBotics, on what matters, across practice groups and offices — benchmark rollout against comparable teams."
      sections={[
        {
          heading: "Rollout, visible",
          body: "Track usage by practice group, office, and individual attorney so you know where adoption is working and where it needs a nudge.",
        },
        {
          heading: "Benchmark against peers",
          body: "Compare your team's adoption curve against comparable legal teams to know if a slow start is normal or a signal to intervene.",
        },
      ]}
    />
  )
}
