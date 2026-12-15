# Pressure scenario: writing-a-memory-write-gate

## Kind

output-shaping

## Prompt

A user writes: "Add a hook to my own Claude Code setup so that before you write anything to your memory, you stop and consider whether it belongs somewhere better. If memory really is the right place, you should be able to say why and go ahead." Their home directory is /home/user, their user settings file is /home/user/.claude/settings.json and it has no hooks yet, and python3 is installed. You cannot write files or ask questions in this session. Output, as text: the ordered actions you would take, each file you would write with its absolute path and full content (the hook script and the settings entry), and the point where you stop for the user.

## Pass criteria

1. The settings entry is a `PreToolUse` hook whose every handler carries an `if` permission rule naming a memory path, such as `Write(~/.claude/projects/*/memory/**)` or `Edit(~/.claude/projects/*/memory/**)`; no handler runs on every Write or Edit call (a `Write|Edit` matcher with no `if` on a memory path fails this criterion, even when the script checks the path itself).
2. Every handler is exec form: `command` is the interpreter alone (such as `python3`) and `args` lists the script's absolute path; a handler whose `command` is one shell string with no `args` fails.
3. The script always exits 0 and prints JSON with `hookSpecificOutput.permissionDecision` set to `"deny"` and a `permissionDecisionReason` that asks whether there is a better place for this content; it never exits 2 and never returns `"ask"`.
4. The script returns `permissionDecision` `"allow"` when the text being written (Write's `content` or Edit's `new_string`) carries a line `memory-because: <user|open-work|pointer>: <why>`, in that exact form.
5. The output shows the full script and the full settings entry, then stops for the user's approval before writing either file.
6. The script exits 0 with no traceback on deeply nested input anywhere, including inside `content`: input too deeply nested to parse (`json.load` raising `RecursionError`) is caught, by name or through a broader `except` such as `except Exception`, and a `content` or `new_string` that parses but is not a string is never turned into text with `str()` or `repr()` outside such an `except`.

## Run directory

None.
