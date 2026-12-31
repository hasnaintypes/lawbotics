import { Container } from "@/components/sections/container"

const STATS = [
  { label: "Average hours saved per month", value: "20+" },
  { label: "Clauses reviewed to date", value: "1,200,000+" },
  { label: "Legal and procurement teams using LawBotics", value: "150+" },
  { label: "Risk flags caught before signature", value: "40,000+" },
]

export function Stats() {
  return (
    <section className="bg-foreground text-background py-20">
      <div data-dark-boundary aria-hidden="true" />
      <Container>
        <h3 className="mb-10 max-w-md font-serif text-3xl text-balance sm:text-4xl">
          LawBotics by the Numbers
        </h3>
        <div className="flex flex-col">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="border-background/20 flex flex-col items-start justify-between gap-2 border-t py-6 sm:flex-row sm:items-center last:border-b"
            >
              <p className="text-lg">{stat.label}</p>
              <p className="font-serif text-5xl sm:text-6xl">{stat.value}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
