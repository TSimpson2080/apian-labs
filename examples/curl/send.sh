#!/usr/bin/env bash
set -euo pipefail

API_KEY=${API_KEY:?Missing API_KEY}
BASE_URL=${BASE_URL:-https://api.apianlabs.com}

curl -sS -X POST "$BASE_URL/messages"   -H "content-type: application/json"   -H "x-api-key: $API_KEY"   -d to:+15551234567
