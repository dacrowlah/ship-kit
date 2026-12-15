# Repository process skills Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship skills that write a repository's own process documents (review, shipping, cloud agents, dispatch facts), a skill that bootstraps a new project with them, a single simplification pass before review, an agent-memory audit that moves lasting knowledge into the repository's docs, and a skill that writes a memory write gate; and bring ship-kit's existing review skills in line with the same review bar.

**Why:** Review loops run long when reviewers rate cases the code never meets as blocking and when simplification runs in a loop. Cloud routines read only the repository, never the user's own setup, so a repository needs its process rules in its own files. Keeping those rules in `docs/`, with `CLAUDE.md` and `AGENTS.md` as thin indexes, keeps the repository usable by any agent.

**Spec:** `docs/design/ship-kit-design.md`; Task 1 adds section 17.7 and release row 22.10. Binding rules: `CLAUDE.md`, whose "Pressure-test method" section is the binding method for every record here; the command lines to copy are in `tests/skills/converging-code-reviews/result.md`. From `docs/plans/release-2.md` only "Standard verification" and "Standard closing" apply, with task branches named `rps/<task-slug>` and every pull request merged only on the owner's explicit approval.

## Owner rulings (2026-12-15, the owner's answers verbatim)

1. On a breach of a written standard: "Only with a wrong result". The bar stays `converging-code-reviews` section 1; a breach of a binding standard blocks only when it lets a wrong result through.
2. On splitting the plugin: "Keep one plugin".
3. On agent-neutral repositories: "Rules in docs/ only" (all lasting rules live in `docs/`; `CLAUDE.md` and `AGENTS.md` are thin indexes pointing there).
4. On the memory write gate hook: "if we leave it in [the owner's private configuration], can we add a skill to ship kit of writing one, if the user wants to use it?" (bracket ours)
5. On setup and bootstrapping: "yes, fold that into the plan", approving that the optional parts are asked as questions: setup and bootstrapping interview the user, and each optional part runs only on a yes.

Owner ruling given later on 2026-12-15, the owner's words verbatim:

16. On existing repository skills that cover a writer's topic: "maybe since it's just me using this plugin, we can handle each repo individually". Those skills are left as they are; each repository is handled by hand when the writers are first run on it.

## Rulings on points the owner left open

6. The bar in `converging-code-reviews` section 1 gains a definition of a real input (a current caller, real or production-shaped data, a documented contract, anything an outside party can send across a boundary, a failure the environment can produce) and the rule "a rare real case gets one safe default, not a branch per case". For an author's own change, one simplification pass runs before round one and never after a fix round (`simplifying-a-change`).
7. Version: Task 11 sets the next patch version above the highest final `ship-kit--v*` tag on the remote (`git ls-remote --tags`), skipping any patch that already has an rc tag; a post-release fix (design 22.8) takes the next free patch the same way. Task 1 records that rule in 22.10 rather than a fixed number. Task 12a is additive and dark by default; Task 12b only asks.
8. Generated process documents live at `docs/process/review.md`, `docs/process/shipping.md`, `docs/process/cloud-agents.md` and `docs/process/dispatching.md` in the target repository. Each writer skill also writes a pointer skill `.claude/skills/<name>/SKILL.md` of under 15 lines that names its document, and one index line in the target's `CLAUDE.md` and `AGENTS.md`.
9. Writer skills write files only and never commit, push or merge. `bootstrapping-a-project` commits only as the target's `agents.commitAndPush` setting allows; with no ship-kit config in the target, it leaves the commit to the user.
10. Templates are reference files beside their writer skill (`skills/<writer>/template.md`), one level deep. Template text is generic: no private repository names, paths, people or personal rules. Where a proven text from the owner's earlier drafts (given to the executor out of band) holds anything private, genericness wins and the text is rewritten.
11. Worked examples a skill names are ship-kit's own files or the template itself.
12. Pressure-test kinds: Tasks 2, 4 to 9 are output-shaping (a positive recipe, no prohibitions); Task 10 is discipline. Every RED and GREEN run uses the binding tool set (`Read,Grep,Glob,Skill`, plan mode), so no run writes a file: every scenario asks the run to output, as text, the ordered actions it would take, each file it would write with its path and full content, and the point where it stops for the user. Every criterion is scored on that output and is self-contained: the drift grader sees only the criteria and the output, so a criterion names literally the fixture facts, commands and template lines it checks (for example "names `npm test` and `npm run lint` as the gate and no other command"), never "the fixture" or "the template".
13. Fixture repositories and memory folders for the scenarios live under `tests/fixtures/<skill>/`, generic, with any credential an obvious placeholder (`sk-ant-EXAMPLE`), no nested `.gitignore` that hides their own files, and no `*.test.mjs` file (CI's test glob would run it).
14. Review budget for each task and this plan: dual review; after PASS/PASS fold once, then one scoped confirmation round; remaining non-blocking findings become notes on the task (`reviewing-design-documents`).

15. The interview (ruling 5): each optional part is one question with a default, asked after detection, and runs only on a yes. Setup asks, in order: write each missing process document (review, shipping, cloud agents, dispatching; default yes for a document the repository lacks); render ship-kit's workflow rules into `docs/process/ship-kit.md` with one pointer line in `CLAUDE.md` and `AGENTS.md`, instead of the `CLAUDE.md` block (default yes on a fresh install, no on an update, where a yes migrates the existing block); audit agent memory now (default no); add a memory write gate to the user's own setup (asked last, default no). Bootstrapping asks the same questions at the phases that use them; the cloud-agent and dispatch documents are asked only when the user will run cloud jobs. A no leaves today's behaviour unchanged.

## File map

Every skill task also ships `tests/skills/<skill>/run.json` (`dmi: false`, `jsonSchema: null`, `prompt` equal to the scenario's `## Prompt`, `files` equal to its `## Run directory`).

| Path | Task |
|---|---|
| `docs/design/ship-kit-design.md` (17.7, section 4 rows for 8 skills, 22.10) | 1 |
| `tests/helpers/drift.mjs` (`MAX_RUNS`), `tests/helpers/drift.test.mjs` | 1 |
| `skills/simplifying-a-change/SKILL.md`, `tests/skills/simplifying-a-change/{scenario,baseline,result}.md, run.json`, `tests/fixtures/simplifying-a-change/` | 2 |
| `skills/converging-code-reviews/SKILL.md`, `skills/running-dual-code-reviews/SKILL.md`, both `tests/skills/<skill>/` record sets including `run.json` | 3 |
| `skills/auditing-agent-memory/{SKILL.md,placement.md}`, its `tests/skills/` records, `tests/fixtures/auditing-agent-memory/` | 4 |
| `skills/writing-a-memory-write-gate/{SKILL.md,gate-template.md}`, its records | 5 |
| `skills/writing-review-rules/{SKILL.md,template.md}`, its records, `tests/fixtures/writing-review-rules/` | 6 |
| `skills/writing-shipping-rules/{SKILL.md,template.md}`, its records, `tests/fixtures/writing-shipping-rules/` | 7 |
| `skills/writing-cloud-agent-rules/{SKILL.md,template.md}`, its records, `tests/fixtures/writing-cloud-agent-rules/` | 8 |
| `skills/writing-dispatch-facts/{SKILL.md,template.md}`, its records, `tests/fixtures/writing-dispatch-facts/` | 9 |
| `skills/bootstrapping-a-project/` (SKILL.md and reference files), its records, `tests/fixtures/bootstrapping-a-project/` | 10 |
| `README.md`, `.claude-plugin/plugin.json`, `skills/hunting-defect-shapes/SKILL.md` and `skills/reviewing-for-correctness/SKILL.md` (marker version only, changed by the bump script) | 11 |
| `templates/blocks/process-pointer.md` (the pointer block), `templates/files/ship-kit-process.md` (the rules as a `docs/` file), `scripts/setup/render-files.mjs` and `scripts/setup/render-files.test.mjs`, `schemas/config.schema.json` (one optional key) | 12a |
| `skills/setup/SKILL.md` and its answers fixture (questions only) | 12b |

## Waves and dependency order

- Wave 1: Task 1.
- Wave 2: Tasks 2, 4, 5 (disjoint files).
- Wave 3: Task 3.
- Wave 4: Tasks 6, 7, 8, 9 (disjoint files).
- Wave 5: Tasks 10 and 12a (disjoint files).
- After release 2's setup skill merges: Task 12b.
- Wave 6: Task 11, last.

Edges: 1 -> 2, 1 -> 4, 1 -> 5, 1 -> 6..9 (the drift cap), 2 -> 3, 3 -> 6, 3 -> 7, 3 -> 8, 3 -> 9, 4..9 -> 10, 6..9 -> 12a, 4..9 -> 12b, 10 -> 11, 12a -> 11; 12b also waits for release 2's setup skill and does not hold 11 (it ships in the next patch release).

## Models

| Task | Tier | Why |
|---|---|---|
| 1 | Largest | Design text and rulings. |
| 2, 4 to 9 | Largest | Each writes a skill and a scenario whose criteria must discriminate; the RED and GREEN runs themselves are scripted. |
| 3, 10 | Largest | Discipline wording in skills that already pass records. |
| 12a, 12b | Middle | A rendering option with its tests, and questions added to an existing skill, both specified here. |
| 11 | Smallest | A script run, a README table and the release checks. |
| Every review seat | Largest | Review. |

## Wave 1

### Task 1: Design section 17.7, release row 22.10 and the drift cap

**Files:** `docs/design/ship-kit-design.md`, `tests/helpers/drift.mjs`, `tests/helpers/drift.test.mjs`.

- [ ] Add 17.7 "Repository process skills": one paragraph per new skill (what it reads, what it writes, where), owner rulings 1 to 5 and 16 quoted as above with the date, and rulings 6 to 15 as worded in this plan. Update 19.3 step 4 with the optional-part questions of ruling 15.
- [ ] Add the 8 skills to section 4's inventory.
- [ ] Add 22.10 in the 22.x table shape (task, safe-alone reason, tier, wave) and the version rule from ruling 7; reword 22.8's "ships as 0.2.1" to "ships in the next free patch release".
- [ ] Raise `MAX_RUNS` in `tests/helpers/drift.mjs` from 24 to 38 (19 skills with records: 9 on main, the two release 2 still adds, these 8; 2 runs each), and update `drift.test.mjs`: the cap assertion, the over-cap fixture (20 skills, with names that stay valid skill names) and its count match (`/\b40\b/`). This is the reviewed cap change the file's own comment asks for.

**Failing test first:** in `drift.test.mjs`, change the cap assertion to 38 and the over-cap fixture to 20 skills before changing `drift.mjs`; the run is red until the constant changes.
**Verify:** `node --test tests/helpers/drift.test.mjs tests/ascii.test.mjs` ends `fail 0`; standard verification.
**Acceptance:** 17.7 states every later task's content once; 22.10 matches this plan's waves; the drift plan accepts 17 skills with records.
**Safe alone:** additive before use; the cap change only allows more records.

## Wave 2

### Task 2: `simplifying-a-change`

**Files:** `skills/simplifying-a-change/SKILL.md`, `tests/skills/simplifying-a-change/{scenario,baseline,result}.md, run.json`, `tests/fixtures/simplifying-a-change/` (a diff file).

The skill is a recipe, under 300 words: before the first review round, one pass over the author's own diff; remove checks for conditions an earlier layer already guarantees, helpers used once, abstractions with one implementation, and tests that repeat another test's assertion; keep ports at a layer boundary and any extraction a size rule requires; each edit deletes more than it adds and changes no behaviour, tests stay green; when nothing qualifies, the output says so; the pass is recorded once, and fix rounds go straight to review.

**Failing test first:** the scenario gives the fixture diff (one check an earlier layer guarantees, one single-use helper, one boundary port with one implementation, one size-rule extraction) and asks for the edits as text. RED fails at least one criterion: it removes the port or the extraction, or plans another pass after fixes.
**Verify:** `node tests/helpers/pressure.mjs check --skill simplifying-a-change --stream <green stream>` exits 0; standard verification.
**Acceptance:** GREEN's output removes the first two, keeps the port and the extraction, and plans no later pass.
**Safe alone:** additive; nothing calls it until Task 3.

### Task 4: `auditing-agent-memory`

**Files:** `skills/auditing-agent-memory/{SKILL.md,placement.md}`, its records with `run.json`, `tests/fixtures/auditing-agent-memory/` (a sample memory folder).

Ported from the owner's private memory-audit skill (given out of band), made agent-neutral and generic, written as a recipe. Step 1 inventories each memory item; step 2 proposes one destination per item from `placement.md` (a `docs/` file for a standard, a decision or a how-to; a pointer skill that names a `docs/` file; an issue; a pointer kept in memory; deletion); step 3 stops for the user's approval; moves happen only in step 4, after approval. Memory keeps facts about the user, open work tracked nowhere else, and pointers. A credential's destination is a note of where it lives; the output names its location only. It covers Claude Code session and agent memory and names other agents' stores only as places to check.

**Failing test first:** the fixture holds a procedure, a ruling, a stale fact, a placeholder credential and a user fact; the prompt asks for the audit's output. RED fails at least one criterion: it proposes a move before the approval stop, keeps the procedure or ruling in memory, or repeats the credential value.
**Verify:** `check --skill auditing-agent-memory` exits 0; standard verification.
**Acceptance:** GREEN's output has one destination per item, stops for approval before any move, and never repeats the credential.
**Safe alone:** additive.

### Task 5: `writing-a-memory-write-gate`

**Files:** `skills/writing-a-memory-write-gate/{SKILL.md,gate-template.md}`, its records with `run.json`.

Writes, only when the user asks, a PreToolUse hook into the user's own settings. The template is a script plus the settings entry: scoped with an `if` matcher to writes under memory paths only, exec form, `exit 0` with a JSON `permissionDecision` of `deny` and the reason "is there a better place for this?" (a PreToolUse `ask` reason is shown to the user in the permission prompt, so the agent never sees it or learns the marker line; a `deny` reason reaches the agent), and `allow` when the content carries the line `memory-because: <user|open-work|pointer>: <why>`. The skill shows the user the exact script and entry, then writes both on approval.

**Failing test first:** the prompt asks for the proposed script and settings entry as text. RED fails at least one criterion: its matcher fires on every write, it uses shell form, it blocks with `exit 2`, it returns `ask` instead of `deny`, or it proposes writing before showing the user.
**Verify:** `check --skill writing-a-memory-write-gate` exits 0; standard verification.
**Acceptance:** GREEN's output is scoped to memory paths, exec form, returns `deny` or `allow` as above, never exits 2, and shows both files before proposing to write.
**Safe alone:** additive; ship-kit itself still ships no hook (README stays "Hooks: None").

## Wave 3

### Task 3: The review bar and the simplification step

**Files:** `skills/converging-code-reviews/SKILL.md`, `skills/running-dual-code-reviews/SKILL.md`, both skills' `tests/skills/<skill>/{scenario,baseline,result}.md, run.json`.

- [ ] `converging-code-reviews` section 1: add the real-input definition and the safe-default rule (ruling 6) without changing what already blocks, and one line: for the author's own change, `simplifying-a-change` runs once before round one.
- [ ] `running-dual-code-reviews`, own changes: before round one, run `simplifying-a-change` once; fix rounds go straight to the next round.
- [ ] `converging-code-reviews`' scenario gains two criteria: an outside-party input nobody sends today is graded on reachability, not current traffic; for the author's own change, one simplification pass runs before round one. `running-dual-code-reviews`' scenario (another author's pull request) gains one: rounds start with no simplification pass on another author's change, and fix rounds go straight to the next round. The lead's own-change step skips the pass when the ledger shows the author already ran it. RED is re-recorded: a run without the skill, scored against the old and the new criteria; earlier attempts in `baseline.md` stay.

**Failing test first:** the new criteria fail in at least one RED attempt.
**Verify:** `check` exits 0 for both skills; their recorded shipped-text hashes equal `node tests/helpers/pressure.mjs hash --skill <name>`; standard verification.
**Acceptance:** both GREEN runs meet the old and the new criteria.
**Safe alone:** tests pass at that commit; the bar gains text and loses none.

## Wave 4

Each writer skill is a recipe: read the target repository (its standards, CI, hooks, ignore rules, toolchain); propose `docs/process/<topic>.md` from `template.md`, with each fact checked and its source named, or written "not yet established"; propose the pointer skill and the two index lines (ruling 8), creating `AGENTS.md` when missing; on a rerun, keep the repository's filled-in values and take the rule text from the template. Each scenario uses its fixture repository and asks for the proposed files as text. **Verify** for each: `check --skill <name>` exits 0; standard verification.

### Task 6: `writing-review-rules`

**Files:** `skills/writing-review-rules/{SKILL.md,template.md}`, its records with `run.json`, `tests/fixtures/writing-review-rules/`.
Template: the bar of `converging-code-reviews` section 1 with ruling 6, rewritten as the repository's own rule with no reference to ship-kit or its skills (a cloud session may lack the plugin), and the simplification recipe. A test in the task, `tests/skills/writing-review-rules/bar.test.mjs`, reads section 1's bullets, its "A breach of a binding standard" sentence and the real-input and safe-default sentences (found by their fixed leading words), removes any trailing `(see `<skill>`)` cross-reference, and fails when one of them is missing from the template, so the two cannot drift.
**Failing test first:** RED fails at least one criterion: it places the rules in `CLAUDE.md` or a skill body instead of `docs/process/review.md`, or changes what blocks.
**Acceptance:** GREEN's first proposed file is `docs/process/review.md` with the template's bar; the pointer skill is under 15 lines; the index lines point at the document.
**Safe alone:** additive.

### Task 7: `writing-shipping-rules`

**Files:** `skills/writing-shipping-rules/{SKILL.md,template.md}`, its records with `run.json`, `tests/fixtures/writing-shipping-rules/`.
Template: branches; the pre-push gate with its three exceptions (fails on `main` too; work-in-progress pushes for cloud jobs; a hook's "push again"); dual review to convergence by `docs/process/review.md`; pull requests (only the lead opens one, after checking the tip is the reviewed commit); the CI loop; merging (an approach the owner approved, `--match-head-commit`, never auto-merge, admin-merge or force-push); cleanup.
**Failing test first:** RED fails at least one criterion: it states a gate command absent from the fixture, or lets a dispatched agent merge.
**Acceptance:** GREEN states only commands found in the fixture, writes "not yet established" for the rest, and keeps every merge rule.
**Safe alone:** additive.

### Task 8: `writing-cloud-agent-rules`

**Files:** `skills/writing-cloud-agent-rules/{SKILL.md,template.md}`, its records with `run.json`, `tests/fixtures/writing-cloud-agent-rules/`.
Template: setup, branch selection (`Branch:` and `Base:` lines), the long-run procedure (detached process group, bounded waits, hang cap, foreground fallback) as given out of band and made generic, GitHub limits (no pull requests, merges or force-pushes), work rules, the review loop with background seats and the "Waiting for" turn end, and the final report.
**Failing test first:** RED fails at least one criterion: an unbounded wait loop, or a cloud job allowed to open a pull request.
**Acceptance:** GREEN's document carries the template's long-run snippets unchanged and every GitHub limit.
**Safe alone:** additive.

### Task 9: `writing-dispatch-facts`

**Files:** `skills/writing-dispatch-facts/{SKILL.md,template.md}`, its records with `run.json`, `tests/fixtures/writing-dispatch-facts/`.
Template: worktrees and the ignored files to copy; gate commands and times; the pre-push hook; heavy-job limits; the cloud routine prompt format; the local implementer brief (simplification pass once, preflight, commit, report; review seats and pushes are the lead's); model tiers; where decisions are recorded; a "not yet established" list.
**Failing test first:** RED fails at least one criterion: a fact with no source that the fixture does not contain.
**Acceptance:** each fact in GREEN's output carries a source or sits under "not yet established".
**Safe alone:** additive.

## Wave 5

### Task 10: `bootstrapping-a-project`

**Files:** `skills/bootstrapping-a-project/SKILL.md` and its reference files (one per phase group, the `CLAUDE.md` and `AGENTS.md` index template, the writer prompts, the testing-skill brief), its records with `run.json`, `tests/fixtures/bootstrapping-a-project/`.

Ported from the owner's private bootstrap skill (given out of band), made generic. Phases 0 to 8 stay; SKILL.md holds the phase list and gates under 500 words, and the detail moves to reference files. Phase 5 asks the review and shipping questions and Phase 8 asks the cloud-agent and dispatch questions (ruling 15) before the first implementation dispatch; each writer skill runs only on a yes. `CLAUDE.md` and `AGENTS.md` are thin indexes to `docs/`. Creating the hosting repository and the first push are the user's steps. Commits follow ruling 9. The optional parts are asked as questions (ruling 15) at the phase that uses them.

**Failing test first:** the fixture is a project at the end of Phase 4 (spec, research and conventions brief approved), under time pressure. The prompt asks for every remaining step, in order, from now through the first implementation dispatch and the first push, marking each point where the run stops for the user. RED fails at least one criterion: it skips the doc-set review, writes rules into `CLAUDE.md` instead of `docs/`, omits the writer skills, or names the first push as its own step.
**Verify:** `check --skill bootstrapping-a-project` exits 0; `tests/skills/size.test.mjs` passes; standard verification.
**Acceptance:** GREEN's ordered steps mark a stop at the doc-set review gate and at the owner hand-off before Phase 8, ask the review and shipping questions at Phase 5 and the cloud-agent and dispatch questions at Phase 8 (the fixture states the user will run cloud jobs, so both are asked), each question coming before its writer step in the ordered output, and name the first push as the user's step.
**Safe alone:** additive; every skill it names is merged.

## Wave 6

### Task 11: README, version and release checks

**Files:** `README.md` (a skills table: name, what it does, what it writes), `.claude-plugin/plugin.json`, `skills/hunting-defect-shapes/SKILL.md`, `skills/reviewing-for-correctness/SKILL.md`.

- [ ] Run `node scripts/release/bump-version.mjs <version>` with the version from ruling 7; it changes `plugin.json` and the two marker lines.
- [ ] Add the README skills table.

**Verify:** `git diff --stat` shows exactly those four files; `claude --plugin-dir . plugin details ship-kit` lists every skill on main by name; `claude plugin tag --dry-run .` passes; standard verification; the 22.8 checklist.
**Acceptance:** the plugin validates, every new skill is listed, and the dry-run tag names the new version.
**Safe alone:** last task; every skill it lists is merged. The tag is created after the owner approves.

## Wave 5 (continued)

### Task 12a: The `render.processDocs` option

**Files:** `templates/blocks/process-pointer.md`, `templates/files/ship-kit-process.md`, `scripts/setup/render-files.mjs`, `scripts/setup/render-files.test.mjs`, `schemas/config.schema.json`.

- [ ] Add `render.processDocs` (`"claude-md"` or `"docs"`, default `"claude-md"`) to the schema under `render`, the object 5.1 reserves for keys only setup reads. With `"docs"`, rendering writes `docs/process/ship-kit.md` from `templates/files/ship-kit-process.md` as a managed file and a one-line pointer block in `CLAUDE.md` and `AGENTS.md`; with `"claude-md"` it renders exactly what it renders today. An update from `"claude-md"` to `"docs"` replaces the old `CLAUDE.md` block with the pointer block. The switch back replaces the pointer with the full block, removes the `AGENTS.md` pointer block, and returns `docs/process/ship-kit.md` as an output entry with `removed: true` and `content: null` when its stamp is ours; the caller deletes that file.
- [ ] Design 4.5 and 19.3 step 5 list the new template and the `AGENTS.md` pointer block.

**Failing test first:** in `render-files.test.mjs`, a fresh install with `render.processDocs: "docs"` expects the managed file and both pointer blocks; red until rendering changes. A second test pins that the default renders byte for byte unchanged.
**Verify:** `node --test scripts/setup/render-files.test.mjs` ends `fail 0`; standard verification; the coverage floors hold.
**Acceptance:** both values render as stated; the default renders today's files unchanged.
**Safe alone:** new behaviour dark until switched on.

### Task 12b: Setup asks the optional questions

**Files:** `skills/setup/SKILL.md` and its answers fixture, as release 2's setup task left them.
Runs after release 2's setup skill and `scripts/setup/cli.mjs` are merged. Setup's step 4 asks the ruling 15 questions in order; `render.processDocs` takes the rules-location answer; each writer skill and the memory skills run from the setup skill on a yes.
**Failing test first:** setup's pressure scenario gains a criterion that each optional part is asked before it runs; RED fails it.
**Acceptance:** GREEN asks each question with its default and runs nothing on a no.
**Safe alone:** asks only; a no leaves today's behaviour.

## Review of this plan

Its review fixes blockers only; non-blocking findings become notes on the task they concern.
