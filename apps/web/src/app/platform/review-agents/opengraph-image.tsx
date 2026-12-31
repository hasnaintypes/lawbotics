import { APP_NAME } from "@workspace/ui/lib/config"
import { renderOgImage, OG_IMAGE_SIZE } from "@/lib/og-image"

export const runtime = "edge"
export const size = OG_IMAGE_SIZE
export const contentType = "image/png"

export default function Image() {
  return renderOgImage({
    eyebrow: `${APP_NAME} Platform`,
    title: "Review Agents",
    subtitle: "Route each clause to a specialized AI reviewer and keep status visible across the whole matter.",
  })
}
