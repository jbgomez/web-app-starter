# Release checks

The release environment is Linux x64 with Node 24.24.0, Bun 1.5.0, cf 1.3.0, Cloudflare Vite plugin 2.2.3, Vite 8.4.5, React 19.3.1, React Router 8.5.5, Hono 5.0.5, Zod 4.6.7, Tailwind 4.3.5, Vitest 5.1.2, Playwright 1.66.1 and Chromium 161. TypeScript 6.0.3 supplies the compiler API used by the import test. Bun runs the actual type checks.

## Local verification

- Start from an empty cache of project outputs. Run `bun ci`, review `bun pm untrusted`, then `bun run check`, `bun run build`, `bun run test:e2e` and `bun run deploy:dry`. Leave no tracked edits. No lifecycle hooks are approved. The optional platform package supplies workerd without its postinstall. The local runtime and Chromium require a host allowing sandboxed processes and loopback. Browser binaries are a separate install.
- In a disposable copy, introduce one fault at a time. Try an incorrect assignment, a constant reassignment or debugger statement, a failing assertion, a browser import of the Worker, a missing semantic role and an edited pinned guide. Require a failed check at the intended stage each time. Remove the picker and require a failed browser test. Restore clean files and rerun.
- The first release exercised unit, API, contract, time zone, import, theme, digest and link checks, plus built Chromium flows with direct route reloads, missing API paths, clipboard failure and success, retry, keyboard, emulated touch, forced colors, reduced motion, denied storage, System updates and an alternate palette. Reviewed phone and desktop screenshots in both themes, details and the development gallery. Long titles and 200% text were checked at 320 CSS pixels.
- A disposable project exercised Drizzle Kit generation, local D1 fresh and upgrade migrations with retained data, two identical synthetic scheduled events with one effect and local R2 put/get/delete. The local query CLI was unavailable, so D1 reads went through the Worker. Better Auth schema generation, local email registration, session use, sign-out and rejection of the old cookie ran on D1. Four isolated tests used fake email, file, API and error reporting sinks.

## Still requires separate verification

A dry run does not upload. Verify hosted build settings, access isolation, billing, real Google consent, actual mail, live schedules, DNS, HTTPS and rollback only with authorized targets. Run real assistive technology and device tests. Chromium emulation and automated checks cannot establish full accessibility or compatibility with other operating systems.

The v1 rehearsal rejected each deliberate fault listed above as well as a literal feature color. The restored export passed 18 Vitest checks and 16 browser cases. Both `cf deploy --prebuilt --dry-run` and `cf workers versions create --prebuilt --dry-run` accepted the built output. If a first install reports a missing workerd binary, inspect download errors, disk quotas and optional platform packages before changing trust. The clean run here required a cache on a filesystem with enough space.
