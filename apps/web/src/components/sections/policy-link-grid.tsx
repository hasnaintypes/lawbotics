// The reference section lists Harvey's actual third-party compliance
// certifications (SOC 2, ISO 27001, FedRAMP, etc.) with links to the
// certifying bodies. Claiming those for LawBotics without knowing whether
// it actually holds them would be a false compliance claim, so this lists
// security practices instead. Swap in real certification badges + links
// once LawBotics actually holds them.
import { Container } from "@/components/sections/container"

const SECURITY_PRACTICES = [
  "Encryption in transit and at rest",
  "Role-based access control",
  "Full audit log on every document",
  "SSO and SCIM provisioning",
  "Configurable data retention",
  "Per-matter data isolation",
]

export function PolicyLinkGrid() {
  return (
    <section className="bg-foreground text-background py-20">
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-10">
        <div className="flex flex-col items-start gap-4 lg:col-span-4">
          <div className="flex flex-col gap-2">
            <h2 className="font-serif text-2xl">Built for Legal, Approved by IT</h2>
            <p className="text-background/70">
              The controls your security review will ask about, already turned on by default.
            </p>
          </div>
        </div>

        <ul className="list-none lg:col-span-5 lg:col-start-6">
          {SECURITY_PRACTICES.map((practice) => (
            <li key={practice} className="border-background/20 border-b">
              <div className="flex items-center justify-between gap-5 py-5">
                <span className="font-medium">{practice}</span>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
