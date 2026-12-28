import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Separator } from "@workspace/ui/components/separator"
import { WEB_URL } from "@/lib/urls"
import { Container } from "@/components/sections/container"
import { AuthorBio } from "@/components/blog/author-bio"
import { PostCard } from "@/components/blog/post-card"
import { PostMeta } from "@/components/blog/post-meta"
import { Prose } from "@/components/blog/prose"
import { TableOfContents } from "@/components/blog/table-of-contents"
import { MdxRenderer } from "@/components/blog/mdx-renderer"
import {
  getAdjacentPosts,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/blog/posts"
import { allPosts } from "content-collections"
import type { Post } from "@/lib/blog/types"

type Params = { slug: string }

export function generateStaticParams(): Array<Params> {
  return allPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata(
  { params }: { params: Promise<Params> },
): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.description,
    authors: post.author ? [{ name: post.author.name }] : [],
    alternates: { canonical: post.url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updated,
      authors: post.author ? [post.author.name] : [],
      tags: post.tags,
      url: post.url,
      ...(post.cover ? { images: [{ url: post.cover, width: 1200, height: 630 }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  }
}

export default async function PostPage(
  { params }: { params: Promise<Params> },
) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const related = getRelatedPosts(slug, 3)
  const { prev, next } = getAdjacentPosts(slug)

  return (
    <Container className="mx-auto max-w-4xl py-16 sm:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            dateModified: post.updated ?? post.date,
            author: {
              "@type": "Person",
              name: post.author?.name,
            },
            url: `${WEB_URL}${post.url}`,
            ...(post.cover ? { image: post.cover } : {}),
          }),
        }}
      />

      <Link
        href="/blog"
        className="mb-12 inline-block text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        ← Back to blog
      </Link>

      {post.cover ? (
        <div className="relative mb-12 aspect-video w-full overflow-hidden border border-border/40">
          <Image
            src={post.cover}
            alt={post.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 1200px"
          />
        </div>
      ) : null}

      <header className="mb-16">
        <h1 className="text-balance font-serif text-5xl font-bold tracking-tighter sm:text-6xl lg:text-7xl">
          {post.title}
        </h1>
        <p className="mt-6 text-pretty text-lg text-muted-foreground">
          {post.description}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <PostMeta post={post} />
        </div>
      </header>

      <div className="lg:grid lg:grid-cols-[1fr_180px] lg:gap-16">
        <div className="min-w-0">
          <Prose id="article-prose">
            <MdxRenderer code={post.mdxCode} />
          </Prose>
        </div>
        <aside className="hidden lg:block">
          <TableOfContents targetId="article-prose" />
        </aside>
      </div>

      <AuthorBio authors={post.authors} />

      {(prev || next) && (
        <>
          <Separator className="my-12" />
          <nav className="flex items-start justify-between gap-4" aria-label="Post navigation">
            {prev ? (
              <Link
                href={prev.url}
                className="group flex flex-col gap-1 text-muted-foreground transition-colors hover:text-foreground"
              >
                <span className="text-xs">← Previous</span>
                <span className="text-sm font-medium text-foreground/90 group-hover:text-foreground">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={next.url}
                className="group flex flex-col items-end gap-1 text-right text-muted-foreground transition-colors hover:text-foreground"
              >
                <span className="text-xs">Next →</span>
                <span className="text-sm font-medium text-foreground/90 group-hover:text-foreground">
                  {next.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </>
      )}

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 font-serif text-3xl font-semibold tracking-tight">
            Related reading
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r: Post) => (
              <PostCard key={r.slug} post={r} />
            ))}
          </div>
        </section>
      )}
    </Container>
  )
}
