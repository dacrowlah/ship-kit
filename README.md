# ship-kit

A Claude Code plugin for shipping with review gates: dual CI review (general +
adversarial), design-doc review mode, defect-shape mining, and a local
preflight/ship loop. Built on [superpowers](https://github.com/obra/superpowers).

Status: under construction. The design lives in `docs/design/`.

## Install

```
/plugin marketplace add anthropics/claude-plugins-official
/plugin marketplace add dacrowlah/ship-kit
/plugin install ship-kit@ship-kit
```

Installing ship-kit also installs its declared dependency, `superpowers`,
from the `claude-plugins-official` marketplace. A dependency from another
marketplace resolves only when that marketplace is already added, which is
why the first line adds it; skip it if you have added it before.

## Skills

Each skill is a procedure an agent follows when its description matches the
task. "Writes" names what the skill itself produces. `writing-repository-skills`,
the four writers (`writing-review-rules`, `writing-shipping-rules`,
`writing-cloud-agent-rules`, `writing-dispatch-facts`), `auditing-agent-memory`
and `auditing-repository-skills` show each file and stop for the user's
approval before they write. `bootstrapping-a-project` stops at the spec, the
conventions brief, the index and links, the doc-set review gate and the
hand-off.

| Skill | What it does | Writes |
|---|---|---|
| `auditing-agent-memory` | Inventories an agent's memory stores, gives each item one home in the repository (docs, a repository skill, `AGENTS.md`), and then reduces the memory. | A table and drafts for approval; after approval, the approved `docs/` files and repository skills, their links and index lines, edits to the user's global instructions, and memory cleanup. |
| `auditing-repository-skills` | Plans how a repository's own skills and instruction rules fit ship-kit's: contradicting, stale, overlapping and duplicated rules. | An integration plan per file read, sorting each rule into one of six kinds (contradicting, stale, overlapping, duplicating, refining a user-level skill, specific to the repository). After the user's yes to a file's plan: its edits, runs of the writer skills it names, `CLAUDE.md` replaced by a link to `AGENTS.md` where the plan says so, reverse links for unmarked skills, and deletion of a skill the plan empties on its own yes. |
| `bootstrapping-a-project` | Takes a new project from idea through research, a reviewed design spec, standards and a scaffold, with stops for the user's approval. | The project's design spec, `docs/` standards, repository skills (including `writing-tests` and its link), the `AGENTS.md` index, `CLAUDE.md` as a link to `AGENTS.md` (a real `CLAUDE.md` is kept on the user's no), a numbered rulings file, `docs/decisions/ledger.md`, and the scaffold. |
| `converging-code-reviews` | Sets the bar a review holds a change to, labels findings, and decides what blocks and when review is done. | Nothing in the repository except fixes to your own change; a fix is first applied in a scratch copy and checked against the reviewer's probes. |
| `hunting-defect-shapes` | The adversarial seat of the pull request review: hunts the change for defects, shape by shape, through the hunt lists. | Nothing; it returns the JSON object `review/contract/output.md` defines. |
| `mining-defect-shapes` | Mines merged pull requests, commit history and review comments for defect shapes and proposes a change to one hunt list. | A proposed hunt list in a scratch directory, and the diff against the current list printed; no commit or pull request. |
| `planning-deployable-pr-sequences` | Turns a design or requirements into a plan of pull requests, each with its own files, tests and checks and mergeable on its own. | Nothing; the plan is the agent's output. |
| `proving-tests-can-fail` | Proves a guard test can fail by mutating the one production line it claims to catch, watching it go red, then restoring the file. | Mutates the production line in place after copying the file to a scratch backup, then restores it from that copy and checks it with `cmp`; when the test stays green, it fixes the test's assertion or fixture in the same change. The mutation and red output are recorded in the pull request body. |
| `reviewing-design-documents` | Sets how a design document or plan is drafted and reviewed: rulings first, the document shape, a review budget before round one, and when review stops. | The revisions that fold in review findings, a note on the plan task for each remaining non-blocking finding, and, when someone asks for "one more round", that request and its answer in the review record. |
| `reviewing-for-correctness` | The general seat of the pull request review: reports the correctness defects a careful reader of the diff can confirm. | Nothing; it returns the JSON object `review/contract/output.md` defines. |
| `running-dual-code-reviews` | Runs a review with reviewer subagents: briefs them, treats reports as claims to check, loops rounds, and posts a round's result when asked. | Nothing in the repository except fixes to your own change; a ledger of reviewed states; a pull request review comment only when the user asked for one. Reviewers work in copies outside the working tree. |
| `simplifying-a-change` | One pass over the author's own diff before review round one: removes what the change does not need, without changing behaviour. | Edits to the diff that delete more than they add, and a one-line record of the pass. |
| `watching-pr-checks` | Waits for a pull request's checks, or for the runs on a merge commit, and ends with one result so a wait never ends in silence that looks like success. | Nothing; it prints a summary through `scripts/watch/`. |
| `writing-a-memory-write-gate` | Writes a hook for the user's own settings that stops the agent before it writes to its memory and asks whether there is a better place for it. | A script and a settings entry in the user's setup, after the user approves both. |
| `writing-cloud-agent-rules` | Writes a repository's rules for cloud agent jobs: setup, branch choice, long commands, GitHub use, review and reporting. | The repository skill `running-a-cloud-job`, with its `rules.md`, link and index lines (`AGENTS.md` created when missing); and edits removing the rules it now carries from `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md` and `docs/`. |
| `writing-dispatch-facts` | Writes a repository's dispatch facts: where worktrees go, which gates run, what may run at once, how a brief is written, which model tier does what. | The repository skill `dispatching-agent-work`, with its `rules.md`, link and index lines (`AGENTS.md` created when missing); and edits removing the rules it now carries from `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md` and `docs/`. |
| `writing-repository-skills` | Adds a skill to a repository in a layout Claude Code and other coding agents both read, or a global skill with per-repository refinements. | `.agents/skills/<name>/SKILL.md` (and a `rules.md` for a marked skill), a link under `.claude/skills/`, and index lines in `CLAUDE.md` and `AGENTS.md`. In global mode: `~/.agents/skills/<name>/SKILL.md`, a link under `~/.claude/skills/`, and a per-repository `.agents/skills/<name>/rules.md`. |
| `writing-review-rules` | Writes a repository's code-review rules: what blocks a merge. | The repository skill `reviewing-changes`, with its `rules.md`, link and index lines (`AGENTS.md` created when missing); and edits removing the rules it now carries from `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md` and `docs/`. |
| `writing-shipping-rules` | Writes a repository's shipping rules: how a branch is pushed, reviewed, opened as a pull request and merged. | The repository skill `shipping-a-branch`, with its `rules.md`, link and index lines (`AGENTS.md` created when missing); and edits removing the rules it now carries from `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md` and `docs/`. |

## What runs on your machine

Plugin hooks and scripts run as you, outside any sandbox. This section is the
complete inventory of what ships; nothing else runs.

### Hooks

None.

### Scripts

| Path | What it does | Network |
|---|---|---|
| `scripts/lib/` | Libraries imported by the scripts below and by tests; never run on their own. | None |
| `scripts/mining/collect.mjs` | Collects evidence for a defect-shape mining pass: merged PRs since a date with their comments and reviews, commit subjects, a hunt list and its history, and the review state markers in comments (labelled unverified). Writes only to the directory you pass with `--out`; never commits or pushes. | `gh` calls to the current repository's GitHub API |
| `scripts/check-template-secrets.mjs` | Maintainer check run in this repository's CI: fails when a workflow template assigns a literal value to a credential-shaped key. No skill runs it. | None |
| `scripts/assert-test-globs.mjs` | Maintainer check run in this repository's CI before the test suite: fails loudly if a test glob matches zero files, if a `scripts/**` module has no paired test at its conventional path, or if that test, run alone, fails, passes no test or never loads its module. No skill runs it. | None |
| `scripts/watch/watch-pr-checks.sh` | Polls `gh pr checks` for a PR until nothing is pending, then prints one summary line and one line per failed or cancelled check; raises an alarm when no checks appear. | `gh` calls to the current repository's GitHub API |
| `scripts/watch/watch-merge-deploy.sh` | Polls `gh run list` for a full merge-commit SHA until every run completes, then prints one summary line and one line per run that did not succeed; refuses a short SHA. | `gh` calls to the current repository's GitHub API |

No script sends data anywhere except `gh` calls to your repository's own
GitHub API, and each row above says whether its script makes any.

## Secrets

This release needs no secrets and ships no workflow templates. A template
that needs a credential references it only as `${{ secrets.NAME }}`, and
every such `NAME` is listed here in the release that adds it. Examples in
this repository use obviously fake placeholders such as `sk-ant-EXAMPLE`.

## License

MIT
