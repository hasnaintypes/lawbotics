import { APP_NAME } from "@workspace/ui/lib/config"
import { renderOgImage, OG_IMAGE_SIZE } from "@/lib/og-image"

export const runtime = "edge"
export const size = OG_IMAGE_SIZE
export const contentType = "image/png"

export default function Image() {
  return renderOgImage({
    eyebrow: `${APP_NAME} Platform`,
    title: "Playbook",
    subtitle: "The precedent and clause-preference library behind every suggestion.",
  })
}
