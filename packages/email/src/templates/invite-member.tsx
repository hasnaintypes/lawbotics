import { Button, Heading, Link, Section, Text } from "@react-email/components"
import { BaseLayout } from "./layout.js"

interface InviteMemberProps {
  url: string
  organizationName: string
  inviterEmail: string
}

export function InviteMember({ url, organizationName, inviterEmail }: InviteMemberProps) {
  return (
    <BaseLayout preview={`${inviterEmail} invited you to join ${organizationName} on LawBotics.`}>
      <Heading className="text-xl font-semibold text-gray-900">
        You&apos;ve been invited to {organizationName}
      </Heading>
      <Text className="text-gray-700">
        <strong>{inviterEmail}</strong> invited you to join their LawBotics organization.
      </Text>
      <Section className="my-6 text-center">
        <Button
          href={url}
          className="rounded-md bg-brand px-6 py-3 text-center text-base font-medium text-brandText"
        >
          Accept invitation
        </Button>
      </Section>
      <Text className="text-sm text-gray-600">
        Or copy and paste this link into your browser:
        <br />
        <Link href={url} className="text-brand underline">
          {url}
        </Link>
      </Text>
      <Text className="text-sm text-gray-600">This invitation expires in 7 days.</Text>
    </BaseLayout>
  )
}
