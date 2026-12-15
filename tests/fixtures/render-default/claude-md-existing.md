# Project

Keep this.

<!-- ship-kit-managed-begin {"template":"blocks/claude-md-workflow.md","version":"0.3.0","sha":"bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb","body":"f049aa92115557c9799de760ad1ea4d22d535251e68c1e76b3a4dcd7188d457d"} -->
## ship-kit workflow

- Start every change with `/ship-kit:develop`.
- Test code follows the same design rules as production code.
- Every change carries a test proving the behavior it claims, and a claimed guard is proven with a mutation: break the guard, watch the test fail, restore it.
- Run preflight before every push (`node .ship-kit/preflight.mjs`); the pre-push hook refuses a push without a receipt for the commit.
- After cloning, run `git config core.hooksPath .githooks` once so the pre-push hook is active.
- Fix blocking review findings in the same pull request that raised them; list the rest once as follow-ups, which the owner fixes or defers.
- Before any code review (your own changes, an uncommitted diff, a branch, or a pull request, including re-reviews), load `/ship-kit:converging-code-reviews`; keep this repository's own review rules (gates, what blocks here) in `.agents/skills/reviewing-changes/rules.md`.
- When you run a code review, local or on a pull request, run it with `/ship-kit:running-dual-code-reviews`. Neither review line applies to `/ship-kit:ship`'s own loop or the CI review seats: their convergence is the seats' aggregate, and a seat FAIL is part of the bar there.
- Plans are sequences of deployable pull requests, each safe to release on its own.
- Design documents state the current design only; history lives in git.
- Contributors must trust this folder in Claude Code before the repository's plugin settings (`.claude/settings.json`) take effect; until they do, the ship-kit skills silently do not load.
- Model tiers: write this repository's guidance on which model tier suits which kind of work beside this block, not inside it, because ship-kit rewrites the block on update.
<!-- ship-kit-managed-end -->
