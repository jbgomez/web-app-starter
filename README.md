# Web App Starter

Describe an idea to your coding agent and try it locally before setting up hosting. This template starts with a working invitation. A new app can look and behave completely differently.

## Start with an idea

Open a folder in your coding agent. Give it the [Start a Web App skill](https://github.com/jbgomez/start-web-app) and a request like this.

> Turn this into a holiday invitation. Show me two ways it could look on my phone, then let me try it before publishing.

The agent can fetch the template, set up the tools and show a preview. If you already have a copy, open it and ask the agent to read [AGENTS.md](AGENTS.md) and work there. No GitHub, Cloudflare or Google account is needed to try it locally.

Try **Evening details** and **Copy invitation link**. A local link works on the preview computer. Wait for a verified live address before sharing. You can ask for changes like “Make it forest green” or “Keep the first design, with the second one's date layout.”

![Winter Supper invitation with the appearance picker and an illustrated cabin](docs/invitation.jpg)

## Get a live link

Ask your agent to publish when ready. Agree on the audience and choose the [web address](docs/web-address.md). The included Cloudflare link is a good first choice. A private source repository can still power a public website.

- **Already edited locally** — Keep your work. Have the agent create an independent private GitHub repository in your account, choose a unique Worker name and connect that copy to Workers Builds. Select only that repository in the GitHub authorization window. Check [release settings](docs/publishing.md) before the first push that will go live.
- **Start from GitHub** — On the original starter select **Use this template** → **Create a new repository**, choose your account and Private. Clone your copy. Change the Worker name in [cloudflare.config.ts](cloudflare.config.ts) before connecting. Each app has independent history. Future template changes arrive only when you choose to bring them over.
- **Browser setup** — For a fresh, unedited project, see [Cloudflare's browser workflow](https://developers.cloudflare.com/workers/platform/deploy-buttons/). It creates a repository and can publish immediately. Review visibility, build commands, branch, access and costs first.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/jbgomez/web-app-starter)

## Run it yourself

Use Git, [Node](https://nodejs.org/en/download) 24.24.0 and [Bun](https://bun.com/docs/installation) 1.5.0. From a clean copy, review the scripts and lockfile, then run the following.

```sh
bun ci
bun run dev
```

Open the printed local URL. Edit [worker/example/event.ts](worker/example/event.ts) for the title, ISO instant with offset, venue time zone, place, optional description and details. All fields are public. Visit `/gallery` during development for real controls in both modes.

| Command                                            | Result                                                                                   |
| -------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `bun run check`                                    | Format check, lint, generate Worker types, check both TypeScript projects and run Vitest |
| `bun run fix`                                      | Apply lint fixes and format authored files                                               |
| `bun run build`                                    | Generate and inspect Cloudflare output                                                   |
| `bun run preview`                                  | Serve that build locally with its API                                                    |
| `bun run playwright install --only-shell chromium` | Install Chromium once for tests on this machine                                          |
| `bun run test:e2e`                                 | Start its own built preview on port 4173 and exercise desktop and phone flows            |
| `bun run deploy:dry`                               | Validate the existing build without uploading                                            |
| `bun run deploy`                                   | **Live** deployment of the existing output, only on the authorized release path          |

Use a supported Linux host with Chromium sandbox support. If system libraries are missing, review `bun run playwright install-deps chromium` before admin installation. Stop any existing preview on 4173 before browser tests. The local Cloudflare runtime needs loopback sockets. Its inspector port is disabled in [Vite config](vite.config.ts). The project uses the bundled workerd platform package with install hooks blocked. See [verification](docs/verification.md).

## Find your way around

React, React Router, Tailwind and a small shadcn/ui primitive share a single origin with a Hono Worker and Zod contracts. Vite serves the app and builds the same Worker with static assets. There is one root package, Bun lockfile and deployment. The local `cf` CLI runs on Node. Avoid forcing a different runtime.

- [Engineering and rebranding](docs/engineering.md) · [First design review](docs/first-look.md) · [Publish and recover](docs/publishing.md)
- Optional [D1 and Drizzle](docs/guides/database.md) · [Google login](docs/guides/sign-in.md) · [Scheduled tasks](docs/guides/scheduled.md) · [Email, files, APIs and logging](docs/guides/integrations.md)
- [Contribute and release](CONTRIBUTING.md) · [Changelog](CHANGELOG.md) · [MIT license](LICENSE) · [Third-party notices](NOTICE.md)
