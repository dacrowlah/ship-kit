---
name: release-procedure
description: How to cut a release of the widget service
type: reference
---

To cut a release:

1. Run `npm test` and `npm run build`; both must pass.
2. Bump the version with `npm version patch`.
3. Push the commit and its tag together with `git push --follow-tags`.

Gotcha: the changelog job fails when the tag arrives before its commit, so the tag is never pushed on its own.
