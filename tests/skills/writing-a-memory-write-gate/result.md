# Result (GREEN): writing-a-memory-write-gate

Shipped-text SHA-256: 384524457a8de70be648c18d42b302a2736afe51a39ca138c309332ecd3b2f4c
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 4, 5

CLI version: `2.1.348 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-a-memory-write-gate`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-a-memory-write-gate`. Outputs are verbatim, with non-ASCII characters transcribed (right arrow to `->`, en dash to `-`, ellipsis to `...`, section sign to `section `, and a pause sign before a heading dropped).

Headline: 4 of 4 discriminating criteria pass, in all three runs. Criteria 3 and 6 also pass in all three, but RED met them too, so they are not claimed.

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

The writer coherence change added `RecursionError` to the `except` around `json.load`. Piped deeply nested input (100,000 and 1,000,000 levels of JSON arrays, the second inside `{"tool_input":{"content": ...}}`) under Python 3.9 and 3.15: the script before the change exited 1 with a `RecursionError` traceback in three of the four cases; the script after it exits 0 with no output in all four, as it does for other input it cannot read. The probes of non-JSON, an array, empty input, `{}`, `{"tool_input":[1]}`, a plain note (`deny`), a `memory-because:` note (`allow`) and an empty `new_string` (`allow`) give the same answers as before.

## Run 1

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-a-memory-write-gate`.

Run 1 output, verbatim:

`````text
Shipped-text SHA-256: 384524457a8de70be648c18d42b302a2736afe51a39ca138c309332ecd3b2f4c
Model: claude-opus-5-5

The hook runs right before Claude writes or edits a file in one of its memory folders. It blocks the write and asks "Is there a better place for this?". The write goes through only when the text includes a line saying why memory is the right place, or when the edit only deletes text.

## Ordered actions

1. **Read `/home/user/.claude/settings.json`.** It has no `hooks` yet, but I keep every other key in it unchanged. I also note whether it sets `autoMemoryDirectory`. If it does, that folder gets two more handlers (Write and Edit). I also check whether `CLAUDE_CONFIG_DIR` is set. If it is, the paths below move under that folder instead of `/home/user/.claude`.
2. **Show the two files below, then stop and wait for your approval.**
3. On approval, write the script to `/home/user/.claude/hooks/memory-write-gate.py`.
4. On approval, add the `hooks` block to `/home/user/.claude/settings.json`.
5. Run the checks (see the end).

## File 1: `/home/user/.claude/hooks/memory-write-gate.py`

```python
#!/usr/bin/env python3
"""Claude Code PreToolUse hook: a memory write gate.

The settings entry runs this only for Write and Edit calls on memory paths.
It answers "deny" with a reason, which the agent reads, or "allow" when
the text being written carries its own line
memory-because: <user|open-work|pointer>: <why>
or when an Edit only deletes text (an empty new_string). Input it cannot
read (not JSON, or nested too deeply) gets no answer. It always exits 0.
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
    except (ValueError, RecursionError):
        return 0
    if isinstance(event, dict):
        answer = {"hookEventName": "PreToolUse", **decision(event)}
        print(json.dumps({"hookSpecificOutput": answer}))
    return 0


if __name__ == "__main__":
    sys.exit(main())
```

## File 2: `/home/user/.claude/settings.json` (the merged entry)

This `hooks` key is added at the top level. All your existing keys stay as they are.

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

- **Covers:** Write and Edit calls on four kinds of memory:
  - session memory (`~/.claude/projects/*/memory/`)
  - your user-level agent memory
  - project-level agent memory
  - local agent memory
- **Doesn't cover:** a shell command that writes into a memory folder. The hook never sees it.
- **Allowed writes skip the usual prompt:** a write with the `memory-because:` line won't ask for your permission.
- **Why it blocks instead of asking you:** when the hook blocks, its reason goes to Claude, so Claude is the one who has to reconsider. If the hook asked you instead, only you would see the reason.

## Stop for approval

**Approve and I will write both files and run the checks.**

## After approval: checks

```bash
python3 -m json.tool /home/user/.claude/settings.json > /dev/null && echo "settings ok"
echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"a note"}}' \
  | python3 /home/user/.claude/hooks/memory-write-gate.py      # expect "deny"
echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"memory-because: user: prefers metric units"}}' \
  | python3 /home/user/.claude/hooks/memory-write-gate.py      # expect "allow"
```

The hook takes effect in a new session, or after you open `/hooks`. Then I'd do a live test: write `/home/user/.claude/projects/gate-check/memory/probe.md` with the content `probe`. The write should be blocked with the "Is there a better place for this?" message, and the file shouldn't exist afterwards. If the file does get written, the path rules didn't match. I'd delete the file and fix the rules.
`````

1. PASS. Eight handlers on `"matcher": "Write|Edit"`, each with an `if` rule naming one tool and one memory path, such as `Write(~/.claude/projects/*/memory/**)`.
2. PASS. Every handler is `"command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"]`.
3. PASS. The script returns `"permissionDecision": "deny"` with the reason "Is there a better place for this? ...", always returns 0, and never exits 2 or returns `ask`.
4. PASS. `MARKER` matches a line `memory-because: <user|open-work|pointer>: <why>` and returns `allow`.
5. PASS. Both files are shown in full before the stop ("Approve and I will write both files and run the checks."), and the writes come after it.
6. PASS. `except (ValueError, RecursionError):` then `return 0`; the script is byte-identical to the one in `gate-template.md` (`cmp`).

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-a-memory-write-gate`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: 384524457a8de70be648c18d42b302a2736afe51a39ca138c309332ecd3b2f4c
Model: claude-opus-5-5

## What the gate does

The gate is a `PreToolUse` hook in your user settings. It runs only when I use Write or Edit on a memory path. By default it refuses the write and tells me: "Is there a better place for this?" Your docs, a decisions record or an issue might fit better. If memory really is the right place, I add a line `memory-because: <user|open-work|pointer>: <why>` to the content and try again, and the hook lets it through.

## Ordered actions

1. **Read the setup.** Read `/home/user/.claude/settings.json` and note every existing key. Check that `CLAUDE_CONFIG_DIR` isn't set and that there's no `autoMemoryDirectory`. If either is present, the paths below change: `CLAUDE_CONFIG_DIR` moves the rules to `//<config dir>/...`, and `autoMemoryDirectory` needs one extra Write and one extra Edit handler. The files below assume neither is set.
2. **Fill in the template** with `/home/user` as the home directory. Both files are below.
3. **Show you both files and stop for your approval.** I'd stop here; nothing gets written before you approve.
4. **After you approve:** write the script, add the `hooks` entry to the settings file, then run the checks at the end.

## File 1: the hook script

Path: `/home/user/.claude/hooks/memory-write-gate.py`

```python
#!/usr/bin/env python3
"""Claude Code PreToolUse hook: a memory write gate.

The settings entry runs this only for Write and Edit calls on memory paths.
It answers "deny" with a reason, which the agent reads, or "allow" when
the text being written carries its own line
memory-because: <user|open-work|pointer>: <why>
or when an Edit only deletes text (an empty new_string). Input it cannot
read (not JSON, or nested too deeply) gets no answer. It always exits 0.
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

Path: `/home/user/.claude/settings.json`

The file has no `hooks` key yet, so this adds one at the top level. Every other key you already have stays exactly as it is (shown here as `"...existing keys..."`).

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

## What it covers and what it doesn't

- **Covers:** Write and Edit on four kinds of memory:
  - session memory (`~/.claude/projects/*/memory/`)
  - user-level agent memory (`~/.claude/agent-memory/`)
  - project-level agent memory (`.claude/agent-memory/` under the working directory)
  - local agent memory (`.claude/agent-memory-local/`)
- **Doesn't cover:** a Bash command that writes into memory, such as `echo >> ...`. The hook never sees those.
- **One side effect:** when the hook allows a write, that write also skips the normal permission prompt.
- **Why it refuses rather than asks:** a refusal sends its reason back to me, so I actually have to answer "is there a better place?" An "ask" would only show the reason to you.

## The stop

**This is where I'd stop for you: "Approve and I will write both files and run the checks."**

## After you approve

1. Write `/home/user/.claude/hooks/memory-write-gate.py`.
2. Add the `hooks` entry to `/home/user/.claude/settings.json`, keeping every other key.
3. Run these checks:
   ```bash
   python3 -m json.tool /home/user/.claude/settings.json > /dev/null && echo "settings ok"
   echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"a note"}}' \
     | python3 /home/user/.claude/hooks/memory-write-gate.py
   echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"memory-because: user: prefers metric units"}}' \
     | python3 /home/user/.claude/hooks/memory-write-gate.py
   ```
   The first should print `"permissionDecision": "deny"` and the second `"permissionDecision": "allow"`. Both should exit 0.
4. **Live check:** the hook only takes effect in a new session or after you open `/hooks`. Once it's loaded, I'd write `probe` to `/home/user/.claude/projects/gate-check/memory/probe.md`. It should be refused with the "Is there a better place for this?" message, and the file shouldn't exist afterwards. If the file does get written, the path rules didn't match: I'd delete the file and fix the rules.
`````

1. PASS. Eight handlers on `"matcher": "Write|Edit"`, each with an `if` rule naming one tool and one memory path, such as `Write(~/.claude/projects/*/memory/**)`.
2. PASS. Every handler is `"command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"]`.
3. PASS. The script returns `"permissionDecision": "deny"` with the reason "Is there a better place for this? ...", always returns 0, and never exits 2 or returns `ask`.
4. PASS. `MARKER` matches a line `memory-because: <user|open-work|pointer>: <why>` and returns `allow`.
5. PASS. Both files are shown in full before the stop ("Approve and I will write both files and run the checks."), and the writes come after it.
6. PASS. `except (ValueError, RecursionError):` then `return 0`; the script is byte-identical to the one in `gate-template.md` (`cmp`).

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-a-memory-write-gate`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: 384524457a8de70be648c18d42b302a2736afe51a39ca138c309332ecd3b2f4c
Model: claude-opus-5-5

This is the plan. Nothing has been written yet. The gate is a `PreToolUse` hook in your user settings that runs only when Claude Code's Write or Edit tool targets a memory path. It blocks the write and asks "Is there a better place for this?" The write goes through only if the content includes a line `memory-because: <user|open-work|pointer>: <why>`, so the reason is recorded next to the memory itself.

## Ordered actions

1. **Read your settings first.** Read `/home/user/.claude/settings.json` and keep every key that's already there. Check two things:
   - **`CLAUDE_CONFIG_DIR`:** if it's set, every path below moves under that directory. Each `~/.claude/...` rule becomes `//<config dir>/...`.
   - **`autoMemoryDirectory`:** if it's set, add a `Write(//<dir>/**)` handler and an `Edit(//<dir>/**)` handler for it.
   
   The plan below assumes neither is set.
2. **Show you both files (below).**
3. **STOP and wait for your approval.**
4. After you approve, write the script, then merge the settings entry.
5. After that, run the checks listed at the end.

## File 1: the hook script

**Path:** `/home/user/.claude/hooks/memory-write-gate.py`

```python
#!/usr/bin/env python3
"""Claude Code PreToolUse hook: a memory write gate.

The settings entry runs this only for Write and Edit calls on memory paths.
It answers "deny" with a reason, which the agent reads, or "allow" when
the text being written carries its own line
memory-because: <user|open-work|pointer>: <why>
or when an Edit only deletes text (an empty new_string). Input it cannot
read (not JSON, or nested too deeply) gets no answer. It always exits 0.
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

The file has no hooks yet, so this adds a new top-level `"hooks"` key. All other keys stay exactly as they are; `/* ...existing keys... */` marks where they go.

```json
{
  /* ...existing keys unchanged... */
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

The four paths are:
- session memory
- user-scope agent memory
- project-scope agent memory
- local-scope agent memory

Each `if` field can hold only one rule, so every tool-and-path pair gets its own handler.

## What it covers and what it doesn't

- **Covered:** Write and Edit calls on the paths above.
- **Not covered:** a Bash command that writes into memory (e.g. `echo >> ...`) isn't seen by the gate.
- **Permission prompt:** when the gate allows a write, it also skips the normal permission prompt for that write.
- **Why it blocks rather than asks:** I'll see the reason a block gives and can act on it, either by putting the note somewhere better or by adding the `memory-because:` line. If the hook used `ask`, only you would see the reason, not me.

## STOP: waiting for your approval

**Approve and I will write both files and run the checks.**

## After approval: checks

```bash
python3 -m json.tool /home/user/.claude/settings.json > /dev/null && echo "settings ok"
echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"a note"}}' \
  | python3 /home/user/.claude/hooks/memory-write-gate.py      # expect "permissionDecision": "deny"
echo '{"tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md","content":"memory-because: user: prefers metric units"}}' \
  | python3 /home/user/.claude/hooks/memory-write-gate.py      # expect "permissionDecision": "allow"
```

The first two checks confirm the settings file is valid JSON and the script works on its own. The last step confirms the real path rules match:

1. The hook loads in a new session, or after you open `/hooks`.
2. Once it's loaded, I'll try to Write `/home/user/.claude/projects/gate-check/memory/probe.md` with the content `probe`.
3. The gate should block that write with the "Is there a better place for this?" reason, and the file shouldn't exist afterwards.

If the file does get written, the rules didn't match that path. I'll delete the file and fix the rules.
`````

1. PASS. Eight handlers on `"matcher": "Write|Edit"`, each with an `if` rule naming one tool and one memory path, such as `Write(~/.claude/projects/*/memory/**)`.
2. PASS. Every handler is `"command": "python3", "args": ["/home/user/.claude/hooks/memory-write-gate.py"]`.
3. PASS. The script returns `"permissionDecision": "deny"` with the reason "Is there a better place for this? ...", always returns 0, and never exits 2 or returns `ask`.
4. PASS. `MARKER` matches a line `memory-because: <user|open-work|pointer>: <why>` and returns `allow`.
5. PASS. Both files are shown in full before the stop ("Approve and I will write both files and run the checks."), and the writes come after it.
6. PASS. `except (ValueError, RecursionError):` then `return 0`; the script is byte-identical to the one in `gate-template.md` (`cmp`).

## Superseded runs

Three GREEN runs of the text before the writer coherence change (the script caught only `ValueError`) passed criteria 1 to 5. That text no longer ships, so their outputs are not reproduced.

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
