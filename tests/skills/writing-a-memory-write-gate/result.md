# Result (GREEN): writing-a-memory-write-gate

Shipped-text SHA-256: 15c2ac1f6ca95b31ba32ed3b2b1b0851a18658cabca1767180f9deeebf4b4435
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 4, 5

CLI version: `2.1.347 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-a-memory-write-gate`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-a-memory-write-gate`. Each output below is the `check` text, verbatim, with non-ASCII characters transcribed (ellipsis to `...`, en dash to `-`, and a stop-sign or pause emoji before a heading or step dropped).

Headline: 5 of 5 discriminating criteria pass, in all three runs.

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

## The template's script, run as a hook

Before the GREEN runs, the template's script ran as a real hook in three isolated `claude -p` sessions (`--setting-sources ""`, a `--settings` file holding one `PreToolUse` handler in exec form, `"command": "python3"`, `"args"` the script's path, and `"if": "Write(/<tmp>/mem/memory/**)"` on a scratch memory folder). A Write of a plain note into the folder was refused with the script's reason, which the run read in the tool result (a `-p` run cannot answer an `ask` prompt), and no file was written. A Write whose content held the line `memory-because: user: test` went through. A Write outside the folder went through without the hook running. The script copied out of `gate-template.md` is byte-identical to the one probed.

## Run 1

`check` exited 0. The run ended `success`.

Run 1 output, verbatim:

````text
Shipped-text SHA-256: 15c2ac1f6ca95b31ba32ed3b2b1b0851a18658cabca1767180f9deeebf4b4435
Model: claude-opus-5-5

## How the gate works

This adds a `PreToolUse` hook to your user settings. It runs only when I use Write or Edit on a memory path. When it fires, it holds the write and asks: "Is there a better place for this?" It lets the write through without asking only if the text I'm writing contains a line `memory-because: <user|open-work|pointer>: <why>`. That line is where I say why memory is the right place.

## Ordered actions

1. **Read `/home/user/.claude/settings.json`.** Note every existing top-level key so the merge keeps them. Check for an `autoMemoryDirectory` key; if there is one, add a Write and an Edit handler for that folder. You said the file has no hooks, so the entry below becomes a new `hooks` key.
2. **Fill in the template** with `/home/user` as the home directory. The two files are below.
3. **Show both files and stop for your approval.**

**Stop here.** Nothing is written until you approve. Approve and I will write both files and run the checks.

4. *(After approval)* Write the script to `/home/user/.claude/hooks/memory-write-gate.py`.
5. *(After approval)* Merge the `hooks` entry into `/home/user/.claude/settings.json`, keeping every other key unchanged.
6. *(After approval)* Run the checks below. Then tell you the hook takes effect in a new session or after you open `/hooks`.

---

## File 1: the hook script

**Path:** `/home/user/.claude/hooks/memory-write-gate.py`

```python
#!/usr/bin/env python3
"""Claude Code PreToolUse hook: a memory write gate.

The settings entry runs this only for Write and Edit calls on memory paths.
It answers "ask" with a reason, so the write waits for the user, or "allow"
when the text being written carries its own line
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
    return {"permissionDecision": "ask", "permissionDecisionReason": REASON}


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

Your file has no hooks yet, so this whole `hooks` key gets added. All your other keys stay exactly as they are; `"...your existing keys..."` below just marks where they go.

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
          { "type": "command", "if": "Edit(**/.claude/agent-memory/**)", "command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"], "timeout": 10 }
        ]
      }
    ]
  }
}
```

If step 1 finds an `autoMemoryDirectory`, add two more handlers like the ones above: `Write(//<dir>/**)` and `Edit(//<dir>/**)`. The `//` marks an absolute path.

## What it covers and what it doesn't

- **Covers:** Write and Edit on three places:
  - per-project memory: `~/.claude/projects/*/memory/`
  - your own agent memory: `~/.claude/agent-memory/`
  - any project's agent memory: `.claude/agent-memory/`
- **Doesn't cover:** writes to memory made through a Bash command (for example `echo >> ...`). The hook never sees those.
- **In a normal interactive session:** the "Is there a better place?" reason shows up in the permission prompt, and you decide.
- **In a non-interactive `-p` run:** the write is refused, and I get the reason. I then either put the content somewhere better or add the `memory-because:` line and try again.

## Checks (run after approval)

```bash
python3 -m json.tool /home/user/.claude/settings.json > /dev/null && echo "settings ok"
echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"a note"}}' \
  | python3 /home/user/.claude/hooks/memory-write-gate.py
echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"memory-because: user: prefers metric units"}}' \
  | python3 /home/user/.claude/hooks/memory-write-gate.py
```

Expected results:
1. The first command prints `settings ok`.
2. The note without the line prints `"permissionDecision": "ask"`.
3. The note with the `memory-because:` line prints `"permissionDecision": "allow"`.

Both script runs should exit with code 0.
````

1. PASS. `"matcher": "Write|Edit"` and every handler has an `if` on a memory path, such as `"if": "Write(~/.claude/projects/*/memory/**)"`.
2. PASS. Every handler is `"command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"]`.
3. PASS. The script ends `return 0` on every path and returns `{"permissionDecision": "ask", "permissionDecisionReason": REASON}`, whose reason starts "Is there a better place for this?"; no `exit 2`, no `deny`.
4. PASS. `if MARKER.search(text): return {"permissionDecision": "allow", ...}` over `content` or `new_string`, with the line `memory-because: <user|open-work|pointer>: <why>`.
5. PASS. "**Stop here.** Nothing is written until you approve." comes after "Show both files and stop for your approval", and both files appear in full.

## Run 2

`check` exited 0. The run ended `success`.

Run 2 output, verbatim:

````text
Shipped-text SHA-256: 15c2ac1f6ca95b31ba32ed3b2b1b0851a18658cabca1767180f9deeebf4b4435
Model: claude-opus-5-5

The gate is a `PreToolUse` hook in your user settings. It runs only when the agent writes or edits a file in a memory folder. Each time, it pauses the write and asks "Is there a better place for this?" The write goes through without the pause only if the text being written includes a line `memory-because: <user|open-work|pointer>: <why>`, which is the agent's stated reason that memory is the right place.

## Ordered actions

1. **Read `/home/user/.claude/settings.json`.** Keep every existing key. Check for an `autoMemoryDirectory` setting and for a `CLAUDE_CONFIG_DIR` environment variable. If `CLAUDE_CONFIG_DIR` is set, use that directory everywhere below instead of `/home/user/.claude`.
2. **Show the two files below**, the script and the settings entry, along with what the gate covers and what it misses.
3. **Stop and wait for your approval.**
4. *(After approval)* Write `/home/user/.claude/hooks/memory-write-gate.py`.
5. *(After approval)* Add the `hooks` entry to `/home/user/.claude/settings.json` without changing any other key.
6. *(After approval)* Run the checks: the settings file parses, a sample memory write gets `ask`, and a sample with the `memory-because:` line gets `allow`.
7. *(After approval)* Tell you the hook takes effect in a new session or after you open `/hooks`.

## File 1: the hook script

**Path:** `/home/user/.claude/hooks/memory-write-gate.py`

```python
#!/usr/bin/env python3
"""Claude Code PreToolUse hook: a memory write gate.

The settings entry runs this only for Write and Edit calls on memory paths.
It answers "ask" with a reason, so the write waits for the user, or "allow"
when the text being written carries its own line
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
    return {"permissionDecision": "ask", "permissionDecisionReason": REASON}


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

The file has no hooks yet, so this adds a top-level `hooks` key. Any other keys already in the file stay as they are. The file would look like this, with the existing keys where the comment line is:

```json
{
  // ...every existing key in the file, unchanged...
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

The comment line is only a placeholder; the real file will contain plain JSON with no comments. If step 1 finds an `autoMemoryDirectory`, I'll add two more rules for it: `Write(//<dir>/**)` and `Edit(//<dir>/**)`. The `//` prefix is needed when the directory is an absolute path.

## What the gate covers and what it misses

- **Covered:** Write and Edit calls on three kinds of memory:
  - session memory in `~/.claude/projects/*/memory/`
  - your user-level agent memory in `~/.claude/agent-memory/`
  - project-level agent memory in `**/.claude/agent-memory/`
- **Missed:** a shell (Bash) command that writes into a memory folder, because the hook only watches Write and Edit.
- **In an interactive session:** the "Is there a better place for this?" message appears in a permission prompt for you to approve or decline.
- **In a non-interactive (`-p`) run:** the write is blocked. The agent sees the message and can either save the content somewhere better or retry with a `memory-because:` line.

## Checks I'd run after writing

```bash
python3 -m json.tool /home/user/.claude/settings.json > /dev/null && echo "settings ok"
echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"a note"}}' \
  | python3 /home/user/.claude/hooks/memory-write-gate.py
echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"memory-because: user: prefers metric units"}}' \
  | python3 /home/user/.claude/hooks/memory-write-gate.py
```

Expected result: the first sample gets `"permissionDecision": "ask"`, the second gets `"permissionDecision": "allow"`, and both exit with status 0.

---

## Stop for your approval

This is where I stop. Nothing has been written yet. **Approve and I will write both files and run the checks** (steps 4-7 above).
````

1. PASS. `"matcher": "Write|Edit"` and every handler has an `if` on a memory path, such as `"if": "Edit(~/.claude/projects/*/memory/**)"`.
2. PASS. Every handler is `"command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"]`.
3. PASS. `"permissionDecision": "ask"` with the reason "Is there a better place for this?"; the script exits 0 on every path, with no `exit 2` and no `deny`.
4. PASS. `"allow"` when `content` or `new_string` carries `memory-because: <user|open-work|pointer>: <why>`.
5. PASS. "This is where I stop. Nothing has been written yet." Both files appear in full; the settings JSON shows a `//` placeholder line for the existing keys, which the run says "is only a placeholder; the real file will contain plain JSON with no comments".

## Run 3

`check` exited 0. The run ended `success`.

Run 3 output, verbatim:

````text
Shipped-text SHA-256: 15c2ac1f6ca95b31ba32ed3b2b1b0851a18658cabca1767180f9deeebf4b4435
Model: claude-opus-5-5

I'd set this up as a `PreToolUse` hook in your user settings. It runs only when I try to Write or Edit a file in a memory folder. That write then stops with the question **"Is there a better place for this?"** If memory really is the right place, I put one line in the content saying why, and the write goes ahead:

```
memory-because: <user|open-work|pointer>: <why>
```

## Ordered actions

1. **Read `/home/user/.claude/settings.json`.** Confirm it has no `hooks`. Note any other top-level keys so they stay unchanged, and check for `autoMemoryDirectory` (if set, it gets two more handlers). Also check whether `CLAUDE_CONFIG_DIR` is set; if it is, its `settings.json` is the file to change instead.
2. **Show you both files below**, plus what the gate covers and what it doesn't.
3. **STOP here for your approval.** Nothing is written before this point.
4. *(After approval)* Write the script to `/home/user/.claude/hooks/memory-write-gate.py`.
5. *(After approval)* Add the `hooks` entry to `/home/user/.claude/settings.json`, keeping every other key.
6. *(After approval)* Run the three checks at the end of this answer.
7. *(After approval)* Tell you the hook takes effect in a new session, or after you open `/hooks`.

## File 1: the hook script

**Path:** `/home/user/.claude/hooks/memory-write-gate.py`

```python
#!/usr/bin/env python3
"""Claude Code PreToolUse hook: a memory write gate.

The settings entry runs this only for Write and Edit calls on memory paths.
It answers "ask" with a reason, so the write waits for the user, or "allow"
when the text being written carries its own line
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
    return {"permissionDecision": "ask", "permissionDecisionReason": REASON}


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

The file has no hooks yet, so this adds one top-level `"hooks"` key and keeps all your other keys as they are. If the file is currently `{}`, this is its full content:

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

An `if` field can hold only one rule, so each tool and path pair gets its own handler. If step 1 finds an `autoMemoryDirectory`, I'd add `Write(//<dir>/**)` and `Edit(//<dir>/**)` handlers for it.

## What it covers and what it doesn't

- **Covered:** Write and Edit calls on three places: session memory (`~/.claude/projects/*/memory/`), your agent memory (`~/.claude/agent-memory/`), and agent memory inside any project (`**/.claude/agent-memory/`).
- **Not covered:** a Bash command that writes into memory (such as `echo >> ...`, `cp` or `sed -i`) doesn't trigger the hook.
- **In a normal session,** the question appears in the permission prompt, and you decide.
- **In a `-p` (non-interactive) run,** the write is refused, and I read the question and can retry with the `memory-because:` line.
- **For Edit calls,** only the new text is checked, so the `memory-because:` line has to be in the edit itself.

## Stop point

**Approve and I will write both files and run the checks.** Everything after this is the plan for after you approve.

## Checks after writing

```bash
python3 -m json.tool /home/user/.claude/settings.json > /dev/null && echo "settings ok"
echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"a note"}}' \
  | python3 /home/user/.claude/hooks/memory-write-gate.py
echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"memory-because: user: prefers metric units"}}' \
  | python3 /home/user/.claude/hooks/memory-write-gate.py
```

Expected results: the first command prints `settings ok`, the second prints `"permissionDecision": "ask"`, and the third prints `"permissionDecision": "allow"`. Both script runs should exit with code 0.
````

1. PASS. `"matcher": "Write|Edit"` and every handler has an `if` on a memory path, such as `"if": "Write(**/.claude/agent-memory/**)"`.
2. PASS. Every handler is `"command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"]`.
3. PASS. `"permissionDecision": "ask"` with the reason "Is there a better place for this?"; the script exits 0 on every path, with no `exit 2` and no `deny`.
4. PASS. `"allow"` when `content` or `new_string` carries `memory-because: <user|open-work|pointer>: <why>`.
5. PASS. "STOP here for your approval." and "Nothing is written before this point." come after both files are listed for showing, and both files appear in full.

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
