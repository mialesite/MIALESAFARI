#!/bin/bash
# Behavioural test of firestore.rules against the Firestore emulator.
#
#   bash scripts/security/run-rules-check.sh
#
# Runs with the emulator config directory as the working directory and copies
# the live rules file beside it first: firebase-tools joins a configured rules
# path against the config directory, so an absolute path is silently ignored,
# the emulator falls back to "allow everything", and every deny assertion then
# passes for the wrong reason. check.mjs carries a canary that aborts the run if
# a document the rules should deny comes back readable.
set -euo pipefail
cd "$(dirname "$0")/rules"

if [ ! -d node_modules ]; then
  echo "installing the emulator test dependency (one time)"
  npm install --no-audit --fund=false
fi

# mushazsafari-main/firestore.rules, seen from mushazsafari-main/scripts/security/rules
cp ../../../firestore.rules ./firestore.rules
npx --yes firebase-tools@13 emulators:exec --only firestore --project demo-miale-rules \
  "node check.mjs"
