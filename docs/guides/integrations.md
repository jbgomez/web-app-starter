# Add one connection at a time

Start with a small typed function passed to the relevant Worker service. Keep changes in `worker/integrations/`, validate responses with the installed Zod, and exercise a fake in `tests/integrations.test.ts`. Use `bun run check`, `bun run dev`, then `bun run build && bun run deploy:dry`. No provider account or extra SDK is needed locally. Default to fakes, with a separate explicit production enablement check for each side effect.

## Email

“Send me one confirmation after an RSVP.” Implement `sendConfirmation` with an in-memory outbox in the test. Deduplicate by RSVP ID and assert the recipient and count after retries. For live use verify sender domain and recipient consent, select an approved provider with a sending account, and use its authenticated HTTP endpoint or [Email Service](https://developers.cloudflare.com/email-service/). Authorize a test recipient before sending anything. Verify delivery, suppression and rate limits. Disable dispatch and drain pending work before removing its secret, route and adapter.

## Files

“Keep one photo with each recipe.” Implement `putPhoto` and `getPhoto` against a test Map. Check size, actual content type, generated keys and access on every read and write. Test other-user denial, missing content and deletion. For a private [R2 bucket](https://developers.cloudflare.com/r2/api/workers/workers-api-usage/) on an authorized account, add `FILES: bindings.r2({ name: "replace-me" })` under `worker.env` and run `bun run cf workers types`. Check local put/get before selecting the live bucket. Never serve active uploads as first-party HTML. Disable writes, export retained content and remove routes and binding. Deleting objects is separate.

## Third-party API

“Show the next bus.” In `worker/integrations/bus.ts` call a fixed, allowlisted provider origin with a short timeout. Inject a fake fetch returning fixture JSON, a 429 or a malformed response. Parse each response and verify stale or unavailable states. Limit retries to safe operations. If a key is needed, add the provider's approved account and a Worker secret only after selecting a plan. Confirm quota and caching with a live test. Remove the caller, cached data, integration and credential to disconnect.

## Error reports

“Let me know when saving fails.” In `worker/integrations/report.ts` send only a safe error code, route template and release. Use a test spy and assert that tokens, request contents, email, URLs and stack data are absent. Simulate sink failure and still return the intended response. Start with redacted Worker logs. Review [observability](https://developers.cloudflare.com/workers/observability/) limits, access and retention before enabling remote storage or an external provider. Verify a synthetic error under the approved account. Disable ingestion before removing hooks and credentials. Clear retained reports according to policy.
