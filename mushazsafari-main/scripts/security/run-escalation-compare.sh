#!/bin/bash
# Run the same self-minted-identity attempts against two rule files and save both transcripts.
#
#   bash scripts/security/run-escalation-compare.sh
#
# The first pass loads the rules that are published in production, taken from the last commit
# rather than from disk, so the comparison does not depend on the working tree. The second pass
# loads the rules in this branch. Both passes use the same case list and the same seeded data,
# which makes the rules file the only variable.
#
# Transcripts land in docs/security/evidence/, which is committed, because /tmp on this machine
# is purged between sessions and the numbers quoted in the vulnerability register need a source.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
cd "$here/rules"

if [ ! -d node_modules ]; then
  echo "installing the emulator test dependency (one time)"
  npm install --no-audit --fund=false
fi

evidence="$here/../../docs/security/evidence"
mkdir -p "$evidence"
git_root="$(git rev-parse --show-toplevel)"

pass() {
  local label="$1" out="$2"
  echo "------------------------------------------------------------- $label"
  npx --yes firebase-tools@13 emulators:exec --only firestore --project demo-miale-rules \
    "RULES_LABEL='$label' node escalation.mjs" 2>&1 |
    grep -vE "npm warn EBADENGINE|^npm warn|@firebase/firestore|GrpcConnection|false for '|emulators:|Firestore Emulator|Detected demo project|Running script|Script exited|EBADENGINE|package:|required:|current:|^\}|^\{|^\s+i |^\s+✔" |
    tee "$out"
  echo
}

git -C "$git_root" show HEAD:mushazsafari-main/firestore.rules > ./firestore.rules
pass "the rules file in the last commit" "$evidence/escalation-published.txt"

cp ../../../firestore.rules ./firestore.rules
pass "the rules in this branch" "$evidence/escalation-branch.txt"

echo "Two transcripts saved:"
echo "  docs/security/evidence/escalation-published.txt"
echo "  docs/security/evidence/escalation-branch.txt"
echo "Same 11 attempts, same 3 baselines, only the rules file changed."
