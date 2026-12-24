"use client"

import { useActionState } from "react"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select"
import { inviteMember } from "./actions"

const ROLE_OPTIONS = [
  { value: "admin", label: "Admin" },
  { value: "senior_lawyer", label: "Senior Lawyer" },
  { value: "lawyer", label: "Lawyer" },
  { value: "paralegal", label: "Paralegal" },
  { value: "viewer", label: "Viewer" },
] as const

export function InviteMemberForm({ organizationId }: { organizationId: string }) {
  const [state, formAction, isPending] = useActionState(inviteMember, null)

  return (
    <form action={formAction} className="flex flex-col gap-3 rounded-lg border p-4">
      <Input type="hidden" name="organizationId" value={organizationId} />
      <h2 className="text-sm font-medium">Invite a member</h2>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          name="email"
          type="email"
          placeholder="colleague@example.com"
          required
          className="sm:flex-1"
        />
        <Select name="role" defaultValue="lawyer">
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {ROLE_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button type="submit" disabled={isPending}>
          {isPending ? "Sending…" : "Invite"}
        </Button>
      </div>
      {state && "error" in state && (
        <p className="text-sm text-destructive" role="alert">
          {state.error}
        </p>
      )}
      {state && "success" in state && (
        <p className="text-sm text-emerald-600">Invitation sent.</p>
      )}
    </form>
  )
}
