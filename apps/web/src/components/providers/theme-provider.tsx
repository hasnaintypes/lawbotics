"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

// This marketing site controls light/dark purely per-section (literal
// bg-foreground/bg-background blocks), not via a user-facing theme toggle.
// Force light so a visitor's OS dark-mode preference can't flip every
// semantic color token site-wide and break that section-by-section design.
function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      attribute="class"
      forcedTheme="light"
      disableTransitionOnChange
      {...props}
    >
      {children}
    </NextThemesProvider>
  )
}

export { ThemeProvider }
