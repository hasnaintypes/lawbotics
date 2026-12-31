import { auth } from "@workspace/auth"
import { getActiveMembership } from "@workspace/auth/membership"

// Queried from proxy.ts (edge-compatible middleware) over HTTP rather than
// hitting the DB directly from there — same reasoning as the getSession()
// call already in proxy.ts: keeps middleware free of DATABASE_URL/pg deps.
export const dynamic = "force-dynamic"

export async function GET(request: Request) {
  const session = await auth.api.getSession({ headers: request.headers })
  if (!session?.user) {
    return Response.json({ hasMembership: false }, { status: 401 })
  }

  const membership = await getActiveMembership(session.user.id)
  return Response.json({ hasMembership: membership !== null })
}
