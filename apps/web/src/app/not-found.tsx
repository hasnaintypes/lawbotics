import Link from "next/link"
import { Button } from "@workspace/ui/components/button"
import { Container } from "@/components/sections/container"

const QUICK_LINKS = [
  { href: "/blog", label: "Blog" },
  { href: "/changelog", label: "Changelog" },
  { href: "/docs", label: "Docs" },
]

export default function NotFound() {
  return (
    <Container className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 py-24 text-center">
      <p className="font-serif text-8xl tracking-tight text-muted-foreground/30 sm:text-9xl">
        404
      </p>
      <h1 className="mt-6 text-balance font-serif text-4xl tracking-tight sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-pretty text-lg text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Button asChild className="mt-10 h-11 rounded-none px-6">
        <Link href="/">Go home</Link>
      </Button>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-border/40 pt-8 text-sm text-muted-foreground">
        {QUICK_LINKS.map((link) => (
          <Link key={link.href} href={link.href} className="transition-colors hover:text-foreground">
            {link.label}
          </Link>
        ))}
      </div>
    </Container>
  )
}
