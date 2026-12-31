import Link from "next/link"
import { Button } from "@workspace/ui/components/button"
import { Container } from "@/components/sections/container"

export function Hero() {
  return (
    <section className="bg-background pt-12 sm:pt-20">
      <Container className="grid grid-cols-1 gap-x-5 gap-y-6 lg:grid-cols-12">
        <h1 className="text-foreground font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl lg:col-span-5 lg:text-7xl">
          Catch Risk Before It Reaches Signature
        </h1>
        <div className="flex flex-col items-start gap-6 lg:col-span-4 lg:col-start-7 lg:self-end">
          <p className="text-muted-foreground max-w-[32rem] text-lg text-pretty">
            LawBotics is the AI contract-review platform legal teams trust to catch risk, draft
            redlines, and move every matter forward faster.
          </p>
          <Button size="lg" asChild className="h-12 rounded-none px-5">
            <Link href="/signup">Start your free trial</Link>
          </Button>
        </div>
      </Container>

      {/* Reference has a real product screenshot here (Harvey's own UI,
          their own Sanity-hosted asset) — dummy placeholder image until a
          real LawBotics product screenshot/dashboard preview is in. */}
      <Container className="mt-12">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://picsum.photos/seed/lawbotics-hero/1648/898"
          alt="LawBotics product preview"
          className="aspect-[1648/898] w-full rounded-lg object-cover"
        />
      </Container>
    </section>
  )
}
