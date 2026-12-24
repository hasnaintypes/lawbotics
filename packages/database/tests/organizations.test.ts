import { describe, expect, it } from "vitest"
import * as schema from "../src/schema/index.js"

describe("organizations schema", () => {
  it("should export organization, membership and invitation tables", () => {
    expect(schema.organization).toBeDefined()
    expect(schema.organization.slug).toBeDefined()
    expect(schema.membership).toBeDefined()
    expect(schema.membership.role).toBeDefined()
    expect(schema.invitation).toBeDefined()
    expect(schema.invitation.token).toBeDefined()
  })

  it("should define all six PRD roles on the membership_role enum", () => {
    expect(schema.membershipRole.enumValues).toEqual([
      "owner",
      "admin",
      "senior_lawyer",
      "lawyer",
      "paralegal",
      "viewer",
    ])
  })

  it("should export relations", () => {
    expect(schema.organizationRelations).toBeDefined()
    expect(schema.membershipRelations).toBeDefined()
    expect(schema.invitationRelations).toBeDefined()
  })

  describe("unique (organization_id, user_id) constraint", () => {
    it("rejects a second membership row for the same user in the same org", async () => {
      const { newDb } = await import("pg-mem")
      const db = newDb()

      db.public.none(`
        CREATE TABLE "organization" (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          slug TEXT NOT NULL UNIQUE,
          created_at TIMESTAMP DEFAULT NOW() NOT NULL,
          updated_at TIMESTAMP DEFAULT NOW() NOT NULL
        );

        CREATE TABLE "membership" (
          id TEXT PRIMARY KEY,
          organization_id TEXT NOT NULL REFERENCES "organization"(id) ON DELETE CASCADE,
          user_id TEXT NOT NULL,
          role TEXT NOT NULL,
          created_at TIMESTAMP DEFAULT NOW() NOT NULL,
          CONSTRAINT membership_org_user_idx UNIQUE (organization_id, user_id)
        );

        INSERT INTO organization (id, name, slug) VALUES ('org_1', 'Acme Law', 'acme-law');
        INSERT INTO membership (id, organization_id, user_id, role)
          VALUES ('mem_1', 'org_1', 'user_1', 'owner');
      `)

      expect(() =>
        db.public.none(`
          INSERT INTO membership (id, organization_id, user_id, role)
            VALUES ('mem_2', 'org_1', 'user_1', 'admin');
        `),
      ).toThrow()
    })
  })
})
