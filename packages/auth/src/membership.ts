import { and, eq } from "drizzle-orm"
import { db } from "@workspace/database"
import { membership, membershipRole } from "@workspace/database"

export type MembershipRole = (typeof membershipRole.enumValues)[number]
export type Membership = typeof membership.$inferSelect

/**
 * A user's first organization membership, by insertion order. A user can
 * belong to more than one organization (e.g. after accepting a second
 * invite) — multi-org switching (PRD AUTH-10) is a Phase-1 UI concern, so
 * for now "first row" stands in for "the" active membership.
 */
export async function getActiveMembership(userId: string): Promise<Membership | null> {
  const [row] = await db
    .select()
    .from(membership)
    .where(eq(membership.userId, userId))
    .limit(1)

  return row ?? null
}

/**
 * True if `userId` belongs to `organizationId` with one of `allowedRoles`.
 * Callers (Next.js server code, and later FastAPI via the JWT's `sub`
 * claim) treat `false` as "forbidden" — this never throws.
 */
export async function hasRole(
  userId: string,
  organizationId: string,
  allowedRoles: MembershipRole[],
): Promise<boolean> {
  const [row] = await db
    .select()
    .from(membership)
    .where(
      and(eq(membership.userId, userId), eq(membership.organizationId, organizationId)),
    )
    .limit(1)

  if (!row) return false
  return allowedRoles.includes(row.role)
}
