import type { Release } from "@/lib/blog/types"
import { RELEASE_CATEGORY_LABELS } from "@/lib/blog/types"

export function ReleaseMeta({ release }: { release: Release }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
      <span className="font-mono text-xs text-foreground/80">v{release.version}</span>
      <span aria-hidden="true">·</span>
      <time dateTime={release.date}>{release.date}</time>
      {release.categories.length > 0 && (
        <>
          <span aria-hidden="true">·</span>
          <span>{release.categories.map((cat) => RELEASE_CATEGORY_LABELS[cat]).join(", ")}</span>
        </>
      )}
    </div>
  )
}
