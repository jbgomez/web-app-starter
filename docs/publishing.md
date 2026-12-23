# Publish and recover

Keep an owner's existing app intact. Confirm the Git remote, default branch, current Worker, permissions, last successful build and audience. Review the staged files for secrets and personal information. Never publish a real guest list, invite-only content or private data without tested access controls. Put runtime credentials in Worker secrets. Anything exposed by Vite to browser code is public.

## One deployment path

1. Finish the [address and cost review](web-address.md). Choose a unique lowercase name and change `worker.name` in `cloudflare.config.ts`. Update `package.json` for the new project and refresh the root lock with the pinned Bun when needed. Changing the Worker name after deployment can create a different Worker.
2. Keep one independent private repository under the recipient's account. For a new project, initialize Git on main, check ignored files and commit only intended changes. Verify identity with `gh api user --jq .login` when using GitHub CLI. After checking the destination is available, create with `gh repo create OWNER/APP --private --source=. --remote=origin --push` using the chosen names. Never set the template or setup skill as the app's push target.
3. For a new Worker, import that repository under Workers & Pages. For an existing Worker use Settings → Build. Verify [GitHub App access](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/) to only the intended repository. If missing, review the installation and individual authorization without disturbing existing selections. Match the Worker name, account, project root and production branch. Review all settings before authorizing the first build.
4. Configure [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) as below. Use the same check on previews. Confirm actual versions and a single dependency install in logs. The deploy button may supply different commands. Never connect a second automatic deployer.

| Setting                                                                                | Value for the unbound starter                                            |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Root and production branch                                                             | Repository root, `main`                                                  |
| [Build variables](https://developers.cloudflare.com/workers/ci-cd/builds/build-image/) | `NODE_VERSION=24.24.0`, `BUN_VERSION=1.5.0`, `SKIP_DEPENDENCY_INSTALL=1` |
| Build                                                                                  | `bun ci && bun run check && bun run build`                               |
| Production deploy                                                                      | `bun run deploy`                                                         |
| Non-production version upload                                                          | `bun run cf workers versions create --prebuilt`                          |

This uses the same `.cloudflare/output/v1` inside each job. Pushes to the production branch now publish. For a Worker with data or external effects, disable preview triggers until isolated. A version URL can share production bindings. Use a distinct staging Worker and mode with separate test resources, synthetic data and no actual jobs, mail or secrets. Prove preview writes cannot reach production. For [cf Previews](https://developers.cloudflare.com/cf/projects/) follow its preview build rules. Production build output cannot be reused as a cf Preview.

## Verify and recover

Check the build commit and active deployment, then open the actual HTTPS URL. Test `/api/health`, direct navigation, the main action and access denial on every reachable hostname. Report the URL, audience, deployment trigger and remaining account steps. On the next authorized edit, verify the pushed revision goes live.

If a change breaks the site, revert the offending commit on a short branch with `git revert BAD_COMMIT`, run checks and review the diff. Merge through the normal path and confirm the restored journey and health response. For an urgent incident use the owner's authorized [Worker rollback](https://developers.cloudflare.com/workers/configuration/versions-and-deployments/rollbacks/) and reconcile Git before the next push. Code rollback leaves data, DNS, credentials and schema untouched. Plan compatible data migrations, exports and restore drills separately.
