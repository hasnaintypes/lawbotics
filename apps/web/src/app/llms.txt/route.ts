import { APP_NAME } from "@workspace/ui/lib/config"
import { WEB_URL } from "@/lib/urls"

export const dynamic = "force-static"

function buildLlmsTxt() {
  const url = (path: string) => `${WEB_URL}${path}`

  return `# ${APP_NAME}

> ${APP_NAME} is the AI contract-review platform legal teams trust to catch risk, draft redlines, and move every matter forward faster.

## Product
- [Review Agents](${url("/platform/review-agents")}): Route each clause to a specialized AI reviewer and keep status visible across the whole matter.
- [Matters](${url("/platform/matters")}): Shared matter workspaces for in-house counsel, outside counsel, and business stakeholders, with permissioning that keeps privileged work walled off.
- [Repository](${url("/platform/repository")}): Centralize every signed and in-flight contract in one place, then ask it a question instead of searching folders.
- [Contract Intelligence](${url("/platform/contract-intelligence")}): Speed up routine reviews, sharpen redlines, and surface portfolio-wide risk trends.
- [Adoption Insights](${url("/platform/adoption-insights")}): See who's using ${APP_NAME}, on what matters, across practice groups and offices.
- [Playbook](${url("/platform/playbook")}): The precedent and clause-preference library behind every suggestion, kept current as your team's standards evolve.

## Resources
- [Blog](${url("/blog")}): Legal news, product updates, and insights.
- [Changelog](${url("/changelog")}): Public release notes.
- [Docs](${url("/docs")}): Product documentation.

## Legal
- [Privacy Policy](${url("/privacy")})
- [Terms of Use](${url("/terms")})
`
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600, s-maxage=3600",
    },
  })
}
