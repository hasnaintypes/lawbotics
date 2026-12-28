"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown, Menu } from "lucide-react"
import { Button } from "@workspace/ui/components/button"
import { Sheet, SheetContent, SheetTrigger } from "@workspace/ui/components/sheet"
import { APP_NAME } from "@workspace/ui/lib/config"
import { cn } from "@workspace/ui/lib/utils"
import { Container } from "@/components/sections/container"

const NAV_LINKS = [
  { href: "/blog", label: "Blog" },
  { href: "/changelog", label: "Changelog" },
  { href: "/docs", label: "Docs" },
]

function NavLink({ href, label, dark }: { href: string; label: string; dark: boolean }) {
  return (
    <Link
      href={href}
      className={cn(
        "text-sm font-medium transition-colors",
        dark ? "text-background/60 hover:text-background" : "text-muted-foreground hover:text-foreground",
      )}
    >
      {label}
    </Link>
  )
}

function DesktopNav({ dark }: { dark: boolean }) {
  return (
    <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
      {NAV_LINKS.map((link) => (
        <NavLink key={link.href} {...link} dark={dark} />
      ))}
    </nav>
  )
}

export function SiteHeader() {
  const [dark, setDark] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    // Re-query on every navigation: client-side routing swaps the page's
    // [data-dark-boundary] nodes without remounting this component, so a
    // boundary list captured once would go stale (or point at detached
    // nodes, which stick the header in whatever state it last read).
    function onScroll() {
      const boundaries = document.querySelectorAll<HTMLElement>("[data-dark-boundary]")
      setDark(
        Array.from(boundaries).some((b) => b.getBoundingClientRect().top <= 64),
      )
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [pathname])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-20 w-full border-b transition-colors duration-300",
        dark ? "border-background/10 bg-foreground" : "border-border/40 bg-background",
      )}
    >
      <Container className="relative flex h-16 items-center justify-between gap-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="relative z-10 flex items-center gap-2">
            <span
              className={cn("font-serif text-xl", dark ? "text-background" : "text-foreground")}
            >
              {APP_NAME}
            </span>
          </Link>

          <DesktopNav dark={dark} />
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            variant="outline"
            size="sm"
            asChild
            className={cn(
              "h-8 rounded-none px-3",
              dark && "border-background/30 bg-transparent text-background hover:bg-background/10 hover:text-background",
            )}
          >
            <Link href="/login">
              Login
              <ChevronDown className="size-4" />
            </Link>
          </Button>
          <Button
            size="sm"
            asChild
            className={cn("h-8 rounded-none px-3", dark && "bg-background text-foreground hover:bg-background/90")}
          >
            <Link href="/signup">Get started</Link>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open navigation menu"
              className={cn("rounded-none lg:hidden", dark && "text-background hover:bg-background/10 hover:text-background")}
            >
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="top" className="flex h-full flex-col gap-10 p-6">
            <nav aria-label="Main" className="flex flex-col gap-5">
              {NAV_LINKS.map((link, i) => (
                <div key={link.href}>
                  <Link href={link.href} className="font-serif text-2xl font-bold tracking-tight">
                    {link.label}
                  </Link>
                  {i < NAV_LINKS.length - 1 && (
                    <span aria-hidden="true" className="mt-5 block border-t border-border" />
                  )}
                </div>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-2">
              <Button variant="outline" asChild className="w-full rounded-none">
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild className="w-full rounded-none">
                <Link href="/signup">Get started</Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </Container>
    </header>
  )
}
