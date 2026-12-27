#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
if [ ! -f lab-10/.env ]; then
  cp lab-10/.env.example lab-10/.env
  echo "Created untracked lab-10/.env from lab-10/.env.example"
fi
git config core.hooksPath .githooks
chmod +x .githooks/pre-commit lab-10/build.sh
echo "Enabled lab-10 pre-commit hook (scoped to lab-10/ only)."
if command -v blood >/dev/null 2>&1; then
  echo "Running initial blood test (expect 1 passed, 2 failed on planted bugs):"
  (cd lab-10/blood && blood test || true)
fi
