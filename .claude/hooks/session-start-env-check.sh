#!/bin/bash
# SessionStart: warn if the local frontend env isn't configured, so a fresh
# session doesn't waste time debugging "why do all API calls fail" when it's
# just a missing .env.local.

cd "${CLAUDE_PROJECT_DIR}" || exit 0

if [ ! -f .env.local ]; then
  echo '{"systemMessage": "No .env.local found in VMS_Frontend — API calls will fail until VITE_API_BASE_URL is set (see .env.example)."}'
  exit 0
fi

if ! grep -q '^VITE_API_BASE_URL=' .env.local; then
  echo '{"systemMessage": "VMS_Frontend/.env.local exists but VITE_API_BASE_URL is not set — API calls will fail until it is."}'
fi

exit 0
