import type { Metadata } from "next"
import { FeaturePage } from "@/components/sections/feature-page"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Repository",
  description: "Centralize every signed and in-flight contract in one place, then ask it a question instead of searching folders.",
  path: "/platform/repository",
})

export default function RepositoryPage() {
  return (
    <FeaturePage
      title="Repository"
      description="Centralize every signed and in-flight contract in one place, then ask it a question instead of searching folders."
      sections={[
        {
          heading: "Every contract, one place",
          body: "Signed agreements, redlines in flight, and expired paper all live in a single searchable repository instead of scattered across email threads and shared drives.",
        },
        {
          heading: "Find it by asking",
          body: "Find every contract with a specific clause, counterparty, or renewal date by asking in plain language — no folder structure to remember.",
        },
      ]}
    />
  )
}
