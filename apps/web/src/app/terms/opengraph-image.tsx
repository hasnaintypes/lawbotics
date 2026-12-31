import { APP_NAME } from "@workspace/ui/lib/config"
import { renderOgImage, OG_IMAGE_SIZE } from "@/lib/og-image"

export const runtime = "edge"
export const size = OG_IMAGE_SIZE
export const contentType = "image/png"

export default function Image() {
  return renderOgImage({
    eyebrow: APP_NAME,
    title: "Terms of Service",
    subtitle: `The terms that govern your use of ${APP_NAME}.`,
  })
}
