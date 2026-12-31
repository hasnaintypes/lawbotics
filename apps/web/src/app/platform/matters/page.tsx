import type { Metadata } from "next"
import { FeaturePage } from "@/components/sections/feature-page"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Matters",
  description: "Shared matter workspaces for in-house counsel, outside counsel, and business stakeholders.",
  path: "/platform/matters",
})

export default function MattersPage() {
  return (
    <FeaturePage
      title="Matters"
      description="Shared matter workspaces for in-house counsel, outside counsel, and business stakeholders, with permissioning that keeps privileged work walled off."
      sections={[
        {
          heading: "One workspace, every stakeholder",
          body: "Invite outside counsel and business partners into the same matter without giving up control over what each party can see.",
        },
        {
          heading: "Privilege-aware permissioning",
          body: "Work product stays walled off by default. Access is granted deliberately, matter by matter and role by role.",
        },
      ]}
    />
  )
}
