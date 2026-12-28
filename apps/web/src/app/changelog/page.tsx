import type { Metadata } from "next"
import { APP_NAME } from "@workspace/ui/lib/config"
import { Container } from "@/components/sections/container"
import { ReleaseGroupView } from "@/components/blog/release-group"
import { getAllReleases } from "@/lib/blog/releases"
import { groupReleasesByMinor } from "@/lib/blog/types"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Changelog",
    description: "Public release notes. Subscribe via RSS.",
    path: "/changelog",
  }),
  alternates: {
    canonical: "/changelog",
    types: {
      "application/rss+xml": "/changelog/feed.xml",
    },
  },
}

export default function ChangelogPage() {
  const releases = getAllReleases()
  const groups = groupReleasesByMinor(releases)

  return (
    <>
      <Container className="pt-16 pb-10 sm:pt-24 sm:pb-16">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Changelog
        </p>
        <h1 className="mt-3 text-balance font-serif text-6xl tracking-tight sm:text-7xl">
          What&apos;s new in {APP_NAME}
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
          Public release notes. Subscribe via{" "}
          <a
            href="/changelog/feed.xml"
            className="underline underline-offset-4 hover:text-foreground"
          >
            RSS
          </a>
          .
        </p>
      </Container>

      <Container className="pb-24">
        <div className="mx-auto max-w-3xl">
          {releases.length === 0 ? (
            <p className="text-muted-foreground">No releases yet.</p>
          ) : (
            <div>
              {groups.map((group, i) => (
                <ReleaseGroupView key={group.label} group={group} isFirst={i === 0} />
              ))}
            </div>
          )}
        </div>
      </Container>
    </>
  )
}
