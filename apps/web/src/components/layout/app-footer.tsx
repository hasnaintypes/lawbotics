import Image from "next/image"
import Link from "next/link"
import { Button } from "@workspace/ui/components/button"
import { APP_NAME } from "@workspace/ui/lib/config"
import { CookiePreferencesButton } from "@workspace/cookies"
import { Container } from "@/components/sections/container"

const FOOTER_NAV = [
  {
    heading: "Platform",
    links: [
      { href: "/platform/review-agents", label: "Review Agents" },
      { href: "/platform/matters", label: "Matters" },
      { href: "/platform/repository", label: "Repository" },
      { href: "/platform/contract-intelligence", label: "Contract Intelligence" },
      { href: "/platform/adoption-insights", label: "Adoption Insights" },
      { href: "/platform/playbook", label: "Playbook" },
    ],
  },
  {
    heading: "Company",
    links: [
      { href: "/mission", label: "Mission" },
      { href: "/security", label: "Security" },
      { href: "mailto:support@lawbotics.com", label: "Contact" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { href: "/blog", label: "Blog" },
      { href: "/changelog", label: "Changelog" },
      { href: "/docs", label: "Docs" },
      { href: "/llms.txt", label: "LLMs.txt" },
    ],
  },
]

const LINK_CLASS =
  "group flex w-fit items-center font-medium text-sm text-white/70 transition-colors duration-300 ease-in-out hover:text-white"

function LinkArrow() {
  return (
    <span className="relative ml-1 hidden w-3 md:inline-block" aria-hidden="true">
      <span className="absolute top-1/2 left-0 -translate-x-1 -translate-y-1/2 opacity-0 transition-all duration-300 ease-in-out group-hover:translate-x-0 group-hover:opacity-100">
        →
      </span>
    </span>
  )
}

export function AppFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-black">
      <div data-dark-boundary aria-hidden="true" />
      <Container className="py-16">
        <section className="flex flex-col items-start gap-6 border-b border-white/20 pb-16 md:flex-row md:items-center md:justify-between">
          <h3 className="text-balance font-serif text-2xl text-white md:text-3xl">
            Give Your Legal Team an AI Reviewer on Every Matter
          </h3>
          <Button
            asChild
            size="lg"
            className="h-12 shrink-0 rounded-none bg-white px-5 text-black hover:bg-white/90"
          >
            <Link href="/signup">Start your free trial</Link>
          </Button>
        </section>

        <div className="mt-16 flex flex-col md:flex-row">
          <div className="mb-10 flex flex-col justify-between md:mb-0">
            <Link href="/" aria-label={APP_NAME}>
              <Image
                src="/logo.svg"
                alt={APP_NAME}
                width={56}
                height={56}
                unoptimized
              />
            </Link>
            <p className="mt-2 hidden max-w-56 text-sm text-white/60 md:block">
              Copyright © {year} {APP_NAME}. All rights reserved.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:my-0 md:ml-auto"
          >
            {FOOTER_NAV.map((section) => (
              <div key={section.heading} className="flex flex-col gap-3">
                <h3 className="text-sm font-medium text-white/60">{section.heading}</h3>
                <ul className="flex list-none flex-col gap-3">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className={LINK_CLASS}>
                        {link.label}
                        <LinkArrow />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="flex flex-col gap-3">
              <h3 className="text-sm font-medium text-white/60">Legal</h3>
              <ul className="flex list-none flex-col gap-3">
                <li>
                  <Link href="/privacy" className={LINK_CLASS}>
                    Privacy Policy
                    <LinkArrow />
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className={LINK_CLASS}>
                    Terms of Use
                    <LinkArrow />
                  </Link>
                </li>
                <li>
                  <CookiePreferencesButton className={LINK_CLASS} />
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <p className="mt-10 max-w-56 text-sm text-white/60 md:hidden">
          Copyright © {year} {APP_NAME}. All rights reserved.
        </p>
      </Container>
    </footer>
  )
}
