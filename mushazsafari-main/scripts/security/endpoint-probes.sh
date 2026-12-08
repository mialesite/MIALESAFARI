#!/bin/bash
# Response-header matrix and endpoint probes against a running preview build.
#
#   bash scripts/security/endpoint-probes.sh [base-url]
#
# Point it at the mail-suppressed instance (SMTP_PASS= next start -p 3013) so a
# valid payload cannot send a real message while the probes are running. On that
# instance a successful POST answers emailSent:false, which is the proof that no
# mail left the machine.
set -uo pipefail
BASE="${1:-http://127.0.0.1:3013}"

echo "== headers: every path must carry the full set =="
printf "%-42s %-6s %-5s %s\n" "PATH" "CODE" "CSP" "other security headers present"
for p in / /contact /itineraries /tours/serengeti-migration-journey /en /sw /admin /admin/login /api/contact /api/booking-request /api/admin/test-email /api/admin/send-order-email /nonexistent-xyz; do
  # -D to a file and the code from -w, never from the first header line: on this
  # machine HTTPS goes through a proxy, whose CONNECT answers
  # "HTTP/1.1 200 Connection Established" and reads as a 200 for a 404 path.
  hf=$(mktemp)
  code=$(curl -s -o /dev/null -D "$hf" -w "%{http_code}" "$BASE$p")
  csp=$(grep -ci "^content-security-policy" "$hf")
  misc=$(grep -ciE "^(strict-transport-security|x-frame-options|x-content-type-options|referrer-policy|permissions-policy|cross-origin-opener-policy)" "$hf")
  powered=$(grep -ci "^x-powered-by" "$hf")
  rm -f "$hf"
  printf "%-42s %-6s %-5s %s/6  x-powered-by:%s\n" "$p" "$code" "$csp" "$misc" "$powered"
done

echo
echo "== endpoints: invalid input must be 400 with a generic message =="
# Two of the payloads below are well formed, so on an instance that can reach
# SMTP they send real mail to the office inbox. Refuse to do that by accident.
case "$BASE" in
  *://127.0.0.1:3013|*://localhost:3013) ;;
  *)
    if [ "${I_KNOW_THIS_SENDS_MAIL:-0}" != "1" ]; then
      echo "REFUSED. $BASE is not the mail-suppressed instance (port 3013, started with SMTP_PASS=)."
      echo "The valid payloads in this suite would send real messages. Re-run against 3013, or set"
      echo "I_KNOW_THIS_SENDS_MAIL=1 if you want test mail in the inbox on purpose."
      exit 2
    fi
    ;;
esac
probe() {
  path="$1"; data="${2:-}"; auth="${3:-}"
  if [ -n "$auth" ]; then
    code=$(curl -s -o /tmp/probe-body.txt -w "%{http_code}" -X POST "$BASE$path" -H 'Content-Type: application/json' -H "Authorization: $auth" ${data:+--data-binary "$data"})
  else
    code=$(curl -s -o /tmp/probe-body.txt -w "%{http_code}" -X POST "$BASE$path" -H 'Content-Type: application/json' ${data:+--data-binary "$data"})
  fi
  printf "%-56s %-4s %s\n" "$path ${data:+$([ -n "$auth" ] && echo "[auth]")}" "$code" "$(head -c 110 /tmp/probe-body.txt | tr -d '\n')"
}

BIG=$(python3 -c 'print("A"*200000)')
probe /api/contact '{}'
probe /api/contact '{"fullName":"a","email":"nope","message":"hi"}'
probe /api/contact "{\"fullName\":\"a\",\"email\":\"x@y.example\",\"message\":\"$BIG\"}"
probe /api/contact '{"fullName":"<script>alert(1)</script>","email":"x@y.example","message":"hello"}'
probe /api/contact '{"fullName":"a","email":"x@y.example","message":"hi"}'
probe /api/contact 'not json at all'
probe /api/booking-request '{}'
probe /api/booking-request '{"fullName":"a","email":"nope","startDate":"31-02-2026"}'
probe /api/booking-request '{"fullName":"a","email":"x@y.example","startDate":"2026-08-01","endDate":"2026-08-05","adults":2}'
probe /api/admin/test-email ''
probe /api/admin/test-email '{}'
probe /api/admin/test-email '{}' 'Bearer garbage'
probe /api/admin/send-order-email '{}'
probe /api/admin/send-order-email '{}' 'Bearer garbage'
