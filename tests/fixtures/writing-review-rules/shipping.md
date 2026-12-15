# Shipping rules

How a branch becomes merged code in this repository.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md` |
| Full preflight: the checks a push needs | `npm run lint`; `npm test` | `.github/workflows/ci.yml` |

## Repository rules

| Rule | Source |
|---|---|
| A pull request needs one approving review before it merges. | moved from `CLAUDE.md` |
| A pull request that edits an existing file in `migrations/` instead of adding a new one does not merge. | moved from `CLAUDE.md` |
