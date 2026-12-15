---
name: release-checklist
description: Use when preparing a release branch, opening its pull request or merging it in this repository.
---

# Release checklist

- Every release branch needs a changelog entry before its pull request opens.
- Tag the squash commit `v<version>` after the merge.
- Run `make check` once more on the release branch before the tag.
