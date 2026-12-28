import Link from "next/link"
import { Container } from "@/components/sections/container"

export function FeaturePage({
  eyebrow = "Platform",
  title,
  description,
  sections,
}: {
  eyebrow?: string
  title: string
  description: string
  sections: { heading: string; body: string }[]
}) {
  return (
    <>
      <Container className="pt-16 pb-10 sm:pt-24 sm:pb-16">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl text-balance font-serif text-6xl tracking-tight sm:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
          {description}
        </p>
      </Container>

      <Container className="pb-24">
        <div className="mx-auto max-w-3xl space-y-16">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-3xl font-semibold tracking-tight">
                {section.heading}
              </h2>
              <p className="mt-4 text-pretty text-lg leading-8 text-muted-foreground">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <div className="mx-auto mt-20 max-w-3xl border-t border-border/40 pt-10">
          <p className="text-pretty text-lg">
            Ready to see {title} in action?{" "}
            <Link
              href="/signup"
              className="underline underline-offset-4 hover:text-foreground"
            >
              Start your free trial
            </Link>
            .
          </p>
        </div>
      </Container>
    </>
  )
}
