# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Run `make check` (lint and tests) before every push; the pre-push hook in `.githooks/pre-push` runs it too. Turn the hook on once per clone with `git config core.hooksPath .githooks`.
- Pull requests target `main` and are squash-merged.
- Docs-only changes are committed straight to `main`.
- A pull request title starts with `fix:`, `feat:` or `chore:`.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
