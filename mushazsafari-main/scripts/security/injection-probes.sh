#!/bin/bash
# Injection and reflection probes. Read-only against the preview build.
set -uo pipefail
B="${1:-http://127.0.0.1:3012}"

echo "== reflected markup in the served HTML =="
for q in "search=<script>alert(1)</script>" "q=%3Cimg%20src%3Dx%20onerror%3Dalert(1)%3E" "id=%22%3E%3Ch1%3EHACKED%3C/h1%3E"; do
  for path in /itineraries /tours/serengeti-migration-journey /contact; do
    body=$(curl -s "$B$path?$q")
    hits=$(printf '%s' "$body" | grep -coE "<script>alert\(1\)</script>|<img src=x onerror|>HACKED<" )
    printf "  %-38s %-46s raw-reflections=%s\n" "$path" "${q:0:44}" "$hits"
  done
done

echo "== odd JSON bodies against the public endpoints =="
P=3013
odd() {
  printf "  %-30s %-4s %s\n" "$1" "$(curl -s -o /tmp/o.txt -w '%{http_code}' -X POST "http://127.0.0.1:$P$1" -H 'Content-Type: application/json' --data-binary "$2")" "$(head -c 90 /tmp/o.txt | tr -d '\n')"
}
odd /api/contact '{"__proto__":{"admin":true},"fullName":"a","email":"x@y.example","message":"hi"}'
odd /api/contact '["not","an","object"]'
odd /api/contact '{"fullName":"a","email":"x@y.example","message":"hi","extra":{"deep":{"deeper":[1,2,3]}}}'
odd /api/contact '{"fullName":"a","email":"x@y.example","message":"'$(python3 -c 'print("é"*4000)')'"}'
odd /api/booking-request '{"__proto__":{"paid":true},"fullName":"a","email":"x@y.example","startDate":"2026-08-01","endDate":"2026-08-05","adults":2}'
odd /api/booking-request '{"fullName":"a","email":"x@y.example","adults":999999,"budget":1e12}'

echo "== body ceiling =="
BIG=$(python3 -c 'print("A"*400000)')
printf "  %-30s %-4s %s\n" "400 KB body" "$(curl -s -o /tmp/o.txt -w '%{http_code}' -X POST "http://127.0.0.1:$P/api/contact" -H 'Content-Type: application/json' --data-binary "{\"fullName\":\"a\",\"email\":\"x@y.example\",\"message\":\"$BIG\"}")" "$(head -c 90 /tmp/o.txt | tr -d '\n')"
