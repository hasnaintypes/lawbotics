"use client"

import { useActionState } from "react"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { acceptInvite } from "./actions"

export function AcceptInviteForm({ token }: { token: string }) {
  const [state, formAction, isPending] = useActionState(acceptInvite, null)

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <Input type="hidden" name="token" value={token} />
      {state?.error && (
        <p className="text-sm text-destructive" role="alert">
          {state.error}
        </p>
      )}
      <Button type="submit" disabled={isPending}>
        {isPending ? "Joining…" : "Accept and join"}
      </Button>
    </form>
  )
}
