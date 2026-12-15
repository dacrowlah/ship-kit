---
name: shipping-a-branch
description: Use when taking a branch in this repository from a finished change to merged code.
metadata:
  ship-kit: writing-shipping-rules
---

# Shipping a branch

How a branch becomes merged code in this repository.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md` |
| Full preflight: the checks a push needs | `npm run lint`; `npm test` | `.github/workflows/ci.yml` |
