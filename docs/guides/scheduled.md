# Run a job on a schedule

“Refresh the shared list every fifteen minutes.” Start with a Cron Trigger on the same Worker. No new package is needed. A real trigger uses the owner's Cloudflare account and quota. Keep it out of previews.

1. Extract a service such as `refreshDue(env, scheduledTime)` in `worker/jobs.ts`. Use the same service from authorized HTTP actions and the scheduled handler. Index due rows, take bounded batches, atomically claim each due item with a conditional update and a short expiring lease. Skip a lost claim. Require the matching lease token when committing the result. Use a unique effect key per item and interval, cap retries with backoff and avoid logging payloads. A module-level lock cannot coordinate Worker instances.
2. In `worker/index.ts` replace the Hono default export. Import the service. Use [D1](database.md) for durable coordination when needed.

```ts
export default {
  fetch: app.fetch,
  async scheduled(event, env) {
    await refreshDue(env, event.scheduledTime);
  },
} satisfies ExportedHandler<Env>;
```

3. Import `triggers` from `cf/config`. Under `worker` set `triggers: [triggers.scheduled({ schedule: "*/15 * * * *" })]` for the local test. In a released app guard this with explicit environment selection so production runs only after approval and previews have no trigger.
4. Run `bun run cf workers types` and `bun run dev --host 127.0.0.1 --port 5173 --strictPort`. Use the exact Worker name and scheduled expression. From another shell send this twice and verify one lasting effect with a fake service or a local D1 read. Local Explorer is development-only.

```sh
curl -f -H 'Content-Type: application/json' -d '{"cron":"*/15 * * * *","scheduled_time":1800000000000}' 'http://127.0.0.1:5173/cdn-cgi/local/explorer/api/local/scheduled?worker=web-app-starter'
```

Run `bun run check` including concurrent claims, expired leases, retries and provider outage. Confirm the next live UTC run and usage only after approved release. Introduce [Queues](https://developers.cloudflare.com/queues/) only if measured backlog or retry needs justify it. Verify idempotency and poison-message handling.

To undo, remove the trigger from configuration, release with authorization and verify trigger removal. Let in-flight leases settle, then remove the handler and unused service. Keep durable records until retention is resolved.

[UTC scheduling](https://developers.cloudflare.com/workers/configuration/cron-triggers/) · [Worker limits](https://developers.cloudflare.com/workers/platform/limits/)
