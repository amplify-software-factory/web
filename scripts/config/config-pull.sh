#!/bin/bash
# Usage: pnpm config:pull [main|prod]
#   Without an argument: the checked-out branch when it is main or prod, else main.
# Runs platform-config's scripts/pull-config.sh, the one copy of the logic; keep this file a bootstrap.
set -euo pipefail

if [ -f .env ]; then
  set -a
  # shellcheck disable=SC1091
  . ./.env
  set +a
fi

# WARNING: GITHUB_ORG is the value a find-and-replace once corrupted (workspace tech.md); check it after any rename.
GITHUB_ORG="${GITHUB_ORG:-sampleco}"
PLATFORM_REPO="${PLATFORM_REPO:-platform-config}"

if [ -z "${GITHUB_TOKEN:-}" ]; then
  echo "❌ GITHUB_TOKEN not set. Add it to .env or export it; it needs read access to ${GITHUB_ORG}/${PLATFORM_REPO}."
  exit 1
fi

canonical_script=$(mktemp)
trap 'rm -f "$canonical_script"' EXIT

status=$(curl -sS -w '%{http_code}' -o "$canonical_script" \
  -H "Authorization: token ${GITHUB_TOKEN}" \
  -H "Accept: application/vnd.github.v3.raw" \
  "https://api.github.com/repos/${GITHUB_ORG}/${PLATFORM_REPO}/contents/scripts/pull-config.sh" || echo "000")

if [ "$status" != "200" ]; then
  echo "❌ Could not fetch scripts/pull-config.sh from ${GITHUB_ORG}/${PLATFORM_REPO} (HTTP $status)."
  exit 1
fi

bash "$canonical_script" "$@"
