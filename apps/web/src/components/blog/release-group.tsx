import Link from "next/link"
import { cn } from "@workspace/ui/lib/utils"
import type { Release, ReleaseGroup } from "@/lib/blog/types"
import { RELEASE_CATEGORY_LABELS } from "@/lib/blog/types"

function ReleaseRow({ release }: { release: Release }) {
  return (
    <article className="border-b border-border/40 py-10 last:border-b-0">
      <div className="flex flex-wrap items-baseline gap-x-3 text-xs text-muted-foreground">
        <span className="font-mono">v{release.version}</span>
        <time dateTime={release.date}>{release.date}</time>
        {release.categories.length > 0 && (
          <span>{release.categories.map((cat) => RELEASE_CATEGORY_LABELS[cat]).join(", ")}</span>
        )}
      </div>
      <h3 className="mt-2 font-serif text-2xl font-semibold tracking-tight">
        <Link href={release.url} className="transition-colors hover:text-foreground/70">
          {release.title}
        </Link>
      </h3>
      {release.description ? (
        <p className="mt-2 text-base leading-relaxed text-pretty text-muted-foreground">
          {release.description}
        </p>
      ) : null}
    </article>
  )
}

export function ReleaseGroupView({
  group,
  isFirst = false,
}: {
  group: ReleaseGroup
  isFirst?: boolean
}) {
  return (
    <section className={cn(!isFirst && "mt-12")}>
      <h2 className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
        v{group.label}.x
      </h2>
      <div className="mt-2">
        {group.releases.map((release) => (
          <ReleaseRow key={release.slug} release={release} />
        ))}
      </div>
    </section>
  )
}
