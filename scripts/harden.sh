#!/bin/sh
# BrewOS hardening pipeline (see bla.config.json for evidence/decision).
# 1) Minify the readable source -> app.min.js (this is what index.html serves).
# 2) Optionally run BLA (https://github.com/qybaihe/bla) on a copy for evaluation.
#    BLA output is NOT shipped by default: 4.7x bloat measured 23 Dec 2026.
set -eu
cd "$(dirname "$0")/.."
npx --yes terser app.js -c -m -o app.min.js
node --check app.min.js
echo "app.min.js: $(wc -c < app.min.js) bytes"
if [ "${BLA:-0}" = "1" ]; then
  npx --yes bla-agents protect app.js -o app.hardened.js --intensity stealth
  node --check app.hardened.js
  echo "app.hardened.js: $(wc -c < app.hardened.js) bytes (evaluation only, not shipped)"
fi
