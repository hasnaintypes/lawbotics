import Link from "next/link"
import { Button } from "@workspace/ui/components/button"
import { Container } from "@/components/sections/container"

export function CenteredMediaHero() {
  return (
    <section className="bg-background py-24">
      <Container className="flex max-w-4xl flex-col items-center gap-8 text-center">
        <span className="bg-foreground text-background rounded-full px-3 py-1 text-xs font-medium uppercase">
          New
        </span>
        <div className="flex flex-col items-center gap-4">
          <h2 className="text-foreground font-serif text-5xl text-balance sm:text-6xl lg:text-7xl">
            Introducing Clause Intelligence
          </h2>
          <p className="text-muted-foreground max-w-xl text-lg text-pretty">
            LawBotics now learns your team&apos;s playbook from every contract you&apos;ve ever
            negotiated, so redlines start from precedent instead of a blank page.
          </p>
        </div>
        <Button size="lg" asChild className="h-12 rounded-none px-5">
          <Link href="/signup">Start your free trial</Link>
        </Button>
      </Container>

      {/* Reference has an autoplaying product demo video here (Harvey's own
          hosted asset) — dummy placeholder image until a real LawBotics
          product demo clip is in. */}
      <Container className="mt-12">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://picsum.photos/seed/lawbotics-clause-intelligence/1600/900"
          alt="LawBotics Clause Intelligence preview"
          className="aspect-video w-full rounded-lg object-cover"
        />
      </Container>
    </section>
  )
}
