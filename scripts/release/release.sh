#!/bin/bash
# Usage:
#   pnpm release                      merge main's head into prod and push both
#   pnpm release <commit>             merge that commit of main instead
#   pnpm release [commit] --message "Release the inbox paging"

set -euo pipefail

TARGET="main"
MESSAGE="Sync main → prod"
while [ $# -gt 0 ]; do
  case "$1" in
    --message) MESSAGE="$2"; shift 2 ;;
    -*) echo "❌ Unknown option: $1"; exit 1 ;;
    *) TARGET="$1"; shift ;;
  esac
done

# A release carries only committed work, never what happens to be in the tree.
if ! git diff --quiet || ! git diff --staged --quiet; then
  echo "❌ The working tree has uncommitted changes. Commit or stash them first; nothing was released."
  exit 1
fi

git checkout main
git pull --ff-only origin main

if ! git merge-base --is-ancestor "$TARGET" main; then
  echo "❌ $TARGET is not on main; only main's history is released."
  exit 1
fi

TARGET_SHA=$(git rev-parse --short "$TARGET")
echo "🚀 Release: merge $TARGET ($TARGET_SHA) into prod"
read -p "⚠️  This merges into prod and pushes it. Continue? (y/n) " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
  echo "❌ Aborted"
  exit 0
fi

git push origin main
git checkout prod
git pull --ff-only origin prod

if ! git merge "$TARGET_SHA" -m "Merge main@$TARGET_SHA → prod — $MESSAGE"; then
  git merge --abort
  git checkout main
  echo "❌ Merge conflict; nothing was pushed. Resolve by hand: git checkout prod && git merge $TARGET_SHA"
  exit 1
fi

git push origin prod
git checkout main
echo "✅ Released $TARGET_SHA. Watch the prod build in the Amplify Console."
