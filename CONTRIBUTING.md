# Contributing

Keep the default preview account-free. Read [AGENTS.md](AGENTS.md). Describe the owner's task and include reproducible steps, tests, both themes and phone evidence for visible changes. Avoid real data, unrelated changes and generated files. Report sensitive issues privately to the maintainer.

Run `bun ci`, `bun run check`, `bun run build`, `bun run test:e2e` and `bun run deploy:dry`. See [setup](README.md) for Chromium. Exercise the preview and keep the tree clean. This is a template, so submitted code must be redistributable with its notices.

## Release the template

1. Document the change and any migration in [CHANGELOG.md](CHANGELOG.md). Review dependencies, licenses, tracked files, privacy and commands. For upstream guidance changes, review both git diffs, replace the full selected snapshot including notices, update paths, LF digests and revisions in [the manifest](docs/ui-sources.json), then update its digest in the handoff test and align the companion manifest. Never edit imported guidance during normal UI work.
2. Test a clean committed copy and each deliberate failure described in [verification](docs/verification.md). Publish the reviewed commit to the original public template. Verify anonymous access, the template flag, documentation and deploy link. Recheck a fresh export. Create a versioned release with `gh release create vX.Y.Z --target FULL_COMMIT --title vX.Y.Z --notes-file RELEASE_NOTES.md` using the actual version, tested SHA and prepared notes.
3. In [Start a Web App](https://github.com/jbgomez/start-web-app) follow its release instructions. Pin that full commit and the root directory, then test clean retrieval and both example products before releasing the skill. Keep released tags immutable. Publish a patch for a correction. Existing apps remain independent.
