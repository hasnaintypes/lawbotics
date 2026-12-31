import { APP_NAME } from "@workspace/ui/lib/config"
import { getPostBySlug } from "@/lib/blog/posts"
import { renderOgImage, OG_IMAGE_SIZE } from "@/lib/og-image"

export const size = OG_IMAGE_SIZE
export const contentType = "image/png"

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  return renderOgImage({
    eyebrow: `${APP_NAME} Blog`,
    title: post?.title ?? "Blog",
    subtitle: post?.description ?? APP_NAME,
  })
}
