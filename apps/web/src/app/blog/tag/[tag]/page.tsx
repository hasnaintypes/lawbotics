import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Container } from "@/components/sections/container"
import { PostCard } from "@/components/blog/post-card"
import { getAllTags } from "@/lib/blog/types"
import { getPostsByTag } from "@/lib/blog/posts"
import { pageMetadata } from "@/lib/metadata"

type Params = { tag: string }

export function generateStaticParams(): Array<Params> {
  return getAllTags().map((tag) => ({ tag: encodeURIComponent(tag) }))
}

export async function generateMetadata(
  { params }: { params: Promise<Params> },
): Promise<Metadata> {
  const { tag } = await params
  const decoded = decodeURIComponent(tag)
  return pageMetadata({
    title: `Posts tagged "${decoded}"`,
    description: `Articles tagged ${decoded}.`,
    path: `/blog/tag/${encodeURIComponent(decoded)}`,
  })
}

export default async function TagPage(
  { params }: { params: Promise<Params> },
) {
  const { tag } = await params
  const decoded = decodeURIComponent(tag)
  const posts = getPostsByTag(decoded)

  if (posts.length === 0) notFound()

  return (
    <>
      <Container className="pt-16 pb-10 sm:pt-24 sm:pb-16">
        <Link
          href="/blog"
          className="mb-8 inline-block text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          ← Back to blog
        </Link>
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Tag
        </p>
        <h1 className="mt-3 text-balance font-serif text-6xl tracking-tight sm:text-7xl">
          {decoded}
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
          {posts.length} {posts.length === 1 ? "post" : "posts"} tagged with {decoded}.
        </p>
      </Container>

      <Container className="pb-24">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </Container>
    </>
  )
}
