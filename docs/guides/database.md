# Store data with D1 and Drizzle

“Let me keep a list of recipes between visits.” Start here when the server needs durable, shared records. Local development needs no account. A live database needs an approved Cloudflare account and cost review.

1. Add `bun add --exact drizzle-orm@0.45.4` and `bun add -d --exact drizzle-kit@0.31.11`. Keep Bun's lock and review lifecycle scripts. In `cloudflare.config.ts` import `bindings` from `cf/config`. Add this to the **worker** for local testing. The UUID below is fictional. Keep this configuration local.

```ts
env: { DB: bindings.d1({ id: "00000000-0000-4000-8000-000000000001" }) },
```

2. Create `worker/db/schema.ts` and a root `drizzle.config.ts`. Choose a domain table and validate data on entry. Generate new SQL for each change.

```ts
// worker/db/schema.ts
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
export const notes = sqliteTable("notes", {
  id: integer("id").primaryKey(),
  title: text("title").notNull(),
});
```

```ts
// drizzle.config.ts
import { defineConfig } from "drizzle-kit";
export default defineConfig({
  dialect: "sqlite",
  schema: "./worker/db/*.ts",
  out: "./migrations",
});
```

3. Regenerate Worker types. Let Drizzle Kit write SQL and snapshots. Let cf alone apply the ordered files and maintain the applied history in `d1_migrations`. Review generated SQL before applying it. Commit the entire migrations directory.

```sh
bun run cf workers types
bun run drizzle-kit generate --name init
bun run cf d1 migrations apply 00000000-0000-4000-8000-000000000001 --local
bun run dev
```

Use `new Hono<{ Bindings: Env }>()` and `drizzle(c.env.DB)` from `drizzle-orm/d1` inside a handler. Use a local test route or fixture to insert a fictional note and read it back with `db.select().from(notes).all()`. Remove temporary routes. Keep authorization and response shaping on the server.

4. Stop dev. Add `done: integer("done").default(0)`, generate with `bun run drizzle-kit generate --name complete`, then repeat local apply. Verify the old row survived with its new default. Repeat the full apply with `--local --persist-to .cloudflare/fresh` on an unused path. Check pending changes with `bun run cf d1 migrations list 00000000-0000-4000-8000-000000000001 --local`. This CLI version needs the ID, even locally. Its local query endpoint may be unavailable. Use the Worker for reads.

5. Only on approved provisioning, select or create a D1 database in the owner's dashboard. In function-form config choose separate verified IDs by mode and reject missing ones. Keep preview bindings disposable and free of live data. In a serialized **production-only** job, verify account, database and backup first. Set `PRODUCTION_DB_ID` from protected build configuration. Apply compatible migrations with `bun run cf d1 migrations apply "$PRODUCTION_DB_ID"` immediately before `bun run deploy`. Fail closed on errors. Test an isolated preview write before enabling automatic deployments.

Undo by disabling writes, preserving an export and reverting callers. Use a corrective migration or tested restore point for the data. Remove the binding and `bun remove drizzle-orm drizzle-kit` only when unused. Retain history and backups. Deleting cloud data requires a separate decision.

[Cloudflare configuration](https://developers.cloudflare.com/cf/projects/cloudflare-config/) · [D1 migrations](https://developers.cloudflare.com/d1/reference/migrations/) · [Drizzle on D1](https://orm.drizzle.team/docs/connect-cloudflare-d1)
