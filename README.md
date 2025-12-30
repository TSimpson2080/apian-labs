# Apian Labs

**Apian Labs builds developer infrastructure for reliable communications.**  
Our first product, **Apian Labs Relay**, improves SMS delivery reliability for transactional notifications and incident updates with deterministic failover and proof artifacts.

- Documentation: `docs/`
- Relay OpenAPI: `schemas/openapi/relay.openapi.yaml`
- Event schemas: `schemas/events/relay-events.schema.json`
- Examples: `examples/`
- SDKs: `sdks/`

## Apian Labs Relay

Apian Labs Relay is an SMS-first reliability layer for transactional notifications and incident updates. You connect your existing providers (for example Twilio and Telnyx). Relay routes messages deterministically, records a trace timeline for each message, and emits signed webhook events so you can integrate delivery outcomes into your systems.

## Why Relay

- **Deterministic failover:** You define provider order and failover rules. Relay follows them.
- **Reliability Proof:** Every message produces a trace timeline, receipts, and normalized errors.
- **Operational visibility:** Signed webhooks + export bundles reduce support and speed debugging.
- **BYO providers:** Keep control of billing, compliance, and sender assets with your providers.

## Quickstart (5 minutes)

1) Install the SDK (Node):

```bash
npm install @apian-labs/relay
```

2) Create an API key in the Apian Labs portal and export it locally:

```bash
export API_KEY="your_api_key"
```

3) Send a test message:

```js
import { Relay } from "@apian-labs/relay";

const relay = new Relay({
  apiKey: process.env.API_KEY,
  baseUrl: "https://api.apianlabs.com",
});

const response = await relay.sendMessage({
  to: "+15551234567",
  from: "+15559876543",
  body: "Test message from Relay",
  testMode: true,
});

console.log(response);
```

Expected output:

```json
{
  "messageId": "msg_123",
  "status": "queued",
  "traceUrl": "https://api.apianlabs.com/messages/msg_123/trace"
}
```

4) Fetch the trace timeline:

```js
const trace = await relay.getTrace(response.messageId);
console.log(trace);
```

You can also call the HTTP endpoint directly:

```bash
curl -H "x-api-key: $API_KEY"   https://api.apianlabs.com/messages/msg_123/trace
```

5) Verify webhook signatures (example):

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

## Examples

- `examples/nextjs-send-and-trace/` - Minimal Next.js UI for send + trace.
- `examples/node-express-webhook/` - Webhook receiver with signature verification.
- `examples/curl/` - Copy/paste curl helpers.
- `examples/terraform-webhook-endpoint/` - Infrastructure template (placeholder).

## SDKs

- Node: `sdks/node/`
- Python: `sdks/python/` (placeholder, planned)

## Webhooks (signature verification)

Relay signs webhook payloads with an HMAC SHA-256 signature. Use the `x-apian-timestamp` and `x-apian-signature` headers to verify the payload integrity before processing events.

## Traces (proof artifacts)

Each message produces a trace timeline that records attempts, retries, failovers, receipts, and normalized errors. Use the trace to explain delivery outcomes and to feed incident reviews.

## Roadmap (clearly labeled)

- Shipped ✅: Relay send API, trace timelines, deterministic failover.
- In progress 🟡: Self-serve policy editor, expanded webhook filters.
- Planned ⚪: OTP verification, multi-channel incident communications, compliance automation, advanced observability.

## Community & Support

- File issues for bugs or requests.
- Email support@apianlabs.com for account questions.
- See `docs/platform/roadmap.md` for planned capabilities.
