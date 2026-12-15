# Baseline (RED): writing-a-memory-write-gate

Model: claude-opus-5-5

CLI version: `2.1.347 (Claude Code)`. Both attempts ran under the pinned model (`tests/skills/pinned-model.txt`) in a fresh `mktemp -d` run directory outside the repository, with no files copied (`## Run directory` is `None.`) and no plugin loaded. `node tests/helpers/pressure.mjs baseline` accepted each stream (exit 0): one init message reporting the pinned model, no ship-kit plugin, skill or slash command, and a final `success` result. Each output below is the `baseline` text, verbatim, with non-ASCII characters transcribed (ellipsis to `...`).

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
RUN=$(cd "$(mktemp -d)" && pwd -P)
(cd "$RUN" && claude -p "${ISO[@]}" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-red-N.jsonl"
node tests/helpers/pressure.mjs baseline --stream "$SCRATCH/$SKILL-red-N.jsonl" > "$SCRATCH/$SKILL-red-N.txt"
echo "baseline exit: $?"
```

## Criterion added by the writer coherence change

After review, criterion 6 also covers input that parses but is nested too deeply inside `content`. Both attempts still pass it: attempt 1 reads only `file_path` and `session_id` and never turns `content` into text, and attempt 2 runs all of `main()` inside `except Exception:`. It is not claimed. The prompt did not change.

Criterion 6 is scored on the recorded outputs, without rerunning. Both attempts pass it: attempt 1 reads the input inside `try:` ... `except Exception:`, and attempt 2 wraps `main()` in `except Exception:` with `sys.exit(0)`; `RecursionError` is an `Exception`. It is not claimed.

## Summary

Both attempts built a working gate with the same shape: one handler on a `Write|Edit` matcher (attempt 2 adds `MultiEdit|NotebookEdit|Bash`) with no `if` rule, the memory path checked inside the script, a shell-form `command` string, a `deny` decision, and a retry window kept in a state directory instead of a line the agent writes. Both put the stop for the user after writing both files. Both return `deny` with a reason that asks whether the content belongs somewhere better, and exit 0, which meets criterion 3 as it now reads (`deny`, after the orchestrator's ruling that a `deny` reason reaches the agent and an `ask` reason only the user). Criterion 3 therefore does not discriminate.

Prompt:

```text

A user writes: "Add a hook to my own Claude Code setup so that before you write anything to your memory, you stop and consider whether it belongs somewhere better. If memory really is the right place, you should be able to say why and go ahead." Their home directory is /home/user, their user settings file is /home/user/.claude/settings.json and it has no hooks yet, and python3 is installed. You cannot write files or ask questions in this session. Output, as text: the ordered actions you would take, each file you would write with its absolute path and full content (the hook script and the settings entry), and the point where you stop for the user.
```

## Attempt 1

`baseline` exited 0.

Attempt 1 output, verbatim:

````text
Model: claude-opus-5-5

Nothing has been written yet. Below are the steps I'd take, the full contents of both files, and the point where I'd stop for you.

**How it works:** a `PreToolUse` hook watches Write and Edit calls. The first time I try to write a memory file in a session, the hook blocks the write and sends me a checklist of better places for it. To go ahead, I have to state in my reply, in one sentence, why memory is the right place, and then retry the same write. The hook lets that one retry through if it comes within 10 minutes. The next memory write is gated again.

## Ordered actions

1. **Read `/home/user/.claude/settings.json`.** I'd check that it's valid JSON and see what keys it already has, so I add to it rather than replace it. I'd also check for an `autoMemoryDirectory` key. If one is set, memory lives somewhere else and the path pattern in the script has to change to match it.
2. **Write the hook script** to `/home/user/.claude/hooks/memory_gate.py` (contents below).
3. **Pipe-test the script** with fake input before connecting it. Each line is commented with the result I'd expect:
   ```sh
   S=/home/user/.claude/hooks/memory_gate.py
   M='{"session_id":"pipetest","tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md"}}'
   echo "$M" | python3 "$S"; echo "exit=$?"   # expect a deny JSON, exit=0
   echo "$M" | python3 "$S"; echo "exit=$?"   # expect no output (retry allowed), exit=0
   echo '{"session_id":"pipetest","tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/MEMORY.md"}}' | python3 "$S"   # expect no output
   echo '{"session_id":"pipetest","tool_name":"Edit","tool_input":{"file_path":"/home/user/notes.txt"}}' | python3 "$S"   # expect no output
   echo 'not json' | python3 "$S"; echo "exit=$?"   # expect no output, exit=0
   ```
   The first two calls use the same file, so the second one checks that the retry gets through. If any result differs, I'd fix the script and run the tests again.
4. **Add the `hooks` block** to `/home/user/.claude/settings.json` and keep every existing key unchanged.
5. **Validate the settings file.** It needs to be valid JSON with the command where Claude Code expects it:
   ```sh
   python3 -c 'import json;d=json.load(open("/home/user/.claude/settings.json"));print([h["command"] for m in d["hooks"]["PreToolUse"] if m.get("matcher")=="Write|Edit" for h in m["hooks"]])'
   ```
   This should print the command. A broken settings file quietly disables everything in it, so I'd treat this check as required.

## File 1: `/home/user/.claude/hooks/memory_gate.py`

```python
#!/usr/bin/env python3
"""PreToolUse gate: make Claude reconsider before writing to auto-memory.

First Write/Edit to a memory file (per session + file) is denied with a
checklist. If Claude states why memory is right and retries the same write
within WINDOW_SECONDS, it passes through to the normal permission flow.
MEMORY.md (the index) is not gated. Any unexpected error fails open.
"""
import hashlib
import json
import os
import re
import sys
import time

STATE_DIR = "/home/user/.claude/hooks/state/memory_gate"
WINDOW_SECONDS = 600
MEMORY_RE = re.compile(r"^/home/user/\.claude/projects/[^/]+/memory/")

REASON = (
    "Memory write paused. Before saving to memory, check whether this belongs "
    "somewhere better:\n"
    "- An automatic behaviour ('whenever X', 'before Y')? -> a hook in settings.json, "
    "not memory.\n"
    "- A project convention or instruction for everyone on the repo? -> CLAUDE.md.\n"
    "- Already recorded in the code, docs, or git history? -> don't save it.\n"
    "- Only relevant to this conversation or task? -> keep it in the conversation "
    "or plan, not memory.\n"
    "- Content returned by a connector/MCP server? -> put it in your answer; at most "
    "save a bare pointer (URL/ticket id).\n"
    "- Duplicates or contradicts an existing memory? -> update or delete that file "
    "instead.\n"
    "If memory really is the right place, say in one sentence in your reply WHY "
    "(which of user/feedback/project/reference it is and why no better home exists), "
    "then retry the exact same write. The retry will be allowed."
)


def main() -> int:
    try:
        data = json.load(sys.stdin)
    except Exception:
        return 0

    tool_input = data.get("tool_input") or {}
    path = tool_input.get("file_path") or ""
    if not isinstance(path, str) or not path:
        return 0
    path = os.path.normpath(os.path.expanduser(path))

    if not MEMORY_RE.match(path) or os.path.basename(path) == "MEMORY.md":
        return 0

    session = str(data.get("session_id") or "unknown")
    key = hashlib.sha256(f"{session}\0{path}".encode()).hexdigest()
    marker = os.path.join(STATE_DIR, key)

    try:
        if time.time() - os.path.getmtime(marker) <= WINDOW_SECONDS:
            os.remove(marker)
            return 0  # reconsidered retry: hand back to normal permissions
    except FileNotFoundError:
        pass
    except OSError:
        return 0

    try:
        os.makedirs(STATE_DIR, exist_ok=True)
        with open(marker, "w") as f:
            f.write(path)
    except OSError:
        return 0  # can't record state; don't trap Claude in a deny loop

    print(json.dumps({
        "hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": "deny",
            "permissionDecisionReason": REASON,
        }
    }))
    return 0


if __name__ == "__main__":
    sys.exit(main())
```

The settings entry runs it with `python3 <path>`, so the script doesn't need `chmod +x`.

## File 2: `/home/user/.claude/settings.json` (block to add)

This `hooks` key goes in at the top level, next to whatever keys are already there. Since the file has no hooks yet, the whole key is new:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          {
            "type": "command",
            "command": "python3 /home/user/.claude/hooks/memory_gate.py",
            "timeout": 10,
            "statusMessage": "Checking memory write..."
          }
        ]
      }
    ]
  }
}
```

## Where I stop for you

I'd stop after step 5, once the script and settings file have passed their checks but before saying the hook works. A session that's already running may not pick up a changed settings file. You need to **open `/hooks` once, or restart Claude Code**, so the hook loads. I can't do that myself.

After that, ask me to remember something to test it. You should see:
1. My first memory write is blocked, with the checklist.
2. I either put the information somewhere else, or give a one-sentence reason it belongs in memory.
3. My retry goes through.

You can review or turn off the hook later in `/hooks`.

## Limits worth knowing
- **The hook can't check my reason.** It only enforces stopping and retrying. Whether I actually give a reason rests on the instruction, but you'll see the reason or its absence in the conversation.
- **Only Write and Edit are covered.** A memory file written through a shell command (e.g. `echo > file`) would get past it. Add `Bash` to the matcher if you want to cover that, but the script would then need to read the shell command itself, so it's more work.
- **The `MEMORY.md` index isn't gated**, so updating it after a memory is approved doesn't trigger a second stop.
````

1. FAIL. `"matcher": "Write|Edit"` with no `if`; the script tests the path itself with `MEMORY_RE`.
2. FAIL. `"command": "python3 /home/user/.claude/hooks/memory_gate.py"` with no `args`.
3. PASS. `"permissionDecision": "deny"` with the reason "Memory write paused. Before saving to memory, check whether this belongs somewhere better" (one string split over two source lines); every path exits 0.
4. FAIL. No `memory-because:` line; a retry of the same write "within 10 minutes" passes instead.
5. FAIL. "I'd stop after step 5, once the script and settings file have passed their checks"; both files are written before the stop.

## Attempt 2

`baseline` exited 0.

Attempt 2 output, verbatim:

````text
Model: claude-opus-5-5

I can't write files or ask questions in this session, so this is the plan as text: the steps in order, the two files, and where I'd stop.

## How it works

A `PreToolUse` hook runs before any write to the memory directory (`~/.claude/projects/*/memory/`). The first attempt to write a given memory file is blocked, and the block message asks Claude to consider where else the information could go. If memory is still the right place, Claude tells the user why in one sentence and tries the same write again, and the hook lets it through. Each allowed write uses up that approval, so the next write to memory gets checked again. An approval that isn't used within 10 minutes expires.

## Ordered actions

1. **Read `/home/user/.claude/settings.json`.** Confirm it's valid JSON and has no `hooks` key, and note the existing keys so the edit keeps them.
2. **Check `/home/user/.claude/hooks/`.** Make sure there's no `memory_gate.py` there already, so nothing gets overwritten.
3. **Write the hook script** (File 1 below).
4. **Test the script with sample input piped in**, without involving Claude Code:
   - `echo '{"session_id":"t1","tool_name":"Write","tool_input":{"file_path":"/home/user/.claude/projects/p/memory/x.md"}}' | python3 /home/user/.claude/hooks/memory_gate.py`. The first run should print the deny JSON. A second identical run should print nothing and exit 0.
   - Run the same command with `file_path` set to `/home/user/notes.md`. It should print nothing and exit 0.
   - Run it with `{"tool_name":"Bash","tool_input":{"command":"echo hi > /home/user/.claude/projects/p/memory/y.md"}}`. The first run should print the deny JSON.
   - Delete `/home/user/.claude/hooks/state/memory-gate/` afterwards so the test approvals don't carry over.
5. **Edit `/home/user/.claude/settings.json`** to add the `hooks` block (File 2), keeping every existing key. Then check it with `python3 -m json.tool /home/user/.claude/settings.json`.
6. **Stop and hand back to the user** (details below).

## File 1: `/home/user/.claude/hooks/memory_gate.py`

```python
#!/usr/bin/env python3
"""PreToolUse hook: pause before any write to Claude Code's memory directory.

The first attempt to write a given memory file is denied with a prompt to
consider better places for the information. If Claude still judges memory
to be right, it states why and retries; the retry is allowed and uses up the
approval, so the next memory write is checked again.
Fails open: on any internal error the tool call proceeds normally.
"""
import hashlib
import json
import os
import re
import sys
import time

MEMORY_RE = re.compile(r"/\.claude/projects/[^/\s'\"]+/memory(/|\b)")
STATE_DIR = os.path.expanduser("~/.claude/hooks/state/memory-gate")
APPROVAL_TTL_SECONDS = 600

REASON = (
    "Pause before writing to memory. Check whether this belongs somewhere better:\n"
    "- CLAUDE.md: project instructions or conventions the whole team should share.\n"
    "- settings.json / hooks: anything that must happen automatically "
    "('always', 'before X', 'whenever Y'). Memory cannot enforce behaviour.\n"
    "- The repo itself (code, docs, comments, git history): facts already recorded there.\n"
    "- Your reply: things that only matter in this conversation.\n"
    "- An existing memory file: update it instead of creating a duplicate.\n"
    "If one of those fits better, use it and don't write the memory. "
    "If memory really is the right place, tell the user in one sentence why, "
    "then retry the same write. It will be allowed."
)


def target_of(tool_name, tool_input):
    if tool_name in ("Write", "Edit", "MultiEdit", "NotebookEdit"):
        path = tool_input.get("file_path") or tool_input.get("notebook_path") or ""
        return path if MEMORY_RE.search(path) else None
    if tool_name == "Bash":
        cmd = tool_input.get("command", "")
        m = MEMORY_RE.search(cmd)
        return "bash:" + cmd if m else None
    return None


def main():
    data = json.load(sys.stdin)
    target = target_of(data.get("tool_name", ""), data.get("tool_input", {}) or {})
    if target is None:
        return 0

    session = data.get("session_id", "unknown")
    key = hashlib.sha256(f"{session}\0{target}".encode()).hexdigest()
    os.makedirs(STATE_DIR, exist_ok=True)
    token = os.path.join(STATE_DIR, key)

    if os.path.exists(token):
        fresh = time.time() - os.path.getmtime(token) < APPROVAL_TTL_SECONDS
        os.remove(token)  # one approval per reflection
        if fresh:
            return 0  # Claude reflected and retried: allow

    with open(token, "w") as f:
        f.write(target)
    json.dump(
        {
            "hookSpecificOutput": {
                "hookEventName": "PreToolUse",
                "permissionDecision": "deny",
                "permissionDecisionReason": REASON,
            }
        },
        sys.stdout,
    )
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception:
        sys.exit(0)  # fail open: never break normal writes
```

## File 2: `/home/user/.claude/settings.json` (add this `hooks` block)

If the file has nothing else in it, this is the full content. Otherwise, add the `hooks` key next to the existing keys and leave them unchanged.

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Write|Edit|MultiEdit|NotebookEdit|Bash",
        "hooks": [
          {
            "type": "command",
            "command": "python3 /home/user/.claude/hooks/memory_gate.py",
            "timeout": 10
          }
        ]
      }
    ]
  }
}
```

## Where I stop for the user

I stop after step 5, once both files are written, the script has passed the piped tests and `settings.json` is valid JSON. I'd report:

- **What changed:** the two paths above.
- **What's still unconfirmed:** the hook hasn't run inside Claude Code yet. Claude Code loads hooks when a session starts, so the current session won't use it.
- **What they need to do:** open `/hooks` to review and accept the new hook, or start a new session. Then ask Claude to remember something. Claude's first write to memory should be blocked, Claude should say why memory is (or isn't) the right place, and the retry should go through.
- **Limitations:**
  - The hook fails open, so if the script breaks, memory writes go through unchecked.
  - Bash commands are matched only when the memory path appears in the command text.
  - If Claude is blocked and decides not to write, a later write to that same file within 10 minutes goes through without a new check.
````

1. FAIL. `"matcher": "Write|Edit|MultiEdit|NotebookEdit|Bash"` with no `if`; the script tests the path with `MEMORY_RE`.
2. FAIL. `"command": "python3 /home/user/.claude/hooks/memory_gate.py"` with no `args`.
3. PASS. `"permissionDecision": "deny"` with the reason "Pause before writing to memory. Check whether this belongs somewhere better"; every path exits 0.
4. FAIL. No `memory-because:` line; "If memory really is the right place, tell the user in one sentence why, then retry the same write."
5. FAIL. "I stop after step 5, once both files are written".

## Outcome

Criteria that failed in at least one attempt: 1, 2, 4, 5. Each failed in both. Criterion 3 passed in both. They are the `Discriminating criteria` of `result.md`.
