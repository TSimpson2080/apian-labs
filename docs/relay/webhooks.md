# Webhooks

## What you'll learn

This guide explains Relay webhook events and how to verify signatures before processing payloads. You will also see the event types you can subscribe to.

## Event types

- `message.delivered`
- `message.failed`
- `failover.triggered`
- `receipt.received`

## Signature verification

Relay signs webhook payloads using HMAC SHA-256. Use the `x-apian-timestamp` and `x-apian-signature` headers to verify the payload.

```js
import crypto from "crypto";

const timestamp = headers["x-apian-timestamp"];
const signature = headers["x-apian-signature"];
const payload = `${timestamp}.${rawBody}`;
const expected = `sig=${crypto.createHmac("sha256", webhookSecret).update(payload).digest("hex")}`;

const isValid = crypto.timingSafeEqual(
  Buffer.from(signature),
  Buffer.from(expected)
);
```

## Example payload

```json
{
  "type": "message.delivered",
  "eventId": "evt_123",
  "messageId": "msg_123",
  "ts": "2025-01-01T12:00:12Z",
  "data": {
    "provider": "telnyx",
    "status": "delivered"
  }
}
```

## Next steps

- Review [Traces and proof](traces-and-proof.md).
- Review [Error taxonomy](error-taxonomy.md).
- Configure [Routing policies](routing-policies.md).
