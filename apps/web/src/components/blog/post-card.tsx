import Image from "next/image"
import Link from "next/link"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { cn } from "@workspace/ui/lib/utils"
import type { Post } from "@/lib/blog/types"
import { AvatarNextImage } from "./avatar-image"

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
]

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number)
  return `${String(d).padStart(2, "0")} ${MONTHS[(m ?? 1) - 1]}, ${y}`
}

export function PostCard({
  post,
  className,
  variant = "card",
}: {
  post: Post
  className?: string
  variant?: "card" | "row"
}) {
  const authors = post.authors?.length ? post.authors : post.author ? [post.author] : []
  const author = authors[0]
  const fallback = author?.name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase()

  const authorByline = author ? (
    <span className="inline-flex min-w-0 items-center gap-2 text-sm text-muted-foreground">
      <Avatar className="size-6 shrink-0 overflow-hidden rounded-full">
        {author.avatar ? <AvatarNextImage src={author.avatar} alt={author.name} /> : null}
        <AvatarFallback className="bg-muted text-[10px] text-foreground">
          {fallback || author.name[0]}
        </AvatarFallback>
      </Avatar>
      <span className="truncate">{author.name}</span>
    </span>
  ) : null

  if (variant === "row") {
    return (
      <Link href={post.url} className={cn("group block py-10", className)}>
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          {post.tags[0] ? (
            <span className="font-medium tracking-wide text-foreground/80 uppercase">
              {post.tags[0]}
            </span>
          ) : null}
          <span aria-hidden="true">·</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </div>
        <h3 className="mt-3 text-balance font-serif text-3xl leading-snug font-semibold tracking-tight text-foreground transition-colors group-hover:text-foreground/70 sm:text-4xl">
          {post.title}
        </h3>
        <p className="mt-3 max-w-2xl text-pretty text-base text-muted-foreground">
          {post.description}
        </p>
        {authorByline ? <div className="mt-5">{authorByline}</div> : null}
        {post.cover ? (
          <div className="relative mt-6 aspect-[21/9] w-full overflow-hidden border border-border/40">
            <Image
              src={post.cover}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 900px"
            />
          </div>
        ) : null}
      </Link>
    )
  }

  return (
    <Link
      href={post.url}
      className={cn(
        "group flex flex-col gap-6 px-6 py-10 transition-colors hover:bg-muted/40 sm:px-8 sm:py-14",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 text-sm">
        {author ? (
          <span className="inline-flex min-w-0 items-center gap-2 text-muted-foreground">
            <Avatar className="size-5 shrink-0 overflow-hidden rounded-full">
              {author.avatar ? <AvatarNextImage src={author.avatar} alt={author.name} /> : null}
              <AvatarFallback className="bg-muted text-[10px] text-foreground">
                {fallback || author.name[0]}
              </AvatarFallback>
            </Avatar>
            <span className="truncate">{author.name}</span>
          </span>
        ) : (
          <span />
        )}
        <span className="shrink-0 text-muted-foreground">
          {formatDate(post.date)}
          {post.tags[0] ? (
            <>
              {" / "}
              <span className="font-medium text-foreground/80">{post.tags[0]}</span>
            </>
          ) : null}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-balance font-serif text-2xl leading-snug tracking-tight text-foreground transition-colors group-hover:text-foreground/70">
          {post.title}
        </h3>
        <p className="line-clamp-2 text-pretty text-sm text-muted-foreground">
          {post.description}
        </p>
      </div>
    </Link>
  )
}
