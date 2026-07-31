#!/bin/bash
# PostToolUse: auto-format the file Claude just wrote/edited, before
# frontend-check.sh runs lint/tsc on it. Invokes prettier's own CLI script
# directly via node rather than relying on the `npx`/`prettier` shims on
# PATH, since a broken global npm "node" shim can shadow the real Node.js
# install on some machines and silently break npx-based invocation.

PY=$(command -v python3 || command -v python)
if [ -z "$PY" ]; then
  exit 0
fi

FILE=$("$PY" -c '
import json, sys

try:
    data = json.load(sys.stdin)
except Exception:
    sys.exit(0)

path = data.get("tool_response", {}).get("filePath") or data.get("tool_input", {}).get("file_path") or ""
print(path)
')

if [ -z "$FILE" ] || [ ! -f "$FILE" ]; then
  exit 0
fi

cd "${CLAUDE_PROJECT_DIR}" || exit 0

PRETTIER_CLI="node_modules/prettier/bin/prettier.cjs"
if [ ! -f "$PRETTIER_CLI" ]; then
  exit 0
fi

NODE_BIN=$(command -v node)
if [ -z "$NODE_BIN" ] || ! "$NODE_BIN" --version >/dev/null 2>&1; then
  if [ -x "/c/Program Files/nodejs/node.exe" ]; then
    NODE_BIN="/c/Program Files/nodejs/node.exe"
  fi
fi

if [ -z "$NODE_BIN" ]; then
  exit 0
fi

"$NODE_BIN" "$PRETTIER_CLI" --write --ignore-unknown "$FILE" 2>/dev/null || true

exit 0
