import type { Metadata } from "next"
import { APP_NAME } from "@workspace/ui/lib/config"
import { Container } from "@/components/sections/container"
import { Prose } from "@/components/blog/prose"
import { TableOfContents } from "@/components/blog/table-of-contents"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description: `The terms that govern your use of ${APP_NAME}.`,
  path: "/terms",
  noIndex: true,
})

const LAST_UPDATED = "December 28, 2026"

export default function TermsPage() {
  return (
    <>
      <Container className="pt-16 pb-10 sm:pt-24 sm:pb-16">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Legal</p>
        <h1 className="mt-3 text-balance font-serif text-6xl tracking-tight sm:text-7xl">
          Terms of Service
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">Last updated {LAST_UPDATED}</p>
      </Container>

      <Container className="pb-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <TableOfContents targetId="terms-content" />
          </aside>

          <Prose id="terms-content" className="max-w-none lg:col-span-9">
            <p className="rounded-lg border border-dashed border-border/60 bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
              This is placeholder text. Replace it with {APP_NAME}&apos;s actual terms of
              service, reviewed by counsel, before going to production.
            </p>

            <h2>Acceptance of Terms</h2>
            <p>
              By accessing or using {APP_NAME}
              {" "}(the &ldquo;Service&rdquo;), you agree to be bound
              by these Terms of Service and to comply with all applicable laws and regulations.
              If you do not agree, do not use the Service.
            </p>

            <h2>Use of the Service</h2>
            <p>
              You may use the Service only for lawful purposes and in accordance with these
              Terms. You agree not to use the Service in any way that violates any applicable
              law or regulation, infringes anyone&apos;s rights, or interferes with the
              Service&apos;s operation.
            </p>

            <h2>Accounts</h2>
            <p>
              You are responsible for maintaining the confidentiality of your account
              credentials and for all activity that occurs under your account. Notify us
              immediately of any unauthorized use.
            </p>

            <h2>Intellectual Property</h2>
            <p>
              The Service and its original content, features, and functionality are owned by{" "}
              {APP_NAME} and are protected by copyright, trademark, and other intellectual
              property laws.
            </p>

            <h2>Termination</h2>
            <p>
              We may suspend or terminate your access to the Service at any time, with or
              without cause or notice, including for conduct that we believe violates these
              Terms.
            </p>

            <h2>Disclaimer</h2>
            <p>
              The Service is provided &ldquo;as is&rdquo; without warranties of any kind, either
              express or implied, including warranties of merchantability, fitness for a
              particular purpose, or non-infringement.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, {APP_NAME} shall not be liable for any
              indirect, incidental, special, consequential, or punitive damages arising out of
              your use of the Service.
            </p>

            <h2>Changes to These Terms</h2>
            <p>
              We may update these Terms from time to time. We will post the updated version here
              and revise the date at the top of this page.
            </p>

            <h2>Contact</h2>
            <p>
              If you have questions about these Terms, please contact us at{" "}
              <a href="mailto:terms@example.com">terms@example.com</a>.
            </p>
          </Prose>
        </div>
      </Container>
    </>
  )
}
