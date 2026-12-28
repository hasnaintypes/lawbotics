import type { Metadata } from "next"
import { Container } from "@/components/sections/container"
import { PostCard } from "@/components/blog/post-card"
import { SearchDialog } from "@/components/blog/search-dialog"
import { getAllPosts } from "@/lib/blog/posts"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Blog",
    description: "Legal news, product updates, and insights.",
    path: "/blog",
  }),
  alternates: {
    canonical: "/blog",
    types: {
      "application/rss+xml": "/blog/feed.xml",
    },
  },
}

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <>
      <Container className="pt-16 pb-10 sm:pt-24 sm:pb-16">
        <div className="flex items-start justify-between gap-4">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Blog
          </p>
          <SearchDialog className="h-9" />
        </div>
        <h1 className="mt-3 max-w-3xl text-balance font-serif text-6xl tracking-tight sm:text-7xl">
          News and updates about LawBotics
        </h1>
      </Container>

      <Container className="pb-24">
        {posts.length === 0 ? (
          <div className="mx-auto max-w-3xl border border-dashed border-border/60 px-6 py-16 text-center">
            <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
              No posts yet
            </p>
            <p className="mt-3 max-w-md text-pretty text-base text-muted-foreground">
              Check back soon for new posts.
            </p>
          </div>
        ) : (
          <div className="mx-auto max-w-3xl divide-y divide-border/40">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} variant="row" />
            ))}
          </div>
        )}
      </Container>
    </>
  )
}
