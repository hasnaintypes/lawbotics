"use client"

import { useEffect } from "react"
import Link from "next/link"
import { Button } from "@workspace/ui/components/button"
import { Container } from "@/components/sections/container"

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log to your error reporting service
    console.error(error)
  }, [error])

  return (
    <Container className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 py-24 text-center">
      <p className="font-serif text-8xl tracking-tight text-destructive/30 sm:text-9xl">
        500
      </p>
      <h1 className="mt-6 text-balance font-serif text-4xl tracking-tight sm:text-5xl">
        Something went wrong
      </h1>
      <p className="mt-4 max-w-md text-pretty text-lg text-muted-foreground">
        An unexpected error occurred. We&apos;ve been notified and are looking into it.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <Button variant="outline" asChild className="h-11 rounded-none px-6">
          <Link href="/">Go home</Link>
        </Button>
        <Button onClick={reset} className="h-11 rounded-none px-6">
          Try again
        </Button>
      </div>
      {error.digest ? (
        <p className="mt-10 font-mono text-xs text-muted-foreground/60">
          Error reference: {error.digest}
        </p>
      ) : null}
    </Container>
  )
}
