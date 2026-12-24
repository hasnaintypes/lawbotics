"use client"

import { useActionState } from "react"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { createOrganization } from "./actions"

export default function OnboardingOrganizationPage() {
  const [state, formAction, isPending] = useActionState(createOrganization, null)

  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-md flex-col justify-center gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold">Name your organization</h1>
        <p className="text-sm text-muted-foreground">
          This is the workspace your team will use to review contracts together.
        </p>
      </div>
      <form action={formAction} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium">
            Organization name
          </label>
          <Input id="name" name="name" autoFocus required placeholder="Acme Law" />
          {state?.error && (
            <p className="text-sm text-destructive" role="alert">
              {state.error}
            </p>
          )}
        </div>
        <Button type="submit" disabled={isPending}>
          {isPending ? "Creating…" : "Create organization"}
        </Button>
      </form>
    </div>
  )
}
