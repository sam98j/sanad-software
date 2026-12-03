# Contributing

Thanks for contributing to the Sanad Software website. Full context on the stack,
content model and design language lives in [AGENTS.md](./AGENTS.md).

## Workflow

1. Branch from `master` using a short-lived, prefixed name:
   `feat/pricing-tiers`, `fix/arabic-mono-font`, `test/contact-form`,
   `docs/testing`, `chore/bump-astro`.
2. Keep commits atomic and use [Conventional Commits](https://www.conventionalcommits.org/):
   `type(scope): imperative summary` in 72 characters or fewer. The body explains
   *why*; reference issues with `Closes #12` or `Refs #12`.
3. Run the full pipeline before pushing:

   ```bash
   npm run test:all
   ```

   This runs `astro check`, the Vitest unit suite and the Playwright E2E suite
   (which builds the site and serves it on port 4322).
4. Open a pull request against `master` and fill in the template. Keep PRs small
   and focused; include before/after screenshots for UI changes.
5. Wait for the `check`, `e2e` and `build` CI jobs to pass, resolve review
   conversations, then **squash-merge**. The PR title becomes the commit message.
6. Delete the branch after merge.

## Rules

- Never commit to `master` directly once branch protection is enabled; all changes
  go through a PR.
- Do not commit `dist/`, `.astro/`, `node_modules/`, coverage or Playwright
  artifacts. These are ignored already.
- Never commit secrets, tokens or `.env` files. Use GitHub Actions secrets.
- Do not force-push shared branches. On your own branch, use
  `git push --force-with-lease` after a rebase.
- Keep history linear: rebase on `master`, squash-merge PRs, no merge commits on
  `master`.
- Content changes must keep English and Arabic in sync; the unit tests enforce
  structural parity and will fail otherwise.

## Releases

Releases are annotated semver tags created from `master`:

```bash
git tag -a v1.2.3 -m "v1.2.3"
git push origin v1.2.3
```

Create the matching GitHub Release from the tag with generated notes. Never move
or delete a published tag.

## Repository settings (one-time, when the remote is created)

- Default branch: `master`.
- Protect `master`: require a PR, require the `check`, `e2e` and `build` status
  checks, require conversation resolution, block force-pushes and deletion, and
  require linear history.
- Enable Dependabot for npm and GitHub Actions, plus secret scanning / push
  protection if the plan allows it.
- Keep the Actions token read-only by default (`permissions: contents: read` is
  already set in the workflow).
