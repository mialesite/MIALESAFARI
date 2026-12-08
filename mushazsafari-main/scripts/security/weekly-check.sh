#!/bin/bash
# Read-only health and security check. Safe to run on a schedule, safe to run in front of
# somebody's inbox, and it will not send mail or create bookings on purpose.
#
#   bash scripts/security/weekly-check.sh                       # checks www.mialesafari.com
#   bash scripts/security/weekly-check.sh http://localhost:3012 # checks a local build
#
# It deliberately does not run endpoint-probes.sh, because that script posts real enquiries to the
# public form routes. Anything here that touches a form route touches it with no body and expects a
# refusal, which is the behaviour a stranger gets too.
set -uo pipefail
TARGET="${1:-https://www.mialesafari.com}"
here="$(cd "$(dirname "$0")" && pwd)"
cd "$here/../.."

line() { printf '%s\n' "------------------------------------------------------------"; }

echo "MIALE SAFARI SECURITY CHECK"
echo "target: $TARGET"
echo "when:   $(date -u '+%Y-%m-%d %H:%M UTC')"
line

echo "1. Response headers. Every path must carry all six."
headers=$(mktemp)
for path in / /itineraries /contact /admin /sw /404-nope; do
  # The status must come from -w, not from the first line of -I: when the request goes through an
  # HTTPS proxy that first line is the tunnel's "200 Connection Established", which made every path
  # look like a success regardless of what the site answered.
  status=$(curl -s -o /dev/null -D "$headers" -w "%{http_code}" "$TARGET$path" 2>/dev/null)
  n=$(grep -icE "content-security-policy|strict-transport-security|x-frame-options|x-content-type-options|referrer-policy|permissions-policy" "$headers")
  printf '   %-18s HTTP %s  headers %s/6\n' "$path" "${status:-down}" "$n"
done
if grep -qi "^x-powered-by" "$headers"; then
  echo "   NOTE: X-Powered-By is present on the last response checked."
fi
rm -f "$headers"
echo "   Before the header fix is deployed, a low count is expected: the middleware set is in this"
echo "   branch and not on the live site yet. After it, 6/6 on every path including the 404."
line

echo "2. Staff-only endpoints. Both must be 401."
for p in test-email send-order-email; do
  code=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$TARGET/api/admin/$p" 2>/dev/null)
  printf '   %-22s %s\n' "/api/admin/$p" "$code"
done
code=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$TARGET/api/upload" 2>/dev/null)
printf '   %-22s %s  (expect 404, the route was removed)\n' "/api/upload" "$code"
echo "   A 500 rather than a 401 means the endpoint started doing the work before asking who was"
echo "   calling, which is SEC-05 and SEC-06 still live. After the deploy all three numbers change."
line

echo "3. Anonymous read surface of the live database."
node scripts/security/census.mjs 2>&1 | sed 's/^/   /'
line

echo "4. Dependencies."
audit=$(npm audit --omit=dev 2>/dev/null | tail -3)
printf '   production tree: %s\n' "$(echo "$audit" | tr '\n' ' ' | cut -c1-140)"
printf '   next version:    %s\n' "$(node -e 'console.log(require("./package.json").dependencies.next)' 2>/dev/null)"
line

echo "Now, in the consoles, about ten minutes:"
echo "   Firebase, Authentication, Users: any account created since you last looked, and any"
echo "   address on the two staff domains the office did not ask for."
echo "   Firestore, Usage: writes per day against the baseline in docs/security/08-monitoring-plan.md."
echo "   Firestore, top-right three dots: a copy of the rules, so the rollback target stays current."
echo "   Vercel, Observability: requests to /api/* answering 401 or 400, a spike means probing."
echo "   GitHub, Security tab: Dependabot alerts opened since last week."
echo "   Mail: anything in the office inbox about bounces or blocklisting."
