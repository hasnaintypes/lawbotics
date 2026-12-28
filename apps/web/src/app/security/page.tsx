import type { Metadata } from "next"
import { APP_NAME } from "@workspace/ui/lib/config"
import { Container } from "@/components/sections/container"
import { Prose } from "@/components/blog/prose"
import { TableOfContents } from "@/components/blog/table-of-contents"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Security",
  description: `How ${APP_NAME} protects your data.`,
  path: "/security",
})

const LAST_UPDATED = "December 29, 2026"

export default function SecurityPage() {
  return (
    <>
      <Container className="pt-16 pb-10 sm:pt-24 sm:pb-16">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Trust
        </p>
        <h1 className="mt-3 text-balance font-serif text-6xl tracking-tight sm:text-7xl">
          Security
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">Last updated {LAST_UPDATED}</p>
      </Container>

      <Container className="pb-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <TableOfContents targetId="security-content" />
          </aside>

          <Prose id="security-content" className="max-w-none lg:col-span-9">
            <p className="rounded-lg border border-dashed border-border/60 bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
              This is placeholder text. Replace it with {APP_NAME}&apos;s actual security
              practices, reviewed by your security team, before going to production.
            </p>

            <h2>Overview</h2>
            <p>
              Legal teams trust {APP_NAME} with privileged and confidential work. Protecting that
              data is a condition of the product working at all. This page describes how we
              approach security across our infrastructure, application, and internal processes.
            </p>

            <h2>Encryption</h2>
            <p>
              Data is encrypted in transit using TLS 1.2 or higher, and at rest using
              industry-standard encryption. Encryption keys are managed separately from the data
              they protect and rotated on a regular schedule.
            </p>

            <h2>Access Controls</h2>
            <p>
              Access to customer data is restricted by role and granted on a least-privilege
              basis. Every matter and document carries its own permissioning, so privileged work
              stays visible only to the people a customer has explicitly granted access to.
            </p>

            <h2>Infrastructure</h2>
            <p>
              {APP_NAME} runs on infrastructure from major cloud providers, with network
              segmentation, logging, and monitoring in place to detect and respond to anomalous
              activity. Production environments are isolated from development and staging.
            </p>

            <h2>Compliance</h2>
            <p>
              We align our controls with recognized frameworks such as SOC 2 and periodically
              engage third parties to assess our security posture. Formal certifications and
              audit reports are available to customers under NDA upon request.
            </p>

            <h2>Data Retention &amp; Deletion</h2>
            <p>
              Customer data is retained for as long as an account remains active, or as required
              by contract. On request, or on account closure, data is deleted from production
              systems within a defined retention window.
            </p>

            <h2>Incident Response</h2>
            <p>
              We maintain an internal incident response process covering detection, containment,
              and customer notification. In the event of a confirmed security incident affecting
              customer data, affected customers are notified without undue delay.
            </p>

            <h2>Responsible Disclosure</h2>
            <p>
              If you believe you&apos;ve found a security vulnerability in {APP_NAME}, please
              report it to{" "}
              <a href="mailto:security@lawbotics.com">security@lawbotics.com</a>. We ask that you
              give us a reasonable window to investigate and remediate before any public
              disclosure.
            </p>

            <h2>Contact</h2>
            <p>
              Questions about our security practices can be directed to{" "}
              <a href="mailto:security@lawbotics.com">security@lawbotics.com</a>.
            </p>
          </Prose>
        </div>
      </Container>
    </>
  )
}
