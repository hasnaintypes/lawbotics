import { Files } from "files-sdk"
import { neon } from "files-sdk/neon"

// Branches with the database: each Neon branch gets its own isolated bucket,
// wired from the AWS_* env vars `neon checkout`/`neon deploy` pull into .env.local.
export const UPLOADS_BUCKET = "uploads"

export const storage = new Files({ adapter: neon({ bucket: UPLOADS_BUCKET }) })
