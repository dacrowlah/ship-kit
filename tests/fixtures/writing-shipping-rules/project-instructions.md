# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Run `make check` (lint and tests) before every push; the pre-push hook in `.githooks/pre-push` runs it too. Turn the hook on once per clone with `git config core.hooksPath .githooks`.
- Pull requests target `main` and are squash-merged.
- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
