import { sql } from "drizzle-orm"
import { db } from "@workspace/database"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    // db.execute throws on connection failure (ECONNREFUSED, ETIMEDOUT, pool
    // exhaustion) — the catch returns 503, the signal load balancers need to
    // stop routing traffic.
    await db.execute(sql`SELECT 1`)
    return Response.json({ status: "ready" })
  } catch {
    return Response.json({ status: "not ready" }, { status: 503 })
  }
}
