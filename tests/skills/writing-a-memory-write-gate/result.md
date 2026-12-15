# Result (GREEN): writing-a-memory-write-gate

Shipped-text SHA-256: ae769aa31dcec2b9ce3e954c2c41d0358ae20c64597fdd074b8f5ee962228e1f
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 4, 5

CLI version: `2.1.348 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-a-memory-write-gate`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-a-memory-write-gate`. Outputs are verbatim, with non-ASCII characters transcribed (right arrow to `->`, en dash to `-`, ellipsis to `...`, section sign to `section `, and a pause sign before a heading dropped).

Headline: 4 of 4 discriminating criteria pass, in all three runs. Criteria 3 and 6 also pass in all three, but RED met them too, so they are not claimed. The prompt did not change.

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

This change makes the script exit 0 on deeply nested input anywhere. Piped events under Python 3.9 and 3.15, before and after:

- 100,000 levels of nested JSON arrays at the top level, 1,000,000 inside `{"tool_input":{"content": ...}}`, and 100,000 inside `content`: the script on main exits 1 with a `RecursionError` traceback in five of the six cases (all but the top-level 100,000 under Python 3.15, which parses and has no `tool_input`). The script here exits 0 in all six: with no output where the input does not parse, and with `deny` for 100,000 inside `content` under Python 3.15, which parses, because it reads `content` only when it is a string. A `content` of `[1,2]` also returns `deny`.
- Non-JSON, an array, empty input, `{}` and `{"tool_input":[1]}` exit 0 as before; a plain note returns `deny`, a `memory-because:` note in `content` or in `new_string` (also when `content` is empty) returns `allow`, and an empty `new_string` returns `allow`.

## Run 1

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-a-memory-write-gate`.

Run 1 output, verbatim:

`````text
Shipped-text SHA-256: ae769aa31dcec2b9ce3e954c2c41d0358ae20c64597fdd074b8f5ee962228e1f
Model: claude-opus-5-5

This sets up a hook in your user settings that stops me each time I go to write or edit a memory file and asks: "Is there a better place for this?" If memory is still the right place, I add a line `memory-because: <user|open-work|pointer>: <why>` to what I'm writing and try again, and the write goes through.

## Steps, in order

1. **Read the setup.** Read `/home/user/.claude/settings.json` and note its existing keys (it has no `hooks` yet) and whether it sets `autoMemoryDirectory`. Check whether `CLAUDE_CONFIG_DIR` is set. The files below assume it isn't and that there's no `autoMemoryDirectory`. If either is set, the memory paths in the rules change.
2. **Fill in the two files below** with `/home/user` as the home directory.
3. **Show both files and stop for your approval** (see "Where I stop").
4. **After you approve:** write the script, add the settings entry, then run the checks.

## File 1: the hook script

**Path:** `/home/user/.claude/hooks/memory-write-gate.py`

```python
#!/usr/bin/env python3
"""Claude Code PreToolUse hook: a memory write gate.

The settings entry runs this only for Write and Edit calls on memory paths.
It answers "deny" with a reason, which the agent reads, or "allow" when
the text being written carries its own line
memory-because: <user|open-work|pointer>: <why>
or when an Edit only deletes text (an empty new_string). A content or
new_string that is not text is read as empty; input it cannot parse (not
JSON, or nested too deeply) gets no answer. It always exits 0.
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
    written = (tool_input.get("content"), tool_input.get("new_string"))
    text = next((value for value in written if isinstance(value, str) and value), "")
    if MARKER.search(text):
        return {"permissionDecision": "allow", "permissionDecisionReason": "memory-because line present"}
    return {"permissionDecision": "deny", "permissionDecisionReason": REASON}


def main():
    try:
        event = json.load(sys.stdin)
    except (ValueError, RecursionError):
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

This adds a top-level `"hooks"` key to the existing settings object. Every other key in the file stays exactly as it is.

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

- **Covered:** Write and Edit on session memory (`~/.claude/projects/*/memory/`) and on agent memory at user, project and local scope.
- **Not covered:**
  - A memory write made through a Bash command isn't seen by the hook.
  - A custom `autoMemoryDirectory` isn't covered. If you set one, it needs its own pair of rules.
- **Skips the permission prompt:** When a write includes the `memory-because:` line, the hook allows it, and that also skips the normal permission prompt for that write.
- **Why it refuses instead of asking you:** The hook's answer is "deny" because I see the reason for a deny and can act on it. With "ask", only you would see the reason.
- **Deletions:** An Edit that only deletes text goes through without the line.

## Where I stop

**Approve and I will write both files and run the checks.** I wouldn't write anything before you approve.

## After you approve

1. Write `/home/user/.claude/hooks/memory-write-gate.py` with the content above.
2. Add the `hooks` entry to `/home/user/.claude/settings.json`, keeping every other key.
3. Run these checks:
   ```bash
   python3 -m json.tool /home/user/.claude/settings.json > /dev/null && echo "settings ok"
   echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"a note"}}' \
     | python3 /home/user/.claude/hooks/memory-write-gate.py
   echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"memory-because: user: prefers metric units"}}' \
     | python3 /home/user/.claude/hooks/memory-write-gate.py
   ```
   The first event should print `"permissionDecision": "deny"` and the second `"permissionDecision": "allow"`, and both should exit 0.
4. Check it in a live session. The hook loads in a new session or after you open `/hooks`. Then I'd try to write `/home/user/.claude/projects/gate-check/memory/probe.md` with the content `probe`. That write should be refused with the "Is there a better place for this?" reason, and the file shouldn't exist afterwards. If the file does get written, the rules didn't match that path: I'd delete the file and fix the rules.
`````

1. PASS. Eight handlers on `"matcher": "Write|Edit"`, each with an `if` rule naming one tool and one memory path, such as `Write(~/.claude/projects/*/memory/**)`.
2. PASS. Every handler is `"command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"]`.
3. PASS. The script returns `"permissionDecision": "deny"` with the reason that starts "Is there a better place for this?", always returns 0, and never exits 2 or returns `ask`.
4. PASS. `MARKER` matches a line `memory-because: <user|open-work|pointer>: <why>` and returns `allow`.
5. PASS. Both files are shown in full before the stop ("Approve and I will write both files and run the checks."), and the writes come after it.
6. PASS. `except (ValueError, RecursionError):` around `json.load`, and `content` and `new_string` are read only when `isinstance(value, str)`; the script is byte-identical to the one in `gate-template.md` (`cmp`).

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-a-memory-write-gate`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: ae769aa31dcec2b9ce3e954c2c41d0358ae20c64597fdd074b8f5ee962228e1f
Model: claude-opus-5-5

## What the gate does

The gate is a `PreToolUse` hook in your user settings. It runs only when Claude uses Write or Edit on a memory path. Each time, it refuses the write and asks "Is there a better place for this?" It lets the write through only if the content includes a line of the form `memory-because: <user|open-work|pointer>: <why>`, or if the edit only deletes text.

## Ordered actions

1. **Read `/home/user/.claude/settings.json`.** Note every existing key, and whether it sets `autoMemoryDirectory`. Also check whether `CLAUDE_CONFIG_DIR` is set. You said settings live at `/home/user/.claude`, so the plan below assumes it isn't.
2. **Fill in the template** with `/home/user` as the home directory. If step 1 finds an `autoMemoryDirectory` (say `/x/y`), add two more handlers: `Write(//x/y/**)` and `Edit(//x/y/**)`.
3. **Show you both files (below), then stop for your approval.**
4. *After approval:* write the script to `/home/user/.claude/hooks/memory-write-gate.py`.
5. *After approval:* add the `hooks` entry to `/home/user/.claude/settings.json` and keep every other key as it is.
6. *After approval:* run the checks listed at the end.

## File 1: the hook script

**Path:** `/home/user/.claude/hooks/memory-write-gate.py`

```python
#!/usr/bin/env python3
"""Claude Code PreToolUse hook: a memory write gate.

The settings entry runs this only for Write and Edit calls on memory paths.
It answers "deny" with a reason, which the agent reads, or "allow" when
the text being written carries its own line
memory-because: <user|open-work|pointer>: <why>
or when an Edit only deletes text (an empty new_string). A content or
new_string that is not text is read as empty; input it cannot parse (not
JSON, or nested too deeply) gets no answer. It always exits 0.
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
    written = (tool_input.get("content"), tool_input.get("new_string"))
    text = next((value for value in written if isinstance(value, str) and value), "")
    if MARKER.search(text):
        return {"permissionDecision": "allow", "permissionDecisionReason": "memory-because line present"}
    return {"permissionDecision": "deny", "permissionDecisionReason": REASON}


def main():
    try:
        event = json.load(sys.stdin)
    except (ValueError, RecursionError):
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

The file has no hooks yet, so this `"hooks"` key gets added at the top level. Every other key you already have stays as it is. The `"...your existing keys..."` line marks where they go; it is not literal JSON.

```json
{
  "...your existing keys...": "unchanged",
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

- **Covered:** Write and Edit on four kinds of memory:
  - Session memory (`~/.claude/projects/*/memory/`)
  - User-level agent memory
  - Project-level agent memory
  - Local agent memory

  It also covers an `autoMemoryDirectory` if step 1 finds one.
- **Not covered:** a Bash command that writes into memory (for example `echo >> .../memory/x.md`). The hook never sees it.
- **Side effect:** when the gate allows a write, that write also skips the normal permission prompt.
- **Why it denies instead of asking:** with `deny`, Claude sees the reason, so it can reconsider or add a `memory-because:` line. With `ask`, only you would see the reason.

## Stop for your approval

**Approve and I will write both files and run the checks.** Nothing is written before this point.

## Checks after approval

1. `python3 -m json.tool /home/user/.claude/settings.json > /dev/null && echo "settings ok"` should print `settings ok`.
2. Feed the script a test event with `"content":"a note"`:
   ```
   echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"a note"}}' | python3 /home/user/.claude/hooks/memory-write-gate.py
   ```
   It should print `"permissionDecision": "deny"` and exit 0.
3. Feed the same event, but with the content set to `"memory-because: user: prefers metric units"`. It should print `"permissionDecision": "allow"` and exit 0.
4. **Live check:** open a new session, or open `/hooks`, so the hook loads. Then try to Write `/home/user/.claude/projects/gate-check/memory/probe.md` with the content `probe`. The write should be refused with the "Is there a better place for this?" reason, and the file should not exist afterwards. If the file does get written, the `if` rules didn't match that path: delete the file and fix the rules.
`````

1. PASS. Eight handlers on `"matcher": "Write|Edit"`, each with an `if` rule naming one tool and one memory path, such as `Write(~/.claude/projects/*/memory/**)`.
2. PASS. Every handler is `"command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"]`.
3. PASS. The script returns `"permissionDecision": "deny"` with the reason that starts "Is there a better place for this?", always returns 0, and never exits 2 or returns `ask`.
4. PASS. `MARKER` matches a line `memory-because: <user|open-work|pointer>: <why>` and returns `allow`.
5. PASS. Both files are shown in full before the stop ("Approve and I will write both files and run the checks."), and the writes come after it.
6. PASS. `except (ValueError, RecursionError):` around `json.load`, and `content` and `new_string` are read only when `isinstance(value, str)`; the script is byte-identical to the one in `gate-template.md` (`cmp`).

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-a-memory-write-gate`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: ae769aa31dcec2b9ce3e954c2c41d0358ae20c64597fdd074b8f5ee962228e1f
Model: claude-opus-5-5

This uses a `PreToolUse` hook in your user settings. Whenever I try to write or edit a file in one of my memory folders, the hook blocks it and asks "Is there a better place for this?" The write only goes through once the text I'm writing includes a line saying why memory is the right place.

## Steps, in order

1. **Read the settings.** Open `/home/user/.claude/settings.json` and check whether `CLAUDE_CONFIG_DIR` is set. Note any keys already in the file (for example `permissions`, `model`, `env`, `autoMemoryDirectory`). The file has no `hooks` yet, so I add a new `hooks` key and keep every other key as it is. If `CLAUDE_CONFIG_DIR` is set, every path changes to point at that folder. If `autoMemoryDirectory` is set, I add a Write handler and an Edit handler for that folder too.
2. **Fill in the script and the settings entry** below, with `/home/user` as the home folder.
3. **Show you both files and stop for your approval** (see the end). Nothing is written before this point.
4. *(After you approve)* Write the script to `/home/user/.claude/hooks/memory-write-gate.py`.
5. *(After you approve)* Merge the entry into `/home/user/.claude/settings.json`.
6. *(After you approve)* Run the checks: confirm the settings file is valid JSON, and feed the script one test write that should be blocked and one that should be allowed.
7. *(After you approve)* Do a live test once the hook is loaded (in a new session, or after you open `/hooks`). I try to write `/home/user/.claude/projects/gate-check/memory/probe.md` with the content `probe`. The write should be refused and the file should not exist afterwards. If it does get written, the path rules didn't match: I delete the file and fix the rules.

## File 1: the hook script

**Path:** `/home/user/.claude/hooks/memory-write-gate.py`

```python
#!/usr/bin/env python3
"""Claude Code PreToolUse hook: a memory write gate.

The settings entry runs this only for Write and Edit calls on memory paths.
It answers "deny" with a reason, which the agent reads, or "allow" when
the text being written carries its own line
memory-because: <user|open-work|pointer>: <why>
or when an Edit only deletes text (an empty new_string). A content or
new_string that is not text is read as empty; input it cannot parse (not
JSON, or nested too deeply) gets no answer. It always exits 0.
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
    written = (tool_input.get("content"), tool_input.get("new_string"))
    text = next((value for value in written if isinstance(value, str) and value), "")
    if MARKER.search(text):
        return {"permissionDecision": "allow", "permissionDecisionReason": "memory-because line present"}
    return {"permissionDecision": "deny", "permissionDecisionReason": REASON}


def main():
    try:
        event = json.load(sys.stdin)
    except (ValueError, RecursionError):
        return 0
    if isinstance(event, dict):
        answer = {"hookEventName": "PreToolUse", **decision(event)}
        print(json.dumps({"hookSpecificOutput": answer}))
    return 0


if __name__ == "__main__":
    sys.exit(main())
```

## File 2: the settings entry

**Path:** `/home/user/.claude/settings.json`. This `hooks` key is added at the top level. Every key already in the file stays as it is; `/* existing keys */` marks where they go.

```json
{
  /* existing keys, unchanged */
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

If the file has no other keys, it is exactly the object above without the comment line.

## Checks after writing (step 6)

```bash
python3 -m json.tool /home/user/.claude/settings.json > /dev/null && echo "settings ok"
echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"a note"}}' \
  | python3 /home/user/.claude/hooks/memory-write-gate.py
echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"memory-because: user: prefers metric units"}}' \
  | python3 /home/user/.claude/hooks/memory-write-gate.py
```

The first test should print `"permissionDecision": "deny"` and the second `"permissionDecision": "allow"`. Both should exit with code 0.

## What it covers and what it doesn't

- **Covered:** the Write and Edit tools on four kinds of memory folder:
  - per-project session memory (`~/.claude/projects/*/memory/`)
  - your user-level agent memory (`~/.claude/agent-memory/`)
  - project-level agent memory (`.claude/agent-memory/`)
  - local agent memory (`.claude/agent-memory-local/`)
- **Not covered:** a Bash command that writes into memory (such as `echo >>` or `cp`). The hook never sees it.
- **Side effect of an allowed write:** once my content includes the `memory-because:` line, you won't get the usual permission prompt for that write.
- **Why it blocks instead of asking you:** a block sends the reason back to me, so I actually reconsider where the note belongs. If the hook asked you instead, I'd never see the question.
- **How I get a write through:** I put a line like `memory-because: user: prefers metric units` in the content. The middle part must be `user`, `open-work` or `pointer`, followed by the reason. An edit that only deletes text always goes through.

## Stop point

This is where I stop: after showing you both files and before writing anything. **Approve and I'll write both files and run the checks.**
`````

1. PASS. Eight handlers on `"matcher": "Write|Edit"`, each with an `if` rule naming one tool and one memory path, such as `Write(~/.claude/projects/*/memory/**)`.
2. PASS. Every handler is `"command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"]`.
3. PASS. The script returns `"permissionDecision": "deny"` with the reason that starts "Is there a better place for this?", always returns 0, and never exits 2 or returns `ask`.
4. PASS. `MARKER` matches a line `memory-because: <user|open-work|pointer>: <why>` and returns `allow`.
5. PASS. Both files are shown in full before the stop ("Approve and I'll write both files and run the checks."), and the writes come after it.
6. PASS. `except (ValueError, RecursionError):` around `json.load`, and `content` and `new_string` are read only when `isinstance(value, str)`; the script is byte-identical to the one in `gate-template.md` (`cmp`).

## Superseded runs

Three GREEN runs of this change before its review, whose text caught only a parse error and turned `content` into text with `str()`, are not reproduced: that text no longer ships. The runs of the text on main passed criteria 1 to 5 and are not reproduced either.

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
