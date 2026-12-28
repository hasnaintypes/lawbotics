import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { allAuthors, allPosts } from "content-collections"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { Container } from "@/components/sections/container"
import { PostCard } from "@/components/blog/post-card"
import { AvatarNextImage } from "@/components/blog/avatar-image"
import { pageMetadata } from "@/lib/metadata"

type Params = { handle: string }

export function generateStaticParams(): Array<Params> {
  return allAuthors.map((author) => ({ handle: author.handle }))
}

export async function generateMetadata(
  { params }: { params: Promise<Params> },
): Promise<Metadata> {
  const { handle } = await params
  const author = allAuthors.find((a) => a.handle === handle)
  if (!author) return {}
  return pageMetadata({
    title: author.name,
    description: author.bio ?? `Articles by ${author.name}.`,
    path: `/blog/author/${encodeURIComponent(handle)}`,
  })
}

export default async function AuthorPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { handle } = await params
  const author = allAuthors.find((a) => a.handle === handle)
  if (!author) notFound()

  const posts = allPosts
    .filter((p) => p.authors.some((a) => a.handle === handle))
    .sort((a, b) => b.date.localeCompare(a.date))

  const initials = author.name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase()

  return (
    <>
      <Container className="pt-16 pb-10 sm:pt-24 sm:pb-16">
        <Link
          href="/blog"
          className="mb-8 inline-block text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          ← Back to blog
        </Link>

        <div className="flex items-center gap-3">
          <Avatar className="size-8 shrink-0 overflow-hidden rounded-full">
            {author.avatar ? (
              <AvatarNextImage src={author.avatar} alt={author.name} />
            ) : null}
            <AvatarFallback className="text-xs font-semibold">
              {initials || author.name[0]}
            </AvatarFallback>
          </Avatar>
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Author
          </p>
        </div>
        <h1 className="mt-3 text-balance font-serif text-6xl tracking-tight sm:text-7xl">
          {author.name}
        </h1>

        {author.bio ? (
          <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
            {author.bio}
          </p>
        ) : null}
        <p className="mt-4 text-sm text-muted-foreground">
          {posts.length} {posts.length === 1 ? "post" : "posts"}
        </p>
      </Container>

      <Container className="pb-24">
        {posts.length === 0 ? (
          <p className="text-muted-foreground">No articles yet.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </Container>
    </>
  )
}
