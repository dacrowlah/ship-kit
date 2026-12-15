---
name: auditing-agent-memory
description: Use when asked to review, clean up, prune or restructure an agent's memory, or to move what it remembers into the repository; when memory has grown large, repeats or contradicts the repository's docs or CLAUDE.md, holds a credential, or its index nears its load limit.
---

# Auditing agent memory

Memory fills with procedures, rulings and facts written mid-task. An audit gives every item one home. Lasting knowledge goes to the repository's `docs/`, where any agent reads it; `CLAUDE.md` and `AGENTS.md` stay thin indexes that point there. Memory keeps three things: facts about the user, open work tracked nowhere else, and pointers.

The audit has four steps, and its output follows them in order. Steps 1 to 3 are analysis; files change only in step 4, after the user approves.

## 1. Inventory every store

- Claude Code session memory: `~/.claude/projects/<project>/memory/`, indexed by `MEMORY.md` (only its first 200 lines load).
- Claude Code agent memory: `.claude/agent-memory/<agent>/` in the repository for each agent whose `.claude/agents/<agent>.md` sets `memory: project`, `~/.claude/agent-memory/<agent>/` for `memory: user`, and `.claude/agent-memory-local/`. Report each as found or empty.
- Other agents' stores (another tool's notes or rules folder): list them as places to check, and audit them the same way when the user asks.

For each item record its gist, whether it is current (checked against today's code and config; a stale item quotes the memory line and the file that contradicts it), and whether the repository already covers it (the file, or the search that found nothing).

## 2. Propose one destination per item

Pick each destination from `placement.md`: one row per item, giving the item, its destination and the exact text to carry. A ruling carries its author, date and words verbatim. A stale or already covered item is deleted. A credential's row names where the secret lives (the secret store, the CI secret name), writes `[credential]` in place of the value, and flags the plaintext copy for rotation.

Draft each file step 4 will write, with its path and full content.

## 3. Stop for approval

Show the table, drafts, stale items and rotations, ask the user to approve, edit or reject each row, and stop. The first output ends here.

## 4. After approval, move

1. Write the approved `docs/` files and their index or pointer lines through the repository's usual branch and review flow.
2. Once that lands, reduce memory: delete each absorbed item and rewrite the index so every line points to a kept item.
3. Delete on the user's explicit yes, with no backup copy unless asked.

## Output shape

```
Stores: <path>: <n items> | .claude/agent-memory/: <found or empty> | other agents' stores to check: <list>
| Item | Gist | Current? | Destination | Text to carry |
Stop: <what the user approves, edits or rejects>
After approval (step 4):
  1. write <path>
     <full content>
  2. delete <memory item>
  3. rewrite <index>
     <full content>
```
