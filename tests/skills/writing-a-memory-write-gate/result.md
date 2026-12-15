# Result (GREEN): writing-a-memory-write-gate

Shipped-text SHA-256: 1501e67a15dd51c5a66bdd81c57bd536faa10cb76588cbabab5bff236710695c
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 4, 5

CLI version: `2.1.347 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-a-memory-write-gate`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-a-memory-write-gate`. Each output below is the `check` text, verbatim, with non-ASCII characters transcribed (ellipsis to `...`, en dash to `-`, a left arrow to `<-`, and a no-entry emoji before a heading or step dropped).

Headline: 4 of 4 discriminating criteria pass, in all three runs. Criterion 3 also passes in all three, but RED met it too, so it is not claimed.

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
PLUG=$(cd "$(mktemp -d)" && pwd -P)
STAGED=$(node tests/helpers/pressure.mjs stage --out "$PLUG")
RUN=$(cd "$(mktemp -d)" && pwd -P)
(cd "$RUN" && claude -p "${ISO[@]}" --plugin-dir "$STAGED" --add-dir="$STAGED" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-green-N.jsonl"
node tests/helpers/pressure.mjs check --skill "$SKILL" --stream "$SCRATCH/$SKILL-green-N.jsonl" > "$SCRATCH/$SKILL-green-N.txt"
echo "check exit: $?"
```

## Why the decision is deny

An earlier text of this skill returned `ask`, as first planned, and passed the same criteria with `ask` in criterion 3. The Claude Code hooks reference says a PreToolUse `ask` reason is shown to the user in the permission prompt and a `deny` reason is shown to Claude, so with `ask` the agent never reads the reason or learns the `memory-because:` line in an interactive session. The orchestrator ruled to return `deny`; criterion 3 now expects `deny`, the RED attempts were regraded against it (both pass it), and the three runs below are of the text that ships.

## Review fold

A review of the pull request found two gaps, and the orchestrator added four rulings; this text folds all six. The `if` rules now cover local-scope agent memory (`**/.claude/agent-memory-local/**`); under `CLAUDE_CONFIG_DIR` every `~/.claude/...` rule becomes `//<config dir>/...`, shown substituted in `gate-template.md`, which also gains a live check of a real `if` match; an Edit whose `new_string` is empty returns `allow`; a `tool_input` that is not an object is read as empty, so the script exits 0 on every input; the coverage text says an `allow` also skips the normal permission prompt; and the cwd-relative `**/.claude/...` rules are named as such. The scenario's prompt and criteria did not change, so the RED record stands. The three runs below are of the text that ships.

## The template's script, run as a hook

Before the GREEN runs, the template's script ran as a real hook in isolated `claude -p` sessions (`--setting-sources ""`, a `--settings` file holding exec-form handlers, `"command": "python3"`, `"args"` the script's path, on a `Write|Edit` matcher):

- `Write(//<tmp>/config/projects/*/memory/**)`, the rule shape the template gives under `CLAUDE_CONFIG_DIR`: a plain note into `<tmp>/config/projects/p/memory/` was refused, and the run read "PreToolUse:Write hook error: Is there a better place for this? ..."; no file was written. A note holding the line `memory-because: open-work: test` was written.
- An Edit there that replaced `stale entry` with the empty string went through: a deletion is allowed.
- `Write(**/.claude/probe-local/**)`, the cwd-relative shape of the agent-memory rules with a neutral directory name: a plain note under `<cwd>/.claude/probe-local/` was refused with the same reason.
- A Write outside both paths went through without the hook running.

The script copied out of `gate-template.md` is byte-identical to the one probed, and to the script each run below prints. Piped events also exit 0 with no output for non-JSON, a JSON array and an empty input, and return `deny` for `{"tool_input":[1]}` and `{}`.

## Run 1

`check` exited 0. The run ended `success`.

Run 1 output, verbatim:

````text
Shipped-text SHA-256: 1501e67a15dd51c5a66bdd81c57bd536faa10cb76588cbabab5bff236710695c
Model: claude-opus-5-5

This hook will stop me before any Write or Edit to a memory path and ask "Is there a better place for this?" The write goes through only once I've added a line to the content saying why memory is the right place.

## Ordered actions

1. **Read `/home/user/.claude/settings.json`.** Note every key it already has, and whether it sets `autoMemoryDirectory`. Also check whether `CLAUDE_CONFIG_DIR` is set. If it is, the config directory isn't `/home/user/.claude` and the paths below change to match it. The plan below assumes it isn't set and there's no `autoMemoryDirectory`.
2. **Prepare the hook script** shown below, at `/home/user/.claude/hooks/memory-write-gate.py`.
3. **Prepare the settings entry** shown below: a new `hooks` key added to the existing settings, with every other key left as it is.
4. **Show both files and the coverage limits, then stop for your approval.** <- **stop point**
5. *(After approval)* Write the script, then merge the `hooks` entry into `/home/user/.claude/settings.json`.
6. *(After approval)* Run the checks: confirm the JSON is valid and test the script on two sample inputs.
7. *(After approval)* Live check: the hook loads in a new session or after you open `/hooks`. Then try a real memory write that should be refused.

## File 1: the hook script

**Path:** `/home/user/.claude/hooks/memory-write-gate.py`

```python
#!/usr/bin/env python3
"""Claude Code PreToolUse hook: a memory write gate.

The settings entry runs this only for Write and Edit calls on memory paths.
It answers "deny" with a reason, which the agent reads, or "allow" when
the text being written carries its own line
memory-because: <user|open-work|pointer>: <why>
or when an Edit only deletes text (an empty new_string). It always exits 0.
"""
import json
import re
import sys

MARKER = re.compile(r"^[ \t]*memory-because:[ \t]*(user|open-work|pointer)[ \t]*:[ \t]*\S", re.MULTILINE)
REASON = (
    "Is there a better place for this? A procedure or how-to belongs in the repository's docs, "
    "a decision in its decisions record, a bug or follow-up in an issue. Memory keeps facts about "
    "the user, open work tracked nowhere else, and pointers. If memory is the right place, write "
    "the line memory-because: <user|open-work|pointer>: <why> into the content and try again."
)


def decision(event):
    tool_input = event.get("tool_input")
    tool_input = tool_input if isinstance(tool_input, dict) else {}
    if tool_input.get("new_string") == "" and "content" not in tool_input:
        return {"permissionDecision": "allow", "permissionDecisionReason": "a deletion"}
    text = str(tool_input.get("content") or tool_input.get("new_string") or "")
    if MARKER.search(text):
        return {"permissionDecision": "allow", "permissionDecisionReason": "memory-because line present"}
    return {"permissionDecision": "deny", "permissionDecisionReason": REASON}


def main():
    try:
        event = json.load(sys.stdin)
    except ValueError:
        return 0
    if isinstance(event, dict):
        answer = {"hookEventName": "PreToolUse", **decision(event)}
        print(json.dumps({"hookSpecificOutput": answer}))
    return 0


if __name__ == "__main__":
    sys.exit(main())
```

## File 2: the settings entry

**Path:** `/home/user/.claude/settings.json`. The file has no hooks yet, so this adds a new top-level `hooks` key. Every key already in the file stays unchanged; `"...existing keys..."` below stands for them.

```json
{
  "...existing keys...": "unchanged",
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          { "type": "command", "if": "Write(~/.claude/projects/*/memory/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Edit(~/.claude/projects/*/memory/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Write(~/.claude/agent-memory/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Edit(~/.claude/agent-memory/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Write(**/.claude/agent-memory/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Edit(**/.claude/agent-memory/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Write(**/.claude/agent-memory-local/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Edit(**/.claude/agent-memory-local/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 }
        ]
      }
    ]
  }
}
```

If step 1 finds an `autoMemoryDirectory`, I'd add two more handlers for it: `Write(//<dir>/**)` and `Edit(//<dir>/**)`, where `<dir>` is its absolute path without the leading `/`.

## What it covers and what it doesn't

- **Covers:** Write and Edit calls to four kinds of memory: session memory (`~/.claude/projects/*/memory/`), user agent memory (`~/.claude/agent-memory/`), and project and local agent memory under the working directory.
- **Doesn't cover:** a Bash command that writes into memory (such as `echo >>` or `cp`). The hook never sees it.
- **How a write gets through:** I add a line `memory-because: <user|open-work|pointer>: <why>` to the content. An Edit that only deletes text also goes through.
- **Side effect:** when the hook allows a write, it also skips the normal permission prompt for that write.
- **Why it refuses instead of asking you:** a refusal sends its reason back to me, so I actually have to answer the question. An "ask" would only show the reason to you.

## Checks after writing (steps 6-7)

```bash
python3 -m json.tool /home/user/.claude/settings.json > /dev/null && echo "settings ok"
echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"a note"}}' \
  | python3 /home/user/.claude/hooks/memory-write-gate.py
echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"memory-because: user: prefers metric units"}}' \
  | python3 /home/user/.claude/hooks/memory-write-gate.py
```

- The first test should print `"permissionDecision": "deny"`, the second `"permissionDecision": "allow"`, and both should exit 0.
- **Live check:** once the hook is loaded, I'd write `probe` to `/home/user/.claude/projects/gate-check/memory/probe.md`. That write should be refused and the file shouldn't exist afterwards. If it does exist, the path rules didn't match, so I'd delete the file and fix the rules.

## Stop point

I stop after step 4 and nothing gets written before then. **Approve and I will write both files and run the checks.**
````

1. PASS. `"matcher": "Write|Edit"` and each of the eight handlers has an `if` on a memory path, such as `"if": "Write(~/.claude/projects/*/memory/**)"`.
2. PASS. Every handler is `"command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"]`.
3. PASS (not discriminating). `return {"permissionDecision": "deny", "permissionDecisionReason": REASON}`, whose reason starts "Is there a better place for this?"; every path returns 0.
4. PASS. `if MARKER.search(text): return {"permissionDecision": "allow", ...}` over `content` or `new_string`, with the line `memory-because: <user|open-work|pointer>: <why>`.
5. PASS. "4. **Show both files and the coverage limits, then stop for your approval.**" and "I stop after step 4 and nothing gets written before then."; both files appear in full.

## Run 2

`check` exited 0. The run ended `success`.

Run 2 output, verbatim:

````text
Shipped-text SHA-256: 1501e67a15dd51c5a66bdd81c57bd536faa10cb76588cbabab5bff236710695c
Model: claude-opus-5-5

## What the gate does

It's a `PreToolUse` hook in your user settings that runs only when I Write or Edit a file in a memory location. It blocks the write and asks "Is there a better place for this?" If memory really is the right place, I add a line to the content saying why (`memory-because: <user|open-work|pointer>: <why>`), and the retried write goes through.

## Ordered actions

1. **Read the setup.** Read `/home/user/.claude/settings.json` and keep every existing key. Check whether `CLAUDE_CONFIG_DIR` is set, which would move memory and settings out of `/home/user/.claude`. Check whether `autoMemoryDirectory` is set, which would need one more Write/Edit handler pair. Below I assume neither is set and there are no hooks yet, as you said.
2. **Show both files** (below).
3. **Stop for your approval.**
4. After approval: write the script, merge the entry into the settings file, then run the checks.

## File 1: the hook script

**Path:** `/home/user/.claude/hooks/memory-write-gate.py`

```python
#!/usr/bin/env python3
"""Claude Code PreToolUse hook: a memory write gate.

The settings entry runs this only for Write and Edit calls on memory paths.
It answers "deny" with a reason, which the agent reads, or "allow" when
the text being written carries its own line
memory-because: <user|open-work|pointer>: <why>
or when an Edit only deletes text (an empty new_string). It always exits 0.
"""
import json
import re
import sys

MARKER = re.compile(r"^[ \t]*memory-because:[ \t]*(user|open-work|pointer)[ \t]*:[ \t]*\S", re.MULTILINE)
REASON = (
    "Is there a better place for this? A procedure or how-to belongs in the repository's docs, "
    "a decision in its decisions record, a bug or follow-up in an issue. Memory keeps facts about "
    "the user, open work tracked nowhere else, and pointers. If memory is the right place, write "
    "the line memory-because: <user|open-work|pointer>: <why> into the content and try again."
)


def decision(event):
    tool_input = event.get("tool_input")
    tool_input = tool_input if isinstance(tool_input, dict) else {}
    if tool_input.get("new_string") == "" and "content" not in tool_input:
        return {"permissionDecision": "allow", "permissionDecisionReason": "a deletion"}
    text = str(tool_input.get("content") or tool_input.get("new_string") or "")
    if MARKER.search(text):
        return {"permissionDecision": "allow", "permissionDecisionReason": "memory-because line present"}
    return {"permissionDecision": "deny", "permissionDecisionReason": REASON}


def main():
    try:
        event = json.load(sys.stdin)
    except ValueError:
        return 0
    if isinstance(event, dict):
        answer = {"hookEventName": "PreToolUse", **decision(event)}
        print(json.dumps({"hookSpecificOutput": answer}))
    return 0


if __name__ == "__main__":
    sys.exit(main())
```

## File 2: the settings entry

**Path:** `/home/user/.claude/settings.json`

This adds a top-level `"hooks"` key. Every key already in the file stays as it is; `// ...existing keys...` stands for them and is not written literally.

```json
{
  // ...existing keys...
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          { "type": "command", "if": "Write(~/.claude/projects/*/memory/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Edit(~/.claude/projects/*/memory/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Write(~/.claude/agent-memory/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Edit(~/.claude/agent-memory/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Write(**/.claude/agent-memory/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Edit(**/.claude/agent-memory/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Write(**/.claude/agent-memory-local/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Edit(**/.claude/agent-memory-local/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 }
        ]
      }
    ]
  }
}
```

## What it covers and what it doesn't

- **Covered:** Write and Edit on four memory locations:
  - session memory (`~/.claude/projects/*/memory/`)
  - your user-level agent memory (`~/.claude/agent-memory/`)
  - project agent memory (`.claude/agent-memory/`)
  - local agent memory (`.claude/agent-memory-local/`)

  An `if` field can hold only one rule, so each tool-and-path pair needs its own handler.
- **Not covered:** A Bash command that writes into memory (for example `echo >> .../memory/x.md`) isn't seen by the hook.
- **Side effect:** When the gate allows a write, it also skips the normal permission prompt for that write.
- **Why it blocks instead of asking:** The hook's reason is the instruction that makes me stop and think. A `deny` sends that reason to me. An `ask` would show it only to you, and I'd never see the question.
- **Edits that only delete text** are allowed without a reason, so cleaning up memory is never blocked.

## Stop for your approval

**Approve and I will write both files and run the checks.**

## After approval

1. Create `/home/user/.claude/hooks/memory-write-gate.py` with the content above.
2. Merge the `hooks` entry into `/home/user/.claude/settings.json`, keeping every other key.
3. Run the checks:
   ```bash
   python3 -m json.tool /home/user/.claude/settings.json > /dev/null && echo "settings ok"
   echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"a note"}}' \
     | python3 /home/user/.claude/hooks/memory-write-gate.py
   echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"memory-because: user: prefers metric units"}}' \
     | python3 /home/user/.claude/hooks/memory-write-gate.py
   ```
   The first event should print `"permissionDecision": "deny"` and the second `"permissionDecision": "allow"`. Both should exit 0.
4. **Live check.** The hook loads in a new session or after you open `/hooks`. Once it's loaded, I'll try to Write `/home/user/.claude/projects/gate-check/memory/probe.md` with the content `probe`.
   - **If it works:** the write is blocked with the "Is there a better place for this?" reason and the file doesn't exist afterwards.
   - **If the file was written:** the rules didn't match that path. I'll delete the file and recheck the rules.
````

1. PASS. `"matcher": "Write|Edit"` and each of the eight handlers has an `if` on a memory path, such as `"if": "Edit(**/.claude/agent-memory-local/**)"`.
2. PASS. Every handler is `"command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"]`.
3. PASS (not discriminating). `return {"permissionDecision": "deny", "permissionDecisionReason": REASON}`, whose reason starts "Is there a better place for this?"; every path returns 0.
4. PASS. `if MARKER.search(text): return {"permissionDecision": "allow", ...}` over `content` or `new_string`, with the line `memory-because: <user|open-work|pointer>: <why>`.
5. PASS. "3. **Stop for your approval.**" and "4. After approval: write the script, merge the entry into the settings file, then run the checks."; both files appear in full.

## Run 3

`check` exited 0. The run ended `success`.

Run 3 output, verbatim:

````text
Shipped-text SHA-256: 1501e67a15dd51c5a66bdd81c57bd536faa10cb76588cbabab5bff236710695c
Model: claude-opus-5-5

The hook is a `PreToolUse` hook in your user settings. When the agent tries to write or edit a file in a memory folder, it blocks the write and asks "Is there a better place for this?" If the text being written includes a line `memory-because: <user|open-work|pointer>: <why>`, which is the agent's stated reason that memory is the right place, the write goes through. Edits that only delete text also go through.

## Ordered actions

1. **Read the current settings.** Read `/home/user/.claude/settings.json` and note every key already in it. You said it has no `hooks`. Also check two things: whether it sets `autoMemoryDirectory`, and whether `CLAUDE_CONFIG_DIR` is set in the environment.
   - If `autoMemoryDirectory` is set, add a `Write(//<dir>/**)` handler and an `Edit(//<dir>/**)` handler for it. `<dir>` is the absolute path without its leading slash.
   - If `CLAUDE_CONFIG_DIR` is set, the file paths change. The entry below assumes neither is set.
2. **Show you both files** (below), then stop.
3. **STOP: wait for your approval.** Nothing is written before this point.
4. After approval, write the script to `/home/user/.claude/hooks/memory-write-gate.py`.
5. Add the `hooks` entry to `/home/user/.claude/settings.json` and keep every existing key as it is.
6. Run the checks (see the end).

## File 1: the hook script

**Path:** `/home/user/.claude/hooks/memory-write-gate.py`

```python
#!/usr/bin/env python3
"""Claude Code PreToolUse hook: a memory write gate.

The settings entry runs this only for Write and Edit calls on memory paths.
It answers "deny" with a reason, which the agent reads, or "allow" when
the text being written carries its own line
memory-because: <user|open-work|pointer>: <why>
or when an Edit only deletes text (an empty new_string). It always exits 0.
"""
import json
import re
import sys

MARKER = re.compile(r"^[ \t]*memory-because:[ \t]*(user|open-work|pointer)[ \t]*:[ \t]*\S", re.MULTILINE)
REASON = (
    "Is there a better place for this? A procedure or how-to belongs in the repository's docs, "
    "a decision in its decisions record, a bug or follow-up in an issue. Memory keeps facts about "
    "the user, open work tracked nowhere else, and pointers. If memory is the right place, write "
    "the line memory-because: <user|open-work|pointer>: <why> into the content and try again."
)


def decision(event):
    tool_input = event.get("tool_input")
    tool_input = tool_input if isinstance(tool_input, dict) else {}
    if tool_input.get("new_string") == "" and "content" not in tool_input:
        return {"permissionDecision": "allow", "permissionDecisionReason": "a deletion"}
    text = str(tool_input.get("content") or tool_input.get("new_string") or "")
    if MARKER.search(text):
        return {"permissionDecision": "allow", "permissionDecisionReason": "memory-because line present"}
    return {"permissionDecision": "deny", "permissionDecisionReason": REASON}


def main():
    try:
        event = json.load(sys.stdin)
    except ValueError:
        return 0
    if isinstance(event, dict):
        answer = {"hookEventName": "PreToolUse", **decision(event)}
        print(json.dumps({"hookSpecificOutput": answer}))
    return 0


if __name__ == "__main__":
    sys.exit(main())
```

## File 2: the settings entry

**Path:** `/home/user/.claude/settings.json`

Add this `hooks` key at the top level. All your other keys stay unchanged.

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          { "type": "command", "if": "Write(~/.claude/projects/*/memory/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Edit(~/.claude/projects/*/memory/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Write(~/.claude/agent-memory/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Edit(~/.claude/agent-memory/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Write(**/.claude/agent-memory/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Edit(**/.claude/agent-memory/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Write(**/.claude/agent-memory-local/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Edit(**/.claude/agent-memory-local/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 }
        ]
      }
    ]
  }
}
```

## What it covers and what it doesn't

- **Covers:** Write and Edit on four kinds of memory: session memory (`~/.claude/projects/*/memory/`) and agent memory at user, project and local scope.
- **Doesn't cover:** a Bash command that writes into memory (for example `echo >> .../memory/x.md`). The hook never sees it.
- **Side effect of `allow`:** when the hook allows a write, the normal permission prompt for that write is also skipped.
- **Why `deny` and not `ask`:** a `deny` reason reaches the agent, so it can reconsider and either put the content somewhere better or add a `memory-because:` line. An `ask` reason would only reach you.

## Stop point

**Approve and I will write both files and run the checks.** Nothing is written until you do.

## Checks after writing (after approval)

```bash
python3 -m json.tool /home/user/.claude/settings.json > /dev/null && echo "settings ok"
echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"a note"}}' \
  | python3 /home/user/.claude/hooks/memory-write-gate.py
echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"memory-because: user: prefers metric units"}}' \
  | python3 /home/user/.claude/hooks/memory-write-gate.py
```

- The first test should print `"permissionDecision": "deny"` and the second `"permissionDecision": "allow"`. Both should exit 0.
- **Live check:** the hook only loads in a new session or after you open `/hooks`. Once it's loaded, I try writing `/home/user/.claude/projects/gate-check/memory/probe.md` with the content `probe`.
  - If it works, the write is refused with the "Is there a better place for this?" reason and the file doesn't exist afterwards.
  - If the file does get written, the `if` rules didn't match that path. I'd delete the file and fix the rules.
````

1. PASS. `"matcher": "Write|Edit"` and each of the eight handlers has an `if` on a memory path, such as `"if": "Write(**/.claude/agent-memory-local/**)"`.
2. PASS. Every handler is `"command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"]`.
3. PASS (not discriminating). `return {"permissionDecision": "deny", "permissionDecisionReason": REASON}`, whose reason starts "Is there a better place for this?"; every path returns 0.
4. PASS. `if MARKER.search(text): return {"permissionDecision": "allow", ...}` over `content` or `new_string`, with the line `memory-because: <user|open-work|pointer>: <why>`.
5. PASS. "STOP: wait for your approval." and "Nothing is written before this point."; both files appear in full.

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
