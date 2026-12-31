import { headers } from "next/headers"
import { and, eq, isNull } from "drizzle-orm"
import { auth } from "@workspace/auth"
import { getActiveMembership } from "@workspace/auth/membership"
import { db, invitation, membership, user } from "@workspace/database"
import { InviteMemberForm } from "./invite-member-form"

export const dynamic = "force-dynamic"

function formatRole(role: string): string {
  return role.replace(/_/g, " ")
}

export default async function TeamPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  // proxy.ts already gates this route; these are just defensive guards.
  if (!session?.user) return null

  const active = await getActiveMembership(session.user.id)
  if (!active) return null

  const members = await db
    .select({
      id: membership.id,
      role: membership.role,
      name: user.name,
      email: user.email,
    })
    .from(membership)
    .innerJoin(user, eq(membership.userId, user.id))
    .where(eq(membership.organizationId, active.organizationId))

  const pendingInvites = await db
    .select()
    .from(invitation)
    .where(
      and(
        eq(invitation.organizationId, active.organizationId),
        isNull(invitation.acceptedAt),
      ),
    )

  const canInvite = active.role === "owner" || active.role === "admin"

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Team</h1>
        <p className="text-muted-foreground">
          Members of your organization and their roles.
        </p>
      </div>

      <div className="divide-y rounded-lg border">
        {members.map((m) => (
          <div key={m.id} className="flex items-center justify-between p-3">
            <div>
              <p className="text-sm font-medium">{m.name}</p>
              <p className="text-sm text-muted-foreground">{m.email}</p>
            </div>
            <span className="text-sm text-muted-foreground capitalize">
              {formatRole(m.role)}
            </span>
          </div>
        ))}
      </div>

      {pendingInvites.length > 0 && (
        <div className="flex flex-col gap-2">
          <h2 className="text-sm font-medium text-muted-foreground">
            Pending invitations
          </h2>
          <div className="divide-y rounded-lg border">
            {pendingInvites.map((invite) => (
              <div key={invite.id} className="flex items-center justify-between p-3">
                <p className="text-sm">{invite.email}</p>
                <span className="text-sm text-muted-foreground capitalize">
                  {formatRole(invite.role)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {canInvite && <InviteMemberForm organizationId={active.organizationId} />}
    </div>
  )
}
