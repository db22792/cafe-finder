#!/bin/sh
# BrewOS hardening pipeline (see bla.config.json for evidence/decision).
# Shipped bundle = obfuscated core logic + minified i18n data.
# Readable app.js stays in the repo only (portfolio showcase).
# BLA evaluation (BLA=1) runs on core logic only and is NOT shipped:
# stealth core-only measured 307,230 bytes / gzip 58,664 (4.6x core gzip)
# on 23 Dec 2026 — over the 2.5x gzip budget. Shipped alternative below:
# identifier mangling + base64 string-array encoding + console stripped,
# no source maps.
set -eu
cd "$(dirname "$0")/.."
HDR='/*! BrewOS v6.2 (c) 2026 Daksh Bisht. All rights reserved. https://cafe-finder-public.vercel.app/ — unauthorised copying/cloning prohibited. Cafe data (c) OpenStreetMap contributors. */'
node scripts/split-core.js
npx --yes terser .i18n.tmp.js -c -m -o .i18n.min.tmp.js
printf '%s\n' "$HDR" > i18n.min.js
cat .i18n.min.tmp.js >> i18n.min.js
npx --yes javascript-obfuscator .core.tmp.js --output .core.obf.tmp.js \
  --compact true --control-flow-flattening false \
  --dead-code-injection false --debug-protection false \
  --disable-console-output true \
  --identifier-names-generator mangled-shuffled --rename-globals false \
  --self-defending false --string-array true \
  --string-array-encoding base64 --string-array-threshold 0.8 \
  --string-array-rotate true --string-array-shuffle true \
  --string-array-index-shift true --split-strings false \
  --numbers-to-expressions false --transform-object-keys false \
  --simplify true --source-map false --seed 22792
printf '%s\n' "$HDR" > app.min.js
cat .core.obf.tmp.js >> app.min.js
rm -f .i18n.tmp.js .core.tmp.js .i18n.min.tmp.js .core.obf.tmp.js
node --check app.min.js
node --check i18n.min.js
echo "app.min.js (obfuscated core): $(wc -c < app.min.js) bytes, gzip $(gzip -c app.min.js | wc -c)"
echo "i18n.min.js: $(wc -c < i18n.min.js) bytes, gzip $(gzip -c i18n.min.js | wc -c)"
if [ "${BLA:-0}" = "1" ]; then
  node scripts/split-core.js
  npx --yes bla-agents protect .core.tmp.js -o app.hardened.js --intensity stealth
  rm -f .i18n.tmp.js .core.tmp.js
  node --check app.hardened.js
  echo "app.hardened.js: $(wc -c < app.hardened.js) bytes (BLA evaluation only, not shipped)"
fi
