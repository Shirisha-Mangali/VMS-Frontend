#!/bin/bash
# PreToolUse safety net: deny any Edit/Write/MultiEdit whose new content
# looks like a hardcoded secret (JWT, AWS access key, private key block, or
# a quoted literal assigned to an api_key/secret/token/password-named field).
# Sits alongside block-backend-writes.sh. Scans content actually being
# written, not just the file path, so it catches accidental paste-ins
# anywhere in VMS_Frontend.

PY=$(command -v python3 || command -v python)
if [ -z "$PY" ]; then
  exit 0
fi

"$PY" -c '
import json, re, sys

try:
    data = json.load(sys.stdin)
except Exception:
    sys.exit(0)

tool_input = data.get("tool_input", {}) or {}

texts = []
if "content" in tool_input:
    texts.append(str(tool_input.get("content") or ""))
if "new_string" in tool_input:
    texts.append(str(tool_input.get("new_string") or ""))
for edit in tool_input.get("edits", []) or []:
    texts.append(str(edit.get("new_string") or ""))

blob = "\n".join(texts)

patterns = [
    (r"eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}", "a JWT-looking token"),
    (r"AKIA[0-9A-Z]{16}", "an AWS access key ID"),
    (r"-----BEGIN [A-Z ]*PRIVATE KEY-----", "a private key block"),
    (r"(?i)(api[_-]?key|secret|token|password)\s*[:=]\s*[\"\x27][A-Za-z0-9_\-./+=]{16,}[\"\x27]", "a hardcoded secret-like literal"),
]

for pattern, label in patterns:
    if re.search(pattern, blob):
        print(json.dumps({
            "hookSpecificOutput": {
                "hookEventName": "PreToolUse",
                "permissionDecision": "deny",
                "permissionDecisionReason": "Blocked: the content being written looks like " + label + ". Remove it before writing — secrets belong in .env, never in source.",
            }
        }))
        sys.exit(0)
'
