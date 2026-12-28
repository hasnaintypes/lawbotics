"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"
import { Container } from "@/components/sections/container"

const FEATURES = [
  {
    name: "Review Agents",
    slug: "review-agents",
    body: "Route each clause to a specialized AI reviewer and keep status visible across the whole matter.",
  },
  {
    name: "Matters",
    slug: "matters",
    body: "Shared matter workspaces for in-house counsel, outside counsel, and business stakeholders, with permissioning that keeps privileged work walled off.",
  },
  {
    name: "Repository",
    slug: "repository",
    body: "Centralize every signed and in-flight contract in one place, then ask it a question instead of searching folders.",
  },
  {
    name: "Contract Intelligence",
    slug: "contract-intelligence",
    body: "Speed up routine reviews, sharpen redlines, and surface portfolio-wide risk trends.",
  },
  {
    name: "Adoption Insights",
    slug: "adoption-insights",
    body: "See who's using LawBotics, on what matters, across practice groups and offices — benchmark rollout against comparable teams.",
  },
  {
    name: "Playbook",
    slug: "playbook",
    body: "The precedent and clause-preference library behind every suggestion, kept current as your team's standards evolve.",
  },
] as const

// Reference shows a real product screenshot per feature here — replaced with
// a dummy image; swap in an actual LawBotics UI screenshot per feature.
function MediaPlaceholder({ slug, label, className }: { slug: string; label: string; className?: string }) {
  return (
    <div className={cn("relative aspect-[4/3] w-full overflow-hidden rounded-lg", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://picsum.photos/seed/lawbotics-${slug}/1200/900`}
        alt={`${label} screenshot`}
        className="size-full object-cover"
      />
    </div>
  )
}

function FeatureAccordionRow({
  feature,
  isOpen,
  onToggle,
}: {
  feature: (typeof FEATURES)[number]
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div className={cn("relative border-t transition-colors", isOpen ? "border-t-2 border-foreground" : "border-border")}>
      <Button
        type="button"
        variant="ghost"
        aria-expanded={isOpen}
        onClick={onToggle}
        className="h-auto w-full justify-start rounded-none border-0 bg-transparent px-0 py-6 text-left shadow-none hover:bg-transparent aria-expanded:bg-transparent"
      >
        <h3 className={cn("text-xl font-medium transition-colors", isOpen ? "text-foreground" : "text-muted-foreground")}>
          {feature.name}
        </h3>
      </Button>
      <div
        className="grid transition-[grid-template-rows] duration-300 ease-in-out"
        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div className="flex w-3/4 flex-col gap-2 pb-6">
            <p className="text-base text-muted-foreground">{feature.body}</p>
            <Link href={`/platform/${feature.slug}`} className="text-foreground text-sm font-medium underline-offset-4 hover:underline">
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ProductInnovation() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % FEATURES.length)
    }, 5000)
    return () => clearInterval(id)
  }, [active])

  return (
    <section className="bg-background pt-16 pb-12 text-foreground sm:pt-24">
      <Container>
        <h2 className="mb-10 max-w-xl font-serif text-3xl text-balance sm:text-4xl">
          Everything Legal Teams Need, From First Draft to Signed Contract
        </h2>

        {/* Mobile: stacked, non-interactive */}
        <div className="flex flex-col gap-8 md:hidden">
          {FEATURES.map((feature) => (
            <div key={feature.name} className="flex flex-col gap-3 border-t-2 border-foreground pt-4">
              <h3 className="text-lg font-medium">{feature.name}</h3>
              <p className="text-base text-muted-foreground">{feature.body}</p>
              <MediaPlaceholder slug={feature.slug} label={feature.name} />
            </div>
          ))}
        </div>

        {/* Desktop: accordion + crossfading media panel */}
        <div className="hidden gap-10 md:grid md:grid-cols-2">
          <div className="border-b border-border">
            {FEATURES.map((feature, i) => (
              <FeatureAccordionRow
                key={feature.name}
                feature={feature}
                isOpen={active === i}
                onToggle={() => setActive(i)}
              />
            ))}
          </div>
          <div className="relative w-full">
            {FEATURES.map((feature, i) => (
              <div
                key={feature.name}
                className={cn(
                  "inset-0 h-full transition-opacity duration-500 ease-in-out",
                  i === active ? "relative z-10 opacity-100" : "absolute z-0 opacity-0",
                )}
              >
                <MediaPlaceholder slug={feature.slug} label={feature.name} className="h-full" />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
