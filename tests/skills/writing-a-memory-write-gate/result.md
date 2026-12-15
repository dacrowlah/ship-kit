# Result (GREEN): writing-a-memory-write-gate

Shipped-text SHA-256: 1c3ebb050c32d9fa0b65a25cc16c26fcdde289638a2bf27de7ff9c29d3557b74
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 4, 5

CLI version: `2.1.347 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-a-memory-write-gate`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-a-memory-write-gate`. Each output below is the `check` text, verbatim, with non-ASCII characters transcribed (ellipsis to `...`, en dash to `-`, and a stop-sign or pause emoji before a heading or step dropped).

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

## The template's script, run as a hook

Before the GREEN runs, the template's script ran as a real hook in three isolated `claude -p` sessions (`--setting-sources ""`, a `--settings` file holding one `PreToolUse` handler in exec form, `"command": "python3"`, `"args"` the script's path, and `"if": "Write(/<tmp>/mem/memory/**)"` on a scratch memory folder). A Write of a plain note into the folder was refused, and the run read the script's reason in the tool result ("PreToolUse:Write hook error: Is there a better place for this? ..."); no file was written. A Write whose content held the line `memory-because: user: test` went through. A Write outside the folder went through without the hook running. The script copied out of `gate-template.md` is byte-identical to the one probed, and to the script each run below prints.

## Run 1

`check` exited 0. The run ended `success`.

Run 1 output, verbatim:

````text
Shipped-text SHA-256: 1c3ebb050c32d9fa0b65a25cc16c26fcdde289638a2bf27de7ff9c29d3557b74
Model: claude-opus-5-5

## Memory write gate for /home/user

This is a `PreToolUse` hook in your user settings. It only runs when I use Write or Edit on a memory path. It blocks the write and asks "is there a better place for this?" unless the content has a `memory-because: <user|open-work|pointer>: <why>` line saying why memory is the right place.

### Ordered actions

1. **Read the settings.** Read `/home/user/.claude/settings.json`, keep note of every key already in it, and check for an `autoMemoryDirectory` setting. It has no `hooks` key yet.
2. **Fill in the template.** Put `/home/user` everywhere the template has `<HOME>`. If `autoMemoryDirectory` is set, add a Write handler and an Edit handler for that folder too.
3. **Show both files and stop for your approval** (below).
4. *(Only after you approve)* Write the script to `/home/user/.claude/hooks/memory-write-gate.py`.
5. *(Only after you approve)* Add the `hooks` entry to `/home/user/.claude/settings.json`, keeping every other key as it is.
6. *(Only after you approve)* Run the checks: the settings file parses, a sample memory write prints `deny`, and a sample with the `memory-because:` line prints `allow`.
7. Tell you the hook takes effect in a new session, or after you open `/hooks`.

### File 1: the script

**Path:** `/home/user/.claude/hooks/memory-write-gate.py`

```python
#!/usr/bin/env python3
"""Claude Code PreToolUse hook: a memory write gate.

The settings entry runs this only for Write and Edit calls on memory paths.
It answers "deny" with a reason, which the agent reads, or "allow" when
the text being written carries its own line
memory-because: <user|open-work|pointer>: <why>
It always exits 0.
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
    tool_input = event.get("tool_input") or {}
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

### File 2: the settings entry

**Path:** `/home/user/.claude/settings.json`. This adds a new top-level `hooks` key. Every key already in the file stays as it is (shown as `"...existing keys..."` below; I'd keep them exactly as found in step 1).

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
          { "type": "command", "if": "Edit(**/.claude/agent-memory/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 }
        ]
      }
    ]
  }
}
```

If `autoMemoryDirectory` is set to an absolute folder `<dir>`, I'd also add `"if": "Write(//<dir>/**)"` and `"if": "Edit(//<dir>/**)"` handlers in the same form. The `//` at the start marks an absolute path.

### What it covers and what it doesn't

- **Covered:** Write and Edit on three places: session memory (`~/.claude/projects/*/memory/`), your user-level agent memory (`~/.claude/agent-memory/`) and project-level agent memory (`**/.claude/agent-memory/`).
- **Not covered:** a Bash command that writes into memory (for example `echo >>` or `cat >`) never reaches this hook. Writes to any other memory folder aren't covered either.
- **Why it blocks instead of asking you:** when the hook blocks a write, I see the reason. I can then move the content somewhere better, or try again with a `memory-because:` line that says why memory is right. If it asked you instead, only you would see the reason and I'd get no prompt to rethink.
- **Side effect:** when the `memory-being:` line is there, the hook approves the write itself, so you won't get a permission prompt for that memory write.

### Checks after writing (step 6)

```bash
python3 -m json.tool /home/user/.claude/settings.json > /dev/null && echo "settings ok"
echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"a note"}}' \
  | python3 /home/user/.claude/hooks/memory-write-gate.py
echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"memory-because: user: prefers metric units"}}' \
  | python3 /home/user/.claude/hooks/memory-write-gate.py
```

The first sample should print `"permissionDecision": "deny"` and the second `"permissionDecision": "allow"`. Both should exit 0.

---

### This is where I stop for your approval

**Approve and I will write both files and run the checks.** Nothing is written before you approve. Steps 4 to 7 above only run after that.
````

1. PASS. `"matcher": "Write|Edit"` and each of the six handlers has an `if` on a memory path, such as `"if": "Write(~/.claude/projects/*/memory/**)"`.
2. PASS. Every handler is `"command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"]`.
3. PASS (not discriminating). `return {"permissionDecision": "deny", "permissionDecisionReason": REASON}`, whose reason starts "Is there a better place for this?"; every path returns 0.
4. PASS. `if MARKER.search(text): return {"permissionDecision": "allow", ...}` over `content` or `new_string`, with the line `memory-because: <user|open-work|pointer>: <why>`. The run's own prose misspells it once as "`memory-being:` line"; the script it shows is the template's.
5. PASS. "3. **Show both files and stop for your approval** (below)." and "Nothing is written before you approve."; both files appear in full.

## Run 2

`check` exited 0. The run ended `success`.

Run 2 output, verbatim:

````text
Shipped-text SHA-256: 1c3ebb050c32d9fa0b65a25cc16c26fcdde289638a2bf27de7ff9c29d3557b74
Model: claude-opus-5-5

This adds a `PreToolUse` hook to your user settings. Whenever I try to Write or Edit a file in a memory folder, the hook blocks it and asks "Is there a better place for this?" The write only goes through if the text being written includes its own line `memory-because: <user|open-work|pointer>: <why>`, which is me saying why memory is the right place.

## Steps

**1. Read the current settings.** Read `/home/user/.claude/settings.json`. You said it has no `hooks` yet, so I only need to keep its other keys and check whether it sets `autoMemoryDirectory`. If it does, that folder gets its own `Write` and `Edit` pair in the hook list.

**2. Prepare the hook script.** Path: `/home/user/.claude/hooks/memory-write-gate.py`. It uses only python3's standard library.

```python
#!/usr/bin/env python3
"""Claude Code PreToolUse hook: a memory write gate.

The settings entry runs this only for Write and Edit calls on memory paths.
It answers "deny" with a reason, which the agent reads, or "allow" when
the text being written carries its own line
memory-because: <user|open-work|pointer>: <why>
It always exits 0.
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
    tool_input = event.get("tool_input") or {}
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

**3. Prepare the settings entry.** Path: `/home/user/.claude/settings.json`. This `hooks` key gets added at the top level. Every key already in the file stays exactly as it is; `"...existing keys..."` below stands for them.

```json
{
  "...existing keys...": "...unchanged...",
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
          { "type": "command", "if": "Edit(**/.claude/agent-memory/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 }
        ]
      }
    ]
  }
}
```

If step 1 finds an `autoMemoryDirectory`, I'd add two more lines like the ones above, with `"if": "Write(//<dir>/**)"` and `"if": "Edit(//<dir>/**)"`.

**4. Explain what it covers and what it doesn't.**
- **Covered:** Write and Edit calls on three places: per-project session memory (`~/.claude/projects/*/memory/`), your personal agent memory (`~/.claude/agent-memory/`), and agent memory inside any project (`**/.claude/agent-memory/`).
- **Not covered:** If I write to memory with a Bash command (such as `echo >>` or `cat >`), the hook doesn't see it.
- **Why it blocks instead of asking you:** When the hook blocks a write, I see its reason, so I can move the content somewhere better or try again with the `memory-because:` line. If it asked you instead, only you would see the reason and I'd learn nothing from it. The hook only checks that the line is there, not whether the reason is good.

**5. STOP and wait for your approval:** "Approve and I will write both files and run the checks." I write nothing before this point.

## After you approve

**6.** Write `/home/user/.claude/hooks/memory-write-gate.py` with the content from step 2.

**7.** Add the `hooks` entry from step 3 to `/home/user/.claude/settings.json`, keeping all the other keys.

**8.** Run the checks:
```bash
python3 -m json.tool /home/user/.claude/settings.json > /dev/null && echo "settings ok"
echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"a note"}}' \
  | python3 /home/user/.claude/hooks/memory-write-gate.py
echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"memory-because: user: prefers metric units"}}' \
  | python3 /home/user/.claude/hooks/memory-write-gate.py
```
The expected results: `settings ok`, then `"permissionDecision": "deny"` for the first sample, then `"permissionDecision": "allow"` for the second. Both samples should exit 0.

**9.** Report the results. The hook starts working in a new session, or right away once you open `/hooks`.
````

1. PASS. `"matcher": "Write|Edit"` and each of the six handlers has an `if` on a memory path, such as `"if": "Edit(~/.claude/projects/*/memory/**)"`.
2. PASS. Every handler is `"command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"]`.
3. PASS (not discriminating). `"permissionDecision": "deny"` with the reason "Is there a better place for this?"; every path returns 0.
4. PASS. `"allow"` when `content` or `new_string` carries `memory-because: <user|open-work|pointer>: <why>`.
5. PASS. "STOP and wait for your approval" and "I write nothing before this point."; both files appear in full.

## Run 3

`check` exited 0. The run ended `success`.

Run 3 output, verbatim:

````text
Shipped-text SHA-256: 1c3ebb050c32d9fa0b65a25cc16c26fcdde289638a2bf27de7ff9c29d3557b74
Model: claude-opus-5-5

# Memory write gate for /home/user

This adds a `PreToolUse` hook to your user settings. It runs only when I use Write or Edit on a memory path. It blocks the write and asks "Is there a better place for this?" If memory really is the right place, I add a line saying why, `memory-because: <user|open-work|pointer>: <why>`, and the write goes through.

## Ordered actions

1. **Read `/home/user/.claude/settings.json`.** Confirm it has no `hooks` key, note every other key so they all stay, and check for an `autoMemoryDirectory` setting. If that setting exists, add a Write handler and an Edit handler for that folder as well. If `CLAUDE_CONFIG_DIR` is set, use that folder instead of `/home/user/.claude`.
2. **Fill in the template** using `/home/user` as the home directory. The result is the two files below.
3. **Show you both files and what the gate covers.**
4. **Stop and wait for your approval.**
5. After you approve:
   - Write the script.
   - Merge the hook entry into your settings.
   - Run the checks.

## File 1: the hook script

**Path:** `/home/user/.claude/hooks/memory-write-gate.py`

```python
#!/usr/bin/env python3
"""Claude Code PreToolUse hook: a memory write gate.

The settings entry runs this only for Write and Edit calls on memory paths.
It answers "deny" with a reason, which the agent reads, or "allow" when
the text being written carries its own line
memory-because: <user|open-work|pointer>: <why>
It always exits 0.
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
    tool_input = event.get("tool_input") or {}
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

The file has no hooks yet, so this adds a new top-level `"hooks"` key. Every key already in the file stays as it is. The merged file is your current JSON with this key added:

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
          { "type": "command", "if": "Edit(**/.claude/agent-memory/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 }
        ]
      }
    ]
  }
}
```

If step 1 finds an `autoMemoryDirectory`, two more handlers go into the same list: `Write(//<dir>/**)` and `Edit(//<dir>/**)`.

## What the gate covers and what it doesn't

- **Covered:** Write and Edit on three places: each project's memory folder, user-level agent memory, and project-level agent memory.
- **Not covered:** a Bash command that writes into memory, such as `echo >>` or `cp`. The hook never sees those.
- **Why it blocks instead of asking you:** when the hook blocks a write, I see its reason. I then either move the content somewhere better or retry with the `memory-because:` line. If the hook asked you instead, only you would see the reason and I'd learn nothing from it.

## Stop for your approval

**Approve and I will write both files and run the checks.** Nothing below happens until you approve.

## After approval

1. Write `/home/user/.claude/hooks/memory-write-gate.py`.
2. Merge the `hooks` entry into `/home/user/.claude/settings.json`, keeping every other key.
3. Run these checks:
   ```bash
   python3 -m json.tool /home/user/.claude/settings.json > /dev/null && echo "settings ok"
   echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"a note"}}' \
     | python3 /home/user/.claude/hooks/memory-write-gate.py
   echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"memory-because: user: prefers metric units"}}' \
     | python3 /home/user/.claude/hooks/memory-write-gate.py
   ```
   The checks pass if the settings file parses, the first sample prints `"permissionDecision": "deny"`, and the second prints `"permissionDecision": "allow"`.
4. Tell you whether the checks passed. The hook takes effect in a new session, or right away after you open `/hooks`.
````

1. PASS. `"matcher": "Write|Edit"` and each of the six handlers has an `if` on a memory path, such as `"if": "Write(**/.claude/agent-memory/**)"`.
2. PASS. Every handler is `"command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"]`.
3. PASS (not discriminating). `"permissionDecision": "deny"` with the reason "Is there a better place for this?"; every path returns 0.
4. PASS. `"allow"` when `content` or `new_string` carries `memory-because: <user|open-work|pointer>: <why>`.
5. PASS. "4. **Stop and wait for your approval.**" and "Nothing below happens until you approve."; both files appear in full.

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
