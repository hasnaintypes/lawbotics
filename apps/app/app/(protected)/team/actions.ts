"use server"

import { headers } from "next/headers"
import { eq } from "drizzle-orm"
import { auth } from "@workspace/auth"
import { hasRole, type MembershipRole } from "@workspace/auth/membership"
import { db, invitation, organization } from "@workspace/database"
import { sendAuthEmail, templates } from "@workspace/email"
import { serverEnv } from "@workspace/env/server"

export type InviteMemberState = { error: string } | { success: true } | null

const INVITABLE_ROLES: MembershipRole[] = [
  "admin",
  "senior_lawyer",
  "lawyer",
  "paralegal",
  "viewer",
]

export async function inviteMember(
  _prevState: InviteMemberState,
  formData: FormData,
): Promise<InviteMemberState> {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) {
    return { error: "Not authenticated" }
  }

  const organizationId = String(formData.get("organizationId") ?? "")
  const email = String(formData.get("email") ?? "").trim().toLowerCase()
  const role = formData.get("role")

  if (!organizationId || !email) {
    return { error: "Email is required" }
  }
  if (typeof role !== "string" || !INVITABLE_ROLES.includes(role as MembershipRole)) {
    return { error: "Invalid role" }
  }

  const allowed = await hasRole(session.user.id, organizationId, ["owner", "admin"])
  if (!allowed) {
    return { error: "Only owners and admins can invite members" }
  }

  const [org] = await db
    .select()
    .from(organization)
    .where(eq(organization.id, organizationId))
    .limit(1)
  if (!org) {
    return { error: "Organization not found" }
  }

  const token = crypto.randomUUID()
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

  await db.insert(invitation).values({
    organizationId,
    email,
    role: role as MembershipRole,
    token,
    invitedByUserId: session.user.id,
    expiresAt,
  })

  const url = `${serverEnv.BETTER_AUTH_URL}/accept-invite?token=${token}`

  // Fire-and-forget, same pattern as packages/auth/src/auth.ts — latency of
  // this response must not wait on the email provider — but still observe
  // the result instead of dropping it.
  void sendAuthEmail({
    to: email,
    subject: `You've been invited to join ${org.name}`,
    react: templates.InviteMember({
      url,
      organizationName: org.name,
      inviterEmail: session.user.email,
    }),
    tags: [{ name: "flow", value: "invite-member" }],
  }).then((result) => {
    if (!result.ok) {
      console.error("[team] invite-member email failed", JSON.stringify({ email, error: result.error }))
    }
  })

  return { success: true }
}
