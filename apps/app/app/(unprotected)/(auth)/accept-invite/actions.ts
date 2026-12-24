"use server"

import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { eq } from "drizzle-orm"
import { auth } from "@workspace/auth"
import { db, invitation, membership } from "@workspace/database"

export type AcceptInviteState = { error: string } | null

export async function acceptInvite(
  _prevState: AcceptInviteState,
  formData: FormData,
): Promise<AcceptInviteState> {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) {
    return { error: "Log in first, then accept the invitation." }
  }

  const token = String(formData.get("token") ?? "")
  const [invite] = await db
    .select()
    .from(invitation)
    .where(eq(invitation.token, token))
    .limit(1)

  // shortcut: doesn't check invite.email matches session.user.email — any
  // logged-in user holding the link can accept. Upgrade when invite links
  // need to be un-forwardable.
  if (!invite || invite.acceptedAt || invite.expiresAt < new Date()) {
    return { error: "This invitation is no longer valid." }
  }

  await db.insert(membership).values({
    organizationId: invite.organizationId,
    userId: session.user.id,
    role: invite.role,
  })
  await db
    .update(invitation)
    .set({ acceptedAt: new Date() })
    .where(eq(invitation.id, invite.id))

  redirect("/home")
}
