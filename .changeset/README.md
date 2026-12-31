# Changesets

This directory tracks pending version bumps and changelog entries.

When your PR changes a package in `apps/*` or `packages/*`, run:

```bash
pnpm changeset
```

Pick which package(s) changed, the bump type (patch/minor/major), and write a
one-line summary. Commit the generated `.changeset/*.md` file with your PR —
it's what the release workflow reads to bump versions and update each
package's `CHANGELOG.md` after merge.

See https://github.com/changesets/changesets for the full docs.
