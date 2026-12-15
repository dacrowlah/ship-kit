---
name: reviewing-changes
description: Use when reviewing a change in this repository, or answering a review of your own change.
metadata:
  ship-kit: writing-review-rules
---

# Reviewing changes

This repository's code-review rules: what blocks a merge, what is a follow-up, and the checks a change passes. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Checks a change passes before review | `<command>`; `<command>` | `<the CI workflow, hook or documented rule that runs or requires each command>` |
| Written standards | `<path>` | `<file that names it>` |
| Who approves and merges a pull request | not yet established | `<CODEOWNERS or CONTRIBUTING, when one names them>` |
| Where the simplification pass and each review round are recorded | not yet established | - |

A check is a command that a CI workflow, a hook or a documented rule runs or requires; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the user before relying on it.

## The rules, in `reference.md` beside this file

- "Simplification pass: once, before round one": read it when your own change is written, before its first review round.
- "What blocks": read it before the first review round; state the bar to whoever receives the findings and review to it.
- "Follow-ups": read it when you report findings below the bar.
