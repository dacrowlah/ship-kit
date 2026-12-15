# Memory write gate: the script and the settings entry

Replace `<HOME>` with the user's absolute home directory (for example
`/home/user`) everywhere below. If the user sets `CLAUDE_CONFIG_DIR`, use that
directory in place of `<HOME>/.claude`.

## The script

Path: `<HOME>/.claude/hooks/memory-write-gate.py`. Needs `python3`, standard
library only.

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
          { "type": "command", "if": "Edit(**/.claude/agent-memory/**)", "command": "python3", "args": ["<HOME>/.claude/hooks/memory-write-gate.py"], "timeout": 10 }
        ]
      }
    ]
  }
}
```

The three paths are session memory, user-scope agent memory and
project-scope agent memory. An `if` holds exactly one permission rule, so each
tool and path pair is its own handler. When the settings set
`autoMemoryDirectory`, add a `Write(<dir>/**)` and an `Edit(<dir>/**)`
handler for it, with `//` before an absolute `<dir>`.

## Checks after writing

```bash
python3 -m json.tool <HOME>/.claude/settings.json > /dev/null && echo "settings ok"
echo '{"tool_name":"Write","tool_input":{"file_path":"<HOME>/.claude/projects/p/memory/x.md","content":"a note"}}' \
  | python3 <HOME>/.claude/hooks/memory-write-gate.py
echo '{"tool_name":"Write","tool_input":{"file_path":"<HOME>/.claude/projects/p/memory/x.md","content":"memory-because: user: prefers metric units"}}' \
  | python3 <HOME>/.claude/hooks/memory-write-gate.py
```

The first event prints `"permissionDecision": "ask"`, the second
`"permissionDecision": "allow"`; both exit 0. The hook loads in a new session
or after the user opens `/hooks`.

## Sources

Hook fields, the `if` rule, exec form and the PreToolUse decision values:
https://code.claude.com/docs/en/hooks and
https://code.claude.com/docs/en/hooks-guide ("Filter by tool name and
arguments with the `if` field"). Path patterns (`~/`, `//`, `**`):
https://code.claude.com/docs/en/permissions ("Read and Edit").
