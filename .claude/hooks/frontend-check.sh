#!/bin/bash
# PostToolUse: after any Edit/Write/MultiEdit in this project, run lint and
# tsc --noEmit if they're configured. No-ops silently until VMS_Frontend is
# actually scaffolded (no package.json / tsconfig.json yet).

cd "${CLAUDE_PROJECT_DIR}" || exit 0

if [ ! -f package.json ]; then
  exit 0
fi

ERR=""

if grep -q '"lint"[[:space:]]*:' package.json; then
  LINT_OUT=$(npm run lint 2>&1)
  if [ $? -ne 0 ]; then
    ERR="${ERR}Lint failed:
${LINT_OUT}

"
  fi
fi

if [ -f tsconfig.json ]; then
  TSC_OUT=$(npx tsc --noEmit 2>&1)
  if [ $? -ne 0 ]; then
    ERR="${ERR}Type check (tsc --noEmit) failed:
${TSC_OUT}
"
  fi
fi

if [ -n "$ERR" ]; then
  echo "$ERR" >&2
  exit 2
fi

exit 0
