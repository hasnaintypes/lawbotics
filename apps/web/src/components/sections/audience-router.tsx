import Link from "next/link"
import { Button } from "@workspace/ui/components/button"
import { Container } from "@/components/sections/container"

const PATHS = [
  {
    slug: "law-firms",
    title: "For Law Firms",
    body: "Run every client matter securely on one platform, with your lawyers and agents working from the same context.",
    cta: "Explore LawBotics for Law Firms",
  },
  {
    slug: "in-house",
    title: "For In-House",
    body: "Track every contract across your portfolio, keep outside counsel working in the same system, and let review agents handle the first pass.",
    cta: "Explore LawBotics for In-House Teams",
  },
]

export function AudienceRouter() {
  return (
    <section className="bg-background py-20">
      <Container className="flex flex-col gap-10">
        <div className="mx-auto flex max-w-xl flex-col items-center gap-3 text-center">
          <h2 className="text-foreground font-serif text-3xl sm:text-4xl">
            One Legal AI Platform for Law Firms and In-House Teams
          </h2>
          <p className="text-muted-foreground max-w-xl text-lg">
            Firms and in-house teams work the same matter from draft to signature, each side
            seeing only what they&apos;re cleared to see.
          </p>
        </div>

        <div className="group/row flex flex-col gap-3 overflow-hidden md:aspect-[2/1] md:flex-row">
          {PATHS.map((path) => (
            <Link
              key={path.title}
              href="/signup"
              className="group/card relative flex aspect-[3/4] flex-1 flex-col overflow-hidden rounded-lg transition-[flex-grow,opacity] duration-400 ease-in-out md:aspect-auto md:hover:grow-[1.4] md:group-hover/row:opacity-40 md:hover:opacity-100!"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://picsum.photos/seed/lawbotics-${path.slug}/1200/1000`}
                alt=""
                className="absolute inset-0 size-full object-cover"
              />
              <div className="absolute inset-0 bg-black/45" />
              <div className="relative flex flex-col gap-2 p-6">
                <h3 className="font-serif text-2xl text-white">{path.title}</h3>
                <p className="max-w-75 text-sm text-neutral-200">{path.body}</p>
                <Button
                  variant="outline"
                  className="mt-2 h-8 w-max border-white/40 bg-transparent px-3 text-sm text-white hover:bg-white/10 hover:text-white"
                  asChild
                >
                  <span>{path.cta}</span>
                </Button>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}
