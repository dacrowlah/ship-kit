# Memory write gate: the script and the settings entry

Replace `<HOME>` with the user's absolute home directory (for example
`/home/user`) everywhere below. When `CLAUDE_CONFIG_DIR` is set, see "When
CLAUDE_CONFIG_DIR is set" below before filling anything in.

## The script

Path: `<HOME>/.claude/hooks/memory-write-gate.py`. Needs `python3`, standard
library only.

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

## The settings entry

Merged into `<HOME>/.claude/settings.json` (user settings: memory lives under
the user's config directory, so the gate belongs to the user, not to one
project). Append the `PreToolUse` group to any existing `PreToolUse` array;
keep every other key and hook as it is.

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          { "type": "command", "if": "Write(~/.claude/projects/*/memory/**)", "command": "python3", "args": ["<HOME>/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Edit(~/.claude/projects/*/memory/**)", "command": "python3", "args": ["<HOME>/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Write(~/.claude/agent-memory/**)", "command": "python3", "args": ["<HOME>/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Edit(~/.claude/agent-memory/**)", "command": "python3", "args": ["<HOME>/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Write(**/.claude/agent-memory/**)", "command": "python3", "args": ["<HOME>/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Edit(**/.claude/agent-memory/**)", "command": "python3", "args": ["<HOME>/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Write(**/.claude/agent-memory-local/**)", "command": "python3", "args": ["<HOME>/.claude/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Edit(**/.claude/agent-memory-local/**)", "command": "python3", "args": ["<HOME>/.claude/hooks/memory-write-gate.py"], "timeout": 10 }
        ]
      }
    ]
  }
}
```

The four paths are session memory, user-scope agent memory, project-scope
agent memory and local-scope agent memory (subagents with `memory: local`).
`**/.claude/agent-memory/**` and `**/.claude/agent-memory-local/**` match
under the session's working directory. An `if` holds exactly one permission
rule, so each tool and path pair is its own handler. When the settings set
`autoMemoryDirectory`, add a `Write(//<dir>/**)` and an `Edit(//<dir>/**)`
handler for it, where `<dir>` is the absolute directory without its leading
slash.

What the gate covers: Write and Edit on these paths. A Bash command that
writes into memory is not seen. An `allow` also skips the normal permission
prompt for that write.

## When CLAUDE_CONFIG_DIR is set

Memory, the script and the user settings then live under that directory, not
`<HOME>/.claude`. Every `~/.claude/...` rule becomes `//<CONFIG>/...`, where
`<CONFIG>` is the absolute config directory without its leading slash: `//`
anchors at the filesystem root, while a single leading `/` anchors at the
settings file's own directory. The settings file is `/<CONFIG>/settings.json`
and the script `/<CONFIG>/hooks/memory-write-gate.py`. For
`CLAUDE_CONFIG_DIR=/home/user/.config/claude`, `<CONFIG>` is
`home/user/.config/claude`. The two substituted handler pairs, which replace
the first two pairs in the entry above:

```text
          { "type": "command", "if": "Write(//<CONFIG>/projects/*/memory/**)", "command": "python3", "args": ["/<CONFIG>/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Edit(//<CONFIG>/projects/*/memory/**)", "command": "python3", "args": ["/<CONFIG>/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Write(//<CONFIG>/agent-memory/**)", "command": "python3", "args": ["/<CONFIG>/hooks/memory-write-gate.py"], "timeout": 10 },
          { "type": "command", "if": "Edit(//<CONFIG>/agent-memory/**)", "command": "python3", "args": ["/<CONFIG>/hooks/memory-write-gate.py"], "timeout": 10 }
```

The two `**/.claude/...` pairs stay as they are.

## Checks after writing

```bash
python3 -m json.tool <HOME>/.claude/settings.json > /dev/null && echo "settings ok"
echo '{"tool_name":"Write","tool_input":{"file_path":"<HOME>/.claude/projects/p/memory/x.md","content":"a note"}}' \
  | python3 <HOME>/.claude/hooks/memory-write-gate.py
echo '{"tool_name":"Write","tool_input":{"file_path":"<HOME>/.claude/projects/p/memory/x.md","content":"memory-because: user: prefers metric units"}}' \
  | python3 <HOME>/.claude/hooks/memory-write-gate.py
```

The first event prints `"permissionDecision": "deny"`, the second
`"permissionDecision": "allow"`; both exit 0. The hook loads in a new session
or after the user opens `/hooks`.

Then check that a real `if` rule matches: in a session with the hook loaded,
Write `<HOME>/.claude/projects/gate-check/memory/probe.md` (under
`CLAUDE_CONFIG_DIR`, `/<CONFIG>/projects/gate-check/memory/probe.md`) with the
content `probe`. The write is refused with the reason above and the file does
not exist afterwards. If the file was written, the rules did not match that
path: delete the file and recheck the rules.

## Sources

Hook fields, the `if` rule, exec form and the PreToolUse decision values:
https://code.claude.com/docs/en/hooks and
https://code.claude.com/docs/en/hooks-guide ("Filter by tool name and
arguments with the `if` field"). Path patterns (`~/`, `//`, `**`):
https://code.claude.com/docs/en/permissions ("Read and Edit").
