---
name: writing-a-memory-write-gate
description: Use when a user asks for a hook, check or gate that makes the agent stop before it writes to its own memory, asks to keep memory from becoming a dumping ground, or answers yes to setup's question about adding a memory write gate to their own setup.
---

# Writing a memory write gate

The gate is a Claude Code `PreToolUse` hook in the user's own settings. It
runs only on writes to memory paths, refuses the write with the question
"is there a better place for this?", and lets a write through when the
agent says in the content why memory is the right place. The user's setup
gets two files: a script and a settings entry, both in `gate-template.md`
beside this file.

## Recipe

1. **Read the setup.** Read the user settings file (`settings.json` under
   `<HOME>/.claude`, or under `CLAUDE_CONFIG_DIR` when set). Note existing
   `hooks` and any `autoMemoryDirectory`.
2. **Fill the template.** Copy the script and the settings entry from
   `gate-template.md`, with `<HOME>` replaced by the user's absolute home
   directory. Keep its shape:
   - `"matcher": "Write|Edit"`, and every handler carries an `if` rule
     naming one tool and one memory path, such as
     `Write(~/.claude/projects/*/memory/**)`; an `if` holds one rule, so
     each tool and path pair is its own handler. The paths are session
     memory, user, project and local agent memory. Add a pair for an
     `autoMemoryDirectory`.
   - Under `CLAUDE_CONFIG_DIR`, every `~/.claude/...` rule becomes
     `//<config dir>/...` (a single leading `/` anchors at the settings
     file), as the template shows.
   - Exec form: `"command": "python3"` and `"args"` holding the script's
     absolute path.
   - The script always exits 0 and prints `hookSpecificOutput` with
     `"permissionDecision": "deny"` and the reason that starts "Is there a
     better place for this?", or `"allow"` when the written `content` or
     `new_string` carries its own line
     `memory-because: <user|open-work|pointer>: <why>`, or when an Edit
     only deletes (an empty `new_string`).
3. **Show both files, then stop.** Output the script's path and full text,
   and the settings file's path with the full entry merged into the existing
   `hooks` (every other key kept). Name what the gate covers and what it does
   not: Write and Edit on the listed paths; a Bash command that writes into
   memory is not seen; an `allow` also skips the normal permission prompt
   for that write. The decision is `deny` because its reason reaches the
   agent; an `ask` reason reaches only the user. Then stop for the user's
   approval, with the write steps after the stop.
4. **On approval, write and check.** Write the script, merge the entry,
   then run the checks in `gate-template.md`, including its live check of
   a real `if` match once the hook loads (a new session, or after the user
   opens `/hooks`).

## Output shape

1. What the gate does, in two sentences.
2. The script: path, then full text.
3. The settings entry: path, then the full merged JSON.
4. Coverage and limits, as in step 3.
5. The stop: "Approve and I will write both files and run the checks."
