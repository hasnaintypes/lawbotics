import { APP_NAME } from "@workspace/ui/lib/config"
import { getReleaseBySlug } from "@/lib/blog/releases"
import { renderOgImage, OG_IMAGE_SIZE } from "@/lib/og-image"

export const size = OG_IMAGE_SIZE
export const contentType = "image/png"

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const release = getReleaseBySlug(slug)

  return renderOgImage({
    eyebrow: `${APP_NAME} Changelog`,
    title: release ? `v${release.version} — ${release.title}` : "Changelog",
    ...(release?.description ? { subtitle: release.description } : {}),
  })
}
