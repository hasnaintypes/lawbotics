import { APP_NAME, APP_CONFIG } from "@workspace/ui/lib/config"
import { renderOgImage, OG_IMAGE_SIZE } from "@/lib/og-image"

export const runtime = "edge"
export const size = OG_IMAGE_SIZE
export const contentType = "image/png"

export default function Image() {
  return renderOgImage({
    eyebrow: APP_NAME,
    title: APP_NAME,
    subtitle: APP_CONFIG.description,
  })
}
