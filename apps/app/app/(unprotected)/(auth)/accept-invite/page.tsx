import { headers } from "next/headers"
import Link from "next/link"
import { eq } from "drizzle-orm"
import { auth } from "@workspace/auth"
import { db, invitation, organization } from "@workspace/database"
import { AuthContainer } from "@/components/auth"
import { AcceptInviteForm } from "./accept-invite-form"

export const dynamic = "force-dynamic"

function InviteError({ message }: { message: string }) {
  return (
    <AuthContainer.Root>
      <AuthContainer.Header title="Invitation error" description={message} />
    </AuthContainer.Root>
  )
}

export default async function AcceptInvitePage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>
}) {
  const { token } = await searchParams
  if (!token) {
    return <InviteError message="This invitation link is missing a token." />
  }

  const [invite] = await db
    .select()
    .from(invitation)
    .where(eq(invitation.token, token))
    .limit(1)

  if (!invite) {
    return <InviteError message="This invitation link is invalid." />
  }
  if (invite.acceptedAt) {
    return <InviteError message="This invitation has already been accepted." />
  }
  if (invite.expiresAt < new Date()) {
    return (
      <InviteError message="This invitation has expired. Ask your organization owner to resend it." />
    )
  }

  const [org] = await db
    .select()
    .from(organization)
    .where(eq(organization.id, invite.organizationId))
    .limit(1)

  const session = await auth.api.getSession({ headers: await headers() })

  return (
    <AuthContainer.Root>
      <AuthContainer.Header
        title={`Join ${org?.name ?? "the organization"}`}
        description={`You've been invited as ${invite.role.replace(/_/g, " ")}.`}
      />
      <AuthContainer.Content>
        {session?.user ? (
          <AcceptInviteForm token={token} />
        ) : (
          // shortcut: doesn't deep-link back here after auth — log in/sign
          // up, then revisit this same URL to accept. Upgrade: make
          // login/signup forms honor a `redirect` search param.
          <p className="text-sm text-muted-foreground">
            <Link href="/login" className="text-primary underline-offset-4 hover:underline">
              Log in
            </Link>{" "}
            or{" "}
            <Link href="/signup" className="text-primary underline-offset-4 hover:underline">
              sign up
            </Link>{" "}
            with <strong>{invite.email}</strong>, then come back to this link to accept.
          </p>
        )}
      </AuthContainer.Content>
    </AuthContainer.Root>
  )
}
