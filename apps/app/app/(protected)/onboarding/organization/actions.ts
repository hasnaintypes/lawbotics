"use server"

import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { auth } from "@workspace/auth"
import { db, membership, organization } from "@workspace/database"

export type CreateOrganizationState = { error: string } | null

function slugify(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")

  // shortcut: appends a random suffix instead of checking the unique
  // constraint and retrying on collision. Low collision odds at this scale;
  // upgrade to a retry-on-conflict loop once organizations/slugs are
  // user-facing (e.g. in a public URL) rather than just an internal key.
  const suffix = crypto.randomUUID().slice(0, 6)
  return base ? `${base}-${suffix}` : suffix
}

export async function createOrganization(
  _prevState: CreateOrganizationState,
  formData: FormData,
): Promise<CreateOrganizationState> {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) {
    redirect("/login")
  }

  const name = String(formData.get("name") ?? "").trim()
  if (!name) {
    return { error: "Organization name is required" }
  }

  const [org] = await db
    .insert(organization)
    .values({ name, slug: slugify(name) })
    .returning()

  if (!org) {
    return { error: "Could not create the organization. Try again." }
  }

  await db.insert(membership).values({
    organizationId: org.id,
    userId: session.user.id,
    role: "owner",
  })

  redirect("/home")
}
