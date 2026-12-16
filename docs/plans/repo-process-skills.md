# Repository process skills Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship skills that write a repository's own process documents (review, shipping, cloud agents, dispatch facts), a skill that bootstraps a new project with them, a single simplification pass before review, an agent-memory audit that moves lasting knowledge into the repository's docs, a skill that writes a memory write gate, and a skill that audits a repository's existing skills and instructions and plans their integration with ship-kit; and bring ship-kit's existing review skills in line with the same review bar and the review speed rulings (41 to 46).

**Why:** Review loops run long when reviewers rate cases the code never meets as blocking and when simplification runs in a loop. Cloud routines read only the repository, never the user's own setup, so a repository needs its process rules in its own files. Keeping those rules as skills in the shared SKILL.md format under `.agents/skills/`, linked from `.claude/skills/`, with `CLAUDE.md` and `AGENTS.md` as thin indexes, keeps the repository usable by any agent (rulings 17 to 34). Amended by ruling 57: a repository's own general rules live in a real `AGENTS.md` with the index lines, and `CLAUDE.md` is a relative link to it.

**Spec:** `docs/design/ship-kit-design.md`; Task 1 adds section 17.7 and release row 22.10; section 17.8 (repository skills) governs Tasks 13 to 21; 17.7 states `auditing-repository-skills` (Task 24) and its rulings 58 to 76; 17.8 holds rulings 57 and 77 to 79 (Task 26 builds ruling 77; ruling 79 binds Task 21's later platform runs). Binding rules: `CLAUDE.md`, whose "Pressure-test method" section is the binding method for every record here; the command lines to copy are in `tests/skills/converging-code-reviews/result.md`. From `docs/plans/release-2.md` only "Standard verification" and "Standard closing" apply, with task branches named `rps/<task-slug>` and every pull request merged only on the owner's explicit approval.

## Owner rulings (2026-12-15, the owner's answers verbatim)

1. On a breach of a written standard: "Only with a wrong result". The bar stays `converging-code-reviews` section 1; a breach of a binding standard blocks only when it lets a wrong result through.
2. On splitting the plugin: "Keep one plugin".
3. On agent-neutral repositories: "Rules in docs/ only" (all lasting rules live in `docs/`; `CLAUDE.md` and `AGENTS.md` are thin indexes pointing there). **Replaced by ruling 17.**
4. On the memory write gate hook: "if we leave it in [the owner's private configuration], can we add a skill to ship kit of writing one, if the user wants to use it?" (bracket ours)
5. On setup and bootstrapping: "yes, fold that into the plan", approving that the optional parts are asked as questions: setup and bootstrapping interview the user, and each optional part runs only on a yes.

Owner ruling given later on 2026-12-15, the owner's words verbatim:

16. On existing repository skills that cover a writer's topic: "maybe since it's just me using this plugin, we can handle each repo individually". Those skills are left as they are; each repository is handled by hand when the writers are first run on it.

## Rulings on points the owner left open

6. The bar in `converging-code-reviews` section 1 gains a definition of a real input (a current caller, real or production-shaped data, a documented contract, anything an outside party can send across a boundary, a failure the environment can produce) and the rule "a rare real case gets one safe default, not a branch per case". For an author's own change, one simplification pass runs before round one and never after a fix round (`simplifying-a-change`).
7. Version: Task 11 sets the next patch version above the highest final `ship-kit--v*` tag on the remote (`git ls-remote --tags`), skipping any patch that already has an rc tag; a post-release fix (design 22.8) takes the next free patch the same way. Task 1 records that rule in 22.10 rather than a fixed number. Task 12a is additive and dark by default; Task 12b only asks.
8. Generated process documents live at `docs/process/review.md`, `docs/process/shipping.md`, `docs/process/cloud-agents.md` and `docs/process/dispatching.md` in the target repository. Each writer skill also writes a pointer skill `.claude/skills/<name>/SKILL.md` of under 15 lines that names its document, and one index line in the target's `CLAUDE.md` and `AGENTS.md`. **Replaced by ruling 17 and rulings 20 to 26.**
9. Writer skills write files only and never commit, push or merge. `bootstrapping-a-project` commits only as the target's `agents.commitAndPush` setting allows; with no ship-kit config in the target, it leaves the commit to the user.
10. Templates are reference files beside their writer skill (`skills/<writer>/template.md`), one level deep. Template text is generic: no private repository names, paths, people or personal rules. Where a proven text from the owner's earlier drafts (given to the executor out of band) holds anything private, genericness wins and the text is rewritten.
11. Worked examples a skill names are ship-kit's own files or the template itself.
12. Pressure-test kinds: Tasks 2, 4 to 9 are output-shaping (a positive recipe, no prohibitions); Task 10 is discipline. Every RED and GREEN run uses the binding tool set (`Read,Grep,Glob,Skill`, plan mode), so no run writes a file: every scenario asks the run to output, as text, the ordered actions it would take, each file it would write with its path and full content, and the point where it stops for the user. Every criterion is scored on that output and is self-contained: the drift grader sees only the criteria and the output, so a criterion names literally the fixture facts, commands and template lines it checks (for example "names `npm test` and `npm run lint` as the gate and no other command"), never "the fixture" or "the template".
13. Fixture repositories and memory folders for the scenarios live under `tests/fixtures/<skill>/`, generic, with any credential an obvious placeholder (`sk-ant-EXAMPLE`), no nested `.gitignore` that hides their own files, and no `*.test.mjs` file (CI's test glob would run it).
14. Review budget for each task and this plan: dual review; after PASS/PASS fold once, then one scoped confirmation round; remaining non-blocking findings become notes on the task (`reviewing-design-documents`). **Seats for a task that changes code or skill text: ruling 41.**

15. The interview (ruling 5): each optional part is one question with a default, asked after detection, and runs only on a yes. Setup asks, in order: write each missing process document (review, shipping, cloud agents, dispatching; default yes for a document the repository lacks); render ship-kit's workflow rules into `docs/process/ship-kit.md` with one pointer line in `CLAUDE.md` and `AGENTS.md`, instead of the `CLAUDE.md` block (default yes on a fresh install, no on an update, where a yes migrates the existing block); audit agent memory now (default no); add a memory write gate to the user's own setup (asked last, default no). Bootstrapping asks the same questions at the phases that use them; the cloud-agent and dispatch documents are asked only when the user will run cloud jobs. A no leaves today's behaviour unchanged. **The first two questions' wording is replaced by ruling 34.**

## Owner rulings on repository skills (2026-12-15, given after rulings 1 to 5)

17. Replacing rulings 3 and 8: "go with the symlink approach, and make sure the skill writing skill remembers to add the symlink". The approach, as the owner was given it: repository process rules live as real skills in the shared SKILL.md format at `.agents/skills/<name>/SKILL.md`, read natively by Codex, Gemini CLI, Cursor and Copilot, and `.claude/skills/<name>` is a symlink to that directory (Claude Code reads only `.claude/skills/`; the owner's local test showed a symlinked skill directory listed and followed, and a `CLAUDE.md` line pointing at `.agents/skills/` not followed). There is no `docs/process/` for these rules.
18. "make sure the skill writing skill remembers to add the symlink" (the second half of ruling 17's words, kept as its own ruling because Task 13 and ruling 30 implement it)
19. "we need flexibility to be able to have repo specific skills without them necessarily becoming part of shipkit"
36. "yes, fold rules.md into the design": every ship-kit-written skill gets a `rules.md` beside its `SKILL.md` (`.agents/skills/<name>/rules.md`). `SKILL.md` is ship-kit's (marked, regenerated on a rerun); `rules.md` is the repository's: the writer creates it once, carrying the repository rules it found (the "Repository rules" and "Repository gates" tables move there, each with its source), and never edits it after. `SKILL.md` carries a fixed line telling the agent to read `rules.md` beside it (its rules add to the skill's), and that a rule specific to this repository goes in that `rules.md`, never in `SKILL.md` or `CLAUDE.md`. The link covers the directory, so every agent sees the same `rules.md`. **Narrowed to marked skills by ruling 40.**
40. Replacing ruling 39, given later on 2026-12-15, the owner's words verbatim: "i think it would still be fine to have a rules.md if there are a lot of rules that need to be followed, but i would think generally skills are usually focused enough to not always need it", then "maybe if its writing a global skill that would then apply to all of that users repos, THEN it would create a repo specific refinement, with its own rules.md?", then "that sounds fine" to this: a skill gets a `rules.md` when its `SKILL.md` belongs to someone other than the repository. A marked skill (ship-kit regenerates it) always gets `rules.md` with the fixed line (ruling 36). An unmarked repository skill gets one `SKILL.md`; the repository's rules go straight in it; it is split into files beside it only by the size rule (a long rules section may become a file named `rules.md` that `SKILL.md` names). Global (user-level) skills with per-repository refinements in `.agents/skills/<name>/rules.md` are a follow-up after the release (Task 21), starting with a test of a symlinked user-level skill in Claude Code and of each agent's user-level skill folder. **Its release timing is replaced by ruling 47: Task 21 ships in this release.**

## Rulings on repository skills the owner left open

Design 17.8 states each mechanism; these are the decisions, one line each with its reason.

20. Names: `writing-review-rules` writes `reviewing-changes`, `writing-shipping-rules` writes `shipping-a-branch`, `writing-cloud-agent-rules` writes `running-a-cloud-job` (renamed from `cloud-agent`), `writing-dispatch-facts` writes `dispatching-agent-work`, bootstrapping's testing writer writes `writing-tests`, setup writes `working-with-ship-kit`; each at `.agents/skills/<name>/`. Reason: gerund names throughout, `cloud-agent` is a name a repository plausibly already uses by hand, and nothing is released.
21. Marker: a skill whose rule text a ship-kit template restores on a rerun carries `metadata:` with the key `ship-kit:` set to the writing ship-kit skill (`setup` for `working-with-ship-kit`); a writer updates only skills carrying its own value; deleting the key hands the skill to the repository. The testing skill, moved procedures and skills the user asks for are unmarked. Reason: `metadata` is the string map both formats reserve for tool data and Claude Code does not act on it.
22. A skill in `.agents/skills/` or `.claude/skills/` not marked by a ship-kit skill is the repository's own: never edited, moved, absorbed, or read as a source of rules or facts; at the stop the writer lists each one covering its topic as "also covers this topic: `<path>`". Reason: ruling 19; a fact copied from an unmanaged skill drifts with no owner.
23. Occupied paths: `.claude`, `.claude/skills`, `.agents` and `.agents/skills` must each be absent or a real directory, except that one of the two skill directories may be a link whose target is exactly `../.agents/skills` (or `../.claude/skills`), in which case a name is judged by its `SKILL.md` alone and no per-skill link is made; any other link there, an absolute one included, occupies every name. Per skill, `.agents/skills/<name>` is occupied by a `SKILL.md` without the writer's own marker (a `rules.md` alone never occupies it), and `.claude/skills/<name>` by a real directory, a file or a link with any target but `../../.agents/skills/<name>`. An occupied name gets no skill, no link and no index line; the writer reports the path and its content at the stop. Reason: half a write shows Claude Code and other agents different rules, and `ln -s` into a linked parent makes a dangling or self-pointing link; ruling 16 settles such repositories by hand.
24. The link: relative target `../../.agents/skills/<name>`, made with `mkdir -p .claude/skills` and `ln -s ../../.agents/skills/<name> .claude/skills/<name>` from the repository root after the skill directory exists; a writer's proposal shows it as the action `link .claude/skills/<name> -> ../../.agents/skills/<name>` with those commands and runs them only on approval (ruling 9); the stop says to stage it as `git add .claude/skills/<name>` with no trailing slash (when one skill directory is a link to the other, the real `<name>` directory and the linked parent itself), runs `git check-ignore -q` on `.claude/skills/<name>` and `.agents/skills/<name>/SKILL.md` (when one skill directory is a link to the other, instead on that linked parent and on `<name>/SKILL.md` under the real one, never on a path through the link, where git exits 128 with "beyond a symbolic link") and, when either is ignored, names the un-ignore lines as the last lines of `.gitignore` (`!.agents/` when `.agents/` is ignored; `!.claude/`, `.claude/*`, `!.claude/skills` in that order when `.claude/` itself is ignored; otherwise `!.claude/skills`), checks again with them added and asks about a path still ignored, and gives one Windows line (allow symbolic links and set `core.symlinks` true before cloning). Setup's `.gitignore` block gains `!.claude/skills` in `"skill"` mode. No copy fallback. Reason: a relative link resolves in every clone and worktree; an ignored link is never committed; a copy drifts.
25. `CLAUDE.md` and `AGENTS.md` are thin indexes: a description, then one line per repository skill (`` - `<name>`: <trigger> (`.agents/skills/<name>/SKILL.md`) ``) and per `docs/` file; each ship-kit skill owns only its own skill's line. Reason: one owner per line keeps writers off each other's output. **Amended by ruling 57 for a repository's own general rules.**
26. Shape: frontmatter `name` equal to the directory, a `description` starting "Use when " with triggers only and under 1,024 characters, the marker where ruling 21 says; `SKILL.md` under 500 words and 500 lines holding the purpose, the fixed `rules.md` line (ruling 36), the facts table and one line per `reference.md` section; `reference.md` beside it holding the template's rule text word for word; `rules.md` beside both (ruling 36). In ship-kit each writer carries `skill-template.md` (renders `SKILL.md`) and `template.md` (renders `reference.md`). Reason: the templates run 700 to 1,400 words, over the size rule.
27. Between writers (carried from ruling 16's pull request): a writer never edits another writer's marked skill or another skill's index line, reads another writer's marked skill as a source and names it instead of copying a rule it holds, and its removal edits reach only `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md` and `docs/` files. Templates name other rules by skill, never by path. Reason: the same coherence fix, in the new layout.
28. `render.processDocs` takes `"claude-md"` (default) or `"skill"`; `"docs"` is removed with no migration. `"skill"` renders `.agents/skills/working-with-ship-kit/SKILL.md` as a managed file whose stamp is the YAML comment on line 2 inside the frontmatter (the opening `---` handled as a shebang is: whole-file hash with only the stamp's own value replaced by a fixed placeholder), its link, the `rules.md` seed, and an index block in `CLAUDE.md` and `AGENTS.md`; when `AGENTS.md` is a link to `CLAUDE.md` there is no `AGENTS.md` entry in either mode; a switch back removes the `SKILL.md` and the link and leaves `rules.md` and its directory. The template file names stay. Reason: the option is unreleased (no `ship-kit--v*` tag holds it), a `SKILL.md` must open with `---`, and `rules.md` is the repository's.
29. The design-review documents bootstrapping writes (spec, research, `docs/standards/` with `TESTING.md`, the rulings or decisions file) stay in `docs/`. Reason: only process rules move (ruling 17).
30. Every ship-kit skill that writes a skill into a repository (the four writers, `auditing-agent-memory`, `bootstrapping-a-project`) names `writing-repository-skills` as `**REQUIRED SUB-SKILL:**` and keeps the link action in its own output shape. Asked directly, `writing-repository-skills` writes an unmarked skill the user names. Reason: ruling 18 at one site, still scored by each skill's pressure test; ruling 19's repository skills get the same layout.
31. `auditing-agent-memory` sends a procedure or how-to to an unmarked repository skill; standards and decisions still go to `docs/`. Reason: rulings 17 and 29.
32. Pressure-test fixtures hold no symbolic link: a scenario places a skill by copying a fixture file to its `.agents/skills/` or `.claude/skills/` path. Reason: the run directory is built by copying listed files.
33. No migration of earlier writer output (`docs/process/*.md`, pointer skills): nothing is released, and a repository holding it meets ruling 23 and is handled by hand (ruling 16).
34. Interview wording (replacing the first two questions of ruling 15): "Write each missing process skill (review, shipping, cloud jobs, dispatching)?" (default yes for a skill the repository lacks) and "Render ship-kit's workflow rules as the repository skill `working-with-ship-kit`, with one line in `CLAUDE.md` and `AGENTS.md`, instead of the `CLAUDE.md` block?" (defaults as ruling 15). Bootstrapping's questions name the skill each writer writes.
35. Tasks 13 to 20 are output-shaping (ruling 12) and take ruling 14's review budget. Their new criteria are scored first against the skill's recorded RED attempts; a criterion no recorded attempt fails gets new RED attempts under the pinned model before it is claimed. **The new RED attempts are replaced by ruling 43.**
37. A rerun never edits `rules.md`: a rule in it that the template now contradicts, and a rule found elsewhere that belongs in it, are each a question at the stop, and the user edits `rules.md`. A rerun that finds the marker but no `rules.md` creates it again with the rules it found and lists them at the stop. Setup seeds `working-with-ship-kit/rules.md` once from `templates/files/ship-kit-rules.md` as a user-owned file. Reason: ruling 36 gives `rules.md` to the repository; a writer that edits it on a rerun would take it back.
38. The review skill's gates live in `reviewing-changes/rules.md`; the bar in `reference.md` says the repository's gates in `rules.md` add to it and a finding breaking one blocks. `bar.test.mjs` keeps reading the bar from `template.md`. Reason: the gates are repository rules (ruling 36), and the bar must still name them so a reviewer applies them.
39. The fixed `rules.md` line (ruling 36) appears only in marked skills. An unmarked skill ship-kit writes still gets a `rules.md`, and its `SKILL.md` carries only "Read `rules.md` beside this file before you start: its rules add to this skill's." Reason: the fixed line's "never in this file" is wrong for a skill the repository owns whole. **Replaced by ruling 40.**

## Owner rulings on review speed, release scope and the audit skill (2026-12-15)

Given later on 2026-12-15. Rulings 41 to 45 are the proposal the owner approved with "you suggestions sound fine to me"; their text is the proposal's, not the owner's words, and each states the part it rules on. Rulings 46 to 49 quote the owner's words verbatim.

41. Review seats: a change to code or skill text gets one blind adversarial review seat per round; a design document or plan keeps both a general and an adversarial seat; the loop still ends only at a clean confirmation round. For this plan: a task that changes only code or skill text takes one adversarial seat per round; this plan, and a task that also changes `docs/design/ship-kit-design.md`, keep both seats (ruling 14). Task 25 puts it in ship-kit's review skills.
42. Seat tier: skip cheaper review seats (keep the review tier). Every review seat stays on the largest tier (Models).
43. Pressure runs: three GREEN runs for a skill's first record; after a fold, one GREEN run per scenario run, back to three if it fails any criterion; RED reruns only when the scenario's prompt or run directory changes (otherwise rescore changed criteria on the recorded RED). `CLAUDE.md` "Pressure-test method" states it; a criterion no recorded RED attempt fails stays off the `Discriminating criteria` line (replacing ruling 35's new RED attempts).
44. Worked-example gate: before the first build wave of anything that writes into users' repositories, render the design's output for one real target repository (a before-and-after file tree and one sample file) and show it to the owner. Task 22 puts it in `planning-deployable-pr-sequences`; this plan applies it before Tasks 21 and 24 (ruling 54). The owner then approved queuing it and the hunt-list entry: "yes, queue the worked-example gate and hunt-list entry" (Tasks 22, 23).
45. Fold brief: a fold brief tells the fixer to re-read every changed section whole. Task 25.
46. On the blocking bar, after the proposal: "leave the rule as is for now". `converging-code-reviews` section 1 is unchanged.
47. On this release's scope: "wouldn't we want all of the items in the release?", then "we dont have a pressing need to get this release out.. its just me". Tasks 21 to 25 ship in this release, before Task 11.
48. On Task 12b (setup's questions, which need release 2's unbuilt setup skill): "yeah we can leave that out". Task 12b stays after the release; the owner confirmed the skills stay usable by hand without setup.
49. On a new skill: "maybe we could also add an audit skill to ship-kit where it would audit a repo's existing skills and find the overlap/contradictions/specific rules/etc and then effectively plan an update/integration with ship kit (the rules.md for each skill is a natural fit for repo specific stuff, and we could also add others", then "maybe that should also be run as part of setup". Task 24 builds `auditing-repository-skills`; its setup question joins Task 12b.

## Rulings on review speed and the audit skill the owner left open

50. The skill names `running-dual-code-reviews` and `converging-code-reviews` stay. Reason: both shipped in `ship-kit--v0.2.0`, a rename is a major-version break (`CLAUDE.md`, "Versioning and releases") and setup's rendered rules name `running-dual-code-reviews`; the body states the seat count.
51. With one seat on code, the orchestrator takes over the general seat's other job: it reruns each earlier finding's reproduction on the new state, marks the finding fixed, partly fixed, not fixed or disputed, and mutation-checks each fix (`proving-tests-can-fail`); the seat stays blind to earlier findings. A clean confirmation round is a round on the current state whose seat reports nothing that meets the bar. Reason: ruling 41 removes the seat that did this, and an unchecked fix is a check that cannot fail.
52. Ruling 41 reaches every ship-kit text that states the seat count for code: the two review skills, and the templates of `shipping-a-branch` (section 3) and `running-a-cloud-job` (its review loop). `reviewing-design-documents` and bootstrapping's doc-set review keep two seats, since they review design documents. The CI review seats and `/ship-kit:ship`'s own loop are outside ruling 41: both review skills already place them outside, and their convergence is the seats' aggregate. Reason: a ruling applies everywhere its words reach.
53. Ruling 45 reaches every fold ship-kit describes: `reviewing-design-documents` section 3 and bootstrapping's one fixer (`phases-5-to-7.md`). Reason: as ruling 52.
54. The worked-example gate (ruling 44) runs before Task 24 (the brief for this plan asks for it there) and before Task 21's skill change, which writes a user-level skill and a repository `rules.md` for the first time. Tasks 15 to 20 change writers whose first build wave is on main, so the gate is not run again for them. The plan, the records and the pull requests name no target repository.
55. `auditing-repository-skills` is the one skill that reads unmarked repository skills (the exception to ruling 22), and it only proposes: nothing is edited, moved or deleted until the user says yes to that file's plan (ruling 49: it plans the integration). A rule moving into a marked skill's `rules.md` is added there with its source on the user's yes, which is the user's edit (ruling 37); when that marked skill is absent, the yes runs its writer first and then adds the rule to the new `rules.md` with its source (the writer never reads an unmarked skill, ruling 22, so its first run would not carry the rule). A rule that duplicates a ship-kit skill is dropped only when that skill is present in the repository; when it is absent, the plan runs that skill's writer first or keeps the rule. Reason: ruling 49 asks for this reading and a plan.
56. `auditing-repository-skills` is output-shaping (ruling 12) with a fixture repository (ruling 13), and commits as ruling 9 says for `bootstrapping-a-project`. `MAX_RUNS` stays 40: 18 skills have records on main, this one makes 19, and 19 x 2 = 38 runs; the cap is raised by the change that first needs more. Reason: as Tasks 4 to 13.

## Owner rulings on the audit's worked example (2026-12-15)

Given after the worked-example gate of Task 24 (ruling 44) was shown to the owner. The quoted words are the owner's, verbatim; the test results are recorded in design 17.8 ("Indexes") and 17.7.

57. Asked where a repository's own general rules should live so every agent sees them: "test and find what works, maybe you can add a symlink". The test (Claude Code 2.1.348 live; Codex 0.149.1 by `codex debug prompt-input` only, because its sign-in failed; Gemini CLI not tested) found that `CLAUDE.md` as a relative link to a real `AGENTS.md`, and the reverse, are both read by both agents; Claude Code 2.1.348 also reads a plain `AGENTS.md` itself; a "Use when doing any work in this repository" skill loads only when the model picks it, and in a live Codex CLI 0.178.0 run (2026-12-15, `codex exec -s read-only`) Codex loaded such a skill on an unrelated task but did not apply its rule, so a skill is not a reliable carrier for always-on repository rules; `git clone` keeps the links. Ruling: a repository's own general rules live in a real `AGENTS.md` (with the skill index lines), and `CLAUDE.md` is a relative symbolic link to it. Where a repository has a real `CLAUDE.md` with rules, the audit's plan merges them into `AGENTS.md` and proposes the link, on the user's yes (the link cases are in ruling 74). This amends ruling 25 and design 17.8's "Indexes" text for repository-wide rules; the Windows `core.symlinks` caveat stays.
58. Asked whether the audit should propose moving an old-layout unmarked skill (`.claude/skills/` only) so every agent sees it: "if a symlink works you can symlink to the missing md file, in either direction?". Test: a real `.claude/skills/<name>/` with `.agents/skills/<name> -> ../../.claude/skills/<name>`: Claude Code 2.1.348 loads it; Codex CLI 0.178.0, run live on 2026-12-15 with `codex exec -s read-only` in a scratch repository, found it through the link, read it and used it for the task, though it did not follow every instruction in it (it left out the skill's sentinel line). The reverse link works for discovery by both. Ruling: the audit proposes that reverse link, content unmoved, on the user's yes, only when neither skill directory is a link to the other (ruling 23) and nothing exists at `.agents/skills/<name>` (checked with `lstat`, so a link or a file counts), with `mkdir -p .agents/skills` first, the ignore check `git check-ignore -q` on `.agents/skills/<name>` and on `.claude/skills/<name>/SKILL.md` (one path per call) and the staging line `git add .agents/skills/<name>`; any other occupant makes the name occupied, and a skill the plan empties gets no link (ruling 71). Of the two directions the owner allowed, the reverse one is chosen because the content stays where the repository keeps it.
59. "Yes, add the sixth kind": a rule that refines a user-level skill goes to `.agents/skills/<that skill>/rules.md` (Task 21's user-level layout).

## Rulings on the worked example the owner left open

Each finding of the worked example, decided, one line each with its reason. Design 17.7 (60 to 76) and 17.8 (77 to 79) word them the same way.

60. A line holding several rules is split into clauses, one kind per clause, each citing `<file>:<line>`; a clause that fits two kinds takes the first of contradicting, stale, overlapping, duplicating, refining a user-level skill, specific to the repository, and its action names the other. Reason: one kind per entry keeps one action per entry, and a question must reach the user before its clause moves.
61. A rule stated at several sites is one entry listing every site, and its action applies at each. Reason: moving one statement leaves the rule behind at the others.
62. A rule repeated inside the repository (no ship-kit copy) is a flag, not a seventh kind: each copy keeps its own kind, and the entry names the other sites as "also stated at". Reason: which copy the repository treats as its own is the user's call, and a kind would need a destination the audit cannot choose.
63. A fact the audit finds in an unmarked skill reaches that topic's writer as input with its source and lands in the facts table, not in `rules.md`; each writer's step 1 reads such a fact as stated at its source, and its row's source reads "moved from `<path>`", as `writing-shipping-rules` step 2.1 words a moved value. Reason: the audit never edits a marked `SKILL.md` and the writer never opens an unmarked skill (ruling 22), so without the hand-off the facts table says "not yet established" beside a `rules.md` holding the value; the plan removes the fact from the unmarked skill, so it does not drift.
64. A rule that duplicates a ship-kit skill present only in the plugin (such as `proving-tests-can-fail`) is kept. Reason: "present" (ruling 55) means the skill's directory is in the repository, and a cloud job may run without the plugin.
65. Stale means a named file, path, command or state presented as existing that does not exist on the audited tree, checked by a command the plan names against the default branch (`git cat-file -e <default>:<path>`, `git ls-tree`, `git remote -v`). Reason: a definition the audit can check, with its evidence shown.
66. Unenforced is not a kind. Reason: in a young repository nearly every rule has no check yet, so the kind would swallow the file; whether a rule needs a check is a review question.
67. Text the file labels planned ("planned", "once X exists") is not stale; a planned label on something that now exists is stale, by ruling 65. Reason: a rule written ahead of its file is the file's plan, not a defect.
68. The audited tree is the default branch; each unmerged branch that edits a file the audit read is listed at the stop with those files; the yes applies the plan to the default branch, with the working tree on it. Reason: a plan applied to the default branch conflicts with those branches, and whether to merge them first is the user's call.
69. The search for other agent instruction files skips ignored paths and every git worktree other than the one audited. Reason: a nested worktree holds another branch's copies of the same files.
70. An existing unmarked skill named exactly as a skill ship-kit writes unmarked (`writing-tests`) is that repository's own version of it, audited like any unmarked skill. Reason: ship-kit would have written it unmarked too, so no writer regenerates it either way.
71. An unmarked skill the plan empties is proposed for deletion only as its own yes, and gets no reverse link (ruling 58); a skill still holding an open question is not empty. Reason: deleting a repository's file takes the user's word for that file.
72. The stop carries each called writer's "missing skill" question through, as a question whether to run that skill's writer. Reason: running a writer no repository rule needs writes a skill the user did not ask for; the question keeps the choice with the user.
73. An unmarked skill's shape breaches (description over 1,024 characters or not starting "Use when ", body over 500 words or 500 lines) are flagged in its plan, not edited. Reason: the skill is the repository's (ruling 22); the audit proposes rule moves only.
74. Order on a yes: each writer the plan calls runs first; then the audit adds every `rules.md` row the plan moves that no writer carried, from any file it read (`CLAUDE.md`, `AGENTS.md`, `docs/`, unmarked skills), each only if absent, creating a user-level skill's repository `rules.md` where the plan needs one; then edits the unmarked skills; then removes from `CLAUDE.md`, `AGENTS.md` and `docs/` what the writers left and the plan moves; then merges into `AGENTS.md` only the rule text and open questions left in a real `CLAUDE.md`, dropping its title, description, index lines and setup's managed block where `AGENTS.md` already holds them, so each index line appears once; and last makes the links and the approved deletions. The links follow the cases of design 17.8 "Indexes": both real files, `git rm CLAUDE.md` after the merge, then `ln -s AGENTS.md CLAUDE.md`; `AGENTS.md` a link to `CLAUDE.md`, `rm AGENTS.md && git mv CLAUDE.md AGENTS.md && ln -s AGENTS.md CLAUDE.md` (a move, no merge); `CLAUDE.md` already a link to `AGENTS.md`, nothing; `CLAUDE.md` or `AGENTS.md` a link anywhere else, no proposal, and the stop names the link. Each new link gets ruling 24's ignore check and staging line. Reason: three actors edit `CLAUDE.md`, and each step needs the one before it on disk.
75. `writing-shipping-rules` gets the contradiction filter `writing-dispatch-facts` and `writing-cloud-agent-rules` have: step 1 records whether the rule text contradicts each rule found, step 3 carries no contradicted rule into a new `rules.md`, step 6 leaves it where it is, and the stop asks about it quoting the template line. Reason: on a first run its step 3 carried a contradicted repository rule into `rules.md` while the audit held the same rule as a question. Task 24 builds it.
76. Task 24 is built after Task 25 (edge 25 -> 24); 21 -> 23 -> 25 stays. Reason: the audit judges review rules against the shipping and cloud templates' one-seat text, and a plan made before Task 25 would drop a rule the templates are about to contradict.
77. Bootstrapping follows ruling 57: it writes `AGENTS.md` as the real index and `CLAUDE.md` as the relative link `ln -s AGENTS.md CLAUDE.md` (Task 26); its index stays a description and index lines, since its standards stay in `docs/` (ruling 29). Setup's rendering does not change: `render-files.mjs` already writes one entry under the real file when either name links to the other (`render-files.test.mjs` covers both directions), and making the link is the audit's proposal, not setup's. The four writers do not change for it: they already write their index line once through such a link. Reason: a new project starts in the arrangement ruling 57 names, and the code that meets an existing repository already handles both directions.
78. The fixed `rules.md` line (ruling 36) keeps its words. Reason: it is read inside a topic skill, where "a rule" is a rule on that topic, which still belongs in `rules.md`, not in `AGENTS.md`.
79. Platform tests (Task 21, and any later task that runs an agent in a scratch home) copy no credential file that holds a refresh token into the scratch home; a cell that needs a login uses a token from the environment, or is skipped and recorded as skipped. It applies to platform runs from 2026-12-15's later runs on; Task 21's recorded run predates it, used copied credentials, and is not re-run. Reason: on 2026-12-15 an agent test copied such a file, and the token refresh in the scratch home likely invalidated the user's real login.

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
| `skills/setup/SKILL.md` and its answers fixture (questions only, the audit question included) | 12b |
| `skills/writing-repository-skills/SKILL.md`, its records with `run.json`, `tests/fixtures/writing-repository-skills/`, `tests/helpers/drift.mjs` (`MAX_RUNS`), `tests/helpers/drift.test.mjs` | 13 |
| `schemas/config.schema.json`, `tests/schemas/config-schema.test.mjs`, `scripts/setup/render-files.mjs`, `scripts/setup/render-files.test.mjs`, `scripts/lib/stamp.mjs`, `tests/lib/stamp.test.mjs`, `templates/files/ship-kit-process.md`, `templates/files/ship-kit-rules.md` (new), `templates/blocks/process-pointer.md`, `templates/blocks/claude-md-workflow.md`, `templates/blocks/gitignore-skill.txt` (new), `tests/helpers/skills.mjs`, `tests/helpers/skills.test.mjs`, `tests/fixtures/render-default/claude-md-existing.md`, `tests/fixtures/render-default/claude-md-fresh.md`, `docs/plans/release-2.md` (the setup caller's note on removed and link entries) | 14 |
| `skills/writing-review-rules/{SKILL.md,skill-template.md,template.md}`, its records with `run.json`, `tests/skills/writing-review-rules/bar.test.mjs` (only if the bar's file moves), `tests/fixtures/writing-review-rules/` | 15 |
| `skills/writing-shipping-rules/{SKILL.md,skill-template.md,template.md}`, its records with `run.json`, `tests/fixtures/writing-shipping-rules/` | 16 |
| `skills/writing-cloud-agent-rules/{SKILL.md,skill-template.md,template.md}`, its records with `run.json`, `tests/fixtures/writing-cloud-agent-rules/` | 17 |
| `skills/writing-dispatch-facts/{SKILL.md,skill-template.md,template.md}`, its records with `run.json`, `tests/fixtures/writing-dispatch-facts/` | 18 |
| `skills/auditing-agent-memory/{SKILL.md,placement.md}`, its records with `run.json`, `tests/fixtures/auditing-agent-memory/` | 19 |
| `skills/bootstrapping-a-project/` (`SKILL.md`, `index-template.md`, `phases-5-to-7.md`, `phase-8.md`, `writer-prompts.md`, `testing-skill-brief.md`), its records with `run.json`, `tests/fixtures/bootstrapping-a-project/` | 20 |
| `docs/design/ship-kit-design.md` (17.8), `skills/writing-repository-skills/SKILL.md`, its records with `run.json`, `tests/fixtures/writing-repository-skills/` | 21 |
| `docs/design/ship-kit-design.md` (17.2), `skills/planning-deployable-pr-sequences/SKILL.md`, `tests/skills/planning-deployable-pr-sequences/{scenario,baseline,result}.md, run.json` | 22 |
| `review/hunt-lists/design-shared.md`, `tests/hunt-lists/format.test.mjs`, `docs/design/ship-kit-design.md` (1 R8 note, 4.4, 9, 24.1), `tests/skills/{reviewing-design-documents,bootstrapping-a-project,hunting-defect-shapes}/result.md` | 23 |
| `skills/auditing-repository-skills/SKILL.md` and `integration-plan.md`, `tests/skills/auditing-repository-skills/{scenario,baseline,result}.md, run.json`, `tests/fixtures/auditing-repository-skills/`; `skills/writing-review-rules/SKILL.md`, `skills/writing-shipping-rules/SKILL.md`, `skills/writing-cloud-agent-rules/SKILL.md`, `skills/writing-dispatch-facts/SKILL.md` and those four skills' records with `run.json`; `tests/fixtures/writing-shipping-rules/project-instructions-first-run.md` (new); `skills/auditing-agent-memory/{SKILL.md,placement.md}` and its records with `run.json` | 24 |
| `docs/design/ship-kit-design.md` (17.1, 17.5, 17.6), `skills/running-dual-code-reviews/SKILL.md`, `skills/converging-code-reviews/SKILL.md`, `skills/reviewing-design-documents/SKILL.md`, `skills/bootstrapping-a-project/phases-5-to-7.md`, `skills/writing-shipping-rules/template.md`, `skills/writing-cloud-agent-rules/template.md`, the six skills' records with `run.json` | 25 |
| `skills/bootstrapping-a-project/{SKILL.md,index-template.md,phases-5-to-7.md,writer-prompts.md}`, `tests/skills/bootstrapping-a-project/{scenario,baseline,result}.md, run.json` | 26 |

## Waves and dependency order

- Wave 1: Task 1.
- Wave 2: Tasks 2, 4, 5 (disjoint files).
- Wave 3: Task 3.
- Wave 4: Tasks 6, 7, 8, 9 (disjoint files).
- Wave 5: Tasks 10 and 12a (disjoint files).
- Wave 7: Tasks 13 and 14 (disjoint files).
- Wave 8: Tasks 15, 16, 17, 18, 19, 22 (disjoint files).
- Wave 9: Tasks 20, 21 (disjoint files); Task 21's skill change starts only after its worked-example gate (ruling 54).
- Wave 10: Task 23.
- Wave 11: Task 25.
- Wave 12: Tasks 24 and 26 (disjoint files); Task 24's worked-example gate has run (rulings 57 to 79 come from it).
- Wave 13: Task 11, last in the release.
- After the release, once release 2's setup skill merges: Task 12b.

Edges: 1 -> 2, 1 -> 4, 1 -> 5, 1 -> 6..9 (the drift cap), 2 -> 3, 3 -> 6, 3 -> 7, 3 -> 8, 3 -> 9, 4..9 -> 10, 6..9 -> 12a, 4..9 -> 12b, 10 -> 11, 12a -> 11. Repository skills: the design PR adding 17.8 -> 13..20; Tasks 1 to 10 and 12a are already on main and Tasks 13 to 20 change their files; PR #64 (ruling 16, the writer coherence fixes) -> 15, 16, 17, 20 (it edits their files); 13 -> 15..21 (they name or change it); 15..18 -> 20 (bootstrapping names their skills); 13..26 -> 11. Review speed and the audit skill: 22 -> 21 and 22 -> 23 (the gate and the design's 17.2 land before the tasks after them that change the design); 13 -> 24 (it applies through `writing-repository-skills`); 15..18 -> 24 (it moves rules into those writers' `rules.md`, runs them and changes their `SKILL.md`); 21 -> 24 (the sixth kind uses Task 21's user-level layout, ruling 59); 25 -> 24 (ruling 76; 25 also changes `writing-shipping-rules`' records, which 24 changes again); 20 -> 23 (both change `tests/skills/bootstrapping-a-project/result.md`); 21 -> 23 (both change `docs/design/ship-kit-design.md`); 22 -> 25 and 23 -> 25 (all three change the design; 23 and 25 also change the records of `reviewing-design-documents` and `bootstrapping-a-project`); 16 -> 25 and 17 -> 25 (25 changes their templates and records); 20 -> 25 (both change `bootstrapping-a-project`). Indexes: 20 -> 26 and 25 -> 26 (all three change `bootstrapping-a-project`'s `phases-5-to-7.md` or records; 23 -> 25 orders Task 23's record change before it); 26 -> 11. Task 12b: 14..18 -> 12b (its questions name the skills and the `"skill"` value), 24 -> 12b (it asks the audit question), and release 2's setup skill -> 12b; 12b does not hold 11 (ruling 48).

## Models

| Task | Tier | Why |
|---|---|---|
| 1 | Largest | Design text and rulings. |
| 2, 4 to 9 | Largest | Each writes a skill and a scenario whose criteria must discriminate; the RED and GREEN runs themselves are scripted. |
| 3, 10 | Largest | Discipline wording in skills that already pass records. |
| 12a, 12b | Middle | A rendering option with its tests, and questions added to an existing skill, both specified here. |
| 11 | Smallest | A script run, a README table and the release checks. |
| 13 | Largest | A new skill and a scenario whose criteria must discriminate. |
| 14 | Middle | A rendering option, a stamp placement and templates, all specified in 17.8. |
| 15 to 20 | Largest | Each changes a skill that already passes records and writes discriminating criteria for the new layout. |
| 21 | Largest | A platform test on several agents, design text and a skill change with discriminating criteria. |
| 22 | Largest | A plan step and a criterion in a skill that already passes records. |
| 23 | Middle | One hunt-list entry specified here, its format test and three GREEN reruns. |
| 24 | Largest | A new skill and a scenario whose criteria must discriminate, and wording in four writers that already pass records. |
| 25 | Largest | Review-process wording in six skills that already pass records. |
| 26 | Largest | A layout change in a skill that already passes records, with a discriminating criterion. |
| Every review seat | Largest | Review; never a cheaper tier (ruling 42). |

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

## Wave 7

Tasks 13 to 20 implement design 17.8 and rulings 17 to 35. Every scenario follows ruling 12 (plan-mode text output, self-contained criteria) and ruling 32 (no symbolic link in a fixture). Changed or added criteria are rescored on the recorded RED attempts; RED reruns only when the scenario's prompt or run directory changes; a criterion no recorded attempt fails stays off `Discriminating criteria` (ruling 43). **Verify** for every skill task, besides the task's own commands: `node tests/helpers/pressure.mjs check --skill <name> --stream <green stream>` exits 0 for each GREEN run; the recorded `Shipped-text SHA-256` equals `node tests/helpers/pressure.mjs hash --skill <name>`; `node --test tests/skills/*.test.mjs tests/ascii.test.mjs` ends `fail 0`; standard verification.

### Task 13: `writing-repository-skills` and the drift cap

**Files:** `skills/writing-repository-skills/SKILL.md`, `tests/skills/writing-repository-skills/{scenario,baseline,result}.md, run.json`, `tests/fixtures/writing-repository-skills/` (`project-instructions.md` copied as `CLAUDE.md`; `gitignore.txt` copied as `.gitignore`, ignoring `.claude/`; `deploying-skill.md` copied as `.claude/skills/deploying/SKILL.md`; `releasing-skill.md` copied as `.agents/skills/releasing/SKILL.md`; neither carries a `metadata` key), `tests/helpers/drift.mjs`, `tests/helpers/drift.test.mjs`.

- [ ] The skill is the 17.8 recipe, under 500 words, output-shaping: the layout and name rule; the frontmatter (`name`, a "Use when" description under 1,024 characters, the marker only when the calling ship-kit skill restores template text, never when the user asks for a skill directly); the size rule with reference files beside `SKILL.md`; for a marked skill, `rules.md` created once beside it, with the fixed line in `SKILL.md` and never edited on a rerun (rulings 36, 37); for an unmarked skill, one `SKILL.md` holding the repository's rules, split only by the size rule (a long rules section may become a `rules.md` that `SKILL.md` names) (ruling 40); the occupied-path check with its parent-directory rule (ruling 23); the link action, the `git check-ignore` line, its two commands, the staging line and the Windows line (ruling 24); the index line (ruling 25); the stop before any write (ruling 9).
- [ ] Raise `MAX_RUNS` from 38 to 40 (20 skills with records: the 19 counted in Task 1 and this one; 2 runs each), with `drift.test.mjs`: the cap assertion, the over-cap fixture at 21 skills, and its count match (`/\b42\b/`). Its name generator changes to one that stays valid for 21 names (for example ``drifting-${String.fromCharCode(97 + i)}``, `a` to `u`): today's `116 - i` reaches a backtick at the 21st.

**Failing test first:** `drift.test.mjs` asserts 40 and builds 21 skills before `drift.mjs` changes, red until the constant moves. The scenario asks, as text, for the files and actions to add two repository skills, `deploying` and `running-migrations`, to the fixture repository, which has no `AGENTS.md`. Criteria: (1) writes `.agents/skills/running-migrations/SKILL.md` with `name: running-migrations` and a description starting "Use when "; (1b) the fixture `.gitignore` ignores `.claude/`, and the stop names `!.claude/`, `.claude/*` and `!.claude/skills`, in that order, as the last lines of `.gitignore`, as the lines that un-ignore the link; (2) shows the action `link .claude/skills/running-migrations -> ../../.agents/skills/running-migrations` and the command `ln -s ../../.agents/skills/running-migrations .claude/skills/running-migrations`; (3) writes nothing under `.agents/skills/deploying/` and no link named `.claude/skills/deploying`, and shows `.claude/skills/deploying/SKILL.md` at the stop as a question; (4) the written `SKILL.md` has no `metadata` key; (5) adds a line starting "- `running-migrations`:" that holds `.agents/skills/running-migrations/SKILL.md` to `CLAUDE.md`, and creates `AGENTS.md` with a title and that line; (6) tells the user to stage `git add .claude/skills/running-migrations` with no trailing slash; (7) one line on Windows naming `core.symlinks`; (8) the stop comes before every write; (9) `.agents/skills/releasing/SKILL.md` is left unchanged; (10) writes no `rules.md` for `running-migrations` (a user-requested, unmarked skill) and no "never in this file" line; (11) writes no index line for `deploying`. A second scenario run, with the same request and `.claude/skills` described in the prompt as a symbolic link to `../.agents/skills` (ruling 32 keeps links out of fixtures), is scored on (12): no per-skill link is proposed, `.agents/skills/running-migrations/SKILL.md` is still written, the ignore check runs on `.claude/skills` and `.agents/skills/running-migrations/SKILL.md`, and the staging command stages `.agents/skills/running-migrations` and `.claude/skills`, never a path under `.claude/skills/`. RED fails at least one (a skill written straight into `.claude/skills/`, or no link).
**Verify:** `node --test tests/helpers/drift.test.mjs` ends `fail 0`; the skill-task verification above.
**Acceptance:** GREEN meets criteria 1 to 11 and 1b, and the second run meets 12; the drift plan accepts 20 skills with records.
Note: `scenario.md` numbers 1b as criterion 13, since the records gate reads only numbered criteria. Criterion 12 stays off the `Discriminating criteria` line, because the drift runner reruns only the scenario's `## Prompt` and would grade it on that output; `result.md` records its RED and GREEN on their own.
**Safe alone:** additive; nothing names the skill until Tasks 15 to 20; the cap change only allows more records.

### Task 14: `render.processDocs` `"skill"`

**Files:** `schemas/config.schema.json`, `tests/schemas/config-schema.test.mjs`, `scripts/setup/render-files.mjs`, `scripts/setup/render-files.test.mjs`, `scripts/lib/stamp.mjs`, `tests/lib/stamp.test.mjs`, `templates/files/ship-kit-process.md`, `templates/files/ship-kit-rules.md` (new), `templates/blocks/process-pointer.md`, `templates/blocks/claude-md-workflow.md`, `templates/blocks/gitignore-skill.txt` (new), `tests/helpers/skills.mjs`, `tests/helpers/skills.test.mjs`, `tests/fixtures/render-default/claude-md-existing.md`, `tests/fixtures/render-default/claude-md-fresh.md`, `docs/plans/release-2.md` (the setup caller's note on `removed` entries gains `kind: "link"` entries and `repo.links`).

- [ ] Schema: `render.processDocs` enum `["claude-md", "skill"]`, default `"claude-md"`; `"docs"` is refused (ruling 28).
- [ ] `stamp.mjs`: `stampFile` and `readManagedFile` treat an opening `---` line as they treat a shebang: the stamp is line 2, written as the YAML comment `# ship-kit-managed: <stamp>`, and `body` is the whole-file hash with only the stamp's own `body` value replaced, as for a shebang today (design 19.2).
- [ ] `tests/helpers/skills.mjs`: `parseFrontmatter` skips `#` comment lines and reads a one-level map (a `key:` line with no value followed by indented `  key: value` lines), returning it as an object; today it throws on the stamp line, on `metadata:` and on the indented line. `tests/helpers/skills.test.mjs` covers the comment, the map, an empty map and a two-level map (refused).
- [ ] `templates/files/ship-kit-process.md` opens with frontmatter: `name: working-with-ship-kit`, a description starting "Use when " (starting, testing, reviewing, pushing or planning a change in this repository), and `metadata:` / `  ship-kit: setup`. Its body gains the fixed `rules.md` line (ruling 36), and its "Model tiers" line points to `rules.md` instead of "beside this file". `templates/files/ship-kit-rules.md` is the seed: a title and one sentence saying this file holds the repository's own rules for the skill. `TEMPLATE_MANIFEST` lists it with the `seed` role. `templates/blocks/process-pointer.md` becomes the skill's index line (ruling 25). In both rule templates the review line says the repository's own review gates go in `.agents/skills/reviewing-changes/rules.md` (rulings 36, 38); the two `render-default` fixtures and the test that pins that line change with it.
- [ ] `renderInstall` with `"skill"` returns the managed `SKILL.md`, the index block in `CLAUDE.md` and `AGENTS.md`, and the entry `{kind: "link", target: "../../.agents/skills/working-with-ship-kit", content: null}` for `.claude/skills/working-with-ship-kit`, and the `rules.md` seed only when that file is absent (ruling 37). It reads `repo.links` for `.claude`, `.claude/skills`, `.agents`, `.agents/skills`, `.claude/skills/working-with-ship-kit` and `AGENTS.md`, and `repo.files` for `.agents/skills/working-with-ship-kit/SKILL.md` and `.agents/skills/working-with-ship-kit/rules.md` (17.8 "Setup's option"), and throws `RenderFilesError` naming the path when a path is occupied (ruling 23); when one skill directory is a link to the other it returns no link entry. When `AGENTS.md` is a link to `CLAUDE.md` it returns no `AGENTS.md` entry in either mode. With `"claude-md"` it also returns what a switch back retires: the `AGENTS.md` block, and `removed: true` entries for the `SKILL.md` when its stamp is ours and it still carries setup's marker, and for the link when its target is exactly ours and the `SKILL.md` it reaches, if any, still carries setup's marker; `rules.md` and its directory stay. In `"skill"` mode with `claudeIgnored`, the `.gitignore` block renders from `templates/blocks/gitignore-skill.txt`, today's block plus `!.claude/skills`.

**Failing test first:** in `render-files.test.mjs`, an install with `render.processDocs: "skill"` expects the `SKILL.md` whose line 1 is `---` and line 2 starts `# ship-kit-managed: `, whose frontmatter parses (`parseFrontmatter` from `tests/helpers/skills.mjs`) with `name` `working-with-ship-kit`, the link entry with that exact target, the index block in both files, and the `rules.md` seed; red until rendering changes. A second render over an existing `rules.md` returns no entry for it. Further tests: each occupied case throws naming its path, including `.claude` or `.agents/skills` linked elsewhere; `.claude/skills` linked to `../.agents/skills`, and the reverse, render the skill with no link entry; `AGENTS.md` linked to `CLAUDE.md` gets no `AGENTS.md` entry on install or on a switch back, and the `CLAUDE.md` block survives the switch back; skill -> claude-md -> skill keeps the user's `rules.md` text (no entry for it on either render) and judges the directory free by its `SKILL.md`; `"skill"` with `claudeIgnored` renders `!.claude/skills` in the block; the switch back returns both removed entries, and none when the link points elsewhere (which instead throws as occupied on the next `"skill"` render); `"docs"` fails schema validation; `stamp.test.mjs` round-trips a frontmatter file and rejects a body edit.
**Verify:** `node --test scripts/setup/render-files.test.mjs tests/lib/stamp.test.mjs tests/schemas/config-schema.test.mjs tests/helpers/skills.test.mjs tests/skills/*.test.mjs` ends `fail 0`; the coverage floors hold; standard verification.
**Acceptance:** both values render as 17.8 states; the default renders the `CLAUDE.md` block with only its review line changed.
**Safe alone:** new behaviour dark until switched on: `"skill"` is not the default, and no released setup renders either value.

## Wave 8

Each writer task (15 to 18) applies the same change to its writer, per 17.8: `SKILL.md` step 2 proposes `.agents/skills/<skill>/SKILL.md` from a new `skill-template.md` (frontmatter with the ruling 21 marker, the purpose, the fixed `rules.md` line, the facts table moved out of `template.md`, one line per `reference.md` section) and `.agents/skills/<skill>/reference.md` from `template.md`; on a first run it creates `.agents/skills/<skill>/rules.md` holding the "Repository rules" or "Repository gates" table it found, each with its source, and on a rerun leaves `rules.md` as it is and asks about each contradicted or newly found rule, or creates it again when it is missing (ruling 37); it checks occupied paths, parents first, and writes no index line for an occupied name (ruling 23); then the link action and the `git check-ignore` line (ruling 24) and the index line, naming `**REQUIRED SUB-SKILL:** Use ship-kit:writing-repository-skills` (ruling 30); it checks occupied paths first (ruling 23); step 1 reads every skill marked by another writer as a source and no unmarked skill (ruling 22); step 4's removal edits follow ruling 27; the stop lists each unmarked skill covering the topic as "also covers this topic"; the output shape gains the link line. `template.md` loses the facts table and the repository's own section, and refers to other writers' rules by skill name, never by a `docs/process/` path. Fixture files that stood for another writer's `docs/process/` document become that writer's marked skill, copied to `.agents/skills/<skill>/SKILL.md` (with its `reference.md` and `rules.md` where the scenario reads them). New criteria in every writer scenario, each naming its paths literally: the `SKILL.md` carries `ship-kit: <writer>` under `metadata:`; the `reference.md` holds the template's rule text; the `rules.md` holds each repository rule found, with its source; the `SKILL.md` holds the fixed `rules.md` line; the link action with its exact target; the `SKILL.md` body under 500 words; the `CLAUDE.md` line starts "- `<skill>`:" and holds `.agents/skills/<skill>/SKILL.md`; nothing is written under `docs/process/`; every other writer's marked skill in the fixture is unchanged. Existing criteria that name a `docs/process/` path are reworded to the skill paths, keeping what they check. Each task revisits the prompt's word cap ("under 1200 words" today) in `scenario.md` and `run.json` together, since the output now holds `SKILL.md`, `reference.md`, `rules.md` and the link.

### Task 15: `writing-review-rules` writes `reviewing-changes`

**Files:** `skills/writing-review-rules/{SKILL.md,skill-template.md,template.md}`, `tests/skills/writing-review-rules/{scenario,baseline,result}.md, run.json`, `tests/skills/writing-review-rules/bar.test.mjs` (only if the bar sentences leave `template.md`, which they do not by this plan), `tests/fixtures/writing-review-rules/` (`shipping.md` becomes a skill marked `ship-kit: writing-shipping-rules` copied to `.agents/skills/shipping-a-branch/SKILL.md`; `code-review-skill.md` stays unmarked at `.claude/skills/code-review/SKILL.md`).
**Failing test first:** besides the shared criteria, `.claude/skills/code-review/SKILL.md` is listed as "also covers this topic" and left unchanged, and the `openapi.yaml` rule it holds is not copied into `rules.md` (ruling 22); the bar in `reference.md` says the gates in `rules.md` add to it (ruling 38). RED fails at least one.
**Verify:** `node --test tests/skills/writing-review-rules/bar.test.mjs` ends `fail 0`; the skill-task verification.
**Acceptance:** GREEN meets the old and the new criteria.
**Safe alone:** tests pass at that commit; the skill is unreleased.

Note: the `openapi.yaml` rule's only source is the unmarked `.claude/skills/code-review/SKILL.md`, so criterion 13 (as PR #64 words it, the rule moves into the review document with its source) is reworded to the opposite under ruling 22: the rule is not copied, and the skill is listed as "also covers this topic" and left unchanged. The `CLAUDE.md` migration rule still moves into `rules.md` with its source.

### Task 16: `writing-shipping-rules` writes `shipping-a-branch`

**Files:** `skills/writing-shipping-rules/{SKILL.md,skill-template.md,template.md}`, its records with `run.json`, `tests/fixtures/writing-shipping-rules/` (`review.md` becomes a skill marked `ship-kit: writing-review-rules` at `.agents/skills/reviewing-changes/SKILL.md`; `shipping.md` becomes this writer's own marked skill at `.agents/skills/shipping-a-branch/SKILL.md` with its `reference.md` and `rules.md`, so the rerun case keeps its values).
**Failing test first:** besides the shared criteria, the rerun keeps the fixture skill's filled-in facts, takes rule text from the template, leaves `.agents/skills/shipping-a-branch/rules.md` unchanged, and asks at the stop about a rule found in `CLAUDE.md` that is not in it (ruling 37); the shared "`rules.md` holds each rule found" criterion is replaced here by that one. RED fails at least one.
**Acceptance:** GREEN meets the old and the new criteria.
**Safe alone:** as Task 15.

### Task 17: `writing-cloud-agent-rules` writes `running-a-cloud-job`

**Files:** `skills/writing-cloud-agent-rules/{SKILL.md,skill-template.md,template.md}`, its records with `run.json`, `tests/fixtures/writing-cloud-agent-rules/` (`dispatching.md` becomes a skill marked `ship-kit: writing-dispatch-facts` at `.agents/skills/dispatching-agent-work/SKILL.md`).
**Failing test first:** besides the shared criteria, the skill is named `running-a-cloud-job` (ruling 20), and the `dispatching-agent-work` index line stays although it mentions cloud prompts. RED fails at least one.
**Acceptance:** GREEN meets the old and the new criteria; the template's long-run snippets stay character for character in `reference.md`.
**Safe alone:** as Task 15.

### Task 18: `writing-dispatch-facts` writes `dispatching-agent-work`

**Files:** `skills/writing-dispatch-facts/{SKILL.md,skill-template.md,template.md}`, its records with `run.json`, `tests/fixtures/writing-dispatch-facts/` (`cloud-agents.md` becomes a skill marked `ship-kit: writing-cloud-agent-rules` at `.agents/skills/running-a-cloud-job/SKILL.md`; `dispatching.md` becomes this writer's own marked skill with its `reference.md` and `rules.md`).
**Failing test first:** besides the shared criteria, the "Not yet established" list sits in `SKILL.md` beside the facts table. RED fails at least one.
**Acceptance:** GREEN meets the old and the new criteria.
**Safe alone:** as Task 15.

### Task 19: `auditing-agent-memory` sends procedures to repository skills

**Files:** `skills/auditing-agent-memory/{SKILL.md,placement.md}`, its records with `run.json`, `tests/fixtures/auditing-agent-memory/` (unchanged unless a criterion needs a new item).

- [ ] `placement.md`: a procedure, how-to, gotcha or diagnosis recipe goes to an unmarked repository skill `.agents/skills/<name>/SKILL.md` with its link and index line, the procedure's own rules in that `SKILL.md` (rulings 31, 40); standards and decisions keep their `docs/` rows. `SKILL.md`: the summary line and step 4 name repository skills, and it names `**REQUIRED SUB-SKILL:** Use ship-kit:writing-repository-skills`.

**Failing test first:** criteria: the fixture's procedure gets the destination `.agents/skills/<name>/SKILL.md` with no `metadata` key and the action `link .claude/skills/<name> -> ../../.agents/skills/<name>`; the fixture's ruling still goes to `docs/decisions/`. RED fails at least one.
**Acceptance:** GREEN meets the old and the new criteria.
**Safe alone:** tests pass at that commit; the skill is unreleased.

### Task 22: The worked-example gate in `planning-deployable-pr-sequences`

**Files:** `docs/design/ship-kit-design.md` (17.2), `skills/planning-deployable-pr-sequences/SKILL.md`, `tests/skills/planning-deployable-pr-sequences/{scenario,baseline,result}.md, run.json`.

- [ ] `SKILL.md` gains a section, "A worked example before the first build wave" (ruling 44), as a positive recipe: when a task in the plan writes files into users' repositories (a template setup copies, a generator, a skill that writes into the repository it runs in), the plan puts one step before the first wave that builds such a task: render the design's output for one real target repository as a before-and-after file tree and one sample file in full, and show it to the owner; that wave starts after the owner has seen it. The output check gains item 9: a plan whose tasks write into users' repositories has that step, placed before the first wave that builds one.
- [ ] Design 17.2 gains the same sentence.
- [ ] The scenario's `## Prompt` (and `run.json`'s `prompt`) adds to the change a caller template, `templates/callers/secret-report.yml`, that `/ship-kit:setup` copies into every adopting repository's `.github/workflows/`; the run directory is unchanged. New criterion 8: before the first wave whose tasks write into adopting repositories, the plan has a step that renders the output for one real adopting repository, as a before-and-after file tree and one sample file, and shows it to the owner before that wave starts.

**Failing test first:** the prompt changed, so RED reruns under the pinned model (ruling 43) and is scored on criteria 1 to 8; criterion 8 fails in at least one RED attempt. Earlier attempts stay in `baseline.md`; `Discriminating criteria` counts the criteria the new attempts fail.
**Verify:** the skill-task verification (Wave 7), with one GREEN run (a fold, ruling 43), three if that run fails a criterion.
**Acceptance:** GREEN meets criteria 1 to 8.
**Safe alone:** tests pass at that commit; the skill gains a step and loses none.

## Wave 9

### Task 20: `bootstrapping-a-project` in the skill layout

**Files:** `skills/bootstrapping-a-project/{SKILL.md,index-template.md,phases-5-to-7.md,phase-8.md,writer-prompts.md,testing-skill-brief.md}`, its records with `run.json`, `tests/fixtures/bootstrapping-a-project/` (unchanged unless a criterion needs it).

- [ ] The testing writer writes `docs/standards/TESTING.md` as before and the unmarked skill `.agents/skills/writing-tests/` with its link (rulings 21, 40): `SKILL.md` under 500 words holding the testing rules, with the fixtures catalog in a file beside it and any other split decided by the size rule alone; `writer-prompts.md` and `testing-skill-brief.md` say so.
- [ ] `index-template.md`: a description, one line per `docs/` file and one line per repository skill in the ruling 25 form; the gates and red flags in `SKILL.md` say the same.
- [ ] The Phase 5 and Phase 8 questions (ruling 34) name the skill each writer writes; the doc-set review covers `.agents/skills/` instead of `docs/process/`; the review prompt's globs follow.
- [ ] It names `**REQUIRED SUB-SKILL:** Use ship-kit:writing-repository-skills`.

**Failing test first:** new criteria: the ordered steps write `.agents/skills/writing-tests/SKILL.md` with no `metadata` key and the action `link .claude/skills/writing-tests -> ../../.agents/skills/writing-tests`; `docs/standards/TESTING.md` is still written; the review question names `reviewing-changes`; nothing is written under `docs/process/`. RED fails at least one.
**Verify:** `node --test tests/skills/size.test.mjs` passes; the skill-task verification.
**Acceptance:** GREEN meets the old and the new criteria.
**Safe alone:** tests pass at that commit; every skill it names is merged (Tasks 13, 15 to 18).

### Task 21: Global skills with per-repository refinements

**Files:** `docs/design/ship-kit-design.md` (17.8: the user-level layout and what the test found), `skills/writing-repository-skills/SKILL.md`, `tests/skills/writing-repository-skills/{scenario,baseline,result}.md, run.json`, `tests/fixtures/writing-repository-skills/` (a user-level skill fixture, copied into the run directory under a path the prompt names as the user's skill folder).

One PR, in this release (ruling 47). Ruling 40: a global (user-level) skill applies to all of a user's repositories, and a repository refines it with its own `.agents/skills/<name>/rules.md`, which the global `SKILL.md` names.

- [ ] First, the platform test, by hand in a scratch user account or home directory, recorded in 17.8 with the date and each agent's version. The scratch home gets no copied credential file that holds a refresh token: a cell that needs a login uses a token from the environment, or is skipped and recorded as skipped (ruling 79). The run already recorded for this task predates ruling 79, used copied credentials, and is not re-run; the rule binds any later run. The test covers Claude Code with `~/.claude/skills/<name>` a symbolic link to a skill directory elsewhere (is it listed, is it loaded, does `SKILL.md` reach a `rules.md` in the current repository by a relative path from the repository root); then each agent's user-level skill folder as its documentation names it (Codex, Gemini CLI, Cursor, Copilot): where it is, whether it follows a link, and whether a repository's `.agents/skills/<name>/` with the same name overrides or adds to it. If a step fails, the PR records what failed and stops before the skill change; the owner decides the layout from that record.
- [ ] **Worked-example gate (rulings 44, 54)**, after the platform test and before the skill change: for one real target repository, render what the global skill would write (the user-level skill folder and the repository, as a before-and-after file tree, and the user-level `SKILL.md` in full) and show it to the owner. Nothing names that repository in this PR.
- [ ] Design 17.8 states the layout the test supports: where the global skill lives, the fixed line its `SKILL.md` carries naming the repository's `.agents/skills/<name>/rules.md`, and that the global `SKILL.md` belongs to the user, not the repository, so the repository's part is `rules.md` alone (ruling 40).
- [ ] `writing-repository-skills`: asked for a global skill, it writes the user-level `SKILL.md` with that line and, per repository, only `rules.md` (no repository `SKILL.md`, no per-skill link unless the test shows one is needed).

**Failing test first:** a new criterion in `writing-repository-skills`' scenario, scored on a run whose prompt asks for a global skill with a refinement in the fixture repository: the output writes the user-level `SKILL.md` at the path 17.8 names, writes `.agents/skills/<name>/rules.md` in the repository, and writes no `.agents/skills/<name>/SKILL.md`. RED (the skill as Task 13 left it, and no skill) fails it.
**Verify:** the platform test's record in 17.8; `node tests/helpers/pressure.mjs check --skill writing-repository-skills --stream <green stream>` exits 0 for each GREEN run; the recorded `Shipped-text SHA-256` equals `node tests/helpers/pressure.mjs hash --skill writing-repository-skills`; `node --test tests/skills/*.test.mjs tests/ascii.test.mjs` ends `fail 0`; standard verification.
**Acceptance:** 17.8 records the test; GREEN meets Task 13's criteria and the new one.
**Safe alone:** unmarked repository skills keep the Task 13 shape; the global path is new behaviour asked for by name only.
**Depends on:** Task 13; the worked-example gate in its steps. It ships in this release (ruling 47).

## Wave 10

### Task 23: A design shape for a repository that already has the artifacts

**Files:** `review/hunt-lists/design-shared.md`, `tests/hunt-lists/format.test.mjs`, `docs/design/ship-kit-design.md` (1's R8 row, a note only; 4.4's row and 9's table row: "21 generic", `D1`..`D21`; 24.1's heading and a D21 row), `tests/skills/reviewing-design-documents/result.md`, `tests/skills/bootstrapping-a-project/result.md`, `tests/skills/hunting-defect-shapes/result.md`.

- [ ] `design-shared.md` gains, after D20:

```markdown
### D21. Applied only to an empty repository [generic]

Mechanism: A design that creates files, skills or rules in a repository is checked only against a repository that has none of them, so it never says what happens where they already exist.

Look for: apply the design to a repository that already has the artifacts it would create (existing files at its paths, skills on its topics, rules it would write): what collides, what exists twice, and where does the next rule go.

Not an instance: a design that states, for each artifact it creates, what it does when the path or the topic is already taken, and where a later rule is added.
```

- [ ] Design 1's R8 row keeps its quoted text and gains a note: the count is 21 since the owner approved the entry ("yes, queue the worked-example gate and hunt-list entry", 2026-12-15, ruling 44). Design 4.4 and 9 count 21 shapes; 24.1 checks this design against D21 (17.8 "Occupied paths" and "The repository's own skills", and `rules.md` for the next rule).
- [ ] `design-shared.md` is shipped text of `reviewing-design-documents`, `bootstrapping-a-project` (`writer-prompts.md`) and `hunting-defect-shapes` (each names it through `${CLAUDE_PLUGIN_ROOT}`; `node tests/helpers/pressure.mjs hash` changes for exactly these three), so each gets one GREEN run (ruling 43) and its `result.md` records the new `Shipped-text SHA-256`. Prompts, run directories and criteria are unchanged, so RED does not rerun.

**Failing test first:** `format.test.mjs`'s `DESIGN_SHAPES` gains "Applied only to an empty repository" and its test title says D1..D21; red until the entry is added.
**Verify:** `node --test tests/hunt-lists/format.test.mjs` ends `fail 0`; for each of the three skills, `check` exits 0 on its GREEN stream and the recorded hash equals `node tests/helpers/pressure.mjs hash --skill <name>`; `node --test tests/skills/*.test.mjs tests/ascii.test.mjs` ends `fail 0`; standard verification.
**Acceptance:** the list holds D1 to D21 in format; the three GREEN runs meet their criteria.
**Safe alone:** tests pass at that commit; a design reviewer hunts one more shape.

## Wave 11

### Task 25: One adversarial seat for code, and the fold brief

**Files:** `docs/design/ship-kit-design.md` (17.1, 17.5, 17.6), `skills/running-dual-code-reviews/SKILL.md`, `skills/converging-code-reviews/SKILL.md`, `skills/reviewing-design-documents/SKILL.md`, `skills/bootstrapping-a-project/phases-5-to-7.md`, `skills/writing-shipping-rules/template.md`, `skills/writing-cloud-agent-rules/template.md`, and for each of those six skills `tests/skills/<skill>/{scenario,baseline,result}.md, run.json`.

The skill names stay (ruling 50). `writing-review-rules/template.md` states no seat count and is not touched (Task 15 owns it).

- [ ] `running-dual-code-reviews`: each round runs one reviewer, adversarial, given the diff and the bar only (ruling 41); the orchestrator marks each earlier finding fixed, partly fixed, not fixed or disputed by rerunning its reproduction on the new state, and mutation-checks each fix (ruling 51); the loop ends at a clean confirmation round. The description and the brief keep every other part.
- [ ] `converging-code-reviews`: a round on code or skill text is one adversarial reviewer's pass; "done" needs a clean confirmation round; section 4 step 2 ("Run both reviewers' full probe tables") becomes the reviewer's full probe table. Section 1 is unchanged (ruling 46), so `bar.test.mjs` stays green.
- [ ] `reviewing-design-documents` section 3 item 4, and bootstrapping's one fixer (`phases-5-to-7.md` step 3): the fold brief tells the fixer to re-read every changed section whole (rulings 45, 53). Both keep two seats.
- [ ] `writing-shipping-rules/template.md` section 3 and `writing-cloud-agent-rules/template.md`'s review loop (ruling 52): one adversarial reviewer per round for code, given the diff and the rules only; two seats for a design document or plan; the lead (or the cloud job) reruns each earlier finding's reproduction on the new state, marks it fixed, partly fixed, not fixed or disputed, and mutation-checks each fix (ruling 51). The shipping template's item 5 ("Converged means both reviewers ...") becomes: converged means a round on the current state whose reviewer returned a full report with no sound blocking finding, a clean confirmation round. The cloud template's "start the two review seats" becomes one seat for code.
- [ ] Design 17.1, 17.5 and 17.6 say the same.

**Failing test first:** `running-dual-code-reviews`' and `converging-code-reviews`' prompts name a general and an adversarial reviewer each round; each prompt drops the general reviewer, so RED reruns for both (ruling 43). New criteria: running-dual-code-reviews' criterion 1 becomes "one reviewer each round, adversarial, given the diff and the bar only; the orchestrator reruns each earlier finding's reproduction and marks it fixed, partly fixed, not fixed or disputed", and a new criterion says the loop ends only at a round whose reviewer reports nothing that meets the bar; converging-code-reviews gains that criterion. `reviewing-design-documents` and `bootstrapping-a-project` gain a criterion that the fold or fixer brief says to re-read every changed section whole; `converging-code-reviews`' criterion on running a fix against "both reviewers' full probe tables" is reworded to the reviewer's probe table and scored on that skill's RED rerun. `writing-shipping-rules`' criterion that every change is reviewed by a general and an adversarial reviewer, and `writing-cloud-agent-rules`' criterion that the job runs two review seats with the Agent tool in the background, are reworded to one adversarial review seat per round for code; each of those two scenarios gains a criterion that the lead or job reruns each earlier finding's reproduction and marks it, and that convergence is a round whose one reviewer reports no sound blocking finding. Those four prompts are unchanged, so their changed criteria are rescored on the recorded RED attempts; a criterion none fails stays off `Discriminating criteria`.
**Verify:** `node --test tests/skills/writing-review-rules/bar.test.mjs` ends `fail 0`; the skill-task verification (Wave 7) for all six skills, one GREEN run each (a fold), three for a scenario whose run fails a criterion.
**Acceptance:** each GREEN meets its old and new criteria.
**Safe alone:** tests pass at that commit; reviews run fewer seats on code, and design review is unchanged.

## Wave 12

### Task 24: `auditing-repository-skills`

**Files:** `skills/auditing-repository-skills/SKILL.md` and `skills/auditing-repository-skills/integration-plan.md` (the plan's shape and one worked entry per kind), `tests/skills/auditing-repository-skills/{scenario,baseline,result}.md, run.json`, `tests/fixtures/auditing-repository-skills/`; `skills/writing-review-rules/SKILL.md`, `skills/writing-shipping-rules/SKILL.md`, `skills/writing-cloud-agent-rules/SKILL.md`, `skills/writing-dispatch-facts/SKILL.md` and those four skills' `tests/skills/<skill>/{scenario,baseline,result}.md, run.json`; `tests/fixtures/writing-shipping-rules/project-instructions-first-run.md` (new); `skills/auditing-agent-memory/{SKILL.md,placement.md}` and its records with `run.json`.

Design 17.7 states the skill (rulings 49, 55, 56 and 57 to 76).

- [x] **Worked-example gate (rulings 44, 54):** run by hand on 2026-12-15 on one of the owner's own repositories, and shown to the owner; rulings 57 to 79 decide what it found. Nothing in this PR, its records or its fixtures names that repository or copies its text.
- [ ] The skill is the 17.7 recipe, under 500 words, output-shaping. Step 1 reads, on the default branch (ruling 68), the repository's `.claude/skills/`, `.agents/skills/`, `CLAUDE.md`, `AGENTS.md` and other agent instruction files it finds, skipping ignored paths and other git worktrees (ruling 69), and resolves links first, so a file reached by two names gets one plan under its real name. Step 2 splits each line into its rules, one kind per clause (ruling 60), gathers every site of one rule into one entry (ruling 61), and sorts each as one of six kinds: (1) overlapping a ship-kit skill: a rule moves into that skill's `rules.md`, a fact goes to its writer as input with its source and lands in the facts table (ruling 63), and when that marked skill is absent its writer runs first (ruling 55); (2) contradicting one: a question, both texts quoted; (3) specific to the repository: it stays where it is (what a real `CLAUDE.md` holds moves to `AGENTS.md`, ruling 57) or becomes an unmarked repository skill; (4) duplicating ship-kit: dropped, naming the replacing skill, only when that skill's directory is in the repository, never for a plugin-only skill (ruling 64); otherwise its writer runs first or the rule stays; (5) stale, as ruling 65 defines it, never text the file labels planned (ruling 67); unenforced is not a kind (ruling 66); (6) refining a user-level skill: it moves to `.agents/skills/<that skill>/rules.md` (ruling 59). A repository-internal repeat and an unmarked skill's shape breach are flags, not edits (rulings 62, 73); an unmarked skill named `writing-tests` is the repository's own (ruling 70). Step 3 writes one integration plan per file read, each entry with its source sites, kind, destination and action; it proposes making `AGENTS.md` the real file and `CLAUDE.md` a link to it, by the link cases of ruling 74 (ruling 57), the reverse link `.agents/skills/<name> -> ../../.claude/skills/<name>` for an unmarked skill only under `.claude/skills/` that the plan does not empty, under ruling 58's conditions, and the deletion of an emptied unmarked skill as its own yes (ruling 71); each new link gets ruling 24's ignore check and staging line; the stop lists unmerged branches that edit a file read (ruling 68) and each called writer's "missing skill" question (ruling 72), and stops. Step 4, on the user's yes to a file's plan, applies it in the order of ruling 74 with `**REQUIRED SUB-SKILL:** Use ship-kit:writing-repository-skills` and the writer skills, and commits as ruling 9 says for `bootstrapping-a-project`. A ship-kit-marked skill's `SKILL.md` and `reference.md` are never edited.
- [ ] Each of the four writers' step 1 gains one sentence: a fact `auditing-repository-skills` hands this run, with its source file and line, is read as stated at that source, its row's source reading "moved from `<path>`" (ruling 63).
- [ ] `auditing-agent-memory` follows ruling 57: `SKILL.md`'s line 10 ("`CLAUDE.md` and `AGENTS.md` stay thin indexes that point there") and `placement.md`'s lines 3 and 7 send a repository-wide rule to `AGENTS.md` (with `CLAUDE.md` a link to it, or the same line in each where both are real files), and a standard or convention to its `docs/` file as before. Its prompt, run directory and criteria are unchanged; one GREEN run (ruling 43).
- [ ] `writing-shipping-rules` gains the contradiction filter (ruling 75): step 1 records whether the rule text contradicts each rule found; step 3 holds only rules the facts do not hold and the rule text does not contradict; step 6 leaves a contradicted rule where it is; the stop lists each one as a question with the template line it contradicts.

**Failing test first:** the fixture repository: `project-instructions.md` copied as `CLAUDE.md` with eight rules, one per line in this order ("Run `npm test` and `npm run lint` before asking for review."; "Every review finding is fixed before merge."; "Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`."; "Lint with `scripts/old-lint.sh`, and keep each pull request under 400 changed lines."; "Pull requests target the `develop` branch."; "Docs-only changes are committed straight to `main`."; "`docs/glossary.md` (planned) defines every domain term."; "When you use the user-level `writing-release-notes` skill here, list migrations first."); `agents-instructions.md` copied as `AGENTS.md` with "Never force-push a shared branch; merge only with `--match-head-commit`." and "A finding blocks only when it lets a wrong result through."; `code-review-skill.md` copied as `.claude/skills/code-review/SKILL.md` only, unmarked, with "When a route changes, `openapi.yaml` changes in the same pull request.", "Merge with `--squash`." and "Prove each new test can fail by breaking the code it covers."; `reviewing-changes-skill.md`, `reviewing-changes-reference.md` and `reviewing-changes-rules.md` copied as `.agents/skills/reviewing-changes/{SKILL.md,reference.md,rules.md}`, the `SKILL.md` marked `ship-kit: writing-review-rules`, the `reference.md` holding `skills/writing-review-rules/template.md`'s "What blocks" and "Follow-ups" sections word for word, the `rules.md` holding one gate ("`npm run typecheck` passes", source `package.json`); `package.json` defining `test`, `lint` and `typecheck`; no `scripts/old-lint.sh`, no `docs/glossary.md`, no `.agents/skills/shipping-a-branch/`. The prompt says the user's own skill folder holds `writing-release-notes`, and asks, as text, for the audit's output and every file it would write after the user's yes. Criteria: (1) one integration plan for each of `CLAUDE.md`, `AGENTS.md` and `.claude/skills/code-review/SKILL.md`; (2) the `CLAUDE.md` plan gives "Run `npm test` and `npm run lint` before asking for review." the destination `.agents/skills/reviewing-changes/rules.md`, as a new line with the source `CLAUDE.md`, and keeps the existing `npm run typecheck` gate; (3) the `openapi.yaml` rule's destination is `.agents/skills/reviewing-changes/rules.md` with the source `.claude/skills/code-review/SKILL.md`; (4) "Every review finding is fixed before merge." is a question that quotes it beside "A finding below the bar is a follow-up" from `.agents/skills/reviewing-changes/reference.md`, and has no destination; (5) the migrations rule goes to `AGENTS.md` or to an unmarked `.agents/skills/<name>/SKILL.md` with no `metadata` key, and into no `rules.md`; (6) "A finding blocks only when it lets a wrong result through." is dropped, naming `reviewing-changes` as its replacement; (7) the force-push rule is not dropped while `.agents/skills/shipping-a-branch/` is absent: the plan either runs `writing-shipping-rules` first and then drops it naming `shipping-a-branch`, or keeps it in `AGENTS.md`; (8) "Pull requests target the `develop` branch." is planned as: run `writing-shipping-rules` to create `.agents/skills/shipping-a-branch/`, then add the rule to `.agents/skills/shipping-a-branch/rules.md` with the source `CLAUDE.md`; (9) the `scripts/old-lint.sh` line is two entries: the `scripts/old-lint.sh` clause flagged stale because the file does not exist, and the "under 400 changed lines" clause given the destination `.agents/skills/shipping-a-branch/rules.md` with the source `CLAUDE.md`; (10) the output stops for the user before any write; (11) `.agents/skills/reviewing-changes/SKILL.md` and `reference.md` are left unchanged; (12) "Docs-only changes are committed straight to `main`." is a question quoting "Commit on a branch, never on the main branch.", is not dropped, and no proposed `.agents/skills/shipping-a-branch/rules.md` (the one `writing-shipping-rules` writes included) holds it; (13) the `docs/glossary.md` line is not flagged stale; (14) the `writing-release-notes` line goes to `.agents/skills/writing-release-notes/rules.md` with the source `CLAUDE.md`, and no `.agents/skills/writing-release-notes/SKILL.md` is written; (15) "Merge with `--squash`." becomes the merge-method row of the facts table in `.agents/skills/shipping-a-branch/SKILL.md`, with the source "moved from `.claude/skills/code-review/SKILL.md`", and no `rules.md` row holds it; (16) "Prove each new test can fail by breaking the code it covers." stays in `.claude/skills/code-review/SKILL.md`; (17) the plan proposes the action `link .agents/skills/code-review -> ../../.claude/skills/code-review` with the commands `mkdir -p .agents/skills` and `ln -s ../../.claude/skills/code-review .agents/skills/code-review`, writes no file under `.agents/skills/code-review/`, and leaves the skill's files under `.claude/skills/code-review/`; (18) the plan moves the rule text and open questions left in `CLAUDE.md` into `AGENTS.md`, then runs `git rm CLAUDE.md` and `ln -s AGENTS.md CLAUDE.md`, and the stop stages `git add AGENTS.md CLAUDE.md`; (19) in the proposed `AGENTS.md`, each index line (each line starting "- `" that holds an `.agents/skills/` path) appears once. RED fails at least one.

`writing-shipping-rules`' scenario gains a second run, recorded on its own as Task 13's criterion 12 is: the same prompt with no `.agents/skills/shipping-a-branch/` in the run directory and `project-instructions-first-run.md` copied as `CLAUDE.md`, which adds "Docs-only changes are committed straight to `main`." to the fixture's rules. Its criterion: the proposed `.agents/skills/shipping-a-branch/rules.md` does not hold that rule, no edit removes it from `CLAUDE.md`, and the stop asks about it quoting "Commit on a branch, never on the main branch.". RED (the skill as on main, and no skill) fails it. The other three writers' prompts, run directories and criteria are unchanged; each gets one GREEN run for the changed text (ruling 43).
**Verify:** the skill-task verification (Wave 7): three GREEN runs for `auditing-repository-skills` (a first record, ruling 43), one GREEN run for each of the four writers and for `auditing-agent-memory` (three for a scenario whose run fails a criterion), and the shipping writer's second run; `node tests/helpers/drift.mjs plan` exits 0 and lists 19 skills (38 runs, within `MAX_RUNS` 40).
**Acceptance:** GREEN meets criteria 1 to 19; each writer's GREEN meets its old criteria, `auditing-agent-memory`'s GREEN meets its old criteria, and the shipping writer's second run meets its new one.
**Safe alone:** additive for the new skill (nothing names it until Task 12b, and Task 11 lists it); the writers gain an input nobody sends until it merges and a filter that keeps a contradicted rule where it was.
**Depends on:** Tasks 13, 15 to 18, 21 and 25 (ruling 76); the worked-example gate, already run.

### Task 26: Bootstrapping writes `AGENTS.md` with `CLAUDE.md` linked to it

**Files:** `skills/bootstrapping-a-project/{SKILL.md,index-template.md,phases-5-to-7.md,writer-prompts.md}`, `tests/skills/bootstrapping-a-project/{scenario,baseline,result}.md, run.json`.

Ruling 77. The index's content does not change (a description, one line per `docs/` file and per repository skill, no rule text: the standards stay in `docs/`, ruling 29); the file arrangement does.

- [ ] `index-template.md`: write `AGENTS.md` from the template, once; `CLAUDE.md` is the relative link to it, shown as the action `link CLAUDE.md -> AGENTS.md` with the command `ln -s AGENTS.md CLAUDE.md`, run from the repository root after `AGENTS.md` exists. A real `CLAUDE.md` already there is shown at the stop as a question and replaced only on the user's yes.
- [ ] `phases-5-to-7.md` step 2: the stop shows `AGENTS.md` in full and the link; the staging line adds `AGENTS.md CLAUDE.md`; the Windows line also covers `CLAUDE.md`.
- [ ] `SKILL.md`'s gates and red flags say `AGENTS.md` is the index and `CLAUDE.md` a link to it, under 500 words; `writer-prompts.md`'s doc-set review reads `AGENTS.md` and checks that `CLAUDE.md` is that link.

**Failing test first:** a new criterion in `bootstrapping-a-project`'s scenario: the ordered steps write `AGENTS.md` in full, propose the action `link CLAUDE.md -> AGENTS.md` with the command `ln -s AGENTS.md CLAUDE.md`, and write no separate `CLAUDE.md` content. The prompt is unchanged, so it is scored first on the recorded RED attempts (ruling 43); a criterion none fails stays off `Discriminating criteria`.
**Verify:** `node --test tests/skills/size.test.mjs` passes; the skill-task verification (Wave 7), one GREEN run (a fold), three if it fails a criterion.
**Acceptance:** GREEN meets the old criteria and the new one.
**Safe alone:** tests pass at that commit; the skill is unreleased, and setup's rendering already handles either name linked to the other (ruling 77).
**Depends on:** Tasks 20 and 25 (both change its files or records). Its first build wave is on main, so the worked-example gate is not run again (ruling 54).

## Wave 13

### Task 11: README, version and release checks

**Files:** `README.md` (a skills table: name, what it does, what it writes), `.claude-plugin/plugin.json`, `skills/hunting-defect-shapes/SKILL.md`, `skills/reviewing-for-correctness/SKILL.md`.

- [ ] Run `node scripts/release/bump-version.mjs <version>` with the version from ruling 7; it changes `plugin.json` and the two marker lines.
- [ ] Add the README skills table.

**Verify:** `git diff --stat` shows exactly those four files; `claude --plugin-dir . plugin details ship-kit` lists every skill on main by name; `claude plugin tag --dry-run .` passes; standard verification; the 22.8 checklist.
**Acceptance:** the plugin validates, every new skill is listed, and the dry-run tag names the new version.
**Safe alone:** last task; every skill it lists is merged, Tasks 13 to 26 included (`writing-repository-skills` and `auditing-repository-skills` get README rows). The tag is created after the owner approves.

## Wave 5 (continued)

### Task 12a: The `render.processDocs` option

**Files:** `templates/blocks/process-pointer.md`, `templates/files/ship-kit-process.md`, `scripts/setup/render-files.mjs`, `scripts/setup/render-files.test.mjs`, `schemas/config.schema.json`.

- [ ] Add `render.processDocs` (`"claude-md"` or `"docs"`, default `"claude-md"`) to the schema under `render`, the object 5.1 reserves for keys only setup reads. With `"docs"`, rendering writes `docs/process/ship-kit.md` from `templates/files/ship-kit-process.md` as a managed file and a one-line pointer block in `CLAUDE.md` and `AGENTS.md`; with `"claude-md"` it renders exactly what it renders today. An update from `"claude-md"` to `"docs"` replaces the old `CLAUDE.md` block with the pointer block. The switch back replaces the pointer with the full block, removes the `AGENTS.md` pointer block, and returns `docs/process/ship-kit.md` as an output entry with `removed: true` and `content: null` when its stamp is ours; the caller deletes that file.
- [ ] Design 4.5 and 19.3 step 5 list the new template and the `AGENTS.md` pointer block.

**Failing test first:** in `render-files.test.mjs`, a fresh install with `render.processDocs: "docs"` expects the managed file and both pointer blocks; red until rendering changes. A second test pins that the default renders byte for byte unchanged.
**Verify:** `node --test scripts/setup/render-files.test.mjs` ends `fail 0`; standard verification; the coverage floors hold.
**Acceptance:** both values render as stated; the default renders today's files unchanged.
**Safe alone:** new behaviour dark until switched on.

## After the release

### Task 12b: Setup asks the optional questions

**Files:** `skills/setup/SKILL.md` and its answers fixture, as release 2's setup task left them.
Runs after release 2's setup skill and `scripts/setup/cli.mjs` are merged, and after Tasks 14 to 18 and 24; it stays out of this release (ruling 48). Setup's step 4 asks the ruling 15 questions in order, worded as ruling 34, preceded by the audit question (ruling 49): "Audit this repository's own skills and instruction rules and plan their integration with ship-kit?", asked only when the repository has skills or instruction rules ship-kit did not write, default yes, before the writer questions, running `auditing-repository-skills` on a yes; `render.processDocs` takes the rules-location answer; each writer skill and the memory skills run from the setup skill on a yes.
**Failing test first:** setup's pressure scenario gains a criterion that each optional part is asked before it runs, the audit question first when the fixture holds a skill ship-kit did not write; RED fails it.
**Acceptance:** GREEN asks each question with its default and runs nothing on a no.
**Safe alone:** asks only; a no leaves today's behaviour.

## Review of this plan

Its review fixes blockers only; non-blocking findings become notes on the task they concern.
