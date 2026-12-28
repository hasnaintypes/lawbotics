import { Geist, Geist_Mono, Newsreader } from "next/font/google"
import type { Metadata } from "next"

import "@workspace/ui/globals.css"
import { APP_CONFIG } from "@workspace/ui/lib/config"
import { AppProviders } from "@/components/providers"
import { AppFooter } from "@/components/layout/app-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { CookieConsent } from "@workspace/cookies"
import { Toaster } from "@workspace/ui/components/sonner"
import { cn } from "@workspace/ui/lib/utils"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const fontSerif = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
})

const TAGLINE_TITLE = `${APP_CONFIG.name} | AI for Legal Professionals`

export const metadata: Metadata = {
  metadataBase: new URL(APP_CONFIG.url),
  title: {
    default: TAGLINE_TITLE,
    template: `${APP_CONFIG.name} | %s`,
  },
  description: APP_CONFIG.description,
  openGraph: {
    type: "website",
    siteName: APP_CONFIG.name,
    title: TAGLINE_TITLE,
    description: APP_CONFIG.description,
    url: APP_CONFIG.url,
  },
  twitter: {
    card: "summary_large_image",
    title: TAGLINE_TITLE,
    description: APP_CONFIG.description,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        fontSerif.variable,
        "font-sans",
        geist.variable,
      )}
    >
      <body>
        <AppProviders>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main className="flex-1 pt-16">{children}</main>
            <AppFooter />
            <CookieConsent />
            <Toaster />
          </div>
        </AppProviders>
      </body>
    </html>
  )
}
