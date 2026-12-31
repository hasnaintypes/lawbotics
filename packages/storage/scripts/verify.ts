// One-off smoke test: upload a file, list the bucket, read it back, clean up.
// Run from packages/storage: node --experimental-strip-types scripts/verify.ts
import { storage, UPLOADS_BUCKET } from "../src/index.ts"

const key = `smoke-test/verify-${Date.now()}.txt`
const body = `Hello from @workspace/storage smoke test at ${new Date().toISOString()}`

await storage.upload(key, body, { contentType: "text/plain" })
console.log(`Uploaded: ${key}`)

const listed = await storage.list({ prefix: "smoke-test/" })
console.log(
  `Bucket "${UPLOADS_BUCKET}" listing (prefix smoke-test/):`,
  listed.items.map((o) => o.key),
)

const file = await storage.download(key)
const text = await file.text()
console.log(`Read back contents: ${JSON.stringify(text)}`)

if (text !== body) {
  throw new Error("Round-trip mismatch: downloaded content != uploaded content")
}

await storage.delete(key)
console.log("Deleted test object. Round-trip verified OK.")
