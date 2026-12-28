import type { Metadata } from "next"
import { APP_NAME } from "@workspace/ui/lib/config"
import { FeaturePage } from "@/components/sections/feature-page"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Mission",
  description: `Why we're building ${APP_NAME}.`,
  path: "/mission",
})

export default function MissionPage() {
  return (
    <FeaturePage
      eyebrow="Company"
      title="Our mission"
      description={`Legal teams spend too much of their best judgment re-reading paper that's already been reviewed a hundred times. ${APP_NAME} exists to give that time back.`}
      sections={[
        {
          heading: "Why we started",
          body: "We watched legal teams drown in redlines that were 90% boilerplate and 10% the thing that actually mattered — and the 10% was getting missed because no one had time to look for it. The tools hadn't caught up to how much paper modern legal teams actually move.",
        },
        {
          heading: "What we believe",
          body: "AI should do the reading no one wants to do. The judgment stays with the lawyer trained to make the call. We build tools that triage, surface, and organize what a human needs to decide.",
        },
        {
          heading: "Where we're headed",
          body: "Every legal team, in-house or outside counsel, should be able to see their whole portfolio of matters at once. That's the product we're building toward.",
        },
      ]}
    />
  )
}
