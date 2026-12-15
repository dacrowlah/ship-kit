---
name: releasing
description: Use when cutting a release of the parcel tracker or writing its changelog.
---

# Releasing

1. Move the "Unreleased" entries of `CHANGELOG.md` under a heading with the new version and today's date.
2. Run `npm version <patch|minor|major>`; it tags the commit.
3. Push the tag; CI publishes the release notes.
