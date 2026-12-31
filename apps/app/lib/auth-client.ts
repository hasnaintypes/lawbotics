"use client"

import { createAuthClient } from "better-auth/react"
import { jwtClient } from "better-auth/client/plugins"
import { clientEnv } from "@workspace/env/client"

export const authClient: ReturnType<typeof createAuthClient> = createAuthClient({
  baseURL: clientEnv.NEXT_PUBLIC_APP_URL,
  // Lets client components fetch a JWT (authClient.token()) to call
  // apps/api (FastAPI) directly, verified there via Better Auth's JWKS.
  plugins: [jwtClient()],
})
