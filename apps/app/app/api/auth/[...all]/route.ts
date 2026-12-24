import { auth } from "@workspace/auth"
import { toNextJsHandler } from "better-auth/next-js"

// Defers evaluation to request time — this route transitively imports
// @workspace/database, which reads DATABASE_URL at first access. Without
// this, Next.js's build-time page-data collection fails when the env var
// isn't set at build time.
export const dynamic = "force-dynamic"

// Native Next.js mount, per Better Auth's own documented integration
// (replaces the previous Hono catch-all — same /api/auth/* path, so
// apps/app/lib/auth-client.ts needs no changes).
export const { GET, POST } = toNextJsHandler(auth)
