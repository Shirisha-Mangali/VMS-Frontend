#!/bin/bash
# PreToolUse safety net: deny any Edit/Write/MultiEdit targeting VMS-Backend/,
# as a second line of defense behind the settings.json deny rules (those are
# the primary defense; if this hook can't run for any reason, it no-ops and
# the settings.json rule still applies).

PY=$(command -v python3 || command -v python)
if [ -z "$PY" ]; then
  exit 0
fi

"$PY" -c '
import json, sys

try:
    data = json.load(sys.stdin)
except Exception:
    sys.exit(0)

file_path = data.get("tool_input", {}).get("file_path", "") or ""
normalized = file_path.replace("\\", "/")
backend = "D:/VMS/VMS-Backend"

if normalized == backend or normalized.startswith(backend + "/"):
    print(json.dumps({
        "hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": "deny",
            "permissionDecisionReason": "Blocked: " + file_path + " is inside VMS-Backend/, which is read-only for this project."
        }
    }))
'
