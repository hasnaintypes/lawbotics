import { APP_NAME } from "@workspace/ui/lib/config"
import { renderOgImage, OG_IMAGE_SIZE } from "@/lib/og-image"

export const runtime = "edge"
export const size = OG_IMAGE_SIZE
export const contentType = "image/png"

export default function Image() {
  return renderOgImage({
    eyebrow: `${APP_NAME} Platform`,
    title: "Adoption Insights",
    subtitle: "See who's using LawBotics, on what matters, across practice groups and offices.",
  })
}
