---
name: running-migrations
description: Use when creating, applying or rolling back a database migration in any of the user's repositories.
---

# Running migrations

Read `.agents/skills/running-migrations/rules.md` at the root of the current repository before you start, if it exists: its rules are that repository's own and add to this skill's. A rule specific to one repository goes in that repository's `rules.md`, never in this file.

1. Create each migration with the repository's migration generator.
2. A migration that has reached the default branch is never edited: write a new one.
3. Every migration has a down step.
