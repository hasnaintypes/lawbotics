import type { Metadata } from "next"
import { APP_NAME } from "@workspace/ui/lib/config"
import { Container } from "@/components/sections/container"
import { Prose } from "@/components/blog/prose"
import { TableOfContents } from "@/components/blog/table-of-contents"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${APP_NAME} collects, uses, and protects your data.`,
  path: "/privacy",
  noIndex: true,
})

const LAST_UPDATED = "December 28, 2026"

export default function PrivacyPage() {
  return (
    <>
      <Container className="pt-16 pb-10 sm:pt-24 sm:pb-16">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Legal</p>
        <h1 className="mt-3 text-balance font-serif text-6xl tracking-tight sm:text-7xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">Last updated {LAST_UPDATED}</p>
      </Container>

      <Container className="pb-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <TableOfContents targetId="privacy-content" />
          </aside>

          <Prose id="privacy-content" className="max-w-none lg:col-span-9">
            <p className="rounded-lg border border-dashed border-border/60 bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
              This is placeholder text. Replace it with {APP_NAME}&apos;s actual privacy policy,
              reviewed by counsel, before going to production.
            </p>

            <h2>Overview</h2>
            <p>
              This Privacy Policy explains what information {APP_NAME} collects, how we use it,
              and the choices you have. It applies to our website, application, and related
              services (together, the &ldquo;Service&rdquo;).
            </p>

            <h2>Information We Collect</h2>
            <p>
              We collect information you provide directly, such as when you create an account,
              fill out a form, or contact support. We also collect limited technical information
              automatically, such as device, browser, and usage data, to operate and secure the
              Service.
            </p>

            <h2>How We Use Your Information</h2>
            <p>
              We use the information we collect to provide and improve the Service, communicate
              with you, maintain security, and comply with legal obligations. We do not sell your
              personal information.
            </p>

            <h2>Sharing of Information</h2>
            <p>
              We share information with service providers who help us operate the Service, when
              required by law, or with your consent. We do not share your data with third parties
              for their own marketing purposes.
            </p>

            <h2>Data Retention</h2>
            <p>
              We retain information for as long as needed to provide the Service and for
              legitimate business or legal purposes, after which it is deleted or anonymized.
            </p>

            <h2>Your Rights</h2>
            <p>
              Depending on where you live, you may have rights to access, correct, export, or
              delete your personal information. You can exercise these rights by contacting us
              using the details below.
            </p>

            <h2>Cookies</h2>
            <p>
              We use cookies and similar technologies to keep you signed in, remember
              preferences, and understand how the Service is used. You can manage cookie
              preferences at any time.
            </p>

            <h2>Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will post the updated
              version here and revise the date at the top of this page.
            </p>

            <h2>Contact</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us at{" "}
              <a href="mailto:privacy@example.com">privacy@example.com</a>.
            </p>
          </Prose>
        </div>
      </Container>
    </>
  )
}
