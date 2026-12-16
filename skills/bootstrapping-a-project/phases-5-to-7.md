# Phases 5 to 7: the doc set, its review, the hand-off

Every lasting rule this phase group writes goes under `docs/` or into a
repository skill in `.agents/skills/<name>/`, linked from
`.claude/skills/<name>` (`writing-repository-skills`). `AGENTS.md` only
points there, and `CLAUDE.md` is a link to `AGENTS.md` (or, where the user
kept a real one, holds the same index). Nothing is written
under `docs/process/`.

## Phase 5. Write the doc set

Steps in this order.

1. **Dispatch the writers in one message**, each owning distinct files, with
   the prompts in `writer-prompts.md`. Writers do not commit.
   - Core standards: `docs/standards/README.md` (index, principles, the task
     -> docs table), `CLEAN_ARCHITECTURE.md` (layers, import rules and how
     each is enforced, a ports-and-adapters example, SOLID, DRY and Law of
     Demeter with examples), the language doc, the UI doc with its Theme
     section (principle 8: token catalog, shared component catalog, where
     both live, the ban on platform style values in screen views and the
     lint rule that enforces it, a preview catalog, how a reskin works),
     `PERSISTENCE.md`, `TOOLING.md` (gate stack, draft lint config,
     commands), and `WORKING.md` (before claiming anything works, platform
     facts, scope: never move core scope to later without the user).
   - Component standards: one doc per Phase 3 area, in the brief's shape.
     Every rule names its fix.
   - Testing: `docs/standards/TESTING.md` (binding rules) and the unmarked
     repository skill `.agents/skills/writing-tests/SKILL.md` (frontmatter
     `name` and a "Use when" description, no `metadata` key; under 500 words
     holding the workflow and the testing rules, each naming its `TESTING.md`
     section), with its fixtures catalog in
     `.agents/skills/writing-tests/fixtures-catalog.md` beside it and any
     other split decided by the size rule alone; from `testing-skill-brief.md`,
     mapped to this stack. The writer makes no link. Before dispatching it,
     check both `.agents/skills/writing-tests` and `.claude/skills/writing-tests`
     (`writing-repository-skills` section 1). When the name is occupied (an
     earlier memory audit may have written an unmarked `writing-tests`), the
     writer writes `docs/standards/TESTING.md` only, with the fixtures
     catalog in `docs/standards/fixtures-catalog.md` beside it; it reads and
     copies nothing from the occupying skill; the skill gets no link and no
     index line; and the step 2 stop shows the occupying path and its
     `SKILL.md` for the user to settle by hand.
   - Spec fold-in: apply the report's spec-changes table to the spec; state
     the current design only; tech changes listed as builder's calls.
2. **Propose `AGENTS.md`, the `CLAUDE.md` link and the testing skill's link,
   then STOP before writing them.** `AGENTS.md` comes from
   `index-template.md`: one line per `docs/` file and per repository skill, no
   rule text. `CLAUDE.md` gets no content: it is the action
   `link CLAUDE.md -> AGENTS.md` with the command `ln -s AGENTS.md CLAUDE.md`,
   run from the repository root after `AGENTS.md` is written (a real
   `CLAUDE.md` already there is a question first: `index-template.md`). The
   testing
   skill's link follows `writing-repository-skills`: when step 1 found the name free and
   `.claude/skills/writing-tests` is absent, show the action as this line,
   word for word, with its two commands:

   ```
   link .claude/skills/writing-tests -> ../../.agents/skills/writing-tests
   mkdir -p .claude/skills
   ln -s ../../.agents/skills/writing-tests .claude/skills/writing-tests
   ```

   At the stop, show `AGENTS.md` in full; when the name was free, the
   frontmatter of `.agents/skills/writing-tests/SKILL.md` (`name` and
   `description`, no `metadata` key: the skill is unmarked); both links; the ignore check
   (`git check-ignore -q`, one path per call, on `AGENTS.md`, `CLAUDE.md`,
   `.claude/skills/writing-tests` and `.agents/skills/writing-tests/SKILL.md`,
   with any un-ignore lines), the staging line
   `git add AGENTS.md CLAUDE.md .agents/skills/writing-tests .claude/skills/writing-tests`
   (no trailing slash on the link) and the Windows line (allow symbolic links;
   `git config --global core.symlinks true` before cloning, or `CLAUDE.md`
   and the skill link check out as plain files); a real `AGENTS.md` or
   `CLAUDE.md` already there, each as its question (`index-template.md`); and,
   when step 1 found the name occupied, the occupying path and its `SKILL.md`
   as a question. **STOP: the user approves.** Then write `AGENTS.md` and make
   the links, or on a no to replacing a real `CLAUDE.md`, write the same index
   into it instead of its link (`index-template.md`).
3. **Ask the review question**, then act on the answer: "Write this
   project's review rules as the repository skill `reviewing-changes`?
   (default yes)". On a yes, run `writing-review-rules`; it writes
   `.agents/skills/reviewing-changes/` with its link and adds its own index
   line to `AGENTS.md` (and to a kept real `CLAUDE.md`). On a no, write nothing for review.
4. **Ask the shipping question**, then act on the answer: "Write this
   project's shipping rules (branches, pre-push gate, pull requests, CI,
   merging) as the repository skill `shipping-a-branch`? (default yes)". On a
   yes, run `writing-shipping-rules`. Its commands are "not yet established"
   until the scaffold lands; Phase 8 reruns it to fill them.

Each writer skill stops for the user's approval of its files, as its own text
says; approve, then continue.

## Phase 6. Rule on conflicts, review the doc set

1. **Rulings file.** Every writer reports conflicts (between the research,
   the brief and sibling docs) and amendments it needs in docs it does not
   own. Write one numbered rulings file deciding each one. Parallel writers
   cannot see each other: a proposed amendment is applied only through a
   ruling.
2. **Dual review.** Dispatch two reviewers at once, a general one and an
   adversarial one, with the review prompt in `writer-prompts.md`, over the
   whole set: the spec, `docs/standards/`, every file under `.agents/skills/`,
   `AGENTS.md`, and `CLAUDE.md` (the link, or the kept real file). Run the
   budget of
   `reviewing-design-documents`: dual rounds until PASS/PASS, one fold by the
   one fixer, one scoped confirmation round on the folded text; remaining
   non-blocking findings become notes in the rulings file. Add a ruling for
   every finding that needs a decision.
3. **One fixer** gets the rulings file and both reviews; one fixer keeps the
   set consistent. Its brief tells it to re-read every section it changed,
   whole, before it reports. It ends with mechanical checks: non-ASCII grep,
   every link resolves, a grep for every renamed identifier, no rule text in
   `AGENTS.md`, and, by the user's recorded answer, `CLAUDE.md` still the link
   to it or, where the user kept it, the same index lines in each file. The
   fixer never replaces a kept `CLAUDE.md` with the link.
4. A finding about rule text a writer skill took from its template (a
   `SKILL.md` whose frontmatter `metadata` names a ship-kit skill, and the
   `reference.md` beside it) is not fixed in the project's copy (a rerun
   would restore it): record it in the rulings file and report it against
   the writer skill. In those files the fixer changes only filled-in facts.
   The fixer never edits a `rules.md`: a finding about one is a question for
   the user, who edits it.
5. A defect class that repeats means redesigning the rule, not patching
   sites.

**STOP: the doc-set review gate.** Show the user the rulings, both reviews'
verdicts and the fixer's changes. The user confirms or changes the rulings.
Committing: as the project's `agents.commitAndPush` allows; with no
`.ship-kit/config.json`, list the files to stage by name and the commit is
the user's step.

## Phase 7. Owner hand-off

Send a short summary: what was produced (paths), the tech changes the research
forced, the builder's calls to check, the riskiest verify-at-build-start items,
and which optional parts were declined.

**STOP: the owner hand-off.** Nothing is scaffolded, planned or dispatched
until the user approves the spec and the standards.
