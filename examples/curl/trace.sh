#!/usr/bin/env bash
set -euo pipefail

API_KEY=${API_KEY:?Missing API_KEY}
BASE_URL=${BASE_URL:-https://api.apianlabs.com}
MESSAGE_ID=${MESSAGE_ID:?Missing MESSAGE_ID}

curl -sS -H "x-api-key: $API_KEY" "$BASE_URL/messages/$MESSAGE_ID/trace"
