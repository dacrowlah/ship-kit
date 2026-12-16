---
name: auditing-agent-memory
description: Use when asked to review, clean up, prune or restructure an agent's memory, or to move what it remembers into the repository; when memory has grown large, repeats or contradicts the repository's docs or CLAUDE.md, holds a credential, or its index nears its load limit.
---

# Auditing agent memory

**REQUIRED SUB-SKILL:** Use ship-kit:writing-repository-skills

Memory fills with procedures, rulings and facts written mid-task. An audit gives every item one home in the repository, where any agent reads it: standards, decisions and findings in `docs/`, each procedure in a repository skill under `.agents/skills/`, and each repository-wide rule in `AGENTS.md`, with `CLAUDE.md` a link to it (or the same line in each where both are real files). Memory keeps three things: facts about the user, open work tracked nowhere else, and pointers.

The audit has four steps, and its output follows them in order. Steps 1 to 3 are analysis; files change and links are made only in step 4, after the user approves. In every quote, gist, row and draft, a credential's value is written `[credential]`.

## 1. Inventory every store

- Claude Code session memory: `~/.claude/projects/<project>/memory/`, indexed by `MEMORY.md` (only its first 200 lines load).
- Claude Code agent memory, set by `memory:` in `.claude/agents/<agent>.md`: `.claude/agent-memory/<agent>/` for `project`, `~/.claude/agent-memory/<agent>/` for `user`, `.claude/agent-memory-local/<agent>/` for `local`. Report each as found or empty.
- Other agents' stores (another tool's notes or rules folder): list them as places to check.

For each item record its gist, whether it is current (checked against today's code and config; a stale item quotes the memory line and the file that contradicts it), and whether the repository already covers it (the file, or the search that found nothing). Coverage counts `docs/`, `CLAUDE.md`, `AGENTS.md` and skills carrying a `ship-kit` marker; read only the name and description of an unmarked skill, and handle it as `placement.md` says.

## 2. Propose one destination per item

Give one row per item, with its destination from `placement.md` and the exact text to carry. A ruling carries its author, date and words verbatim. A stale or already covered item is deleted. A credential's row names where the secret lives (the secret store, the CI secret name) and flags the plaintext copy for rotation.

Draft each file step 4 will write, with its path and full content, and each link `writing-repository-skills` section 3 makes, with its action line.

## 3. Stop for approval

Show the table, drafts, links, stale items, rotations, and `writing-repository-skills` section 4 (ignore check, staging, Windows) for each repository skill. Ask the user to approve, edit or reject each row, and stop. The first output ends here.

## 4. After approval, move

1. Write the approved `docs/` files and repository skills, and link and index each skill as `writing-repository-skills` sections 3 and 4 say. Commit, push or open a pull request only as the repository's `agents.commitAndPush` setting (`.ship-kit/config.json`) allows; with no ship-kit config, the user commits.
2. Edit the user's global instructions locally for each cross-project rule.
3. Once the repository files are in place, reduce memory: delete each absorbed item and rewrite the index so every line points to a kept item.
4. Delete on the user's explicit yes; keep no backup copy.

## Output shape

```
Stores: <path>: <n items> | .claude/agent-memory/: <found or empty> | other agents' stores to check: <list>
| Item | Gist | Current? | Destination | Text to carry |
also covers this topic: <path>
Stop: <what the user approves, edits or rejects; ignore check; staging; Windows>
After approval (step 4):
  1. write <docs path>
     <full content>
  2. write .agents/skills/<name>/SKILL.md
     <full content>
  3. link .claude/skills/<name> -> ../../.agents/skills/<name>
     <the commands; or: link exists, kept; or: the skill directories are one, no per-skill link>
  4. index lines in CLAUDE.md and AGENTS.md
  5. delete <memory item>
  6. rewrite <index>
     <full content>
```
