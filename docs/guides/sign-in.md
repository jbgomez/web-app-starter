# Invite people with Google sign-in

“Only my guests should see the page.” Follow [database](database.md) first. Keep fictional data locally. Real Google sign-in needs a Google Cloud project, web client, consent setup and a verified production origin. Ask for approval before connecting.

## Local setup

```sh
bun add --exact better-auth@1.7.31 @better-auth/drizzle-adapter@1.7.31
bun add -d --exact auth@1.7.31
```

Use a root `auth-schema.ts` for offline generation. Keep all schema-affecting plugins aligned with runtime. The empty SQLite proxy only describes the database to the generator.

```ts
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { drizzle } from "drizzle-orm/sqlite-proxy";

export const auth = betterAuth({
  baseURL: "http://localhost:5173",
  database: drizzleAdapter(
    drizzle(async () => ({ rows: [] })),
    { provider: "sqlite" },
  ),
  account: { encryptOAuthTokens: true },
});
```

```sh
bun run auth generate --config ./auth-schema.ts --output ./worker/db/auth.ts
bun run drizzle-kit generate --name auth
bun run cf d1 migrations apply 00000000-0000-4000-8000-000000000001 --local
```

Review changes first, especially when regenerating. Add `compatibilityFlags: ["nodejs_compat"]` to the Worker. Put `BETTER_AUTH_SECRET`, `GOOGLE_CLIENT_SECRET` in `worker.env` with `bindings.secret()`. Use `bindings.text(...)` for `APP_ORIGIN` and `GOOGLE_CLIENT_ID`. Set trusted values per environment. Keep high-entropy secrets (at least 32 random bytes) in ignored `.dev.vars` locally and Cloudflare secrets for live use. Never log tokens or pass them through browser environment variables.

Create `worker/auth.ts` with a per-request function. Import the auth and adapter functions above, `drizzle` from `drizzle-orm/d1` and `* as schema` from `./db/auth`. Enable the Google block only when credentials exist.

```ts
export function authFor(env: Env) {
  return betterAuth({
    baseURL: env.APP_ORIGIN,
    trustedOrigins: [env.APP_ORIGIN],
    secret: env.BETTER_AUTH_SECRET,
    database: drizzleAdapter(drizzle(env.DB, { schema }), {
      provider: "sqlite",
      schema,
    }),
    account: { encryptOAuthTokens: true },
    socialProviders: {
      google: {
        clientId: env.GOOGLE_CLIENT_ID,
        clientSecret: env.GOOGLE_CLIENT_SECRET,
      },
    },
  });
}
```

Mount `app.on(["GET", "POST"], "/api/auth/*", c => authFor(c.env).handler(c.req.raw))`. For each protected action call `authFor(c.env).api.getSession({ headers: c.req.raw.headers })`, reject missing sessions, then check invitation and current membership in D1. Bind invitations to verified identities. Check origin/CSRF on your own writes, keep cookies HttpOnly and Secure over HTTPS, and use private no-store responses. Avoid putting protected content in static assets.

## Verify and release

- Before Google, in an isolated local copy replace social providers with `emailAndPassword: { enabled: true }`. Start `bun run dev` on the configured origin. Use a browser test to register fictional credentials via `POST /api/auth/sign-up/email`, verify a protected read, then `POST /api/auth/sign-out` with the same cookie and origin. An old cookie must fail. Test uninvited members separately. Remove test credentials, the local registration path and any fixture users before shipping.
- Choose the [address](../web-address.md). Use separate Google web clients, for example `http://localhost:5173/api/auth/callback/google` and `https://app.example.com/api/auth/callback/google`. Replace example origins exactly. Use `createAuthClient()` from `better-auth/react` for `signIn.social({ provider: "google" })` and `signOut()`. Test denial, redirect, sign-out and revocation live with authorized test identities. Sign-in alone grants no calendar access.
- Use Better Auth's [versioned secrets](https://better-auth.com/docs/reference/options) for rotation. Preserve old decryption keys during migration, rotate new writes first and verify sessions and encrypted token reads before retiring keys. Revoke compromised sessions and credentials. Rotate Google secrets in Google's console and Cloudflare together. Force reconnection when needed.
- To remove, deny access by default first. Revoke grants and sessions, remove callbacks and secrets, routes and clients, then `bun remove auth better-auth @better-auth/drizzle-adapter`. Review data retention before a separate cleanup migration.

[Google provider](https://better-auth.com/docs/authentication/google) · [Drizzle adapter](https://better-auth.com/docs/adapters/drizzle) · [OAuth web clients](https://developers.google.com/identity/protocols/oauth2/web-server)
