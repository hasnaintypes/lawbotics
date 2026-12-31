import type { Metadata } from "next"
import { FeaturePage } from "@/components/sections/feature-page"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Playbook",
  description: "The precedent and clause-preference library behind every suggestion, kept current as your team's standards evolve.",
  path: "/platform/playbook",
})

export default function PlaybookPage() {
  return (
    <FeaturePage
      title="Playbook"
      description="The precedent and clause-preference library behind every suggestion, kept current as your team's standards evolve."
      sections={[
        {
          heading: "Codify it once",
          body: "Write down your team's position on indemnification caps, governing law, and liability once — every reviewer applies it consistently after that.",
        },
        {
          heading: "Stays current",
          body: "Update a clause preference and every future review reflects it immediately, without re-training or re-briefing anyone.",
        },
      ]}
    />
  )
}
