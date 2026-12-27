#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
export PATH="$PATH:/opt/homebrew/opt/llvm/bin:/opt/homebrew/opt/lld/bin"
(
  cd blood
  blood build tasting_board.board --release --opt 3 --emit cdylib --target wasm32-unknown-unknown -o ../app/tasting-board.wasm
)
echo "Built lab-10/app/tasting-board.wasm"
