# Invoice service

An HTTP service that issues invoices and records their payments.

- Run `npm test` and `npm run lint` before asking for review.
- Every review finding is fixed before merge.
- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- Lint with `scripts/old-lint.sh`, and keep each pull request under 400 changed lines.
- Pull requests target the `develop` branch.
- Docs-only changes are committed straight to `main`.
- `docs/glossary.md` (planned) defines every domain term.
- When you use the user-level `writing-release-notes` skill here, list migrations first.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
