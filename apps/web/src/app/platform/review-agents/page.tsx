import type { Metadata } from "next"
import { FeaturePage } from "@/components/sections/feature-page"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Review Agents",
  description: "Route each clause to a specialized AI reviewer and keep status visible across the whole matter.",
  path: "/platform/review-agents",
})

export default function ReviewAgentsPage() {
  return (
    <FeaturePage
      title="Review Agents"
      description="Route each clause to a specialized AI reviewer and keep status visible across the whole matter."
      sections={[
        {
          heading: "Specialized by clause type",
          body: "Indemnification, liability caps, IP assignment, and data protection clauses each get reviewed by an agent trained on that specific risk area.",
        },
        {
          heading: "Status your whole team can see",
          body: "Every clause shows its review state — flagged, accepted, or needs counsel — so nothing stalls in someone's inbox waiting on a status update.",
        },
      ]}
    />
  )
}
